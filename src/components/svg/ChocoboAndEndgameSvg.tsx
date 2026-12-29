import { useId } from 'react';

/**
 * Verified Master Chocobo Breeding Chain & Endgame Unlock Schematic.
 * Covers Evasive -> Stealth -> Ninja -> Master (6h Free Time),
 * Airship Setzer via Silent Key, Tower of Agito (Lv. 128),
 * and HD Solo SPP milestones (40k -> 120k -> 150k Ultima).
 */
export function ChocoboAndEndgameSvg() {
  const uid = useId();
  const titleId = `${uid}-title`;
  const descId = `${uid}-desc`;
  const arrowBrassId = `${uid}-arrow-brass`;

  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="Master Chocobo breeding chain and endgame unlock schematic (scroll horizontally on small screens)"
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
          Master Chocobo Breeding Chain and Endgame Unlock Schematic
        </title>
        <desc id={descId}>
          Top band maps the Master Chocobo breeding chain from Evasive pair plus Reagan
          greens to Stealth pair, plus Sylkis greens to Ninja pair, plus Sylkis greens to
          Master Chocobo over 6 hours of elapsed Free Time. Bottom band maps three endgame
          tracks: unlocking Airship Setzer via Chapter 7 Operation Homecoming and Silent
          Key, clearing the Level 128 Tower of Agito for the Agito Insignia, and HD Solo
          SPP progression from 40,000 SP Cape to 120,000 God rank SP Crystal and 150,000
          Ultima unlock.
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

        {/* Header */}
        <text
          x="32"
          y="38"
          fill="var(--text-primary)"
          fontFamily="'Barlow Condensed', 'IBM Plex Sans', sans-serif"
          fontSize="16"
          fontWeight="700"
          letterSpacing="0.07em"
        >
          MASTER CHOCOBO BREEDING &amp; ENDGAME UNLOCK SCHEMATIC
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
          CH. 2 FT3 RANCH // CH. 7 SETZER // TOWER LV. 128 // HD SOLO SPP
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

        {/* TOP BAND: Master Chocobo Chain */}
        <g>
          <rect
            x="30"
            y="58"
            width="1100"
            height="84"
            fill="var(--bg-inset)"
            stroke="var(--border-subtle)"
            strokeWidth="1.1"
          />
          <rect x="30" y="58" width="4" height="84" fill="var(--accent-brass)" />

          <text
            x="46"
            y="84"
            fill="var(--accent-brass)"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="0.04em"
          >
            MASTER CHOCOBO CHAIN
          </text>
          <text x="46" y="103" fill="var(--text-secondary)" fontSize="10.5">
            4h Hatchling → 6h Usable Adult
          </text>
          <text x="46" y="121" fill="var(--text-muted)" fontSize="10">
            Free Time only (Missions = 0h)
          </text>

          {/* Step 1: Evasive */}
          <rect
            x="246"
            y="70"
            width="172"
            height="60"
            fill="var(--bg-elevated)"
            stroke="var(--border-control)"
            strokeWidth="1.2"
          />
          <text
            x="332"
            y="92"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="11.5"
            fontWeight="700"
          >
            1. EVASIVE PAIR
          </text>
          <text x="332" y="109" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">
            Capture male + female
          </text>
          <text x="332" y="122" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">
            Ranch opens Ch. 2 FT3
          </text>

          {/* Arrow 1 -> 2 */}
          <text x="448" y="92" textAnchor="middle" fill="var(--accent-brass)" fontSize="9.8" fontWeight="700">
            + Reagan
          </text>
          <line
            x1="422"
            y1="101"
            x2="472"
            y2="101"
            stroke="var(--accent-brass)"
            strokeWidth="2"
            markerEnd={`url(#${arrowBrassId})`}
          />

          {/* Step 2: Stealth */}
          <rect
            x="478"
            y="70"
            width="172"
            height="60"
            fill="var(--bg-elevated)"
            stroke="var(--accent-steel)"
            strokeWidth="1.3"
          />
          <text
            x="564"
            y="92"
            textAnchor="middle"
            fill="var(--accent-steel)"
            fontSize="11.5"
            fontWeight="700"
          >
            2. STEALTH PAIR
          </text>
          <text x="564" y="109" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">
            Evasive + Evasive
          </text>
          <text x="564" y="122" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">
            Reagan Greens (6h)
          </text>

          {/* Arrow 2 -> 3 */}
          <text x="680" y="92" textAnchor="middle" fill="var(--accent-brass)" fontSize="9.8" fontWeight="700">
            + Sylkis
          </text>
          <line
            x1="654"
            y1="101"
            x2="704"
            y2="101"
            stroke="var(--accent-brass)"
            strokeWidth="2"
            markerEnd={`url(#${arrowBrassId})`}
          />

          {/* Step 3: Ninja */}
          <rect
            x="710"
            y="70"
            width="172"
            height="60"
            fill="var(--bg-elevated)"
            stroke="var(--accent-brass)"
            strokeWidth="1.3"
          />
          <text
            x="796"
            y="92"
            textAnchor="middle"
            fill="var(--accent-brass)"
            fontSize="11.5"
            fontWeight="700"
          >
            3. NINJA PAIR
          </text>
          <text x="796" y="109" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">
            Stealth + Stealth
          </text>
          <text x="796" y="122" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">
            Sylkis Greens (6h)
          </text>

          {/* Arrow 3 -> 4 */}
          <text x="912" y="92" textAnchor="middle" fill="var(--accent-brass)" fontSize="9.8" fontWeight="700">
            + Sylkis
          </text>
          <line
            x1="886"
            y1="101"
            x2="936"
            y2="101"
            stroke="var(--accent-brass)"
            strokeWidth="2"
            markerEnd={`url(#${arrowBrassId})`}
          />

          {/* Step 4: Master */}
          <rect
            x="942"
            y="70"
            width="174"
            height="60"
            fill="var(--accent-crystal-soft)"
            stroke="var(--accent-crystal)"
            strokeWidth="1.5"
          />
          <text
            x="1029"
            y="92"
            textAnchor="middle"
            fill="var(--accent-crystal)"
            fontSize="11.5"
            fontWeight="700"
          >
            4. MASTER CHOCOBO
          </text>
          <text x="1029" y="109" textAnchor="middle" fill="var(--text-primary)" fontSize="10">
            Ninja + Ninja (or Knight)
          </text>
          <text x="1029" y="122" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">
            Sylkis · 100 Hatch Trophy
          </text>
        </g>

        {/* BOTTOM BAND: 3 Endgame Unlock Pillars */}
        {/* Pillar 1: Airship Setzer */}
        <g>
          <rect
            x="30"
            y="156"
            width="354"
            height="126"
            fill="var(--bg-elevated)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          <rect x="30" y="156" width="354" height="4" fill="var(--accent-steel)" />
          <text
            x="44"
            y="179"
            fill="var(--accent-steel)"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="0.04em"
          >
            AIRSHIP SETZER · SILENT KEY (CH. 7)
          </text>
          <text x="44" y="199" fill="var(--text-primary)" fontSize="10.8" fontWeight="600">
            1. Clear Op. Homecoming → Bazz &amp; Veill Desolands
          </text>
          <text x="44" y="217" fill="var(--text-secondary)" fontSize="10.6">
            2. Accept Rumble in the Ruins in Bazz first
          </text>
          <text x="44" y="235" fill="var(--text-secondary)" fontSize="10.6">
            3. Silent Key (Lv. 44): flip all 4 Dynamo switches
          </text>
          <text x="44" y="253" fill="var(--text-secondary)" fontSize="10.6">
            4. Loot Satori&apos;s Crystal + Lost Tome → claim Setzer
          </text>
          <text x="44" y="271" fill="var(--accent-steel)" fontSize="10.3" fontWeight="600">
            Opens: N. Valley · Berith · Amiter · Tower of Agito
          </text>
        </g>

        {/* Pillar 2: Tower of Agito */}
        <g>
          <rect
            x="403"
            y="156"
            width="354"
            height="126"
            fill="var(--bg-elevated)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          <rect x="403" y="156" width="354" height="4" fill="var(--accent-crimson)" />
          <text
            x="417"
            y="179"
            fill="var(--accent-crimson-strong)"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="0.04em"
          >
            TOWER OF AGITO · FIXED LV. 128
          </text>
          <text x="417" y="199" fill="var(--text-primary)" fontSize="10.8" fontWeight="600">
            • Board via Setzer in Eibon (fixed Agito difficulty)
          </text>
          <text x="417" y="217" fill="var(--text-secondary)" fontSize="10.6">
            • Floors 1–5: 100 kills each (Tonberry → Behemoth King)
          </text>
          <text x="417" y="235" fill="var(--text-secondary)" fontSize="10.6">
            • Stairwell 3→4: Tagisu&apos;s Crystal · F6: Cosmic Malboro
          </text>
          <text x="417" y="253" fill="var(--accent-crimson-strong)" fontSize="10.6" fontWeight="600">
            • 1st Clear: Agito Insignia (4× EXP, −50% DMG, 1/run)
          </text>
          <text x="417" y="271" fill="var(--text-secondary)" fontSize="10.3">
            • NG+ Ch. 7 FT2: Darksoul Swarm → Soul of Thamasa
          </text>
        </g>

        {/* Pillar 3: HD Solo SPP */}
        <g>
          <rect
            x="776"
            y="156"
            width="354"
            height="126"
            fill="var(--bg-elevated)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          <rect x="776" y="156" width="354" height="4" fill="var(--accent-brass)" />
          <text
            x="790"
            y="179"
            fill="var(--accent-brass)"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="0.04em"
          >
            HD SOLO SPP FARMING MILESTONES
          </text>
          <text x="790" y="198" fill="var(--text-secondary)" fontSize="10.5">
            Cadet · Toguagh (Eibon) endless 3-soldier AFK loop
          </text>

          {/* Mini 3-step SPP track */}
          <rect
            x="790"
            y="208"
            width="102"
            height="44"
            fill="var(--bg-inset)"
            stroke="var(--border-subtle)"
            strokeWidth="1"
          />
          <text x="841" y="226" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700">
            40,000
          </text>
          <text x="841" y="242" textAnchor="middle" fill="var(--text-muted)" fontSize="9.8">
            SP Cape (AFK)
          </text>

          <line
            x1="894"
            y1="230"
            x2="907"
            y2="230"
            stroke="var(--accent-brass)"
            strokeWidth="1.8"
            markerEnd={`url(#${arrowBrassId})`}
          />

          <rect
            x="910"
            y="208"
            width="102"
            height="44"
            fill="var(--bg-inset)"
            stroke="var(--accent-brass)"
            strokeWidth="1.5"
          />
          <text x="961" y="226" textAnchor="middle" fill="var(--accent-brass)" fontSize="11" fontWeight="700">
            120,000
          </text>
          <text x="961" y="242" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.8">
            God · SP Crystal
          </text>

          <line
            x1="1014"
            y1="230"
            x2="1027"
            y2="230"
            stroke="var(--accent-brass)"
            strokeWidth="1.8"
            markerEnd={`url(#${arrowBrassId})`}
          />

          <rect
            x="1030"
            y="208"
            width="86"
            height="44"
            fill="var(--accent-crimson-soft)"
            stroke="var(--vermilion)"
            strokeWidth="1.5"
          />
          <text x="1073" y="226" textAnchor="middle" fill="var(--accent-crimson-strong)" fontSize="11" fontWeight="700">
            150,000
          </text>
          <text x="1073" y="242" textAnchor="middle" fill="var(--text-primary)" fontSize="9.8" fontWeight="600">
            Ultima
          </text>

          <text x="790" y="271" fill="var(--text-muted)" fontSize="10">
            HD max rank = 120k lifetime SPP (PSP was 1,000,000)
          </text>
        </g>
      </svg>
    </div>
  );
}
