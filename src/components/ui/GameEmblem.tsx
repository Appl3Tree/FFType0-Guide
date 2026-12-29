import { OrienceCogWatermark } from './GameIcons';

interface Type0EmblemMarkProps {
  size?: number;
  className?: string;
}

/**
 * Compact square Type-0 Emblem Mark for the Akademeia Command Rail, mobile header,
 * drawer, and loading states: sweeping vermilion calligraphy Enso brush ring +
 * Orience cog ticks + bold slashed Roman-zero (0) + Suzaku feather-blade crest.
 */
export function Type0EmblemMark({ size = 36, className = '' }: Type0EmblemMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Stark 0px square dossier plate */}
      <rect
        x="1.5"
        y="1.5"
        width="77"
        height="77"
        fill="var(--emblem-plate)"
        stroke="var(--vermilion)"
        strokeWidth="2.5"
      />
      {/* Corner military registration wedges */}
      <polygon points="1.5,1.5 15,1.5 1.5,15" fill="var(--vermilion)" />
      <polygon points="78.5,78.5 66,78.5 78.5,66" fill="var(--accent-brass)" />

      {/* Subtle Orience clockwork cog ring */}
      <circle
        cx="40"
        cy="40"
        r="30"
        stroke="var(--emblem-cog)"
        strokeWidth="4"
        strokeDasharray="5 4.4"
      />

      {/* Sweeping Japanese vermilion calligraphy ink-brush Enso ring */}
      <path
        d="M57 18 C43 9, 20 13, 13 30 C7 45, 14 64, 32 69 C48 73, 66 63, 69 45 C70.5 36, 67 28, 63 23 C65 31, 65 40, 62 48 C57 60, 43 65, 31 61 C19 57, 15 43, 20 31 C26 19, 43 16, 55 23 Z"
        fill="var(--vermilion)"
      />
      {/* Dry-brush calligraphic exit flick */}
      <path
        d="M59 15 L69 22 L62 21 Z"
        fill="var(--vermilion)"
      />
      <path
        d="M17 61 L11 67 L20 65 Z"
        fill="var(--vermilion)"
        opacity="0.85"
      />

      {/* Bold Roman-Zero (0) */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M40 20 C49.5 20, 55 28.2, 55 40 C55 51.8, 49.5 60, 40 60 C30.5 60, 25 51.8, 25 40 C25 28.2, 30.5 20, 40 20 Z M40 27.5 C34.8 27.5, 32.2 32.5, 32.2 40 C32.2 47.5, 34.8 52.5, 40 52.5 C45.2 52.5, 47.8 47.5, 47.8 40 C47.8 32.5, 45.2 27.5, 40 27.5 Z"
        fill="var(--emblem-ink)"
      />

      {/* Vermilion Bird Suzaku feather-blade crest sweeping across the zero */}
      <path
        d="M38.5 39 L22 29.5 L26 35 L19.5 36.5 L27.5 41.5 L24 45 L35.5 44 Z"
        fill="var(--vermilion)"
      />
      <path
        d="M41.5 39 L58 29.5 L54 35 L60.5 36.5 L52.5 41.5 L56 45 L44.5 44 Z"
        fill="var(--vermilion)"
      />
      {/* 12-o'clock l'Cie crystal spire & tail blade */}
      <polygon points="40,12 43.2,21 40,19.2 36.8,21" fill="var(--accent-brass)" />
      <polygon points="40,66 43.4,54 40,56.5 36.6,54" fill="var(--vermilion)" />

      {/* Iconic Type-0 diagonal crimson sword-slash bisecting the zero */}
      <polygon
        points="20,61 57,17 62,17 25,61"
        fill="var(--emblem-plate)"
      />
      <polygon
        points="21.5,60 58,17.5 60.8,17.5 24.3,60"
        fill="var(--vermilion)"
      />
      {/* Central crystal glint */}
      <polygon points="40,36 44,40 40,44 36,40" fill="var(--accent-brass)" />
    </svg>
  );
}

/**
 * Full-scale overlapping Type-0 Title-Screen Calligraphy Artwork SVG:
 * Sweeping vermilion Japanese ink-brush Enso circle, Orience clockwork cog,
 * monumental slashed Roman-zero (0), and Suzaku Vermilion Bird feather-blade crest.
 * Positioned directly behind/intersecting the bold FINAL FANTASY TYPE-0 HD typography.
 */
function Type0TitleArtSvg() {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full"
    >
      {/* Subtle engraved Orience clockwork cog arc behind the calligraphy ring */}
      <g stroke="var(--emblem-cog)" fill="var(--emblem-cog)">
        <circle cx="176" cy="110" r="88" fill="none" strokeWidth="10" strokeDasharray="11 8" />
        <circle cx="176" cy="110" r="76" fill="none" strokeWidth="2" />
        <circle cx="176" cy="110" r="56" fill="none" strokeWidth="1.2" strokeDasharray="4 5" />
        <path d="M176 8 V42 M176 178 V212 M74 110 H108 M244 110 H278" strokeWidth="1.6" />
      </g>

      {/* Outer sweeping Japanese vermilion calligraphy ink-brush ring (Enso-style slashed arc) */}
      <path
        d="M236 33 C196 4, 128 8, 95 48 C62 88, 67 151, 112 183 C156 214, 224 206, 257 161 C274 137, 279 107, 271 80 C268 70, 263 62, 256 54 C261 74, 261 98, 253 121 C240 158, 200 183, 159 179 C117 175, 89 141, 93 99 C97 56, 136 25, 181 26 C201 26.5, 220 33, 234 45 Z"
        fill="var(--vermilion)"
      />
      {/* Secondary dry-brush outer bristle sweep */}
      <path
        d="M119 19 C92 31, 71 58, 64 90 C69 65, 89 41, 116 29 Z"
        fill="var(--vermilion)"
        opacity="0.72"
      />
      <path
        d="M244 184 C269 165, 286 133, 286 98 C280 128, 263 157, 237 176 Z"
        fill="var(--vermilion)"
        opacity="0.62"
      />
      {/* Tapered sumi-e ink-flick splinters & dry-brush exit strokes */}
      <polygon points="241,25 274,47 254,44 236,34" fill="var(--vermilion)" />
      <polygon points="266,54 287,67 271,64" fill="var(--vermilion)" opacity="0.78" />
      <polygon points="82,163 54,183 78,175 94,167" fill="var(--vermilion)" opacity="0.82" />
      <polygon points="62,139 42,147 64,145" fill="var(--vermilion)" opacity="0.58" />

      {/* HD Logo Imperial Gold / Brass crystal particle motes */}
      <g fill="var(--accent-brass)">
        <polygon points="176,10 181,22 176,19 171,22" />
        <polygon points="295,46 299,50 295,54 291,50" />
        <polygon points="58,64 61.5,67.5 58,71 54.5,67.5" />
        <polygon points="282,168 285.5,171.5 282,175 278.5,171.5" />
        <polygon points="94,196 97,199 94,202 91,199" />
        <rect x="249" y="20" width="3.5" height="3.5" transform="rotate(45 250.7 21.7)" />
        <rect x="70" y="122" width="3" height="3" transform="rotate(45 71.5 123.5)" />
      </g>

      {/* Monumental Roman-Zero (0) forged in stark silhouette behind the title slash */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M176 42 C209 42, 229 69, 229 110 C229 151, 209 178, 176 178 C143 178, 123 151, 123 110 C123 69, 143 42, 176 42 Z M176 62 C156 62, 145 81, 145 110 C145 139, 156 158, 176 158 C196 158, 207 139, 207 110 C207 81, 196 62, 176 62 Z"
        fill="var(--emblem-zero-ghost)"
        stroke="var(--vermilion)"
        strokeWidth="2.5"
      />

      {/* Vermilion Bird Suzaku feather-blade crest erupting through the calligraphy circle */}
      {/* Left swept feather-blade wing */}
      <path
        d="M171 108 L100 66 L116 88 L88 94 L123 114 L106 128 L156 124 Z"
        fill="var(--vermilion)"
        opacity="0.92"
      />
      {/* Right swept feather-blade wing */}
      <path
        d="M181 108 L252 66 L236 88 L264 94 L229 114 L246 128 L196 124 Z"
        fill="var(--vermilion)"
        opacity="0.92"
      />
      {/* Inner brass avian wing filigree */}
      <path
        d="M169 109 L121 84 L134 102 L117 107 L154 118 Z"
        fill="var(--accent-brass)"
        opacity="0.72"
      />
      <path
        d="M183 109 L231 84 L218 102 L235 107 L198 118 Z"
        fill="var(--accent-brass)"
        opacity="0.72"
      />
      {/* Upper Suzaku crest spire & lower fanned tail blades */}
      <polygon points="176,26 186,58 176,50 166,58" fill="var(--accent-brass)" />
      <polygon points="176,196 189,144 176,156 163,144" fill="var(--vermilion)" />
      <polygon points="176,184 182,154 176,160 170,154" fill="var(--accent-brass)" opacity="0.82" />

      {/* Dramatic diagonal Type-0 blade slash cutting cleanly through the zero & ring */}
      <polygon
        points="92,196 248,18 262,18 106,196"
        fill="var(--emblem-paper)"
      />
      <polygon
        points="96,195 251,19 258,19 103,195"
        fill="var(--vermilion)"
      />

      {/* Central Suzaku l'Cie diamond core */}
      <polygon
        points="176,94 191,110 176,126 161,110"
        fill="var(--emblem-paper)"
        stroke="var(--accent-brass)"
        strokeWidth="2.4"
      />
      <polygon points="176,101 184,110 176,119 168,110" fill="var(--vermilion)" />
    </svg>
  );
}

interface GameEmblemProps {
  platformBadge: string;
  platformPercent: number;
  achievementsDone: number;
  achievementsTotal: number;
  overallPercent: number;
  overallDone: number;
  overallTotal: number;
  activeModeLabel?: string;
  activeModeTagline?: string;
  activeModePercent?: number;
  activeModeDone?: number;
  activeModeTotal?: number;
}

/**
 * Main-Menu Title Emblem — Authentic Final Fantasy Type-0 HD asymmetric
 * split-diagonal propaganda title-screen lockup.
 *
 * Bold FINAL FANTASY TYPE-0 HD typography slashes directly across the sweeping
 * vermilion calligraphy ink-brush circle (0) and Suzaku feather-blade crest,
 * flanked by an asymmetric vermilion-crimson diagonal dossier wedge.
 */
export function GameEmblem({
  platformBadge,
  platformPercent,
  achievementsDone,
  achievementsTotal,
  overallPercent,
  overallDone,
  overallTotal,
  activeModeLabel,
  activeModeTagline,
  activeModePercent,
  activeModeDone,
  activeModeTotal,
}: GameEmblemProps) {
  const displayModeLabel = activeModeLabel ?? 'True 100% Readiness';
  const displayTagline = activeModeTagline ?? '3-PLAYTHROUGH CODEX';
  const displayPercent = activeModePercent ?? overallPercent;
  const displayDone = activeModeDone ?? overallDone;
  const displayTotal = activeModeTotal ?? overallTotal;
  return (
    <div className="t0-title-stage relative overflow-hidden">
      {/* Subtle monumental Orience clockwork cog watermark anchored behind the stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 -top-12 text-[var(--emblem-cog)] opacity-60 sm:-left-6 sm:-top-10"
      >
        <OrienceCogWatermark className="h-52 w-52 sm:h-64 sm:w-64" />
      </div>

      {/* Desktop Asymmetric Split-Diagonal Crimson Propaganda Wedge (right flank) */}
      <div aria-hidden="true" className="t0-title-crimson-wedge hidden lg:block" />

      <div className="relative z-10 grid lg:grid-cols-[minmax(0,1fr)_270px] xl:grid-cols-[minmax(0,1fr)_300px]">
        {/* Left/Center Stage: Slash-Through Calligraphy Title Lockup */}
        <div className="relative px-4 py-6 sm:px-7 sm:py-7 lg:pr-8">
          {/* Top Military Dispatch Eyebrow */}
          <div className="relative z-20 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center bg-[var(--vermilion)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent-crimson-ink)]">
              DOCKET 00
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent-crimson-strong)]">
              DOMINION OF RUBRUM // VERMILION PERISTYLIUM
            </span>
          </div>

          {/* Core Asymmetric Slash-Through Lockup: Typography Slashing Across the Calligraphy Circle */}
          <div className="relative mt-4 min-h-[156px] sm:min-h-[188px]">
            {/* Overlapping Calligraphy Enso Circle + Slashed 0 + Suzaku Crest Artwork */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-5 h-[190px] w-[285px] opacity-85 sm:left-[120px] sm:right-auto sm:-top-7 sm:h-[224px] sm:w-[348px] lg:left-[150px]"
            >
              <Type0TitleArtSvg />
            </div>

            {/* Monumental Title Typography Slashing Directly Across the Calligraphy Ring */}
            <div className="relative z-20 pt-2 sm:pt-3">
              <h1 className="t0-title-slash-text font-codex font-bold leading-none text-[var(--text-primary)]">
                <span className="block text-sm font-bold tracking-[0.34em] text-[var(--text-secondary)] sm:text-base">
                  FINAL FANTASY
                </span>
                <span className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <span className="text-5xl font-bold tracking-[0.03em] sm:text-6xl">
                    TYPE-0
                  </span>
                  <span className="text-4xl font-bold tracking-[0.04em] text-[var(--accent-brass-strong)] sm:text-5xl">
                    HD
                  </span>
                  <span
                    aria-hidden="true"
                    className="t0-hanko-seal ml-0.5 inline-flex items-center px-2 py-0.5 text-base font-bold leading-none sm:text-lg"
                  >
                    零式
                  </span>
                </span>
              </h1>

              {/* Signature Type-0 Razor Horizontal Title Underline Terminating in Crimson Slash */}
              <div aria-hidden="true" className="t0-title-underline mt-2.5 max-w-xl" />

              {/* Slanted Crimson Sub-Ribbon */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="t0-slash-ribbon inline-flex items-center px-3 py-1 font-codex text-xs font-bold uppercase tracking-[0.14em] sm:text-sm">
                  Class Zero // Crimson Codex 100% Command Hub
                </span>
              </div>

              <p className="mt-3 max-w-2xl text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                Track your single-run Platform 100% trophy sweep alongside a full three-playthrough
                True 100% Perfect campaign — Chapter 7 cutoffs, Chapter 8 Playthrough 1 farewell
                scenes, New Game+ Code Crimson sorties, and Playthrough 3 True Gilgamesh.
              </p>
            </div>
          </div>
        </div>

        {/* Right Asymmetric Crimson Propaganda Wedge (desktop) / Bottom Crimson Telemetry Band (<lg) */}
        <div className="t0-title-wedge-panel relative z-20 flex flex-col justify-between gap-4 px-5 py-4 lg:py-6 lg:pl-12 lg:pr-5">
          <div className="space-y-2">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">
              CLASSIFIED // EYES ONLY
            </p>
            <div className="flex flex-wrap items-center gap-1.5 lg:flex-col lg:items-start">
              <span className="border border-white/85 bg-[#0a0a0c] px-2.5 py-1 font-codex text-xs font-bold uppercase tracking-[0.12em] text-white">
                {platformBadge}
              </span>
              <span className="border border-white/65 bg-black/30 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                {displayTagline}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-white/40 pt-3 lg:grid-cols-1 lg:gap-2.5">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                {displayModeLabel}
              </p>
              <p className="mt-0.5 font-codex text-2xl font-bold leading-none tabular-nums text-white sm:text-3xl">
                {displayPercent}%
                <span className="ml-1.5 font-mono text-[11px] font-semibold text-white">
                  ({displayDone}/{displayTotal})
                </span>
              </p>
            </div>
            <div className="lg:border-t lg:border-dashed lg:border-white/40 lg:pt-2.5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                Platform 100% Sweep
              </p>
              <p className="mt-0.5 font-codex text-2xl font-bold leading-none tabular-nums text-white sm:text-3xl">
                {platformPercent}%
                <span className="ml-1.5 font-mono text-[11px] font-semibold text-white">
                  ({achievementsDone}/{achievementsTotal})
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
