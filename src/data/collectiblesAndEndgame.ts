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
      'Take each missive from the Dominion Quaestor at the entrance; after each delivery, return to her for the next one. On the tenth, ask townspeople for a hint before approaching the last recipient; otherwise they won’t accept it. Report back after the final delivery.',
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
      'Talk to the mayor twice and follow the thief up the stairs. Return to the mayor and agree to help, question the child, then check in with the mayor again. Speak to Atra twice. Climb the stairs past the mayor, turn right to the Legionary’s chocobo, choose “Inspect,” and return the jewel. This also opens the Night Bazaar.',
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
      'Complete Subaru’s “Do unto Others” (15 Mandragoras on the Roshana plains, not the forests). Speak to the Dominion Quaestor at the base of the ramp below Subaru. Go up the right ramp and turn right again; ask the Legionary to move and pick up the crystal where she stood.',
  },
  {
    id: 'crys-12',
    number: 12,
    name: 'Caelan',
    area: 'Rama (Roshana Province)',
    chapterGate: 'Ch. 7',
    acquisition:
      'After Yukisato’s “Prevailing over Prejudice,” speak to the hint NPC immediately right of the town entrance. Tell the citizen at the gate the answer that matches the hint (e.g., “My niece took third place” means pick option 3). Give five correct countersigns in a row to open the east gate and collect the crystal.',
    notes: 'The countersign changes when you re-enter, so check the hint every visit. If you get it wrong twice, leave and re-enter to try again.',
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
      'Go up the left ramp and complete Ametsuchi’s “Boom or Bust.” On that same side, speak to the woman near the gate and choose “Oh, that sounds interesting” until she mentions a gemstone. Go up the right ramp and find the man on the right side of the platform; give him 20 Hi-Potions for the crystal.',
  },
  {
    id: 'crys-15',
    number: 15,
    name: 'Daphnia',
    area: 'Rilochy (Rilochy Province)',
    chapterGate: 'Ch. 7',
    acquisition:
      'Stand at the back of the line in front of the gate for about five seconds until it opens. Follow the corridor to the priestess and donate 100 Gil. Exit and re-enter for each new donation; ten visits (1,000 Gil total) earn the crystal.',
  },
  {
    id: 'crys-16',
    number: 16,
    name: 'Albus',
    area: 'Amiter (Dragon Sanctuary)',
    chapterGate: 'Ch. 7 (Setzer + Fog)',
    acquisition:
      'Complete and turn in Otokusa’s “A Tonberry in Need” (99 Lesser Lopros). Wait on the Dragon Sanctuary world map until fog rolls in, then re-enter Amiter and speak to the Tonberry on the last ramp to the right.',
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
      'Do not stop at the Area 7 Waterfall Grotto weapon chests or Area 10 (Winding Beastpath). Push past the Lv. 55+ Behemoths and Behemoth Kings through Winding Beastpath and Cavern of Echoes (Area 11) into Bed of the Behemoths (Area 12), guarded by two Behemoth Kings, to collect the crystal.',
    notes:
      'Source discrepancy: Prima’s crystal index mislists this pickup as Area 10, whereas Prima’s own Optional Dungeons loot table and Gamer Guides place it in Area 12 (Bed of the Behemoths) past Winding Beastpath (Area 10) and Cavern of Echoes (Area 11).',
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
      'Land Setzer at the Tower of Agito and clear the first three 100-enemy chambers. Pick up the crystal from the floor beside the Relic Terminal at the third staircase (Area 8), between the Glasya Labolas chamber and the Mushussu chamber.',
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
    area: 'Sanctuary of Descension · Area 34, Pandæmonium',
    chapterGate: 'Ch. 8 Final Dungeon',
    acquisition:
      'Inspect the crystals on the left three times: two scenes play, then two ground pickups appear. Collect the first crystal before leaving Area 34.',
    spoiler: true,
    notes:
      'Final-dungeon pickup; persists into New Game+ and can also be collected on a later story cycle if missed.',
  },
  {
    id: 'crys-43',
    number: 43,
    name: "Machina's",
    spoilerSafeName: "Final-Dungeon l'Cie Crystal B",
    area: 'Sanctuary of Descension · Area 34, Pandæmonium',
    chapterGate: 'Ch. 8 Final Dungeon',
    acquisition:
      'Inspect the crystals on the left three times to reveal both ground pickups. Collect this crystal beside the first one before leaving Area 34.',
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
      'Land Setzer at the tower in Eibon. Deploy one solo cadet at the entrance Relic Terminal and give them a Reraise item on the shortcut. Use the loadouts and chamber route below.',
      'After Chamber 3, pick up Tagisu’s Crystal at the third staircase (Area 8). Save before opening each staircase chest if you want to reroll its loot.',
      'After Chamber 5, open the left chest in the Chamber of Decision for Darksoul Swarm (Slayer’s Spoils VII → Soul of Thamasa). Then choose to continue at the warp device.',
      'Defeat Cosmic Malboro with fully charged Firaga BOM-II, then open its chest for the first-clear Agito Insignia (one per playthrough).',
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

export const TOWER_OF_AGITO_PREPARATION = [
  {
    title: 'Solo deployment',
    text: 'The tower is fixed at Lv. 128 on Agito regardless of your game difficulty. Assign only one cadet at the entrance Relic Terminal; AI companions die quickly. Save between chambers.',
  },
  {
    title: 'SP Crystal and second accessory',
    text: 'SP Crystal (120,000 lifetime SPP) grants Auto-Freecast, Protect, Regen, Trance and Aura, +100 ATK/DEF, +70 all magic, and +50% HP/MP. Pair it with Akatoki Amethyst (+100 all magic, Auto-Quick; Ch. 4 NG+ The Power of Friendship) or Soul of Thamasa (+100 all magic).',
  },
  {
    title: 'Avoid or Cure',
    text: 'Get Avoid from the Class First Moogle in the Fountain Courtyard at 10 hours of playtime. It helps between actions but won’t save you in the middle of a cast or attack. Fast-cast Cure instead heals nonlethal hits on floors 2–5.',
  },
  {
    title: 'Always keep Reraise active',
    text: 'Put Anima Lanterns or Phoenix Pinions on the item shortcut and reapply after each revival. Harvest the first-floor Tonberries to stock at least 30 Anima Lanterns before moving on. Rem’s Undying Wish is a short-lived backup; the Reraise spells require Guardian SP Class.',
  },
  {
    title: 'Save before opening chests',
    text: 'Stairway loot is rolled when the chest opens. Save at the Relic Terminal first, open the chest, and reload to reroll. Stair 4 can give Enchanted Badge; Stair 5 can give Grand Mage’s Badge. The final chest is fixed on the first clear per playthrough, then can roll Super Ribbon or Juggernaut Badge among other rewards.',
  },
];

export const TOWER_OF_AGITO_LOADOUTS = [
  {
    cadet: 'Rem',
    build: 'Lv. 90–99 · Fire BOM-II · Avoid or Cure · SP Crystal + Akatoki Amethyst or Soul of Thamasa',
    tactics: 'Upgrade Fire BOM-II to Power 61+ and Cast Time 82+; Auto-Freecast lets you ignore MP cost. Cancel Rem’s first normal attack into point-blank Firaga BOM-II on Tonberries. A strong cast hits 3–4 times for around 6,000–7,000 damage per hit. Charge normally while moving on floors where cancelling puts you in danger. Use elemental finishing blows for rare Phantoma rather than Meteor or Ultima.',
  },
  {
    cadet: 'Sice',
    build: 'Dark Nebula or Black Hole · Fire BOM-II · Avoid · SP Crystal',
    tactics: 'Build Malice and use area attacks when enemies bunch together, but move away before a fresh wave can surround you. Keep charging Fire BOM-II as a ranged option and for the final boss. Carry Reraise items as with Rem.',
  },
  {
    cadet: 'Seven',
    build: 'Elementalash · Fire BOM-II · Avoid · SP Crystal + Akatoki Amethyst or Soul of Thamasa',
    tactics: 'Use the whipblade’s mid-range reach and wide swings to hit grouped enemies without hugging them. Back off to charge Fire BOM-II when the next wave spawns; use Firaga BOM-II at range on the last floor. Keep Reraise active even if Avoid is equipped.',
  },
  {
    cadet: 'King',
    build: 'Fast handgun attacks · Fire BOM-II · Avoid · SP Crystal',
    tactics: 'Use repeated dodges to keep your distance on floors 2–5 and shoot the Killsight or Breaksight reticles when they open. Use Fire BOM-II for elemental finishes and charged Firaga BOM-II against Cosmic Malboro. Allow more time than with Rem.',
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
      'Cancel Rem’s first attack into Firaga BOM-II at point-blank range to stagger the whole group; this is safer than circling through their ranged attacks. Harvest for Violet Phantoma and stock at least 30 Anima Lanterns before moving on.',
    stairwellChest: 'Ignis Divinum, Glacies Divinum, Fulgur Divinum, or Aegis Divinum',
  },
  {
    chamber: 2,
    name: 'Second Chamber',
    mandatoryEnemies: '100 Coeurls',
    enemyLevel: 128,
    spawnNotes: '2 active initially, 3 from 30 kills, 4 from 60 kills.',
    safeStrategy:
      'Stay clear of the shockwave after they teleport. Circle and charge into the group. Don’t harvest a lone dead Coeurl until the others in its wave are down; harvest together to keep the next wave grouped.',
    stairwellChest: 'Regal Crown or Adamant Armlet',
  },
  {
    chamber: 3,
    name: 'Third Chamber',
    mandatoryEnemies: '100 Glasya Labolas',
    enemyLevel: 128,
    spawnNotes: '1 active until 30 kills; 2 until 70 kills; 3 from 70 to 100.',
    safeStrategy:
      'Do not magic-cancel into their lunges. Run in circles, track their positions on the minimap, and release charged Firaga BOM-II into grouped enemies. Harvest Violet and Celadon Phantoma.',
    stairwellChest: 'Growth Egg or Assault Targe',
    keyPickup: 'Tagisu’s Crystal beside the Relic Terminal on Staircase 3 (Area 8)',
  },
  {
    chamber: 4,
    name: 'Fourth Chamber',
    mandatoryEnemies: '100 Mushussu',
    enemyLevel: 128,
    spawnNotes: '1 active until 30 kills; 2 until 70 kills; 3 to 100.',
    safeStrategy:
      'They spawn asleep. Against 1 or 3 Mushussu, release one Firaga BOM-II and immediately run straight back to escape the wake-up poison bubbles, which can one-shot even through damage reduction. Against 2, the longer wake delay allows a second, magic-cancelled cast before retreating. Dodge the next volley, then finish the wave (about three strong casts total).',
    stairwellChest: 'Gold Hairpin or Enchanted Badge',
  },
  {
    chamber: 5,
    name: 'Fifth Chamber',
    mandatoryEnemies: '100 Behemoth Kings',
    enemyLevel: 128,
    spawnNotes: '1 active until 50 kills; 2 active from 50 to 100.',
    safeStrategy:
      'Charge while circling and watch the minimap instead of trying to magic-cancel. Dodge their two-hit charge sideways and wait out the invulnerable tail spin. Finish with an elemental spell rather than Meteor or Ultima so Behemoth Kings can drop Indigo Phantoma.',
    stairwellChest: "Blessed Armlet or Grand Mage's Badge",
  },
  {
    chamber: 6,
    name: 'Sixth Chamber (Chamber of Ruin)',
    mandatoryEnemies: '1 Cosmic Malboro',
    enemyLevel: 128,
    spawnNotes: 'One boss after the Chamber of Decision.',
    safeStrategy:
      'Back away as soon as you warp in. Stay out of tentacle and Bad Breath range and release fully charged Firaga BOM-II (×2 Fire weakness). Fire and Fira BOM-II may not reach. Dodge the poison bubbles between casts.',
    stairwellChest:
      'First clear per playthrough: Agito Insignia (half damage taken, 4× EXP, Status Ward, Weatherproof and Auto-Protect/Regen/Aura/Trance/Quick/Freecast). Repeat clears roll Grand Bangle, Mog’s Lucky Charm, Soul of Thamasa, Juggernaut Badge, Ribbon, Adamant Armlet, Regal Crown, or Super Ribbon.',
    keyPickup: 'Before the boss warp, open the left chest in the Chamber of Decision for Darksoul Swarm (once per playthrough). Turn it in for Slayer’s Spoils VII (Ch. 7 FT2) for Soul of Thamasa.',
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
    'Replay The Capture of Togoreth Stronghold via Title Screen → Missions to sweep multiple glowing tag spawns quickly.',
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
