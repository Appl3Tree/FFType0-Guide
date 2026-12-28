import type { BestiaryCategory, BestiaryEntry } from '../types/guide';

export interface OptionalDungeonSummary {
  id: string;
  name: string;
  region: string;
  recommendedLevel: string;
  accessRequirement: string;
  notableEnemies: string;
  keyRewards: string;
  tactics: string;
}

export const BESTIARY_CATEGORY_ORDER: readonly BestiaryCategory[] = [
  'Militesi Infantry',
  'Militesi Magitek Armor',
  'Concordia & Draconic',
  'Dominion & Constructs',
  'Wild Beasts & Elementals',
  'Apex Monsters',
  'Superboss & Rursus',
  'Historical Personae (Lookup Only)',
];

// Exact 81 tracked Rubicus Enemy Compendium entries (best-01..best-81)
// plus 3 Historical Personae lookup-only boss entries (persona-01..persona-03) = 84 total.
export const RUBICUS_BESTIARY: BestiaryEntry[] = [
  // =========================================================================
  // 1. MILITESI INFANTRY & ENHANCED (10 entries: best-01..best-10)
  // =========================================================================
  {
    id: 'best-01',
    rubicusNumber: 1,
    name: 'Imperial Trooper',
    variants: 'Straggler',
    category: 'Militesi Infantry',
    locations:
      'Militesi missions across Chapters 1–7, Akademeia Arena, and Rubrum, North Togoreth, Iscah, Meroë, Cetme, and East Nesher world-map encounters.',
    affinities: 'Standard infantry profile; takes full physical and elemental damage.',
    statusImmunities: 'Susceptible to standard combat ailments and Killsight instant defeat.',
    sightWindow: 'Frequent Killsight flashes just before firing bursts and during reloads.',
    dropsAndPhantoma:
      'Militesi drops (Combat Ration, Fortified Ration, First Aid Kit, Strength/Support Serum); Generic Phantoma scaled by mission difficulty.',
    tactics:
      'Target the squad Imperial Officer first to force surviving Troopers to surrender for bonus items and easy Phantoma. Required for Monster Pursuit III, Stamp Out the Stragglers, and missable Secret Agent Agito capture Tasks.',
  },
  {
    id: 'best-02',
    rubicusNumber: 2,
    name: 'Supersoldier',
    variants: 'Imperial Commander, Col. Buchanan, Piett',
    category: 'Militesi Infantry',
    locations:
      'Militesi story missions, Expert Trials, and Iscah plains (2× Imperial Commanders required for Iscah’s missable The People’s Hero Task).',
    affinities: 'Standard enhanced-infantry profile; takes reliable physical and elemental damage.',
    statusImmunities: 'Higher durability than standard Troopers; elite variants resist stagger.',
    sightWindow: 'Breaksight and Killsight windows open at the end of melee lunges and heavy shots.',
    dropsAndPhantoma:
      'Militesi rations and serums; Generic or High-Level Phantoma depending on mission tier.',
    tactics:
      'Maintain mid-range spacing or dodge through their rush combo to punish the recovery Breaksight. Clear Iscah’s Imperial Commanders before advancing Chapter 3 so Iscah can rebuild.',
  },
  {
    id: 'best-03',
    rubicusNumber: 3,
    name: 'Imperial Officer',
    category: 'Militesi Infantry',
    locations:
      'Commanding Militesi squads in Chapters 1–7 missions, RTS town invasions, and world-map imperial camps.',
    affinities: 'Standard infantry profile; vulnerable to focused ranged or elemental bursts.',
    statusImmunities: 'Vulnerable to Killsight and Breaksight.',
    sightWindow: 'Opens Killsight while issuing squad orders or aiming sidearm shots.',
    dropsAndPhantoma:
      'Militesi recovery and serum drops; defeating an Officer causes subordinate soldiers to surrender for extra items and Phantoma.',
    tactics:
      'Always prioritize the Officer (marked with a leader badge) before wiping the rest of the room to trigger instant surrenders and speed up mission clear times.',
  },
  {
    id: 'best-04',
    rubicusNumber: 4,
    name: 'Heavy Gunner',
    variants: '2nd Lt. Mauritz',
    category: 'Militesi Infantry',
    locations:
      'Militesi stronghold missions from Chapter 2 onward (The Capture of Togoreth Stronghold, The Infiltration of Iscah, Capturing the Imperial Capital).',
    affinities: 'Armored infantry profile; elemental spells and rear strikes bypass frontal suppression.',
    statusImmunities: 'Resistant to frontal flinching while braced.',
    sightWindow: 'Reliable Killsight and Breaksight openings right after sustained gunfire pauses.',
    dropsAndPhantoma:
      'Militesi Combat/Fortified Rations and serums; Generic Phantoma by mission difficulty.',
    tactics:
      'Flank laterally or use ranged cadets (Ace, King, Trey) to stay out of the cone of fire, then punish during weapon cooldown.',
  },
  {
    id: 'best-05',
    rubicusNumber: 5,
    name: 'RPG-155 Gunner',
    category: 'Militesi Infantry',
    locations:
      'Militesi missions and garrisons (The Akademeia Liberation, The Capture of Togoreth Stronghold, Operation MA Demolition, Capturing the Imperial Capital).',
    affinities: 'Standard infantry profile; drops rapidly to quick ranged or elemental attacks.',
    statusImmunities: 'Vulnerable to Killsight, knockback, and stagger.',
    sightWindow: 'Long Killsight window while crouching to aim and fire the rocket launcher.',
    dropsAndPhantoma: 'Militesi rations and serums; Generic Phantoma.',
    tactics:
      'Watch the red laser/aiming stance and dodge laterally as the warhead fires, or interrupt immediately with a ranged Killsight before launch.',
  },
  {
    id: 'best-06',
    rubicusNumber: 6,
    name: 'Shock Trooper',
    category: 'Militesi Infantry',
    locations:
      'Mid-to-late Militesi missions (Operation MA Demolition, Escaping the Imperial Capital, The Clash on Big Bridge, Capturing the Imperial Capital).',
    affinities: 'Standard enhanced-infantry profile; weak to sustained crowd control and AoE magic.',
    statusImmunities: 'Vulnerable to Breaksight, Killsight, and Stun.',
    sightWindow: 'Flashes Breaksight/Killsight during close-quarters rush finishers.',
    dropsAndPhantoma: 'Militesi serums and rations; Generic Phantoma.',
    tactics:
      'Close-range specialists that swarm quickly—use BOM-II spells, Seven’s Whipblade, or Cinque’s Earthquake to break their advance.',
  },
  {
    id: 'best-07',
    rubicusNumber: 7,
    name: 'Sniper',
    category: 'Militesi Infantry',
    locations:
      'New Game+ Chapter 3 Code Crimson mission (A Fog-Laden Foray) — primary Rubicus source.',
    affinities: 'Low-durability infantry profile; falls quickly once reached or targeted.',
    statusImmunities: 'Vulnerable to Killsight and standard ailments.',
    sightWindow: 'Killsight flashes while lining up long-range rifle shots.',
    dropsAndPhantoma: 'Militesi consumables; Generic Phantoma.',
    tactics:
      'Easy to miss on Playthrough 1 because it belongs to the NG+ Code Crimson route. Track sightlines through the fog, use cover, and counter-snipe with Trey, King, or Cater.',
  },
  {
    id: 'best-08',
    rubicusNumber: 8,
    name: 'Freak',
    variants: 'Supersoldier Akkad, The Lost',
    category: 'Militesi Infantry',
    locations:
      'Chapter 4 (Escaping the Imperial Capital — Supersoldier Akkad) and Chapter 7 optional dungeon Ultima Ground Zero (3× Lv. 73 The Lost).',
    baseHp: '8,000 (Freak) / 20,000 (Supersoldier Akkad)',
    affinities: 'Immune to ALL Elements; resists Ballistic damage (×0.3).',
    statusImmunities: 'Killsight resistance 200; immune to elemental magic damage.',
    sightWindow: 'Breaksight deals 1–6% HP per strike; opens after wild lunge and claw combos.',
    dropsAndPhantoma: 'Generic / High-Level Tier 1–3 Phantoma.',
    tactics:
      'Magic is completely useless and firearms deal heavily reduced damage. Bring melee Breaksight specialists (Jack, Nine, Eight) and patiently counter every Breaksight opening.',
    isBoss: true,
  },
  {
    id: 'best-09',
    rubicusNumber: 9,
    name: 'Militesi Coeurl',
    category: 'Militesi Infantry',
    locations:
      'Early-to-mid Militesi deployments (The Akademeia Liberation, The Cadets’ First Deployment, The Capture of Togoreth Stronghold, The Infiltration of Iscah).',
    affinities: 'Standard beast-unit profile; takes reliable physical and elemental hits.',
    statusImmunities: 'Vulnerable to Killsight and Breaksight.',
    sightWindow: 'Flashes Killsight right before pounce strikes and whisker discharges.',
    dropsAndPhantoma: 'Militesi drops; Generic Phantoma.',
    tactics:
      'Stay mobile to avoid leaping pounces and punish immediately with fast Killsights from Ace, King, or Jack.',
  },
  {
    id: 'best-10',
    rubicusNumber: 10,
    name: 'Airborne Trooper',
    category: 'Militesi Infantry',
    locations:
      'Mid-to-late Militesi operations (Operation MA Demolition, The Clash on Big Bridge, Capturing the Imperial Capital) and Setzer aerial encounters.',
    affinities: 'Standard infantry profile; airborne positioning favors ranged cadets and magic.',
    statusImmunities: 'Vulnerable to Killsight and stagger that grounds them.',
    sightWindow: 'Opens Killsight while hovering to aim or diving toward the squad.',
    dropsAndPhantoma: 'Militesi rations/serums; Generic Phantoma.',
    tactics:
      'Keep at least one ranged cadet (King, Trey, Ace, Cater) or lock-on RF/MIS magic active to shoot Airborne Troopers out of the sky cleanly.',
  },

  // =========================================================================
  // 2. MILITESI MAGITEK ARMOR & MACHINES (18 entries: best-11..best-28)
  // =========================================================================
  {
    id: 'best-11',
    rubicusNumber: 11,
    name: 'Nymurod',
    category: 'Militesi Magitek Armor',
    locations:
      'Early Militesi missions (The Akademeia Liberation, The Cadets’ First Deployment, Operation Reconquista, The Capture of Togoreth Stronghold).',
    affinities: 'Standard light Magitek Armor; Lightning magic is consistently effective against imperial machinery.',
    statusImmunities: 'Mechanical chassis; resistant to casual flinching outside sight hits.',
    sightWindow: 'Clear Breaksight and Killsight flashes after cannon windups and charge swings.',
    dropsAndPhantoma: 'Militesi supplies; Generic Phantoma.',
    tactics:
      'Circle-strafe out of its frontal firing arc and trigger Killsight right after its melee or cannon telegraph.',
  },
  {
    id: 'best-12',
    rubicusNumber: 12,
    name: 'Striker',
    category: 'Militesi Magitek Armor',
    locations:
      'Rubrum and Eibon world-map forests (required for Secret Agent Agito and Monster Pursuit V Tasks) plus early-to-mid Militesi missions.',
    affinities: 'Light Magitek walker; susceptible to Lightning spells and fast Breaksights.',
    statusImmunities: 'Mechanical unit; vulnerable to Breaksight and Killsight.',
    sightWindow: 'Flashes Breaksight/Killsight during rush charges and cannon volleys.',
    dropsAndPhantoma: 'Militesi items; Generic Phantoma.',
    tactics:
      'Dodge perpendicular to its dash trajectory, then punish its skid recovery with a clean sight strike.',
  },
  {
    id: 'best-13',
    rubicusNumber: 13,
    name: 'Warrior',
    variants: '2nd Lt. Achman',
    category: 'Militesi Magitek Armor',
    locations:
      'Militesi stronghold missions (The Capture of Togoreth Stronghold, The Infiltration of Iscah, Operation MA Demolition).',
    affinities: 'Medium Magitek Armor; Lightning spells and Breaksights punch through its armor.',
    statusImmunities: 'Mechanical resistance to minor stagger.',
    sightWindow: 'Breaksight opens reliably after heavy melee swings and charge attacks.',
    dropsAndPhantoma: 'Militesi rations/serums; Generic Phantoma.',
    tactics:
      'Bait its close-range strike, roll past its flank, and capitalize on the post-swing Breaksight window.',
  },
  {
    id: 'best-14',
    rubicusNumber: 14,
    name: 'Prometheus',
    variants: 'Lt. Hamilton',
    category: 'Militesi Magitek Armor',
    locations:
      'Militesi heavy defense zones (The Infiltration of Iscah, Operation MA Demolition, Escaping the Imperial Capital, Expert Trials).',
    affinities: 'Armored Magitek frame; Lightning spells and high-impact Breaksights excel.',
    statusImmunities: 'Mechanical chassis resists casual interruption.',
    sightWindow: 'Opens Breaksight after flamethrower/beam sweeps and stomp recoveries.',
    dropsAndPhantoma: 'Militesi supplies; Generic or High-Level Phantoma.',
    tactics:
      'Stay outside its frontal sweep arc and punish every weapon recovery with ranged Breaksights or Thunder BOM-II.',
  },
  {
    id: 'best-15',
    rubicusNumber: 15,
    name: 'Striker Transport',
    category: 'Militesi Magitek Armor',
    locations:
      'Militesi reinforcement and depot missions (The Cadets’ First Deployment, The Infiltration of Iscah, Operation MA Demolition, Capturing the Imperial Capital).',
    affinities: 'Mechanized support unit; Lightning and AoE spells dismantle it quickly.',
    statusImmunities: 'Mechanical unit; immune to casual knockback.',
    sightWindow: 'Exposes Breaksight while deploying troops or turning.',
    dropsAndPhantoma: 'Militesi rations; Generic Phantoma.',
    tactics:
      'Destroy Striker Transports promptly so they stop reinforcing the sector with fresh infantry waves.',
  },
  {
    id: 'best-16',
    rubicusNumber: 16,
    name: 'Colossus',
    variants: 'Maj. Odilon, Campini Squad',
    category: 'Militesi Magitek Armor',
    locations:
      'Heavy Militesi missions (The Capture of Togoreth Stronghold, The Clash on Big Bridge — 2 Colossi SO unlocks Thunder MIS-II, Capturing the Imperial Capital) and Bazz approach.',
    affinities: 'Heavy Magitek Armor; Lightning spells and Breaksight chains cut through high defense.',
    statusImmunities: 'Heavy mechanical frame; resists knockback and casual flinch.',
    sightWindow: 'Consistent Breaksight windows after wide slams and shoulder-cannon volleys.',
    dropsAndPhantoma: 'Militesi supplies; High-Level Phantoma in late missions.',
    tactics:
      'Do not trade blows up close—dodge its sweeping slams and punish each recovery Breaksight. Watch for the Big Bridge Special Order requiring two Colossus defeats.',
  },
  {
    id: 'best-17',
    rubicusNumber: 17,
    name: 'Helldiver',
    category: 'Militesi Magitek Armor',
    locations:
      'Aerial Militesi engagements (Operation MA Demolition, The Clash on Big Bridge, Capturing the Imperial Capital) and Setzer airspace.',
    affinities: 'Airborne Magitek craft; ranged cadets and Lightning spells deal decisive damage.',
    statusImmunities: 'Mechanical aircraft; cannot be tripped by ground-only melee.',
    sightWindow: 'Flashes Breaksight/Killsight during strafing runs and hovering missile locks.',
    dropsAndPhantoma: 'Militesi supplies; Generic Phantoma.',
    tactics:
      'Deploy King, Trey, Ace, or Cater and track its strafing dives to intercept the mid-air sight window.',
  },
  {
    id: 'best-18',
    rubicusNumber: 18,
    name: 'Blackburn',
    variants: 'Colonel Faith',
    category: 'Militesi Magitek Armor',
    locations:
      'Chapter 5 Expert Trial (Colonel Faith’s Revolt) and Chapter 7 Expert Trial (Colonel Faith’s Last Stand).',
    affinities: 'Custom command Magitek Armor; prioritize Breaksight strikes and Lightning bursts.',
    statusImmunities: 'Boss mechanical chassis; immune to Killsight.',
    sightWindow: 'Breaksight appears cleanly after charging thrusts and heavy cannon volleys.',
    dropsAndPhantoma:
      'Mission clear rewards: Troll / Neo Bahamut / Meteor (Colonel Faith’s Revolt) and Aegis Veritas / Warrior Ring / Aegis Magnum (Colonel Faith’s Last Stand).',
    tactics:
      'Keep moving to avoid Colonel Faith’s high-speed dashes and suppressive barrages; chain Breaksights with a ranged cadet or Jack’s Tranquility.',
    isBoss: true,
  },
  {
    id: 'best-19',
    rubicusNumber: 19,
    name: 'Gabriel',
    variants: 'General Qator Bashtar',
    category: 'Militesi Magitek Armor',
    locations:
      'Chapter 2 (The Capture of Togoreth Stronghold) and Chapter 7 (Capturing the Imperial Capital).',
    baseHp: '3,500 (Togoreth) / 6,000 (Imperial Capital)',
    affinities: 'Weak to Wind (×1.8) and Lightning (×1.5); immune to Earth.',
    statusImmunities: 'Status Immune; Killsight Immune.',
    sightWindow: 'Breaksight deals 3–6% HP; opens after aerial dashes and barrage attacks.',
    dropsAndPhantoma: 'None (story boss encounter).',
    tactics:
      'Ranged cadets excel at tracking Gabriel’s aerial movement. During magic-barrier phases, switch immediately to physical and Breaksight hits until the barrier drops.',
    isBoss: true,
  },
  {
    id: 'best-20',
    rubicusNumber: 20,
    name: 'Gabriel (Omega Model)',
    variants: 'Unidentified MA',
    category: 'Militesi Magitek Armor',
    locations:
      'New Game+ Chapter 6 Code Crimson mission (The Last Line of Defense) and late Imperial defense encounters.',
    affinities: 'Upgraded aerial Magitek Armor; Lightning and high-accuracy Breaksights remain reliable.',
    statusImmunities: 'Boss chassis; immune to Killsight and standard debilitating ailments.',
    sightWindow: 'Brief Breaksight windows after high-velocity dives and sweeping cannon bursts.',
    dropsAndPhantoma: 'Story/mission boss; awards mission clear progression.',
    tactics:
      'Treat it as an accelerated Gabriel duel: maintain constant lateral movement, avoid standing beneath aerial dives, and punish every Breaksight flash with ranged lock-on.',
    isBoss: true,
  },
  {
    id: 'best-21',
    rubicusNumber: 21,
    name: 'Vajra',
    category: 'Militesi Magitek Armor',
    locations: 'Chapter 4 (Escaping the Imperial Capital).',
    baseHp: '6,000',
    affinities:
      'Weak to Lightning (×1.25) and Impact (×1.25); resists other damage types (×0.75).',
    statusImmunities: 'Boss chassis; Killsight Immune.',
    sightWindow: 'Breaksight deals 5% HP; opens after sweeping plasma arcs and charge rushes.',
    dropsAndPhantoma: 'None (story boss encounter).',
    tactics:
      'Dodge perpendicular to its sweeping plasma and heavy charge, then punish its Breaksight with Impact melee (Cinque, Eight) or Lightning magic.',
    isBoss: true,
  },
  {
    id: 'best-22',
    rubicusNumber: 22,
    name: 'Dáinsleif',
    category: 'Militesi Magitek Armor',
    locations: 'Chapter 1 (The Akademeia Liberation).',
    baseHp: '4,500',
    affinities: 'Weak to Lightning (×1.5).',
    statusImmunities: 'Status Immune; Killsight Immune.',
    sightWindow: 'Breaksight deals 9–13% HP; exposes after charge lunges and beam attacks.',
    dropsAndPhantoma: 'None (Chapter 1 boss encounter).',
    tactics:
      'Opening chapter boss designed around sight mechanics: strafe around its linear beam and rush attacks, then strike every Breaksight with Ace, Nine, or Queen’s Thunder SHG.',
    isBoss: true,
  },
  {
    id: 'best-23',
    rubicusNumber: 23,
    name: 'Balmung',
    category: 'Militesi Magitek Armor',
    locations:
      'Chapter 6 (The Clash on Big Bridge) and New Game+ Chapter 3 Code Crimson (A Fog-Laden Foray).',
    baseHp: '2,750',
    affinities: 'Weak to Lightning (×1.5).',
    statusImmunities: 'Status Immune; Killsight Immune.',
    sightWindow: 'Breaksight deals 6% HP; opens reliably after heavy ground slams.',
    dropsAndPhantoma: 'High-Level Tier 2–4 Phantoma.',
    tactics:
      'Heavily armored Magitek walker—bait its ground slam, dodge clear of the shockwave, and punish the Breaksight with Lightning spells.',
    isBoss: true,
  },
  {
    id: 'best-24',
    rubicusNumber: 24,
    name: 'Brionac',
    category: 'Militesi Magitek Armor',
    locations: 'Chapter 3 (Operation MA Demolition).',
    baseHp: '2,750',
    affinities: 'Weak to Fire, Ice, and Lightning (×2.0).',
    statusImmunities: 'Status Immune; Killsight Immune.',
    sightWindow: 'Breaksight deals 3% HP; thrown Magitek Armor wrecks expose Killsight for reflection.',
    dropsAndPhantoma:
      'Special Order (defeat in under 5:00) unlocks the Rubicante Eidolon.',
    tactics:
      'Deploy a solo ranged cadet, duck into the entryway alcove during sweeping attacks, and hit Killsight on thrown MAs to hurl them back for massive damage.',
    isBoss: true,
  },
  {
    id: 'best-25',
    rubicusNumber: 25,
    name: 'Martinet',
    category: 'Militesi Magitek Armor',
    locations:
      'Militesi defense corridors and RTS invasions (The Capture of Togoreth Stronghold, Operation MA Demolition, Expelling the Empire).',
    affinities: 'Automated gun-turret platform; Lightning spells and ranged shots dismantle it cleanly.',
    statusImmunities: 'Stationary/automated mechanical chassis.',
    sightWindow: 'Flashes Breaksight/Killsight during firing cycles.',
    dropsAndPhantoma: 'Militesi consumables; Generic Phantoma.',
    tactics:
      'Use obstacles or rapid lateral dodges to close past its firing lane, or pick it off safely from afar with Trey, King, or RF/ROK magic.',
  },
  {
    id: 'best-26',
    rubicusNumber: 26,
    name: 'Panjandrum',
    category: 'Militesi Magitek Armor',
    locations:
      'Mechanized Militesi missions (Operation MA Demolition, Escaping the Imperial Capital, The Clash on Big Bridge).',
    affinities: 'Rolling explosive drone; fast ranged hits and Lightning magic destroy it before impact.',
    statusImmunities: 'Mechanical chassis.',
    sightWindow: 'Opens Killsight while charging along its roll line.',
    dropsAndPhantoma: 'Militesi items; Generic Phantoma.',
    tactics:
      'Do not try to block its charge head-on—dodge laterally and snipe its Killsight before it detonates near the party.',
  },
  {
    id: 'best-27',
    rubicusNumber: 27,
    name: 'Nomad',
    category: 'Militesi Magitek Armor',
    locations:
      'Militesi field garrisons (The Infiltration of Iscah, Operation MA Demolition, Capturing the Imperial Capital).',
    affinities: 'Armored turret/support vehicle; vulnerable to Lightning and ranged Breaksights.',
    statusImmunities: 'Mechanical resistance to knockback.',
    sightWindow: 'Exposes Breaksight between salvo volleys.',
    dropsAndPhantoma: 'Militesi supplies; Generic Phantoma.',
    tactics:
      'Stay mobile between cannon volleys and punish from long range or behind cover.',
  },
  {
    id: 'best-28',
    rubicusNumber: 28,
    name: 'Mid-sized Carrier',
    category: 'Militesi Magitek Armor',
    locations:
      'Militesi airfields and transport zones (The Akademeia Liberation, Escaping the Imperial Capital — Carrier SO unlocks Blizzard ROK-II, Capturing the Imperial Capital).',
    affinities: 'Large mechanical transport; takes steady damage from Lightning and AoE magic.',
    statusImmunities: 'Heavy mechanical hull; immune to stagger and standard ailments.',
    sightWindow: 'Exposes Breaksight windows while deploying cargo or firing defense turrets.',
    dropsAndPhantoma: 'Militesi items; Generic Phantoma.',
    tactics:
      'Watch for the Chapter 4 Escaping the Imperial Capital Special Order targeting the Carrier to permanently unlock Blizzard ROK-II.',
  },

  // =========================================================================
  // 3. CONCORDIA & DRACONIC FORCES (8 entries: best-29..best-36)
  // =========================================================================
  {
    id: 'best-29',
    rubicusNumber: 29,
    name: 'Dracoknight',
    variants: 'Coastal Warden, Tonogiri',
    category: 'Concordia & Draconic',
    locations:
      'Chapter 5 (The Battle of Judecca), Chapter 7 (The Kingdom’s Final Hours — Tonogiri), Innsmouth Coast (Coastal Warden for Toguagh’s missable Buzzkill on the Beach Task), and Concordia Expert Trials.',
    affinities: 'Balanced Concordian lancer profile; vulnerable to timed Breaksight counters.',
    statusImmunities: 'Agile elite infantry; vulnerable to Breaksight and Killsight.',
    sightWindow: 'Flashes Breaksight/Killsight at the end of spear thrusts and leaping plunges.',
    dropsAndPhantoma:
      'Surrender rewards: Aes, Argentum, and Aurum Medica (plus Ice/Defense Magic Enhancers); Tonogiri in Chapter 7-1 is the sole source of Argent Phantoma.',
    tactics:
      'Accept Toguagh’s Buzzkill on the Beach Task before slaying the Innsmouth Coast Coastal Warden—it spawns only once per playthrough. Dodge spear dives cleanly and counter immediately.',
  },
  {
    id: 'best-30',
    rubicusNumber: 30,
    name: 'Wingvern',
    category: 'Concordia & Draconic',
    locations:
      'Concordian sorties (The Reclamation of Eibon, The Battle of Judecca, The Kingdom’s Final Hours, Wyverns in the Woods).',
    affinities: 'Airborne draconic unit; ranged weapons and lock-on spells counter its flight.',
    statusImmunities: 'Airborne mobility avoids ground-only swings.',
    sightWindow: 'Opens Killsight/Breaksight during swooping dives and breath windups.',
    dropsAndPhantoma: 'Surrender rewards: Aes, Argentum, and Aurum Medica; Generic Phantoma.',
    tactics:
      'Track swoops with Ace, King, Trey, or RF/MIS spells to snap its Killsight mid-dive.',
  },
  {
    id: 'best-31',
    rubicusNumber: 31,
    name: 'Skyvern',
    variants: 'Lesser Lopros',
    category: 'Concordia & Draconic',
    locations:
      'Concordia missions (The Battle of Judecca, The Kingdom’s Final Hours, Dominating the Dragon’s Nest) and Dragon Sanctuary world map (99× Lv. 72 Lesser Lopros for Amiter’s A Tonberry in Need Task).',
    affinities: 'Draconic flyer; ranged cadets and BOM-II / MIS spells handle flocks efficiently.',
    statusImmunities: 'Airborne draconic unit.',
    sightWindow: 'Flashes Breaksight/Killsight right before breath attacks and dive strikes.',
    dropsAndPhantoma:
      'Surrender rewards: Aes, Argentum, and Aurum Medica; Lesser Lopros kill drops: Dragon Fang (Quick + Freecast), Beast Flesh, Beast Horn; Generic/High-Level Phantoma.',
    tactics:
      'When grinding 99 Lesser Lopros in Dragon Sanctuary for Amiter’s Task and l’Cie Albus’s Crystal, equip BOM-II spells or fast ranged cadets to clear respawning packs swiftly.',
  },
  {
    id: 'best-32',
    rubicusNumber: 32,
    name: 'Diepvern',
    variants: 'Mikazuchi',
    category: 'Concordia & Draconic',
    locations:
      'Chapter 5 (The Battle of Judecca Area 5 — Mikazuchi SO unlocks Vulcan), NG+ Chapter 5 Code Crimson (Operation Vulturnus Area 11 — 3,500 DMG SO unlocks Balberith), and Chapter 7 Expert Trial (The Amiter Resistance Area 4 — SO unlocks Death).',
    affinities: 'Heavy Concordian dragon; sustained Breaksights and charged spells break its guard.',
    statusImmunities: 'Elite draconic chassis; resistant to casual flinching.',
    sightWindow: 'Opens Breaksight after breath volleys and sweeping tail/wing dives.',
    dropsAndPhantoma: 'High-Level Phantoma; multiple mission SO rewards (Vulcan, Balberith, Death).',
    tactics:
      'Three major unlocks (Vulcan, Balberith, Death) depend on Diepvern Special Orders—bring a high-burst ranged or magic cadet and prioritize SO conditions when it appears.',
  },
  {
    id: 'best-33',
    rubicusNumber: 33,
    name: 'Brontovern',
    variants: 'Gouten',
    category: 'Concordia & Draconic',
    locations:
      'Concordian missions and Dragon Sanctuary Expert Trials (The Battle of Judecca, Operation Dragon Slayer, The Amiter Resistance, Dominating the Dragon’s Nest).',
    affinities: 'Heavy armored dragon; punish Breaksights and keep moving during breath attacks.',
    statusImmunities: 'Heavy draconic poise resists light stagger.',
    sightWindow: 'Clear Breaksight flash during breath windups and diving slams.',
    dropsAndPhantoma: 'High-Level Phantoma.',
    tactics:
      'Watch its aerial ascent and roll away from shockwave landings before countering with ranged shots or charged magic.',
  },
  {
    id: 'best-34',
    rubicusNumber: 34,
    name: 'Flyvern',
    variants: 'Sanzashi, Konoha, Kaze / Zenn',
    category: 'Concordia & Draconic',
    locations:
      'Concordian air raids and RTS operations (The Reclamation of Eibon, The Battle of Judecca, The Kingdom’s Final Hours, Operation Dragon Slayer).',
    affinities: 'Fast aerial scout dragon; falls quickly to homing cards, bows, and RF magic.',
    statusImmunities: 'High aerial evasion against slow melee.',
    sightWindow: 'Brief Killsight flash during swooping passes.',
    dropsAndPhantoma: 'Generic Phantoma.',
    tactics:
      'Use Trey’s charged arrows, King’s rapid fire, or Ace’s homing cards to pick off fast-moving Flyverns cleanly.',
  },
  {
    id: 'best-35',
    rubicusNumber: 35,
    name: 'Shinryu Celestia',
    category: 'Concordia & Draconic',
    locations: 'Chapter 5 (The Battle of Judecca).',
    baseHp: '20,000',
    affinities: 'Neutral to all elements; resists Ballistic (×0.5) and Melee (×0.7).',
    statusImmunities: 'Status Immune (Poison resistance 50); Killsight Immune.',
    sightWindow: 'Breaksight deals 1% HP and halts movement for heavy follow-ups.',
    dropsAndPhantoma:
      'Full party wipe triggers scripted Bahamut ZERO summon (clearing on Officer unlocks Fire MIS); solo-kill Special Order awards Venom Bow.',
    tactics:
      'Watch her glowing red eyes in the dark arena to read incoming lunges, dodge alternating fireball and lightning volleys, and land Breaksights to pin her in place for Megaflare or Ultima.',
    isBoss: true,
  },
  {
    id: 'best-36',
    rubicusNumber: 36,
    name: 'Dracobaltian',
    category: 'Concordia & Draconic',
    locations:
      'Chapter 7 Concordian endgame operations (Dominating the Dragon’s Nest, The Kingdom’s Final Hours / Operation Dragon Slayer).',
    affinities: 'Apex Concordian dragon; high magic and Breaksight strikes are most reliable.',
    statusImmunities: 'Boss draconic unit; immune to Killsight and standard ailments.',
    sightWindow: 'Breaksight appears after breath sweeps and massive physical charges.',
    dropsAndPhantoma:
      'High-tier mission rewards (Dominating the Dragon’s Nest awards Astaroth on Officer, Diamond Shield on Agito, Holy on Finis, and Soul of Thamasa Finis S-Rank).',
    tactics:
      'Keep Reraise active via Anima Lanterns or Rem’s Undying Wish on higher difficulties, dodge breath sweeps laterally, and burn it down with charged BOM-II or Ultima.',
    isBoss: true,
  },

  // =========================================================================
  // 4. DOMINION / CONSTRUCTS (2 entries: best-37..best-38)
  // =========================================================================
  {
    id: 'best-37',
    rubicusNumber: 37,
    name: 'Channelgate',
    category: 'Dominion & Constructs',
    locations:
      'Defensive barriers and garrison corridors across Rubrum and RTS operations (The Akademeia Liberation, Operation Reconquista, The Reclamation of Eibon, The Kingdom’s Final Hours).',
    affinities: 'Stationary construct; takes steady physical and elemental damage.',
    statusImmunities: 'Construct; immune to movement impairments and standard status ailments.',
    sightWindow: 'No rapid melee tells—focus sustained DPS or ranged magic until destroyed.',
    dropsAndPhantoma: 'No regular spoils; clears sector barriers and stops linked reinforcements.',
    tactics:
      'Focus heavy DPS or charged BOM/ROK spells to shatter the gate quickly and advance through locked sectors.',
  },
  {
    id: 'best-38',
    rubicusNumber: 38,
    name: 'Golem',
    category: 'Dominion & Constructs',
    locations:
      'Chapter 3 (The Infiltration of Iscah) and New Game+ Chapter 7 Code Crimson (Machina’s Struggle Area 3 — SO unlocks Titan Eidolon).',
    affinities: 'Heavily armored stone construct; relies on Breaksight hits and charged magic.',
    statusImmunities: 'Boss construct; immune to Killsight and knockback.',
    sightWindow: 'Distinct Breaksight windows open after heavy fist slams and ground shockwaves.',
    dropsAndPhantoma:
      'Story completion unlocks Golem Eidolon (Infiltration of Iscah); Area 3 Special Order in Machina’s Struggle unlocks Titan Eidolon.',
    tactics:
      'Never stand directly in front of its slow windups—roll outside the shockwave ring and punish the exposed Breaksight immediately.',
    isBoss: true,
  },

  // =========================================================================
  // 5. WILD BEASTS, FLANS, EYES & BOMBS (23 entries: best-39..best-61)
  // =========================================================================
  {
    id: 'best-39',
    rubicusNumber: 39,
    name: 'Hundlegs',
    category: 'Wild Beasts & Elementals',
    locations:
      'Rubrum and Togoreth world-map plains (10× Hundlegs required for Mi-Go’s Dam-sir in Distress Task).',
    affinities: 'Standard insectoid wild beast; vulnerable to all attacks and AoE magic.',
    statusImmunities: 'Susceptible to Killsight, stagger, and standard ailments.',
    sightWindow: 'Opens Killsight during short leaping bites.',
    dropsAndPhantoma: 'Drops Insect Oil (Esuna); Generic Phantoma.',
    tactics:
      'Swarms easily in open fields—sweep entire groups with BOM spells or quick melee combos.',
  },
  {
    id: 'best-40',
    rubicusNumber: 40,
    name: 'Ankheg',
    category: 'Wild Beasts & Elementals',
    locations:
      'Old Lorica and arid world-map zones (10× Ankhegs in Old Lorica required for Chapter 7 Monster Pursuit VI Task).',
    affinities: 'Armored insectoid; elemental spells and Breaksights pierce its carapace cleanly.',
    statusImmunities: 'Vulnerable to Killsight and Breaksight.',
    sightWindow: 'Flashes Breaksight/Killsight as it erupts from the ground or lunges.',
    dropsAndPhantoma: 'Drops Insect Oil (Esuna); Generic Phantoma.',
    tactics:
      'Watch the ground tremor before it surfaces, dodge sideways, and punish its exposed emergence window.',
  },
  {
    id: 'best-41',
    rubicusNumber: 41,
    name: 'Capparwire',
    category: 'Wild Beasts & Elementals',
    locations:
      'Togoreth plains and woodland encounters (primary source of 3× Tree Sap for Chapter 3 Slayer’s Spoils II Task).',
    affinities: 'Plant-type wild monster; Fire spells and quick slashes clear groups easily.',
    statusImmunities: 'Vulnerable to Killsight and standard ailments.',
    sightWindow: 'Opens Killsight during lunging whip/root strikes.',
    dropsAndPhantoma: 'Drops Tree Sap (Regen); Generic Phantoma.',
    tactics:
      'Clear clusters with Fire BOM or ranged attacks while harvesting Tree Sap in Togoreth.',
  },
  {
    id: 'best-42',
    rubicusNumber: 42,
    name: 'Mandragora',
    category: 'Wild Beasts & Elementals',
    locations:
      'Roshana Province and Orience forests (15× Mandragoras required for Roshana’s Do unto Others Task, which leads to l’Cie Augusta’s Crystal).',
    affinities: 'Plant-type monster; Fire magic and wide sweeps defeat them quickly.',
    statusImmunities: 'Vulnerable to Killsight and stagger.',
    sightWindow: 'Flashes Killsight while winding up screams and spinning hops.',
    dropsAndPhantoma: 'Drops Tree Sap (Regen); Generic Phantoma.',
    tactics:
      'Watch for group status/scream interruptions—wipe them rapidly with Fire BOM-II before they scatter.',
  },
  {
    id: 'best-43',
    rubicusNumber: 43,
    name: 'Flame Flan',
    category: 'Wild Beasts & Elementals',
    locations:
      'Rilochy Province and Orience plains (10× Flame Flans required for Rilochy’s Plight of the Pilgrims Task).',
    affinities: 'Fire-aligned Flan; avoid Fire spells and counter with Ice magic.',
    statusImmunities: 'Elemental Flan profile; resists matching Fire attacks.',
    sightWindow: 'Opens Killsight/Breaksight during bouncing tackles and spell casts.',
    dropsAndPhantoma:
      'Drops Fire Shard (Aura) and Flan Ooze (Trance + Quick); Elemental-type Phantoma.',
    tactics:
      'Finish with Blizzard spells for fast clears and clean Phantoma harvests; avoid relying on Fire attacks.',
  },
  {
    id: 'best-44',
    rubicusNumber: 44,
    name: 'Ice Flan',
    variants: 'Blancmange, Asmodeus',
    category: 'Wild Beasts & Elementals',
    locations: 'Frigid highlands, Northern regions, and optional dungeons.',
    affinities: 'Ice-aligned Flan; avoid Ice spells and counter with Fire magic.',
    statusImmunities: 'Elemental Flan profile; resists matching Ice attacks.',
    sightWindow: 'Flashes Killsight/Breaksight during lunge hops and spell windups.',
    dropsAndPhantoma: 'Drops Ice Shard (Protect) and Flan Ooze (Trance + Quick); Elemental-type Phantoma.',
    tactics:
      'Use Fire BOM-II or RF spells to melt groups rapidly while dodging Frost projectiles.',
  },
  {
    id: 'best-45',
    rubicusNumber: 45,
    name: 'Electric Flan',
    variants: 'Gateau Shockalot, Kukulcan',
    category: 'Wild Beasts & Elementals',
    locations:
      'Storm-prone Orience regions and Ultima Ground Zero (Kukulcan variant in locked kill-rooms).',
    affinities: 'Lightning-aligned Flan; avoid Lightning spells and use Fire or Ice magic.',
    statusImmunities: 'Elemental Flan profile; resists matching Lightning attacks.',
    sightWindow: 'Exposes Breaksight/Killsight during electric discharges and bounces.',
    dropsAndPhantoma:
      'Drops Lightning Shard (Quick) and Flan Ooze (Trance + Quick); Elemental-type Phantoma.',
    tactics:
      'Respect Shock status from Kukulcan in Ultima Ground Zero—bring Ribbon/Shock protection and wipe packs with Fire or Blizzard BOM-II.',
  },
  {
    id: 'best-46',
    rubicusNumber: 46,
    name: 'Aqua Flan',
    variants: 'Agave Syrup, Zabaione, Megamarina',
    category: 'Wild Beasts & Elementals',
    locations:
      'Rubrum plains (10× Aqua Flans for Corsi’s Bragging Rights Task — awards HP Enhancer) and Northern Corridor.',
    affinities: 'Water/Ice-aligned Flan; Lightning and Fire magic clear them reliably.',
    statusImmunities: 'Elemental Flan profile.',
    sightWindow: 'Flashes Killsight during hopping slams and water/ice bursts.',
    dropsAndPhantoma:
      'Drops Ice Shard (Protect) and Flan Ooze (Trance + Quick); Elemental-type Phantoma.',
    tactics:
      'Clear Corsi’s Bragging Rights early in Chapter 2 Free Time 3 using Thunder SHG or Blizzard/Fire BOM for an easy +100 HP Enhancer.',
  },
  {
    id: 'best-47',
    rubicusNumber: 47,
    name: 'Evil Eye',
    category: 'Wild Beasts & Elementals',
    locations:
      'Iscah plains (6× Evil Eyes for Rokol’s Challenged by a Child Task — awards MP Enhancer; also farms 5× Light Feathers for Slayer’s Spoils III).',
    affinities: 'Flying ocular monster; ranged cadets and homing spells excel.',
    statusImmunities: 'Airborne evasion against ground-level melee.',
    sightWindow: 'Opens Killsight while charging gaze beams or swooping.',
    dropsAndPhantoma: 'Drops Light Feather (Freecast); Generic Phantoma.',
    tactics:
      'Note that Azurr’s A Watchdog’s Wish Task requires Floating Eyes, not Evil Eyes. Use King, Ace, or RF spells for swift Killsight farms.',
  },
  {
    id: 'best-48',
    rubicusNumber: 48,
    name: 'Bat Eye',
    category: 'Wild Beasts & Elementals',
    locations: 'Caverns, Black Tortoise Crevasse, and dark Orience zones.',
    affinities: 'Flying ocular monster; vulnerable to ranged fire and elemental spells.',
    statusImmunities: 'Airborne mobility.',
    sightWindow: 'Flashes Killsight during swooping charges and gaze windups.',
    dropsAndPhantoma: 'Generic/High-Level Phantoma (Tier 4 Rouge/Cobalt/Topaz in Black Tortoise Crevasse).',
    tactics:
      'Stay mobile against status gazes and sweep airborne groups with ranged lock-on or BOM-II.',
  },
  {
    id: 'best-49',
    rubicusNumber: 49,
    name: 'Dark Eye',
    category: 'Wild Beasts & Elementals',
    locations: 'High-level caverns (Black Tortoise Crevasse, Ultima Ground Zero) and late-game wilds.',
    affinities: 'High-tier flying eye; ranged lock-on and elemental BOM-II handle clusters well.',
    statusImmunities: 'Airborne evasion; inflicts dangerous status effects if left unchecked.',
    sightWindow: 'Opens Breaksight/Killsight while charging dark rays.',
    dropsAndPhantoma: 'High-tier Phantoma (great Tier 4 farm in Black Tortoise Crevasse).',
    tactics:
      'Interrupt its gaze charge quickly with fast ranged shots or magic-canceled BOM-II.',
  },
  {
    id: 'best-50',
    rubicusNumber: 50,
    name: 'Floating Eye',
    category: 'Wild Beasts & Elementals',
    locations:
      'Azurr District forests (8× Floating Eyes required for Azurr’s A Watchdog’s Wish Task — awards MPV-B2 Trunk Key for l’Cie Aloe’s Crystal) and Black Tortoise Crevasse (Lv. 72 Tier-4 Phantoma farm).',
    affinities: 'Airborne eye monster; weak to fast ranged fire and elemental spells.',
    statusImmunities: 'Airborne positioning.',
    sightWindow: 'Flashes Killsight right before beam/gaze attacks.',
    dropsAndPhantoma:
      'Prime Tier-4 Phantoma (Rouge, Cobalt, Topaz) farm in Black Tortoise Crevasse on Officer difficulty when finished with matching elemental spells.',
    tactics:
      'Finish Lv. 72 eyes in Black Tortoise Crevasse with Fire, Ice, or Lightning spells to stockpile Tier-4 Phantoma—do not finish with Ultima/Meteor if farming colored Phantoma.',
  },
  {
    id: 'best-51',
    rubicusNumber: 51,
    name: 'Bomb',
    category: 'Wild Beasts & Elementals',
    locations:
      'Corsi Cave, Northern Corridor (4× for Keziah’s Tonic with a Bang), Jubanla Region (6× for Monster Pursuit IV), and Rilochy Province (10× for Shakara’s Boom or Bust).',
    affinities: 'Fire-aligned elemental; avoid Fire spells and counter with Ice magic.',
    statusImmunities: 'Resists Fire; swells and self-destructs if damaged slowly.',
    sightWindow: 'Exposes Killsight while swelling or charging tackles.',
    dropsAndPhantoma:
      'Drops Fire Shard (Aura — needed for Aqvi’s Spelunk and Search & Slayer’s Spoils IV) and Bomb Core (Aura + Trance); Elemental-type Phantoma.',
    tactics:
      'Snipe Killsight immediately before it completes self-destruct, or burst it down cleanly with Blizzard spells.',
  },
  {
    id: 'best-52',
    rubicusNumber: 52,
    name: 'Ice Bomb',
    category: 'Wild Beasts & Elementals',
    locations: 'Cold highland zones, caverns, and elemental dungeons.',
    affinities: 'Ice-aligned elemental; avoid Ice spells and counter with Fire magic.',
    statusImmunities: 'Resists Ice; self-destructs after swelling.',
    sightWindow: 'Flashes Killsight during lunge and self-destruct windups.',
    dropsAndPhantoma:
      'Drops Ice Shard (Protect) and Bomb Core (Aura + Trance); Elemental-type Phantoma.',
    tactics:
      'Intercept its swelling phase with a ranged Killsight or Fire RF/BOM burst before it explodes.',
  },
  {
    id: 'best-53',
    rubicusNumber: 53,
    name: 'Thunder Bomb',
    variants: 'Perkunas',
    category: 'Wild Beasts & Elementals',
    locations:
      'Northern Corridor, North Togoreth (6× Perkunas for Chapter 3 Monster Pursuit II Task), and Ultima Ground Zero (Perkunas).',
    affinities: 'Lightning-aligned elemental; avoid Lightning spells and counter with Fire or Ice magic.',
    statusImmunities: 'Resists Lightning; self-destructs when provoked.',
    sightWindow: 'Opens Killsight while charging shocks and swelling.',
    dropsAndPhantoma:
      'Drops Lightning Shard (Quick) and Bomb Core (Aura + Trance); Elemental-type Phantoma.',
    tactics:
      'Never linger near a swelling Perkunas—tag its Killsight at range or clear with Fire/Blizzard magic.',
  },
  {
    id: 'best-54',
    rubicusNumber: 54,
    name: 'Doublicorn',
    variants: 'Demonicorn, Juggernaut',
    category: 'Wild Beasts & Elementals',
    locations:
      'Orience highlands, NG+ Chapter 2 Code Crimson (Operation Breakthrough Area 14 — Demonicorn SO unlocks Quake), and Ultima Ground Zero (Juggernauts).',
    affinities: 'Heavy horned beast; elemental spells and Breaksight counters work cleanly.',
    statusImmunities: 'High poise during charging rushes.',
    sightWindow: 'Clear Breaksight flash during charge recovery and rear-up slams.',
    dropsAndPhantoma: 'Drops Thick Hide (Endure); Generic/High-Level Phantoma.',
    tactics:
      'Sidestep its straight-line horn charge and punish the recovery Breaksight. Watch for Area 14 in Operation Breakthrough to secure the Quake spell.',
  },
  {
    id: 'best-55',
    rubicusNumber: 55,
    name: 'Diceratops',
    category: 'Wild Beasts & Elementals',
    locations: 'High-level Orience plains and outer frontier provinces.',
    affinities: 'Heavy armored quadruped; flank attacks, Breaksights, and elemental magic perform best.',
    statusImmunities: 'Resistant to frontal knockback while charging.',
    sightWindow: 'Exposes Breaksight at the end of charging tramples and horn sweeps.',
    dropsAndPhantoma: 'Drops Thick Hide (Endure); Generic/High-Level Phantoma.',
    tactics:
      'Avoid standing directly ahead of its horn sweep; roll laterally and strike its Breaksight.',
  },
  {
    id: 'best-56',
    rubicusNumber: 56,
    name: 'Wendigo',
    category: 'Wild Beasts & Elementals',
    locations: 'Frigid and mountainous zones (Jubanla / Mount Jubanla / Northern regions).',
    affinities: 'Ice-region brute; Fire spells and timed Breaksights deal strong damage.',
    statusImmunities: 'Heavy frame resists light stagger.',
    sightWindow: 'Flashes Breaksight after overhead smashes and lunging swipes.',
    dropsAndPhantoma: 'Drops Fury Bristle (Aura); Generic/High-Level Phantoma.',
    tactics:
      'Wait for its heavy ground smash, dodge away from the shockwave, and punish with Fire BOM-II or melee Breaksights.',
  },
  {
    id: 'best-57',
    rubicusNumber: 57,
    name: 'Snow Giant',
    variants: 'Snowsquatch, Sledgefist Giant, Sasquatch, Glasya Labolas',
    category: 'Wild Beasts & Elementals',
    locations:
      'Chapter 4 (Escaping the Imperial Capital — 2 Snow Giants SO unlocks Thunder ROK-II), frigid regions, and Tower of Agito Floor 3 (100× Lv. 128 Glasya Labolas).',
    affinities: 'Ice-region giant; Fire spells and charged elemental magic excel.',
    statusImmunities: 'High poise; Tower of Agito Glasya Labolas strikes fast enough to punish sloppy magic-cancels.',
    sightWindow: 'Breaksight opens after heavy punches and slam recoveries.',
    dropsAndPhantoma:
      'Drops Fury Bristle (Aura); Tower Floor 3 Glasya Labolas is a premier Tier-5 Phantoma (Cinnabar/Cerulean/Golden/Indigo/Ivory) farm.',
    tactics:
      'On Tower of Agito Floor 3, charge elemental magic while moving rather than magic-canceling into their fast retaliation swings. Tagisu’s Crystal sits at the stairwell immediately after Floor 3.',
  },
  {
    id: 'best-58',
    rubicusNumber: 58,
    name: 'Lesser Coeurl',
    category: 'Wild Beasts & Elementals',
    locations:
      'Corsi Cave (3× required for McTighe’s A Vogue Dilemma Task) and Rubrum forests.',
    affinities: 'Agile feline beast; vulnerable to fast physical strikes and all elements.',
    statusImmunities: 'Vulnerable to Killsight and stagger.',
    sightWindow: 'Opens Killsight right before pounces and whisker arcs.',
    dropsAndPhantoma:
      'Drops Pretty Pelt (Aura + Protect — needed for Chapter 2 Slayer’s Spoils Task, though Carla’s Ch. 2 FT2 event also gifts one); Generic Phantoma.',
    tactics:
      'Quick Killsights from Ace, King, or Jack end Corsi Cave encounters in seconds.',
  },
  {
    id: 'best-59',
    rubicusNumber: 59,
    name: 'Coeurl',
    category: 'Wild Beasts & Elementals',
    locations:
      'Mid-to-late world-map forests and Tower of Agito Floor 2 (100× Lv. 128 Coeurls).',
    affinities: 'Fast predator; elemental BOM-II and ranged bursts control packs safely.',
    statusImmunities: 'Agile; lethal in close quarters at Lv. 128.',
    sightWindow: 'Brief Breaksight/Killsight flashes before pounces and Blaster discharges.',
    dropsAndPhantoma: 'Generic/High-Level Phantoma (high-tier Phantoma in Tower Floor 2).',
    tactics:
      'On Tower of Agito Floor 2 (spawns scale 2 → 3 → 4 at once), do not stand close—group and synchronize kills with charged BOM-II so respawns stay predictable.',
  },
  {
    id: 'best-60',
    rubicusNumber: 60,
    name: 'Marduk',
    category: 'Wild Beasts & Elementals',
    locations:
      'Roshana forests (2× Marduks required for Rama’s Prevailing over Prejudice Task) and Concordia wilds.',
    affinities: 'Large winged beast; ranged cadets and elemental magic keep pressure up.',
    statusImmunities: 'High durability; dangerous swooping strikes.',
    sightWindow: 'Exposes Breaksight during swoop landings and charge windups.',
    dropsAndPhantoma:
      'Drops Light Feather (Freecast) and Beast Horn (100% HP/MP + Freecast); High-Level Phantoma.',
    tactics:
      'Maintain medium distance to read its swoop, roll aside, and punish the recovery Breaksight.',
  },
  {
    id: 'best-61',
    rubicusNumber: 61,
    name: 'Mushussu',
    category: 'Wild Beasts & Elementals',
    locations:
      'High-level wilds and Tower of Agito Floor 4 (100× Lv. 128 Mushussus).',
    affinities: 'Draconic/serpentine beast; charged elemental BOM-II and Ultima clear them cleanly.',
    statusImmunities: 'Enters a dangerous low-HP frenzy if not finished promptly.',
    sightWindow: 'Opens Breaksight after poison-bubble sprays and lunges.',
    dropsAndPhantoma: 'High-tier Phantoma on Tower Floor 4.',
    tactics:
      'On Tower of Agito Floor 4 (spawns 1 → 2 → 3 at 30/70 kills), Mushussus spawn asleep—wake them with a charged spell, evade poisonous bubbles, and burst them down before their low-HP frenzy.',
  },

  // =========================================================================
  // 6. APEX MONSTERS (15 entries: best-62..best-76)
  // =========================================================================
  {
    id: 'best-62',
    rubicusNumber: 62,
    name: 'Behemoth',
    variants: 'Behemash',
    category: 'Apex Monsters',
    locations:
      'Bethnel Caverns (Lv. 55 — 1× required for Meroë’s The Dungeon Master’s Dare Task) and late-game wilds.',
    baseHp: '4,250',
    affinities: 'Resists all elements (×0.4–0.6) and Ballistic damage (×0.35–0.6).',
    statusImmunities: 'High poise; lethal one-hit-KO potential when underleveled in Bethnel Caverns.',
    sightWindow: 'Breaksight deals 19% HP; opens after tail spin and double-claw finisher.',
    dropsAndPhantoma:
      'Drops Beast Horn (50%) and Beast Flesh (50%); Generic/High-Level Phantoma.',
    tactics:
      'Bait its double-claw finisher or tail spin, dodge clear, and take the generous 19% Breaksight window repeatedly.',
  },
  {
    id: 'best-63',
    rubicusNumber: 63,
    name: 'Behemoth King',
    category: 'Apex Monsters',
    locations:
      'Bethnel Caverns (Lv. 55) and Tower of Agito Floor 5 (100× Lv. 128 Behemoth Kings).',
    baseHp: '6,000',
    affinities: 'Resists all elements (×0.4–0.6) and Ballistic damage (×0.35–0.6).',
    statusImmunities: 'High poise; tail-spin animation grants brief invulnerability.',
    sightWindow: 'Breaksight deals 2% HP; appears after tail spin and double-claw finisher.',
    dropsAndPhantoma:
      'Drops Beast Horn (50%) and Beast Flesh (50%); Tower Floor 5 Kings drop Generic Tier-5 Phantoma (Indigo / Ivory).',
    tactics:
      'In Tower of Agito Floor 5 (1 until 50 kills, then 2 at once), dodge charges laterally, respect the invulnerable tail spin, and kite with Firaga BOM-II to preserve colored/Tier-5 Phantoma drops.',
  },
  {
    id: 'best-64',
    rubicusNumber: 64,
    name: 'Malboro',
    category: 'Apex Monsters',
    locations:
      'Roshana Province (Lv. 50 — drops Dark Matter for Mutsuki’s Hazardous Material Task) and swampy regions.',
    baseHp: '5,250',
    affinities: 'Weak to Fire (×2.0); resists ALL Physical damage (×0.1).',
    statusImmunities: 'Killsight Immune; Bad Breath inflicts heavy status ailments.',
    sightWindow: 'Breaksight deals 3–6% HP; opens during Bad Breath windup.',
    dropsAndPhantoma:
      'Drops Beast Flesh (100%) and Dark Matter (Roshana task item); Generic Phantoma.',
    tactics:
      'Physical attacks barely scratch it—spam Firaga BOM-II, dodge poison bubbles, and strike its Breaksight during Bad Breath windups.',
  },
  {
    id: 'best-65',
    rubicusNumber: 65,
    name: 'Great Malboro',
    category: 'Apex Monsters',
    locations:
      'Valley of Monsters (Lv. 93–94, Northern Valley — Setzer airship required).',
    baseHp: '4,000',
    affinities: 'Weak to Fire (×2.0); resists ALL Physical damage (×0.1).',
    statusImmunities: 'Killsight Immune; Bad Breath inflicts multiple ailments.',
    sightWindow: 'Breaksight deals 3–6% HP; flashes during Bad Breath windup.',
    dropsAndPhantoma:
      'Drops Beast Flesh (100%); Generic Tier-5 Phantoma — top Indigo Phantoma farm on Officer difficulty.',
    tactics:
      'Bring Ribbon or status immunity and burn down Valley of Monsters packs with charged Firaga BOM-II while weaving around poison bubbles.',
  },
  {
    id: 'best-66',
    rubicusNumber: 66,
    name: 'Cosmic Malboro',
    category: 'Apex Monsters',
    locations:
      'Tower of Agito Floor 6 / Chamber of Ruin final boss (Fixed Lv. 128, Agito difficulty — Setzer required).',
    baseHp: '7,000',
    affinities: 'Weak to Fire (×2.0); takes normal Physical damage (×1.0, unlike regular/Great Malboros).',
    statusImmunities: 'Killsight Immune; immune to standard status locks.',
    sightWindow: 'Breaksight deals 3–6% HP; opens during Bad Breath windup.',
    dropsAndPhantoma:
      'Drops Beast Flesh (100%) and Generic Tier-5 Phantoma (Indigo); final chest awards fixed Agito Insignia on first clear per playthrough.',
    tactics:
      'Keep Anima Lantern Reraise active, evade Bad Breath and poison bubbles at mid-range, and unleash charged Firaga BOM-II to finish the Tower.',
    isBoss: true,
  },
  {
    id: 'best-67',
    rubicusNumber: 67,
    name: 'Adamantortoise',
    variants: 'Jossai',
    category: 'Apex Monsters',
    locations: 'Coastal and cavern encounters (Innsmouth / Eibon regions).',
    affinities: 'Heavy shelled tortoise; Ice magic and defense-piercing skills excel.',
    statusImmunities: 'High physical defense resists light attacks.',
    sightWindow: 'Breaksight opens after heavy stomps and lunging bites.',
    dropsAndPhantoma: 'High-grade Phantoma; tortoise spoils.',
    tactics:
      'Use Blizzard spells or high-crit melee skills to bypass its thick shell while dodging stomps.',
  },
  {
    id: 'best-68',
    rubicusNumber: 68,
    name: 'Adamantoise',
    category: 'Apex Monsters',
    locations:
      'Innsmouth Coast (Lv. 51+ — 10× Turtle Shells required for Chapter 7 Slayer’s Spoils VI Task).',
    baseHp: '4,300',
    affinities:
      'Weak to Ice (×1.5); resists Fire and Water (×0.5) and Lightning (×0.75); very high DEF (205).',
    statusImmunities: 'Zantetsuken resistance 50; heavy defense.',
    sightWindow: 'Breaksight deals 13% HP; exposes after slow stomps and head lunges.',
    dropsAndPhantoma:
      'Drops Turtle Shell (100% — Protect + Regen); Generic Tier 3–5 Phantoma.',
    tactics:
      'Overcome its 205 DEF with Blizzard spells, Jack’s Tranquility, Eight’s Sacrificial Slug, or AI Rem casting Ultima for fast Innsmouth Coast EXP farming.',
  },
  {
    id: 'best-69',
    rubicusNumber: 69,
    name: 'Sandworm',
    category: 'Apex Monsters',
    locations:
      'Berith Desert (Lv. 50+, Setzer airship required — 6× Sandworms required for Chapter 7 Monster Pursuit VII Task).',
    affinities: 'Subterranean apex monster; elemental BOM-II and ranged bursts hit reliably upon surfacing.',
    statusImmunities: 'Untargetable while burrowed underground.',
    sightWindow: 'Flashes Breaksight/Killsight as it breaches the sand or winds up swallows.',
    dropsAndPhantoma: 'High-Level Phantoma.',
    tactics:
      'Watch the moving sand plume, dodge right as it erupts, and immediately punish its surfaced Breaksight before it dives again.',
  },
  {
    id: 'best-70',
    rubicusNumber: 70,
    name: 'Landworm',
    category: 'Apex Monsters',
    locations: 'High-level arid regions (Old Lorica / Northern Valley).',
    affinities: 'Heavy burrowing worm; punish surfacing windows with charged spells or strong melee.',
    statusImmunities: 'Untargetable while submerged.',
    sightWindow: 'Opens Breaksight right after erupting and lunging.',
    dropsAndPhantoma: 'High-Level Phantoma.',
    tactics:
      'Treat like a tougher Sandworm—stay in motion while it tunnels, dodge the breach, and burst it down with BOM-II or Ultima.',
  },
  {
    id: 'best-71',
    rubicusNumber: 71,
    name: 'Iron Giant',
    category: 'Apex Monsters',
    locations:
      'Silent Key (Lv. 44, Veill Desolands — 1× required for Bazz’s missable Rumble in the Ruins Task) and Pandaemonium.',
    baseHp: '3,000',
    affinities: 'Resists Lightning (×0.6); immune to Wind.',
    statusImmunities: 'Stun resistance 0 (highly vulnerable to Stun!).',
    sightWindow: 'Breaksight deals 6% HP; opens after wide cleaving sword swings.',
    dropsAndPhantoma:
      'Drops Mega-Potion (50%), X-Potion (25%), Hi-Potion (12.5%), Megalixir (12.5%); Generic Tier 3–5 Phantoma.',
    tactics:
      'Exploit its zero Stun resistance with Cinque’s Earthquake or Cater’s Explosive Shell, or dodge its wide cleaves to punish every Breaksight. Turn in Sakuya’s Bazz Task before activating Setzer!',
  },
  {
    id: 'best-72',
    rubicusNumber: 72,
    name: 'Red Giant',
    category: 'Apex Monsters',
    locations: 'Silent Key (Lv. 44, Veill Desolands) and Pandaemonium.',
    baseHp: '3,500',
    affinities: 'Resists Lightning (×0.6); immune to Wind.',
    statusImmunities: 'Stun resistance 0 (easily stunned!).',
    sightWindow: 'Breaksight deals 6% HP; opens after sweeping greatsword swings.',
    dropsAndPhantoma:
      'Drops Mega-Potion (50%), X-Potion (25%), Hi-Potion (12.5%), Megalixir (12.5%); Generic Tier 3–5 Phantoma.',
    tactics:
      'Same core vulnerabilities as Iron Giant with higher HP—stun-lock with Earthquake or bait the wide sword cleave for safe Breaksight punishes.',
  },
  {
    id: 'best-73',
    rubicusNumber: 73,
    name: 'Cactuar',
    category: 'Apex Monsters',
    locations:
      'Akademeia roaming encounter (Terrace, Airship Landing, Chocobo Ranch, Back Garden — Ch. 3 drop is l’Cie Yugino’s Crystal; also drops Cactuar Blossom for Naghi’s Secret Agent Agito IV) and rare world-map spawns.',
    affinities: 'Blindingly fast runner; rapid-fire cadets and instant lock-on excel.',
    statusImmunities: 'Flees rapidly if not intercepted.',
    sightWindow: 'Brief Killsight window while posing or fleeing.',
    dropsAndPhantoma: 'Drops Cactus Spine (Quick); Generic Phantoma.',
    tactics:
      'In Akademeia, chase it down on foot; in battle, lock on immediately with King, Ace, or Eight to drop it before it escapes.',
  },
  {
    id: 'best-74',
    rubicusNumber: 74,
    name: 'Kactuar',
    category: 'Apex Monsters',
    locations: 'Rare desert and high-level world-map spawns (Berith Desert / Northern regions).',
    affinities: 'High-evasion Cactuar variant; fast homing attacks and instant spells work best.',
    statusImmunities: 'Flees quickly; dangerous 1,000-Needles-style burst damage.',
    sightWindow: 'Short Killsight flash during needle windups.',
    dropsAndPhantoma: 'Drops Cactus Spine (Quick); High-Level Phantoma.',
    tactics:
      'Prioritize instant lock-on attacks (Ace, King, RF magic) and dodge laterally when it pauses to fire needles.',
  },
  {
    id: 'best-75',
    rubicusNumber: 75,
    name: 'Blooming Cactuar',
    category: 'Apex Monsters',
    locations: 'Rare world-map encounters in late-game Orience regions.',
    affinities: 'Rare Cactuar variant; fast ranged bursts and AoE BOM-II prevent escapes.',
    statusImmunities: 'High speed and flee tendency.',
    sightWindow: 'Fleeting Killsight window during attack pauses.',
    dropsAndPhantoma: 'Drops Cactus Spine (Quick); High-Level Phantoma.',
    tactics:
      'Engage with a fast ranged leader and burst immediately before it sprints off the field.',
  },
  {
    id: 'best-76',
    rubicusNumber: 76,
    name: 'Tonberry',
    variants: 'Normal & Large',
    category: 'Apex Monsters',
    locations:
      'New Game+ Chapter 4 Code Crimson (Mission Under Ceasefire) and Tower of Agito Floor 1 (100× Lv. 128 Tonberries — Setzer required).',
    baseHp: '2,000 (Normal) / 2,850 (Large)',
    affinities: 'Neutral to all elements.',
    statusImmunities: 'Flinch resistance 0 (easily staggered by rapid hits!).',
    sightWindow: 'Breaksight deals 19% HP; opens during Chef’s Knife and Everyone’s Grudge windups.',
    dropsAndPhantoma:
      'Drops Anima Lantern (50% — permanent Reraise until KO, #1 endgame consumable); Generic Tier 2–4 Phantoma (Violet Phantoma in Tower Floor 1).',
    tactics:
      'Magic-cancel Firaga BOM-II right in their face to stunlock them completely thanks to zero Flinch resistance. Farm Tower Floor 1 for Anima Lanterns and Violet Phantoma.',
  },

  // =========================================================================
  // 7. SUPERBOSS & RURSUS (PANDAEMONIUM) (5 entries: best-77..best-81)
  // =========================================================================
  {
    id: 'best-77',
    rubicusNumber: 77,
    name: 'The Nox Suzaku',
    spoilerSafeName: 'Crimson Sky Superboss',
    variants: 'Unidentified Target',
    category: 'Superboss & Rursus',
    locations:
      'World Map sky anomaly (New Game+ after clearing Chapter 6 Code Crimson The Last Line of Defense and harvesting 500 Phantoma; Lv. 200).',
    baseHp: '1,300 (Lv. 200)',
    affinities: 'Neutral to all elements.',
    statusImmunities: 'Immune to all status ailments, Knockback, Killsight, and Instant Death.',
    sightWindow: 'Breaksight deals 5% HP when it descends after luring.',
    dropsAndPhantoma:
      'S-Rank rewards: Soul of Thamasa (50%), Crystal Shard, or Juggernaut Badge (Finis); A-Rank can award Gold Hairpin.',
    tactics:
      'Do NOT kill the shadow adds—let the active cadet die (with Reraise active via Anima Lantern or Rem’s Undying Wish) to lure The Nox Suzaku into the open, then nuke it with Ultima. Approaching it with Setzer’s missile turret also enables the 99,999,999 Gil farming trick.',
    isBoss: true,
  },
  {
    id: 'best-78',
    rubicusNumber: 78,
    name: 'Cube',
    category: 'Superboss & Rursus',
    locations: 'Chapter 8 (Invasion of the Rursus — Pandaemonium).',
    affinities: 'Geometric construct; takes reliable elemental and physical damage.',
    statusImmunities: 'Construct; immune to standard biological ailments.',
    sightWindow: 'Opens Breaksight/Killsight while pulsing energy beams.',
    dropsAndPhantoma: 'High-tier Phantoma; no Eidolons permitted in Pandaemonium.',
    tactics:
      'Keep healing items and Cure stocked in Chapter 8 since HP does not regenerate naturally in Pandaemonium. Clear Cubes quickly with ranged attacks or BOM-II.',
  },
  {
    id: 'best-79',
    rubicusNumber: 79,
    name: 'Rursan Reaver (1)',
    spoilerSafeName: 'Final Dungeon Armored Reaver (Type I)',
    category: 'Superboss & Rursus',
    locations: 'Chapter 8 (Invasion of the Rursus — Pandaemonium).',
    baseHp: '2,750',
    affinities: 'Neutral to all elements.',
    statusImmunities: 'Immune to Killsight, Instant Death, and Stun.',
    sightWindow: 'Breaksight deals 13% HP; exposes after wide cleaving attacks.',
    dropsAndPhantoma: 'Generic Tier 3–5 Phantoma.',
    tactics:
      'Every hit inflicts Killsight on your cadet—equip Super Ribbon or avoid trading blows. You MUST harvest its Phantoma after defeat or it revives within roughly one minute.',
    isBoss: true,
  },
  {
    id: 'best-80',
    rubicusNumber: 80,
    name: 'Rursan Reaver (2)',
    spoilerSafeName: 'Final Dungeon Armored Reaver (Type II)',
    category: 'Superboss & Rursus',
    locations: 'Chapter 8 (Invasion of the Rursus — Pandaemonium).',
    baseHp: '3,750',
    affinities: 'Neutral to all elements.',
    statusImmunities: 'Immune to Killsight, Instant Death, and Stun.',
    sightWindow: 'Breaksight deals 16% HP; opens after heavy combo finishers.',
    dropsAndPhantoma: 'Generic Tier 3–5 Phantoma.',
    tactics:
      'Higher-HP variant that still inflicts Killsight on hit and revives within ~1 minute if its Phantoma is left unharvested. Dodge cleanly, strike the 16% Breaksight, and harvest immediately.',
    isBoss: true,
  },
  {
    id: 'best-81',
    rubicusNumber: 81,
    name: 'The Rursan Arbiter',
    spoilerSafeName: 'Final Mission Antagonist',
    category: 'Superboss & Rursus',
    locations: 'Chapter 8 Final Boss (Invasion of the Rursus — Consecrated Ground).',
    baseHp: '15,000',
    affinities: 'Neutral to all elements.',
    statusImmunities: 'Immune to all status ailments, Killsight, and Instant Death.',
    sightWindow: 'Breaksight deals 5% HP (Phase 2 scripted duel sequence).',
    dropsAndPhantoma: 'Story completion (unlocks New Game+, Finis difficulty, and Chapter of Truth Annals).',
    tactics:
      'Phase 1 is a scripted wipe while Wounded. Phase 2 rotates through 12 solo cadet turns—land a Breaksight and harvest Phantoma on each turn (the 12th turn concludes the battle).',
    isBoss: true,
  },

  // =========================================================================
  // 8. HISTORICAL PERSONAE — LOOKUP ONLY (3 entries: persona-01..persona-03)
  // Logged in Rubicus → Historical Personae rather than the 81 Enemy Compendium entries.
  // =========================================================================
  {
    id: 'persona-01',
    lookupOnly: true,
    name: 'Gilgamesh',
    variants: 'Story Encounters & True 8-Armed Gilgamesh (Lv. 65)',
    category: 'Historical Personae (Lookup Only)',
    locations:
      'Chapter 6 (The Clash on Big Bridge), NG+ Chapter 7 Code Crimson (Machina’s Struggle), Chapter 8 (Invasion of the Rursus), and Playthrough 3+ World Map Black Portals (Old Lorica → Azurr → Rilochy → Innsmouth).',
    affinities: 'Neutral to all elements; Eidolons are forbidden in the True Gilgamesh solo duel.',
    statusImmunities: 'Logged in Historical Personae; boss immunity to Killsight and instant-death cheese.',
    sightWindow:
      'Chain Breaksight → Gilgamesh kneels → strike a second Breaksight during his kneel window.',
    dropsAndPhantoma:
      '14 Ultimate Weapons (1 per Class Zero cadet from True Gilgamesh in Playthrough 3+); Genji Armor (10× Officer wins) & Genji Helm (10× Finis wins) in Machina’s Struggle.',
    tactics:
      'Save before approaching a Playthrough 3+ black portal to reroll the randomly chosen cadet and protect against weapon theft on defeat. Dodge his multi-hit sword combos, hit the Breaksight, wait for him to kneel for the follow-up Breaksight, and keep Anima Lantern Reraise active against Raining Blades.',
    isBoss: true,
  },
  {
    id: 'persona-02',
    lookupOnly: true,
    name: 'Nimbus',
    category: 'Historical Personae (Lookup Only)',
    locations: 'Chapter 3 (Operation MA Demolition).',
    baseHp: 'Scripted (unwinnable in Playthrough 1)',
    affinities: 'Scripted survival encounter; logged in Historical Personae rather than Enemy Compendium.',
    statusImmunities: 'Invulnerable to standard defeat in Playthrough 1.',
    sightWindow:
      'Survive 3–5 minutes until scripted withdrawal; Special Order (land 30 hits) awards Tiz’s Prayer.',
    dropsAndPhantoma: 'No drops; Special Order awards Tiz’s Prayer.',
    tactics:
      'Deploy a single agile dodger (Ace or Eight), strafe perpendicular to the glowing ground light-pillar sigils, and weave fast hits if chasing the 30-hit Special Order.',
    isBoss: true,
  },
  {
    id: 'persona-03',
    lookupOnly: true,
    name: "Qun'mi",
    category: 'Historical Personae (Lookup Only)',
    locations:
      'Chapter 1 (The Akademeia Liberation — pilots Dáinsleif); l’Cie Qun’mi’s Crystal rests in Old Lorica north of the Deserted House.',
    affinities: 'Fought inside the Dáinsleif Magitek Armor (weak to Lightning ×1.5); logged in Historical Personae.',
    statusImmunities: 'Inside Dáinsleif: Status Immune and Killsight Immune.',
    sightWindow: 'Exploit Dáinsleif’s 9–13% Breaksight windows after charge and beam attacks.',
    dropsAndPhantoma: 'Story progression in Chapter 1; collectible crystal later in Old Lorica.',
    tactics:
      'Logged in Rubicus Historical Personae rather than the 81-entry Enemy Compendium. Refer to Dáinsleif (#22) for the Chapter 1 combat encounter.',
    isBoss: true,
  },
];

export const OPTIONAL_DUNGEONS_SUMMARY: OptionalDungeonSummary[] = [
  {
    id: 'dung-01',
    name: 'Northern Corridor',
    region: 'North Togoreth Region (links to Jubanla Region)',
    recommendedLevel: 'Lv. 31',
    accessRequirement: 'Accessible on foot via North Togoreth (earliest Chapter 3).',
    notableEnemies: 'Bombs, Aqua Flans, Lavaballs, Thunder Bombs (permanent Fog weather).',
    keyRewards: '1× Knowing Tag, 2× treasure chests, and land access to Jubanla Region.',
    tactics:
      'Bring weather-resistant gear or Fire/Ice spells to counter elemental Bombs and Flans under permanent Fog.',
  },
  {
    id: 'dung-02',
    name: 'Silent Key',
    region: 'Veill Desolands (West Nesher)',
    recommendedLevel: 'Lv. 44',
    accessRequirement:
      'Chapter 7 Free Time after clearing Expert Trial Operation Homecoming (unlocks Bazz and Veill Desolands).',
    notableEnemies: 'Iron Giants and Red Giants.',
    keyRewards:
      'Airship Setzer, l’Cie Satori’s Crystal (Area 13 Flightdeck), and Lost Tome (4th Dynamo switch).',
    tactics:
      'Accept Sakuya’s Bazz Task Rumble in the Ruins BEFORE entering and turn it in BEFORE activating Setzer’s console. Flip all four Dynamo dead-end switches and exploit Iron/Red Giants’ zero Stun resistance.',
  },
  {
    id: 'dung-03',
    name: 'Bethnel Caverns',
    region: 'Meroë Region',
    recommendedLevel: 'Lv. 55',
    accessRequirement:
      'Accessible on foot in Meroë Region after Chapter 5 Expert Trial Covering the Cadets (or Chapter 7).',
    notableEnemies: 'Behemoths and Behemoth Kings (capable of one-hit KOs).',
    keyRewards:
      'Akane’s DEF Enhancer trade (40× Smalt Phantoma), Area 7 Diamond Ore + 5 repeatable chests (Tier-12 ATK 46–54 weapons for all 14 cadets including Nine’s Voltaic Spear + weather gear), and l’Cie Urshanabi’s Crystal deep in the caves.',
    tactics:
      'Play defensively around Behemoth tail spins and double-claw finishers; Area 7 chests respawn for easy Tier-12 weapon farming across the roster.',
  },
  {
    id: 'dung-04',
    name: 'Ultima Ground Zero',
    region: 'Old Lorica (Blast Site)',
    recommendedLevel: 'Lv. 72–73',
    accessRequirement:
      'Reachable on foot through Old Lorica (NOT airship-only, though enemies are high-level).',
    notableEnemies:
      'Locked kill-rooms holding Juggernauts, Kukulcans, Perkunas, and 3× Lv. 73 The Lost (magic-immune Freak variants).',
    keyRewards:
      'Mobilization Strategy, Lorican Diary (Ryid’s recruitment Task Last Days of Lorica), l’Cie Erragal’s Crystal (Area 9), and rare Adamant Shell.',
    tactics:
      'Bring melee Breaksight specialists (Jack, Nine, Eight) for the magic-immune The Lost trio and status protection against Kukulcan’s Shock attacks.',
  },
  {
    id: 'dung-05',
    name: 'Valley of Monsters',
    region: 'Northern Valley',
    recommendedLevel: 'Lv. 93–94',
    accessRequirement: 'Airship Setzer required (Northern Valley cannot be reached on foot).',
    notableEnemies: 'Great Malboros (premier Indigo Phantoma farm on Officer difficulty).',
    keyRewards:
      'Akane’s finale & Level-3 Phantoma Shop (Cerise, Smalt, Jasmine, Ivy at 3,000 Gil each), l’Cie Nimrud’s Crystal (Area 6), Black Cowl chest (1 per playthrough), and Area 5 Sylkis Greens chest (50% total chance).',
    tactics:
      'Equip Ribbon/status immunity and clear Great Malboros with Firaga BOM-II. Buying Smalt Phantoma here fuels Bethnel Caverns’ 40× Smalt → DEF Enhancer trade.',
  },
  {
    id: 'dung-06',
    name: 'Tower of Agito',
    region: 'Eibon Region',
    recommendedLevel: 'Fixed Lv. 128 (Agito difficulty)',
    accessRequirement: 'Airship Setzer required to land at the tower entrance.',
    notableEnemies:
      '6 linear chambers: 100× Tonberries (Fl. 1), 100× Coeurls (Fl. 2), 100× Glasya Labolas (Fl. 3), 100× Mushussus (Fl. 4), 100× Behemoth Kings (Fl. 5), and 1× Cosmic Malboro (Fl. 6).',
    keyRewards:
      'Fixed first-clear Agito Insignia (1 per playthrough), l’Cie Tagisu’s Crystal (Stairwell 3), Darksoul Swarm (Chamber of Decision, for Slayer’s Spoils VII → Soul of Thamasa), and save-scummable Staircase Chests (Regal Crown, Adamant Armlet, Growth Egg, Assault Targe, Gold Hairpin, Enchanted Badge, Grand Mage’s Badge). Repeat clears roll Super Ribbon, Juggernaut Badge, Mog’s Lucky Charm, Soul of Thamasa, or Ribbon.',
    tactics:
      'Use Relic Terminals between floors to save and save-scum stairwell chests. Keep Anima Lantern Reraise up continuously, stunlock Floor 1 Tonberries with magic-canceled Firaga BOM-II to restock Anima Lanterns, and finish Floor 6 Cosmic Malboro with charged Firaga BOM-II.',
  },
];
