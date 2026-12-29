import { useId } from 'react';

/**
 * Verified Multi-Playthrough Route Schematic for Final Fantasy Type-0 HD.
 * Covers PT1 Officer/Platinum, PT2 NG+ Code Crimson/Finis/Tower,
 * PT3 NG++ True Gilgamesh (14 Ultimate Weapons), and NG+ Carryover Rules.
 */
export function MultiPlaythroughBranchSvg() {
  const uid = useId();
  const titleId = `${uid}-title`;
  const descId = `${uid}-desc`;
  const arrowBrassId = `${uid}-arrow-brass`;
  const arrowSteelId = `${uid}-arrow-steel`;

  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="Multi-playthrough campaign schematic (scroll horizontally on small screens)"
      className="overflow-x-auto pb-1"
    >
      <svg
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        viewBox="0 0 1160 310"
        className="h-auto w-full min-w-[760px]"
        fill="none"
      >
        <title id={titleId}>
          Final Fantasy Type-0 HD Multi-Playthrough Campaign Schematic
        </title>
        <desc id={descId}>
          Three-playthrough progression diagram: Playthrough 1 clears 13 primary story
          missions, 20 Expert Trials, 5 Class Zero recruits, Setzer unlock, and 4 Chapter 8
          Annals scenes for Platinum. Playthrough 2 adds 6 Code Crimson replacements in
          Chapters 2 through 7, Finis difficulty, l&apos;Cie Mode, and Tower of Agito.
          Playthrough 3 unlocks Eight-Armed True Gilgamesh black portals starting in
          Chapter 4 Free Time 2 for all 14 Ultimate Weapons, followed by New Game+ carryover
          and reset rules.
        </desc>

        <defs>
          <marker
            id={arrowBrassId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M0,1 L9,5 L0,9 Z" fill="var(--accent-brass)" />
          </marker>
          <marker
            id={arrowSteelId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M0,1 L9,5 L0,9 Z" fill="var(--accent-steel)" />
          </marker>
        </defs>

        {/* Outer dossier plate — razor-sharp 0px military dossier */}
        <rect
          x="14"
          y="14"
          width="1132"
          height="282"
          fill="var(--bg-dossier)"
          stroke="var(--border-subtle)"
          strokeWidth="1.5"
        />
        <rect x="14" y="14" width="1132" height="3" fill="var(--vermilion)" />
        <path
          d="M14 28 V14 H28 M1132 14 H1146 V28 M14 282 V296 H28 M1132 296 H1146 V282"
          stroke="var(--accent-brass)"
          strokeWidth="1.5"
        />

        {/* Header strip */}
        <text
          x="32"
          y="38"
          fill="var(--text-primary)"
          fontFamily="'Barlow Condensed', 'IBM Plex Sans', sans-serif"
          fontSize="16"
          fontWeight="700"
          letterSpacing="0.07em"
        >
          MULTI-PLAYTHROUGH CAMPAIGN &amp; CODE CRIMSON ROUTE
        </text>
        <text
          x="1128"
          y="37"
          textAnchor="end"
          fill="var(--text-muted)"
          fontFamily="'IBM Plex Mono', monospace"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="0.04em"
        >
          HD REMASTER // 13 PRIMARY + 6 CODE CRIMSON = 19 STORY RECORDS
        </text>
        <line
          x1="30"
          y1="47"
          x2="1130"
          y2="47"
          stroke="var(--border-dashed)"
          strokeWidth="1"
          strokeDasharray="6 4"
        />

        {/* CARD 1: PT1 Officer / Platinum */}
        <g>
          <rect
            x="30"
            y="60"
            width="330"
            height="154"
            fill="var(--bg-elevated)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          <rect x="30" y="60" width="330" height="4" fill="var(--vermilion)" />
          <rect
            x="44"
            y="72"
            width="162"
            height="20"
            fill="var(--accent-crimson-soft)"
            stroke="var(--vermilion)"
            strokeWidth="1.5"
          />
          <text
            x="125"
            y="86"
            textAnchor="middle"
            fill="var(--accent-crimson-strong)"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="0.05em"
          >
            PT1 · OFFICER / PLATINUM
          </text>
          <text x="346" y="86" textAnchor="end" fill="var(--text-muted)" fontSize="10.5" fontWeight="600">
            50 PS4 / 49 XB·PC
          </text>

          <text x="44" y="112" fill="var(--text-primary)" fontSize="11.2" fontWeight="600">
            • 13 Primary Story Missions (Ch. 1–8)
          </text>
          <text x="44" y="132" fill="var(--text-secondary)" fontSize="11">
            • Clear 20 Expert Trials &amp; 5 Class Zero Recruits
          </text>
          <text x="44" y="152" fill="var(--text-secondary)" fontSize="11">
            • Unlock Setzer: Ch. 7 Op. Homecoming → Silent Key
          </text>
          <text x="44" y="172" fill="var(--accent-crimson-strong)" fontSize="11" fontWeight="600">
            • Cutoff: Finish world map before Ch. 7 final sortie
          </text>
          <text x="44" y="192" fill="var(--text-secondary)" fontSize="11">
            • View all 4 HD Ch. 8 Annals scenes before finale
          </text>
        </g>

        {/* Connector PT1 -> PT2 */}
        <g>
          <text
            x="387.5"
            y="124"
            textAnchor="middle"
            fill="var(--accent-brass)"
            fontSize="10.5"
            fontWeight="700"
          >
            NG+
          </text>
          <line
            x1="364"
            y1="136"
            x2="409"
            y2="136"
            stroke="var(--accent-brass)"
            strokeWidth="2"
            markerEnd={`url(#${arrowBrassId})`}
          />
          <text
            x="387.5"
            y="153"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9.5"
          >
            Finis Open
          </text>
        </g>

        {/* CARD 2: PT2 Code Crimson / Finis / Tower */}
        <g>
          <rect
            x="415"
            y="60"
            width="330"
            height="154"
            fill="var(--bg-elevated)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          <rect x="415" y="60" width="330" height="4" fill="var(--accent-brass)" />
          <rect
            x="429"
            y="72"
            width="186"
            height="20"
            fill="var(--accent-brass-soft)"
            stroke="var(--accent-brass)"
            strokeWidth="1.5"
          />
          <text
            x="522"
            y="86"
            textAnchor="middle"
            fill="var(--accent-brass)"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="0.05em"
          >
            PT2 · CODE CRIMSON / FINIS
          </text>
          <text x="731" y="86" textAnchor="end" fill="var(--text-muted)" fontSize="10.5" fontWeight="600">
            6 Alt Sorties
          </text>

          <text x="429" y="112" fill="var(--text-primary)" fontSize="11.2" fontWeight="600">
            • 6 Code Crimson replacements (Ch. 2–7 finales)
          </text>
          <text x="429" y="132" fill="var(--text-secondary)" fontSize="11">
            • Ch. 7 Code Crimson finale unlocks PT3 Gilgamesh
          </text>
          <text x="429" y="152" fill="var(--text-secondary)" fontSize="11">
            • Finis: +50 Lv, 1 cadet solo, permanent Rage
          </text>
          <text x="429" y="172" fill="var(--accent-brass)" fontSize="11" fontWeight="600">
            • Clear every mission on Finis → l&apos;Cie Mode
          </text>
          <text x="429" y="192" fill="var(--text-secondary)" fontSize="11">
            • Tower of Agito (Lv. 128) + Kazusa Pt. 2 / Emina
          </text>
        </g>

        {/* Connector PT2 -> PT3 */}
        <g>
          <text
            x="772.5"
            y="124"
            textAnchor="middle"
            fill="var(--accent-steel)"
            fontSize="10.5"
            fontWeight="700"
          >
            NG++
          </text>
          <line
            x1="749"
            y1="136"
            x2="794"
            y2="136"
            stroke="var(--accent-steel)"
            strokeWidth="2"
            markerEnd={`url(#${arrowSteelId})`}
          />
          <text
            x="772.5"
            y="153"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9.5"
          >
            6 CC Clear
          </text>
        </g>

        {/* CARD 3: PT3 True Gilgamesh */}
        <g>
          <rect
            x="800"
            y="60"
            width="330"
            height="154"
            fill="var(--bg-elevated)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          <rect x="800" y="60" width="330" height="4" fill="var(--accent-steel)" />
          <rect
            x="814"
            y="72"
            width="184"
            height="20"
            fill="var(--accent-steel-soft)"
            stroke="var(--accent-steel)"
            strokeWidth="1.5"
          />
          <text
            x="906"
            y="86"
            textAnchor="middle"
            fill="var(--accent-steel-strong)"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="0.05em"
          >
            PT3 · TRUE GILGAMESH
          </text>
          <text x="1116" y="86" textAnchor="end" fill="var(--text-muted)" fontSize="10.5" fontWeight="600">
            14 Ultimates
          </text>

          <text x="814" y="112" fill="var(--text-primary)" fontSize="11.2" fontWeight="600">
            • Req: 3 story Gilgamesh wins + all 6 Code Crimson
          </text>
          <text x="814" y="132" fill="var(--text-secondary)" fontSize="11">
            • First Black Portal: Ch. 4 FT2 (Old Lorica)
          </text>
          <text x="814" y="152" fill="var(--text-secondary)" fontSize="11">
            • Solo Lv. 65 duel (1 random cadet, no Eidolons)
          </text>
          <text x="814" y="172" fill="var(--accent-steel-strong)" fontSize="11" fontWeight="600">
            • Win: 14 Ultimate Weapons (save to reroll cadet)
          </text>
          <text x="814" y="192" fill="var(--text-secondary)" fontSize="11">
            • Loss: Equipped weapon stolen; portal relocates
          </text>
        </g>

        {/* Bottom Callout Strip: NG+ Carryover Rules */}
        <g>
          <rect
            x="30"
            y="226"
            width="1100"
            height="56"
            fill="var(--bg-inset)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          <rect x="30" y="226" width="4" height="56" fill="var(--accent-crystal)" />

          <text x="46" y="248" fontSize="11">
            <tspan fill="var(--accent-crystal)" fontWeight="700">
              NG+ CARRIES OVER:{' '}
            </tspan>
            <tspan fill="var(--text-primary)">
              Levels, AP, Gear, Gil, SPP, Eidolons, Phantoma, Altocrystarium, 43 l&apos;Cie Crystals, Rubicus, Chocobos; seen Events = 0h (green ✓).
            </tspan>
          </text>
          <text x="46" y="269" fontSize="11">
            <tspan fill="var(--accent-crimson-strong)" fontWeight="700">
              RESETS / SPECIAL:{' '}
            </tspan>
            <tspan fill="var(--text-secondary)">
              Story, Calendar, Free Time, Town Control &amp; Trials reset · Kazusa/Emina resume if unfinished (reset if complete) · Tasks reoffered.
            </tspan>
          </text>
        </g>
      </svg>
    </div>
  );
}
