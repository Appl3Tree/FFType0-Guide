export interface GameIconProps {
  className?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
}

/**
 * 00 — Vermilion Bird Crest (Command Hub / Briefing)
 * Stenciled Dominion of Rubrum Suzaku avian crest with splayed angular wings,
 * 12-o'clock crystal spire, and central Class Zero diamond seal.
 */
export function VermilionBirdIcon({
  className = 'h-4 w-4',
  'aria-hidden': ariaHidden = true,
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden={ariaHidden}
      focusable="false"
      className={className}
    >
      {/* Top Suzaku crystal plume */}
      <polygon points="12,1.5 14.2,5.6 12,4.6 9.8,5.6" fill="currentColor" />
      {/* Splayed left & right razor wings */}
      <path
        d="M10.4 11.2 L2 6 L4.6 10.2 L1.5 11.4 L5.8 14 L3.6 16.2 L9.6 15.2 Z"
        fill="currentColor"
      />
      <path
        d="M13.6 11.2 L22 6 L19.4 10.2 L22.5 11.4 L18.2 14 L20.4 16.2 L14.4 15.2 Z"
        fill="currentColor"
      />
      {/* Fanned tail-blade */}
      <polygon points="12,15.6 15.8,22.2 12,19.4 8.2,22.2" fill="currentColor" />
      {/* Central Rubrum diamond seal */}
      <polygon
        points="12,7 16,11.4 12,15.8 8,11.4"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="miter"
      />
      <polygon points="12,9.8 13.6,11.4 12,13 10.4,11.4" fill="currentColor" />
    </svg>
  );
}

/**
 * 01 — Class Zero Sword & Card (Campaign Walkthrough / Missions)
 * Ace's tilted throwing card with central diamond pip crossed diagonally
 * by a sharp Class Zero cadet sword blade.
 */
export function ClassZeroBladeCardIcon({
  className = 'h-4 w-4',
  'aria-hidden': ariaHidden = true,
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden={ariaHidden}
      focusable="false"
      className={className}
    >
      {/* Angled Class Zero throwing card */}
      <polygon
        points="9.5,2.5 20.5,5.2 17.6,20.2 6.6,17.5"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="miter"
      />
      {/* Card center diamond pip */}
      <polygon points="13.9,8.4 16,11.3 13.3,14.2 11.2,11.3" fill="currentColor" fillOpacity="0.55" />
      {/* Card corner registration ticks */}
      <rect x="10.4" y="4.8" width="1.6" height="1.6" fill="currentColor" />
      <rect x="15.2" y="16.4" width="1.6" height="1.6" fill="currentColor" />
      {/* Diagonal Class Zero sword blade slashing across the card */}
      <path
        d="M21 3 L19.2 7.4 L8.6 18 L6.2 15.6 L16.8 5 Z"
        fill="currentColor"
      />
      {/* Crossguard & hilt */}
      <path
        d="M4.2 13.6 L10.6 20"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      <path
        d="M6.6 17.6 L3 21.2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * 02 — Akademeia 12h Clock Dial (Free Time, Trials & Tasks)
 * Sharp octagonal Orience military countdown dial with 12-hour cardinal ticks,
 * 2h/6h sector wedge, and crisp angled sortie hands.
 */
export function AkademeiaClockIcon({
  className = 'h-4 w-4',
  'aria-hidden': ariaHidden = true,
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden={ariaHidden}
      focusable="false"
      className={className}
    >
      {/* Top command crown */}
      <path d="M9.5 1.6 H14.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" />
      <path d="M12 1.6 V3.8" stroke="currentColor" strokeWidth="1.7" />
      {/* Sharp octagonal Orience bezel */}
      <polygon
        points="8.2,3.8 15.8,3.8 21.2,9.2 21.2,16.8 15.8,22.2 8.2,22.2 2.8,16.8 2.8,9.2"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="miter"
      />
      {/* 2h/6h allocated sortie wedge */}
      <polygon points="12,13 12,7 17.4,10.2" fill="currentColor" fillOpacity="0.34" />
      {/* 12h cardinal ticks */}
      <path
        d="M12 5.4 V7.4 M12 18.6 V20.6 M4.4 13 H6.4 M17.6 13 H19.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="square"
      />
      {/* Clock hands */}
      <path
        d="M12 7.2 V13 L16.6 15.4"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <polygon points="12,11.6 13.4,13 12,14.4 10.6,13" fill="currentColor" />
    </svg>
  );
}

/**
 * 03 — l'Cie Crystal Brand (l'Cie Crystals & Eidolons)
 * Faceted hexagonal crystal spire flanked by angular Vermilion Bird l'Cie sigil arcs.
 */
export function LcieCrystalBrandIcon({
  className = 'h-4 w-4',
  'aria-hidden': ariaHidden = true,
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden={ariaHidden}
      focusable="false"
      className={className}
    >
      {/* Central l'Cie Crystal spire */}
      <polygon
        points="12,1.8 16.4,9.2 14.6,21.2 12,22.6 9.4,21.2 7.6,9.2"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="miter"
      />
      {/* Bright inner crystal facet */}
      <polygon points="12,2.4 12,22 9.6,20.8 8.2,9.5" fill="currentColor" fillOpacity="0.34" />
      <path d="M12 2.2 V22 M7.8 9.4 H16.2" stroke="currentColor" strokeWidth="1.2" />
      {/* Left & right angular l'Cie flame-brand wing sigils */}
      <path
        d="M6.4 8.2 L2 5.4 L4.4 10.8 L1.8 13.4 L6.8 16.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M17.6 8.2 L22 5.4 L19.6 10.8 L22.2 13.4 L17.2 16.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

/**
 * 04 — Rubicus Open Codex (Rubicus Bestiary)
 * Sharp 0px open military ledger with angled folios, dossier index lines,
 * and a stamped Suzaku diamond emblem on the right page.
 */
export function RubicusCodexIcon({
  className = 'h-4 w-4',
  'aria-hidden': ariaHidden = true,
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden={ariaHidden}
      focusable="false"
      className={className}
    >
      {/* Left folio */}
      <polygon
        points="2,5.6 11.4,3.8 11.4,19.4 2,21.2"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="miter"
      />
      {/* Right folio */}
      <polygon
        points="22,5.6 12.6,3.8 12.6,19.4 22,21.2"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="miter"
      />
      {/* Left folio tactical dossier lines */}
      <path
        d="M4.4 9.2 L9.2 8.2 M4.4 12.6 L9.2 11.6 M4.4 16 L8.4 15.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      {/* Right folio Rubicus Suzaku seal */}
      <polygon
        points="17.3,8.6 20,12 17.3,15.4 14.6,12"
        fill="currentColor"
        fillOpacity="0.38"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="miter"
      />
      <rect x="16.5" y="11.2" width="1.6" height="1.6" fill="currentColor" />
      {/* Spine lock ticks */}
      <path d="M12 3.2 V20.4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/**
 * 05 — Phantoma Faceted Shard (Arsenal, Magic & Shops)
 * Multi-faceted octahedral Phantoma crystal framed by Killsight harvest corner ticks.
 */
export function PhantomaShardIcon({
  className = 'h-4 w-4',
  'aria-hidden': ariaHidden = true,
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden={ariaHidden}
      focusable="false"
      className={className}
    >
      {/* Killsight / Phantoma harvest corner brackets */}
      <path
        d="M2.5 5.5 V2.5 H5.5 M21.5 5.5 V2.5 H18.5 M2.5 18.5 V21.5 H5.5 M21.5 18.5 V21.5 H18.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
      {/* Outer octahedral shard */}
      <polygon
        points="12,2.4 19,11 12,21.6 5,11"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="miter"
      />
      {/* Lit inner facet plane */}
      <polygon points="12,2.4 14.8,11 12,21.6 9.2,11" fill="currentColor" fillOpacity="0.36" />
      {/* Facet bevel lines */}
      <path
        d="M5.4 11 H18.6 M12 2.6 L9.2 11 L12 21.4 M12 2.6 L14.8 11 L12 21.4"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

/**
 * 06 — Agito Star-Medal (Trophies & NG+ Editions)
 * Stenciled Orience military ribbon bar suspending a sharp beveled 5-point Agito star.
 */
export function AgitoMedalIcon({
  className = 'h-4 w-4',
  'aria-hidden': ariaHidden = true,
}: GameIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden={ariaHidden}
      focusable="false"
      className={className}
    >
      {/* Military ribbon clasp bar */}
      <polygon
        points="6.2,2 17.8,2 17.8,6.2 12,8.4 6.2,6.2"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="miter"
      />
      <path d="M9.6 2 V7.4 M14.4 2 V7.4" stroke="currentColor" strokeWidth="1.4" />
      {/* Sharp 5-point Agito star medallion */}
      <polygon
        points="12,8.8 14.1,13.4 19.2,14 15.5,17.4 16.5,22.4 12,19.9 7.5,22.4 8.5,17.4 4.8,14 9.9,13.4"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="miter"
      />
      {/* Central Class Zero diamond core */}
      <polygon points="12,13.5 13.7,15.6 12,17.7 10.3,15.6" fill="currentColor" />
    </svg>
  );
}

interface Type0TargetCursorProps {
  active?: boolean;
  className?: string;
}

/**
 * Razor-sharp crimson-and-white double-chevron military target cursor.
 * Inverts cleanly onto solid vermilion active wipe bars (bone-white outer blade +
 * stark obsidian/crimson inner chevron) and stands out vividly on light/dark rows.
 */
export function Type0TargetCursor({
  active = false,
  className = 'h-3.5 w-5',
}: Type0TargetCursorProps) {
  return (
    <svg
      viewBox="0 0 22 14"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Rear target pip */}
      <polygon
        points="1,5.2 4.2,7 1,8.8"
        fill={active ? 'var(--rail-active-ink)' : 'var(--vermilion)'}
      />
      {/* Trailing chevron blade */}
      <polygon
        points="5.5,1.6 10.4,1.6 14.8,7 10.4,12.4 5.5,12.4 9.9,7"
        fill={active ? 'var(--rail-index-bg)' : 'var(--text-primary)'}
      />
      {/* Leading razor chevron blade */}
      <polygon
        points="12,1 16.6,1 21.4,7 16.6,13 12,13 16.8,7"
        fill={active ? 'var(--rail-active-ink)' : 'var(--vermilion)'}
      />
    </svg>
  );
}

/**
 * Authentic Orience / Dominion of Rubrum toothed clockwork cog watermark
 * inspired by the Type-0 HD Title Screen, Rubrum Flag, and Field Menu corner wheel.
 */
const COG_TOOTH_ANGLES = [
  0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5,
] as const;

export function OrienceCogWatermark({ className = 'h-40 w-40' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g stroke="currentColor" fill="currentColor">
        {COG_TOOTH_ANGLES.map((angle) => (
          <rect
            key={angle}
            x="74"
            y="4"
            width="12"
            height="14"
            transform={`rotate(${angle} 80 80)`}
          />
        ))}
        <circle cx="80" cy="80" r="62" fill="none" strokeWidth="7" />
        <circle cx="80" cy="80" r="50" fill="none" strokeWidth="1.5" strokeDasharray="5 4" />
        <circle cx="80" cy="80" r="36" fill="none" strokeWidth="2.5" />
        <circle cx="80" cy="80" r="14" fill="none" strokeWidth="1.5" />
        <path d="M80 18 V44 M80 116 V142 M18 80 H44 M116 80 H142" strokeWidth="2" />
        <polygon points="80,26 85,36 80,42 75,36" />
        <polygon points="80,134 85,124 80,118 75,124" />
      </g>
    </svg>
  );
}
