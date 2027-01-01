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

export interface NonRubicusEncounterEntry {
  id: string;
  name: string;
  spoilerSafeName?: string;
  locations: string;
  role: string;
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
    affinities: 'Weak to Fire (×2.0); resists Ballistic damage (×0.8).',
    statusImmunities: 'Vulnerable to Killsight instant defeat and standard combat ailments.',
    sightWindow: 'Frequent Killsight flashes just before rifle bursts and during reloads.',
    dropsAndPhantoma:
      'Militesi drops (Combat Ration, Fortified Ration, First Aid Kit, Strength/Support Serum); Generic Tier 1–3 Phantoma scaled by mission difficulty.',
    tactics:
      'Defeat the squad’s orange-marked Imperial Officer first to force surviving Troopers to surrender for bonus items and easy Phantoma (skip surrenders on Phantoma S-Rank runs). Required for Monster Pursuit III, Stamp Out the Stragglers, and missable Secret Agent Agito capture Tasks.',
  },
  {
    id: 'best-02',
    rubicusNumber: 2,
    name: 'Supersoldier',
    variants: 'Imperial Commander, Col. Buchanan, Piett, 2nd Lt. Mouton, Lt. Theodore, 2nd Lt. Necker, Maj. Herriot',
    category: 'Militesi Infantry',
    locations:
      'Militesi story missions, Expert Trials, and Iscah plains (2× Imperial Commanders required for Iscah’s missable The People’s Hero Task).',
    affinities: 'Weak to Fire (×2.0); takes full physical (×1.0) and other elemental damage.',
    statusImmunities: 'Higher durability than standard Troopers; commanding variants resist casual stagger.',
    sightWindow: 'Breaksight and Killsight windows open at the end of melee lunges and heavy rifle bursts.',
    dropsAndPhantoma:
      'Militesi rations and serums; Generic or High-Level Phantoma depending on mission tier.',
    tactics:
      'Keep mid-range spacing or dodge through their rush combo to punish the recovery Breaksight. Clear Iscah’s Imperial Commanders before advancing Chapter 3 so Iscah can rebuild.',
  },
  {
    id: 'best-03',
    rubicusNumber: 3,
    name: 'Imperial Officer',
    category: 'Militesi Infantry',
    locations:
      'Commanding Militesi squads in Chapters 1–7 missions, RTS town invasions, and world-map imperial camps.',
    affinities: 'Weak to Fire (×1.5); resists Ballistic damage (×0.8).',
    statusImmunities: 'Vulnerable to Killsight and Breaksight.',
    sightWindow: 'Opens Killsight while issuing squad orders or aiming sidearm shots.',
    dropsAndPhantoma:
      'Militesi recovery and serum drops; defeating an Officer causes subordinate soldiers to surrender for extra items and Phantoma.',
    tactics:
      'Defeat the Officer (marked with an orange leader badge) first when hunting surrenders or speeding through rooms; save the Officer for last when farming Phantoma from regular troopers.',
  },
  {
    id: 'best-04',
    rubicusNumber: 4,
    name: 'Heavy Gunner',
    variants: '2nd Lt. Mauritz',
    category: 'Militesi Infantry',
    locations:
      'Militesi stronghold missions from Chapter 2 onward (The Capture of Togoreth Stronghold, The Infiltration of Iscah).',
    affinities: 'Weak to Fire (×2.0); resists Ballistic damage (×0.8).',
    statusImmunities: 'Resistant to frontal flinching while braced.',
    sightWindow: 'Reliable Killsight and Breaksight openings right after sustained gunfire pauses.',
    dropsAndPhantoma:
      'Militesi Combat/Fortified Rations and serums; Generic Phantoma by mission difficulty.',
    tactics:
      'Flank to the side or use ranged cadets (Ace, King, Trey) to stay out of the cone of fire, then punish with Fire spells or Killsight during weapon cooldown.',
  },
  {
    id: 'best-05',
    rubicusNumber: 5,
    name: 'RPG-155 Gunner',
    variants: 'Straggler (RPG-155)',
    category: 'Militesi Infantry',
    locations:
      'Militesi missions and garrisons (The Akademeia Liberation, The Capture of Togoreth Stronghold, Operation MA Demolition); Straggler variant patrols post-liberation Rubrum.',
    affinities:
      'Standard gunner is weak to Fire (×2.0) and resists Ballistic (×0.8). Straggler (RPG-155) resists ALL physical and elemental damage (×0.3).',
    statusImmunities: 'Standard gunner is vulnerable to Killsight and stagger; Straggler resists Killsight more often.',
    sightWindow:
      'Long Killsight window while crouching to aim and fire the rocket launcher; Straggler (Leader) opens a 28% Breaksight.',
    dropsAndPhantoma: 'Militesi rations and serums; Generic Tier 1–3 Phantoma.',
    tactics:
      'Watch the red aiming stance and dodge sideways as the rocket fires, or interrupt immediately with a ranged Killsight before launch.',
  },
  {
    id: 'best-06',
    rubicusNumber: 6,
    name: 'Shock Trooper',
    category: 'Militesi Infantry',
    locations:
      'Mid-to-late Militesi missions (Operation Reconquista — Corsi Area 2, Operation MA Demolition, Escaping the Imperial Capital, The Clash on Big Bridge).',
    affinities: 'Weak to Fire (×2.0); takes full melee/elemental damage once past its shield.',
    statusImmunities: 'Front shield blocks casual frontal blows; vulnerable to Breaksight, Killsight, and Stun.',
    sightWindow: 'Flashes Breaksight and Killsight when raising its shield to swing or finishing close-range rushes.',
    dropsAndPhantoma: 'Militesi serums and rations; Generic Phantoma.',
    tactics:
      'Flank behind their riot shields or break groups open with Fire BOM-II, Seven’s Whipblade, or Cinque’s Earthquake.',
  },
  {
    id: 'best-07',
    rubicusNumber: 7,
    name: 'Sniper',
    category: 'Militesi Infantry',
    locations:
      'NG+ Chapter 3 Code Crimson (A Fog-Laden Foray) — exclusive Rubicus source.',
    baseHp: '1',
    affinities: '1 base HP with neutral (×1.0) physical and elemental affinities; falls in a single hit once reached or targeted.',
    statusImmunities: 'Vulnerable to Killsight and standard ailments.',
    sightWindow: 'Killsight flashes while lining up long-range rifle shots.',
    dropsAndPhantoma: 'No spoils or Phantoma drop.',
    tactics:
      'Only appears in NG+ Chapter 3 Code Crimson (Chapter 2 balcony riflemen are regular Imperial Troopers, not Rubicus #07). Track their sightlines through the fog and pick them off with Trey, King, Ace, or Cater.',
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
    statusImmunities: 'Very rarely flashes Killsight; completely immune to elemental magic damage.',
    sightWindow: 'Breaksight deals 1–6% HP per strike; opens after wild lunge and claw combos.',
    dropsAndPhantoma: 'Generic / High-Level Tier 1–3 Phantoma.',
    tactics:
      'Magic deals zero damage and firearms deal heavily reduced damage. Bring melee Breaksight specialists (Jack, Nine, Eight) and patiently counter every Breaksight opening.',
    isBoss: true,
  },
  {
    id: 'best-09',
    rubicusNumber: 9,
    name: 'Militesi Coeurl',
    category: 'Militesi Infantry',
    locations:
      'Early-to-mid Militesi deployments (The Akademeia Liberation, The Capture of Togoreth Stronghold, The Infiltration of Iscah).',
    affinities:
      'Weak to Fire (×1.5); resists Ballistic damage (×0.3) and Ice/Lightning/Water/Earth/Wind (×0.7).',
    statusImmunities: 'Vulnerable to Killsight and Breaksight.',
    sightWindow: 'Flashes Killsight right before pounce strikes and whisker discharges.',
    dropsAndPhantoma: 'Militesi drops; Generic Phantoma.',
    tactics:
      'Avoid relying on firearms (×0.3 damage). Use Fire spells or melee Killsights from Jack, Eight, or Queen right before its pounce.',
  },
  {
    id: 'best-10',
    rubicusNumber: 10,
    name: 'Airborne Trooper',
    category: 'Militesi Infantry',
    locations:
      'Mid-to-late Militesi operations (Operation MA Demolition, The Clash on Big Bridge) and Setzer aerial encounters.',
    affinities: 'Weak to Lightning (×1.5); resists Ballistic damage (×0.75).',
    statusImmunities: 'Poison Immune; vulnerable to Killsight and stagger that grounds them.',
    sightWindow: 'Breaksight deals 28% HP and Killsight opens while hovering to aim or diving.',
    dropsAndPhantoma: 'Militesi rations/serums; Generic Phantoma.',
    tactics:
      'Keep a ranged cadet (King, Trey, Ace, Cater) or Thunder RF/MIS magic active to shoot Airborne Troopers out of the sky cleanly.',
  },

  // =========================================================================
  // 2. MILITESI MAGITEK ARMOR & MACHINES (18 entries: best-11..best-28)
  // =========================================================================
  {
    id: 'best-11',
    rubicusNumber: 11,
    name: 'Nymurod',
    variants: 'Maj. Massena',
    category: 'Militesi Magitek Armor',
    locations:
      'Early Militesi missions (The Akademeia Liberation, The Cadets’ First Deployment Area 10, Operation Reconquista Aqvi Area 2, The Capture of Togoreth Stronghold).',
    affinities: 'Weak to Lightning (×1.5); resists Ballistic damage (×0.7–0.8).',
    statusImmunities: 'Poison and Stun Immune; resists Killsight more often than infantry.',
    sightWindow: 'Clear Breaksight and Killsight flashes after rocket windups, stomps, and charge swings.',
    dropsAndPhantoma: 'Militesi supplies; Generic Phantoma.',
    tactics:
      'Circle out of its frontal machine-gun arc and hit its stomp/rocket Breaksight with Thunder SHG/RF or fast melee strikes.',
  },
  {
    id: 'best-12',
    rubicusNumber: 12,
    name: 'Striker',
    category: 'Militesi Magitek Armor',
    locations:
      'Rubrum and Eibon world-map forests (required for Secret Agent Agito and Monster Pursuit V Tasks) plus early-to-mid Militesi missions.',
    affinities: 'Weak to Lightning (×1.5); resists Ballistic damage (×0.7–0.8).',
    statusImmunities: 'Poison Immune; vulnerable to Breaksight and Killsight.',
    sightWindow: 'Flashes Breaksight and Killsight during rush charges and cannon volleys.',
    dropsAndPhantoma: 'Surrender reward: Power Core (1,000 Gil); Militesi items; Generic Phantoma.',
    tactics:
      'Dodge sideways out of its dash path, then punish its skid recovery with Lightning magic or a clean sight strike.',
  },
  {
    id: 'best-13',
    rubicusNumber: 13,
    name: 'Warrior',
    variants: '2nd Lt. Achman, Lt. Hamilton (Corsi)',
    category: 'Militesi Magitek Armor',
    locations:
      'Militesi stronghold missions (Operation Reconquista Corsi Area 3, The Capture of Togoreth Stronghold, The Infiltration of Iscah, Operation MA Demolition).',
    affinities: 'Weak to Lightning (×1.5); resists Ballistic damage (×0.7–0.8).',
    statusImmunities: 'Poison Immune; mechanical resistance to light stagger.',
    sightWindow: 'Breaksight opens reliably after heavy shoulder rams and melee swings.',
    dropsAndPhantoma: 'Surrender reward: Power Core (1,000 Gil); Militesi rations/serums; Generic Phantoma.',
    tactics:
      'Bait its shoulder-press charge (watch for a follow-up ram on Corsi’s Lt. Hamilton), roll behind its back, and punish the recovery Breaksight with Thunder magic.',
  },
  {
    id: 'best-14',
    rubicusNumber: 14,
    name: 'Prometheus',
    category: 'Militesi Magitek Armor',
    locations:
      'Militesi heavy defense zones (The Infiltration of Iscah, Operation MA Demolition, Escaping the Imperial Capital, Expert Trials).',
    affinities: 'Weak to Lightning (×1.5); resists Ballistic damage (×0.7–0.8).',
    statusImmunities: 'Poison Immune; mechanical frame resists casual interruption.',
    sightWindow: 'Opens Breaksight after flamethrower/beam sweeps and stomp recoveries.',
    dropsAndPhantoma: 'Surrender reward: Power Core (1,000 Gil); Militesi supplies; Generic or High-Level Phantoma.',
    tactics:
      'Stay outside its frontal sweep arc and punish every weapon recovery with ranged Breaksights or Thunder BOM-II.',
  },
  {
    id: 'best-15',
    rubicusNumber: 15,
    name: 'Striker Transport',
    category: 'Militesi Magitek Armor',
    locations:
      'Militesi reinforcement and depot missions (The Infiltration of Iscah, Operation MA Demolition, Escaping the Imperial Capital).',
    affinities: 'Weak to Lightning (×1.5); resists Ballistic damage (×0.7–0.8).',
    statusImmunities: 'Poison Immune; immune to casual knockback.',
    sightWindow: 'Exposes Breaksight while deploying troops or turning.',
    dropsAndPhantoma: 'Militesi rations; Generic Phantoma.',
    tactics:
      'Destroy Striker Transports quickly with Lightning or wide BOM spells so they stop dropping fresh infantry waves.',
  },
  {
    id: 'best-16',
    rubicusNumber: 16,
    name: 'Colossus',
    variants: 'Maj. Odilon, Campini Squad',
    category: 'Militesi Magitek Armor',
    locations:
      'Heavy Militesi missions (The Capture of Togoreth Stronghold, The Clash on Big Bridge — 2 Colossi SO unlocks Thunder MIS-II) and Bazz approach.',
    affinities:
      'Standard Colossus is weak to Lightning (×1.5) and resists Ballistic (×0.7–0.8) and Piercing/Cleaving (×0.75). Maj. Odilon is weak to Lightning (×2.0). Campini Squad is Lightning Immune, resists Ballistic (×0.3), and is weak to Impact (×1.4).',
    statusImmunities:
      'Poison Immune; rarely flashes Killsight (Maj. Odilon is Killsight Immune).',
    sightWindow: 'Consistent Breaksight windows after wide slams and shoulder-cannon volleys.',
    dropsAndPhantoma: 'Militesi supplies; High-Level Phantoma in late missions.',
    tactics:
      'Do not trade blows up close—dodge its sweeping slams and punish each recovery Breaksight. Against Campini Squad, switch off Lightning and use Impact melee (Cinque, Eight) instead.',
  },
  {
    id: 'best-17',
    rubicusNumber: 17,
    name: 'Helldiver',
    category: 'Militesi Magitek Armor',
    locations:
      'Chapter 6 aerial Militesi engagements (The Clash on Big Bridge, NG+ The Last Line of Defense) and Setzer airspace.',
    affinities: 'Weak to Lightning (×1.5); immune to Earth; resists Ballistic (×0.7–0.8).',
    statusImmunities: 'Poison Immune; airborne aircraft cannot be hit by ground-only melee.',
    sightWindow: 'Breaksight deals 19% HP; flashes during strafing runs and hovering missile locks.',
    dropsAndPhantoma: 'Militesi supplies; Generic/High-Level Phantoma.',
    tactics:
      'Circle underneath its aerial machine-gun sweep and hit the recovery Breaksight with Thunder SHG/RF or a ranged cadet (King, Trey, Ace, Cater).',
  },
  {
    id: 'best-18',
    rubicusNumber: 18,
    name: 'Blackburn',
    variants: 'Colonel Faith',
    category: 'Militesi Magitek Armor',
    locations:
      'Chapter 5 (The Reclamation of Eibon), Chapter 5 Expert Trial (Colonel Faith’s Revolt), and Chapter 7 Expert Trial (Colonel Faith’s Last Stand).',
    baseHp: '3,750 / 4,250',
    affinities: 'Weak to Lightning (×1.5) and Wind (×1.3); immune to Earth; resists Ballistic (×0.7).',
    statusImmunities: 'Immune to almost all ailments (partially resists Defense Down); Killsight Immune.',
    sightWindow: 'Breaksight deals 6% HP; appears cleanly after charging thrusts and heavy cannon volleys.',
    dropsAndPhantoma:
      'Mission clear rewards: Troll / Neo Bahamut / Meteor (Colonel Faith’s Revolt) and Aegis Veritas / Warrior Ring / Aegis Magnum (Colonel Faith’s Last Stand).',
    tactics:
      'Keep moving to avoid Colonel Faith’s high-speed dashes and suppressive barrages; chain 6% Breaksights with Thunder magic, a ranged cadet, or Jack’s Tranquility.',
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
      'Ranged cadets track Gabriel’s aerial dives easily. During magic-barrier phases, switch straight to physical and Breaksight hits until the barrier drops.',
    isBoss: true,
  },
  {
    id: 'best-20',
    rubicusNumber: 20,
    name: 'Gabriel (Omega Model)',
    variants: 'Unidentified MA (Milites Chapel)',
    category: 'Militesi Magitek Armor',
    locations:
      'Chapter 8 (Invasion of the Rursus — Unidentified MA in Milites Chapel; Qator’s repaired Gabriel in Ch. 7 logs under #19).',
    baseHp: '1,300 (Unidentified MA)',
    affinities: 'Weak to Lightning (×1.5) and Wind (×1.3); immune to Earth; resists Ballistic (×0.7).',
    statusImmunities: 'Status Immune; Killsight Immune.',
    sightWindow: 'Breaksight deals 6% HP; opens briefly after high-speed dives and sweeping cannon bursts.',
    dropsAndPhantoma: 'Story/mission boss encounter.',
    tactics:
      'Treat it like an accelerated Gabriel duel: stay moving sideways, never stand directly under aerial dives, and punish every Breaksight with Lightning spells or ranged lock-on.',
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
      'Dodge sideways through its sweeping plasma and heavy charge, then punish its Breaksight with Impact melee (Cinque, Eight) or Lightning magic.',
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
      'Opening chapter boss built around sight timing: dodge sideways around its laser sweep and charge, then strike every Breaksight with Ace, Nine, or Queen’s Thunder SHG.',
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
    affinities: 'Weak to Lightning (×1.5); resists Ballistic damage (×0.75).',
    statusImmunities: 'Poison Immune; stationary mechanical turret.',
    sightWindow: 'Only Killsight appears (no Breaksight) during firing cycles.',
    dropsAndPhantoma: 'No Phantoma drop (automated drone).',
    tactics:
      'Use cover or sideways dodges to cross its firing lane, or snap its Killsight safely from range with Trey, King, or Thunder RF/ROK magic.',
  },
  {
    id: 'best-26',
    rubicusNumber: 26,
    name: 'Panjandrum',
    category: 'Militesi Magitek Armor',
    locations:
      'Mechanized Militesi missions (Operation MA Demolition, Escaping the Imperial Capital, The Clash on Big Bridge).',
    affinities: 'Weak to Lightning (×1.5); resists Ballistic (×0.75) and Ice/Water/Earth/Wind (×0.75).',
    statusImmunities: 'Poison Immune; mechanical rolling mine.',
    sightWindow: 'Only Killsight appears (no Breaksight) while rolling along its charge line.',
    dropsAndPhantoma: 'No Phantoma drop (explosive drone).',
    tactics:
      'Never block its roll head-on—dodge sideways and snipe its Killsight before it explodes near the squad.',
  },
  {
    id: 'best-27',
    rubicusNumber: 27,
    name: 'Nomad',
    category: 'Militesi Magitek Armor',
    locations:
      'Militesi field garrisons (The Infiltration of Iscah, Operation MA Demolition).',
    affinities: 'Neutral to Lightning (×1.0) and other elements; resists Ballistic damage (×0.75).',
    statusImmunities: 'Poison Immune; resistant to knockback.',
    sightWindow: 'Only Killsight appears (no Breaksight) between salvo volleys.',
    dropsAndPhantoma: 'No Phantoma drop (automated turret vehicle).',
    tactics:
      'Unlike most imperial machines, Nomad has no extra Lightning weakness. Stay mobile between cannon volleys and take its Killsight from range or behind cover.',
  },
  {
    id: 'best-28',
    rubicusNumber: 28,
    name: 'Mid-sized Carrier',
    category: 'Militesi Magitek Armor',
    locations:
      'Militesi airfields and transport zones (The Akademeia Liberation, Escaping the Imperial Capital — Carrier SO unlocks Blizzard ROK-II).',
    baseHp: '800',
    affinities: 'Weak to Lightning (×2.0) and Wind (×1.5); resists ALL physical damage (×0.8).',
    statusImmunities: 'Status Immune; Killsight Immune.',
    sightWindow: 'Breaksight deals 28% HP while deploying cargo or firing defense turrets.',
    dropsAndPhantoma: 'Militesi items; Generic Phantoma.',
    tactics:
      'Blast it with Lightning spells and hit its generous 28% Breaksight. Watch for the Chapter 4 Escaping the Imperial Capital Special Order targeting the Carrier to unlock Blizzard ROK-II.',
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
    affinities:
      'Dracoknight and Coastal Warden are weak to Fire (×2.0). Tonogiri is weak to Impact and Piercing (×1.25), resists Ballistic (×0.12) and ALL elements (×0.12–0.25).',
    statusImmunities:
      'Regular Dracoknights take Breaksight/Killsight. Coastal Warden is Knockback, Flinch, Stop, Stun, and Killsight Immune.',
    sightWindow: 'Flashes Breaksight and Killsight at the end of spear thrusts and leaping plunges.',
    dropsAndPhantoma:
      'Surrender rewards: Aes, Argentum, and Aurum Medica (plus Ice/Defense Magic Enhancers); Tonogiri in Chapter 7-1 is the sole source of Argent Phantoma.',
    tactics:
      'Accept Toguagh’s Buzzkill on the Beach Task before defeating Innsmouth Coast’s Coastal Warden—it spawns only once per playthrough. Against Tonogiri, rely on melee Impact/Piercing attacks (Cinque, Eight, Nine, Sice) instead of firearms or magic.',
  },
  {
    id: 'best-30',
    rubicusNumber: 30,
    name: 'Wingvern',
    category: 'Concordia & Draconic',
    locations:
      'Concordian sorties (The Reclamation of Eibon, The Battle of Judecca, The Kingdom’s Final Hours, Wyverns in the Woods).',
    affinities: 'Weak to Fire (×1.8), Wind (×1.5), and Ice/Lightning/Water (×1.3); immune to Earth; resists Ballistic (×0.75).',
    statusImmunities: 'Stun Immune; airborne flight avoids ground-only swings.',
    sightWindow: 'Opens Killsight and Breaksight during swooping dives and breath windups.',
    dropsAndPhantoma: 'Surrender rewards: Aes, Argentum, and Aurum Medica; Generic Phantoma.',
    tactics:
      'Track swoops with Fire RF/MIS spells or ranged cadets (Ace, King, Trey) to snap its Killsight mid-dive.',
  },
  {
    id: 'best-31',
    rubicusNumber: 31,
    name: 'Skyvern',
    variants: 'Lesser Lopros',
    category: 'Concordia & Draconic',
    locations:
      'Concordia missions (The Battle of Judecca, The Kingdom’s Final Hours, Dominating the Dragon’s Nest) and Dragon Sanctuary world map (99× Lv. 72 Lesser Lopros for Amiter’s A Tonberry in Need Task).',
    affinities: 'Weak to Fire (×1.8), Wind (×1.5), and Ice/Lightning/Water (×1.3); immune to Earth; resists Ballistic (×0.75).',
    statusImmunities: 'Stun Immune; airborne draconic unit.',
    sightWindow: 'Flashes Breaksight and Killsight right before breath attacks and dive strikes.',
    dropsAndPhantoma:
      'Surrender rewards: Aes, Argentum, and Aurum Medica; Lesser Lopros kill drops: Dragon Fang (Quick + Freecast), Beast Flesh, Beast Horn; Generic/High-Level Phantoma.',
    tactics:
      'When grinding 99 Lesser Lopros in Dragon Sanctuary for Amiter’s Task and l’Cie Albus’s Crystal, bring Fire BOM-II or fast ranged cadets to clear respawning packs quickly.',
  },
  {
    id: 'best-32',
    rubicusNumber: 32,
    name: 'Diepvern',
    variants: 'Mikazuchi',
    category: 'Concordia & Draconic',
    locations:
      'Chapter 5 (The Battle of Judecca Area 5 — Mikazuchi SO unlocks Vulcan), NG+ Chapter 5 Code Crimson (Operation Vulturnus Area 11 — 3,500 DMG SO unlocks Baalberith), Chapter 7 (The Kingdom’s Final Hours), and Expert Trial (The Amiter Resistance Area 4 — SO unlocks Death).',
    affinities: 'Weak to Fire (×1.8), Wind (×1.5), and Ice/Lightning/Water (×1.3); resists Ballistic (×0.75) and Melee (×0.7).',
    statusImmunities: 'Enters Rage below 20% HP; Mikazuchi is Status and Killsight Immune.',
    sightWindow: 'Opens Breaksight after breath volleys and sweeping wing/tail dives.',
    dropsAndPhantoma: 'High-Level Phantoma; multiple mission SO rewards (Vulcan, Baalberith, Death).',
    tactics:
      'Three major unlocks (Vulcan, Baalberith, Death) depend on Diepvern Special Orders—bring Fire BOM-II or high-burst magic and finish it cleanly once it hits low HP.',
  },
  {
    id: 'best-33',
    rubicusNumber: 33,
    name: 'Brontovern',
    variants: 'Gouten',
    category: 'Concordia & Draconic',
    locations:
      'Concordian missions and Dragon Sanctuary Expert Trials (The Battle of Judecca, The Kingdom’s Final Hours, Operation Dragon Slayer, The Amiter Resistance, Dominating the Dragon’s Nest).',
    affinities: 'Weak to Fire (×1.8), Wind (×1.5), and Ice/Lightning/Water (×1.3); resists Ballistic (×0.75) and Melee (×0.7).',
    statusImmunities: 'High stagger resistance against light hits; enters Rage below 20% HP.',
    sightWindow: 'Clear Breaksight flash during breath windups and diving slams.',
    dropsAndPhantoma: 'High-Level Phantoma.',
    tactics:
      'Roll away from shockwave landings and counter with Fire spells or charged magic rather than trading melee hits.',
  },
  {
    id: 'best-34',
    rubicusNumber: 34,
    name: 'Flyvern',
    variants: 'Sanzashi, Konoha, Dragonier, Kaze / Zenn',
    category: 'Concordia & Draconic',
    locations:
      'Concordian air raids and Expert Trials (The Reclamation of Eibon, The Battle of Judecca, The Kingdom’s Final Hours, Operation Dragon Slayer, The Retreat from Roshana — Dragonier).',
    baseHp: '10,000 (Flyvern) / 20,000 (Kaze); Riders: 1,200 (Sanzashi/Konoha/Dragonier) / 2,400 (Zenn)',
    affinities:
      'The dragon resists ALL physical (×0.5) and ALL elements (×0.25–0.33); the rider takes full neutral (×1.0) damage.',
    statusImmunities: 'Status Immune and Killsight Immune (both dragon and rider).',
    sightWindow: 'Breaksight deals 1–6% HP during swooping passes and lance charges.',
    dropsAndPhantoma: 'High-Level Tier 2–4 Phantoma.',
    tactics:
      'Lock onto the rider (Sanzashi, Konoha, Dragonier, or Zenn), NOT the dragon—the rider has a fraction of the HP, takes full damage, and defeating the rider ends the pair immediately.',
  },
  {
    id: 'best-35',
    rubicusNumber: 35,
    name: 'Shinryu Celestia',
    category: 'Concordia & Draconic',
    locations: 'Chapter 5 (The Battle of Judecca).',
    baseHp: '20,000',
    affinities: 'Neutral to all elements; resists Ballistic (×0.5) and Melee (×0.7).',
    statusImmunities: 'Immune to almost all ailments (partially resists Poison); Killsight Immune.',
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
    variants: 'Dracobaltian (Large)',
    category: 'Concordia & Draconic',
    locations:
      'Chapter 5 (The Battle of Judecca — Naraku), Chapter 7 Expert Trial 7-A (The Retreat from Roshana), and Chapter 8 (Invasion of the Rursus — Large variant).',
    baseHp: '250 (Normal) / 1,000 (Large)',
    affinities: 'Weak to Fire (×1.5); takes full physical damage.',
    statusImmunities: 'Vulnerable to status ailments and instant Killsight.',
    sightWindow: 'Only Killsight appears (no Breaksight); flashes frequently before bites and acid sprays.',
    dropsAndPhantoma: 'Generic Tier 2–4 Phantoma (Normal) / High-Level Tier 2–4 Phantoma (Large).',
    tactics:
      'Accursed humanoid citizens of fallen Dracobaltia sealed in Naraku—NOT dragons. Watch out for their Poison-inflicting acid sprays and bites, keep Remedies handy, and drop packs quickly with Fire BOM spells or instant Killsights.',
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
      'Defensive barriers and garrison corridors starting in Chapter 2 (The Capture of Togoreth Stronghold), plus later RTS and stronghold operations.',
    baseHp: '2,000',
    affinities: 'Stationary construct; takes steady physical and elemental damage.',
    statusImmunities: 'Status Immune; Killsight Immune.',
    sightWindow: 'No sight flashes—focus sustained attacks or charged spells until destroyed.',
    dropsAndPhantoma: 'No spoils or Phantoma; clears sector barriers and halts linked reinforcements.',
    tactics:
      'Focus heavy weapon combos or charged BOM/ROK spells to shatter the gate quickly and open locked sectors.',
  },
  {
    id: 'best-38',
    rubicusNumber: 38,
    name: 'Golem',
    category: 'Dominion & Constructs',
    locations:
      'Chapter 2 (The Capture of Togoreth Stronghold — optional), NG+ Chapter 2 Code Crimson (Operation Breakthrough), NG+ Machina’s Struggle (Area 3 — SO unlocks Titan), and Chapter 8 (Invasion of the Rursus).',
    baseHp: '20,000 (Ch. 2) / 2,800 (Ch. 7 Code Crimson) / 3,500 (Ch. 8)',
    affinities:
      'Resists ALL elements (×0.4) and is Earth Immune; in Ch. 7 Code Crimson, takes extra physical damage (×1.2–1.5).',
    statusImmunities: 'Status Immune; Killsight Immune; immune to knockback.',
    sightWindow: 'Breaksight deals 1% HP; opens cleanly after heavy fist slams and ground shockwaves.',
    dropsAndPhantoma:
      'Area 3 Special Order in Machina’s Struggle unlocks the Titan Eidolon. (Note: the playable Golem Eidolon itself unlocks from clearing Ch. 3 The Infiltration of Iscah.)',
    tactics:
      'Never stand directly in front of its slow windups—roll outside the shockwave ring and use physical strikes and Breaksights rather than elemental magic.',
    isBoss: true,
  },

  // =========================================================================
  // 5. WILD BEASTS, FLANS, EYES & BOMBS (23 entries: best-39..best-61)
  // =========================================================================
  {
    id: 'best-39',
    rubicusNumber: 39,
    name: 'Hundlegs',
    variants: 'Pricklepede',
    category: 'Wild Beasts & Elementals',
    locations:
      'Rubrum and Togoreth world-map plains (10× Hundlegs for Mi-Go’s Dam-sir in Distress Task); Pricklepede appears in Expert Trial 7-L (Dominating the Dragon’s Nest).',
    affinities: 'Hundlegs is weak to Fire (×2.0). Pricklepede is neutral to all elements (no Fire weakness).',
    statusImmunities: 'Hundlegs is vulnerable to Killsight and ailments; Pricklepede is Status and Killsight Immune.',
    sightWindow: 'Only Killsight appears (no Breaksight) during leaping bites.',
    dropsAndPhantoma: 'Hundlegs drops Insect Oil (25%, Esuna); Generic Tier 1–4 Phantoma (Pricklepede drops no items).',
    tactics:
      'Sweep open-field Hundlegs groups with Fire BOM spells or quick Killsights. Against Pricklepedes in Expert Trial 7-L, rely on steady damage since they ignore Killsight.',
  },
  {
    id: 'best-40',
    rubicusNumber: 40,
    name: 'Ankheg',
    category: 'Wild Beasts & Elementals',
    locations:
      'Old Lorica and arid world-map zones (10× Ankhegs in Old Lorica required for Chapter 7 Monster Pursuit VI Task).',
    affinities: 'Weak to Fire (×2.0); elemental spells pierce its carapace cleanly.',
    statusImmunities: 'Vulnerable to Killsight and standard ailments.',
    sightWindow: 'Only Killsight appears (no Breaksight) as it erupts from the ground or lunges.',
    dropsAndPhantoma: 'Drops Insect Oil (25%, Esuna); Generic Phantoma.',
    tactics:
      'Watch the ground tremor before it surfaces, dodge sideways, and clear it immediately with Fire spells or Killsight.',
  },
  {
    id: 'best-41',
    rubicusNumber: 41,
    name: 'Capparwire',
    variants: 'Thorndrake',
    category: 'Wild Beasts & Elementals',
    locations:
      'Togoreth plains and woodland encounters (3× Tree Sap for Chapter 3 Slayer’s Spoils II Task); Thorndrake appears in Expert Trial 7-F (Wyverns in the Woods).',
    affinities: 'Weak to Fire (×2.0).',
    statusImmunities: 'Capparwire is vulnerable to Killsight; Thorndrake is Status and Killsight Immune.',
    sightWindow: 'Only Killsight appears (no Breaksight) during lunging root strikes.',
    dropsAndPhantoma: 'Capparwire drops Tree Sap (25%, Regen); Generic Tier 1–4 Phantoma (Thorndrake drops no items).',
    tactics:
      'Burn clusters down with Fire BOM while farming Tree Sap in Togoreth; against Thorndrakes in Wyverns in the Woods, finish them with Fire damage rather than waiting for Killsight.',
  },
  {
    id: 'best-42',
    rubicusNumber: 42,
    name: 'Mandragora',
    category: 'Wild Beasts & Elementals',
    locations:
      'Roshana Province and Orience forests (15× Mandragoras required for Roshana’s Do unto Others Task, which leads to l’Cie Augusta’s Crystal).',
    affinities: 'Weak to Fire (×2.0).',
    statusImmunities: 'Vulnerable to Killsight and stagger.',
    sightWindow: 'Only Killsight appears (no Breaksight) while winding up screams and spinning hops.',
    dropsAndPhantoma: 'Drops Tree Sap (25%, Regen); Generic Phantoma.',
    tactics:
      'Wipe groups quickly with Fire BOM-II before their screams interrupt your squad.',
  },
  {
    id: 'best-43',
    rubicusNumber: 43,
    name: 'Flame Flan',
    variants: 'Crème Brûlée, Inferno',
    category: 'Wild Beasts & Elementals',
    locations:
      'Rilochy Province and Orience plains (10× Flame Flans for Rilochy’s Plight of the Pilgrims Task); Crème Brûlée in Ch. 5 The Battle of Judecca; Inferno in Jubanla Region.',
    affinities:
      'Near-immune to physical hits (Ballistic ×0.05, Melee ×0.15); Absorbs Fire (×0.75); Weak to Ice (×2.0). Inferno is also immune to Lightning, Water, Earth, and Wind.',
    statusImmunities: 'Burn Immune; vulnerable to instant Killsight.',
    sightWindow:
      'Killsight opens during bouncing tackles and casts; Inferno opens a 19% Breaksight (Crème Brûlée has no Breaksight).',
    dropsAndPhantoma:
      'Drops Fire Shard (Aura) and Flan Ooze (Trance + Quick; 100% from Inferno); Fire-type Tier 2–4 Phantoma.',
    tactics:
      'Physical weapons barely scratch Flans—use Blizzard spells exclusively and never cast Fire (it heals them).',
  },
  {
    id: 'best-44',
    rubicusNumber: 44,
    name: 'Ice Flan',
    variants: 'Blancmange, Asmodeus',
    category: 'Wild Beasts & Elementals',
    locations: 'Frigid highlands, Northern regions, and optional dungeons.',
    affinities:
      'Near-immune to physical hits (Ballistic ×0.05, Melee ×0.15); Absorbs Ice (×0.75); Weak to Fire (×2.0).',
    statusImmunities: 'Freeze Immune; vulnerable to Killsight.',
    sightWindow: 'Flashes Killsight and Breaksight during lunge hops and spell windups.',
    dropsAndPhantoma: 'Drops Ice Shard (Protect) and Flan Ooze (Trance + Quick); Ice-type Phantoma.',
    tactics:
      'Skip physical attacks and use Fire BOM-II or RF spells to melt Ice Flans rapidly while avoiding Frost attacks.',
  },
  {
    id: 'best-45',
    rubicusNumber: 45,
    name: 'Electric Flan',
    variants: 'Gateau Shockalot, Kukulcan',
    category: 'Wild Beasts & Elementals',
    locations:
      'Storm-prone Orience regions and Ultima Ground Zero (Kukulcan variant in locked kill-rooms).',
    affinities:
      'Near-immune to physical hits (Ballistic ×0.05, Melee ×0.15); Absorbs Lightning (×0.75); Weak to Fire (×1.75) and Ice (×1.5).',
    statusImmunities: 'Shock Immune; vulnerable to Killsight.',
    sightWindow: 'Exposes Breaksight and Killsight during electric discharges and bounces.',
    dropsAndPhantoma:
      'Drops Lightning Shard (Quick) and Flan Ooze (Trance + Quick); Lightning-type Phantoma.',
    tactics:
      'Equip Ribbon or Shock protection against Kukulcan in Ultima Ground Zero and clear packs with Fire or Blizzard BOM-II.',
  },
  {
    id: 'best-46',
    rubicusNumber: 46,
    name: 'Aqua Flan',
    variants: 'Agave Syrup, Zabaione, Megamarina',
    category: 'Wild Beasts & Elementals',
    locations:
      'Rubrum plains (10× Aqua Flans for Corsi’s Bragging Rights Task — awards HP Enhancer) and Northern Corridor.',
    affinities:
      'Near-immune to physical hits (Ballistic ×0.05, Melee ×0.15); Absorbs Water (×0.25); Weak to Lightning (×2.25), Ice (×2.0), and Fire (×1.75). Zabaione is Ice Immune.',
    statusImmunities: 'Burn Immune; vulnerable to Killsight.',
    sightWindow: 'Flashes Killsight during hopping slams and water/ice bursts.',
    dropsAndPhantoma:
      'Drops Ice Shard (Protect) and Flan Ooze (Trance + Quick); Generic / High-Level Phantoma (not Elemental-type like the other three Flans).',
    tactics:
      'Clear Corsi’s Bragging Rights early in Chapter 2 Free Time 3 using Thunder SHG or Fire BOM for an easy +100 HP Enhancer.',
  },
  {
    id: 'best-47',
    rubicusNumber: 47,
    name: 'Evil Eye',
    variants: 'Petrifeye, Ahriman',
    category: 'Wild Beasts & Elementals',
    locations:
      'Iscah plains (6× Evil Eyes for Rokol’s Challenged by a Child Task — awards MP Enhancer; Ahriman in Iscah forests) and Ch. 5 The Battle of Judecca (Petrifeye).',
    affinities: 'Weak to Melee (×1.25), Fire (×1.25), and Wind (×1.2).',
    statusImmunities: 'Stop Immune; vulnerable to instant Killsight.',
    sightWindow:
      'Opens Killsight while charging gaze beams or swooping; Ahriman also opens a 19% Breaksight (Petrifeye has no Breaksight).',
    dropsAndPhantoma:
      'Drops Light Feather (50% from Evil Eye & Ahriman — 5× needed for Slayer’s Spoils III; Petrifeye drops no items); Generic Tier 2–4 / High-Level Tier 1–3 Phantoma.',
    tactics:
      'Note that Azurr’s A Watchdog’s Wish Task requires Floating Eyes, not Evil Eyes. Use King, Ace, or Fire RF spells for fast Killsight farming.',
  },
  {
    id: 'best-48',
    rubicusNumber: 48,
    name: 'Bat Eye',
    variants: 'Toxifeye, Vertigo',
    category: 'Wild Beasts & Elementals',
    locations:
      'Rubrum forests (2× Vertigos required for Ch. 2 Monster Pursuit Task), Ch. 5 The Battle of Judecca (Toxifeye), caverns, and Black Tortoise Crevasse.',
    affinities: 'Weak to Melee (×1.25), Fire (×1.25), and Wind (×1.2); resists Ballistic (×0.8).',
    statusImmunities: 'Poison Immune; vulnerable to instant Killsight.',
    sightWindow:
      'Flashes Killsight during swoops and gaze windups; Vertigo opens a 19% Breaksight (Toxifeye has no Breaksight).',
    dropsAndPhantoma:
      'Drops Light Feather (50% Bat Eye, 100% Vertigo; Toxifeye drops no items); Generic/High-Level Phantoma (Tier 4 Rouge/Cobalt/Topaz in Black Tortoise Crevasse).',
    tactics:
      'Vertigo in Rubrum forests is both a guaranteed 100% Light Feather source and the target for Monster Pursuit—bring Fire spells or fast ranged Killsights.',
  },
  {
    id: 'best-49',
    rubicusNumber: 49,
    name: 'Dark Eye',
    variants: 'Vilifeye, Buer',
    category: 'Wild Beasts & Elementals',
    locations:
      'Eibon forests (Buer), Ch. 7 The Kingdom’s Final Hours (Vilifeye), Black Tortoise Crevasse, Ultima Ground Zero, and Chapter 8.',
    affinities: 'Weak to Melee (×1.25), Fire (×1.25), and Wind (×1.2); resists Ballistic (×0.8).',
    statusImmunities: 'Killsight Immune across Dark Eye, Vilifeye, and Buer; inflicts heavy status ailments.',
    sightWindow:
      'Buer opens a 19% Breaksight while charging dark rays (Vilifeye has no Breaksight); Killsight does not work.',
    dropsAndPhantoma:
      'Drops Light Feather (50% Dark Eye & Buer; Vilifeye drops no items); High-Level Tier 1–3 / Tier 4 Phantoma in Black Tortoise Crevasse.',
    tactics:
      'Do not wait for a Killsight kill—burn them down quickly with Fire BOM-II or fast aerial melee before their status gazes land.',
  },
  {
    id: 'best-50',
    rubicusNumber: 50,
    name: 'Floating Eye',
    variants: 'Plague',
    category: 'Wild Beasts & Elementals',
    locations:
      'Azurr District forests (8× Floating Eyes for Azurr’s A Watchdog’s Wish Task — awards MPV-B2 Trunk Key for l’Cie Aloe’s Crystal) and Black Tortoise Crevasse (Lv. 72 Floating Eyes & Plague).',
    affinities: 'Weak to Melee (×1.25), Fire (×1.25), and Wind (×1.2); resists Ballistic (×0.8).',
    statusImmunities:
      'Standard Floating Eye is Killsight Immune; Plague (Black Tortoise Crevasse) IS vulnerable to instant Killsight.',
    sightWindow:
      'Plague exposes both Killsight and a 19% Breaksight before beam/gaze attacks; standard Floating Eye ignores Killsight.',
    dropsAndPhantoma:
      'Drops Light Feather (50% Floating Eye, 100% Plague); prime Tier-4 Phantoma (Rouge, Cobalt, Topaz) farm in Black Tortoise Crevasse on Officer when finished with matching elemental spells.',
    tactics:
      'Finish Lv. 72 eyes in Black Tortoise Crevasse with Fire, Ice, or Lightning spells to stockpile Tier-4 Phantoma—avoid finishing with Ultima or Meteor if farming colored Phantoma.',
  },
  {
    id: 'best-51',
    rubicusNumber: 51,
    name: 'Bomb',
    variants: 'Pyronade, Lavaball',
    category: 'Wild Beasts & Elementals',
    locations:
      'Corsi Cave, Northern Corridor (Lavaball; 4× Bombs for Keziah’s Tonic with a Bang), Jubanla Region (6× for Monster Pursuit IV), Rilochy Province (10× for Shakara’s Boom or Bust), and Ch. 5 The Battle of Judecca (Pyronade).',
    affinities: 'Absorbs Fire (×0.3); Weak to Ice (×1.5) and Wind (×1.2).',
    statusImmunities: 'Burn and Knockback Immune; swells and self-destructs if damaged slowly.',
    sightWindow:
      'Killsight opens while swelling or charging tackles; Lavaball also exposes a 19% Breaksight (Pyronade has no Breaksight).',
    dropsAndPhantoma:
      'Drops Fire Shard (Aura — needed for Aqvi’s Spelunk and Search & Slayer’s Spoils IV) and Bomb Core (100% from Lavaball); Fire-type Tier 2–4 Phantoma.',
    tactics:
      'Snipe Killsight immediately before it completes self-destruct, or finish it cleanly with Blizzard spells.',
  },
  {
    id: 'best-52',
    rubicusNumber: 52,
    name: 'Ice Bomb',
    variants: 'Cryonade, Krysta',
    category: 'Wild Beasts & Elementals',
    locations:
      'Cetme District snowfields (Krysta), Ch. 5 The Battle of Judecca (Cryonade), cold highlands, and elemental dungeons.',
    affinities: 'Absorbs Ice (×0.3); Weak to Fire (×1.5) and Wind (×1.2).',
    statusImmunities: 'Freeze and Knockback Immune; self-destructs after swelling.',
    sightWindow:
      'Killsight flashes during lunges and self-destruct windups; Krysta opens a 19% Breaksight (Cryonade has no Breaksight).',
    dropsAndPhantoma:
      'Drops Ice Shard (Protect) and Bomb Core (100% from Krysta); Ice-type Tier 2–4 Phantoma.',
    tactics:
      'Intercept its swelling phase with a ranged Killsight or Fire RF/BOM burst before it explodes.',
  },
  {
    id: 'best-53',
    rubicusNumber: 53,
    name: 'Thunder Bomb',
    variants: 'Perkunas, Galvanade',
    category: 'Wild Beasts & Elementals',
    locations:
      'Northern Corridor, North Togoreth (6× Perkunas for Ch. 3 Monster Pursuit II Task), Ultima Ground Zero (Perkunas), and Expert Trial 7-D (Operation Dragon Slayer — Galvanade).',
    affinities:
      'Absorbs Lightning (×0.3); Weak to Wind (×1.2); resists Water and Earth (×0.5); takes neutral (×1.0) Fire and Ice damage.',
    statusImmunities: 'Shock and Knockback Immune; self-destructs when provoked.',
    sightWindow: 'Opens Killsight while charging shocks and swelling (Galvanade has no Breaksight).',
    dropsAndPhantoma:
      'Drops Lightning Shard (Quick) and Bomb Core (Aura + Trance); Lightning-type Tier 2–4 Phantoma.',
    tactics:
      'Never linger beside a swelling Perkunas—tag its Killsight at range or clear with Fire or Blizzard spells.',
  },
  {
    id: 'best-54',
    rubicusNumber: 54,
    name: 'Doublicorn',
    variants: 'Demonicorn, Great Tauricorn, Dualistag',
    category: 'Wild Beasts & Elementals',
    locations:
      'Iscah and Togoreth regions (Great Tauricorn), NG+ Ch. 2 Code Crimson (Operation Breakthrough Area 14 — Demonicorn SO unlocks Quake), and Ch. 7 The Kingdom’s Final Hours (Dualistag).',
    affinities:
      'Weak to Fire (×1.5); resists Ballistic (×0.6) and Piercing/Cleaving (×0.8). Dualistag resists Ballistic (×0.8) and Ice/Lightning/Water/Earth/Wind (×0.7).',
    statusImmunities: 'Resists flinching during charging rushes; vulnerable to instant Killsight.',
    sightWindow: 'Breaksight deals 16% HP during charge recovery and rear-up slams.',
    dropsAndPhantoma:
      'Drops Thick Hide (50%, Endure) and Beast Horn (50% from Great Tauricorn); Generic Tier 2–4 Phantoma.',
    tactics:
      'Sidestep its straight-line horn charge and punish the 16% Breaksight with Fire magic or Impact melee. Watch for Area 14 in Operation Breakthrough to unlock Quake.',
  },
  {
    id: 'best-55',
    rubicusNumber: 55,
    name: 'Diceratops',
    variants: 'Red Demonicorn, Juggernaut',
    category: 'Wild Beasts & Elementals',
    locations:
      'High-level Orience plains, Ch. 7 The Kingdom’s Final Hours (Red Demonicorn), and Ultima Ground Zero Blast Site (Juggernaut).',
    affinities:
      'Weak to Fire (×1.5); resists Ballistic (×0.6) and Piercing/Cleaving (×0.7–0.8; Red Demonicorn also resists Impact ×0.85).',
    statusImmunities: 'Resistant to frontal knockback while charging; vulnerable to instant Killsight.',
    sightWindow: 'Breaksight deals 16% HP at the end of charging tramples and horn sweeps.',
    dropsAndPhantoma:
      'Drops Thick Hide (50%, Endure) and Beast Horn (50% from Juggernaut); Generic Tier 2–4 Phantoma.',
    tactics:
      'Roll sideways out of its horn sweep and burn it down with Fire spells or 16% Breaksights. (Note: Juggernaut in Ultima Ground Zero belongs to Diceratops, not Doublicorn.)',
  },
  {
    id: 'best-56',
    rubicusNumber: 56,
    name: 'Wendigo',
    variants: 'Glasya Labolas',
    category: 'Wild Beasts & Elementals',
    locations:
      'Warmer wilds (Dragon Sanctuary forests, West Nesher), Cetme District (Glasya Labolas), and Tower of Agito Floor 3 (100× Lv. 128 Glasya Labolas).',
    baseHp: '4,250 (Glasya Labolas)',
    affinities:
      'Weak to Fire, Ice, Earth, and Wind (×1.5); takes full neutral physical damage (×1.0).',
    statusImmunities:
      'Knockback Immune; Glasya Labolas resists Killsight slightly and punches fast enough to punish sloppy magic-cancels. Punches inflict Poison, Stop, and Silence.',
    sightWindow: 'Breaksight deals 19–28% HP after overhead smashes and lunging swipes.',
    dropsAndPhantoma:
      'Drops Fury Bristle (75%, Aura) and Beast Flesh (25%); Tower Floor 3 Glasya Labolas is a premier Tier-5 Phantoma (Cinnabar/Cerulean/Golden/Indigo/Ivory) source.',
    tactics:
      'In-game Rubicus places Snow Giant above Wendigo (#56/#57). Unlike Snow Giant, Wendigo and Glasya Labolas are weak to Ice as well as Fire—on Tower Floor 3, charge Fire or Blizzard BOM-II while moving instead of canceling into their fast punches. Tagisu’s Crystal waits at the stairwell right after Floor 3.',
  },
  {
    id: 'best-57',
    rubicusNumber: 57,
    name: 'Snow Giant',
    variants: 'Snowsquatch, Sledgefist Giant, Sasquatch',
    category: 'Wild Beasts & Elementals',
    locations:
      'Chapter 4 (Escaping the Imperial Capital — 2 Snow Giants SO unlocks Thunder ROK-II) and frigid mountain/snowfield regions.',
    baseHp: '27,400 (Sledgefist Giant)',
    affinities: 'Weak to Fire (×2.5); Immune to Ice; resists Lightning (×0.75).',
    statusImmunities: 'Heavy frame resists light stagger.',
    sightWindow: 'Breaksight opens cleanly after heavy punches and ground slam recoveries.',
    dropsAndPhantoma: 'Drops Fury Bristle (Aura) and Beast Flesh (25%); Generic/High-Level Phantoma.',
    tactics:
      'In-game Rubicus lists Snow Giant as #56 and Wendigo as #57. Never use Ice spells here—dodge its slow overhead slams and melt it with Fire BOM-II (×2.5 weakness).',
  },
  {
    id: 'best-58',
    rubicusNumber: 58,
    name: 'Lesser Coeurl',
    variants: 'Lesser Coeurl (Leader)',
    category: 'Wild Beasts & Elementals',
    locations:
      'Corsi Cave (3× required for McTighe’s A Vogue Dilemma Task) and Rubrum forests.',
    affinities: 'Weak to Fire (×2.0); takes full physical damage.',
    statusImmunities: 'Status Immune and Killsight Immune.',
    sightWindow:
      'Killsight does not work; Lesser Coeurl (Leader) exposes a 19% Breaksight before pounces and whisker arcs.',
    dropsAndPhantoma:
      'Regular Lesser Coeurls award Pretty Pelt (100%, Aura + Protect) when they surrender after you defeat the room Leader first (Corsi Cave Area 6 Lesser Coeurl Leader or Area 8 Coeurl — Leader itself drops no items; Carla also gifts one in Ch. 2 FT2); Generic Phantoma.',
    tactics:
      'Use Fire spells or fast combos rather than fishing for Killsight. When collecting Pretty Pelts in Corsi Cave, defeat the room’s Leader first while regular Lesser Coeurls are still alive, then search the surrendered Lesser Coeurls.',
  },
  {
    id: 'best-59',
    rubicusNumber: 59,
    name: 'Coeurl',
    category: 'Wild Beasts & Elementals',
    locations:
      'Mid-to-late world-map forests and Tower of Agito Floor 2 (100× Lv. 128 Coeurls).',
    baseHp: '1,600',
    affinities: 'Weak to Fire (×2.0).',
    statusImmunities: 'Status Immune, Knockback Immune, and Killsight Immune.',
    sightWindow: 'Breaksight deals 6% HP before pounces and Blaster discharges (Killsight does not work).',
    dropsAndPhantoma: 'High-Level Tier 1–3 Phantoma (high-tier Phantoma in Tower Floor 2).',
    tactics:
      'On Tower of Agito Floor 2 (spawns scale 2 → 3 → 4 at once), keep mid-range distance and group them with charged Firaga BOM-II so respawns stay predictable.',
  },
  {
    id: 'best-60',
    rubicusNumber: 60,
    name: 'Marduk',
    category: 'Wild Beasts & Elementals',
    locations:
      'Roshana forests (2× Marduks required for Rama’s Prevailing over Prejudice Task) and Concordia wilds.',
    baseHp: '8,000',
    affinities:
      'Weak to Fire (×1.25); resists Ballistic (×0.5), Piercing/Cleaving (×0.75), and Ice/Water (×0.5).',
    statusImmunities: 'Immune to almost all ailments (partially resists Defense Down); Killsight Immune.',
    sightWindow: 'Breaksight deals 13% HP during swoop landings and charge windups.',
    dropsAndPhantoma:
      'Drops Beast Horn (50%, 100% HP/MP + Freecast) and Light Feather (50%, Freecast); High-Level Phantoma.',
    tactics:
      'Keep medium distance to read its swoop, dodge aside, and punish the 13% Breaksight with Fire magic or Impact melee.',
  },
  {
    id: 'best-61',
    rubicusNumber: 61,
    name: 'Mushussu',
    category: 'Wild Beasts & Elementals',
    locations:
      'High-level wilds and Tower of Agito Floor 4 (100× Lv. 128 Mushussus).',
    baseHp: '5,250',
    affinities:
      'Weak to Fire (×1.25); resists Ballistic (×0.5), Piercing/Cleaving (×0.75), and Ice/Water (×0.5).',
    statusImmunities: 'Immune to almost all ailments (partially resists Defense Down); Killsight Immune; frenzies at low HP.',
    sightWindow: 'Breaksight deals 13% HP after poison-bubble sprays and lunges.',
    dropsAndPhantoma:
      'Drops Beast Horn (50%) and Light Feather (50%); High-tier Phantoma on Tower Floor 4.',
    tactics:
      'On Tower of Agito Floor 4 (spawns 1 → 2 → 3 at 30/70 kills), Mushussus start asleep—wake them with charged Firaga BOM-II or Ultima, dodge poison bubbles, and finish them before their low-HP frenzy.',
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
    statusImmunities: 'High stagger resistance; capable of knocking out underleveled cadets in one hit in Bethnel Caverns.',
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
    statusImmunities: 'High stagger resistance; tail-spin animation grants brief invulnerability.',
    sightWindow: 'Breaksight deals 2% HP; appears after tail spin and double-claw finisher.',
    dropsAndPhantoma:
      'Drops Beast Horn (50%) and Beast Flesh (50%); Tower Floor 5 Kings drop Generic Tier-5 Phantoma (Indigo / Ivory).',
    tactics:
      'In Tower of Agito Floor 5 (1 until 50 kills, then 2 at once), dodge charges sideways, respect the invulnerable tail spin, and keep moving with Firaga BOM-II to preserve colored/Tier-5 Phantoma drops.',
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
    baseHp: '3,500 (Adamantortoise) / 20,000 (Jossai)',
    affinities:
      'Weak to Ice (×1.5); resists Fire and Water (×0.5) and Lightning (×0.75); Jossai has 250 DEF.',
    statusImmunities: 'Heavy physical defense resists light attacks.',
    sightWindow: 'Breaksight deals 13% HP; opens after heavy stomps and lunging bites.',
    dropsAndPhantoma: 'Drops Turtle Shell (100%, Protect + Regen); High-grade Phantoma.',
    tactics:
      'Use Blizzard spells or high-crit defense-bypassing strikes (Jack, Eight) to punch through its thick shell while dodging stomps.',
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
    statusImmunities: 'Partially resists Odin’s Zantetsuken; heavy physical defense.',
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
    baseHp: '2,750',
    affinities: 'Weak to Ice (×2.0); Immune to Earth and Wind; resists Ballistic (×0.6) and Fire (×0.6).',
    statusImmunities: 'Immune to most ailments (still takes Defense Down fairly well); untargetable while burrowed underground.',
    sightWindow: 'Breaksight deals 13% HP as it breaches the sand or winds up swallows.',
    dropsAndPhantoma: 'Drops Beast Flesh (100%, 100% HP/MP + Trance); High-Level Phantoma.',
    tactics:
      'Watch the moving sand plume, dodge right as it erupts, and immediately punish its surfaced Breaksight with Blizzard BOM-II (×2.0 weakness) before it dives again.',
  },
  {
    id: 'best-70',
    rubicusNumber: 70,
    name: 'Landworm',
    category: 'Apex Monsters',
    locations: 'High-level arid regions (Old Lorica / Northern Valley).',
    baseHp: '3,750',
    affinities: 'Weak to Ice (×2.0); Immune to Earth and Wind; resists Ballistic (×0.6) and Fire (×0.6).',
    statusImmunities: 'Immune to most ailments (still takes Defense Down fairly well); untargetable while submerged.',
    sightWindow: 'Breaksight deals 13% HP right after erupting and lunging.',
    dropsAndPhantoma: 'Drops Beast Flesh (100%, 100% HP/MP + Trance); High-Level Phantoma.',
    tactics:
      'Treat like a tougher Sandworm—stay in motion while it tunnels, dodge the breach, and hit it hard with Blizzard BOM-II or Ultima.',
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
    statusImmunities: 'Zero Stun resistance (very easy to stun!).',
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
    statusImmunities: 'Zero Stun resistance (easily stunned!).',
    sightWindow: 'Breaksight deals 6% HP; opens after sweeping greatsword swings.',
    dropsAndPhantoma:
      'Drops Mega-Potion (50%), X-Potion (25%), Hi-Potion (12.5%), Megalixir (12.5%); Generic Tier 3–5 Phantoma.',
    tactics:
      'Same core vulnerabilities as Iron Giant with higher HP—interrupt it with Earthquake or bait the wide sword cleave for safe Breaksight punishes.',
  },
  {
    id: 'best-73',
    rubicusNumber: 73,
    name: 'Cactuar',
    category: 'Apex Monsters',
    locations:
      'Akademeia roaming encounter (Terrace, Airship Landing, Chocobo Ranch, Back Garden — Ch. 3 drop is l’Cie Yugino’s Crystal; also drops Cactuar Blossom for Naghi’s Secret Agent Agito IV) and rare world-map spawns.',
    baseHp: '2,000',
    affinities: 'Fast runner; rapid-fire cadets and instant lock-on excel.',
    statusImmunities: 'Easily stunned; strongly resists Killsight; flees rapidly.',
    sightWindow: 'Breaksight deals 28% HP while posing or pausing.',
    dropsAndPhantoma: 'Drops Cactus Spine (25%, Quick); Generic Phantoma.',
    tactics:
      'In Akademeia, sprint up and catch it on foot; in battle, stun it or lock on immediately with King, Ace, or Eight to drop it before it flees.',
  },
  {
    id: 'best-74',
    rubicusNumber: 74,
    name: 'Kactuar',
    category: 'Apex Monsters',
    locations: 'Rare desert and high-level world-map spawns (Berith Desert / Northern regions).',
    baseHp: '2,000',
    affinities: 'High-evasion Cactuar variant; fast homing attacks and instant spells work best.',
    statusImmunities: 'Easily stunned; strongly resists Killsight; dangerous needle bursts.',
    sightWindow: 'Breaksight deals 28% HP during needle windups.',
    dropsAndPhantoma: 'Drops Cactus Spine (100%, Quick); High-Level Phantoma.',
    tactics:
      'Stun it or use instant lock-on attacks (Ace, King, RF magic) and dodge sideways when it pauses to fire needles.',
  },
  {
    id: 'best-75',
    rubicusNumber: 75,
    name: 'Blooming Cactuar',
    category: 'Apex Monsters',
    locations: 'Rare world-map encounters in late-game Orience regions.',
    baseHp: '2,000',
    affinities: 'Rare Cactuar variant; fast ranged bursts and wide BOM-II spells prevent escapes.',
    statusImmunities: 'Easily stunned; strongly resists Killsight; high flee tendency.',
    sightWindow: 'Breaksight deals 28% HP during attack pauses.',
    dropsAndPhantoma: 'Drops Cactus Spine (100%, Quick); High-Level Phantoma.',
    tactics:
      'Open with Stun or a fast ranged leader and burst it down before it sprints off the field.',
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
    statusImmunities: 'Zero flinch resistance (easily staggered by rapid hits!).',
    sightWindow: 'Breaksight deals 19% HP; opens during Chef’s Knife and Everyone’s Grudge windups.',
    dropsAndPhantoma:
      'Drops Anima Lantern (50% — permanent Reraise until KO, top endgame survival item); Generic Tier 2–4 Phantoma (Violet Phantoma in Tower Floor 1).',
    tactics:
      'Chain magic-canceled Firaga BOM-II up close to keep them constantly staggered thanks to zero Flinch resistance. Farm Tower Floor 1 for Anima Lanterns and Violet Phantoma.',
  },

  // =========================================================================
  // 7. SUPERBOSS & RURSUS (PANDAEMONIUM) (5 entries: best-77..best-81)
  // =========================================================================
  {
    id: 'best-77',
    rubicusNumber: 77,
    name: 'The Nox Suzaku',
    spoilerSafeName: 'Crimson Sky Superboss',
    variants: 'Unidentified Target (Ch. 1)',
    category: 'Superboss & Rursus',
    locations:
      'World Map sky anomaly starting Chapter 7 of Playthrough 2 (after clearing Chapter 6 Code Crimson The Last Line of Defense and harvesting 500 Phantoma; Lv. 200).',
    baseHp: '1,300 (scales to ~80,000+ at Lv. 200)',
    affinities:
      'Neutral to all elements. (Note: the scripted Ch. 1 Unidentified Target absorbs ALL physical and elemental damage.)',
    statusImmunities: 'Immune to all status ailments, Knockback, Killsight, and Instant Death.',
    sightWindow: 'Breaksight deals 5% HP when it descends after luring.',
    dropsAndPhantoma:
      'S-Rank rewards: Soul of Thamasa (50%), Crystal Shard, or Juggernaut Badge (Finis); A-Rank can award Gold Hairpin.',
    tactics:
      'Do NOT defeat the shadow helpers—let your active cadet fall (with Reraise active via Anima Lantern or Rem’s Undying Wish) to lure The Nox Suzaku into the open, then unleash Ultima. Approaching it with Setzer’s missile turret also enables the 99,999,999 Gil farming trick.',
    isBoss: true,
  },
  {
    id: 'best-78',
    rubicusNumber: 78,
    name: 'Cube',
    category: 'Superboss & Rursus',
    locations: 'Chapter 8 (Invasion of the Rursus — Pandaemonium).',
    baseHp: '1,000',
    affinities: 'Weak to Ice (×2.0); takes normal physical and other elemental damage.',
    statusImmunities: 'Status Immune; Killsight Immune.',
    sightWindow: 'Killsight does not work; destroy quickly with Blizzard spells or ranged combos.',
    dropsAndPhantoma: 'No Phantoma drop; Eidolons cannot be summoned in Pandaemonium.',
    tactics:
      'Keep Cure and Potions stocked in Chapter 8 since HP does not recover automatically in Pandaemonium. Shatter Cubes quickly with Blizzard BOM-II or RF spells (×2.0 Ice weakness).',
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
      'Chapter 6 (The Clash on Big Bridge), NG+ Machina’s Struggle, Chapter 8 (Invasion of the Rursus), and Playthrough 3+ World Map Black Portals (Old Lorica → Azurr → Rilochy → Innsmouth).',
    affinities: 'Neutral to all elements; Eidolons are forbidden in the True Gilgamesh solo duel.',
    statusImmunities: 'Logged in Historical Personae; boss immunity to Killsight and instant-death tricks.',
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
    affinities: 'Scripted survival encounter; logged in Historical Personae rather than the main Rubicus enemy list.',
    statusImmunities: 'Invulnerable to standard defeat in Playthrough 1.',
    sightWindow:
      'Survive roughly 3 minutes until Nimbus withdraws (no countdown clock appears on screen). Land 30 hits during the Special Order for Tiz’s Prayer.',
    dropsAndPhantoma: 'No drops; Special Order awards Tiz’s Prayer.',
    tactics:
      'Deploy a single agile dodger (Ace or Eight), strafe sideways around the glowing ground light-pillar sigils, and weave fast hits if chasing the 30-hit Special Order.',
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
      'Logged in Rubicus Historical Personae rather than the 81-entry enemy list. Refer to Dáinsleif (#22) for the Chapter 1 combat encounter.',
    isBoss: true,
  },
];

// Notable battlefield foes that do not occupy a slot in the 81-entry Rubicus Enemy Compendium.
export const NON_RUBICUS_ENCOUNTERS: readonly NonRubicusEncounterEntry[] = [
  {
    id: 'nonrub-01',
    name: 'Autoturret',
    locations:
      'Mission 1 (McTighe Area 5), Mission 2 (Operation Reconquista SE woods), and later Militesi strongholds & RTS fields.',
    role: 'Stationary imperial gun emplacement (no Rubicus entry or Phantoma).',
    tactics:
      'Destroy from range with Trey, King, Ace, or Thunder magic. In Operation Reconquista, clearing the SE forest Autoturret unlocks direct unit orders at Domain 1.',
  },
  {
    id: 'nonrub-02',
    name: 'Five-Star Dragon',
    locations: 'Chapter 5 (The Battle of Judecca — airship cannon dragon wave).',
    role: 'Scripted aerial target during the airship turret sequence (no Rubicus entry).',
    tactics:
      'Sweep the gun turret steadily across incoming waves and focus fire on large charging dragons before they ram the airship.',
  },
  {
    id: 'nonrub-03',
    name: 'Dominion Legionary & Agito Cadet',
    locations:
      'NG+ Machina’s Struggle and special skirmishes.',
    role: 'Rubrum allied/scripted human combatants (not listed in the 81-entry Rubicus enemy list).',
    tactics:
      'Watch ranged sightlines and prioritize objectives rather than farming them, since they do not add Rubicus progress.',
  },
  {
    id: 'nonrub-04',
    name: 'The Unseen & The Condemned',
    spoilerSafeName: 'Crimson Sky Shadow Helpers',
    locations: 'World Map sky anomaly (The Nox Suzaku encounter, Playthrough 2+).',
    role: 'Shadow minions orbiting the sky superboss (not listed in the 81-entry Rubicus enemy list).',
    tactics:
      'Do NOT defeat them—let them knock out your active cadet while Reraise is up so the main superboss descends within attack range.',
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
      'Akane’s DEF Enhancer trade (40× Smalt Phantoma), Area 7 Diamond Ore + 5 repeatable chests (Tier-12 ATK 46–54 weapons for all 14 cadets including Nine’s Voltaic Spear + weather gear), and l’Cie Urshanabi’s Crystal in Area 12 (Bed of the Behemoths).',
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
      'Locked kill-rooms holding Juggernauts (Diceratops), Kukulcans (Electric Flan), Perkunas (Thunder Bomb), and 3× Lv. 73 The Lost (magic-immune Freak variants).',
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
      '6 linear chambers: 100× Tonberries (Fl. 1), 100× Coeurls (Fl. 2), 100× Glasya Labolas [Wendigo] (Fl. 3), 100× Mushussus (Fl. 4), 100× Behemoth Kings (Fl. 5), and 1× Cosmic Malboro (Fl. 6).',
    keyRewards:
      'Fixed first-clear Agito Insignia (1 per playthrough), l’Cie Tagisu’s Crystal (Stairwell 3), Darksoul Swarm (Chamber of Decision, for Slayer’s Spoils VII → Soul of Thamasa), and reloadable Staircase Chests (Regal Crown, Adamant Armlet, Growth Egg, Assault Targe, Gold Hairpin, Enchanted Badge, Grand Mage’s Badge). Repeat clears roll Super Ribbon, Juggernaut Badge, Mog’s Lucky Charm, Soul of Thamasa, or Ribbon.',
    tactics:
      'Use Relic Terminals between floors to save and reload stairwell chests if hunting a specific accessory. Keep Anima Lantern Reraise up continuously, keep Floor 1 Tonberries staggered with magic-canceled Firaga BOM-II to restock Anima Lanterns, and finish Floor 6 Cosmic Malboro with charged Firaga BOM-II.',
  },
];
