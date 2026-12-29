import type { WalkthroughRouteEntry, WalkthroughStep } from '../types/guide';

const INGRAM_ESCAPE_ROUTE: readonly WalkthroughRouteEntry[] = [
  {
    title: 'Area 1 · Grand Foyer',
    instructions: 'Clear the first wave to reveal the Special Order. Go upstairs, cross to the far side of the foyer, and go downstairs again. The two registers are on the front desk counters.',
    orders: [{ objective: 'Collect both Guest Registers.', time: '2:00', effect: 'Haste 0:45', reward: 'Elixir' }],
  },
  {
    title: 'Areas 2–4 · Hotel Entrance → Hotel Armada → District 0709',
    instructions: 'Recover at the Hotel Entrance Relic Terminal. At Hotel Armada, clear the opening wave and have the active leader finish the enemy Leader. In District 0709, accept the order before harvesting any soldiers; there are only three Phantoma and Piett flees.',
    orders: [
      { objective: 'Hotel Armada: Defeat the enemy Leader with the active cadet.', time: '2:00', reward: 'Vitality Apparatus' },
      { objective: 'District 0709: Harvest 3 Phantoma.', time: '2:00', reward: 'Elixir' },
    ],
  },
  {
    title: 'Area 5 · District 0711',
    instructions: 'Put Trey in the lead for the carrier. Use Concentrate, then a MAX Charge shot; clear the enemy Leader to advance.',
    orders: [{ objective: 'Destroy the Mid-sized Carrier with the active leader.', time: '5:00', effect: 'Freecast 1:00', reward: 'Blizzard ROK-II' }],
  },
  {
    title: 'Area 6 · District 0714',
    instructions: 'Either the opening Colossus or the Leader that appears later can supply Breaksights. Hit the yellow reticle as attacks end; red Killsights do not count.',
    orders: [{ objective: 'Land 3 Breaksights on the Colossus.', time: '4:00', effect: 'Protect 0:45', reward: 'Rune Rapiers (Machina)' }],
  },
  {
    title: 'Areas 7–9 · Districts 0720, 0722 and 0723',
    instructions: 'Recover at the District 0720 Relic Terminal. Move forward in District 0722 to spawn the Leader and defeat him. In District 0723, look for the notebooks on west-wall boxes, on the ground between the containers in the middle, and on boxes to the southeast.',
    orders: [{ objective: 'District 0723: Collect 3 Army Notebooks.', time: '4:00', reward: 'Elixir' }],
  },
  {
    title: 'Areas 10–11 · Districts 0724 and 0725',
    instructions: 'In 0724, pick off the two regular soldiers and stay clear of Akkad until time expires; you do not need to lock on. In 0725, leave the Leader alive long enough to harvest three Phantoma for the order.',
    orders: [
      { objective: 'District 0724: Monitor Akkad by surviving for one minute.', time: '1:00', effect: 'Regen 0:45', reward: 'Platinum Piccolo (Deuce)' },
      { objective: 'District 0725: Harvest 3 Phantoma.', time: '2:00', reward: 'Phoenix Down' },
    ],
  },
  {
    title: 'Area 12 · District 0726 (first visit)',
    warning: true,
    instructions: 'Do not attack the lone Imperial Trooper at the entrance until you accept the order. Killsight him, then follow the north marker; the southwest exit is sealed on this visit.',
    orders: [{ objective: 'Killsight the Imperial Trooper.', time: '2:00', effect: 'Aura 0:30', reward: 'Elixir' }],
  },
  {
    title: 'Area 13 → Area 12 · Pursuit through Districts 0727 and 0726',
    instructions: 'Let the Leader flee from 0727. At the locked north gate, turn back to 0726 to unlock these four orders in sequence. Spell hits on Akkad are for the order, not damage; for Breaksights, use a fast melee strike just before his overhead slam. The Ribbon fight is optional; save it for a replay if it would cost casualties.',
    orders: [
      { objective: 'Defeat the Colossus Leader with the active leader.', time: '5:00', reward: 'Megalixir' },
      { objective: 'Hit Akkad with 3 spells.', time: '5:00', reward: 'Phoenix Pinion' },
      { objective: 'Land 3 Breaksights on Akkad.', time: '5:00', effect: 'Invincible 1:00', reward: 'Buster Hammer (Cinque)' },
      { objective: 'Defeat Akkad.', time: '99:59', reward: 'Ribbon' },
    ],
  },
  {
    title: 'Areas 14–15 · Districts 0728 and 0729',
    instructions: 'Take the newly opened exit from 0726 into 0728. For the maps, check boxes on the upper ledge, in the middle, and on the south-central path. Kill the fleeing Leader here for the Gate Key, backtrack to the north gate in 0727, and recover at the Relic Terminal beyond it.',
    orders: [{ objective: 'District 0728: Collect 3 Railway Maps.', time: '4:00', reward: 'Stormwyrm Armlet' }],
  },
  {
    title: 'Area 16 · District 0730 (train boarding)',
    warning: true,
    instructions: 'You have 3:00 to defeat the Leader and board the train. For the seemingly unreachable Leader, descend the west slope, turn south, then take the narrow passage on your left. Collect three charts on boxes (upper level on the left, northwest corner, north wall; a fourth is behind a central container). From the northwest corner go east, then south, then west into the middle to board.',
    orders: [{ objective: 'Collect 3 of the 4 Formation Charts.', time: '2:00', reward: 'Rune Daggers (Rem)' }],
  },
  {
    title: 'Areas 17–19 · Tiger Liner 703A → Station 3348',
    instructions: 'Save and bring a ranged cadet. In Area 18, interact with bridge platforms to lower them. Immediately after lowering the first one, turn right and go down the small ramp for a repeatable HP Enhancer. Clear the airborne enemies and the last infantry wave, then recover at Station 3348.',
    orders: [{ objective: 'Second half of Area 18: Defeat 3 Imperial Troopers with the active leader.', time: '2:00', reward: 'Icewyrm Armlet' }],
  },
  {
    title: 'Areas 20–21 · Districts 3348 and 3349 (truck keys)',
    instructions: 'In 3348, finish the Killsight order before the third wave, then kill the Leader first. Search the surrendered soldier for the MPV-A1 Trunk Key. Open the right truck and search the soldiers inside for an MPV-B1 Trunk Key and Hi-Potion, then use MPV-B1 Trunk Key on the left truck for Piett’s cameo. In 3349, defeat the airborne Leader for the MPV-A2 Trunk Key and open the truck for a Support Serum.',
    orders: [{ objective: 'District 3348, second wave: Land 2 Killsights on Imperial Troopers.', time: '2:00', reward: 'Firewyrm Armlet' }],
  },
  {
    title: 'Area 22 · District 3350 (Vajra skirmish)',
    instructions: 'Hit Vajra until it withdraws, then retreat into the entry alley for the first order. Hug the left side and wait for it to blow open the left truck. Advance until Vajra perches on the bridge, then shoot with Trey or King from behind the barricades until roughly 1½–2 health bars remain. If skipping the second order, wait for Vajra to open the right-side path.',
    orders: [
      { objective: 'Avoid all damage.', time: '1:00', reward: 'Argentic Ring' },
      { objective: 'Damage Vajra until it retreats.', time: '7:00', reward: 'Fulgur Essentia' },
    ],
  },
  {
    title: 'Areas 23–25 · A-13 Building (2F junction)',
    instructions: 'Take shelter in the upper-right corner during the missile barrage, then recover on 1F. On 2F, the Snow Giant claps three times before a jumping ground slam; hit Breaksight when it lands. The north marker leads to Area 28. For Thunder ROK-II, take the left detour instead.',
    orders: [{ objective: 'Area 25: Land 2 Breaksights on the Snow Giant.', time: '2:00', reward: 'Gold Bracelet' }],
  },
  {
    title: 'Areas 26–27 · Basement → Underground Storeroom',
    warning: true,
    instructions: 'Clear the Bat Eyes in the basement and follow the fleeing Snow Giant into the storeroom. Weaken both Snow Giants to their last health bars before accepting; if you kill either too early, you cannot complete the order. Return to 2F and follow the north marker when done.',
    orders: [{ objective: 'Defeat both Snow Giants with the active leader.', time: '1:30', effect: 'Aura 0:30', reward: 'Thunder ROK-II' }],
  },
  {
    title: 'Areas 28–29 · Supply Route → Elevator Lobby',
    instructions: 'The first Supply Slip is by the white boxes and green barrels near the entrance; the second is among the boxes by the exit. In the lobby, dodge the Behemoth’s claw combo or tail spin and hit the recovery Breaksights. Weaken it to its last bar before accepting the second order; save any Beast Flesh it drops for the Ch. 5 Task. Breaksight Piett once he closes in.',
    orders: [
      { objective: 'Area 28: Collect both Supply Slips.', time: '4:00', reward: 'Rune Saber (Queen)' },
      { objective: 'Area 29: Land 2 Breaksights on the Behemoth.', time: '2:00', reward: 'Ignis Tertius, Vol. I' },
      { objective: 'Area 29, after the previous order: Defeat the Behemoth.', time: '0:30', reward: 'Feathered Cap' },
    ],
  },
  {
    title: 'Areas 30–33 · Rooftop → Emergency Stairs → Districts 3352 and 3360',
    instructions: 'Recover on the roof. Harvest on the stairs before meeting Vajra; snipe it from range to make it retreat. In 3352, shoot the fuel tank from range when a Colossus passes. Defeat the Leader for the MPV-B2 Trunk Key, then search the trucks. At 3360, equip Fire RF and bring a weak multi-hit attacker for the boss orders.',
    orders: [
      { objective: 'Area 31: Harvest 3 Phantoma.', time: '2:00', reward: 'Aegis Secunda, Vol. II' },
      { objective: 'Area 31, farther down the stairs: Drive Vajra away.', time: '7:00', reward: 'Elixir' },
      { objective: 'Area 32: Use an exploding fuel tank to damage an enemy.', time: '1:00', reward: 'U1-Shock Damper' },
      { objective: 'Area 32, after the previous order: Collect both Drill Manuals from the trucks.', time: '3:00', reward: 'Elixir' },
    ],
  },
  {
    title: 'Area 34 · District 3361 (Vajra boss)',
    instructions: 'Wait for the ground-level, all-direction barrage. Ignore normal bullets: lock onto the large, slow missiles and hit their red Killsights with Fire RF. Use Deuce’s flute or weak Fire RF for the follow-up order so Vajra survives all 30 hits. For the win, dodge its plasma sweep or charge, take the recovery Breaksights, then hit the red Killsight finisher.',
    orders: [
      { objective: 'Repel 2 large missiles.', time: '8:00', effect: 'Haste 1:00', reward: 'Silver Gloves' },
      { objective: 'Land 30 hits after the missile order.', time: '3:00', effect: 'Quick 1:00', reward: 'Silver Bangle' },
    ],
  },
];

const FINAL_DUNGEON_ROUTE: readonly WalkthroughRouteEntry[] = [
  {
    title: 'Before the descent · Party and equipment',
    instructions: 'Enemy level scales with the average of all 14 cadets minus 10. Rem and Machina are unavailable. Pack Potions and Cure; there is no passive HP recovery, Eidolons, or Vermilion Bird. Cid’s Crucibles are mandatory timed challenges: a failure KOs your active leader and resets the room rather than awarding a reward.',
  },
  {
    title: 'First split · Shrine of Coronation',
    instructions: 'Assign a strong melee lead like Jack to Group A (west) and a ranged lead like Trey to Group B (east). The game alternates control, starting with Group A. Give both groups healing and a way to handle their own combat encounters.',
  },
  {
    title: 'Group A west · Hall of Transgression → Cloister of Revelation',
    instructions: 'Hall (10:00): defeat one Rursan Reaver and immediately harvest its Phantoma so it stays down. Dodge sword waves; they inflict Killsight status. Pick up Cinnabar Phantoma in the upper-left of the west Cloister of Adumbration. Revelation (10:00): sheathe your weapon and roll down the obstacle corridor and back, crossing it twice. Continue through the Chamber of Fate to the rendezvous.',
  },
  {
    title: 'Group B east · Hall of Transgression → Cloister of Revelation',
    instructions: 'Hall (2:13): survive until the timer expires. Kite the reappearing Reavers or clear and harvest them repeatedly with Ultima to bank Phantoma for rank. Pick up Cinnabar Phantoma in the upper-right of the east Cloister of Adumbration. Revelation (10:00): shoot the wall Cubes and hit the hanging candles on both sides to remove the Reaver’s invincibility before defeating it. Continue through the Chamber of Fate.',
  },
  {
    title: 'Cloister of Inspiration → Chamber of All',
    warning: true,
    instructions: 'Punish the Iron Giant’s overhead slam with a Killsight to reunite the groups. At the Chamber of All choose “Remain Mortal,” then save. “Become l’Cie” leads to the unwinnable Chapter of Darkness and cannot be saved.',
  },
  {
    title: 'Cloister of Premonition · Red-ruby portal maze (10:00)',
    instructions: 'For a direct route, follow the portals with a red jewel above them and harvest at least 7 Phantoma before crossing the exit. For both chests, start N → E → N for Mega-Ether, return W → E, then go E → W → W → E → S → N → W for Megalixir. Continue N → E → S → N → S, then defeat and harvest the final Reavers. Use the minimap compass and harvest each Reaver and Tonberry along the way.',
  },
  {
    title: 'Second split · Cloister of Adumbration',
    instructions: 'KO’d cadets revive. Send a spellcaster with Thunder SHG and a ranged attacker in Group A (left/east); send ranged and melee in Group B (right/west). The attack restrictions in the next rooms apply to the active leader, not to AI companions.',
  },
  {
    title: 'Group A east · Cloister of Manifestation (10:00)',
    instructions: 'Use no physical attacks. Open the southeast chest for Violet Phantoma, then use spells on the Dark Eyes and Wingverns before finishing the Reavers. Don’t swap to Deuce while any of her physical notes are still active. Pick up the Cinnabar Phantoma in the lower-left of the following Cloister of Revelation.',
  },
  {
    title: 'Group B west · Cloister of Exhibition (6:00)',
    instructions: 'Kill every enemy without getting trapped on the damaging red floor tiles. Use ranged attacks on Reavers and fast melee Breaksights on the flans. Pick up Cinnabar Phantoma in the lower-right of the following Cloister of Revelation.',
  },
  {
    title: 'Group A east · Amphitheater rings (10:00)',
    instructions: 'Use no magic. Use melee against Reavers and ranged attacks against distant Bombs. For Ivory Phantoma, wait on the inner ring for a path through the middle ring to the west outer ledge. To exit, ride the middle ring until it lines up with the far outer path; you don’t need all three rings lined up at once.',
  },
  {
    title: 'Group B west · Amphitheater pillars (10:00)',
    instructions: 'Clear the Reavers and Cubes first. Break any three of the four pillars and watch the counterclockwise-moving wall flames. Break the last pillar precisely when the flames align with the yellow exit sigil at the south wall, not when a rotating doorway passes it. If you miss, clear the next wave and retry when the pillars reappear.',
  },
  {
    title: 'Cloister of Inspiration → Portal of Destruction',
    instructions: 'Reunite and defeat the Behemoth. Save in the Chamber of Life, then defeat and harvest the stronger Reaver in the Cloister of Instruction. At the Portal of Destruction, clear all four chapels in any order.',
  },
  {
    title: 'Southwest chapel · Rubrum (15:00)',
    instructions: 'Defeat and harvest the Reavers. In the next room, clear the four humanoids and the Golem.',
  },
  {
    title: 'Southeast chapel · Concordia (10:00)',
    instructions: 'Clear the enemies without losing anyone while permanently Poisoned. Use Potions to offset the drain. Check the alcove to the right after the small bridge for Pearl Phantoma, then defeat the six Dracobaltians.',
  },
  {
    title: 'Northwest chapel · Milites (10:00)',
    instructions: 'Defeat the Reavers, then the two Overclocked Helldivers. Circle beneath their aerial machine-gun attack; fire Thunder SHG at the Breaksight as it ends.',
  },
  {
    title: 'Northeast chapel · Lorica',
    instructions: 'Dodge the background missiles during the Gilgamesh duel. Roll past his spinning slash and slam, strike the yellow Breaksight on recovery, then pause and hit the follow-up Breaksights while he kneels.',
  },
  {
    title: 'Chamber of Life → Spiral of Rebirth (10:00)',
    warning: true,
    instructions: 'After the four chapels, return to the Chamber of Life Relic Terminal and assign exactly ONE cadet. Climb the staircase away from the rising blood; you can run past the Cubes. The Crucible always fails at the top and KOs everyone deployed. Going in solo keeps the run at the 24-casualty minimum (1 here + 12 + 11 in the finale).',
  },
  {
    title: 'Area 34 · Sanctuary of Descension',
    instructions: 'Move slowly or roll forward to the crystals on the left. Inspect them three times: the first two interactions play scenes, the third reveals the two ground pickups (#42 l’Cie Rem’s Crystal and #43 l’Cie Machina’s Crystal). Collect both. At the final Relic Terminal put Thunder SHG on Deuce and slow melee cadets. For NG+ Mission 0, free SP Crystal from non-starting cadets or put it in Ace’s slot 1; the prologue forces Life Armlet into slot 2.',
  },
];

export const CAMPAIGN_WALKTHROUGH: WalkthroughStep[] = [
  // =========================================================================
  // CHAPTER 1 — War: Three Hours That Changed the World
  // =========================================================================
  {
    id: 'step-01',
    chapter: 1,
    order: 1,
    kind: 'mission',
    title: 'Mission 0 — The Akademeia Liberation',
    recommendedLevel: 'Lv. 8',
    scopes: ['story'],
    summary:
      'Militesi forces storm Vermilion Peristylium behind a crystal-jamming curtain. Deploy with Ace, Nine, and Queen to reclaim Akademeia, master Killsight/Breaksight timing, harvest Phantoma from every fallen enemy, and bring down the experimental Magitek Armor Dáinsleif.',
    objectives: [
      'Fight through the Entrance and Airship Landing while practicing lock-on Killsight (red reticle) and Breaksight (yellow reticle) strikes.',
      'Harvest Phantoma from fallen Militesi soldiers and Nymurods to restore MP and build toward Mystery of Magic.',
      'Collect the glowing Knowing Tag beside the fallen cadet just past the first gate.',
      'Defeat Dáinsleif in the final courtyard to clear Chapter 1 and unlock Fire SHG on Officer.',
    ],
    sRank: {
      clearTime: '07:00', target: 40, casualties: 0,
      firstClear: [{ officer: 'Fire SHG + Megalixir', agito: 'Power Sash', finis: 'Crystal Gloves' }],
      note: 'Not replayable from the Title Screen. Harvest nearly everything (about 45 Phantoma available): aim for 16 at the first Relic Terminal, 25 after Airship Landing, and 40 before placing the magicite. Try for the final terminal by 5:30. In NG+, equip SP Crystal in Ace’s first slot at the end of the previous run; the prologue overwrites the second slot with Life Armlet.',
    },
    route: [
      { title: 'Dáinsleif · Odin phase', instructions: 'Dodge the charges and use Zantetsuken. Releasing the charge early gives roughly a 20% chance of an instant finish if you need to save time; hold it longer for better odds.' },
      { title: 'Dáinsleif · Class Zero phase', instructions: 'The armor has 4,500 HP, takes ×1.5 Lightning damage and is immune to Killsight and statuses. Dodge sideways through the sweeping laser and charge, then hit the yellow Breaksight as the attack recovers. Ace’s cards or Lightning magic let you punish it from range.' },
    ],
    linkedBestiaryIds: ['best-01', 'best-11', 'best-22'],
    linkedAchievementIds: ['ach-02', 'ach-19', 'ach-23'],
  },

  // =========================================================================
  // CHAPTER 2 — Raise the Vermilion Banner
  // =========================================================================
  {
    id: 'step-02',
    chapter: 2,
    order: 2,
    kind: 'freetime',
    title: 'Chapter 2 — Free Time 1 (6h)',
    freeTimeHours: 6,
    freeTimeLabel: '6h',
    scopes: ['story'],
    summary:
      'Your first brief Free Time window inside Akademeia. One in-game Free Time day equals 12 usable hours; exclamation events cost 2 hours each, making this 6-hour break an exact fit for all three introductory scenes.',
    objectives: [
      'Switch your active leader to Machina or Rem and watch their Cemetery scene (X-Potion + Rubicus entry).',
      'Clear the two remaining events (Dr. Al-Rashia in Sorcery and Rem/Machina on the Terrace). While in Sorcery, enable Special Orders with the INFO NPC, so the next mission’s orders can appear.',
      'Begin greeting class Moogles in every wing you visit toward Moogle Mingler (all 13 classes before the Chapter 7 cutoff).',
    ],
    tactics:
      'In New Game+, previously viewed scenes display a green checkmark and cost 0 hours to replay for repeat consumables.',
  },
  {
    id: 'step-03',
    chapter: 2,
    order: 3,
    kind: 'mission',
    title: "Mission 1 — The Cadets' First Deployment",
    recommendedLevel: 'Lv. 12',
    scopes: ['story'],
    summary:
      'Liberate McTighe from Militesi occupation. Bring a ranged cadet for balconies and fuel tanks. If you are doing surrender trophies instead of the Phantoma target, pick off orange-marked commanders first, then search the troopers who surrender.',
    objectives: [
      'Search surrendered troopers for Forced Charity and Imperial Investigation.',
      'Shoot the fuel tank beside Imperial soldiers in the final encounter to earn Collateral Damage.',
      'Finish with no casualties for Miraculous Mission and clear on Officer to unlock Remedy in the Orderly Shop.',
    ],
    sRank: {
      clearTime: '06:00', target: 48, casualties: 0,
      firstClear: [{ officer: 'Tactical Vest + Remedy (Orderly Shop)', agito: 'Mythril Ring (Armory)', finis: 'Diamond Ring (Orderly Shop)' }],
      note: 'Take the early east detour and the west side room by the barricaded stairs. In the final area, leave the boss alive and harvest respawning soldiers to reach 47 before finishing and harvesting him. Do not force surrenders on a Phantoma run.',
    },
    route: [
      { title: 'Area 4 · Ambush', orders: [{ objective: 'Fight through the ambush.', time: '5:00', effect: 'Protect 0:30', reward: 'Elixir' }] },
      { title: 'Defense Line', orders: [{ objective: 'Crush the defense point.', time: '5:00', effect: 'Haste 0:15', reward: 'Ferric Ring' }] },
      {
        title: 'Final street · Imperial Command',
        instructions: 'Shoot the tank from a distance while the soldiers are next to it. Against Major Massena, dodge the opening machine-gun fire and strike Breaksight when he stomps.',
        orders: [{ objective: 'Destroy the fuel tank.', time: '5:00', effect: 'Endure', reward: 'Megalixir' }],
      },
    ],
    linkedBestiaryIds: ['best-01', 'best-02', 'best-12'],
    linkedAchievementIds: ['ach-14', 'ach-48', 'ach-49'],
  },
  {
    id: 'step-04',
    chapter: 2,
    order: 4,
    kind: 'freetime',
    title: 'Chapter 2 — Free Time 2 (12h)',
    freeTimeHours: 12,
    freeTimeLabel: '12h',
    scopes: ['story', 'missable'],
    summary:
      'This 12-hour break fits exactly six 2-hour events. Reserve the first three for Carla and Moglin, and the last three for the Kazusa and Emina introductions.',
    objectives: [
      '12h → 6h: Take both Moglin lectures in Classroom Zero (PT1: FGHT-100 and DFMG-100; NG+: ATTK-100 and DFMG-301) and talk to Carla in the Ready Room. Save her Pretty Pelt for Slayer\'s Spoils in Free Time 3.',
      '6h → 2h: Speak to Kazusa in the Armory at exactly 6h and again at 4h. Answer “Of course!” on the second visit to open his lab behind the left bookshelf in the Crystarium.',
      '2h → Mission Day: Meet Emina on the Terrace. No gift is needed for her introduction.',
      'Save Azuma (Fountain Courtyard, Elixir + Reconquista support) and the other optional events for NG+ or an extended clock. Tokito needs more than 6h remaining; he is gone at exactly 6h.',
      'NG+ exclusive: Queen in the Back Garden (Lucid Lenses) and Rem in the Fountain Courtyard (after Rem\'s Terrace scene, with another active leader). Use Auric Hourglasses if needed.',
    ],
    tactics:
      'Exactly 6h counts for Kazusa and Emina. Spending 2h on Azuma or a fourth early event first leaves only 4h, not enough to do both Kazusa introductions and Emina in this break.',
    linkedLectureIds: ['lec-pt1-01', 'lec-pt1-02', 'lec-ng-01', 'lec-ng-02'],
    linkedAchievementIds: ['ach-45', 'ach-46'],
  },
  {
    id: 'step-05',
    chapter: 2,
    order: 5,
    kind: 'rts',
    title: 'Mission 2 — Operation Reconquista (RTS)',
    recommendedLevel: 'Lv. 13',
    scopes: ['story'],
    summary:
      'Your first Regional Dominance (RTS) campaign across Rubrum. Capture Militesi domains, defend friendly legions, and liberate Aqvi and Corsi on the world map.',
    objectives: [
      'Deploy a long-range lead (Trey or Ace) for the overworld map; town invasions automatically bring your lead plus the first two reserve cadets.',
      'Follow Mog\'s objective markers closely, neutralize enemy troop streams, and invade Aqvi and Corsi as soon as their barriers drop.',
      'Finish within 20 minutes with 9 objectives cleared and zero casualties for Perfect Marks.',
    ],
    tactics:
      'In HD, story RTS sorties can be skipped and replayed from the Title Screen; clearing now liberates Aqvi and Corsi immediately. Early SPP farming spot: replay on Cadet in Aqvi Invasion Area 2 and leave 5 dropped Phantoma unharvested so Support Personnel farm endlessly.',
    sRank: {
      clearTime: '20:00', target: 9, casualties: 0,
      firstClear: [{ officer: 'Auric Ring', agito: 'Hypno Crown', finis: 'Regal Crown' }],
      note: 'Follow Mog’s orders as they appear and protect your units. The second grade counts completed objectives, not Phantoma.',
    },
    linkedBestiaryIds: ['best-01', 'best-02', 'best-13'],
    linkedAchievementIds: ['ach-13', 'ach-30'],
  },
  {
    id: 'step-06',
    chapter: 2,
    order: 6,
    kind: 'freetime',
    title: 'Chapter 2 — Free Time 3 (1d 12h · 24h)',
    freeTimeHours: 24,
    freeTimeLabel: '1d 12h (24h)',
    scopes: ['story', 'missable'],
    summary:
      'The Rubrum overworld, Altocrystarium, Arena, Chocobo Ranch, Cactuar, and Class Eight Moogle (Knowing Tags) all open simultaneously. Start Chocobo breeding immediately and bundle all world-map Tasks and town crystals into one 6-hour sortie.',
    objectives: [
      'Visit the Chocobo Ranch immediately to claim 10 male + 10 female Chocobos and 3 Gysahl Greens, and start breeding (6h of Free Time per cycle — never advances from missions or skipping to Mission Day).',
      'Speak with Naghi in the Lounge (Naghi Recruit Step 1) and watch Dr. Al-Rashia in Sorcery with Ace as leader.',
      'Take all 4 Moglin lectures (PT1: MAGC-100, FRMG-100, ICMG-100, LTMG-100; NG+: MAGC-110 + three +2 elemental lectures — 8h total).',
      'Enable Special Orders in Sorcery, unlock Thunder RF in the Altocrystarium, run Arena Combat Simulation (Practice Makes Perfect) and Secret Training (Hard Work\'s Reward), and greet Class Eight Moogle at Entrance.',
      'Bundle a single 6-hour overworld trip: visit McTighe (l\'Cie Mizu\'a\'s Crystal + A Vogue Dilemma), Corsi (l\'Cie Kayahara\'s Crystal + Sexy Swimsuit for Tokito + Bragging Rights + cheap Emina gifts), Aqvi (l\'Cie Yu\'u\'s Crystal + Spelunk and Search), Corsi Cave, and capture your first wild Chocobos.',
    ],
    tactics:
      'Akademeia Tasks cost 0 hours directly and Arena fights fulfill Phantoma/kill/Killsight Tasks for 0 hours. Remember that only one Task can be active at a time — finish quick Akademeia turn-ins (Slayer\'s Spoils using Carla\'s Pretty Pelt, Sanative Supplier, Enra with Rem) before stepping onto the world map.',
    linkedTaskIds: [
      'task-01',
      'task-02',
      'task-03',
      'task-04',
      'task-05',
      'task-06',
      'task-07',
      'task-08',
      'task-09',
      'task-10',
      'task-11',
    ],
    linkedLectureIds: [
      'lec-pt1-03',
      'lec-pt1-04',
      'lec-pt1-05',
      'lec-pt1-06',
      'lec-ng-03',
      'lec-ng-04',
      'lec-ng-05',
      'lec-ng-06',
    ],
    linkedCrystalIds: ['crys-01', 'crys-02', 'crys-03'],
    linkedEndgameIds: ['end-06'],
    linkedAchievementIds: ['ach-25', 'ach-26', 'ach-37', 'ach-39', 'ach-41', 'ach-42'],
  },
  {
    id: 'step-07',
    chapter: 2,
    order: 7,
    kind: 'mission',
    title: 'Mission 3 — The Capture of Togoreth Stronghold',
    recommendedLevel: 'Lv. 13',
    scopes: ['story'],
    summary:
      'Assault the fortress of Togoreth Stronghold, forge your first permanent Eidolon covenants with Ifrit and Shiva, and square off against General Qator Bashtar\'s Gabriel Magitek Armor.',
    objectives: [
      'Speak with Koharu in Area 8 to unlock the Ifrit Eidolon covenant permanently.',
      'Collect glowing Knowing Tags across the stronghold corridors (Togoreth is a prime replay farm for Collector of Memories and Mortal Validation).',
      'Complete the No-Casualties SO if comfortable to unlock Fire ROK-II early, and search surrendered troopers after sniping commanders.',
      'Defeat Gabriel (General Qator Bashtar) to clear Chapter 2 and automatically forge a covenant with Shiva.',
    ],
    tactics:
      'Gabriel (3,500 HP) takes ×1.8 Wind and ×1.5 Lightning damage, resists Earth, and periodically raises a magic barrier requiring physical attacks or Breaksights. Keep ranged cadets mobile to dodge sweeping gunfire and punish Breaksights right after boost dives. Also a premier Phantoma farming replay (Officer = Tier 1, Agito = Tier 2, Finis = Tier 3).',
    sRank: {
      clearTime: '25:00', target: 90, casualties: 0,
      firstClear: [{ officer: 'Shiva + Silver Bangle', agito: 'Deflector (Armory)', finis: 'Master’s Mail (Armory)' }],
      note: 'Take the long route: pass the first Golem and continue to North Gate rather than using the shortcut upstairs through the first Channelgate. Let waves finish spawning. Farm West Stairwell if short, and defeat the final Leader last so the other soldiers can be harvested.',
    },
    route: [
      { title: 'Endurance Test', orders: [{ objective: 'Allow no casualties.', time: '1:00', effect: 'Protect 0:15', reward: 'Fire ROK-II' }] },
      { title: 'Cover Practice', orders: [{ objective: 'Keep the Dominion legionary alive.', time: '1:00', effect: 'Protect 0:30', reward: 'Lustrous Deck (Ace)' }] },
      { title: 'First Channelgate · Golem', orders: [{ objective: 'Take down Golem with the active leader.', time: '1:00', effect: 'Invincible', reward: 'Mythril Gloves' }] },
    ],
    linkedEidolonIds: ['eid-01', 'eid-07'],
    linkedBestiaryIds: ['best-02', 'best-14', 'best-16', 'best-19'],
    linkedAchievementIds: ['ach-03', 'ach-17', 'ach-33', 'ach-34', 'ach-50'],
  },
  {
    id: 'step-08',
    chapter: 2,
    order: 8,
    kind: 'code-crimson',
    title: 'NG+ Code Crimson — Operation Breakthrough',
    recommendedLevel: 'Lv. 34 (14 Cadets)',
    scopes: ['code-crimson', 'finis'],
    summary:
      'New Game+ alternate finale for Chapter 2 that replaces The Capture of Togoreth Stronghold. Flank the Imperial bastion from the rear to unlock New Game+ narrative scenes, Shankara, and the Quake spell SO.',
    objectives: [
      'Trigger in NG+ at Togoreth: choose "Circle around back" instead of storming the stronghold.',
      'Watch for the Area 14 Demonicorn Special Order to permanently unlock the unique Quake spell.',
    ],
    tactics:
      'Code Crimson missions count toward the six-mission prerequisite for Playthrough 3 True Gilgamesh but aren’t required for Platinum, 1,000G, or all Steam achievements.',
    sRank: {
      clearTime: '12:00', target: 120, casualties: 0,
      firstClear: [{ officer: 'Shankara + Auric Hourglass', agito: 'Topaz Shield (Armory)', finis: 'Mutsunokami (Armory)' }],
      note: 'Farm the respawning enemies in Dynamo Access before examining the dynamo in the next room. Bank all 120 Phantoma here if you don’t want to track the remaining drops.',
    },
    route: [
      {
        title: 'Key Special Orders · Wildfire Flute & Quake',
        orders: [
          { objective: 'Defeat a Colossus with the active leader.', time: '2:00', effect: 'Invincible 0:30', reward: 'Wildfire Flute (Deuce)' },
          { objective: 'Area 14: Defeat the Demonicorn with the active leader.', time: '2:00', effect: 'Freecast 0:30', reward: 'Quake' },
        ],
      },
    ],
    linkedEidolonIds: ['eid-08'],
    linkedBestiaryIds: ['best-16', 'best-54'],
  },

  // =========================================================================
  // CHAPTER 3 — Weapons of Mass Destruction
  // =========================================================================
  {
    id: 'step-09',
    chapter: 3,
    order: 9,
    kind: 'freetime',
    title: 'Chapter 3 — Free Time 1 (3d 12h · 48h)',
    freeTimeHours: 48,
    freeTimeLabel: '3d 12h (48h)',
    scopes: ['story', 'missable'],
    summary:
      'Expert Trials debut at the Main Gate (12 hours each, including world-map exit). Carefully order Secret Agent Agito II BEFORE clearing United Front, grab Orderly\'s Glass Pendant for Chapter 4, chase the Akademeia Cactuar for Yugino\'s Crystal, and launch Quon, Mutsuki, and Carla Step 2.',
    objectives: [
      'MISSABLE ORDER: Accept Secret Agent Agito II (Crystarium), start United Front or roam North Togoreth, and capture 1 Imperial Soldier BEFORE clearing United Front!',
      'Clear both Expert Trials (24h total): The Keziah Diversion (Bio spell + early Keziah) and United Front (Firebrand Eidolon + early Mi-Go & airship transit).',
      'Speak with Orderly in Fountain Courtyard for Glass Pendant (trades for Aria\'s Amulet in Ch. 4), and advance Quon (Crystarium), Mutsuki (Armory), and Carla (Lounge — lend 1,000 Gil).',
      'Complete Mother Says (+3 Magic Power to ALL Class Zero — fast 0h Arena Fire RF kills), Commander\'s Orders, and Probing into the Past (Corsi Cave Area 1 chest).',
      'Chase the random Akademeia Cactuar (Terrace, Airship Landing, Chocobo Ranch, or Back Garden) for its Chapter 3 drop: l\'Cie Yugino\'s Crystal.',
      'Visit Keziah (10 sequential Quaestor missives without leaving town → Lazuline\'s Crystal + Tonic with a Bang) and Mi-Go (four-men dialogue → Yuka\'s Crystal + Dam-sir in Distress), and take all 4 Moglin lectures (8h).',
    ],
    tactics:
      'Never drop difficulty to Cadet on Expert Trials — clear rewards are forfeited on Cadet. Keep Chocobo breeding rolling every 6h and squeeze in Kazusa Part 1 Mutterings whenever 2h–6h remain on a day. In Mi-Go, answer the four men: "Just be casual", "friendly \'Heya!\'", "suave navy", and "wild and sexy tan".',
    linkedTrialIds: ['trial-01', 'trial-02'],
    linkedTaskIds: [
      'task-12',
      'task-13',
      'task-14',
      'task-15',
      'task-16',
      'task-17',
      'task-18',
      'task-19',
      'task-20',
      'task-21',
      'task-22',
    ],
    linkedLectureIds: [
      'lec-pt1-07',
      'lec-pt1-08',
      'lec-pt1-09',
      'lec-pt1-10',
      'lec-ng-07',
      'lec-ng-08',
      'lec-ng-09',
      'lec-ng-10',
    ],
    linkedCrystalIds: ['crys-04', 'crys-05', 'crys-22'],
    linkedEidolonIds: ['eid-02'],
    linkedAchievementIds: ['ach-15', 'ach-21', 'ach-32', 'ach-43'],
  },
  {
    id: 'step-10',
    chapter: 3,
    order: 10,
    kind: 'mission',
    title: 'Mission 4 — The Infiltration of Iscah',
    recommendedLevel: 'Lv. 17',
    scopes: ['story'],
    summary:
      'Slip behind Imperial lines to liberate Iscah from a sabotaged Magitek barrier and rolling Panjandrum mines. Talk to Kurasame beforehand for Protect and claim the Golem Eidolon upon completion.',
    objectives: [
      'Receive the Protect defensive spell from Kurasame before heading into Iscah.',
      'Neutralize Magitek jammers and detonate/avoid Panjandrum explosive spheres across the ruined streets.',
      'Complete the mission to liberate Iscah. Visit Mayor Aoba during the next break to start rebuilding.',
    ],
    tactics:
      'Panjandrums rush straight at your active cadet — dash laterally or snipe them at range before they detonate. Clearing this mission opens Iscah for Mayor Aoba\'s critical rebuild Task in Free Time 2.',
    sRank: {
      clearTime: '15:00', target: 90, casualties: 0,
      firstClear: [{ officer: 'Golem + Dominion Helmet', agito: 'Raise', finis: 'Kaiser Knuckles (Armory)' }],
      note: 'Harvest as you clear the required rooms. If short, harvest respawning Ankhegs while the water drains after operating the valve.',
    },
    route: [
      { title: 'Combat Trial', orders: [{ objective: 'Do not use magic.', time: '1:00', effect: 'Protect 0:30', reward: 'Ignis Tertius, Vol. I' }] },
      { title: 'High-ground troopers', orders: [{ objective: 'Shoot down all Imperial Troopers on high ground.', time: '2:00', effect: 'Freecast 0:30', reward: 'Phoenix Pinion' }] },
      { title: 'Colossus', orders: [{ objective: 'Find the Colossus’s weakness with the active leader.', time: '5:00', effect: 'Freecast 0:30', reward: 'Megalixir' }] },
    ],
    linkedEidolonIds: ['eid-10'],
    linkedBestiaryIds: ['best-02', 'best-14', 'best-26', 'best-38'],
    linkedAchievementIds: ['ach-24'],
  },
  {
    id: 'step-11',
    chapter: 3,
    order: 11,
    kind: 'freetime',
    title: 'Chapter 3 — Free Time 2 (3d 12h · 48h)',
    freeTimeHours: 48,
    freeTimeLabel: '3d 12h (48h)',
    scopes: ['story', 'missable'],
    summary:
      'One of the highest-value breaks in Playthrough 1: four mandatory Moglin spell lectures, the Vermilion Bird squad command, Iscah\'s missable rebuild Task, Secret Agent Agito III before Expelling the Empire, and two Expert Trials.',
    objectives: [
      'Take ALL 4 Playthrough 1 Moglin spell lectures first (8h): Esuna (DFMG-102), Fire BOM (FRMG-101), Blizzard RF (ICMG-101), and Thunder BOM (LTMG-101).',
      'Complete The Phantoma Menace III (1× Purple Phantoma from a magic kill outside the Arena) to permanently unlock the Vermilion Bird squad command.',
      'MISSABLE ORDER 1: Accept Secret Agent Agito III (Crystarium) and capture 3 Imperial Troopers on Iscah plains BEFORE clearing Expelling the Empire!',
      'MISSABLE ORDER 2: Visit Iscah and complete Mayor Aoba\'s Task The People\'s Hero (2× Imperial Commanders on Iscah plains) so Iscah rebuilds into the Ch. 7 After-Dark Market (required for Shamhat\'s Crystal & Atra\'s shop).',
      'Clear Expelling the Empire (RTS → Gigas Eidolon + early Rokol; Agito gives Growth Egg; Finis gives Mog\'s Lucky Charm) and The Clash in the Caverns (Blizzard MIS) = 24h.',
      'Collect l\'Cie Rino\'i\'s Crystal (southwest structure in Iscah Region) and l\'Cie Maona\'s Crystal (Rokol gossip sequence), and advance Ryid Step 1 (Armory), Carla Step 3 (Ready Room), and Quon Step 2 (Sorcery).',
    ],
    tactics:
      'Buy Potted Plant (5,000 Gil) and Music Box (5,000 Gil) in Rokol for Emina\'s cheapest 42,000 Gil gift route while you are already in town.',
    linkedTrialIds: ['trial-03', 'trial-04'],
    linkedTaskIds: [
      'task-23',
      'task-24',
      'task-25',
      'task-26',
      'task-27',
      'task-28',
      'task-29',
      'task-30',
    ],
    linkedLectureIds: [
      'lec-pt1-11',
      'lec-pt1-12',
      'lec-pt1-13',
      'lec-pt1-14',
      'lec-ng-11',
      'lec-ng-12',
      'lec-ng-13',
      'lec-ng-14',
    ],
    linkedCrystalIds: ['crys-07', 'crys-33'],
    linkedEidolonIds: ['eid-11'],
  },
  {
    id: 'step-12',
    chapter: 3,
    order: 12,
    kind: 'mission',
    title: 'Mission 5 — Operation MA Demolition',
    recommendedLevel: 'Lv. 22',
    scopes: ['story'],
    summary:
      'Infiltrate the Imperial Magitek Weapons Factory near Rokol to dismantle the prototype Brionac before an overwhelming high-level intervention forces an extraction.',
    objectives: [
      'Take the stealth route for Blizzard ROK and the lab orders for Seven’s, Trey’s, and King’s weapons.',
      'Before stepping onto the Transport Route MA-2 bridge on Finis, activate Reraise to survive the scripted KO.',
      'Defeat Brionac for Rubicante, then survive three minutes against Nimbus. Land 30 hits for Tiz’s Prayer if you accept his order.',
    ],
    sRank: {
      clearTime: '30:00', target: 50, casualties: 1,
      firstClear: [{ officer: 'Fire ROK + Bulletproof Vest', agito: 'Mega-Potion (Orderly Shop)', finis: 'Seraphim Mace (Armory)' }],
      note: 'The bridge KO counts even with Reraise. Harvest along the normal route or farm the first sewer room if short. If you already have the lab rewards and can handle a fully powered Brionac, leave Warehouse RD-1 by the large south gate to skip the labs; there is no Phantoma there.',
    },
    route: [
      { title: 'Entry sewers · R&D facility', orders: [{ objective: 'Sneak into the R&D facility undetected.', time: '10:00', effect: 'Haste 0:30', reward: 'Blizzard ROK' }] },
      { title: 'Sensor Calibration Lab', orders: [{ objective: 'Secure the lab before the alarm.', time: '3:00', effect: 'Invisible 0:45', reward: 'Sleipnir Tail (Seven)' }] },
      {
        title: 'Factory · Enemy Leader and Colossus sortie',
        orders: [
          { objective: 'Score a Killsight on the enemy Leader.', time: '5:00', effect: 'Trance 0:45', reward: 'Thorn Bow (Trey)' },
          { objective: 'Suppress the Colossus sortie.', time: '5:00', effect: 'Invisible 0:45', reward: 'Magnati (King)' },
        ],
      },
      { title: 'Transport Route MA-2 · Mandatory bridge KO', instructions: 'Activate an Anima Lantern or Phoenix Pinion before crossing the small bridge after the Relic Terminal. If using Rem’s short-duration Undying Wish instead, cast it just before stepping onto the bridge.', warning: true },
      {
        title: 'Brionac · Thrown armor and overhead slam',
        instructions: 'Brionac takes ×2 damage from Fire, Ice and Lightning. Shelter in the entry corridor during the wide arm sweeps. When Brionac picks up and throws a Magitek unit, hit the tossed unit’s red Killsight to send it back and expose Brionac’s Breaksight. The boss also exposes a Breaksight just after its overhead slam.',
        orders: [{ objective: 'Destroy Brionac with the active leader.', time: '5:00', effect: 'Protect 0:30', reward: 'Rubicante Eidolon' }],
      },
      {
        title: 'Nimbus · Unwinnable survival fight',
        instructions: 'The encounter ends after three minutes. Hug the far left or right wall when he sweeps the room with lasers. Move around the edge, tapping lock-on (R1/RB) to reacquire him after teleports. Dodge sideways out of melee combos and off the light-pillar sigils, then use quick ranged hits for the order.',
        orders: [{ objective: 'Land 30 hits with the active leader.', time: '3:00', effect: 'Freecast 1:00', reward: 'Tiz’s Prayer' }],
      },
    ],
    linkedEidolonIds: ['eid-03'],
    linkedBestiaryIds: ['best-04', 'best-05', 'best-16', 'best-24'],
    linkedAchievementIds: ['ach-04', 'ach-20', 'ach-29'],
  },
  {
    id: 'step-13',
    chapter: 3,
    order: 13,
    kind: 'code-crimson',
    title: 'NG+ Code Crimson — A Fog-Laden Foray',
    recommendedLevel: 'Lv. 37 (14 Cadets)',
    scopes: ['code-crimson', 'finis'],
    summary:
      'New Game+ alternate finale for Chapter 3 replacing Operation MA Demolition. Navigate a fog-shrouded Imperial outpost to log the exclusive Sniper enemy entry, claim Ogre, and unlock Invisible and Tornado.',
    objectives: [
      'Trigger in NG+ on the Rokol route: choose "Locate another base" instead of assaulting the factory.',
      'Defeat an Imperial Sniper to register Rubicus Enemy Compendium #7 (NG+ Code Crimson exclusive).',
      'Complete the stealth SO to unlock the Invisible defensive spell.',
    ],
    tactics:
      'Watch out for Balmung heavy armor (weak to Lightning ×1.5) and long-range Sniper reticles cutting through the fog; equip ranged Breaksight specialists or high-mobility casters.',
    sRank: {
      clearTime: '10:00', target: 68, casualties: 0,
      firstClear: [{ officer: 'Ogre + Auric Hourglass', agito: 'Tornado', finis: 'Marvelous Shout (Armory)' }],
      note: 'After the stealth order, let guards spot you and call reinforcements before clearing the room. Step close to bodies to lock on through fog. Take side rooms if short and harvest the two Coeurls before finishing the last mini-boss.',
    },
    route: [
      {
        title: 'Frosti Depot N-21 → N-31 · Stealth & Weapon SOs',
        instructions: 'In N-21, stay at entry range and eliminate patrols from afar before they spot you. In Imperial Command at the end, the mission switches to Trey in Hawkeye mode — align the four blue segments on the weak spot and fire.',
        orders: [
          { objective: 'Frosti Depot N-21: Avoid being detected.', time: '5:00', effect: 'Aura 0:30', reward: 'Invisible' },
          { objective: 'Frosti Depot N-24: Defeat a Supersoldier.', time: '2:00', effect: 'Endure 0:30', reward: 'Wildfire Daggers (Rem)' },
          { objective: 'Frosti Depot N-31: Eliminate all enemies.', time: '3:00', effect: 'Regen 0:30', reward: 'Lamia’s Scythe (Sice)' },
        ],
      },
    ],
    linkedEidolonIds: ['eid-13'],
    linkedBestiaryIds: ['best-07', 'best-23'],
  },

  // =========================================================================
  // CHAPTER 4 — The Last Queen's Return to Oblivion
  // =========================================================================
  {
    id: 'step-14',
    chapter: 4,
    order: 14,
    kind: 'freetime',
    title: 'Chapter 4 — Free Time 1: Ingram (12h)',
    freeTimeHours: 12,
    freeTimeLabel: '12h',
    scopes: ['story', 'missable'],
    summary:
      'Ceasefire talks bring Class Zero to Hotel Armada and Ingram\'s Districts 0709–0714. Twelve exclamation events cost 24h in all, so split them across the two playthroughs.',
    warningBanner:
      'Watch Trey, Sice and Rem in the VIP Suite BEFORE speaking to the NPC who lets you out. The suite locks behind you and any unwatched suite scenes are gone for this playthrough.',
    objectives: [
      'Start with all three VIP Suite scenes: Trey (X-Potion), Sice (Hi-Potion), and Rem (Elixir). They take 6h total on the first viewing.',
      'Outside the suite, watch Aria at Hotel Armada. Open her shop and speak with her again while carrying the Ch. 3 FT1 Glass Pendant to receive Aria\'s Amulet.',
      'Use the last 4h for Piett (District 0709) and Cater (District 0711), or another pair of city events. Finish the remaining city events in NG+, where already-viewed scenes cost 0h.',
      'Playthrough 2 (NG+): Immediately turn in Lady Celestia\'s Task The Power of Friendship (having recruited all 5 NPCs in PT1) for the one-of-a-kind Akatoki Amethyst (All Magic +100, Auto-Quick).',
      'Playthrough 2 (NG+): Turn in Clemente\'s Flex for Her Majesty (255 Attack on one cadet, e.g., Lv. 99 Jack with Hagakure/SP Crystal) for Draconic Gemstone.',
    ],
    tactics:
      'Do not stress over the two District 0714 Tasks on Playthrough 1 — The Power of Friendship is mechanically NG+-only and Flex for Her Majesty requires endgame Attack scaling.',
    linkedTaskIds: ['task-31', 'task-32'],
  },
  {
    id: 'step-15',
    chapter: 4,
    order: 15,
    kind: 'mission',
    title: 'Mission 6 — Escaping the Imperial Capital',
    recommendedLevel: 'Lv. 23',
    scopes: ['story'],
    summary:
      'The ceasefire shatters overnight, forcing Class Zero to fight out of Ingram through Militesi ambush corridors, magic-immune Freak bio-soldiers, and the Vajra Magitek Armor.',
    objectives: [
      'Push out of Hotel Armada and across Ingram\'s rail and district bottlenecks while conserving physical DPS cadets.',
      'Optional SO unlocks: Mid-sized Carrier SO unlocks Blizzard ROK-II; 2 Snow Giants SO unlocks Thunder ROK-II.',
      'Defeat Vajra to escape Ingram and earn Thunder ROK (Officer) and Mega-Ether at Orderly Shop (Agito).',
    ],
    tactics:
      'Bring both a long-range cadet (Trey or King) and a fast melee lead (Jack, Nine, or Eight). Supersoldier Akkad and Freaks take no elemental damage and resist ballistic fire (×0.3). Vajra is weak to Lightning and Impact (×1.25 each); save a low-damage attack like Deuce’s flute or Fire RF for its final 30-hit order.',
    sRank: {
      clearTime: '25:00', target: 90, casualties: 0,
      firstClear: [{ officer: 'Thunder ROK + Sentinel Emblem', agito: 'Mega-Ether (Orderly Shop)', finis: 'Blade Barrier (Armory)' }],
      note: 'The main route has enough Phantoma without the optional detours. Aim for about 35 by District 0720, 65 by Station 3348, and around 90 by the A-13 rooftop.',
    },
    route: INGRAM_ESCAPE_ROUTE,
    linkedBestiaryIds: ['best-06', 'best-08', 'best-21', 'best-28', 'best-57'],
  },
  {
    id: 'step-16',
    chapter: 4,
    order: 16,
    kind: 'code-crimson',
    title: 'NG+ Code Crimson — Mission Under Ceasefire',
    recommendedLevel: 'Lv. 38 (6 Cadets)',
    scopes: ['code-crimson', 'finis'],
    summary:
      'New Game+ alternate Chapter 4 mission replacing Escaping the Imperial Capital. Recon the outskirts of Ingram with a tight six-cadet squad to unlock Grimnir on Agito and farm Tonberries for Anima Lanterns.',
    objectives: [
      'Trigger in NG+ in Ingram: choose "Explore the outskirts" instead of resting at Hotel Armada.',
      'Harvest Anima Lanterns (permanent Reraise) from Tonberry encounters along the route.',
    ],
    tactics:
      'Tonberries have zero flinch resistance — magic-cancel Firaga BOM-II point-blank to stunlock them safely. Replaying on Finis is also a Violet Phantoma farming route.',
    sRank: {
      clearTime: '07:00', target: 50, casualties: 0,
      firstClear: [{ officer: 'Aegis Essentia (Armory) + Auric Hourglass', agito: 'Grimnir', finis: 'Crazy Eights (Armory)' }],
      note: 'Head north twice, then take the west cave route. Let the enemy waves finish before leaving each room; you can reach 52 Phantoma along that route before following the marker to the end.',
    },
    linkedEidolonIds: ['eid-20'],
    linkedBestiaryIds: ['best-08', 'best-76'],
  },
  {
    id: 'step-17',
    chapter: 4,
    order: 17,
    kind: 'freetime',
    title: 'Chapter 4 — Free Time 2: Deserted House (8h)',
    freeTimeHours: 8,
    freeTimeLabel: '8h',
    scopes: ['story', 'endgame'],
    summary:
      'Class Zero regroups at a refuge in Old Lorica before trekking back to Akademeia. This 8-hour break fits all four character scenes cleanly and yields Anshar\'s Crystal — and in Playthrough 3, marks the earliest spawn of True Gilgamesh.',
    objectives: [
      'Pick up l\'Cie Anshar\'s Crystal on the Deserted House porch right beside the Relic Terminal.',
      'View all 4 exclamation events (exact 8-hour fit) before departing Old Lorica to complete Chapter 4 (A Frantic Flight).',
      'Playthrough 3 (NG++) Endgame Note: Once all 6 Code Crimson missions were cleared in PT2, True Eight-Armed Gilgamesh\'s Portal 1 spawns just east of Black Tortoise Crevasse in Old Lorica!',
    ],
    tactics:
      'Before entering any Playthrough 3 Rift Portal, save at the Relic Terminal: Gilgamesh picks one random cadet for a solo Lv. 65 duel (no Eidolons) and steals their equipped weapon if they lose.',
    linkedCrystalIds: ['crys-26'],
    linkedAchievementIds: ['ach-05'],
  },

  // =========================================================================
  // CHAPTER 5 — The First Battle of Judecca
  // =========================================================================
  {
    id: 'step-18',
    chapter: 5,
    order: 18,
    kind: 'freetime',
    title: 'Chapter 5 — Free Time 1 (4d 12h · 60h)',
    freeTimeHours: 60,
    freeTimeLabel: '4d 12h (60h)',
    scopes: ['story', 'missable'],
    summary:
      'A spacious 60-hour break opening Meroë, Bethnel Caverns, and Jubanla Region. Lock in Enra\'s S-Rank Task before Covering the Cadets, stockpile Jeweled Rings from Mother Says II for Quon, advance four recruit chains, and push Kazusa Part 1 close to completion.',
    objectives: [
      'Accept Enra\'s Mad about Ms. Tokimiya III (Fountain Courtyard) BEFORE launching Covering the Cadets (12h) and include Rem in the squad to claim Fire RF-II (Officer), Petite Shiva (Agito), Meroë, and Bethnel Caverns.',
      'Complete Mother Says II (30 Blizzard BOM kills in Arena = 0h) for 12× Jeweled Rings — keep at least one for Quon\'s Ch. 7 Task An Innocent Favor!',
      'Deliver a Cactuar Blossom to Naghi (Secret Agent Agito IV — Naghi Step 2), and watch recruit scenes for Quon (Crystarium), Carla (Ready Room), and Ryid (Airship Landing), plus Orderly on Terrace ("What Happened to Aria") and Cadetmaster with Machina as leader.',
      'Take all 4 Moglin lectures (8h) and collect overworld/dungeon crystals: Suzusu (Meroë alley), Caetuna (cliff west of Meroë), Urshanabi (deep Bethnel Caverns), Ziusudra (Jubanla past Northern Corridor), and Kaimanu (Mount Jubanla Area 10).',
      'Visit Rokol (Challenged by a Child → MP Enhancer) and Meroë (The Dungeon Master\'s Dare → Ignis Magnum; buy Krakka Greens & Emina gifts).',
    ],
    tactics:
      'Bethnel Caverns (Lv. 55+) features OHKO Behemoths plus 5 repeatable Area 7 chests containing Tier-12 weapons for all 14 cadets and Akane\'s DEF Enhancer trade (40 Smalt Phantoma). If underleveled in PT1, return for deep Bethnel/Mount Jubanla crystals in Ch. 7 or NG+.',
    linkedTrialIds: ['trial-05'],
    linkedTaskIds: [
      'task-33',
      'task-34',
      'task-35',
      'task-36',
      'task-37',
      'task-38',
      'task-39',
      'task-40',
      'task-41',
      'task-42',
    ],
    linkedLectureIds: [
      'lec-pt1-15',
      'lec-pt1-16',
      'lec-pt1-17',
      'lec-pt1-18',
      'lec-ng-15',
      'lec-ng-16',
      'lec-ng-17',
      'lec-ng-18',
    ],
    linkedCrystalIds: ['crys-09', 'crys-19', 'crys-20', 'crys-29', 'crys-40'],
    linkedEidolonIds: ['eid-09'],
    linkedBestiaryIds: ['best-62', 'best-63'],
  },
  {
    id: 'step-19',
    chapter: 5,
    order: 19,
    kind: 'rts',
    title: 'Mission 7 — The Reclamation of Eibon (RTS)',
    recommendedLevel: 'Lv. 23',
    scopes: ['story', 'endgame'],
    summary:
      'Drive Concordian and Militesi forces out of Eibon Region to liberate Toguagh and open Innsmouth Coast — also unlocking the HD Remaster\'s #1 solo SPP farming venue.',
    objectives: [
      'Push friendly legions across Eibon domains, intercept enemy reinforcements with Trey or Ace, and capture Toguagh.',
      'Clear on Officer to unlock Blizzard SHG and open Toguagh, Eibon Region, and Innsmouth Coast for Free Time 2.',
      'HD Solo SPP Farm (Replay on Cadet): Enter Toguagh Main Street invasion with Backup from Akademeia enabled — three soldiers respawn endlessly; once you hit 40,000 SPP, equip SP Cape (Auto-Protect/Regen) and let AI Support Personnel bank up to 120,000 SPP (SP Crystal) and 150,000 SPP (Ultima).',
    ],
    tactics:
      'Remember the HD Support Personnel rule: SPP is only banked when an SP ally departs naturally or at a safe point — if an SP ally dies, their unbanked SPP is forfeited. Always farm SPP on Cadet since yield does not scale with difficulty.',
    sRank: {
      clearTime: '25:00', target: 11, casualties: 0,
      firstClear: [{ officer: 'Blizzard SHG + Gold Bangle', agito: 'Mythril Armor (SPP Post)', finis: 'Adamant Shell' }],
      note: 'Follow Mog’s orders to get all 11 objectives. Save the Toguagh respawn farm for a separate run so it doesn’t eat up clear time.',
    },
    linkedEndgameIds: ['end-07'],
    linkedBestiaryIds: ['best-29', 'best-30', 'best-31'],
    linkedAchievementIds: ['ach-16', 'ach-22'],
  },
  {
    id: 'step-20',
    chapter: 5,
    order: 20,
    kind: 'freetime',
    title: 'Chapter 5 — Free Time 2 (4d 12h · 60h)',
    freeTimeHours: 60,
    freeTimeLabel: '4d 12h (60h)',
    scopes: ['story', 'missable'],
    summary:
      'Your final chance to finish Kazusa Part 1 (Mutterings 1–7) before Chapter 7! Protect TWO strict missable Tasks — Secret Agent Agito V and Toguagh\'s Buzzkill on the Beach — while clearing three Expert Trials (36h).',
    objectives: [
      'MISSABLE ORDER 1: Accept Secret Agent Agito V (Crystarium) and capture 3 Imperial Troopers in Meroë forest BEFORE clearing A Charge on the Border!',
      'MISSABLE ORDER 2: Visit Toguagh and accept Issei\'s Buzzkill on the Beach BEFORE engaging the one-time Coastal Warden (Dracoknight) on Innsmouth Coast!',
      'Clear all 3 Expert Trials (36h): A Charge on the Border (RTS → Calamity), The Battle on the Beach, and Colonel Faith\'s Revolt (Troll on Officer; Neo Bahamut on Agito; Meteor on Finis).',
      'Finish ALL of Kazusa Part 1 (Mutterings 1–7 at 2h–6h windows) BEFORE leaving Chapter 5 — Part 1 cannot be finished in Chapter 7!',
      'Advance Mutsuki Step 2 (Airship Landing), Carla Step 5 (Lounge — pay 10,000 Gil), both Orderly scenes (Airship Landing & Ready Room), and take all 4 Moglin lectures (8h).',
      'Collect 4 crystals: Kanna (Toguagh artist: hexagonal / about thirty feet / granite gray), Clareus (Innsmouth Coast east), Kiyosaki (northernmost Eibon), and Aarmad (northeast Innsmouth), plus Diamond Ore in Bethnel Caverns Area 7 for Tokito.',
    ],
    tactics:
      'While in Toguagh, buy Wooden Coeurl (10,000 Gil) and Crystal Chandelier (15,000 Gil) toward Emina\'s cheapest 42,000 Gil route. Innsmouth Coast Adamantoise (Lv. 51+, weak to Ice ×1.5) is also a great early Turtle Shell and EXP spot.',
    linkedTrialIds: ['trial-06', 'trial-07', 'trial-08'],
    linkedTaskIds: [
      'task-43',
      'task-44',
      'task-45',
      'task-46',
      'task-47',
      'task-48',
      'task-49',
      'task-50',
      'task-51',
    ],
    linkedLectureIds: [
      'lec-pt1-19',
      'lec-pt1-20',
      'lec-pt1-21',
      'lec-pt1-22',
      'lec-ng-19',
      'lec-ng-20',
      'lec-ng-21',
      'lec-ng-22',
    ],
    linkedCrystalIds: ['crys-08', 'crys-25', 'crys-37', 'crys-39'],
    linkedEidolonIds: ['eid-05', 'eid-12', 'eid-22'],
    linkedBestiaryIds: ['best-18', 'best-29', 'best-68'],
  },
  {
    id: 'step-21',
    chapter: 5,
    order: 21,
    kind: 'mission',
    title: 'Mission 8 — The Battle of Judecca',
    recommendedLevel: 'Lv. 29',
    scopes: ['story'],
    summary:
      'Engage Concordia\'s aerial dragon armada high above Judecca, snatch the Vulcan Eidolon from Mikazuchi\'s SO, and confront the massive Shinryu Celestia in pitch darkness.',
    objectives: [
      'Use the opening turret to shoot down Wingverns. Complete the Area 5 order against Mikazuchi to unlock Vulcan.',
      'Clear both boss routes across your runs: finish Shinryu Celestia yourself for the no-Eidolon rewards and Venom Bow SO, or let the full party wipe trigger the scripted emergency summon for the Eidolon clear rewards.',
    ],
    sRank: {
      clearTime: '22:00', target: 64, casualties: 0,
      firstClear: [
        { condition: 'With the scripted Bahamut ZERO summon', officer: 'Fire MIS', agito: 'Shock Armor (Armory)', finis: 'Turbo Ether (Orderly Shop)' },
        { condition: 'Without an Eidolon', officer: 'Lunar Armlet (Armory)', agito: 'Platinum Bangle (Armory)', finis: 'Mythril Bangle (Armory)' },
      ],
      note: 'Aim for 22:00 on either route; the longer no-Eidolon threshold in some tables is not reliable in HD. On a rank attempt, harvest throughout the route and aim to reach 64 Phantoma by the second Dominion HQ stop.',
    },
    route: [
      { title: 'Area 1 · Turret defense', orders: [{ objective: 'Shoot down 15 Wingverns.', time: '1:30', effect: 'Protect 0:30', reward: 'Killer Knuckles (Eight)' }] },
      { title: 'Area 5 · Mikazuchi', orders: [{ objective: 'Take down Mikazuchi with the active leader.', time: '4:00', effect: 'Endure 0:30', reward: 'Vulcan Eidolon' }] },
      { title: 'Sanzashi and his mount', orders: [{ objective: 'Stop Sanzashi without killing his Flywyvern.', time: '2:00', effect: 'Quick 0:30', reward: 'Reaper’s Scythe (Sice)' }] },
      { title: 'Stealth order', instructions: 'Keep moving and do not attack while the order is active.', orders: [{ objective: 'Do not engage any enemies.', time: '1:00', effect: 'Invisible 0:15', reward: 'Blizzard MIS-II' }] },
      {
        title: 'Shinryu Celestia · Landing Breaksights',
        instructions: 'Lock on before she lands and hit the Breaksight immediately on touchdown: a moment later she can kill your cadet outright. When she staggers, chain the follow-up Breaksights with Thunder SHG or quick ranged attacks. She is neutral to elements and resists ballistic (×0.5) and melee (×0.7). A full-party wipe summons Bahamut ZERO to clear the fight but is not a permanent covenant unlock.',
        orders: [{ objective: 'Slay Shinryu Celestia with the active leader.', time: '5:00', effect: 'Aura 1:00', reward: 'Venom Bow (Trey)' }],
      },
    ],
    linkedEidolonIds: ['eid-04'],
    linkedBestiaryIds: ['best-30', 'best-31', 'best-32', 'best-35'],
    linkedAchievementIds: ['ach-06'],
  },
  {
    id: 'step-22',
    chapter: 5,
    order: 22,
    kind: 'code-crimson',
    title: 'NG+ Code Crimson — Operation Vulturnus',
    recommendedLevel: 'Lv. 42 (14 Cadets)',
    scopes: ['code-crimson', 'finis'],
    summary:
      'New Game+ alternate Chapter 5 mission replacing The Battle of Judecca. March to the border to unlock two coveted Eidolons in one sortie: Bahamut on Officer clear and Baalberith via Area 11\'s Diepvern SO.',
    objectives: [
      'Trigger in NG+ at Airship Landing: choose "Travel to the border".',
      'Area 11 SO: Deal 3,500 damage to Diepvern to permanently unlock the Baalberith (Diabolos-class) Eidolon.',
    ],
    tactics:
      "Bring a heavy burst damage dealer (Trey’s Concentrate, Jack’s Tranquility, or a charged BOM-II caster) for the 3,500-damage Diepvern order.",
    sRank: {
      clearTime: '24:00', target: 100, casualties: 0,
      firstClear: [{ officer: 'Bahamut + Auric Hourglass', agito: 'Regal Armor (Armory)', finis: 'Beastmaster (Armory)' }],
      note: 'Harvest the enemies on the required path. You can reach 100 without detours, but grab a few additional respawns along the way if you skipped kills.',
    },
    route: [
      {
        title: 'Vermeil-Azure Cloister 3F → Western Atrium 4F · Key SOs',
        orders: [
          { objective: 'Vermeil-Azure Cloister 3F: Deal 3,500+ damage to the Diepvern.', time: '1:00', reward: 'Baalberith Eidolon' },
          { objective: 'Western Atrium 4F: Defeat the Wingvern.', time: '2:00', reward: 'Wildfire Whipblade (Seven)' },
        ],
      },
    ],
    linkedEidolonIds: ['eid-17', 'eid-21'],
    linkedBestiaryIds: ['best-32', 'best-33'],
  },

  // =========================================================================
  // CHAPTER 6 — Terra Mortis: Khalia's Decision
  // =========================================================================
  {
    id: 'step-23',
    chapter: 6,
    order: 23,
    kind: 'mission',
    title: 'Mission 9 — The Clash on Big Bridge',
    recommendedLevel: 'Lv. 32',
    scopes: ['story'],
    summary:
      'No Free Time separates Chapters 5 and 6. Advance directly onto Big Bridge against Balmung heavy armor and a legendary swordsman to claim Odin (6th story/SO Eidolon for The Beastmaster) and Ignis on Agito.',
    objectives: [
      'Watch for two high-value SOs: No-Casualties SO unlocks Fire MIS-II; 2 Colossi SO unlocks Thunder MIS-II.',
      'Clear Balmung with Lightning (×1.5), then win the bridge duel for Story Gilgamesh encounter #1 toward Playthrough 3. Losing the duel still clears the mission on Playthrough 1 but does not count as defeating him.',
      'Forge Odin’s covenant on Officer. Combined with Ifrit, Shiva, Golem, Rubicante, and Vulcan, that brings you to six for The Beastmaster.',
    ],
    sRank: {
      clearTime: '25:00', target: 108, casualties: 0,
      firstClear: [{ officer: 'Odin + Hi-Potion (Orderly Shop)', agito: 'Ignis', finis: 'Elixir (Orderly Shop)' }],
      note: 'Prepare two geared cadets even on Finis; the mission temporarily switches leads. Harvest respawning groups of three Imperial Troopers while waiting for air support to reach the Phantoma target.',
    },
    route: [
      { title: 'Area 1 · Last Line', instructions: 'Stay back and let the timer expire.', orders: [{ objective: 'Avoid enemy fire.', time: '1:00', effect: 'Protect 0:30', reward: 'Elixir' }] },
      { title: 'Area 3 · First Line', orders: [{ objective: 'Allow no casualties.', time: '2:00', effect: 'Aura 0:30', reward: 'Fire MIS-II' }] },
      { title: 'Area 5 · East Bank', instructions: 'Wait for the bridge to open before killing the commanding officer.', orders: [{ objective: 'Defeat 3 Warriors.', time: '1:30', effect: 'Protect 0:30', reward: 'Black Widow (Jack)' }] },
      { title: 'Area 6 · Big Bridge', instructions: 'Wait for the second marked wave before accepting; do not kill the commanding officer early.', orders: [{ objective: 'Defeat 2 Colossi.', time: '2:00', effect: 'Invincible 1:00', reward: 'Thunder MIS-II' }] },
      { title: 'Area 7 · Solo defense', instructions: 'The order arrives after all three Colossi go down.', orders: [{ objective: 'Land 5 Killsights.', time: '2:00', effect: 'Protect 0:30', reward: 'Topaz Shield' }] },
      { title: 'Area 11 · Airbase M-680', instructions: 'Keep the Helldivers alive for two minutes until the Bahamut Squad airstrikes start.', orders: [{ objective: 'Defeat a Helldiver with Bahamut Squad support.', time: '1:00', effect: 'Protect 0:15', reward: 'Fulgur Tertius, Vol. II' }] },
      { title: 'Area 12 · South detour', orders: [{ objective: 'Defeat the enemy commander.', time: '1:30', effect: 'Aura 0:30', reward: 'Knight’s Lance (Nine)' }] },
      { title: 'Gilgamesh · Bridge duel', instructions: 'Dodge the spinning slash and overhead ground slam (he can repeat the combo). Land Breaksight as the slam ends, then wait a beat after he kneels and hit each yellow reticle as it returns.' },
    ],
    linkedEidolonIds: ['eid-06', 'eid-19'],
    linkedBestiaryIds: ['best-16', 'best-23'],
    linkedAchievementIds: ['ach-07', 'ach-18'],
  },
  {
    id: 'step-24',
    chapter: 6,
    order: 24,
    kind: 'code-crimson',
    title: 'NG+ Code Crimson — The Last Line of Defense',
    recommendedLevel: 'Lv. 43 (13 Cadets)',
    scopes: ['code-crimson', 'finis', 'endgame'],
    summary:
      'New Game+ alternate Chapter 6 mission replacing The Clash on Big Bridge. Hold the Dominion line to unlock Blizzard BOM-II and trigger the world-map spawn condition for the Lv. 200 superboss, The Nox Suzaku.',
    objectives: [
      'Trigger in NG+: choose "Contact Dr. Arecia".',
      'Harvest before each timed phase ends; the mission moves on when the countdown expires.',
      'Post-clear World Map Superboss: Clearing this mission + harvesting 500 Phantoma spawns The Nox Suzaku (Lv. 200) on the overworld.',
    ],
    tactics:
      'Against The Nox Suzaku (1,300 HP, Lv. 200): do NOT kill its shadow adds — instead let your active cadet die with Reraise (Anima Lantern / Phoenix Pinion / Undying Wish) to lure The Nox Suzaku out, then nuke it with Ultima! S-Rank drops Soul of Thamasa, Crystal Shard, or Juggernaut Badge (Finis).',
    sRank: {
      clearTime: 'Fixed', target: 45, casualties: 0,
      firstClear: [{ officer: 'Blizzard BOM-II + Auric Hourglass', agito: 'Opal Shield (Armory)', finis: 'Valkyries (Armory)' }],
      note: 'The two fixed-duration sections automatically earn an A for time. Harvest throughout both sections (up to 56 Phantoma) and keep your cadets alive.',
    },
    linkedEndgameIds: ['end-03'],
    linkedBestiaryIds: ['best-77'],
  },

  // =========================================================================
  // CHAPTER 7 — Fate of the Crystal: The Endless Battle
  // =========================================================================
  {
    id: 'step-25',
    chapter: 7,
    order: 25,
    kind: 'freetime',
    title: 'Chapter 7 — Free Time 1 (7d 12h · 96h)',
    freeTimeHours: 96,
    freeTimeLabel: '7d 12h (96h)',
    scopes: ['story', 'missable', 'endgame'],
    summary:
      'CRITICAL TIME BUDGET: Chapter 7 has 168 total hours (96h + 72h) and 12 Expert Trials (144h). Six FT1-exclusive trials across TWO Main Gate NPCs expire on Mission Day and take 72h — leaving 24h in FT1. Clear all 6 FT1 trials, recruit Naghi/Mutsuki/Ryid, and defer Kazusa Part 2 & Emina Sheera/Sheerga to Playthrough 2.',
    objectives: [
      'Clear all 6 FT1-ONLY Expert Trials (72h total) from BOTH Main Gate NPCs: The Retreat from Roshana (Blizzard RF-II — loot Tokito\'s Letter in the 2nd-to-last area!), Operation Sticky Fingers, Secret Agents Zero, Operation Dragon Slayer (RTS → Diabolos), Thwarting the Royal Ambush, and Wyverns in the Woods.',
      'Complete 3 full Class Zero recruitments: Naghi (Hallway → +10 AP all), Mutsuki (Hazardous Material: 1× Dark Matter from Roshana Lv. 50 Malboro → Seven in Central Command → +10 BOM/BOM-II power), and Ryid (Last Days of Lorica: Lorican Diary in Ultima Ground Zero Area 6 → Armory → +3 ATK all).',
      'Advance Quon (An Innocent Favor: 1× Jeweled Ring from Ch. 5 Mother Says II) and Carla Step 6 (Lounge — pay 100,000 Gil; 111,000 Gil total lent).',
      'Complete The Phantoma Menace VI (15× Mauve Phantoma → unique Thunder MIS spell), Lost in Translation (Arena 0h), and all 4 Moglin lectures (8h).',
      'Collect 7 crystals: Ehm (Cetme stairs), Theo (Cetme crevasse), Augusta (Roshana after Do unto Others), Caelan (Rama after Prevailing over Prejudice + 5× changing countersign), Tenebra (Roshana jutting land), Qun\'mi (Old Lorica outer ring), and Erragal (Ultima Ground Zero Area 9).',
      'Playthrough 2 Priority: Skip already-cleared FT1 trials to free 72+ hours for Kazusa Part 2 (Lab → Naghi Eyeball → Secret Agent Agito VI → 8 cadet scenes → Megalixir) and Emina Sheera/Sheerga (ID code 9716 + optional Tokito\'s Letter)!',
    ],
    tactics:
      'In Ultima Ground Zero (Lv. 72–73, reachable by land in Old Lorica), bring melee Breaksighters for the 3× magic-immune "The Lost" Freaks. Clearing 15 total missions across Story + Trials naturally unlocks Mission Master here.',
    linkedTrialIds: ['trial-09', 'trial-10', 'trial-11', 'trial-12', 'trial-13', 'trial-14'],
    linkedTaskIds: [
      'task-52',
      'task-53',
      'task-54',
      'task-55',
      'task-56',
      'task-57',
      'task-58',
      'task-59',
      'task-60',
      'task-61',
      'task-62',
      'task-63',
      'task-64',
    ],
    linkedLectureIds: [
      'lec-pt1-23',
      'lec-pt1-24',
      'lec-pt1-25',
      'lec-pt1-26',
      'lec-ng-23',
      'lec-ng-24',
      'lec-ng-25',
      'lec-ng-26',
    ],
    linkedRecruitIds: ['rec-01', 'rec-04', 'rec-05'],
    linkedCrystalIds: ['crys-10', 'crys-11', 'crys-12', 'crys-18', 'crys-32', 'crys-38', 'crys-41'],
    linkedEidolonIds: ['eid-16'],
    linkedEndgameIds: ['end-04', 'end-05'],
    linkedBestiaryIds: ['best-08', 'best-64'],
    linkedAchievementIds: ['ach-31'],
  },
  {
    id: 'step-26',
    chapter: 7,
    order: 26,
    kind: 'rts',
    title: "Mission 10 — The Kingdom's Final Hours (RTS)",
    recommendedLevel: 'Lv. 34',
    scopes: ['story'],
    summary:
      'Concordia makes its desperate final stand across Rilochy and Mahamayuri. Liberate Shakara and Rilochy, earn a guaranteed Growth Egg on Officer, and unlock the final open Free Time window.',
    objectives: [
      'Command the overworld offensive with a ranged specialist to capture Shakara, Rilochy, and Concordian strongholds.',
      'Defeat Tonogiri (Dracoknight) if encountered — the sole source of Argent Phantoma in the game.',
      'Clear on Officer for a guaranteed Growth Egg (2× EXP) and access to Shakara, Rilochy, Mahamayuri, and the Chapter 7 Free Time 2 trials.',
    ],
    tactics:
      'As with prior RTS operations, HD lets you replay this mission from the Title Screen anytime, but clearing it in-story opens Rilochy Province and Mahamayuri immediately for your pre-cutoff sweep.',
    sRank: {
      clearTime: '35:00', target: 9, casualties: 0,
      firstClear: [{ officer: 'Growth Egg', agito: 'Battery Barrier', finis: 'Master’s Mail' }],
      note: 'Follow Mog’s orders for the nine objectives instead of rushing the final stronghold. There is no Phantoma requirement.',
    },
    linkedBestiaryIds: ['best-29', 'best-34', 'best-36'],
  },
  {
    id: 'step-27',
    chapter: 7,
    order: 27,
    kind: 'freetime',
    title: 'Chapter 7 — Free Time 2: Final Open Break (5d 12h · 72h)',
    freeTimeHours: 72,
    freeTimeLabel: '5d 12h (72h)',
    scopes: ['story', 'missable', 'endgame'],
    warningBanner:
      'FINAL POINT OF NO RETURN NEXT: Starting Capturing the Imperial Capital permanently locks the overworld, towns, Airship Setzer, Chocobo Ranch, Arena, Moogles, and Moglin lectures for this playthrough! Complete all 12 Ch. 7-cutoff achievements, unlock Setzer (turning in Sakuya\'s Task BEFORE launching!), and finish Quon & Carla before departing.',
    summary:
      'The ultimate pre-cutoff wrap-up: unlock Airship Setzer via Operation Homecoming → Bazz → Silent Key, shoot down 50 airborne targets, finish the last six Expert Trials (72h if doing all six), complete Quon & Carla, claim Formal Attire, and sweep all remaining overworld/dungeon l\'Cie Crystals and Tower of Agito.',
    objectives: [
      'AIRSHIP SETZER EXACT ORDER: Clear Operation Homecoming (12h) → liberate Bazz → accept Sakuya\'s Rumble in the Ruins BEFORE entering Silent Key → kill Iron Giant, flip all 4 Dynamos, take Lost Tome & l\'Cie Satori\'s Crystal → return to Bazz and turn in Sakuya\'s Task (Growth Egg) BEFORE activating Setzer\'s flight deck console → launch Setzer (The Ark of Agito) and immediately shoot down 50 sky enemies (Master Marksman)!',
      'MISSABLE ORDER: Accept Secret Agent Agito VII (Crystarium) and capture 10 Imperial Troopers in East Nesher forests BEFORE clearing Colonel Faith\'s Last Stand!',
      'Clear the remaining 5 Expert Trials: The Climactic Clash at Azurr (RTS → Dwarf Golem + Azurr), Protecting the Defector, The Amiter Resistance (Aloud + Death SO via Setzer), Dominating the Dragon\'s Nest (Astaroth; Holy on Finis; 3 casualties allowed for S-Rank), and Colonel Faith\'s Last Stand.',
      'Finish final Class Zero recruitments: Quon (Hallway → +5 All Magic all) and Carla (Ready Room ×2 → 222,000 Gil + Sublimation Ring).',
      'Claim Formal Attire from Chancellor Chival VI (The Chancellor\'s Challenge — requires 20,000 lifetime SPP / Commander rank in HD), turn in Probing into the Past II (Lost Tome), and take remaining Moglin lectures (NG+ gives +5 Defense/Fire/Ice/Lightning Magic).',
      'Sweep all 16 Ch. 7 FT2 crystals: Shamhat (Rebuilt Iscah), Jogge (Bazz), Anatidus (Shakara Boom or Bust + 20 Hi-Potions), Daphnia (Rilochy 10×100 Gil), Albus (Amiter 99 Lesser Lopros + fog Tonberry — best in PT2), Aloe (Azurr Watchdog\'s Wish), Satori (Silent Key), Vesta (Mahamayuri), Wehrer (Azurr), Argenia (Rilochy), Rhiane (West Nesher), Jorug (East Nesher), plus 4 Setzer-only crystals: Siduri (Berith Desert), Enlil (Northern Valley), Nimrud (Valley of Monsters Area 6), and Tagisu (Tower of Agito Stair 3).',
      'Verify all 12 Ch. 7-cutoff trophies before leaving: 50 overworld wins + 5-battle chain, 30 captured & 100 hatched Chocobos, all 9 liberated Rubrum cities entered (McTighe, Aqvi, Corsi, Keziah, Mi-Go, Iscah, Rokol, Meroë, Toguagh), all 13 class Moogles, Secret Training, Setzer + 50 sky kills, plus optional Tower of Agito (Lv. 128 → Agito Insignia + Darksoul Swarm for Slayer\'s Spoils VII → Soul of Thamasa) and Atra\'s crystal turn-ins in Rebuilt Iscah.',
    ],
    tactics:
      'Tower of Agito (Eibon, Setzer required, fixed Lv. 128 Agito difficulty) has five 100-kill floors and a solo Cosmic Malboro boss. The inline Endgame Milestones dossier below includes its builds, all six chambers and the Darksoul Swarm chest. Save it and A Tonberry in Need for Playthrough 2 if underleveled in PT1.',
    linkedTrialIds: ['trial-15', 'trial-16', 'trial-17', 'trial-18', 'trial-19', 'trial-20'],
    linkedTaskIds: [
      'task-65',
      'task-66',
      'task-67',
      'task-68',
      'task-69',
      'task-70',
      'task-71',
      'task-72',
      'task-73',
      'task-74',
      'task-75',
      'task-76',
      'task-77',
    ],
    linkedLectureIds: [
      'lec-pt1-27',
      'lec-pt1-28',
      'lec-pt1-29',
      'lec-pt1-30',
      'lec-ng-27',
      'lec-ng-28',
      'lec-ng-29',
      'lec-ng-30',
    ],
    linkedRecruitIds: ['rec-02', 'rec-03'],
    linkedCrystalIds: [
      'crys-06',
      'crys-13',
      'crys-14',
      'crys-15',
      'crys-16',
      'crys-17',
      'crys-21',
      'crys-23',
      'crys-24',
      'crys-27',
      'crys-28',
      'crys-30',
      'crys-31',
      'crys-34',
      'crys-35',
      'crys-36',
    ],
    linkedEidolonIds: ['eid-15', 'eid-18'],
    linkedEndgameIds: ['end-01', 'end-02'],
    linkedBestiaryIds: ['best-18', 'best-36', 'best-57', 'best-63', 'best-66', 'best-71', 'best-72', 'best-76'],
    linkedAchievementIds: [
      'ach-10',
      'ach-11',
      'ach-12',
      'ach-27',
      'ach-28',
      'ach-35',
      'ach-36',
      'ach-38',
      'ach-40',
      'ach-44',
      'ach-47',
    ],
  },
  {
    id: 'step-28',
    chapter: 7,
    order: 28,
    kind: 'mission',
    title: 'Mission 11 — Capturing the Imperial Capital',
    recommendedLevel: 'Lv. 36',
    scopes: ['story', 'missable'],
    warningBanner:
      'POINT OF NO RETURN: Confirm every Chapter 7 overworld objective, town visit, Chocobo trophy, Setzer kill count, and Task turn-in is finished BEFORE beginning this deployment. Completing this mission commits your save directly into Chapter 8.',
    summary:
      'This is a single-room, one-on-one duel against General Qator Bashtar’s upgraded Gabriel (6,000 HP). Choose your duelist before entering; there are no patrols or Phantoma to collect.',
    objectives: [
      'Bring a fast ranged cadet such as King to track Gabriel and land repeated Breaksights.',
      'Clear on Officer to unlock Fire BOM-II and complete Chapter 7 (Conclusion to Combat).',
    ],
    sRank: {
      clearTime: '01:00', target: 0, casualties: 0,
      firstClear: [{ officer: 'Fire BOM-II + Luminous Robe', agito: 'Stabproof Shield (Armory)', finis: 'U2-Shock Damper (Armory)' }],
      note: 'Win the duel in a minute without dying. Gold Hairpin is a possible Finis S-Rank reward (25%), not a first-clear unlock. Do the five-minute no-magic order in a separate run from S-Rank.',
    },
    route: [
      {
        title: 'Gabriel · The entire mission',
        instructions: 'Keep it locked on and fire as it dashes around. Dodge left or right when it pauses to attack, then tag the brief yellow Breaksight after the swoop. A clean hit drops Gabriel to the ground; hit the quick follow-up windows before it gets up. Wind (×1.8) and Lightning (×1.5) are effective when its barrier is down; it is immune to Earth.',
        orders: [
          { objective: 'Land a Lightning-element hit with the active leader.', time: '0:15', effect: 'Freecast 0:15', reward: 'Thunderbolt Armlet' },
          { objective: 'Land an Ice-element hit with the active leader.', time: '0:15', effect: 'Freecast 0:15', reward: 'Arctic Armlet' },
          { objective: 'Do not use magic; Cater’s Magicite Pistol counts as magic for this order.', time: '5:00', effect: 'Aura 0:30', reward: 'Wildfire Spear (Nine)' },
          { objective: 'Land 30 hits with the active leader.', time: '5:00', effect: 'Endure 0:30', reward: 'Ribbon' },
          { objective: 'Land a Fire-element hit with the active leader.', time: '0:15', effect: 'Freecast 0:15', reward: 'Blaze Armlet' },
        ],
      },
    ],
    linkedBestiaryIds: ['best-19'],
    linkedAchievementIds: ['ach-08'],
  },
  {
    id: 'step-29',
    chapter: 7,
    order: 29,
    kind: 'code-crimson',
    title: "NG+ Code Crimson — Machina's Struggle",
    spoilerSafeTitle: 'NG+ Code Crimson — Chapter 7 Alternate Operation',
    recommendedLevel: 'Lv. 36 (Forced Solo Lead)',
    scopes: ['code-crimson', 'finis', 'endgame'],
    summary:
      'The final New Game+ Code Crimson replacement mission, replacing Capturing the Imperial Capital. Clearing this mission completes all six Code Crimson routes, unlocks Thunder BOM-II, and opens Playthrough 3 True Eight-Armed Gilgamesh.',
    objectives: [
      'Select the Code Crimson choice at the Chapter 7 final sortie (Playthrough 2+).',
      'Area 3 SO: Defeat the Golem to permanently unlock the Titan Eidolon.',
      'Defeat Gilgamesh here (Story encounter #3): clearing him 10 times via Title Screen replays awards one-time Genji Armor (Officer) and Genji Helm (Finis) — never sell them!',
    ],
    tactics:
      'Because Machina\'s Struggle takes place after the Chapter 7 overworld lockout, True Gilgamesh\'s world-map black Rift portals cannot be entered until Playthrough 3 (starting at Chapter 4 Free Time 2 in Old Lorica).',
    sRank: {
      clearTime: '15:00', target: 20, casualties: 0,
      firstClear: [{ officer: 'Thunder BOM-II + Auric Hourglass', agito: 'Gemini Ring (Armory)', finis: 'Dreadnaughts (Armory)' }],
      note: 'The forced solo leader can’t cast spells. Stick to the marked path and harvest the enemies on it; no detours are necessary for 20 Phantoma.',
    },
    route: [
      {
        title: 'Mandatory Crystal’s Focus Orders',
        instructions: 'Unequip your best accessories from the forced solo leader beforehand if you want them available for the rest of the roster in Chapter 8.',
        orders: [
          { objective: 'District 2701: Defeat the Golem.', time: '3:00', reward: 'Titan Eidolon' },
          { objective: 'District 2551: Defeat Adad.', time: '3:00', reward: 'Twin Lævateinns (Machina)' },
        ],
      },
    ],
    linkedEidolonIds: ['eid-14'],
    linkedBestiaryIds: ['best-38'],
  },

  // =========================================================================
  // CHAPTER 8 — Verdict: Finis
  // =========================================================================
  {
    id: 'step-30',
    chapter: 8,
    order: 30,
    kind: 'freetime',
    title: 'Chapter 8 — Final Preparations (0h Events)',
    freeTimeHours: 0,
    freeTimeLabel: '0h (Final Prep)',
    scopes: ['story', 'missable'],
    warningBanner:
      'TRUE HD PERMANENT RUBICUS MISSABLE WARNING: Before leaving Akademeia in Playthrough 1, you MUST watch all four 0-hour recruit farewell scenes (Quon & Carla in Crystarium; Ryid & Mutsuki in Central Command). In HD they remain viewable on PT1 even after recruiting them, but vanish permanently in New Game+ once recruitment carries over! Also stock healing items & Cure spells — Eidolons, Vermilion Bird, and natural HP recovery are disabled inside the final dungeon.',
    summary:
      'Speak with Celestia at the Entrance to unlock six 0-hour Akademeia farewell scenes, secure the four Playthrough 1-mandatory Rubicus Annals entries, and outfit every single Class Zero cadet for an attrition finale.',
    objectives: [
      'Collect the 11 Knowing Tags: 3 at Main Gate, 4 in the Fountain Courtyard (2 south, 1 west, 1 north), 2 at Airship Landing, and 2 in the Entrance. Collect the first nine BEFORE entering the academy doors, which lock behind you.',
      'After the Classroom Zero scenes, watch Sice and visit Aki & Fuyu by the fountain between the Central Command stairs at the Entrance. Their final chat gives up to 40,000 Gil, depending on the earlier chats you saw.',
      'Talk to Naghi in Central Command, the Dominion Tribune in Entrance, then Naghi again. Visit Queen in Classroom Zero to reach the Altocrystarium, then approach Celestia at the Entrance to open the remaining 0-hour scenes. Do not depart yet.',
      'MANDATORY PT1 RUBICUS SCENES (4× Megalixir): Speak with Quon ("Tempus Finis Hat Come") & Carla ("The Melancholy of Carla Ayatsugi") in the Crystarium, and Ryid ("A Test of Our Mettle") & Mutsuki ("Kablooey!") in Central Command.',
      'Watch Orderly in Central Command for an Elixir and the Rubicus Annals of Orience entry "Aria\'s Final Moment".',
      'Equip Cure/defensive spells, offensive elemental magic, Ribbons/status gear, and max out Potions, X-Potions, Remedies, Phoenix Downs, and Phoenix Pinions/Anima Lanterns across your roster.',
    ],
    tactics:
      'Unlike normal chapters, HP does not regenerate automatically inside Pandaemonium and Eidolons/Vermilion Bird are unavailable. Distribute strong accessories and healing spells across multiple cadets rather than stacking only one lead.',
    linkedCh8SceneIds: ['ch8-01', 'ch8-02', 'ch8-03', 'ch8-04'],
  },
  {
    id: 'step-31',
    chapter: 8,
    order: 31,
    kind: 'mission',
    title: 'Mission 12 — Invasion of the Rursus (Pandæmonium)',
    spoilerSafeTitle: 'Mission 12 — Final Dungeon Descent',
    recommendedLevel: 'Endgame (Special Scaling)',
    scopes: ['story', 'finis'],
    warningBanner:
      'ENDING ROUTE CHOICE: When prompted during the descent, choose "Remain Mortal" to stay on the true ending route (What Lies Beyond). Choosing "Become l\'Cie" diverts into the unwinnable alternate Game Over branch ("Chapter of Darkness") — it is NOT a second-playthrough secret ending.',
    summary:
      'Descend through Pandaemonium\'s shifting gauntlets and Crucibles, neutralize reviving Rursan Reavers by harvesting their Phantoma, and collect the final two l\'Cie Crystals in Area 34.',
    objectives: [
      'When presented with the fateful choice, select "Remain Mortal" to advance toward the true ending.',
      'Battle through the shifting chambers and Crucibles (also counts as Story Gilgamesh encounter #2 along the path).',
      'ALWAYS harvest Phantoma immediately after defeating a Rursan Reaver (1 or 2), or it revives within roughly a minute.',
      'In the Sanctuary of Descension (Area 34), inspect the crystals on the left three times to reveal the final two l\'Cie Crystal pickups (#42 and #43). Collect both before leaving.',
    ],
    tactics:
      'Rursan Reavers (2,750 / 3,750 HP) inflict Killsight status on hit and are immune to Stun, Death, and Killsight. Dodge deliberately, punish their generous 13–16% Breaksight windows, and harvest Phantoma immediately on defeat. Note: This final mission is NOT replayable from the Title Screen.',
    sRank: {
      clearTime: '45:00', target: 68, casualties: 24,
      firstClear: [{ officer: '3× Auric Hourglass', agito: 'Black Cowl', finis: 'Elementalist Ring' }],
      commonUnlock: 'Chapter of Truth (Rubicus Annals of Orience)',
      note: 'No Title Screen replay. Collect 68 Phantoma before the final boss; crystal-room chests containing Phantoma count, but the boss relay does not. The minimum 24 casualties are scripted. Avoid any extras, and assign only one cadet before the Spiral of Rebirth.',
    },
    route: FINAL_DUNGEON_ROUTE,
    linkedCrystalIds: ['crys-42', 'crys-43'],
    linkedBestiaryIds: ['best-72', 'best-78', 'best-79', 'best-80'],
  },
  {
    id: 'step-32',
    chapter: 8,
    order: 32,
    kind: 'finale',
    title: 'Finale — Consecrated Ground & Postgame 100% Roadmap',
    spoilerSafeTitle: 'Finale — Final Confrontation & Postgame Roadmap',
    recommendedLevel: 'Final Sequence',
    scopes: ['story', 'finis', 'endgame'],
    summary:
      'Face the final antagonist at Consecrated Ground to conclude the main campaign, unlock Finis difficulty and the Chapter of Truth Rubicus scene, and chart your New Game+ (Playthrough 2) and Playthrough 3 True 100% completion path.',
    objectives: [
      'Set up a fast physical ranged opener before the second phase. Use the fight guide below for the twelve-cadet Breaksight and Phantoma relay.',
      'Save your Clear Data to unlock What Lies Beyond (and Agito Achieved Platinum on PS4 once all 49 core objectives are done), open Finis difficulty (+50 levels, solo deployment, permanent enemy Rage), and view the newly unlocked "Chapter of Truth" entry in Rubicus → History.',
      'True 100% Postgame Path: Playthrough 2 clears all 6 Code Crimson missions, NG+ Moglin lectures, Akatoki Amethyst, Kazusa/Emina finales, Tower of Agito, Nox Suzaku, and 150,000 SPP Ultima; Playthrough 3 hunts True Eight-Armed Gilgamesh across Old Lorica/Azurr/Rilochy/Innsmouth for all 14 Ultimate Weapons; clearing every mission type on Finis unlocks l\'Cie Mode (2× damage, half damage taken, MP/AG regen).',
    ],
    tactics:
      'First Finis completion of the final mission awards Elementalist Ring. Remember that l\'Cie Mode requires clearing every mission on Finis (story, RTS, Expert Trials, prologue, and finale — rank does not matter) and cannot be toggled during RTS sorties.',
    route: [
      { title: 'The Rursan Arbiter · Phase 1 (scripted wipe)', instructions: 'Let the opening phase run until all twelve cadets fall. Make sure the LAST cadet to fall is a fast ranged attacker (King, Cater, Ace, or Trey), since that cadet deploys first in phase 2.' },
      { title: 'The Rursan Arbiter · Phase 2, cadets 1–6', instructions: 'Use physical attacks first: magic is reflected until six Phantoma are harvested. Open with King, Cater, Ace, or Trey, then use Jack and Nine when you run out of fast ranged attackers. Dodge sideways when the central enemy descends for the linear shockwave, then hit the yellow Breaksight. A second window opens during the thunderstorm, when the arms flank the arena and the target appears in the center.' },
      { title: 'The Rursan Arbiter · Phase 2, cadets 7–12', instructions: 'After each Breaksight, lock onto the fallen body part and harvest its red Phantoma. Your HP cannot drop below 1 before harvesting; once you do, the cadet falls and the next takes over. After the sixth harvest, use Thunder SHG on Deuce or slower melee cadets to land quick Breaksights. The last cadet must chain several Breaksights into a red Killsight before the final harvest.' },
    ],
    linkedEndgameIds: ['end-08'],
    linkedBestiaryIds: ['best-81'],
    linkedAchievementIds: ['ach-09', 'ach-01'],
  },
];
