import type { ChapterMeta, CriticalWatchpoint } from '../types/guide';

export const CHAPTER_META: ChapterMeta[] = [
  {
    chapter: 1,
    shortLabel: 'Ch. 1',
    title: 'War — Three Hours That Changed the World',
    freeTimeBreaks: 'None',
    freeTimeTotalHours: 0,
    primaryMissions: 'The Akademeia Liberation (Lv. 8)',
    summary:
      'Militesi forces breach the Dominion capital under a crystal-jamming curtain. Class Zero deploys to reclaim Vermilion Peristylium, learning Killsight, Breaksight, Phantoma harvesting, and ranged evasion against Dáinsleif.',
  },
  {
    chapter: 2,
    shortLabel: 'Ch. 2',
    title: 'Raise the Vermilion Banner',
    freeTimeBreaks: 'Break 1: 6h · Break 2: 12h · Break 3: 1d 12h (24h)',
    freeTimeTotalHours: 42,
    primaryMissions:
      "The Cadets' First Deployment (Lv. 12) → Operation Reconquista [RTS] (Lv. 13) → The Capture of Togoreth Stronghold (Lv. 13)",
    codeCrimsonMission: 'Operation Breakthrough (NG+, Lv. 34)',
    summary:
      'Rubrum counterattacks across McTighe, Corsi, Aqvi, and Togoreth Stronghold. Free Time 3 unlocks the overworld, Altocrystarium, Arena, Chocobo Ranch, and Class Eight Moogle — begin Chocobo breeding immediately and start Carla, Naghi, Kazusa, and Emina.',
  },
  {
    chapter: 3,
    shortLabel: 'Ch. 3',
    title: 'Weapons of Mass Destruction',
    freeTimeBreaks: 'Break 1: 3d 12h (48h) · Break 2: 3d 12h (48h)',
    freeTimeTotalHours: 96,
    primaryMissions: 'The Infiltration of Iscah (Lv. 17) → Operation MA Demolition (Lv. 22)',
    codeCrimsonMission: 'A Fog-Laden Foray (NG+, Lv. 37)',
    summary:
      'Expert Trials debut at the Main Gate alongside two 48-hour breaks. Clear Secret Agent Agito II/III before their corresponding trials, rebuild Iscah via The People\'s Hero, take all four Ch. 3 FT2 spell lectures, and earn Glass Pendant for Chapter 4.',
  },
  {
    chapter: 4,
    shortLabel: 'Ch. 4',
    title: "The Last Queen's Return to Oblivion",
    spoilerSafeTitle: 'Chapter 4 — Flight from the Imperial Capital',
    freeTimeBreaks: 'Break 1: 12h (Ingram) · Break 2: 8h (Deserted House)',
    freeTimeTotalHours: 20,
    primaryMissions: 'Escaping the Imperial Capital (Lv. 23)',
    codeCrimsonMission: 'Mission Under Ceasefire (NG+, Lv. 38)',
    summary:
      'Diplomatic talks in Ingram collapse into an urban pursuit across Militesi districts before retreating to Old Lorica. Trade Glass Pendant for Aria\'s Amulet on Playthrough 1; collect Akatoki Amethyst in New Game+ and open True Gilgamesh\'s first portal in Playthrough 3.',
  },
  {
    chapter: 5,
    shortLabel: 'Ch. 5',
    title: 'The First Battle of Judecca',
    freeTimeBreaks: 'Break 1: 4d 12h (60h) · Break 2: 4d 12h (60h)',
    freeTimeTotalHours: 120,
    primaryMissions: 'The Reclamation of Eibon [RTS] (Lv. 23) → The Battle of Judecca (Lv. 29)',
    codeCrimsonMission: 'Operation Vulturnus (NG+, Lv. 42)',
    summary:
      'Two generous 60-hour breaks open Meroë, Bethnel Caverns, Toguagh, and Innsmouth Coast before the aerial clash over Judecca. Finish Kazusa Part 1 (Mutterings 1–7) before Chapter 5 ends, protect Secret Agent Agito V and Buzzkill on the Beach, and bank Jeweled Rings from Mother Says II.',
  },
  {
    chapter: 6,
    shortLabel: 'Ch. 6',
    title: "Terra Mortis — Khalia's Decision",
    spoilerSafeTitle: 'Chapter 6 — Terra Mortis',
    freeTimeBreaks: 'None',
    freeTimeTotalHours: 0,
    primaryMissions: 'The Clash on Big Bridge (Lv. 32)',
    codeCrimsonMission: 'The Last Line of Defense (NG+, Lv. 43)',
    summary:
      'No Free Time intervenes as Class Zero marches directly onto Big Bridge for a high-stakes standoff that yields Odin on Officer and Ignis on Agito. Clearing the New Game+ Code Crimson branch unlocks the world-map Nox Suzaku encounter once 500 Phantoma are harvested.',
  },
  {
    chapter: 7,
    shortLabel: 'Ch. 7',
    title: 'Fate of the Crystal — The Endless Battle',
    freeTimeBreaks: 'Break 1: 7d 12h (96h) · Break 2: 5d 12h (72h)',
    freeTimeTotalHours: 168,
    primaryMissions: "The Kingdom's Final Hours [RTS] (Lv. 34) → Capturing the Imperial Capital (Lv. 36)",
    codeCrimsonMission: "Machina's Struggle (NG+, Lv. 36)",
    summary:
      'The final open campaign phase packs 12 Expert Trials (144h) into 168h total — six expire after Free Time 1. Claim Airship Setzer via Operation Homecoming and Silent Key, complete all five Class Zero recruitments, and clear every overworld trophy before starting Capturing the Imperial Capital.',
  },
  {
    chapter: 8,
    shortLabel: 'Ch. 8',
    title: 'Verdict: Finis',
    spoilerSafeTitle: 'Chapter 8 — Final Verdict',
    freeTimeBreaks: 'Final Prep Only (0h events)',
    freeTimeTotalHours: 0,
    primaryMissions: 'Invasion of the Rursus / Pandaemonium Finale',
    summary:
      'Final preparations inside Akademeia lead into a relentless endgame descent where Eidolons and passive HP recovery are disabled. On Playthrough 1, view all four recruit farewell scenes before departure — they cannot be viewed in New Game+ once recruited.',
  },
];

export const CRITICAL_WATCHPOINTS: CriticalWatchpoint[] = [
  {
    id: 'wp-ch7-imperial-capital-cutoff',
    chapter: 7,
    title: 'Chapter 7 Point of No Return: Before Capturing the Imperial Capital',
    severity: 'critical',
    recoveryStatus: 'next-playthrough',
    cutoff: 'Before starting Chapter 7 Mission 2 (Capturing the Imperial Capital)',
    summary:
      'Launching Capturing the Imperial Capital permanently closes the overworld, towns, Akademeia lectures, Moogles, Arena Secret Training, Chocobo Ranch, and Airship Setzer for the remainder of the playthrough. All 12 cutoff-sensitive achievements/trophies must be completed beforehand.',
    action:
      'Verify Airship Setzer, 50 Setzer sky kills, 100 hatched & 30 captured Chocobos, all 9 liberated Rubrum cities visited, 50 overworld wins + 5-battle chain, all 13 class Moogles, Secret Training, and Formal Attire (20,000 SPP) before sorting out.',
    targetView: 'walkthrough',
    targetChapter: 7,
    targetAnchorId: 'step-28',
  },
  {
    id: 'wp-ch8-four-pt1-rubicus-scenes',
    chapter: 8,
    title: 'True HD Permanent Missables: Four Chapter 8 Playthrough 1 Rubicus Scenes',
    severity: 'critical',
    recoveryStatus: 'permanent',
    cutoff: 'Before departing Akademeia for the final dungeon in Playthrough 1',
    summary:
      'While the HD Remaster fixes the old PSP lockout so recruited cadets still show their Chapter 8 farewell scenes during Playthrough 1, those four scenes disappear on New Game+ once recruitment flags carry over — making them permanently missable on that save file.',
    action:
      'After speaking to Celestia at Akademeia Entrance in Playthrough 1, watch all four 0-hour scenes: Quon ("Tempus Finis Hat Come") & Carla ("The Melancholy of Carla Ayatsugi") in the Crystarium, and Ryid ("A Test of Our Mettle") & Mutsuki ("Kablooey!") in Central Command.',
    targetView: 'freetime',
    targetChapter: 8,
    targetAnchorId: 'ch8-01',
  },
  {
    id: 'wp-setzer-homecoming-sakuya',
    chapter: 7,
    title: 'Airship Setzer & Sakuya Missable Task Order (Bazz → Silent Key)',
    severity: 'critical',
    recoveryStatus: 'next-playthrough',
    cutoff: 'Before activating the Setzer flight deck console in Silent Key',
    summary:
      'Setzer is unlocked in Chapter 7 Free Time 2 via Operation Homecoming → Bazz → Silent Key (not The Clash on Big Bridge). Once you activate Setzer\'s control console, Sakuya vanishes from Bazz permanently for that playthrough.',
    action:
      'Clear Operation Homecoming, enter Bazz and accept Sakuya\'s Rumble in the Ruins BEFORE entering Silent Key, defeat the Iron Giant, flip all four Dynamo switches, loot Lost Tome & l\'Cie Satori\'s Crystal, return to Bazz for the Growth Egg, then launch Setzer and shoot down 50 airborne enemies.',
    targetView: 'collectibles',
    targetChapter: 7,
    targetAnchorId: 'end-01',
  },
  {
    id: 'wp-chocobo-6h-freetime',
    chapter: 2,
    title: 'Chocobo Breeding Clock: 6 Free Time Hours (Not Real Time or Missions)',
    severity: 'warning',
    recoveryStatus: 'next-playthrough',
    cutoff: 'Start in Chapter 2 Free Time 3; finish 100 hatches before Chapter 7 Mission 2',
    summary:
      'Every breeding cycle requires 6 hours of Akademeia Free Time to elapse (4 hours to inspect hatchlings, plus 2 hours to collect adults). Advancing story missions and skipping to Mission Day count as 0 hours toward hatching.',
    action:
      'Begin breeding as soon as the Chocobo Ranch opens in Chapter 2 Free Time 3 and keep pairs incubating across Chapters 2–7 so One Big Happy Flock (100 hatches) finishes without burning late-game hours.',
    targetView: 'collectibles',
    targetChapter: 2,
    targetAnchorId: 'end-06',
  },
  {
    id: 'wp-ch7-168h-vs-144h-trials',
    chapter: 7,
    title: 'Chapter 7 Time Math: 168 Usable Hours vs. 144 Hours of Expert Trials',
    severity: 'critical',
    recoveryStatus: 'next-playthrough',
    cutoff: 'Chapter 7 Free Time 1 (96h) and Free Time 2 (72h)',
    summary:
      'One in-game Free Time day equals 12 usable hours (never 24). Chapter 7 provides 168 hours total across both breaks, but its 12 Expert Trials consume 144 hours — leaving only 24 surplus hours. Worse, six trials from the two Main Gate NPCs expire permanently after Free Time 1.',
    action:
      'Clear the six FT1-exclusive trials (The Retreat from Roshana, Operation Sticky Fingers, Secret Agents Zero, Operation Dragon Slayer, Thwarting the Royal Ambush, Wyverns in the Woods) first, and defer Kazusa Part 2 plus Emina Sheera/Sheerga to Playthrough 2.',
    targetView: 'freetime',
    targetChapter: 7,
    targetAnchorId: 'ft-ch7-1',
  },
  {
    id: 'wp-gilgamesh-pt3-minimum',
    chapter: 7,
    title: 'True Eight-Armed Gilgamesh & 14 Ultimate Weapons: Playthrough 3 Minimum',
    severity: 'warning',
    recoveryStatus: 'new-game-plus',
    cutoff: 'Playthrough 2 Code Crimson completion → Playthrough 3 Chapter 4 Free Time 2',
    summary:
      'True Gilgamesh requires defeating him in all three story encounters and clearing all six New Game+ Code Crimson missions. Because Chapter 7\'s Machina\'s Struggle occurs past the point of no return, the world-map black Rift portal cannot spawn until Playthrough 3.',
    action:
      'Clear all six Code Crimson missions on Playthrough 2, then approach the first Rift portal in Old Lorica during Playthrough 3 Chapter 4 Free Time 2. Always save beforehand: losing forfeits that cadet\'s equipped weapon.',
    targetView: 'arsenal',
    targetChapter: 7,
    targetAnchorId: 'ult-01',
  },
  {
    id: 'wp-missable-tasks-before-liberation',
    chapter: 3,
    title: 'Seven Missable Tasks Tied to Region Liberation & One-Time Spawns',
    severity: 'warning',
    recoveryStatus: 'next-playthrough',
    cutoff: 'Before liberating each target region or defeating unique overworld targets',
    summary:
      'Liberating a region removes enemy patrols needed for Imperial capture Tasks, skipping Mayor Aoba\'s Task prevents Iscah from rebuilding in Chapter 7, and the Innsmouth Coast Dracoknight spawns only once per playthrough.',
    action:
      'Always finish Secret Agent Agito II (before United Front), Secret Agent Agito III (before Expelling the Empire), The People\'s Hero (Iscah), Secret Agent Agito V (before A Charge on the Border), Buzzkill on the Beach (accept in Toguagh before fighting the Dracoknight), Rumble in the Ruins (before launching Setzer), and Secret Agent Agito VII (before Colonel Faith\'s Last Stand).',
    targetView: 'freetime',
    targetChapter: 3,
    targetAnchorId: 'task-17',
  },
  {
    id: 'wp-hd-spp-120k-150k',
    chapter: 5,
    title: 'HD Remaster Solo SPP Rules: 20k Formal Attire · 120k SP Crystal · 150k Ultima',
    severity: 'warning',
    recoveryStatus: 'next-playthrough',
    cutoff: '20,000 lifetime SPP before Ch. 7 FT2 for Formal Attire; 120k/150k cumulative across runs',
    summary:
      'Unlike the original PSP release (1,000,000 SPP), HD uses local AI Support Personnel and caps God Rank (SP Crystal) at 120,000 lifetime SPP and Ultima at 150,000 SPP. Support Personnel bank their SPP only when exiting alive — if an SP ally dies, their unbanked SPP is lost.',
    action:
      'Enable Backup from Akademeia in Options and farm on Cadet in Operation Reconquista (Aqvi) or The Reclamation of Eibon (Toguagh Main Street). Hit 20,000 SPP (Commander) before Chapter 7 Free Time 2 for The Chancellor\'s Challenge.',
    targetView: 'collectibles',
    targetChapter: 5,
    targetAnchorId: 'end-07',
  },
];
