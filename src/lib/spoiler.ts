// Final Fantasy Type-0 HD spoiler redaction rules.
// Protects late-game plot identities, Pandæmonium final-dungeon reveals, Code Crimson twists,
// and secret superboss/epilogue names when spoilerSafe === true, while NEVER redacting early
// Class Zero companions, Free Time rules, combat/SPP mechanics, or missable cutoff warnings.
const SPOILER_REPLACEMENTS: readonly [RegExp, string][] = [
  [/(?:\bThe\s+)?\bRurs(?:an|us)\s+Arbiter['’]s\b/gi, "The Final Boss's"],
  [/(?:\bThe\s+)?\bRurs(?:an|us)\s+Arbiter\b/gi, 'The Final Boss'],
  [/\bRursan\s+Reaver['’]s\b/gi, "Final-Dungeon Reaver's"],
  [/\bRursan\s+Reavers\b/gi, 'Final-Dungeon Reavers'],
  [/\bRursan\s+Reaver\b/gi, 'Final-Dungeon Reaver'],
  [/\bCid['’]s\s+Crucibles\b/gi, 'Final-Dungeon Crucibles'],
  [/\bCid['’]s\s+Crucible\b/gi, 'Final-Dungeon Crucible'],
  [/\bl['’]Cie\s+Rem['’]s\s+Crystal\b/gi, "Final-Dungeon l'Cie Crystal A"],
  [/\bRem['’]s\s+Crystal\b/gi, "Final-Dungeon l'Cie Crystal A"],
  [/\bl['’]Cie\s+Rem['’]s\b/gi, "Final-Dungeon l'Cie Crystal A's"],
  [/\bl['’]Cie\s+Rem\b/gi, "Final-Dungeon l'Cie Crystal A"],
  [/\bl['’]Cie\s+Machina['’]s\s+Crystal\b/gi, "Final-Dungeon l'Cie Crystal B"],
  [/\bMachina['’]s\s+Crystal\b/gi, "Final-Dungeon l'Cie Crystal B"],
  [/\bl['’]Cie\s+Machina['’]s\b/gi, "Final-Dungeon l'Cie Crystal B's"],
  [/\bl['’]Cie\s+Machina\b/gi, "Final-Dungeon l'Cie Crystal B"],
  [/\bMachina['’]s\s+Struggle\b/gi, 'Chapter 7 Code Crimson Mission'],
  [/(?:\bThe\s+)?\bNox\s+Suzaku['’]s\b/gi, "Secret Overworld Superboss's"],
  [/(?:\bThe\s+)?\bNox\s+Suzaku\b/gi, 'Secret Overworld Superboss'],
  [/(?:\bThe\s+)?\bTempus\s+Finis\b/gi, 'The Final Crisis'],
  [/(?:\bChapter\s+8\s*[:—–-]\s*)?\bVerdict:\s*Finis\b/gi, 'Chapter 8: The Final Chapter'],
  [/(?:\bThe\s+)?\bInvasion\s+of\s+the\s+Rursus\b/gi, 'Final Chapter Mission'],
  [/\bPand(?:ae|æ)monium\b/gi, 'Final Dungeon'],
  [/\bBecome\s+l['’]Cie\b/gi, 'Alternate Bad-End Choice'],
  [/(?:\bThe\s+)?\bChapter\s+of\s+Truth\b/gi, 'Post-Clear Rubicus Epilogue'],
  [/(?:\bThe\s+)?\bChapter\s+of\s+Darkness\b/gi, 'Alternate Bad-End Branch'],
  [/(?:\bThe\s+)?\bIce\s+Reaper\s+Resurrected(?:!\?|!|\?)?/gi, 'Kazusa Finale Scene'],
];

export function redactSpoilers(text: string, spoilerSafe: boolean): string {
  if (!spoilerSafe) return text;
  let out = text;
  for (const [pattern, replacement] of SPOILER_REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

export function cleanSpoilerText(text: string, spoilerSafe: boolean): string {
  return redactSpoilers(text, spoilerSafe);
}

export function safeTitle(
  realTitle: string,
  spoilerSafeTitle: string | undefined,
  spoilerSafe: boolean,
): string {
  if (!spoilerSafe) return realTitle;
  return spoilerSafeTitle ? redactSpoilers(spoilerSafeTitle, true) : redactSpoilers(realTitle, true);
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollElementIntoView(el: HTMLElement | null): void {
  if (!el) return;
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
  if (!el.hasAttribute('tabindex')) {
    el.setAttribute('tabindex', '-1');
  }
  el.focus({ preventScroll: true });
}

export function scrollAndFocusElement(id: string): void {
  if (typeof document === 'undefined' || !id) return;
  scrollElementIntoView(document.getElementById(id));
}
