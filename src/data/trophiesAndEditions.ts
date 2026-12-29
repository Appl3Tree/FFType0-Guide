import type {
  AchievementEntry,
  ActiveView,
  GuidePlatform,
} from '../types/guide';

const ALL_HD_PLATFORMS: GuidePlatform[] = ['ps4', 'xbox', 'steam'];

export const TYPE0_ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'ach-01',
    number: 1,
    name: 'Agito Achieved',
    description: 'Obtained all trophies.',
    psGrade: 'Platinum',
    xboxGamerscore: 0,
    platforms: ['ps4'],
    tag: 'Cumulative',
    guideTip:
      'PlayStation 4 exclusive auto-award earned upon unlocking all 49 core trophies below. Achievable in a single well-routed playthrough by clearing all 12 Chapter 7 cutoff objectives before starting Capturing the Imperial Capital.',
    targetView: 'trophies',
    targetChapter: 8,
    targetAnchorId: 'ach-01',
  },
  {
    id: 'ach-02',
    number: 2,
    name: 'Enter Class Zero',
    description: 'Completed Chapter 1 "War - Three Hours That Changed the World."',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Story',
    guideTip: 'Unlocks automatically after clearing The Akademeia Liberation in Chapter 1.',
    targetView: 'walkthrough',
    targetChapter: 1,
    targetAnchorId: 'step-01',
  },
  {
    id: 'ach-03',
    number: 3,
    name: 'Shots Fired',
    description: 'Completed Chapter 2 "Raise the Vermilion Banner."',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Story',
    guideTip:
      'Unlocks automatically upon completing Chapter 2 (The Capture of Togoreth Stronghold).',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-07',
  },
  {
    id: 'ach-04',
    number: 4,
    name: 'Expanding the Theater',
    description: 'Completed Chapter 3 "Weapons of Mass Destruction."',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Story',
    guideTip: 'Unlocks automatically upon completing Chapter 3 (Operation MA Demolition).',
    targetView: 'walkthrough',
    targetChapter: 3,
    targetAnchorId: 'step-12',
  },
  {
    id: 'ach-05',
    number: 5,
    name: 'A Frantic Flight',
    description: 'Completed Chapter 4 "The Last Queen\'s Return to Oblivion."',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Story',
    guideTip:
      'Unlocks automatically after escaping Ingram and concluding the Deserted House interlude in Chapter 4.',
    targetView: 'walkthrough',
    targetChapter: 4,
    targetAnchorId: 'step-17',
  },
  {
    id: 'ach-06',
    number: 6,
    name: 'War of the Wyverns',
    description: 'Completed Chapter 5 "The First Battle of Judecca."',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Story',
    guideTip: 'Unlocks automatically upon completing Chapter 5 (The Battle of Judecca).',
    targetView: 'walkthrough',
    targetChapter: 5,
    targetAnchorId: 'step-21',
  },
  {
    id: 'ach-07',
    number: 7,
    name: 'The Forbidden Savior',
    description: 'Completed Chapter 6 "Terra Mortis - Khalia\'s Decision."',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Story',
    guideTip: 'Unlocks automatically upon completing Chapter 6 (The Clash on Big Bridge).',
    targetView: 'walkthrough',
    targetChapter: 6,
    targetAnchorId: 'step-23',
  },
  {
    id: 'ach-08',
    number: 8,
    name: 'Conclusion to Combat',
    description: 'Completed Chapter 7 "Fate of the Crystal - The Endless Battle."',
    psGrade: 'Silver',
    xboxGamerscore: 30,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Story',
    guideTip:
      'Unlocks automatically upon completing Capturing the Imperial Capital. Finish all 12 Chapter 7 cutoff achievements BEFORE starting this mission.',
    targetView: 'walkthrough',
    targetChapter: 7,
    targetAnchorId: 'step-28',
  },
  {
    id: 'ach-09',
    number: 9,
    name: 'What Lies Beyond',
    description: 'Completed Chapter 8 "Verdict: Finis."',
    psGrade: 'Gold',
    xboxGamerscore: 80,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Story',
    guideTip:
      'Complete the normal finale route by choosing "Remain Mortal" in Chapter 8 (choosing "Become l\'Cie" leads to an unwinnable alternate branch).',
    targetView: 'walkthrough',
    targetChapter: 8,
    targetAnchorId: 'step-32',
  },
  {
    id: 'ach-10',
    number: 10,
    name: 'An Army of One',
    description: 'Earned the "An Army of One" bonus.',
    psGrade: 'Gold',
    xboxGamerscore: 80,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Replay an early non-RTS mission such as The Cadets\' First Deployment with exactly ONE deployed cadet, zero reserves, and Support Personnel disabled.',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-03',
  },
  {
    id: 'ach-11',
    number: 11,
    name: 'A Lonely Battle',
    description: 'Earned the "A Lonely Battle" bonus.',
    psGrade: 'Silver',
    xboxGamerscore: 30,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Replay an early non-RTS mission deploying exactly TWO cadets with no reserves and Support Personnel disabled.',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-03',
  },
  {
    id: 'ach-12',
    number: 12,
    name: 'A Select Few',
    description: 'Earned the "A Select Few" bonus.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Replay an early non-RTS mission deploying exactly THREE cadets with no reserves and Support Personnel disabled.',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-03',
  },
  {
    id: 'ach-13',
    number: 13,
    name: 'Perfect Marks',
    description: 'Earned an S-Rank on a mission.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Fastest route: replay Operation Reconquista via Title Screen -> Missions, clear in under 20 minutes, complete 9 objectives, and suffer zero casualties.',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-05',
  },
  {
    id: 'ach-14',
    number: 14,
    name: 'Miraculous Mission',
    description: 'Completed a mission without allowing any casualties.',
    psGrade: 'Silver',
    xboxGamerscore: 30,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Clear an early mission with zero cadet or Support Personnel deaths (do not summon an Eidolon, as summoning counts as a casualty).',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-03',
  },
  {
    id: 'ach-15',
    number: 15,
    name: 'Mystery of Magic',
    description: 'Harvested 100 phantoma.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Cumulative',
    guideTip:
      'Lock onto defeated enemies and harvest their Phantoma before corpses fade; easily reached in early chapters.',
    targetView: 'arsenal',
    targetChapter: 2,
    targetAnchorId: 'phantoma-guide',
  },
  {
    id: 'ach-16',
    number: 16,
    name: 'Secret of Souls',
    description: 'Harvested 500 phantoma.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Cumulative',
    guideTip:
      'Harvest every fallen enemy across story missions, world-map fights, and replays; also satisfies the 500-Phantoma trigger for The Nox Suzaku in NG+.',
    targetView: 'arsenal',
    targetChapter: 5,
    targetAnchorId: 'phantoma-guide',
  },
  {
    id: 'ach-17',
    number: 17,
    name: 'Communing with the Gods',
    description: 'Forged a covenant with an Eidolon.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Story',
    guideTip:
      'Speak with Koharu in Area 8 of The Capture of Togoreth Stronghold for Ifrit, or finish the mission for Shiva.',
    targetView: 'collectibles',
    targetChapter: 2,
    targetAnchorId: 'eid-01',
  },
  {
    id: 'ach-18',
    number: 18,
    name: 'The Beastmaster',
    description: 'Forged covenants with 6 Eidolons.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Clean single-run path: Ifrit (Ch. 2), Shiva (Ch. 2), Golem (Ch. 3), Rubicante (Ch. 3 Brionac SO), Vulcan (Ch. 5 Mikazuchi SO), and Odin (Ch. 6 Big Bridge on Officer+), plus early Expert Trial Eidolons like Firebrand or Gigas.',
    targetView: 'collectibles',
    targetChapter: 6,
    targetAnchorId: 'eid-19',
  },
  {
    id: 'ach-19',
    number: 19,
    name: 'Skilled Slayer',
    description: 'Landed Killsight strikes on 20 enemies.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Cumulative',
    guideTip:
      'Lock onto enemies and attack during the red Killsight flash; Flans and Arena combat-simulation soldiers offer easy practice.',
    targetView: 'bestiary',
    targetChapter: 2,
    targetAnchorId: 'best-01',
  },
  {
    id: 'ach-20',
    number: 20,
    name: 'The Executioner',
    description: 'Landed Killsight strikes on 100 enemies.',
    psGrade: 'Silver',
    xboxGamerscore: 30,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Cumulative',
    guideTip:
      'Fast ranged cadets like King and Ace or quick counters with Jack rack up 100 Killsights quickly across missions and Arena drills.',
    targetView: 'bestiary',
    targetChapter: 3,
    targetAnchorId: 'best-01',
  },
  {
    id: 'ach-21',
    number: 21,
    name: 'A Simple Skirmish',
    description: 'Defeated 100 enemies.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Cumulative',
    guideTip: 'Unlocks naturally during the opening chapters.',
    targetView: 'bestiary',
    targetChapter: 2,
    targetAnchorId: 'best-01',
  },
  {
    id: 'ach-22',
    number: 22,
    name: 'A Full-Scale War',
    description: 'Defeated 300 enemies.',
    psGrade: 'Silver',
    xboxGamerscore: 30,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Cumulative',
    guideTip: 'Unlocks naturally through story missions, Expert Trials, and replays.',
    targetView: 'bestiary',
    targetChapter: 4,
    targetAnchorId: 'best-01',
  },
  {
    id: 'ach-23',
    number: 23,
    name: 'The White Tiger Roars',
    description: 'Took down 20 imperial soldiers.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Cumulative',
    guideTip: 'Unlocks naturally during Chapter 1 and early Chapter 2 Imperial battles.',
    targetView: 'bestiary',
    targetChapter: 2,
    targetAnchorId: 'best-01',
  },
  {
    id: 'ach-24',
    number: 24,
    name: 'Taming the White Tiger',
    description: 'Took down 100 imperial soldiers.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Cumulative',
    guideTip: 'Unlocks naturally across story sorties and mission replays.',
    targetView: 'bestiary',
    targetChapter: 3,
    targetAnchorId: 'best-01',
  },
  {
    id: 'ach-25',
    number: 25,
    name: 'Make Mother Proud',
    description: 'Completed an SO.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Enable Special Orders at Akademeia\'s Sorcery wing (or mission preferences), accept an incoming SO during a sortie, and fulfill its requirement.',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-03',
  },
  {
    id: 'ach-26',
    number: 26,
    name: 'Roaming Terror',
    description: 'Won an encounter in the overworld.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Cumulative',
    guideTip:
      'Step outside Akademeia starting in Chapter 2 Free Time 3 and win any random encounter on the Orience world map.',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-06',
  },
  {
    id: 'ach-27',
    number: 27,
    name: 'The Hunted Becomes the Hunter',
    description: 'Won 50 encounters in the overworld.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Ch. 7 Cutoff',
    guideTip:
      'Must be finished before starting Capturing the Imperial Capital in Chapter 7. Chain battles on the Rubrum plains count individually toward all 50 wins.',
    targetView: 'walkthrough',
    targetChapter: 7,
    targetAnchorId: 'step-27',
  },
  {
    id: 'ach-28',
    number: 28,
    name: 'Total Domination',
    description: 'Won a 5-battle chain encounter in the overworld.',
    psGrade: 'Silver',
    xboxGamerscore: 30,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Ch. 7 Cutoff',
    guideTip:
      'After winning an overworld battle, pick "Fight" instead of "Retreat" four consecutive times until you clear a 5-battle chain. Best done in low-level Rubrum plains before the Ch. 7 cutoff.',
    targetView: 'walkthrough',
    targetChapter: 7,
    targetAnchorId: 'step-27',
  },
  {
    id: 'ach-29',
    number: 29,
    name: 'Emergency Evasion',
    description: 'Dodged 500 enemy attacks.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Cumulative',
    guideTip:
      'Builds naturally as you dodge attacks throughout the campaign; Ace and Eight make farming evades effortless if needed.',
    targetView: 'walkthrough',
    targetChapter: 5,
    targetAnchorId: 'step-19',
  },
  {
    id: 'ach-30',
    number: 30,
    name: 'New Recruit',
    description: 'Cleared 3 missions.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Story sorties, Expert Trials, and Title Screen mission replays all count toward this total.',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-05',
  },
  {
    id: 'ach-31',
    number: 31,
    name: 'Mission Master',
    description: 'Cleared 15 missions.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Combines story missions, Expert Trials, and Title Screen replays—easily passed in one playthrough when tackling Expert Trials.',
    targetView: 'freetime',
    targetChapter: 7,
    targetAnchorId: 'trial-01',
  },
  {
    id: 'ach-32',
    number: 32,
    name: 'Above the Law',
    description: 'Avoided the penalty for failing an SO.',
    psGrade: 'Silver',
    xboxGamerscore: 30,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Accept an SO, let it expire or fail, and dodge all three red death glyphs that appear beneath your active cadet\'s feet (Ace\'s teleport dodge makes timing simple).',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-03',
  },
  {
    id: 'ach-33',
    number: 33,
    name: 'Collector of Memories',
    description: 'Collected 5 Knowing Tags.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Pick up glowing Knowing Tags beside fallen soldiers in missions and dungeons; turn tags in to the Class Eight Moogle at Akademeia\'s Entrance.',
    targetView: 'collectibles',
    targetChapter: 2,
    targetAnchorId: 'knowing-tags',
  },
  {
    id: 'ach-34',
    number: 34,
    name: 'Mortal Validation',
    description: 'Collected 25 Knowing Tags.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Replay The Capture of Togoreth Stronghold for fast respawning tags; the prologue tag in Mission 0 is only available during that story chapter. Grab a few extra if the counter lags.',
    targetView: 'collectibles',
    targetChapter: 7,
    targetAnchorId: 'knowing-tags',
  },
  {
    id: 'ach-35',
    number: 35,
    name: 'The Ark of Agito',
    description: 'Acquired the airship "Setzer."',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Ch. 7 Cutoff',
    guideTip:
      'Narrow Chapter 7 window: after The Kingdom\'s Final Hours, clear Expert Trial Operation Homecoming -> enter Bazz (accept Sakuya\'s Task) -> Silent Key -> activate 4 Dynamo switches -> claim Setzer before Capturing the Imperial Capital.',
    targetView: 'collectibles',
    targetChapter: 7,
    targetAnchorId: 'end-01',
  },
  {
    id: 'ach-36',
    number: 36,
    name: 'Master Marksman',
    description: 'Shot down 50 enemies with the Setzer.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Ch. 7 Cutoff',
    guideTip:
      'Immediately after claiming Setzer in Chapter 7, patrol the overworld skies and shoot down 50 airborne targets before starting Capturing the Imperial Capital.',
    targetView: 'collectibles',
    targetChapter: 7,
    targetAnchorId: 'end-01',
  },
  {
    id: 'ach-37',
    number: 37,
    name: 'Rookie Wrangler',
    description: 'Captured a chocobo.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Ch. 7 Cutoff',
    guideTip:
      'Run into any wandering chocobo on the world map starting in Chapter 2 Free Time 3.',
    targetView: 'collectibles',
    targetChapter: 2,
    targetAnchorId: 'end-06',
  },
  {
    id: 'ach-38',
    number: 38,
    name: 'The Chocobo Whisperer',
    description: 'Captured 30 chocobos.',
    psGrade: 'Silver',
    xboxGamerscore: 30,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Ch. 7 Cutoff',
    guideTip:
      'Capture 30 wandering chocobos on the Orience world map before starting Capturing the Imperial Capital in Chapter 7.',
    targetView: 'collectibles',
    targetChapter: 7,
    targetAnchorId: 'end-06',
  },
  {
    id: 'ach-39',
    number: 39,
    name: 'Eggs-citing Development',
    description: 'Hatched 5 chocobos at the chocobo ranch.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Ch. 7 Cutoff',
    guideTip:
      'Start breeding in Chapter 2 Free Time 3; each cycle requires 6 Free Time hours to elapse (4h to hatch + 2h to mature)—skipping to Mission Day does not advance the timer.',
    targetView: 'collectibles',
    targetChapter: 2,
    targetAnchorId: 'end-06',
  },
  {
    id: 'ach-40',
    number: 40,
    name: 'One Big Happy Flock',
    description: 'Hatched 100 chocobos at the chocobo ranch.',
    psGrade: 'Silver',
    xboxGamerscore: 30,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Ch. 7 Cutoff',
    guideTip:
      'Counts total hatchlings (not breeding attempts). Begin breeding in Chapter 2 Free Time 3 and use Curiel or Gyzahl Greens alongside regular 6-hour Free Time cycles so you finish well before Chapter 7\'s cutoff.',
    targetView: 'collectibles',
    targetChapter: 7,
    targetAnchorId: 'end-06',
  },
  {
    id: 'ach-41',
    number: 41,
    name: "Hard Work's Reward",
    description: 'Completed a secret training session.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Ch. 7 Cutoff',
    guideTip:
      'Visit the Arena (from Ch. 2 FT3), speak with the right-side NPC to save and begin Secret Training, then reload that save after real-world time has elapsed before the Chapter 7 cutoff.',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-06',
  },
  {
    id: 'ach-42',
    number: 42,
    name: 'Practice Makes Perfect',
    description: 'Defeated a total of 20 enemies in combat simulation sessions.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Speak with the left-side NPC in the Arena (0 Free Time cost) and defeat 20 enemies in combat simulation drills.',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-06',
  },
  {
    id: 'ach-43',
    number: 43,
    name: 'Practice Pays Off',
    description: 'Defeated a total of 100 enemies in combat simulation sessions.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Continue Arena combat simulations (which also count toward Killsight, spell-kill, and enemy-kill Tasks at 0 Free Time cost) until 100 defeats.',
    targetView: 'walkthrough',
    targetChapter: 3,
    targetAnchorId: 'step-06',
  },
  {
    id: 'ach-44',
    number: 44,
    name: 'The Great Liberator',
    description: 'Liberated and visited all cities in the Dominion of Rubrum.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Ch. 7 Cutoff',
    guideTip:
      'You must physically enter all nine Rubrum cities before Chapter 7\'s second mission: McTighe, Aqvi, Corsi, Keziah, Mi-Go, Iscah, Rokol, Meroë, and Toguagh.',
    targetView: 'walkthrough',
    targetChapter: 7,
    targetAnchorId: 'step-27',
  },
  {
    id: 'ach-45',
    number: 45,
    name: "Teacher's Pet",
    description: "Sat in on one of Moglin's lectures.",
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Ch. 7 Cutoff',
    guideTip:
      'Speak with Moglin in Classroom Zero starting in Chapter 2 Free Time 2 and attend any 2-hour lecture before the Chapter 7 cutoff.',
    targetView: 'freetime',
    targetChapter: 2,
    targetAnchorId: 'lec-pt1-01',
  },
  {
    id: 'ach-46',
    number: 46,
    name: 'Moogle Mingler',
    description: 'Talked with the moogles from all thirteen classes.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Ch. 7 Cutoff',
    guideTip:
      'Speak to every class Moogle (Classes 0 through 12) across Classroom Zero, Fountain, Central Command, Terrace, Airship Landing, Entrance, Main Gate, Lounge, Crystarium, Armory, and Ready Room before Chapter 7\'s cutoff.',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-06',
  },
  {
    id: 'ach-47',
    number: 47,
    name: 'Top Form in the Field',
    description: 'Completed a mission using only Primed cadets.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'Restart a short mission from Title Screen -> Missions until at least one gold-highlighted Primed cadet appears, then deploy ONLY Primed cadets with zero non-Primed reserves.',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-03',
  },
  {
    id: 'ach-48',
    number: 48,
    name: 'Collateral Damage',
    description: 'Defeated an enemy with the explosion from a fuel tank.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Replay',
    guideTip:
      'In The Cadets\' First Deployment (Ch. 2), lock onto and shoot the fuel tank positioned right beside the Imperial soldiers in the final area.',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-03',
  },
  {
    id: 'ach-49',
    number: 49,
    name: 'Forced Charity',
    description: 'Searched 3 surrendered imperial soldiers.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Cumulative',
    guideTip:
      'Defeat the orange-marked Imperial commander first so surviving troopers kneel and surrender, then walk up and search them.',
    targetView: 'walkthrough',
    targetChapter: 2,
    targetAnchorId: 'step-03',
  },
  {
    id: 'ach-50',
    number: 50,
    name: 'Imperial Investigation',
    description: 'Searched 15 surrendered imperial soldiers.',
    psGrade: 'Bronze',
    xboxGamerscore: 15,
    platforms: ALL_HD_PLATFORMS,
    tag: 'Cumulative',
    guideTip:
      'Target orange-marked commanders first in Imperial mission rooms across story sorties or replays until you have searched 15 surrendered troopers.',
    targetView: 'walkthrough',
    targetChapter: 3,
    targetAnchorId: 'step-10',
  },
];

export interface PlatformSummaryEntry {
  platform: GuidePlatform;
  label: string;
  totalObjectives: number;
  coreObjectives: number;
  breakdown: string;
  completionCurrency: string;
  exclusivityNote: string;
  platformNotes: string[];
}

export const PLATFORM_SUMMARY: PlatformSummaryEntry[] = [
  {
    platform: 'ps4',
    label: 'PlayStation 4',
    totalObjectives: 50,
    coreObjectives: 49,
    breakdown: '1 Platinum, 2 Gold, 9 Silver, 38 Bronze',
    completionCurrency: '1,320 PSN Trophy Points + Platinum',
    exclusivityNote:
      'Only platform with the "Agito Achieved" Platinum auto-award once all 49 core trophies are earned.',
    platformNotes: [
      'Patch 1.01 reduced launch motion blur across console play.',
      'All 50 trophies are achievable in a single playthrough with a strict Chapter 7 cutoff sweep before Capturing the Imperial Capital.',
    ],
  },
  {
    platform: 'xbox',
    label: 'Xbox One',
    totalObjectives: 49,
    coreObjectives: 49,
    breakdown: '2 x 80G, 9 x 30G, 38 x 15G',
    completionCurrency: '1,000G Gamerscore',
    exclusivityNote:
      'Shares the exact same 49 core objectives as PlayStation 4 and Steam; omits only the PS4 Platinum auto-award.',
    platformNotes: [
      'Exact Gamerscore math: 160G (Gold-tier) + 270G (Silver-tier) + 570G (Bronze-tier) = 1,000G.',
      'Patch 1.01 reduced console motion blur.',
    ],
  },
  {
    platform: 'steam',
    label: 'Steam / PC',
    totalObjectives: 49,
    coreObjectives: 49,
    breakdown: '49 Steam Achievements (identical to Xbox One)',
    completionCurrency: '49 / 49 Steam Achievements',
    exclusivityNote:
      'Matches Xbox One\'s 49 objectives verbatim with no Platinum auto-award.',
    platformNotes: [
      'Locked to 30 FPS by default; third-party frame-rate uncap tools can introduce slowdown if frame rate drops below the selected target.',
      'PC-only left-stick click cycles Normal, Fast, and Fastest movement speeds—also speeding up dodge animations for tighter S-Rank runs.',
      'Opening the menu pauses combat on PC, while Pause still freezes the timer and music; PC also includes scalable motion-blur settings.',
      'Keyboard remapping is limited to F1–F8 plus swapping WASD and arrow keys; native full controller support uses XInput with Xbox button prompts.',
      'Documented PC edge cases include occasional splash-screen crashes and FMV black-screen or audio-crackle issues; keeping periodic save backups is a smart precaution.',
    ],
  },
];

export interface EditionDifferenceEntry {
  id: string;
  area: string;
  pspOriginal: string;
  hdRemaster: string;
  guideImpact: string;
}

export const PSP_VS_HD_DIFFERENCES: EditionDifferenceEntry[] = [
  {
    id: 'diff-multiplayer-spp',
    area: 'Multiplayer & Support Personnel (SPP)',
    pspOriginal:
      'Included ad-hoc multiplayer intrusion and Square Enix Members connectivity. Support SPP was not banked after guests left; God Rank required 1,000,000 SPP and Ultima required 500,000 SPP.',
    hdRemaster:
      'Multiplayer removed and replaced by solo AI Support Personnel. Earned SPP banks whenever a Support member departs naturally or at a safe point (lost only if they die). God SP Rank is 120,000 SPP and Ultima is 150,000 SPP.',
    guideImpact:
      'Never follow old PSP multiplayer SPP charts—use HD solo farming routes on Cadet difficulty and HD\'s 120k / 150k thresholds.',
  },
  {
    id: 'diff-difficulties',
    area: 'Difficulty Modes & Finis Unlock',
    pspOriginal:
      'No Cadet difficulty; Finis unlocked mission-by-mission after Agito completion in original release routing.',
    hdRemaster:
      'Four modes: Cadet (Novice), Officer (Intermediate), Agito (Advanced), and Finis (Expert). Finishing the story once unlocks Finis globally in New Game+.',
    guideImpact:
      'Avoid Cadet when hunting mission-clear rewards (forfeited on Cadet), but use Cadet freely for solo SPP farming.',
  },
  {
    id: 'diff-rts-replay',
    area: 'RTS Sorties & Title-Screen Replay',
    pspOriginal: 'Stricter mission replay flow for story RTS campaigns.',
    hdRemaster:
      'All three story RTS sorties can be skipped during the campaign and replayed anytime from Title Screen -> Missions once unlocked.',
    guideImpact:
      'Skipping an RTS forfeits that cycle\'s immediate rewards and city access, but never locks out rewards permanently on HD.',
  },
  {
    id: 'diff-ch8-scenes',
    area: 'Chapter 8 Recruit Scenes (Rubicus Missables)',
    pspOriginal:
      'Recruiting Quon, Carla, Mutsuki, or Ryid permanently locked their Chapter 8 Annals scenes even on Playthrough 1.',
    hdRemaster:
      'All four Chapter 8 scenes (Tempus Finis Hat Come, The Melancholy of Carla Ayatsugi, A Test of Our Mettle, Kablooey!) remain viewable on Playthrough 1 even if recruited—but vanish on New Game+ once recruited.',
    guideImpact:
      'Mandatory True 100% rule: view all four scenes before leaving Akademeia in Chapter 8 during Playthrough 1.',
  },
  {
    id: 'diff-controls-presentation',
    area: 'Controls, Camera & Audio-Visual Remaster',
    pspOriginal:
      'Single-stick handheld camera using D-pad and shoulder modifiers with PSP presentation.',
    hdRemaster:
      'HD visuals, expanded color palette, remastered soundtrack, dual English/Japanese audio, right-stick camera and target switching, revised subcommand/item inputs, and updated Phantoma harvest button.',
    guideImpact:
      'Console patch 1.01 toned down launch motion blur; PC adds scalable blur controls and faster movement toggle.',
  },
  {
    id: 'diff-emina-viewer',
    area: 'Rubicus Model Viewer (Emina)',
    pspOriginal: "Displayed Emina's swimsuit model inside the Rubicus model viewer.",
    hdRemaster:
      'That model was removed from the HD Rubicus viewer, while all 24 Sheer / Sheera / Sheerga Annals scenes remain intact.',
    guideImpact:
      'Zero impact on trophies, quest completion, or Annals of Orience percentage.',
  },
  {
    id: 'diff-pc-features',
    area: 'PC / Steam Port Specifics',
    pspOriginal: 'Portable 30 FPS release.',
    hdRemaster:
      'PC defaults to 30 FPS, adds a 3-tier left-stick movement speed toggle (accelerating dodges too), pauses gameplay in menus, limits keyboard remapping to F1–F8 plus WASD/arrow swaps, and uses native XInput controller support.',
    guideImpact:
      'PC players can leverage menu pausing and Fastest movement speed for tight S-Rank timers.',
  },
];

export interface PlatinumVsTrue100Item {
  id: string;
  target: string;
  requiredForPlatform: false;
  playthroughMinimum: string;
  notes: string;
  targetView: ActiveView;
  targetAnchorId?: string;
}

export interface PlatinumVsTrue100Guide {
  platformTrackSummary: string;
  true100TrackSummary: string;
  secretEndingClarification: string;
  missionReplayVsStoryNote: string;
  items: PlatinumVsTrue100Item[];
}

export const PLATINUM_VS_TRUE_100: PlatinumVsTrue100Guide = {
  platformTrackSummary:
    'PlayStation 4 Platinum, Xbox One 1,000G, and all 49 Steam achievements can be completed in a SINGLE playthrough without entering New Game+, Finis difficulty, Code Crimson, or optional superbosses—provided you finish all 12 Chapter 7 cutoff objectives before starting Capturing the Imperial Capital.',
  true100TrackSummary:
    'A True 100% Perfect File spans at least THREE playthroughs: Playthrough 1 secures the 4 mandatory Chapter 8 Rubicus scenes and core completion; Playthrough 2 clears all 6 Code Crimson missions, NG+ lectures, Kazusa/Emina archives, Tower of Agito, Nox Suzaku, and Finis/l\'Cie Mode; Playthrough 3 unlocks Eight-Armed (True) Gilgamesh portals for all 14 ultimate weapons.',
  secretEndingClarification:
    'Terminology trap: choosing "Become l\'Cie" in Chapter 8 enters an unwinnable alternate branch ("Chapter of Darkness"), NOT a second-playthrough secret ending. Finishing the normal route ("Remain Mortal") on Playthrough 1 unlocks "Chapter of Truth" in the Rubicus—view it manually inside History/Rubicus. Neither Kazusa nor Emina unlocks a secret ending.',
  missionReplayVsStoryNote:
    'Title Screen -> Missions replays let you farm S-Ranks, Killsights, enemy counts, Phantoma, Special Orders, and Knowing Tags (you cannot save mid-replay, and Chapter 1\'s prologue plus Chapter 8\'s finale cannot be replayed there). Mission Replay NEVER restores an earlier chapter\'s Free Time clock, towns, chocobos, or Akademeia events—only Story Mode / New Game+ does. Aborting a mission keeps earned EXP and applied permanent stat gains, but forfeits items, Phantoma, and SPP from that attempt.',
  items: [
    {
      id: 'true100-ngplus',
      target: 'New Game+ / Second Story Cycle',
      requiredForPlatform: false,
      playthroughMinimum: 'Playthrough 2',
      notes:
        'Unlocks Code Crimson replacements, Finis difficulty, 30 upgraded Moglin lectures, NG+ events (Queen\'s Lucid Lenses), and Chapter 4 NG+ Tasks (Akatoki Amethyst).',
      targetView: 'walkthrough',
      targetAnchorId: 'step-08',
    },
    {
      id: 'true100-code-crimson',
      target: 'All 6 Code Crimson Missions',
      requiredForPlatform: false,
      playthroughMinimum: 'Playthrough 2',
      notes:
        'Replaces the final primary mission of Chapters 2–7 on NG+, unlocking 6 Eidolons, Blizzard/Thunder BOM-II, Genji Armor/Helm, and True Gilgamesh prerequisites.',
      targetView: 'walkthrough',
      targetAnchorId: 'step-08',
    },
    {
      id: 'true100-finis-lcie',
      target: "Finis Difficulty Clears & l'Cie Mode",
      requiredForPlatform: false,
      playthroughMinimum: 'Playthrough 2',
      notes:
        'Clear every mission type on Finis (+50 enemy levels, solo cadet only, permanent Rage) to unlock l\'Cie Mode and all 14 Finis Armory weapons.',
      targetView: 'collectibles',
      targetAnchorId: 'end-08',
    },
    {
      id: 'true100-crystals',
      target: "All 43 l'Cie Crystals",
      requiredForPlatform: false,
      playthroughMinimum: 'Playthrough 1–2',
      notes:
        'No trophy checks l\'Cie Crystal count; full collection opens Atra\'s four breakable After-Dark Market accessories in Rebuilt Iscah.',
      targetView: 'collectibles',
      targetAnchorId: 'crys-01',
    },
    {
      id: 'true100-eidolons',
      target: 'All 22 Permanent Eidolons',
      requiredForPlatform: false,
      playthroughMinimum: 'Playthrough 2',
      notes:
        'The Beastmaster only asks for 6 Eidolons; True 100% claims all 22 across 6 classes including Agito, Special Order, and Code Crimson covenants.',
      targetView: 'collectibles',
      targetAnchorId: 'eid-01',
    },
    {
      id: 'true100-tower',
      target: 'Tower of Agito & Agito Insignia',
      requiredForPlatform: false,
      playthroughMinimum: 'Playthrough 2 (Recommended)',
      notes:
        'Six fixed Lv. 128 Agito chambers ending with Cosmic Malboro for the fixed first-clear Agito Insignia (1 per playthrough).',
      targetView: 'collectibles',
      targetAnchorId: 'end-02',
    },
    {
      id: 'true100-nox-suzaku',
      target: 'The Nox Suzaku Superboss',
      requiredForPlatform: false,
      playthroughMinimum: 'Playthrough 2',
      notes:
        'Spawns over the world map after clearing Ch. 6 Code Crimson and harvesting 500 Phantoma; S-Rank on Finis awards Juggernaut Badge.',
      targetView: 'collectibles',
      targetAnchorId: 'end-03',
    },
    {
      id: 'true100-gilgamesh',
      target: 'True Gilgamesh & All 14 Ultimate Weapons',
      requiredForPlatform: false,
      playthroughMinimum: 'Playthrough 3 Minimum',
      notes:
        'Requires clearing NG+ Ch. 7 Code Crimson "Machina\'s Struggle" (past the point of no return) and all 6 Code Crimson missions, then dueling Eight-Armed Gilgamesh via rotating world portals starting in Playthrough 3 Chapter 4 Free Time 2.',
      targetView: 'arsenal',
      targetAnchorId: 'ult-01',
    },
    {
      id: 'true100-spp',
      target: 'God SP Rank (120k SPP) & Ultima (150k SPP)',
      requiredForPlatform: false,
      playthroughMinimum: 'Playthrough 1–2',
      notes:
        'Unlocks the SP Crystal and Ultima spell via HD solo Support Personnel farming; neither is tied to a platform trophy.',
      targetView: 'collectibles',
      targetAnchorId: 'end-07',
    },
    {
      id: 'true100-rubicus',
      target: 'Complete Rubicus, 4 PT1 Scenes & Kazusa/Emina Archives',
      requiredForPlatform: false,
      playthroughMinimum: 'Playthrough 1 (4 Ch. 8 Scenes) + Playthrough 2',
      notes:
        'View all four Chapter 8 recruit scenes on Playthrough 1 before departing for Pandæmonium, log all 81 Rubicus bestiary entries, finish Kazusa/Emina archives, and read Chapter of Truth.',
      targetView: 'freetime',
      targetAnchorId: 'ch8-01',
    },
  ],
};
