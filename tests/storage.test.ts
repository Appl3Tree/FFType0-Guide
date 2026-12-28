import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  ALL_ACHIEVEMENT_IDS,
  ALL_BESTIARY_IDS,
  ALL_CH8_SCENE_IDS,
  ALL_CRYSTAL_IDS,
  ALL_EIDOLON_IDS,
  ALL_ENDGAME_IDS,
  ALL_LECTURE_IDS,
  ALL_NG_LECTURE_IDS,
  ALL_PT1_LECTURE_IDS,
  ALL_RECRUIT_IDS,
  ALL_STEP_IDS,
  ALL_TASK_IDS,
  ALL_TRACKABLE_IDS,
  ALL_TRIAL_IDS,
  ALL_ULTIMATE_WEAPON_IDS,
  CH7_CUTOFF_ACHIEVEMENT_IDS,
  CORE_ACHIEVEMENT_IDS,
  getPlatformAchievementIds,
  getProgressSummary,
  VALID_NOTE_KEYS as PROGRESS_VALID_NOTE_KEYS,
  VALID_WATCHPOINT_IDS as PROGRESS_VALID_WATCHPOINT_IDS,
} from '../src/data/progressIds';
import { getFirebaseServices } from '../src/lib/firebase';
import { firebaseAuthOrigin } from '../src/lib/firebaseAuthDomain';
import {
  firebaseEnabled,
  GUIDE_SLUG as FIREBASE_GUIDE_SLUG,
} from '../src/lib/firebaseConfig';
import { cleanSpoilerText, redactSpoilers, safeTitle } from '../src/lib/spoiler';
import {
  ALL_SCOPES,
  AUTH_HINT_KEY,
  buildSyncConflict,
  createDefaultState,
  EXPORT_FORMAT_ID,
  getLocalStorageKey,
  GUIDE_SLUG,
  hashPersistedState,
  hasMeaningfulProgress,
  isSafeStorageKey,
  isSameProgress,
  isValidNoteKey,
  isValidTrackableId,
  LOCAL_STORAGE_KEY,
  MAX_CHECKED_KEYS,
  MAX_IMPORT_BYTES,
  MAX_KEY_LENGTH,
  MAX_NOTE_KEYS,
  MAX_NOTE_LENGTH,
  MAX_REVIEWED_WATCHPOINTS,
  mergeStates,
  parseAndValidateBackupJson,
  parsePersistedState,
  parseRouteBookmark,
  SAFE_STORAGE_KEY_PATTERN,
  sanitizeCheckedMap,
  sanitizeNoteText,
  sanitizePreferences,
  SCHEMA_VERSION,
  serializeBackupJson,
  THEME_MIRROR_KEY,
  toCloudPreferences,
  VALID_NOTE_KEYS,
  VALID_WATCHPOINT_IDS,
} from '../src/lib/storage';

const JARGON_PATTERN =
  /firebase|firestore|localstorage|\bjson\b|\buid\b|schema|regex|\bslug\b/i;

describe('FF Type-0 HD storage, progressIds, sync conflict merge, backup validation, and spoiler redaction', () => {
  it('uses ff-type-0 storage keys and defaults to Akademeia Obsidian dark theme, Spoiler-Safe ON, PS4, and Chapter 1', () => {
    expect(GUIDE_SLUG).toBe('ff-type-0');
    expect(SCHEMA_VERSION).toBe(2);
    expect(MAX_CHECKED_KEYS).toBe(800);
    expect(VALID_NOTE_KEYS.length).toBe(14);
    expect(MAX_NOTE_KEYS).toBe(14);
    expect(LOCAL_STORAGE_KEY).toBe('ffType0Guide.state.v2');
    expect(THEME_MIRROR_KEY).toBe('ffType0Guide.theme');
    expect(AUTH_HINT_KEY).toBe('ffType0Guide.authHint');
    expect(EXPORT_FORMAT_ID).toBe('ff-perfect-guide-backup-v2');
    expect(getLocalStorageKey(null)).toBe('ffType0Guide.state.v2:guest');
    expect(getLocalStorageKey('abc')).toBe('ffType0Guide.state.v2:uid:abc');

    const s = createDefaultState();
    expect(s.schemaVersion).toBe(2);
    expect(s.guideSlug).toBe('ff-type-0');
    expect(s.preferences).toEqual({
      spoilerSafe: true,
      theme: 'dark',
      platform: 'ps4',
      reviewedWatchpoints: [],
      activeChapter: 1,
      routeBookmark: '',
      hideCompleted: false,
      activeScopes: ['story', 'missable', 'code-crimson', 'finis', 'endgame', 'platform-specific'],
    });
  });

  it('maintains zero runtime imports in progressIds.ts, exact 416 trackable IDs, and 415-item True 100% progress accounting', () => {
    const progressSource = fs.readFileSync(
      new URL('../src/data/progressIds.ts', import.meta.url),
      'utf8',
    );
    expect(progressSource).not.toMatch(/^\s*import\s+(?!type\b)/m);

    expect(ALL_STEP_IDS).toHaveLength(32);
    expect(ALL_TRIAL_IDS).toHaveLength(20);
    expect(ALL_TASK_IDS).toHaveLength(77);
    expect(ALL_PT1_LECTURE_IDS).toHaveLength(30);
    expect(ALL_NG_LECTURE_IDS).toHaveLength(30);
    expect(ALL_LECTURE_IDS).toHaveLength(60);
    expect(ALL_RECRUIT_IDS).toHaveLength(5);
    expect(ALL_CH8_SCENE_IDS).toHaveLength(4);
    expect(ALL_CRYSTAL_IDS).toHaveLength(43);
    expect(ALL_EIDOLON_IDS).toHaveLength(22);
    expect(ALL_ULTIMATE_WEAPON_IDS).toHaveLength(14);
    expect(ALL_ENDGAME_IDS).toHaveLength(8);
    expect(ALL_BESTIARY_IDS).toHaveLength(81);
    expect(ALL_ACHIEVEMENT_IDS).toHaveLength(50);
    expect(CORE_ACHIEVEMENT_IDS).toHaveLength(49);
    expect(CH7_CUTOFF_ACHIEVEMENT_IDS).toHaveLength(12);

    expect([...VALID_NOTE_KEYS]).toEqual([...PROGRESS_VALID_NOTE_KEYS]);
    expect([...VALID_WATCHPOINT_IDS]).toEqual([...PROGRESS_VALID_WATCHPOINT_IDS]);

    expect(ALL_TRACKABLE_IDS).toHaveLength(416);
    expect(ALL_TRACKABLE_IDS.length).toBeLessThanOrEqual(MAX_CHECKED_KEYS);
    expect(new Set(ALL_TRACKABLE_IDS).size).toBe(416);
    expect(ALL_TRACKABLE_IDS.join(',').length).toBeLessThanOrEqual(26000);
    for (const id of ALL_TRACKABLE_IDS) {
      expect(isSafeStorageKey(id), `unsafe trackable id "${id}"`).toBe(true);
    }

    expect(getPlatformAchievementIds('ps4')).toHaveLength(50);
    expect(getPlatformAchievementIds('xbox')).toHaveLength(49);
    expect(getPlatformAchievementIds('steam')).toHaveLength(49);

    for (const platform of ['ps4', 'xbox', 'steam'] as const) {
      const empty = getProgressSummary({}, platform);
      expect(empty.achievementsTotal).toBe(49);
      expect(empty.ch7CutoffAchTotal).toBe(12);
      expect(empty.overallTotal).toBe(415);
      expect(empty.overallDone).toBe(0);
      expect(empty.overallPercent).toBe(0);
    }

    const allExceptPlat: Record<string, true> = {};
    for (const id of ALL_TRACKABLE_IDS) {
      if (id !== 'ach-01') allExceptPlat[id] = true;
    }
    for (const platform of ['ps4', 'xbox', 'steam'] as const) {
      const full = getProgressSummary(allExceptPlat, platform);
      expect(full.achievementsDone).toBe(49);
      expect(full.platformPercent).toBe(100);
      expect(full.ch7CutoffAchDone).toBe(12);
      expect(full.overallDone).toBe(415);
      expect(full.overallPercent).toBe(100);
    }
  });

  it('sanitizes activeChapter (1..8, default 1), routeBookmark regex, and cloud preferences round-trip', () => {
    expect(sanitizePreferences({ activeChapter: 1 }).activeChapter).toBe(1);
    expect(sanitizePreferences({ activeChapter: 4 }).activeChapter).toBe(4);
    expect(sanitizePreferences({ activeChapter: 8 }).activeChapter).toBe(8);
    for (const invalidCh of [0, -1, 9, 2.5, Number.NaN, '4', null]) {
      expect(sanitizePreferences({ activeChapter: invalidCh }).activeChapter).toBe(1);
    }

    // Theme defaults to dark when omitted or invalid
    expect(sanitizePreferences({}).theme).toBe('dark');
    expect(sanitizePreferences({ theme: 'sepia' }).theme).toBe('dark');
    expect(sanitizePreferences({ theme: 'light' }).theme).toBe('light');

    for (const valid of [
      'ch-1:step-01',
      'ch-3:operation-ma-demolition',
      'ch-7:step-25',
      'ch-8:final-prep',
      `ch-8:${'a'.repeat(80)}`,
    ]) {
      const parsed = parsePersistedState({ preferences: { routeBookmark: valid } });
      expect(parsed.preferences.routeBookmark).toBe(valid);
      expect(parseRouteBookmark(valid)).not.toBeNull();
    }

    expect(parseRouteBookmark('ch-1:step-01')).toEqual({
      chapter: 1,
      stepId: 'step-01',
    });
    expect(parseRouteBookmark('ch-7:step-25')).toEqual({
      chapter: 7,
      stepId: 'step-25',
    });

    for (const invalid of [
      '',
      'ch-0:prologue',
      'ch-9:invalid-ch',
      'ch--1:neg',
      'ch-01:leading-zero',
      'ch-1:../traversal',
      'ch-1:UPPERCASE',
      `ch-1:${'a'.repeat(81)}`,
      'vol-1:wrong-prefix',
    ]) {
      expect(
        parsePersistedState({ preferences: { routeBookmark: invalid } }).preferences.routeBookmark,
      ).toBe('');
      expect(parseRouteBookmark(invalid)).toBeNull();
    }

    // Empty routeBookmark is omitted from Firestore payload so rules regex never rejects ''
    const defaultState = createDefaultState();
    const cloudEmpty = toCloudPreferences(defaultState.preferences);
    expect(cloudEmpty).not.toHaveProperty('routeBookmark');
    expect(hashPersistedState(parsePersistedState({ preferences: cloudEmpty }))).toBe(
      hashPersistedState(defaultState),
    );

    const bookmarkedState = parsePersistedState({
      preferences: { routeBookmark: 'ch-7:step-25' },
    });
    const cloudBookmarked = toCloudPreferences(bookmarkedState.preferences);
    expect(cloudBookmarked.routeBookmark).toBe('ch-7:step-25');
    expect(hashPersistedState(parsePersistedState({ preferences: cloudBookmarked }))).toBe(
      hashPersistedState(bookmarkedState),
    );
  });

  it('hashes deterministically and merges sync conflicts without dropping notes or watchpoints', () => {
    const local = parsePersistedState({
      checked: { 'step-01': true, 'crys-40': true },
      notes: { 'ch-7': 'Finish all 12 cutoff trophies before Capturing the Imperial Capital' },
      preferences: { reviewedWatchpoints: ['wp-ch7-imperial-capital-cutoff'] },
    });
    const cloud = parsePersistedState({
      checked: { 'step-01': true, 'eid-12': true },
      notes: {
        'ch-7': 'Complete Silent Key for Setzer before liberation',
        'freetime-notes': 'Watch 6h Free Time Chocobo breeding timer',
      },
      preferences: { reviewedWatchpoints: ['wp-setzer-homecoming-sakuya'] },
    });
    expect(isSameProgress(local, cloud)).toBe(false);
    expect(hashPersistedState(local)).not.toBe(hashPersistedState(cloud));

    const conflict = buildSyncConflict(local, cloud);
    expect(conflict.addedLocalIds).toEqual(['crys-40']);
    expect(conflict.addedCloudIds).toEqual(['eid-12']);
    expect(conflict.differingNoteKeys).toEqual(['ch-7', 'freetime-notes']);
    expect(conflict.differingWatchpointIds).toEqual([
      'wp-ch7-imperial-capital-cutoff',
      'wp-setzer-homecoming-sakuya',
    ]);

    const merged = mergeStates(local, cloud);
    expect(merged.schemaVersion).toBe(2);
    expect(merged.guideSlug).toBe('ff-type-0');
    expect(Object.keys(merged.checked).sort()).toEqual(['crys-40', 'eid-12', 'step-01']);
    expect(merged.notes['ch-7']).toContain('Capturing the Imperial Capital');
    expect(merged.notes['ch-7']).toContain(
      '[Cloud]: Complete Silent Key for Setzer before liberation',
    );
    expect(merged.notes['freetime-notes']).toBe(
      'Watch 6h Free Time Chocobo breeding timer',
    );
    expect(merged.preferences.reviewedWatchpoints).toEqual([
      'wp-ch7-imperial-capital-cutoff',
      'wp-setzer-homecoming-sakuya',
    ]);
  });

  it('keeps all 14 allowlisted scratchpad keys, drops unknown keys, and strips BiDi/control chars from note text', () => {
    for (const validKey of [
      'hub-notes',
      'walkthrough-notes',
      'freetime-notes',
      'collectibles-notes',
      'bestiary-notes',
      'arsenal-notes',
      'ch-1',
      'ch-2',
      'ch-3',
      'ch-4',
      'ch-5',
      'ch-6',
      'ch-7',
      'ch-8',
    ]) {
      expect(isValidNoteKey(validKey)).toBe(true);
    }
    for (const invalidKey of ['global', 'ch-0', 'ch-9', 'vol-1', 'unknown-notes']) {
      expect(isValidNoteKey(invalidKey)).toBe(false);
    }

    expect(
      sanitizeNoteText('Line 1\n\tLine 2\u202Espoof\u2066iso\u200E\x00\x07 Pandæmonium ✨'),
    ).toBe('Line 1\n\tLine 2spoofiso Pandæmonium ✨');

    const parsed = parsePersistedState({
      notes: {
        'ch-2': 'Keep 6h Free Time for Chocobo\u202E\x00 breeding',
        'freetime-notes': '3d 12h = 48 usable hours',
        'unknown-scratchpad': 'Should be dropped',
        'ch-9': 'Dropped invalid chapter',
        global: 'Legacy key dropped',
      },
    });
    expect(parsed.notes).toEqual({
      'ch-2': 'Keep 6h Free Time for Chocobo breeding',
      'freetime-notes': '3d 12h = 48 usable hours',
    });

    const imported = parseAndValidateBackupJson(
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: ['step-01'],
        notes: {
          'arsenal-notes': 'PT3 True Gilgamesh\u202E weapons\x07',
          'legacy-unknown-key': 'Dropped safely on import',
        },
      }),
      GUIDE_SLUG,
    );
    expect(imported.notes).toEqual({ 'arsenal-notes': 'PT3 True Gilgamesh weapons' });
  });

  it('preserves both long conflicting notes proportionally and avoids splitting surrogate pairs', () => {
    const merged = mergeStates(
      parsePersistedState({ notes: { 'ch-1': 'A'.repeat(MAX_NOTE_LENGTH) } }),
      parsePersistedState({ notes: { 'ch-1': 'B'.repeat(MAX_NOTE_LENGTH) } }),
    );
    expect(merged.notes['ch-1']!.length).toBeLessThanOrEqual(MAX_NOTE_LENGTH);
    expect(merged.notes['ch-1']).toContain('AAA');
    expect(merged.notes['ch-1']).toContain('[Cloud]: BBB');

    const emojiMerged = mergeStates(
      parsePersistedState({ notes: { 'hub-notes': '✨'.repeat(1500) } }),
      parsePersistedState({ notes: { 'hub-notes': '💎'.repeat(1500) } }),
    );
    const val = emojiMerged.notes['hub-notes']!;
    expect(val.length).toBeLessThanOrEqual(MAX_NOTE_LENGTH);
    for (let i = 0; i < val.length; i += 1) {
      const code = val.charCodeAt(i);
      if (code >= 0xd800 && code <= 0xdbff) {
        const next = val.charCodeAt(i + 1);
        expect(next >= 0xdc00 && next <= 0xdfff).toBe(true);
      }
    }
  });

  it('round-trips valid backups and refuses oversize imports, wrong slug, bad counts, and never leaks untrusted keys or jargon', () => {
    const state = parsePersistedState({
      checked: { 'step-01': true, 'crys-43': true, 'ult-01': true, 'best-81': true },
      notes: { 'arsenal-notes': 'Farm 120k SPP for God SP Crystal and 150k for Ultima' },
      preferences: {
        spoilerSafe: false,
        theme: 'light',
        platform: 'steam',
        reviewedWatchpoints: [
          'wp-ch7-imperial-capital-cutoff',
          'wp-ch8-four-pt1-rubicus-scenes',
        ],
        activeChapter: 7,
        routeBookmark: 'ch-7:step-25',
      },
    });
    const payload = serializeBackupJson(state, GUIDE_SLUG);
    expect(parseAndValidateBackupJson(payload, GUIDE_SLUG)).toEqual(state);

    const errorPayloads: readonly [string, string][] = [
      ['', 'empty'],
      ['x'.repeat(MAX_IMPORT_BYTES + 1), 'char fast-path oversize'],
      ['界'.repeat(400_000), 'utf-8 byte oversize'],
      ['{not-valid', 'malformed'],
      ['[]', 'non-object root'],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: 'secret-other-guide-999',
          schemaVersion: 2,
          checked: [],
        }),
        'wrong slug',
      ],
      [
        JSON.stringify({
          format: 'unknown-format-xyz',
          guideSlug: GUIDE_SLUG,
          schemaVersion: 2,
          checked: [],
        }),
        'wrong format',
      ],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: GUIDE_SLUG,
          schemaVersion: 99,
          checked: [],
        }),
        'wrong schema version',
      ],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: GUIDE_SLUG,
          schemaVersion: 2,
          checked: Array.from({ length: MAX_CHECKED_KEYS + 1 }, (_, i) => `item-${i}`),
        }),
        'too many checked items',
      ],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: GUIDE_SLUG,
          schemaVersion: 2,
          checked: [],
          notes: Object.fromEntries(
            Array.from({ length: MAX_NOTE_KEYS + 1 }, (_, i) => [`note-${i}`, 'hi']),
          ),
        }),
        'too many notes',
      ],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: GUIDE_SLUG,
          schemaVersion: 2,
          checked: [],
          notes: { 'secret-note-key-xyz': 'a'.repeat(MAX_NOTE_LENGTH + 1) },
        }),
        'oversize note',
      ],
    ];

    for (const [badInput, label] of errorPayloads) {
      let caught: Error | null = null;
      try {
        parseAndValidateBackupJson(badInput, GUIDE_SLUG);
      } catch (err) {
        caught = err as Error;
      }
      expect(caught, `expected error for ${label}`).toBeInstanceOf(Error);
      expect(caught!.message).not.toMatch(JARGON_PATTERN);
      expect(caught!.message).not.toContain('secret-note-key-xyz');
      expect(caught!.message).not.toContain('secret-other-guide-999');
      expect(caught!.message).not.toContain('unknown-format-xyz');
    }
  });

  it('rejects prototype keys, BiDi/control chars, polluted objects, enforces 416-ID allowlist, and stays 1:1 in lockstep with firestore.rules', () => {
    expect(isSafeStorageKey('Constructor')).toBe(false);
    expect(isSafeStorageKey('PROTOTYPE')).toBe(false);
    expect(isSafeStorageKey('__PROTO__')).toBe(false);
    expect(isSafeStorageKey('__proto__')).toBe(false);
    expect(isSafeStorageKey('toString')).toBe(false);
    expect(isSafeStorageKey('TOSTRING')).toBe(false);
    expect(isSafeStorageKey('hasOwnProperty')).toBe(false);
    expect(isSafeStorageKey('__custom__')).toBe(false);
    expect(MAX_KEY_LENGTH).toBe(32);
    expect(isSafeStorageKey('step-01')).toBe(true);
    expect(isSafeStorageKey('lec_pt1_01')).toBe(true);
    expect(isSafeStorageKey('a'.repeat(32))).toBe(true);

    for (const unsafeKey of [
      'A',
      'Step-01',
      'CRYS-01',
      'a'.repeat(33),
      'step-\u202E01',
      'note\u2066bad',
      'ch-1\u200E',
      'step-01\x00',
      'step-01\nline2',
      'step-01\tbad',
      'step 01',
      '../traversal',
      'step.01',
      '-leading-dash',
      '_leading_underscore',
      'a'.repeat(161),
    ]) {
      expect(isSafeStorageKey(unsafeKey), `expected "${unsafeKey}" to be rejected`).toBe(false);
    }

    const key32 = 'k'.repeat(32);
    const key33 = 'k'.repeat(33);
    expect(isValidTrackableId('step-01')).toBe(true);
    expect(isValidTrackableId('lec-pt1-30')).toBe(true);
    expect(isValidTrackableId('ach-50')).toBe(true);
    expect(isValidTrackableId('ach-51')).toBe(false);
    expect(isValidTrackableId(key32)).toBe(false);
    expect(
      sanitizeCheckedMap({
        'step-01': true,
        [key32]: true,
        'Step-01': true,
        [key33]: true,
      }),
    ).toEqual({ 'step-01': true });

    // Crafted backup with unknown syntax-valid IDs cannot poison or lock out the 416-ID allowlist
    const craftedUnknownBackup = parseAndValidateBackupJson(
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: [
          'step-01',
          key32,
          ...Array.from({ length: MAX_CHECKED_KEYS - 2 }, (_, i) => `bogus-${i + 1}`),
        ],
      }),
      GUIDE_SLUG,
    );
    expect(craftedUnknownBackup.checked).toEqual({ 'step-01': true });

    for (const badChecked of [['Step-01'], { 'Step-01': true }, [key33], { [key33]: true }]) {
      expect(() =>
        parseAndValidateBackupJson(
          JSON.stringify({
            format: EXPORT_FORMAT_ID,
            guideSlug: GUIDE_SLUG,
            schemaVersion: 2,
            checked: badChecked,
          }),
          GUIDE_SLUG,
        ),
      ).toThrow(/invalid item entries/i);
    }

    // Lockstep parity check against firestore.rules
    const rulesText = fs.readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');
    const atom = SAFE_STORAGE_KEY_PATTERN.source.slice(1, -1);
    expect(rulesText).toContain('match /users/{userId}/guides/ff-type-0');
    expect(rulesText).toContain("data.guideSlug == 'ff-type-0'");
    expect(rulesText).toContain('data.schemaVersion == 2');
    expect(rulesText).toContain(`joined.matches('^${atom}(,${atom})*$')`);
    expect(rulesText).toContain(`c.size() <= ${MAX_CHECKED_KEYS}`);
    expect(rulesText).toContain('joined.size() <= 26000');
    expect(rulesText).toContain(`n.size() <= ${VALID_NOTE_KEYS.length}`);
    expect(rulesText).toContain('p.activeChapter >= 1 && p.activeChapter <= 8');
    expect(rulesText).toContain(
      "p.routeBookmark.size() <= 85 && p.routeBookmark.matches('^ch-[1-8]:[a-z0-9-]{1,80}$')",
    );
    expect(rulesText).toContain("p.platform in ['ps4', 'xbox', 'steam']");
    for (const scope of ALL_SCOPES) {
      expect(rulesText).toContain(`'${scope}'`);
    }
    for (const noteKey of VALID_NOTE_KEYS) {
      expect(rulesText).toContain(`'${noteKey}'`);
      expect(rulesText).toContain(`validNote(n, '${noteKey}')`);
    }
    for (const wpId of VALID_WATCHPOINT_IDS) {
      expect(rulesText).toContain(`'${wpId}'`);
    }

    const pollutedPayloads = [
      `{"__proto__":{"polluted":1},"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff-type-0","schemaVersion":2,"checked":[]}`,
      `{"Constructor":{},"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff-type-0","schemaVersion":2,"checked":[]}`,
      `{"__PROTO__":{},"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff-type-0","schemaVersion":2,"checked":[]}`,
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: ['step-\u202E01'],
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: ['Constructor'],
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: ['toString'],
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: [],
        notes: { PROTOTYPE: 'bad' },
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: [],
        notes: { 'ch-1\x07': 'control-char key' },
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: [],
        preferences: ['not', 'a', 'record'],
      }),
      `{"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff-type-0","schemaVersion":2,"checked":[],"preferences":{"__proto__":{"polluted":true}}}`,
      `{"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff-type-0","schemaVersion":2,"checked":[],"preferences":{"Constructor":{}}}`,
      `{"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff-type-0","schemaVersion":2,"checked":[],"preferences":{"__PROTO__":{}}}`,
    ];

    for (const raw of pollutedPayloads) {
      let caught: Error | null = null;
      try {
        parseAndValidateBackupJson(raw, GUIDE_SLUG);
      } catch (err) {
        caught = err as Error;
      }
      expect(caught).toBeInstanceOf(Error);
      expect(caught!.message).not.toMatch(/__proto__|constructor|prototype/i);
      expect(caught!.message).not.toMatch(JARGON_PATTERN);
    }
  });

  it('enforces the 8 allowed reviewedWatchpoints, platform allowlist, and 3-way merge of checked, notes, watchpoints, platform, and bookmark', () => {
    expect(VALID_WATCHPOINT_IDS.length).toBe(MAX_REVIEWED_WATCHPOINTS);
    const allWatchpoints = sanitizePreferences({
      reviewedWatchpoints: [
        ...VALID_WATCHPOINT_IDS,
        'wp-ch7-imperial-capital-cutoff',
        'unknown-watchpoint',
      ],
    });
    expect(allWatchpoints.reviewedWatchpoints).toEqual([...VALID_WATCHPOINT_IDS]);

    const reviewedOnly = parsePersistedState({
      preferences: {
        platform: 'steam',
        reviewedWatchpoints: [
          'wp-hd-spp-120k-150k',
          'wp-ch7-imperial-capital-cutoff',
          'wp-ch7-imperial-capital-cutoff',
        ],
      },
    });
    expect(reviewedOnly.preferences.platform).toBe('steam');
    expect(reviewedOnly.preferences.reviewedWatchpoints).toEqual([
      'wp-hd-spp-120k-150k',
      'wp-ch7-imperial-capital-cutoff',
    ]);
    expect(hasMeaningfulProgress(reviewedOnly)).toBe(true);
    expect(hasMeaningfulProgress(createDefaultState())).toBe(false);

    const sanitized = parsePersistedState({
      preferences: {
        platform: 'switch',
        reviewedWatchpoints: ['__proto__', 'Constructor', 'toString', 'not-a-real-watchpoint'],
      },
    });
    expect(sanitized.preferences.platform).toBe('ps4');
    expect(sanitized.preferences.reviewedWatchpoints).toEqual([]);

    const base = parsePersistedState({
      checked: { 'step-01': true, 'trial-05': true },
      notes: { 'ch-1': 'Base note', 'ch-2': 'Keep or delete' },
      preferences: {
        platform: 'ps4',
        routeBookmark: 'ch-3:step-09',
        reviewedWatchpoints: [
          'wp-ch7-imperial-capital-cutoff',
          'wp-setzer-homecoming-sakuya',
          'wp-chocobo-6h-freetime',
        ],
      },
    });
    const deviceA = parsePersistedState({
      checked: { 'step-01': true, 'crys-12': true },
      notes: { 'ch-1': 'Base note' },
      preferences: {
        platform: 'ps4',
        routeBookmark: 'ch-3:step-09',
        reviewedWatchpoints: [
          'wp-ch7-imperial-capital-cutoff',
          'wp-chocobo-6h-freetime',
          'wp-gilgamesh-pt3-minimum',
        ],
      },
    });
    const deviceB = parsePersistedState({
      checked: { 'step-01': true, 'trial-05': true, 'ult-01': true },
      notes: { 'ch-1': 'Updated on B', 'ch-2': 'Keep or delete' },
      preferences: {
        platform: 'xbox',
        routeBookmark: 'ch-7:step-25',
        reviewedWatchpoints: [
          'wp-ch7-imperial-capital-cutoff',
          'wp-setzer-homecoming-sakuya',
          'wp-hd-spp-120k-150k',
        ],
      },
    });

    const merged3Way = mergeStates(deviceA, deviceB, base);
    expect(Object.keys(merged3Way.checked).sort()).toEqual(['crys-12', 'step-01', 'ult-01']);
    expect(merged3Way.notes).toEqual({ 'ch-1': 'Updated on B' });
    expect(merged3Way.preferences.platform).toBe('xbox');
    expect(merged3Way.preferences.routeBookmark).toBe('ch-7:step-25');
    expect(merged3Way.preferences.reviewedWatchpoints).toEqual([
      'wp-ch7-imperial-capital-cutoff',
      'wp-gilgamesh-pt3-minimum',
      'wp-hd-spp-120k-150k',
    ]);
  });

  it('validates Firebase auth hostnames in firebaseAuthOrigin', () => {
    expect(firebaseAuthOrigin('ff-guides.firebaseapp.com')).toBe(
      'https://ff-guides.firebaseapp.com',
    );
    expect(firebaseAuthOrigin('  Auth.Example.XN--P1AI  ')).toBe(
      'https://auth.example.xn--p1ai',
    );
    for (const bad of [
      '',
      'localhost',
      'https://ff-guides.firebaseapp.com',
      'ff-guides.firebaseapp.com/path',
      'ff-guides.firebaseapp.com:443',
      '-bad.firebaseapp.com',
      `${'a'.repeat(64)}.com`,
    ]) {
      expect(firebaseAuthOrigin(bad)).toBe('');
    }
  });

  it('redacts Type-0 late-game spoilers cleanly while keeping early companions, mechanics, Free Time rules, and missables intact', () => {
    const sample =
      "In Verdict: Finis during Tempus Finis, navigate Cid's Crucibles past Rursan Reaver (1) to claim Rem's Crystal (l'Cie Rem) and Machina's Crystal (l'Cie Machina) before facing The Rursan Arbiter (Rursan Arbiter). NG+ unlocks Machina's Struggle, The Nox Suzaku (Nox Suzaku), The Ice Reaper Resurrected!?, Chapter of Truth, and Chapter of Darkness. Safe terms: Ace, Rem, Machina, Kurasame, Moglin, Free Time 3d 12h = 48h, Finis difficulty, Code Crimson, Expert Trials, Breaksight, Killsight, Airship Setzer, Tower of Agito, and Capturing the Imperial Capital cutoff.";

    const redacted = redactSpoilers(sample, true);
    expect(cleanSpoilerText(sample, true)).toBe(redacted);

    // Requested redactions verified verbatim
    expect(redacted).toContain('Chapter 8: The Final Chapter');
    expect(redacted).toContain('The Final Crisis');
    expect(redacted).toContain('Final-Dungeon Crucibles');
    expect(redacted).toContain('Final-Dungeon Reaver (1)');
    expect(redacted).toContain("Final-Dungeon l'Cie Crystal A");
    expect(redacted).toContain("Final-Dungeon l'Cie Crystal B");
    expect(redacted).toContain('The Final Boss');
    expect(redacted).toContain('Chapter 7 Code Crimson Mission');
    expect(redacted).toContain('Secret Overworld Superboss');
    expect(redacted).toContain('Kazusa Finale Scene');
    expect(redacted).toContain('Post-Clear Rubicus Epilogue');
    expect(redacted).toContain('Alternate Bad-End Branch');

    // No awkward double articles or duplicated chapter prefixes
    expect(redacted).not.toContain('The The ');
    expect(redactSpoilers('Chapter 8: Verdict: Finis', true)).toBe(
      'Chapter 8: The Final Chapter',
    );
    expect(redactSpoilers('The Rursan Arbiter', true)).toBe('The Final Boss');
    expect(redactSpoilers('Rursan Arbiter', true)).toBe('The Final Boss');
    expect(redactSpoilers('The Nox Suzaku', true)).toBe('Secret Overworld Superboss');
    expect(redactSpoilers('Nox Suzaku', true)).toBe('Secret Overworld Superboss');
    expect(redactSpoilers("Rem’s Crystal and Machina’s Crystal", true)).toBe(
      "Final-Dungeon l'Cie Crystal A and Final-Dungeon l'Cie Crystal B",
    );
    expect(redactSpoilers("Invasion of the Rursus in Pandæmonium — Become l'Cie", true)).toBe(
      'Final Chapter Mission in Final Dungeon — Alternate Bad-End Choice',
    );

    // Early companions, mechanics, Free Time rules, and missable warnings preserved intact
    expect(redacted).toContain('Ace, Rem, Machina, Kurasame, Moglin');
    expect(redacted).toContain('Free Time 3d 12h = 48h');
    expect(redacted).toContain('Finis difficulty');
    expect(redacted).toContain('Code Crimson');
    expect(redacted).toContain('Expert Trials');
    expect(redacted).toContain('Breaksight, Killsight');
    expect(redacted).toContain('Airship Setzer, Tower of Agito');
    expect(redacted).toContain('Capturing the Imperial Capital cutoff');

    // No leaked spoiler identities remain
    expect(redacted).not.toMatch(
      /\b(?:Rurs(?:an|us)\s+Arbiter|Rursan\s+Reaver|Cid['’]s\s+Crucibles?|Rem['’]s\s+Crystal|l['’]Cie\s+Rem|Machina['’]s\s+Crystal|l['’]Cie\s+Machina|Machina['’]s\s+Struggle|Nox\s+Suzaku|Tempus\s+Finis|Verdict:\s*Finis|Chapter\s+of\s+Truth|Chapter\s+of\s+Darkness|Ice\s+Reaper\s+Resurrected)\b/i,
    );

    // safeTitle helper
    expect(safeTitle('Defeat The Rursan Arbiter', undefined, true)).toBe(
      'Defeat The Final Boss',
    );
    expect(safeTitle('The Nox Suzaku', 'Secret Overworld Superboss', true)).toBe(
      'Secret Overworld Superboss',
    );
    expect(safeTitle('The Nox Suzaku', 'Secret Overworld Superboss', false)).toBe(
      'The Nox Suzaku',
    );

    // Spoiler-safe OFF returns verbatim text
    expect(redactSpoilers(sample, false)).toBe(sample);
    expect(cleanSpoilerText(sample, false)).toBe(sample);
  });

  it('defaults Firebase cloud sync to disabled without env config and locks slug to ff-type-0', async () => {
    expect(FIREBASE_GUIDE_SLUG).toBe('ff-type-0');
    expect(firebaseEnabled).toBe(false);
    await expect(getFirebaseServices()).resolves.toBeNull();
  });
});
