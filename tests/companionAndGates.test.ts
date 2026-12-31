import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { CampaignWalkthroughView } from '../src/components/views/CampaignWalkthroughView';
import { ORIENCE_SHOPS } from '../src/data/arsenalAndShops';
import { CAMPAIGN_WALKTHROUGH } from '../src/data/campaignWalkthrough';
import { CRITICAL_WATCHPOINTS } from '../src/data/chapterMeta';
import {
  ALL_CH8_SCENE_IDS,
  ALL_TRACKABLE_IDS,
  canShowLaterRuns,
  CH7_CUTOFF_ACHIEVEMENT_IDS,
  CODE_CRIMSON_STEP_IDS,
  CORE_ACHIEVEMENT_IDS,
  getPlaystyleStepIds,
  getPlaystyleSummary,
  getPlaystyleTrackableIds,
  isStepVisibleForPlaystyle,
} from '../src/data/progressIds';
import { GuideProgressProvider } from '../src/hooks/useGuideProgress';
import { RUBICUS_BESTIARY } from '../src/data/rubicusBestiary';
import {
  buildCompanionSummary,
  COMPANION_MIRROR_KEY,
  getNextMissableCutoff,
  parseCompanionSettings,
  readCompanionSettings,
  writeCompanionMirror,
} from '../src/lib/companion';
import { evaluatePreCutoffGate } from '../src/lib/cutoffGates';
import { getSearchIndex, runSearchWithTotal } from '../src/lib/search';
import {
  createDefaultState,
  getLocalStorageKey,
  hashPersistedState,
  mergeStates,
  parsePersistedState,
  toCloudPreferences,
} from '../src/lib/storage';
import { GuideSyncEngine } from '../src/lib/syncEngine';
import type { GuidePersistedState } from '../src/types/guide';

function createMemoryStorage() {
  const store = new Map<string, string>();
  return {
    store,
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };
}

describe('Phase 5 Playstyle Modes, Pre-Cutoff Gates, Companion Mirror & Cloud Sync Isolation', () => {
  it('computes dynamic Playstyle Mode totals and never hides permanent missables or Points of No Return', () => {
    expect(getPlaystyleStepIds('story')).toHaveLength(17);
    expect(getPlaystyleStepIds('platinum')).toHaveLength(26);
    expect(getPlaystyleStepIds('100%')).toHaveLength(32);

    expect(getPlaystyleTrackableIds('story')).toHaveLength(21);
    expect(getPlaystyleTrackableIds('platinum')).toHaveLength(82);
    expect(getPlaystyleTrackableIds('100%')).toHaveLength(415);

    // Points of No Return & permanent missable step ALWAYS stay visible across all modes
    for (const mode of ['story', 'platinum', '100%'] as const) {
      expect(isStepVisibleForPlaystyle('step-14', mode)).toBe(true); // Ch. 4 VIP Suite lockout
      expect(isStepVisibleForPlaystyle('step-27', mode)).toBe(true); // Ch. 7 Point of No Return
      expect(isStepVisibleForPlaystyle('step-28', mode)).toBe(true); // Capturing Imperial Capital
      expect(isStepVisibleForPlaystyle('step-30', mode)).toBe(true); // Ch. 8 Permanent Missables
      for (const ch8Id of ALL_CH8_SCENE_IDS) {
        expect(getPlaystyleTrackableIds(mode)).toContain(ch8Id);
      }
    }

    // NG+ Code Crimson steps hide in story & platinum, visible in 100%
    for (const ccStepId of CODE_CRIMSON_STEP_IDS) {
      expect(isStepVisibleForPlaystyle(ccStepId, 'story')).toBe(false);
      expect(isStepVisibleForPlaystyle(ccStepId, 'platinum')).toBe(false);
      expect(isStepVisibleForPlaystyle(ccStepId, '100%')).toBe(true);
    }

    // Dynamic percentage calculation
    const storyDoneChecked: Record<string, true> = {};
    for (const id of getPlaystyleTrackableIds('story')) {
      storyDoneChecked[id] = true;
    }
    const storySummary = getPlaystyleSummary(storyDoneChecked, 'story', 'ps4');
    const platSummary = getPlaystyleSummary(storyDoneChecked, 'platinum', 'ps4');
    const fullSummary = getPlaystyleSummary(storyDoneChecked, '100%', 'ps4');

    expect(storySummary.done).toBe(21);
    expect(storySummary.total).toBe(21);
    expect(storySummary.percent).toBe(100);
    expect(platSummary.percent).toBeLessThan(100);
    expect(fullSummary.percent).toBeLessThan(platSummary.percent);

    // Completing Platinum mode targets hits 100% in platinum without requiring Code Crimson or 415 items
    const platDoneChecked: Record<string, true> = {};
    for (const id of getPlaystyleTrackableIds('platinum')) {
      platDoneChecked[id] = true;
    }
    expect(getPlaystyleSummary(platDoneChecked, 'platinum', 'xbox').percent).toBe(100);
    expect(getPlaystyleSummary(platDoneChecked, '100%', 'xbox').percent).toBeLessThan(100);
    expect(CORE_ACHIEVEMENT_IDS.every((id) => getPlaystyleTrackableIds('platinum').includes(id))).toBe(true);
  });

  it('evaluates live Pre-Cutoff Gates listing ONLY unchecked items and turning Safe to Advance at 0 remaining', () => {
    const step30 = CAMPAIGN_WALKTHROUGH.find((s) => s.id === 'step-30');
    const ch8Gate = step30?.preCutoffGate;
    expect(ch8Gate).toBeDefined();
    expect(ch8Gate?.recoveryStatus).toBe('permanent');

    // Ch. 8 permanent missables stay enforced even in Story / Casual mode
    for (const mode of ['story', 'platinum', '100%'] as const) {
      const openEval = evaluatePreCutoffGate(ch8Gate!, { 'ch8-01': true, 'ch8-02': true }, mode);
      expect(openEval.safeToAdvance).toBe(false);
      expect(openEval.completedCount).toBe(2);
      expect(openEval.remainingItems.map((i) => i.id)).toEqual(['ch8-03', 'ch8-04']);
      expect(openEval.remainingItems.every((i) => i.isPermanentMissable)).toBe(true);

      const safeEval = evaluatePreCutoffGate(
        ch8Gate!,
        { 'ch8-01': true, 'ch8-02': true, 'ch8-03': true, 'ch8-04': true },
        mode,
      );
      expect(safeEval.safeToAdvance).toBe(true);
      expect(safeEval.remainingItems).toHaveLength(0);
    }

    // Ch. 7 Point of No Return gate adapts cleanly to Platinum vs True 100%
    const step27 = CAMPAIGN_WALKTHROUGH.find((s) => s.id === 'step-27');
    const ch7Gate = step27?.preCutoffGate;
    expect(ch7Gate).toBeDefined();
    expect(ch7Gate?.recoveryStatus).toBe('next-playthrough');

    const platIds = [...CH7_CUTOFF_ACHIEVEMENT_IDS, 'trial-16', 'end-01', 'end-06'];
    const platChecked: Record<string, true> = Object.fromEntries(platIds.map((id) => [id, true]));
    expect(evaluatePreCutoffGate(ch7Gate!, platChecked, 'platinum').safeToAdvance).toBe(true);
    expect(evaluatePreCutoffGate(ch7Gate!, platChecked, '100%').safeToAdvance).toBe(false);

    // Ch. 4 VIP Suite lockout gate never self-references step-14; requires NG+ tasks in 100% only
    const step14 = CAMPAIGN_WALKTHROUGH.find((s) => s.id === 'step-14');
    expect(step14?.preCutoffGate?.id).toBe('gate-ch4-vip');
    expect(step14?.preCutoffGate?.trackableIds).not.toContain('step-14');
    const vipStoryEval = evaluatePreCutoffGate(step14!.preCutoffGate!, {}, 'story');
    expect(vipStoryEval.totalTracked).toBe(0);
    expect(vipStoryEval.safeToAdvance).toBe(true);
    expect(vipStoryEval.manualReminders.length).toBeGreaterThan(0);

    const vipFullOpen = evaluatePreCutoffGate(step14!.preCutoffGate!, {}, '100%');
    expect(vipFullOpen.safeToAdvance).toBe(false);
    expect(vipFullOpen.remainingItems.map((i) => i.id)).toEqual(['task-31', 'task-32']);
    expect(
      evaluatePreCutoffGate(
        step14!.preCutoffGate!,
        { 'task-31': true, 'task-32': true },
        '100%',
      ).safeToAdvance,
    ).toBe(true);

    // Non-permanent gates never demand 100% checklists in Story mode, and no gate ever self-references its host step
    for (const step of CAMPAIGN_WALKTHROUGH) {
      if (!step.preCutoffGate) continue;
      expect(step.preCutoffGate.trackableIds).not.toContain(step.id);
      expect(step.preCutoffGate.platinumTrackableIds ?? []).not.toContain(step.id);
      expect(step.preCutoffGate.storyTrackableIds ?? []).not.toContain(step.id);
      if (step.id !== 'step-30') {
        expect(evaluatePreCutoffGate(step.preCutoffGate, {}, 'story').totalTracked).toBe(0);
      }
    }
  });

  it('mirrors companion status to ff-guides:companion:ff-type-0 safely in private browsing and never leaks spoilers', () => {
    expect(COMPANION_MIRROR_KEY).toBe('ff-guides:companion:ff-type-0');

    const mem = createMemoryStorage();
    const state = parsePersistedState({
      checked: { 'step-01': true, 'step-03': true },
      preferences: { spoilerSafe: true },
    });

    expect(writeCompanionMirror(state, 'platinum', true, mem)).toBe(true);
    const raw = mem.getItem(COMPANION_MIRROR_KEY);
    expect(raw).not.toBeNull();

    const parsed = JSON.parse(raw!);
    expect(parsed.playstyle).toBe('platinum');
    expect(parsed.focusMode).toBe(true);
    expect(typeof parsed.currentLabel).toBe('string');
    expect(typeof parsed.nextCutoff).toBe('string');
    expect(typeof parsed.updatedAt).toBe('string');
    expect(readCompanionSettings(mem)).toEqual({ playstyle: 'platinum', focusMode: true });

    // Spoiler-safe companion summary never leaks late-game plot names
    const lateState = parsePersistedState({
      checked: Object.fromEntries(
        getPlaystyleStepIds('100%')
          .filter((id) => id !== 'step-31' && id !== 'step-32')
          .map((id) => [id, true]),
      ),
      preferences: { spoilerSafe: true },
    });
    const summary = buildCompanionSummary(lateState, '100%', false, '2026-12-29T00:00:00.000Z');
    expect(`${summary.currentLabel} ${summary.nextCutoff}`).not.toMatch(
      /Pand(?:ae|æ)monium|Rursan|Verdict:\s*Finis|Tempus\s+Finis|Nox\s+Suzaku/i,
    );

    // Private browsing & blocked window.localStorage getter failures are swallowed cleanly
    const throwingStorage = {
      getItem: () => {
        throw new Error('SecurityError');
      },
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
    };
    expect(readCompanionSettings(throwingStorage)).toEqual({ playstyle: '100%', focusMode: false });
    expect(writeCompanionMirror(state, 'story', true, throwingStorage)).toBe(false);

    const blockedWindow = {};
    Object.defineProperty(blockedWindow, 'localStorage', {
      get() {
        throw new Error('SecurityError: Access is denied');
      },
    });
    vi.stubGlobal('window', blockedWindow);
    try {
      expect(readCompanionSettings()).toEqual({ playstyle: '100%', focusMode: false });
      expect(writeCompanionMirror(state, 'story', true)).toBe(false);
    } finally {
      vi.unstubAllGlobals();
    }
    expect(parseCompanionSettings({ playstyle: 'invalid', focusMode: 'yes' })).toEqual({
      playstyle: '100%',
      focusMode: false,
    });

    // Next cutoff progresses to Ch. 8 permanent cutoff once Ch. 7 is cleared
    const preCh8Checked: Record<string, true> = {
      'step-06': true,
      'end-06': true,
      'step-09': true,
      'task-17': true,
      'step-11': true,
      'task-26': true,
      'task-27': true,
      'step-14': true,
      'step-20': true,
      'step-25': true,
      'step-27': true,
      'step-28': true,
      ...Object.fromEntries(CH7_CUTOFF_ACHIEVEMENT_IDS.map((id) => [id, true])),
    };
    const ch8Next = getNextMissableCutoff(preCh8Checked, 'platinum');
    expect(ch8Next?.stepId).toBe('step-30');
    expect(ch8Next?.recoveryStatus).toBe('permanent');
    expect(ch8Next?.remainingCount).toBe(4);
  });

  it('keeps playstyle & focusMode completely outside GuideSyncEngine so cloud state adoption NEVER overwrites playstyle', async () => {
    const companionStorage = createMemoryStorage();
    const localProgress = new Map<string, GuidePersistedState>();
    const cloudProgress = new Map<string, GuidePersistedState>([
      [
        'u-cloud',
        parsePersistedState({
          checked: { 'step-01': true, 'crys-01': true },
          preferences: { theme: 'light', activeChapter: 3 },
        }),
      ],
    ]);

    // User selects 'platinum' playstyle and enables focusMode in local companion storage before signing in.
    writeCompanionMirror(createDefaultState(), 'platinum', true, companionStorage);

    let adoptedState = createDefaultState();
    const engine = new GuideSyncEngine(
      createDefaultState(),
      {
        readCloud: async (uid) => cloudProgress.get(uid) ?? null,
        writeCloudConditional: async (uid, next) => {
          cloudProgress.set(uid, parsePersistedState(structuredClone(next)));
          return { status: 'saved', hash: hashPersistedState(next) };
        },
        readLocal: (uid) => localProgress.get(uid ?? '__guest__') ?? createDefaultState(),
        hasLocalRecord: (uid) => localProgress.has(uid ?? '__guest__'),
        writeLocal: (uid, next) => {
          localProgress.set(uid ?? '__guest__', parsePersistedState(structuredClone(next)));
          return true;
        },
      },
      {
        onStateChange: (s) => {
          adoptedState = s;
        },
        onStatusChange: () => {},
        onErrorChange: () => {},
        onConflictChange: () => {},
      },
    );

    // Signing in adopts the cloud document (which has no playstyle/focusMode fields).
    await engine.handleAuthChange('u-cloud');
    expect(adoptedState.checked).toEqual({ 'step-01': true, 'crys-01': true });

    // Cloud payload keeps strictly the Firestore-allowlisted preference keys (no playstyle/focusMode).
    const cloudPrefs = toCloudPreferences(adoptedState.preferences);
    expect(Object.keys(cloudPrefs).length).toBeLessThanOrEqual(8);
    expect(cloudPrefs).not.toHaveProperty('playstyle');
    expect(cloudPrefs).not.toHaveProperty('focusMode');

    // Companion storage still holds the user's chosen 'platinum' playstyle and focusMode: true!
    expect(readCompanionSettings(companionStorage)).toEqual({
      playstyle: 'platinum',
      focusMode: true,
    });

    // Re-mirroring after cloud adoption preserves playstyle/focusMode cleanly.
    const settingsAfterAdopt = readCompanionSettings(companionStorage);
    writeCompanionMirror(
      adoptedState,
      settingsAfterAdopt.playstyle,
      settingsAfterAdopt.focusMode,
      companionStorage,
    );
    expect(readCompanionSettings(companionStorage)).toEqual({
      playstyle: 'platinum',
      focusMode: true,
    });

    // Even mergeStates never alters companion storage.
    const merged = mergeStates(
      parsePersistedState({ checked: { 'step-01': true } }),
      adoptedState,
    );
    expect(Object.keys(toCloudPreferences(merged.preferences)).length).toBeLessThanOrEqual(8);
    expect(readCompanionSettings(companionStorage)).toEqual({
      playstyle: 'platinum',
      focusMode: true,
    });
  });

  it('validates all inline shop IDs, boss quick-card bestiary IDs, gate trackable IDs, watchpoint recovery statuses, and search coverage', () => {
    const validShopIds = new Set(ORIENCE_SHOPS.map((s) => s.id));
    const validBestiaryIds = new Set(RUBICUS_BESTIARY.map((b) => b.id));
    const validTrackableIds = new Set(ALL_TRACKABLE_IDS);

    let totalShopCards = 0;
    let totalBossCards = 0;
    let totalGates = 0;

    for (const step of CAMPAIGN_WALKTHROUGH) {
      for (const shop of step.shopUnlocks ?? []) {
        totalShopCards += 1;
        expect(validShopIds.has(shop.shopId), `Invalid shopId "${shop.shopId}" on ${step.id}`).toBe(
          true,
        );
        expect(shop.recommendedBuys.length).toBeGreaterThan(0);
      }

      for (const card of step.bossQuickCards ?? []) {
        totalBossCards += 1;
        expect(
          validBestiaryIds.has(card.bestiaryId),
          `Invalid bestiaryId "${card.bestiaryId}" on ${step.id}`,
        ).toBe(true);
      }

      if (step.preCutoffGate) {
        totalGates += 1;
        for (const id of [
          ...step.preCutoffGate.trackableIds,
          ...(step.preCutoffGate.platinumTrackableIds ?? []),
          ...(step.preCutoffGate.storyTrackableIds ?? []),
        ]) {
          expect(
            validTrackableIds.has(id),
            `Invalid gate trackableId "${id}" on ${step.id}`,
          ).toBe(true);
        }
      }
    }

    expect(totalShopCards).toBeGreaterThanOrEqual(20);
    expect(totalBossCards).toBeGreaterThanOrEqual(10);
    expect(totalGates).toBeGreaterThanOrEqual(9);

    // Every watchpoint carries a normalized recoveryStatus; only Ch. 8 PT1 scenes are permanent
    for (const wp of CRITICAL_WATCHPOINTS) {
      expect(wp.recoveryStatus).toBeDefined();
      if (wp.id === 'wp-ch8-four-pt1-rubicus-scenes') {
        expect(wp.recoveryStatus).toBe('permanent');
      } else {
        expect(wp.recoveryStatus).not.toBe('permanent');
      }
    }

    // Newly indexed inline walkthrough notes & mechanic intros are searchable in Spoiler-Safe mode
    const safeIndex = getSearchIndex(true);
    for (const [query, expectedStepId] of [
      ['Aki Fuyu 40,000 Gil', 'step-30'],
      ['Class First Moogle 500 Hours', 'step-04'],
      ['VIP Suite Trey Sice Rem', 'step-14'],
      ['Amiter Mythril Weapon Tier', 'step-27'],
      ['Cactuar Blossom', 'step-18'],
      ['Killsight Breaksight Mystery of Magic', 'step-01'],
      ['Support Points Backup from Akademeia', 'step-02'],
    ] as const) {
      const res = runSearchWithTotal(safeIndex, query, 15);
      expect(
        res.items.some((i) => i.targetAnchorId === expectedStepId),
        `Expected query "${query}" to match ${expectedStepId}`,
      ).toBe(true);
    }
  });

  it('renders earned mechanic introductions and hides future-system UI cards on early chapters until unlocked', () => {
    expect(canShowLaterRuns({}, true)).toBe(false);
    expect(canShowLaterRuns({}, false)).toBe(true);
    expect(canShowLaterRuns({ 'step-32': true }, true)).toBe(true);
    expect(canShowLaterRuns({ 'ach-09': true }, true)).toBe(true);
    expect(canShowLaterRuns({ 'step-08': true }, true)).toBe(true);
    expect(canShowLaterRuns({ 'lec-ng-01': true }, true)).toBe(true);

    const renderWalkthroughAt = (
      activeChapter: number,
      checked: Record<string, true> = {},
      spoilerSafe = true,
    ): string => {
      const mem = createMemoryStorage();
      mem.setItem(
        getLocalStorageKey(null),
        JSON.stringify(
          parsePersistedState({
            checked,
            preferences: { activeChapter, spoilerSafe },
          }),
        ),
      );
      vi.stubGlobal('window', { localStorage: mem });
      try {
        return renderToStaticMarkup(
          createElement(
            GuideProgressProvider,
            null,
            createElement(CampaignWalkthroughView, {
              pendingNav: null,
              onConsumeNav: () => {},
            }),
          ),
        );
      } finally {
        vi.unstubAllGlobals();
      }
    };

    // Chapter 1 blind first run: introduces Killsight/Breaksight & Phantoma; hides Free Time Budget, Code Crimson, Finis, Tower
    const ch1Html = renderWalkthroughAt(1);
    expect(ch1Html).toContain('Killsight and Breaksight');
    expect(ch1Html).toContain('Phantoma');
    expect(ch1Html).not.toContain('Free Time Budget');
    expect(ch1Html).not.toMatch(/\b(Code\s+Crimson|Tower\s+of\s+Agito|Finis)\b/i);

    // Chapter 2 blind first run: introduces Free Time, SPP, Altocrystarium, Tasks, Chocobo breeding, Eidolons; hides Code Crimson step & Finis column
    const ch2FirstRunHtml = renderWalkthroughAt(2);
    expect(ch2FirstRunHtml).toContain('Free Time Budget');
    expect(ch2FirstRunHtml).toContain('Support Points (SPP)');
    expect(ch2FirstRunHtml).toContain('Altocrystarium');
    expect(ch2FirstRunHtml).toContain('Chocobo breeding');
    expect(ch2FirstRunHtml).toContain('Unlocking and using Eidolons');
    expect(ch2FirstRunHtml).not.toContain('Operation Breakthrough');
    expect(ch2FirstRunHtml).not.toMatch(/\b(Code\s+Crimson|Tower\s+of\s+Agito|Finis)\b/i);

    // Chapter 4 blind first run: hides NG+-only task-32 (The Power of Friendship) from Pre-Cutoff Gate
    const ch4FirstRunHtml = renderWalkthroughAt(4);
    expect(ch4FirstRunHtml).not.toContain('The Power of Friendship');

    // After finishing the finale (step-32 checked): Code Crimson, Finis & Playthrough 2 notes render on Chapter 2
    const ch2LaterRunHtml = renderWalkthroughAt(2, { 'step-32': true }, true);
    expect(ch2LaterRunHtml).toContain('Operation Breakthrough');
    expect(ch2LaterRunHtml).toContain('Code Crimson');
    expect(ch2LaterRunHtml).toContain('Finis');
    expect(ch2LaterRunHtml).toContain('Playthrough 2 &amp; Later Runs');
  });
});
