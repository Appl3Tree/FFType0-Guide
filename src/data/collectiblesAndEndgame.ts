import type {
  EidolonEntry,
  EndgameMilestoneEntry,
  LcieCrystalEntry,
} from '../types/guide';

export const LCIE_CRYSTAL_NOTE =
  "Final Fantasy Type-0 HD contains exactly 43 l'Cie Crystals: 41 scattered across Orience towns, overworld regions, and optional dungeons plus 2 story-sensitive pickups in Chapter 8's final dungeon. None are exclusive to Code Crimson, and every crystal carries over into New Game+ without creating duplicates. Submit collected crystals to Atra in Rebuilt Iscah's After-Dark Market (Chapter 7) to unlock four high-power breakable zero-EXP accessories: Ring of Pulse, Glove of Lindzei, Armlet of Etro, and Amulet of Mwynn.";

export const LCIE_CRYSTALS: LcieCrystalEntry[] = [
  {
    id: 'crys-01',
    number: 1,
    name: "Mizu'a",
    area: 'McTighe (Rubrum)',
    chapterGate: 'Ch. 2+',
    acquisition:
      "Complete the mayor's gathering request: speak to every citizen and knock on every house door in McTighe, then report back to the mayor.",
    notes: 'Available immediately once McTighe is liberated in Chapter 2.',
  },
  {
    id: 'crys-02',
    number: 2,
    name: 'Kayahara',
    area: 'Corsi (Rubrum)',
    chapterGate: 'Ch. 2+',
    acquisition: 'Pick up directly from the ground in the center of town.',
  },
  {
    id: 'crys-03',
    number: 3,
    name: "Yu'u",
    area: 'Aqvi (Rubrum)',
    chapterGate: 'Ch. 2+',
    acquisition:
      "Complete Nazuna's letter sequence: speak with Nazuna and the child, collect the letter from the Dominion Tribune near the entrance, and return it to Nazuna.",
  },
  {
    id: 'crys-04',
    number: 4,
    name: 'Lazuline',
    area: 'Keziah (Togoreth)',
    chapterGate: 'Ch. 3+',
    acquisition:
      "Deliver all 10 of the Quaestor's sequential missives around town, then report back after the tenth delivery.",
    notes: 'Leaving Keziah mid-sequence resets your delivery progress; finish all 10 in one visit.',
  },
  {
    id: 'crys-05',
    number: 5,
    name: 'Yuka',
    area: 'Mi-Go (North Togoreth)',
    chapterGate: 'Ch. 3+',
    acquisition:
      'Advise the four men in town with these exact responses: "Just be casual", "friendly \'Heya!\'", "suave navy", and "wild and sexy tan."',
  },
  {
    id: 'crys-06',
    number: 6,
    name: 'Shamhat',
    area: 'Iscah (Rebuilt)',
    chapterGate: 'Ch. 7 (Rebuilt Iscah)',
    acquisition:
      "Accept the mayor's stolen Jewel of Iscah quest, speak to Atra, inspect the nearby chocobo, and return the jewel to the mayor.",
    notes:
      'Requires rebuilding Iscah by completing Mayor Aoba\'s Chapter 3 Task "The People\'s Hero."',
  },
  {
    id: 'crys-07',
    number: 7,
    name: 'Maona',
    area: 'Rokol (Iscah Region)',
    chapterGate: 'Ch. 3+',
    acquisition:
      'Gather gossip from the six Dominion residents and the Quaestor around Rokol, then report back.',
  },
  {
    id: 'crys-08',
    number: 8,
    name: 'Kanna',
    area: 'Toguagh (Eibon)',
    chapterGate: 'Ch. 5+',
    acquisition:
      'Help the local artist describe the monument with the answers: "hexagonal", "about thirty feet", and "granite gray."',
  },
  {
    id: 'crys-09',
    number: 9,
    name: 'Suzusu',
    area: 'Meroë (Meroë Region)',
    chapterGate: 'Ch. 5+',
    acquisition: 'Pick up off the ground in the east-side alley.',
  },
  {
    id: 'crys-10',
    number: 10,
    name: 'Ehm',
    area: 'Cetme (Cetme District)',
    chapterGate: 'Ch. 7',
    acquisition:
      'Pick up behind the Dominion Tribune at the top of the fourth flight of stairs.',
  },
  {
    id: 'crys-11',
    number: 11,
    name: 'Augusta',
    area: 'Roshana (Roshana Province)',
    chapterGate: 'Ch. 7',
    acquisition:
      'Complete Subaru\'s 15-Mandragora Task ("Do unto Others"), tell the soldier on the upper ramp to report in, then pick up the crystal revealed beneath her.',
  },
  {
    id: 'crys-12',
    number: 12,
    name: 'Caelan',
    area: 'Rama (Roshana Province)',
    chapterGate: 'Ch. 7',
    acquisition:
      'Complete Yukisato\'s entry Task ("Prevailing over Prejudice"), then solve the changing countersign five times to open the eastern gate and claim the crystal.',
    notes:
      'Wrong answers or leaving town reset the countersign; check the hint NPC near the entrance.',
  },
  {
    id: 'crys-13',
    number: 13,
    name: 'Jogge',
    area: 'Bazz (West Nesher)',
    chapterGate: 'Ch. 7 (after Operation Homecoming)',
    acquisition:
      'Head to the lower level and check the first right-side alcove beside the stairs.',
    notes: 'Bazz unlocks after clearing the Chapter 7 Expert Trial Operation Homecoming.',
  },
  {
    id: 'crys-14',
    number: 14,
    name: 'Anatidus',
    area: 'Shakara (Rilochy Province)',
    chapterGate: 'Ch. 7',
    acquisition:
      'Complete the local Bomb Task ("Boom or Bust"), advance the woman\'s gemstone dialogue, and trade 20 Hi-Potions to the man on the opposite ramp.',
  },
  {
    id: 'crys-15',
    number: 15,
    name: 'Daphnia',
    area: 'Rilochy (Rilochy Province)',
    chapterGate: 'Ch. 7',
    acquisition:
      'Donate 100 Gil, exit and re-enter Rilochy, and repeat until you have donated 1,000 Gil total (10 donations).',
  },
  {
    id: 'crys-16',
    number: 16,
    name: 'Albus',
    area: 'Amiter (Dragon Sanctuary)',
    chapterGate: 'Ch. 7 (Setzer + Fog)',
    acquisition:
      'Complete Otokusa\'s 99 Lesser Lopros Task ("A Tonberry in Need"), return to Amiter during foggy weather, and speak with the Tonberry on the last/right ramp.',
    requiresSetzer: true,
    notes:
      'Dragon Sanctuary is airship-only; best finished in New Game+ due to Lv. 72 Lesser Lopros.',
  },
  {
    id: 'crys-17',
    number: 17,
    name: 'Aloe',
    area: 'Azurr (Azurr District)',
    chapterGate: 'Ch. 7 (after Climactic Clash at Azurr)',
    acquisition:
      'Complete Okita\'s Floating Eye Task ("A Watchdog\'s Wish") for the MPV-B2 Trunk Key, give the key to the vehicle owner, and open the vehicle trunk.',
  },
  {
    id: 'crys-18',
    number: 18,
    name: 'Erragal',
    area: 'Ultima Ground Zero (Old Lorica)',
    chapterGate: 'Ch. 5+ (High-Level Dungeon)',
    acquisition:
      'Navigate to Area 9 (Sanctum Access) inside Ultima Ground Zero / Blast Site and collect the crystal.',
    notes:
      'Reachable on foot through Old Lorica—not airship-only—but guarded by Lv. 72–73 foes including magic-immune Freaks.',
  },
  {
    id: 'crys-19',
    number: 19,
    name: 'Kaimanu',
    area: 'Mount Jubanla (Jubanla Region)',
    chapterGate: 'Ch. 5+ (High-Level Dungeon)',
    acquisition:
      'Push to Area 10 (Eastern Smaughead) inside Mount Jubanla and pick up the crystal.',
  },
  {
    id: 'crys-20',
    number: 20,
    name: 'Urshanabi',
    area: 'Bethnel Caverns (Meroë Region)',
    chapterGate: 'Ch. 5+ (High-Level Dungeon)',
    acquisition:
      'Fight deep into Bethnel Caverns (Bed of Behemoths / deepest interior chamber) past Lv. 55+ Behemoths and Behemoth Kings to retrieve the crystal.',
  },
  {
    id: 'crys-21',
    number: 21,
    name: 'Satori',
    area: 'Silent Key (Veill Desolands)',
    chapterGate: 'Ch. 7 (before activating Setzer)',
    acquisition:
      'After activating all four Dynamo switches in Silent Key, enter Area 13 (Setzer Flightdeck / cockpit) and collect the crystal beside the controls.',
    notes:
      'Pick up Satori\'s Crystal and turn in Sakuya\'s Bazz Task before activating the console to claim Setzer.',
  },
  {
    id: 'crys-22',
    number: 22,
    name: 'Yugino',
    area: 'Akademeia (Ch. 3 Cactuar)',
    chapterGate: 'Ch. 3',
    acquisition:
      "Chase down and catch the Rubrum Cactuar in Akademeia during Chapter 3; its Chapter 3 drop is Yugino's Crystal.",
    notes:
      'Spawns randomly in the Terrace, Airship Landing, Chocobo Ranch, or Back Garden; zone in and out to force an appearance.',
  },
  {
    id: 'crys-23',
    number: 23,
    name: 'Siduri',
    area: 'Berith Desert',
    chapterGate: 'Ch. 7 (Setzer)',
    acquisition:
      'Fly Setzer to Berith Desert and pick up the crystal off the ground in the southeast corner.',
    requiresSetzer: true,
  },
  {
    id: 'crys-24',
    number: 24,
    name: 'Nimrud',
    area: 'Valley of Monsters (Northern Valley)',
    chapterGate: 'Ch. 7 (Setzer, Lv. 93–94)',
    acquisition:
      'Fly Setzer to Northern Valley, enter the Valley of Monsters, and collect the crystal in Area 6 (Rotten Ravine).',
    requiresSetzer: true,
  },
  {
    id: 'crys-25',
    number: 25,
    name: 'Clareus',
    area: 'Innsmouth Coast (Innsmouth Region)',
    chapterGate: 'Ch. 5+',
    acquisition: 'Pick up on the east side of Innsmouth Coast beside the vegetation.',
  },
  {
    id: 'crys-26',
    number: 26,
    name: 'Anshar',
    area: 'Deserted House (Old Lorica)',
    chapterGate: 'Ch. 4 FT2+',
    acquisition: 'Pick up on the porch right beside the Relic Terminal.',
  },
  {
    id: 'crys-27',
    number: 27,
    name: 'Tagisu',
    area: 'Tower of Agito (Eibon Region)',
    chapterGate: 'Ch. 7 / NG+ (Setzer, Lv. 128)',
    acquisition:
      'Fly Setzer into the Tower of Agito, clear the first three 100-enemy chambers, and pick up the crystal at the staircase save point between the Third and Fourth Chambers.',
    requiresSetzer: true,
  },
  {
    id: 'crys-28',
    number: 28,
    name: 'Enlil',
    area: 'Northern Valley',
    chapterGate: 'Ch. 7 (Setzer)',
    acquisition:
      'Fly Setzer into Northern Valley and retrieve the crystal from the southwestern/western pit at the end of the valley.',
    requiresSetzer: true,
  },
  {
    id: 'crys-29',
    number: 29,
    name: 'Ziusudra',
    area: 'Jubanla Region',
    chapterGate: 'Ch. 5+',
    acquisition:
      'Cross the Northern Corridor bridge into Jubanla Region and pick up the crystal immediately right (east) of the bridge.',
  },
  {
    id: 'crys-30',
    number: 30,
    name: 'Vesta',
    area: 'Mahamayuri (Concordia)',
    chapterGate: "Ch. 7 (after The Kingdom's Final Hours)",
    acquisition:
      'Follow the road toward the Concordian palace and collect the crystal at the end of the path.',
  },
  {
    id: 'crys-31',
    number: 31,
    name: 'Wehrer',
    area: 'Azurr District',
    chapterGate: 'Ch. 7',
    acquisition:
      'Check the southwest/west side of the northern bridge on the Azurr District world map.',
  },
  {
    id: 'crys-32',
    number: 32,
    name: 'Theo',
    area: 'Cetme District',
    chapterGate: 'Ch. 7',
    acquisition:
      'Search the western tip of the large central crevasse in Cetme District.',
  },
  {
    id: 'crys-33',
    number: 33,
    name: "Rino'i",
    area: 'Iscah Region',
    chapterGate: 'Ch. 3+',
    acquisition:
      'Search the top of the southwest structure in the center of the Iscah Region overworld.',
  },
  {
    id: 'crys-34',
    number: 34,
    name: 'Argenia',
    area: 'Rilochy Province',
    chapterGate: 'Ch. 7',
    acquisition:
      'Follow the shoreline peninsula directly south of the town of Rilochy.',
  },
  {
    id: 'crys-35',
    number: 35,
    name: 'Rhiane',
    area: 'West Nesher District',
    chapterGate: 'Ch. 7',
    acquisition: 'Search along the northwest shoreline of West Nesher.',
  },
  {
    id: 'crys-36',
    number: 36,
    name: 'Jorug',
    area: 'East Nesher District',
    chapterGate: 'Ch. 7',
    acquisition:
      'Inspect the shoreline southwest/west of the bridge near Gewehr Base.',
  },
  {
    id: 'crys-37',
    number: 37,
    name: 'Kiyosaki',
    area: 'Eibon Region',
    chapterGate: 'Ch. 5+',
    acquisition: 'Travel to the northernmost tip of the Eibon Region overworld.',
  },
  {
    id: 'crys-38',
    number: 38,
    name: 'Tenebra',
    area: 'Roshana Province',
    chapterGate: 'Ch. 7',
    acquisition: 'Walk to the tip of the central jutting landmass in Roshana Province.',
  },
  {
    id: 'crys-39',
    number: 39,
    name: 'Aarmad',
    area: 'Innsmouth Region',
    chapterGate: 'Ch. 5+',
    acquisition: 'Search the northeastern tip of the Innsmouth Region overworld.',
  },
  {
    id: 'crys-40',
    number: 40,
    name: 'Caetuna',
    area: 'Meroë Region',
    chapterGate: 'Ch. 5+',
    acquisition: 'Check the cliff and ground west of Meroë and Bethnel Caverns.',
  },
  {
    id: 'crys-41',
    number: 41,
    name: "Qun'mi",
    area: 'Old Lorica Region',
    chapterGate: 'Ch. 4 FT2+',
    acquisition:
      'Head north of the Deserted House and inspect the west side of the Ultima Blast Site outer ring.',
  },
  {
    id: 'crys-42',
    number: 42,
    name: "Rem's",
    spoilerSafeName: "Final-Dungeon l'Cie Crystal A",
    area: 'Pandæmonium (Ch. 8)',
    chapterGate: 'Ch. 8 Final Dungeon',
    acquisition:
      "Pick up from the center ground in Area 34 of Pandæmonium immediately after Cid's Crucibles.",
    spoiler: true,
    notes:
      'Final-dungeon pickup; persists into New Game+ and can also be collected on a later story cycle if missed.',
  },
  {
    id: 'crys-43',
    number: 43,
    name: "Machina's",
    spoilerSafeName: "Final-Dungeon l'Cie Crystal B",
    area: 'Pandæmonium (Ch. 8)',
    chapterGate: 'Ch. 8 Final Dungeon',
    acquisition:
      'Pick up in Area 34 of Pandæmonium directly alongside the first final-dungeon crystal.',
    spoiler: true,
    notes:
      'Final-dungeon pickup; persists into New Game+ and can also be collected on a later story cycle if missed.',
  },
];

export const BAHAMUT_ZERO_NOTE =
  "There are exactly 22 permanently unlockable Eidolons across 6 classes (Ifrit, Shiva, Golem, Diabolos, Odin, and Bahamut), and there is no playable Siren class in Type-0 HD. Bahamut ZERO is NOT a permanent covenant—it appears only as a scripted emergency summon after a full party wipe against Shinryu Celestia in The Battle of Judecca (which also unlocks Fire MIS). Remember that every normal summon sacrifices the active leader (counting as a casualty) and requires open physical space, especially for Bahamut and Odin.";

export const EIDOLONS: EidolonEntry[] = [
  {
    id: 'eid-01',
    number: 1,
    eidolonClass: 'Ifrit',
    name: 'Ifrit',
    unlockMethod:
      'Speak to Koharu in Area 8 during The Capture of Togoreth Stronghold (Ch. 2).',
    difficulty: 'Story',
  },
  {
    id: 'eid-02',
    number: 2,
    eidolonClass: 'Ifrit',
    name: 'Firebrand',
    unlockMethod:
      'Clear the Chapter 3 Expert Trial "United Front" on Officer difficulty or higher.',
    difficulty: 'Officer',
  },
  {
    id: 'eid-03',
    number: 3,
    eidolonClass: 'Ifrit',
    name: 'Rubicante',
    unlockMethod:
      'Complete the Special Order in Operation MA Demolition (Ch. 3): defeat Brionac within five minutes.',
    difficulty: 'SO',
  },
  {
    id: 'eid-04',
    number: 4,
    eidolonClass: 'Ifrit',
    name: 'Vulcan',
    unlockMethod:
      'Complete the Special Order in Area 5 of The Battle of Judecca (Ch. 5): defeat Mikazuchi with the active leader.',
    difficulty: 'SO',
  },
  {
    id: 'eid-05',
    number: 5,
    eidolonClass: 'Ifrit',
    name: 'Calamity',
    unlockMethod:
      'Clear the Chapter 5 RTS Expert Trial "A Charge on the Border" on Officer difficulty or higher.',
    difficulty: 'Officer',
  },
  {
    id: 'eid-06',
    number: 6,
    eidolonClass: 'Ifrit',
    name: 'Ignis',
    unlockMethod: 'Clear The Clash on Big Bridge (Ch. 6) on Agito difficulty or higher.',
    difficulty: 'Agito',
  },
  {
    id: 'eid-07',
    number: 7,
    eidolonClass: 'Shiva',
    name: 'Shiva',
    unlockMethod: 'Complete The Capture of Togoreth Stronghold (Ch. 2).',
    difficulty: 'Story',
  },
  {
    id: 'eid-08',
    number: 8,
    eidolonClass: 'Shiva',
    name: 'Shankara',
    unlockMethod:
      'Clear the Chapter 2 Code Crimson mission "Operation Breakthrough" on Officer difficulty or higher.',
    requiresNgPlus: true,
    difficulty: 'Officer',
    notes: 'NG+ Code Crimson replacement for The Capture of Togoreth Stronghold.',
  },
  {
    id: 'eid-09',
    number: 9,
    eidolonClass: 'Shiva',
    name: 'Petite Shiva',
    unlockMethod:
      'Clear the Chapter 5 Expert Trial "Covering the Cadets" on Agito difficulty or higher.',
    difficulty: 'Agito',
  },
  {
    id: 'eid-10',
    number: 10,
    eidolonClass: 'Golem',
    name: 'Golem',
    unlockMethod: 'Complete The Infiltration of Iscah (Ch. 3).',
    difficulty: 'Story',
  },
  {
    id: 'eid-11',
    number: 11,
    eidolonClass: 'Golem',
    name: 'Gigas',
    unlockMethod:
      'Clear the Chapter 3 RTS Expert Trial "Expelling the Empire" on Officer difficulty or higher.',
    difficulty: 'Officer',
  },
  {
    id: 'eid-12',
    number: 12,
    eidolonClass: 'Golem',
    name: 'Troll',
    unlockMethod:
      'Clear the Chapter 5 Expert Trial "Colonel Faith\'s Revolt" on Officer difficulty or higher.',
    difficulty: 'Officer',
  },
  {
    id: 'eid-13',
    number: 13,
    eidolonClass: 'Golem',
    name: 'Ogre',
    unlockMethod:
      'Clear the Chapter 3 Code Crimson mission "A Fog-Laden Foray" on Officer difficulty or higher.',
    requiresNgPlus: true,
    difficulty: 'Officer',
    notes: 'NG+ Code Crimson replacement for Operation MA Demolition.',
  },
  {
    id: 'eid-14',
    number: 14,
    eidolonClass: 'Golem',
    name: 'Titan',
    unlockMethod:
      'Complete the Special Order in Area 3 of the Chapter 7 Code Crimson mission "Machina\'s Struggle": defeat Golem.',
    requiresNgPlus: true,
    difficulty: 'SO',
    notes: 'NG+ Code Crimson replacement for Capturing the Imperial Capital.',
  },
  {
    id: 'eid-15',
    number: 15,
    eidolonClass: 'Golem',
    name: 'Dwarf Golem',
    unlockMethod:
      'Clear the Chapter 7 RTS Expert Trial "The Climactic Clash at Azurr" on Officer difficulty or higher.',
    difficulty: 'Officer',
  },
  {
    id: 'eid-16',
    number: 16,
    eidolonClass: 'Diabolos',
    name: 'Diabolos',
    unlockMethod:
      'Clear the Chapter 7 (Free Time 1 only) RTS Expert Trial "Operation Dragon Slayer" on Officer difficulty or higher.',
    difficulty: 'Officer',
  },
  {
    id: 'eid-17',
    number: 17,
    eidolonClass: 'Diabolos',
    name: 'Baalberith',
    unlockMethod:
      'Complete the Special Order in Area 11 of the Chapter 5 Code Crimson mission "Operation Vulturnus": deal 3,500 damage to Diepvern.',
    requiresNgPlus: true,
    difficulty: 'SO',
    notes: 'Also rendered as Balberith; requires NG+ Code Crimson Operation Vulturnus.',
  },
  {
    id: 'eid-18',
    number: 18,
    eidolonClass: 'Diabolos',
    name: 'Astaroth',
    unlockMethod:
      'Clear the Chapter 7 Expert Trial "Dominating the Dragon\'s Nest" on Officer difficulty or higher.',
    difficulty: 'Officer',
  },
  {
    id: 'eid-19',
    number: 19,
    eidolonClass: 'Odin',
    name: 'Odin',
    unlockMethod: 'Clear The Clash on Big Bridge (Ch. 6) on Officer difficulty or higher.',
    difficulty: 'Officer',
    notes: 'Requires wide open floor clearance to summon cleanly.',
  },
  {
    id: 'eid-20',
    number: 20,
    eidolonClass: 'Odin',
    name: 'Grimnir',
    unlockMethod:
      'Clear the Chapter 4 Code Crimson mission "Mission Under Ceasefire" on Agito difficulty or higher.',
    requiresNgPlus: true,
    difficulty: 'Agito',
    notes: 'NG+ Code Crimson replacement for Escaping the Imperial Capital.',
  },
  {
    id: 'eid-21',
    number: 21,
    eidolonClass: 'Bahamut',
    name: 'Bahamut',
    unlockMethod:
      'Clear the Chapter 5 Code Crimson mission "Operation Vulturnus" on Officer difficulty or higher.',
    requiresNgPlus: true,
    difficulty: 'Officer',
    notes: 'NG+ Code Crimson replacement for The Battle of Judecca; needs open area to summon.',
  },
  {
    id: 'eid-22',
    number: 22,
    eidolonClass: 'Bahamut',
    name: 'Neo Bahamut',
    unlockMethod:
      'Clear the Chapter 5 Expert Trial "Colonel Faith\'s Revolt" on Agito difficulty or higher.',
    difficulty: 'Agito',
    notes: 'Needs open floor space when summoned.',
  },
];

export const ENDGAME_MILESTONES: EndgameMilestoneEntry[] = [
  {
    id: 'end-01',
    title: 'Acquire Airship Setzer & Clear Silent Key',
    category: 'Airship',
    unlockWindow:
      "Chapter 7 (after The Kingdom's Final Hours, before Capturing the Imperial Capital)",
    reward:
      "Airship Setzer, Satori's Crystal, Lost Tome, Growth Egg (Sakuya's Task), The Ark of Agito & Master Marksman",
    summary:
      'Unlocks Orience flight and opens all four airship-only destinations: Northern Valley (Valley of Monsters), Berith Desert, Dragon Sanctuary (Amiter), and the Tower of Agito. Must be completed before starting Capturing the Imperial Capital.',
    steps: [
      'In Chapter 7, complete or skip the first story RTS sortie "The Kingdom\'s Final Hours."',
      'Accept and clear the Expert Trial "Operation Homecoming" (Lv. 37) to liberate Bazz and open West Nesher and the Veill Desolands.',
      'Enter Bazz and accept Sakuya\'s missable Task "Rumble in the Ruins" (defeat an Iron Giant in Silent Key) before exploring the dungeon.',
      'Enter Silent Key at the southern tip of Veill Desolands (Lv. 44 Iron Giants and Red Giants) and activate all four Dynamo switches at the dead ends (the fourth switch also grants a Lost Tome).',
      "Continue to Area 13 (Setzer Flightdeck), pick up Satori's Crystal, return to Bazz to hand in Sakuya's Task for a Growth Egg, then interact with the cockpit console to claim Setzer.",
      'Immediately shoot down 50 airborne overworld targets with Setzer to secure Master Marksman before the Chapter 7 cutoff.',
    ],
  },
  {
    id: 'end-02',
    title: 'Conquer the Tower of Agito',
    category: 'Superboss',
    unlockWindow: 'Chapter 7 or NG+ (Setzer required; fixed Lv. 128 Agito difficulty)',
    reward:
      "Agito Insignia (fixed 1st clear per playthrough), Tagisu's Crystal, Darksoul Swarm, endgame staircase chests",
    summary:
      "Orience's supreme endurance gauntlet in the Eibon Region. Every foe is locked at Lv. 128 on Agito difficulty across five 100-kill chambers leading to the Cosmic Malboro.",
    steps: [
      'Fly Setzer into the Tower of Agito in Eibon Region (best tackled on NG+ with Lv. 99 cadets, Anima Lanterns or Phoenix Pinions for Reraise, and upgraded Firaga BOM-II).',
      'Chamber 1 (100 Tonberries): Magic-cancel Firaga BOM-II point-blank to stunlock groups (up to 6 spawn after 40 kills) and harvest Anima Lanterns.',
      'Chamber 2 (100 Coeurls): Keep distance as active spawns ramp from 2 to 4 and synchronize kills so respawns stay predictable.',
      "Chamber 3 (100 Glasya Labolas): Charge elemental magic while moving rather than canceling into their fast lunges; collect Tagisu's Crystal at the staircase save point afterward.",
      'Chamber 4 (100 Mushussu) & Chamber 5 (100 Behemoth Kings): Wake sleeping Mushussu with spells and dodge poison bubbles, then kite Behemoth Kings laterally while respecting their invulnerable tail spin.',
      'Chamber 6 (Cosmic Malboro): Exploit its Fire weakness with ranged charged Firaga BOM-II while dodging Bad Breath, then claim the fixed first-clear Agito Insignia (1 per playthrough).',
    ],
  },
  {
    id: 'end-03',
    title: 'Defeat The Nox Suzaku',
    category: 'Superboss',
    unlockWindow:
      'New Game+ (after Ch. 6 Code Crimson "The Last Line of Defense" + 500 harvested Phantoma)',
    reward:
      'Rubicus Entry #77, S-Rank Soul of Thamasa / Crystal Shard / Juggernaut Badge (Finis), A-Rank Gold Hairpin',
    summary:
      'Optional Lv. 200 world-map superboss hovering over Orience in New Game+. Immune to statuses, knockback, Killsight, and Death, requiring a Reraise sacrifice lure to draw out its core.',
    steps: [
      'In New Game+, clear Chapter 6 Code Crimson "The Last Line of Defense" and harvest at least 500 Phantoma so the massive black rift spawns over the world map.',
      'Prepare a Lv. 99 spellcaster (such as Rem) equipped with Ultima, high-Magic accessories (SP Crystal, Akatoki Amethyst, or Soul of Thamasa), and Anima Lanterns / Phoenix Pinions / Undying Wish.',
      'Enter the battle and avoid killing the shadow adds—instead, let the active leader fall while Reraise is active to lure The Nox Suzaku out into the arena.',
      'Strike its 5% HP Breaksight windows and unleash charged Ultima casts until defeated; clear with an S-Rank on Finis for the Juggernaut Badge (HP/MP +120%, All Damage -40%).',
    ],
  },
  {
    id: 'end-04',
    title: "Complete Kazusa Futahito's Research",
    category: 'Questline',
    unlockWindow: 'Part 1 in Ch. 2–5; Part 2 in Ch. 7 only (when 2h–6h remain in the day)',
    reward:
      'Annals of Orience Rubicus entries ("The Ice Reaper Resurrected!?"), Megalixir, unlocks Emina\'s Sheerga finale',
    summary:
      "Two-part investigation inside Kazusa's hidden laboratory behind the Crystarium bookshelf. Incomplete progress carries over to New Game+, though every event still costs 2 Free Time hours even in NG+.",
    steps: [
      'Only visit when 2h–6h remain in the current in-game day. In Chapters 2–5 (Part 1), speak with Kazusa twice at the Armory for "Encounter with Kazusa" and "Drugged by Kazusa."',
      "Enter Kazusa's Lab (left bookshelf in Crystarium) with one cadet from each Part-1 pair for Mutterings 1–7: Cater; Cinque/Sice; Deuce/Seven; Nine/Jack; Ace/King; Trey/Rem; Eight/Machina.",
      'In Chapter 7 (Part 2—easiest in NG+ when skipping Ch. 7 Expert Trials frees 144 hours), visit the Lab, speak to Naghi in Central Command (0h) for the Eyeball Specimen, and return to the Lab.',
      'Complete Naghi\'s Task "Secret Agent Agito VI" (recover Kurasame\'s Knowing Tag on the hill west of Meroë), then revisit Kazusa\'s Lab.',
      'Trigger all 8 Part-2 scenes (Mutterings 8–14 plus the required unlogged hammering scene): Sice; Cinque/King; Ace/Machina; Nine; Deuce/Jack; Trey/Eight; Cater/Queen; and Seven/Rem.',
      'Visit Kazusa\'s Lab once more (inspect the yellow capsule) for "The Ice Reaper Resurrected!?", a Megalixir, and Emina\'s Sheerga unlock. Note: Kazusa does not unlock a secret ending.',
    ],
  },
  {
    id: 'end-05',
    title: "Complete Emina Hanaharu's Identity Questline",
    category: 'Questline',
    unlockWindow: 'Ch. 2 FT2 through Ch. 7 (Terrace, when 2h–6h remain in the day)',
    reward:
      'Up to 24 Annals of Orience Rubicus entries (8 Sheer, 8 Sheera, 8 Sheerga), Tokito\'s Letter epilogue, Kazusa bonus X-Ether scene',
    summary:
      'Multi-chapter Terrace gift investigation conducted with the unmarked Sorcery Researcher. Incomplete progress carries over into New Game+, and finishing Kazusa Part 2 is mandatory before the Sheerga finale.',
    steps: [
      'Speak with Emina on the Terrace when 2h–6h remain in the current day (from Ch. 2 FT2), then speak to the unmarked Sorcery Researcher in Sorcery (0h). Repeat once more to unlock the quest-only spell Sheer.',
      'Give 3 distinct shop gifts under Sheer (the cheapest full 8-gift set totals 42,000 Gil across Corsi, Mi-Go, Rokol, and Toguagh), then speak to the Sorcery Researcher (0h) to upgrade to Sheera.',
      'Give 5 distinct gifts under Sheera (view all 8 Sheer and all 8 Sheera gift scenes across playthroughs for complete Rubicus archives).',
      'Finish Kazusa Futahito\'s Chapter 7 finale ("The Ice Reaper Resurrected!?") and optionally loot Tokito\'s Letter from the Ch. 7 Expert Trial "The Retreat from Roshana."',
      'Speak with the Sorcery Researcher (0h) to unlock Sheerga, then trigger "Prove Emina\'s Identity 8: Sheerga" using a Music Box (Rokol) or Luconia Doll (Toguagh) and zoom in on her neck.',
      'Talk to Emina, choose "Ask about her ID number" and answer 9716, report to the Sorcery Researcher (0h), and speak with Emina one final time (2h) to close the questline. Note: Emina does not unlock a secret ending.',
    ],
  },
  {
    id: 'end-06',
    title: 'Breed a Master Chocobo',
    category: 'Breeding',
    unlockWindow: 'Ch. 2 FT3 through Ch. 7 (before Capturing the Imperial Capital)',
    reward:
      'Master Chocobo mount, progress toward Eggs-citing Development & One Big Happy Flock',
    summary:
      'Climb to the top of the Akademeia Chocobo Ranch breeding tree using high-tier greens. Every breeding cycle requires 6 Free Time hours to elapse (4h to hatch + 2h to mature)—story missions and skipping to Mission Day do not tick the clock.',
    steps: [
      'Visit the Chocobo Ranch starting in Chapter 2 Free Time 3 to receive 10 male and 10 female ordinary Chocobos plus 3 Gysahl Greens, and begin breeding early toward 100 hatchlings.',
      'Capture a male and female Evasive Chocobo on the world map to start the cleanest Master Chocobo chain.',
      'Breed Evasive + Evasive with Reagan Greens to produce a Stealth Chocobo pair (parents and greens are consumed; outcomes are determined at confirmation).',
      'Obtain Sylkis Greens (such as the repeatable 50% chest in Area 5 of Valley of Monsters) and breed Stealth + Stealth + Sylkis Greens for a Ninja Chocobo pair.',
      'Breed Ninja + Ninja (or Knight + Ninja) with Sylkis Greens and let 6 Free Time hours pass via events or a world-map sortie to hatch your Master Chocobo.',
    ],
  },
  {
    id: 'end-07',
    title: 'Reach God SP Rank & Unlock the SP Crystal',
    category: 'SPP',
    unlockWindow: 'Any chapter via solo Support Personnel farming (120,000 lifetime SPP in HD)',
    reward:
      'SP Crystal (ATK/DEF +100, All Magic +70, HP/MP +50%, All Res +30%, Auto-Protect/Regen/Trance/Aura/Freecast)',
    summary:
      'Type-0 HD replaces PSP multiplayer with local AI Support Personnel and reduces God Rank from 1,000,000 SPP to 120,000 lifetime SPP. Each new SP Rank accessory automatically replaces the previous one.',
    steps: [
      'Enable Backup from Akademeia / SP Support at mission start or in Pause -> Preferences -> Options. Play on Cadet difficulty because SPP yield does not depend on difficulty.',
      'Bank SPP safely: Support Personnel only deposit their earned SPP when they leave naturally or at a safe point; if a Support unit dies, their unbanked SPP is lost.',
      'Early farming route: replay Operation Reconquista\'s Aqvi invasion second area and leave the five dropped Phantoma unharvested so enemies keep respawning.',
      'Best mature solo route: replay The Reclamation of Eibon\'s Toguagh Main Street invasion where three soldiers respawn endlessly.',
      'At 40,000 lifetime SPP (Marshal Rank), equip the automatically granted SP Cape (Auto-Protect + Auto-Regen) and hold a safe corner near the spawn while Support units farm kills.',
      'Reach 120,000 lifetime SPP (current plus previously spent SPP) to hit God Rank and upgrade your SP Helm into the SP Crystal.',
    ],
  },
  {
    id: 'end-08',
    title: "Unlock Ultima & Master Finis for l'Cie Mode",
    spoilerSafeTitle: 'Unlock Ultima & Complete All Finis Missions',
    category: 'Finis',
    unlockWindow: 'Postgame / New Game+ (150,000 lifetime SPP + all missions cleared on Finis)',
    reward:
      "Ultima spell (breaks 9,999 damage cap), l'Cie Mode (2x DMG dealt, 0.5x DMG taken, MP/AG regen), all 14 Finis Armory weapons",
    summary:
      "The twin pinnacle of True 100% combat mastery: push lifetime SPP to 150,000 to unlock Ultima, then clear every mission type on Finis difficulty (+50 enemy levels, solo leader only, permanent enemy Rage) to unlock l'Cie Mode.",
    steps: [
      'Push solo SPP farming past God Rank to 150,000 lifetime SPP (reduced from 500,000 on PSP) to permanently unlock Ultima in the Altocrystarium.',
      'Enhance Ultima with Phantoma—conserving Ivory Phantoma for penalty-free final boosts—and pair it with top Magic gear (SP Crystal, Agito Insignia, Soul of Thamasa, or Akatoki Amethyst).',
      'Finish the story once to unlock Finis difficulty (+50 enemy levels, single deployed cadet with no reserves, permanent enemy Rage, AAA required for S-Rank).',
      "Clear every mission on Finis—all primary story missions, RTS operations, Expert Trials, Code Crimson sorties, the prologue/tutorial, and the Chapter 8 finale (clear rank does not matter for l'Cie Mode).",
      "Toggle l'Cie Mode (double physical/magical damage, half damage taken, MP/AG regeneration; unavailable in RTS missions) and buy each cadet's 60,000-Gil Finis Armory weapon unlocked along the way.",
    ],
  },
];

export interface TowerFloorEntry {
  chamber: number;
  name: string;
  mandatoryEnemies: string;
  enemyLevel: number;
  spawnNotes: string;
  safeStrategy: string;
  stairwellChest: string;
  keyPickup?: string;
}

export const TOWER_OF_AGITO_FLOORS: TowerFloorEntry[] = [
  {
    chamber: 1,
    name: 'First Chamber',
    mandatoryEnemies: '100 Tonberries',
    enemyLevel: 128,
    spawnNotes: 'Up to 4 active initially; ramps to 6 simultaneously after 40 kills.',
    safeStrategy:
      'Keep Reraise active via Anima Lantern or Phoenix Pinion. Magic-cancel high-power elemental BOM-II (such as Firaga BOM-II) point-blank to stunlock and harvest fresh Anima Lanterns.',
    stairwellChest: 'Ignis, Glacies, Fulgur, or Aegis Divinum',
  },
  {
    chamber: 2,
    name: 'Second Chamber',
    mandatoryEnemies: '100 Coeurls',
    enemyLevel: 128,
    spawnNotes: 'Scales from 2 to 3 to 4 active at once.',
    safeStrategy:
      'Never stand close to Coeurls; kite from range and group/synchronize kills so incoming respawns stay predictable.',
    stairwellChest: 'Regal Crown or Adamant Armlet',
  },
  {
    chamber: 3,
    name: 'Third Chamber',
    mandatoryEnemies: '100 Glasya Labolas',
    enemyLevel: 128,
    spawnNotes: '1 active until 30 kills; 2 until 70 kills; 3 from 70 to 100.',
    safeStrategy:
      'Charge elemental spells while staying mobile; avoid magic-canceling straight into their fast attacks.',
    stairwellChest: 'Growth Egg or Assault Targe',
    keyPickup: "Tagisu's Crystal at the staircase save point between Chambers 3 and 4",
  },
  {
    chamber: 4,
    name: 'Fourth Chamber',
    mandatoryEnemies: '100 Mushussu',
    enemyLevel: 128,
    spawnNotes: '1 active until 30 kills; 2 until 70 kills; 3 to 100.',
    safeStrategy:
      'Mushussu spawn asleep—wake them with a charged spell, evade poisonous bubbles, and burst them down before their low-HP frenzy.',
    stairwellChest: 'Gold Hairpin or Enchanted Badge',
  },
  {
    chamber: 5,
    name: 'Fifth Chamber',
    mandatoryEnemies: '100 Behemoth Kings',
    enemyLevel: 128,
    spawnNotes: '1 active until 50 kills; 2 active from 50 to 100.',
    safeStrategy:
      'Finish with elemental magic to preserve high-tier Phantoma drops (Indigo/Ivory). Dodge charges laterally and stay clear of the invulnerable tail spin.',
    stairwellChest: "Blessed Armlet or Grand Mage's Badge",
  },
  {
    chamber: 6,
    name: 'Sixth Chamber (Chamber of Ruin)',
    mandatoryEnemies: '1 Cosmic Malboro',
    enemyLevel: 128,
    spawnNotes: 'Final boss encounter.',
    safeStrategy:
      'Weak to Fire (2x). Spam charged Firaga BOM-II from safe distance, punish Bad Breath windups with Breaksight, and evade poison bubbles.',
    stairwellChest:
      'First clear per playthrough: fixed Agito Insignia. Repeat clears roll Grand Bangle, Mog\'s Lucky Charm, Soul of Thamasa, Juggernaut Badge, Ribbon, Adamant Armlet, Regal Crown, or Super Ribbon.',
    keyPickup: 'Agito Insignia (fixed first-clear chest, 1 per playthrough)',
  },
];

export interface ChocoboBreedingRoute {
  result: string;
  parents: string;
  requiredGreen: string;
  recommendedForMaster?: boolean;
  notes?: string;
}

export const CHOCOBO_BREEDING_ROUTES: ChocoboBreedingRoute[] = [
  { result: 'War', parents: 'Chocobo + Chocobo', requiredGreen: 'Gysahl' },
  { result: 'Combat', parents: 'Chocobo + War or War + War', requiredGreen: 'Gysahl' },
  { result: 'Assault', parents: 'Combat + Combat', requiredGreen: 'Gysahl' },
  { result: 'Swiftwind', parents: 'Combat + Combat', requiredGreen: 'Mimett' },
  {
    result: 'Turbo',
    parents: 'Chocobo + Fleetfoot or Fleetfoot + Fleetfoot',
    requiredGreen: 'Pahsana',
  },
  { result: 'Sonic', parents: 'Turbo + Turbo', requiredGreen: 'Gysahl' },
  { result: 'Supersonic', parents: 'Sonic + Sonic', requiredGreen: 'Mimett' },
  { result: 'Sidestepping', parents: 'Supersonic + Supersonic', requiredGreen: 'Mimett' },
  {
    result: 'Sneaky',
    parents: 'Evasive + Evasive or Evasive + Combat',
    requiredGreen: 'Mimett',
  },
  {
    result: 'Stealth',
    parents: 'Evasive + Evasive',
    requiredGreen: 'Reagan',
    recommendedForMaster: true,
    notes: 'Step 1 of the cleanest Master Chocobo chain.',
  },
  {
    result: 'Stealth (Alternative)',
    parents: 'Sneaky + Sneaky',
    requiredGreen: 'Mimett',
  },
  { result: 'Knight', parents: 'Supersonic + Swiftwind', requiredGreen: 'Reagan' },
  {
    result: 'Knight (Alternative)',
    parents: 'Swiftwind + Swiftwind',
    requiredGreen: 'Sylkis',
  },
  {
    result: 'Ninja',
    parents: 'Stealth + Stealth',
    requiredGreen: 'Sylkis',
    recommendedForMaster: true,
    notes: 'Step 2 of the cleanest Master Chocobo chain.',
  },
  {
    result: 'Ninja (Alternative)',
    parents: 'Stealth + Swiftwind',
    requiredGreen: 'Sylkis',
  },
  {
    result: 'Master',
    parents: 'Ninja + Ninja',
    requiredGreen: 'Sylkis',
    recommendedForMaster: true,
    notes: 'Final step of the recommended Master Chocobo chain.',
  },
  {
    result: 'Master (Alternative)',
    parents: 'Knight + Ninja',
    requiredGreen: 'Sylkis',
  },
];

export interface ChocoboGreenEntry {
  name: string;
  effect: string;
  notableSource?: string;
}

export const CHOCOBO_GREENS: ChocoboGreenEntry[] = [
  {
    name: 'Gysahl Greens',
    effect: 'Basic breeding green; drives War, Combat, Assault, and Sonic progression.',
    notableSource: '3x free on first Ranch visit (Ch. 2 FT3); Keziah shop (100 Gil).',
  },
  {
    name: 'Krakka Greens',
    effect: 'Raises odds of hatching a new chocobo type.',
    notableSource: 'Meroë shop (1,000 Gil).',
  },
  {
    name: 'Tantal Greens',
    effect: 'Raises odds that offspring match the father.',
    notableSource: 'Mi-Go shop (100 Gil).',
  },
  {
    name: 'Pahsana Greens',
    effect: 'Raises odds that offspring match the mother; used for the Turbo route.',
    notableSource: 'Mi-Go shop (100 Gil).',
  },
  {
    name: 'Curiel Greens',
    effect: 'Increases the number of hatchlings produced in a single clutch.',
  },
  {
    name: 'Mimett Greens',
    effect: 'Raises odds of a higher-grade breeding outcome (Swiftwind, Supersonic, Sneaky).',
  },
  {
    name: 'Reagan Greens',
    effect: 'Stronger quality green; used for Stealth and Knight routes.',
  },
  {
    name: 'Sylkis Greens',
    effect: 'Top-tier quality green; required for Ninja and Master Chocobo breeding.',
    notableSource: 'Repeatable chest in Area 5 of Valley of Monsters (50% chance).',
  },
  {
    name: 'Gyzahl Greens',
    effect: 'Raises odds of hatching 99 offspring of the same chocobo type at once.',
  },
];

export interface KnowingTagTier {
  quantity: string;
  reward: string;
}

export interface KnowingTagGuide {
  isFiniteSet: false;
  headline: string;
  summary: string;
  turnInNpc: string;
  turnInWindow: string;
  tradeRule: string;
  trophyThresholds: { count: number; name: string; notes: string }[];
  repeatableFarmRoutes: string[];
  rewardTiers: KnowingTagTier[];
}

export const KNOWING_TAG_GUIDE: KnowingTagGuide = {
  isFiniteSet: false,
  headline: 'Repeatable Pickups — Not a Finite Collectible Checklist',
  summary:
    'Knowing Tags spawn beside fallen soldiers during missions and dungeons and respawn whenever you replay missions or re-enter dungeons. Do not hunt for a fixed world total—farm only what you need for the two milestones and turn-in rewards.',
  turnInNpc: 'Class Eight Moogle at Akademeia Entrance (NOT the Sorcery Researcher)',
  turnInWindow: 'Available from Chapter 2 Free Time 3 onward',
  tradeRule:
    'Rewards are determined by how many Knowing Tags you turn in during a SINGLE transaction—not your cumulative lifetime total.',
  trophyThresholds: [
    {
      count: 5,
      name: 'Collector of Memories',
      notes: 'Collect 5 Knowing Tags across story missions, dungeons, or mission replays.',
    },
    {
      count: 25,
      name: 'Mortal Validation',
      notes:
        'Collect 25 Knowing Tags. Can occasionally require a few extra pickups beyond 25 before popping.',
    },
  ],
  repeatableFarmRoutes: [
    'Replay Mission 0 / The Akademeia Liberation: open the first gate, clear the enemies, turn right to the glowing tag beside the fallen body, then finish and replay.',
    'Replay The Capture of Togoreth Stronghold via Title Screen -> Missions to sweep multiple early glowing tag spawns quickly.',
  ],
  rewardTiers: [
    { quantity: '1–9', reward: 'Potion' },
    { quantity: '10–19', reward: 'X-Potion' },
    { quantity: '20–39', reward: 'X-Ether' },
    { quantity: '40–59', reward: 'Dominion Helmet' },
    { quantity: '60–79', reward: 'Megalixir' },
    { quantity: '80–98', reward: 'Phoenix Down' },
    { quantity: '99 (Exact)', reward: 'Phoenix Pinion' },
  ],
};

export interface SppRankMilestone {
  lifetimeSpp: number;
  pspComparisonSpp?: number;
  rank: string;
  reward: string;
  replacesPreviousAccessory: boolean;
  effects: string;
}

export const SPP_RANK_LADDER: SppRankMilestone[] = [
  {
    lifetimeSpp: 10000,
    rank: 'Knight',
    reward: 'SP Armlet',
    replacesPreviousAccessory: true,
    effects: 'All Magic +10',
  },
  {
    lifetimeSpp: 15000,
    rank: 'Leader',
    reward: 'SP Chestplate',
    replacesPreviousAccessory: true,
    effects: 'All Magic +15, HP/MP +20%',
  },
  {
    lifetimeSpp: 20000,
    rank: 'Commander',
    reward: 'SP Robe',
    replacesPreviousAccessory: true,
    effects:
      'All Magic +20, HP/MP +20%, Auto-Protect (also qualifies for Ch. 7 Task "The Chancellor\'s Challenge" -> Formal Attire)',
  },
  {
    lifetimeSpp: 30000,
    rank: 'General',
    reward: 'SP Shield',
    replacesPreviousAccessory: true,
    effects: 'All Magic +30, HP/MP +50%, Auto-Protect',
  },
  {
    lifetimeSpp: 40000,
    rank: 'Marshal',
    reward: 'SP Cape',
    replacesPreviousAccessory: true,
    effects:
      'All Magic +40, HP/MP +50%, Auto-Protect, Auto-Regen (enables safe AFK solo SPP corner farming)',
  },
  {
    lifetimeSpp: 60000,
    rank: 'King',
    reward: 'SP Armor',
    replacesPreviousAccessory: true,
    effects: 'All Magic +50, HP/MP +50%, Auto-Protect, Auto-Regen, Auto-Trance, Auto-Aura',
  },
  {
    lifetimeSpp: 80000,
    rank: 'Emperor',
    reward: 'SP Helm',
    replacesPreviousAccessory: true,
    effects:
      'All Magic +60, HP/MP +50%, Auto-Protect, Auto-Regen, Auto-Trance, Auto-Aura, Auto-Freecast',
  },
  {
    lifetimeSpp: 120000,
    pspComparisonSpp: 1000000,
    rank: 'God',
    reward: 'SP Crystal',
    replacesPreviousAccessory: true,
    effects:
      'All Magic +70, ATK/DEF +100, HP/MP +50%, All Resistances +30%, Auto-Protect, Auto-Regen, Auto-Trance, Auto-Aura, Auto-Freecast',
  },
  {
    lifetimeSpp: 150000,
    pspComparisonSpp: 500000,
    rank: 'Ultima Milestone',
    reward: 'Ultima (Altocrystarium Spell)',
    replacesPreviousAccessory: false,
    effects:
      'Permanently unlocks Ultima in the Altocrystarium (breaks the 9,999 damage cap; lifetime SPP counts current plus all spent SPP).',
  },
];
