import type {
  AccessoryEntry,
  CadetWeaponProfile,
  ConsumableOrSpoilEntry,
  PhantomaEntry,
  ShopEntry,
  SpellEntry,
} from '../types/guide';

export interface TrueGilgameshPortal {
  order: number;
  region: string;
  location: string;
  earliestAccess: string;
}

export interface TrueGilgameshSpecialOrder {
  condition: string;
  reward: string;
}

export interface TrueGilgameshGuide {
  title: string;
  minimumPlaythrough: string;
  whyPlaythrough3: string;
  prerequisites: string[];
  portalRotation: TrueGilgameshPortal[];
  duelRules: string[];
  specialOrders: TrueGilgameshSpecialOrder[];
}

export interface PhantomaDropRule {
  id: string;
  finishingBlow: string;
  dropBehavior: string;
  tacticalNote: string;
}

export interface PhantomaEnhancerTrade {
  id: string;
  enhancer: string;
  statGain: string;
  cost: string;
  location: string;
  notes?: string;
}

// ===========================================================================
// 1. ALL 14 CLASS ZERO CADETS & WEAPON PROGRESSION (ult-01..ult-14)
// 16 weapons per cadet (224 total). All verified Type-0 HD names and stats.
// ===========================================================================
export const CADET_WEAPON_PROFILES: CadetWeaponProfile[] = [
  {
    id: 'ult-01',
    cadet: 'Ace',
    weaponType: 'Cards',
    role: 'Mid-range homing DPS & best dodge in Class Zero',
    signatureAbilities: 'Cut Cards / Spirit Hand (MP regen), Blind Stud, Jackpot Triad, Wild Card',
    armory200Ks: "Magician's Deck (ATK 52, All Magic +10 — 35,000 Gil)",
    spp300KsDoubleExp: 'Hanafuda (ATK 58, Double EXP — 5,000 SPP)',
    finisArmory: 'Crazy Eights (ATK 62 — Mission Under Ceasefire Finis, 60,000 Gil)',
    ultimateWeapon: 'Black Trump',
    ultimateStats: 'ATK 68, 10% Instant Death',
    uniqueAccessory800Phantoma: "Oracle's Codex (All Magic +30, Auto-Endure)",
  },
  {
    id: 'ult-02',
    cadet: 'Deuce',
    weaponType: 'Flute',
    role: 'Short-range stun/support & walk-while-attacking sustained pressure',
    signatureAbilities: 'Crescendo, Tone Cluster, Concerto (Aura + Endure), Hymn of Healing',
    armory200Ks: 'Guardian Flute (ATK 51, Defense Magic +20 — 35,000 Gil)',
    spp300KsDoubleExp: 'Angel Flute (ATK 54, Double EXP — 5,000 SPP)',
    finisArmory: "Lamia's Flute (ATK 59 — Covering the Cadets Finis, 60,000 Gil)",
    ultimateWeapon: 'Elysian Whistle',
    ultimateStats: 'ATK 63, All Magic +60',
    uniqueAccessory800Phantoma: 'Seraphim Score (MP +50%, Auto-Regen)',
  },
  {
    id: 'ult-03',
    cadet: 'Trey',
    weaponType: 'Bow',
    role: 'Long-range sniper & #1 RTS overworld DPS',
    signatureAbilities: 'MAX Charge (Lv. 6), Concentrate (3–4× crit damage), Hawkeye, Firewall',
    armory200Ks: "Chiron's Bow (ATK 52 — 35,000 Gil)",
    spp300KsDoubleExp: 'Blessed Bow (ATK 56, Double EXP — 5,000 SPP)',
    finisArmory: "Artemis' Bow (ATK 62 — The Retreat from Roshana Finis, 60,000 Gil)",
    ultimateWeapon: "Yoichi's Bow",
    ultimateStats: 'ATK 69, 10% Instant Death',
    uniqueAccessory800Phantoma: 'Omnipedia (ATK +30, Weather-proof)',
  },
  {
    id: 'ult-04',
    cadet: 'Cater',
    weaponType: 'Magicite Pistol',
    role: 'Mid-range auto-charge crowd control & agile kiter',
    signatureAbilities: 'Charged Shot, Explosive Shell (Stun), Elementillery (Fire/Ice/Ltng), Hawkeye',
    armory200Ks: 'Shining Shot (ATK 56, All Magic +30 — 35,000 Gil)',
    spp300KsDoubleExp: 'Tanegashima (ATK 62, Double EXP — 5,000 SPP)',
    finisArmory: 'Marvelous Shout (ATK 67 — A Fog-Laden Foray Finis, 60,000 Gil)',
    ultimateWeapon: 'MTek-ZERO',
    ultimateStats: 'ATK 71',
    uniqueAccessory800Phantoma: "Mage's Knapsack (All Magic +50, Impact Damage -40%)",
  },
  {
    id: 'ult-05',
    cadet: 'Cinque',
    weaponType: 'Mace',
    role: 'Heavy tank & premier stunner (#2 ATK, #3 HP)',
    signatureAbilities:
      'Earthquake (Magnitude 10.0 = highest Stun rate), Cheerleader, Homerun Swing, Mace Cyclone',
    armory200Ks: 'Gigas Hammer (ATK 60 — 35,000 Gil)',
    spp300KsDoubleExp: 'Lucky Mallet (ATK 64, Double EXP — 5,000 SPP)',
    finisArmory: 'Seraphim Mace (ATK 69 — Operation MA Demolition Finis, 60,000 Gil)',
    ultimateWeapon: "Thor's Hammer",
    ultimateStats: 'ATK 74',
    uniqueAccessory800Phantoma: 'Moogle Plushie (ATK +50, DEF +50)',
  },
  {
    id: 'ult-06',
    cadet: 'Sice',
    weaponType: 'Scythe',
    role: 'Long-combo melee attacker (up to 20 hits) with Malice scaling',
    signatureAbilities: 'Moxie (Malice scaling), Dark Nebula, Negative Aura, Death Maelstrom, Black Hole',
    armory200Ks: 'Nightmare (ATK 53 — 35,000 Gil)',
    spp300KsDoubleExp: "Pixie's Scythe (ATK 58, Double EXP — 5,000 SPP)",
    finisArmory: 'Shambhala (ATK 63 — The Clash in the Caverns Finis, 60,000 Gil)',
    ultimateWeapon: 'Tezcatlipoca',
    ultimateStats: 'ATK 68',
    uniqueAccessory800Phantoma: 'Bewitching Fragrance (Attacks can inflict Death, Burn, or Poison)',
  },
  {
    id: 'ult-07',
    cadet: 'Seven',
    weaponType: 'Whipblade',
    role: 'Mid/long-range melee crowd control & instant Breaksight shockwaves',
    signatureAbilities:
      'Snakebite + Livewire (instant Breaksight shockwave), Whirlwhip, Sadistic Spikes (Stop), Elementalash',
    armory200Ks: 'Rosethorn (ATK 52 — 35,000 Gil)',
    spp300KsDoubleExp: 'Reginleif (ATK 57, Double EXP — 5,000 SPP)',
    finisArmory: 'Beastmaster (ATK 61 — Operation Vulturnus Finis, 60,000 Gil)',
    ultimateWeapon: 'Brynhildr',
    ultimateStats: 'ATK 66',
    uniqueAccessory800Phantoma: 'Lace Leggings (DEF +40, Auto-Regen)',
  },
  {
    id: 'ult-08',
    cadet: 'Eight',
    weaponType: 'Knuckles',
    role: 'Fastest movement melee brawler & auto-dodge specialist',
    signatureAbilities:
      'Swiftwind / Wildfire / Quickbolt Stances, Sacrificial Slug (HP to 1 for 9,999 DMG), Phantom Rush (auto-dodge), Lightspeed Jab',
    armory200Ks: 'Master Fists (ATK 58 — 35,000 Gil)',
    spp300KsDoubleExp: 'Golden Hands (ATK 64, Double EXP — 5,000 SPP)',
    finisArmory:
      'Kaiser Knuckles (ATK 70 — The Infiltration of Iscah Finis, 60,000 Gil; weapon, not an accessory)',
    ultimateWeapon: 'Demon Fists',
    ultimateStats: 'ATK 75',
    uniqueAccessory800Phantoma: 'Transcendent Scroll (ATK +80, Auto-Endure, All Magic -40)',
  },
  {
    id: 'ult-09',
    cadet: 'Nine',
    weaponType: 'Spear',
    role: '#1 HP & DEF melee tank and aerial Breaksighter',
    signatureAbilities:
      'Jump / High Jump, Clean Sweep, White Knight (invincible heal zone), Laser Lance',
    armory200Ks:
      'Venus Gospel (ATK 58 — 35,000 Gil; Bethnel Caverns Area 7 chests also drop Voltaic Spear)',
    spp300KsDoubleExp: 'Highwind (ATK 63, Double EXP — 5,000 SPP)',
    finisArmory: "Kain's Lance (ATK 69 — The Keziah Diversion Finis, 60,000 Gil)",
    ultimateWeapon: 'Lance of Longinus',
    ultimateStats: 'ATK 74',
    uniqueAccessory800Phantoma: 'Meteor Buckle (HP +60%, Auto-Endure)',
  },
  {
    id: 'ult-10',
    cadet: 'Jack',
    weaponType: 'Katana',
    role: '#1 physical melee DPS & fastest Killsight counter specialist',
    signatureAbilities:
      'Reflex / Tranquility (Breaksight counter), Ninja Slice (rear crits), Lightning Flash',
    armory200Ks: 'Muramasa (ATK 58, MP +30% — 35,000 Gil)',
    spp300KsDoubleExp: 'Bushido Blade (ATK 63, Double EXP — 5,000 SPP)',
    finisArmory: 'Mutsunokami (ATK 68, HP +30% — Operation Breakthrough Finis, 60,000 Gil)',
    ultimateWeapon: 'Genji Blade',
    ultimateStats: 'ATK 75',
    uniqueAccessory800Phantoma: 'Hagakure (ATK +80, Auto-Regen, Auto-Endure, DEF -50)',
  },
  {
    id: 'ult-11',
    cadet: 'Queen',
    weaponType: 'Longsword',
    role: 'Balanced melee/mage hybrid & infinite party MP battery',
    signatureAbilities:
      'Magic Martyr (converts HP into party MP), Divine Judgment, Gate of Destiny, Lucid Lenses (berserk form)',
    armory200Ks: 'Master Sword (ATK 57, Defense Magic +20 — 35,000 Gil)',
    spp300KsDoubleExp: 'Save the Queen (ATK 63, Double EXP — 5,000 SPP)',
    finisArmory: 'Phantasmal Blade (ATK 68 — Secret Agents Zero Finis, 60,000 Gil)',
    ultimateWeapon: 'Celestial Saber',
    ultimateStats: 'ATK 73',
    uniqueAccessory800Phantoma:
      'Lucid Lenses (Burn/Freeze/Shock-proof + Berserk revival mode — NG+ Ch. 2 Free Time 2 Back Garden event instead of 800 Phantoma)',
  },
  {
    id: 'ult-12',
    cadet: 'King',
    weaponType: 'Dual Handguns',
    role: '#1 ranged Breaksight & Killsight specialist',
    signatureAbilities:
      'Hi-Cap Magazine II (24 rounds), Reload, Point-Blank Shot, Endless Waltz, Iron Will',
    armory200Ks: 'Dominators (ATK 51 — 35,000 Gil)',
    spp300KsDoubleExp: 'Peacemakers (ATK 56, Double EXP — 5,000 SPP)',
    finisArmory: 'Valkyries (ATK 60, 10% Instant Death — The Last Line of Defense Finis, 60,000 Gil)',
    ultimateWeapon: 'Quicksilvers',
    ultimateStats: 'ATK 64',
    uniqueAccessory800Phantoma: 'Tailored Suit (HP +50%, Weather-proof)',
  },
  {
    id: 'ult-13',
    cadet: 'Machina',
    weaponType: 'Twin Rapiers',
    role: 'Best all-around stats (temporarily unavailable in select late story missions)',
    signatureAbilities: 'Cyclone Drive, Awakening (Furious Blades), Guardian Blades, Dark Side',
    armory200Ks: 'Thunderslashes (ATK 54, Lightning Magic +30 — 35,000 Gil)',
    spp300KsDoubleExp: 'Twin Durandals (ATK 61, Double EXP — 5,000 SPP)',
    finisArmory: "Dreadnaughts (ATK 65 — Machina's Struggle Finis, 60,000 Gil)",
    ultimateWeapon: 'Twin Excaliburs',
    ultimateStats: 'ATK 75',
    uniqueAccessory800Phantoma: 'Pluviale (DEF +30, Weather-proof)',
  },
  {
    id: 'ult-14',
    cadet: 'Rem',
    weaponType: 'Twin Daggers',
    role: '#1 Spellcaster (highest Magic/MP, innate Twinspell & instant magic-cancel)',
    signatureAbilities:
      'Reflex Cast (instant magic-cancel on hit 1), Undying Wish (Reraise for Eidolon loops), Manalchemy',
    armory200Ks: "Defender's Daggers (ATK 50, Defense Magic +30 — 35,000 Gil)",
    spp300KsDoubleExp: 'Zwillblades (ATK 54, Double EXP — 5,000 SPP)',
    finisArmory: "Assassin's Daggers (ATK 59, 10% Instant Death — United Front Finis, 60,000 Gil)",
    ultimateWeapon: 'Orichalcum Dirks',
    ultimateStats: 'ATK 63',
    uniqueAccessory800Phantoma: 'Betrothal Ring (All Magic +30, Auto-Regen)',
  },
];

// ===========================================================================
// 2. TRUE EIGHT-ARMED GILGAMESH GUIDE (PLAYTHROUGH 3+ ULTIMATE WEAPONS)
// ===========================================================================
export const TRUE_GILGAMESH_GUIDE: TrueGilgameshGuide = {
  title: 'Eight-Armed ("True") Gilgamesh — Ultimate Weapon Duels',
  minimumPlaythrough: 'Playthrough 3 (NG++) — earliest available in Chapter 4 Free Time 2',
  whyPlaythrough3:
    'True Gilgamesh requires defeating Gilgamesh in all three prior story encounters AND clearing all six Code Crimson missions (which unlock in Playthrough 2). Because Chapter 7’s Code Crimson mission (Machina’s Struggle) takes place past the Chapter 7 point of no return, the first world-map black portal cannot spawn until Playthrough 3.',
  prerequisites: [
    'Defeat Gilgamesh in Chapter 6: The Clash on Big Bridge.',
    'Defeat Gilgamesh in Chapter 8: Invasion of the Rursus.',
    'Defeat Gilgamesh in NG+ Chapter 7 Code Crimson: Machina’s Struggle.',
    'Clear all 6 NG+ Code Crimson missions (Chapters 2–7).',
  ],
  portalRotation: [
    {
      order: 1,
      region: 'Old Lorica Region',
      location: 'East of Black Tortoise Crevasse',
      earliestAccess: 'Playthrough 3 — Chapter 4 Free Time 2',
    },
    {
      order: 2,
      region: 'Azurr District',
      location: 'Near Ingram',
      earliestAccess: 'Playthrough 3 — Chapter 7 Free Time 2',
    },
    {
      order: 3,
      region: 'Rilochy Province',
      location: 'Near the exit to Roshana Province',
      earliestAccess: 'Playthrough 3 — Chapter 7 Free Time 2',
    },
    {
      order: 4,
      region: 'Innsmouth Region',
      location: 'Southeastern mainland (loops back to Portal 1 in Old Lorica endlessly)',
      earliestAccess: 'Playthrough 3 — Chapter 7 Free Time 2',
    },
  ],
  duelRules: [
    'Approaching a black portal pulls 1 randomly selected Class Zero cadet into a solo Lv. 65 duel (Eidolons are forbidden).',
    'Winning awards that specific cadet’s Ultimate Weapon (14 total across Class Zero).',
    'WEAPON STEAL RISK: Losing allows Gilgamesh to permanently steal that cadet’s currently equipped weapon (unless it is the only weapon they own) and shifts the portal to the next region in the 4-portal rotation.',
    'Always save at a Relic Terminal or on the World Map before entering so you can reload if Gilgamesh selects a cadet who already owns their Ultimate Weapon or if you lose a prized weapon.',
    'Combat loop: dodge his multi-blade combos, strike the first Breaksight, wait for him to kneel, and land a second follow-up Breaksight. Carry Anima Lanterns for permanent Reraise against Raining Blades.',
  ],
  specialOrders: [
    { condition: 'Use no magic for 5:00', reward: 'Quake Killer' },
    { condition: 'Deal over 30,000 damage within 5:00', reward: 'Ribbon' },
    { condition: 'Deal Fire damage within 0:15', reward: 'Tome of Ifrit' },
    { condition: 'Deal Ice damage within 0:15', reward: 'Tome of Shiva' },
    { condition: 'Deal Lightning damage within 0:15', reward: 'Tome of Ramuh' },
  ],
};

// ===========================================================================
// 3. ACCESSORIES & KEY GEAR ENCYCLOPEDIA
// Categories: Endgame & Unique (22), SP Rank Ladder (8), Character-Unique (14),
// Atra Breakable (4) = 48 entries.
// ===========================================================================
export const ACCESSORIES: AccessoryEntry[] = [
  // --- Endgame & Unique (22) ---
  {
    id: 'acc-01',
    name: 'Agito Insignia',
    category: 'Endgame & Unique',
    statsAndEffects:
      'All Damage -50%, EXP ×4, Status-proof, Weather-proof, Auto-Protect / Regen / Aura / Trance / Quick / Freecast',
    acquisition: 'Fixed final chest of Tower of Agito (1 per playthrough).',
    notes: 'Equip two in Playthrough 3 (NG++) for 100% immunity to standard damage.',
  },
  {
    id: 'acc-02',
    name: 'Akatoki Amethyst',
    category: 'Endgame & Unique',
    statsAndEffects: 'All Magic +100, Auto-Quick',
    acquisition:
      'Chapter 4 Ingram Task The Power of Friendship (NG+ only, after recruiting all 5 Class Zero NPCs in a prior run).',
    notes: 'Strictly one per save file.',
  },
  {
    id: 'acc-03',
    name: 'Soul of Thamasa',
    category: 'Endgame & Unique',
    statsAndEffects: 'All Magic +100',
    acquisition:
      'Ch. 7 Task Slayer’s Spoils VII (Darksoul Swarm); S-Rank Dominating the Dragon’s Nest (Finis); Nox Suzaku S-Rank (50%); Class First Moogle (200 hrs); Tower of Agito repeat final chest.',
  },
  {
    id: 'acc-04',
    name: 'Juggernaut Badge',
    category: 'Endgame & Unique',
    statsAndEffects: 'HP +120%, MP +120%, All Damage -40%',
    acquisition: 'Nox Suzaku S-Rank (Finis); rare Tower of Agito repeat final chest.',
  },
  {
    id: 'acc-05',
    name: "Grand Mage's Badge",
    category: 'Endgame & Unique',
    statsAndEffects: 'All Damage -40%, Auto-Freecast',
    acquisition: 'Tower of Agito 5th Staircase chest (save-scummable at the adjacent Relic Terminal).',
  },
  {
    id: 'acc-06',
    name: 'Enchanted Badge',
    category: 'Endgame & Unique',
    statsAndEffects: 'All Magic +99, Auto-Trance, Auto-Quick, ATK -99',
    acquisition: 'Tower of Agito 4th Staircase chest (rare, save-scummable).',
  },
  {
    id: 'acc-07',
    name: 'Assault Badge (Assault Targe)',
    category: 'Endgame & Unique',
    statsAndEffects: 'Auto-Aura, Auto-Regen, All Magic -100',
    acquisition: 'Tower of Agito 3rd Staircase chest.',
  },
  {
    id: 'acc-08',
    name: 'Genji Armor',
    category: 'Endgame & Unique',
    statsAndEffects: 'DEF +50, All Damage -40%',
    acquisition: 'Defeat Gilgamesh 10 times in Machina’s Struggle (Officer).',
    notes:
      'One-time reward—do NOT sell. Note that Genji Glove and Genji Shield do not exist in Type-0 HD.',
  },
  {
    id: 'acc-09',
    name: 'Genji Helm',
    category: 'Endgame & Unique',
    statsAndEffects: 'Status-proof & Weather-proof',
    acquisition: 'Defeat Gilgamesh 10 times in Machina’s Struggle (Finis).',
    notes: 'One-time reward—do NOT sell.',
  },
  {
    id: 'acc-10',
    name: 'Growth Egg',
    category: 'Endgame & Unique',
    statsAndEffects: 'EXP ×2',
    acquisition:
      'Ch. 7 Bazz Task Rumble in the Ruins; The Kingdom’s Final Hours (Officer, 1×); Expelling the Empire (Agito, 1×); Class First Moogle (50 hrs); Tower of Agito 3rd Staircase chest.',
  },
  {
    id: 'acc-11',
    name: "Mog's Lucky Charm",
    category: 'Endgame & Unique',
    statsAndEffects: 'EXP ×4',
    acquisition: 'Expelling the Empire (Finis, 1×); rare Tower of Agito repeat final chest.',
    notes: 'Officially named Mog’s Lucky Charm (not "Mog’s Amulet").',
  },
  {
    id: 'acc-12',
    name: 'Ribbon',
    category: 'Endgame & Unique',
    statsAndEffects: 'Prevents Burn, Freeze, Shock, Silence, Poison, and Stop',
    acquisition:
      'Class First Moogle (30 hrs); numerous Finis S-Ranks and Special Orders (including True Gilgamesh’s 30,000 DMG SO).',
  },
  {
    id: 'acc-13',
    name: 'Super Ribbon',
    category: 'Endgame & Unique',
    statsAndEffects: 'All Ribbon immunities plus prevents Killsight status & instant-death procs',
    acquisition:
      'S-Rank The Climactic Clash at Azurr (Finis, 12.5%); very rare Tower of Agito repeat chest; Class First Moogle (500 hrs).',
    notes:
      'Does NOT prevent 0-HP KO, Eidolon summoning sacrifice, failed Special Order penalties, or scripted story deaths.',
  },
  {
    id: 'acc-14',
    name: 'Regal Crown',
    category: 'Endgame & Unique',
    statsAndEffects: 'MP +100%, All Magic +40',
    acquisition:
      'Operation Reconquista (Finis, 1×); Class First Moogle (70 hrs); Tower of Agito 2nd Staircase chest.',
  },
  {
    id: 'acc-15',
    name: 'Gold Hairpin',
    category: 'Endgame & Unique',
    statsAndEffects: 'All Magic +80',
    acquisition:
      'S-Rank Capturing the Imperial Capital (Finis); Tower of Agito 4th Staircase chest; Nox Suzaku A-Rank.',
  },
  {
    id: 'acc-16',
    name: 'Adamant Armlet',
    category: 'Endgame & Unique',
    statsAndEffects: 'DEF +100, Auto-Endure',
    acquisition:
      'S-Rank The Amiter Resistance (Finis, 12.5%); Tower of Agito 2nd Staircase chest.',
  },
  {
    id: 'acc-17',
    name: 'Iceblade Hilt',
    category: 'Endgame & Unique',
    statsAndEffects: 'Ice Magic +60, MP +50%, Ice -45%, Fire -20%, Physical -10%, Freeze-proof',
    acquisition: 'Rebuilt Iscah After-Dark Market in Chapter 7 (100,000 Gil; limit 1).',
  },
  {
    id: 'acc-18',
    name: 'Elementalist Ring',
    category: 'Endgame & Unique',
    statsAndEffects: 'All Magic +30, MP +30% / All Damage -30%',
    acquisition: 'Chest in Mount Jubanla (1 per playthrough); clear Final Mission on Finis (1×).',
  },
  {
    id: 'acc-19',
    name: 'Black Cowl',
    category: 'Endgame & Unique',
    statsAndEffects: 'Auto-Quick, All Damage -10%',
    acquisition: 'Chest in Valley of Monsters (1 per playthrough).',
  },
  {
    id: 'acc-20',
    name: 'Crystal Mail',
    category: 'Endgame & Unique',
    statsAndEffects: 'DEF +70, Auto-Trance',
    acquisition: 'SPP Post (20,000 SPP after clearing A Charge on the Border on Finis).',
  },
  {
    id: 'acc-21',
    name: 'Onion Armor',
    category: 'Endgame & Unique',
    statsAndEffects: 'DEF +70, Auto-Aura',
    acquisition: 'SPP Post (20,000 SPP after clearing The Climactic Clash at Azurr on Finis).',
  },
  {
    id: 'acc-22',
    name: 'Lilith Rod',
    category: 'Endgame & Unique',
    statsAndEffects: 'All Magic +30, MP +100%',
    acquisition: 'SPP Post (20,000 SPP after clearing A Charge on the Border on Agito).',
  },

  // --- SP Rank Ladder (Exact 8) ---
  // Each new SP Rank accessory automatically replaces the previous one; only 1 is owned at a time.
  {
    id: 'acc-sp-01',
    name: 'SP Armlet',
    category: 'SP Rank Ladder',
    statsAndEffects: 'All Magic +10',
    acquisition: 'SP Rank Knight — 10,000 cumulative SPP (HD threshold).',
  },
  {
    id: 'acc-sp-02',
    name: 'SP Chestplate',
    category: 'SP Rank Ladder',
    statsAndEffects: 'All Magic +15, HP/MP +20%',
    acquisition: 'SP Rank Leader — 15,000 cumulative SPP (replaces SP Armlet).',
  },
  {
    id: 'acc-sp-03',
    name: 'SP Robe',
    category: 'SP Rank Ladder',
    statsAndEffects: 'All Magic +20, HP/MP +20%, Auto-Protect',
    acquisition: 'SP Rank Commander — 20,000 cumulative SPP (replaces SP Chestplate).',
    notes: 'Reaching Commander (20,000 SPP) also satisfies Ch. 7 Task The Chancellor’s Challenge for Formal Attire.',
  },
  {
    id: 'acc-sp-04',
    name: 'SP Shield',
    category: 'SP Rank Ladder',
    statsAndEffects: 'All Magic +30, HP/MP +50%, Auto-Protect',
    acquisition: 'SP Rank General — 30,000 cumulative SPP (replaces SP Robe).',
  },
  {
    id: 'acc-sp-05',
    name: 'SP Cape',
    category: 'SP Rank Ladder',
    statsAndEffects: 'All Magic +40, HP/MP +50%, Auto-Protect, Auto-Regen',
    acquisition: 'SP Rank Marshal — 40,000 cumulative SPP (replaces SP Shield).',
    notes: 'Ideal accessory for safe AFK SPP farming in Toguagh Main Street.',
  },
  {
    id: 'acc-sp-06',
    name: 'SP Armor',
    category: 'SP Rank Ladder',
    statsAndEffects: 'All Magic +50, HP/MP +50%, Auto-Protect / Regen / Trance / Aura',
    acquisition: 'SP Rank King — 60,000 cumulative SPP (replaces SP Cape).',
    notes: 'Reaching King also unlocks Tier II/III temporary SP Class spells.',
  },
  {
    id: 'acc-sp-07',
    name: 'SP Helm',
    category: 'SP Rank Ladder',
    statsAndEffects: 'All Magic +60, HP/MP +50%, Auto-Protect / Regen / Trance / Aura / Freecast',
    acquisition: 'SP Rank Emperor — 80,000 cumulative SPP (replaces SP Armor).',
  },
  {
    id: 'acc-sp-08',
    name: 'SP Crystal',
    category: 'SP Rank Ladder',
    statsAndEffects:
      'ATK +100, DEF +100, All Magic +70, HP/MP +50%, All Resistances +30%, Auto-Protect / Regen / Trance / Aura / Freecast',
    acquisition: 'SP Rank God — 120,000 cumulative SPP in Type-0 HD (replaces SP Helm).',
    notes:
      'Reduced from 1,000,000 SPP on PSP to 120,000 SPP in HD; continuing to 150,000 SPP permanently unlocks Ultima.',
  },

  // --- Character-Unique Accessories (Exact 14) ---
  {
    id: 'acc-ch-01',
    name: "Oracle's Codex",
    category: 'Character-Unique',
    statsAndEffects: 'All Magic +30, Auto-Endure (Ace exclusive)',
    acquisition: 'Harvest 800 Phantoma with Ace.',
  },
  {
    id: 'acc-ch-02',
    name: 'Seraphim Score',
    category: 'Character-Unique',
    statsAndEffects: 'MP +50%, Auto-Regen (Deuce exclusive)',
    acquisition: 'Harvest 800 Phantoma with Deuce.',
  },
  {
    id: 'acc-ch-03',
    name: 'Omnipedia',
    category: 'Character-Unique',
    statsAndEffects: 'ATK +30, Weather-proof (Trey exclusive)',
    acquisition: 'Harvest 800 Phantoma with Trey.',
  },
  {
    id: 'acc-ch-04',
    name: "Mage's Knapsack",
    category: 'Character-Unique',
    statsAndEffects: 'All Magic +50, Impact Damage -40% (Cater exclusive)',
    acquisition: 'Harvest 800 Phantoma with Cater.',
  },
  {
    id: 'acc-ch-05',
    name: 'Moogle Plushie',
    category: 'Character-Unique',
    statsAndEffects: 'ATK +50, DEF +50 (Cinque exclusive)',
    acquisition: 'Harvest 800 Phantoma with Cinque.',
  },
  {
    id: 'acc-ch-06',
    name: 'Bewitching Fragrance',
    category: 'Character-Unique',
    statsAndEffects: 'Attacks can inflict Death, Burn, or Poison (Sice exclusive)',
    acquisition: 'Harvest 800 Phantoma with Sice.',
  },
  {
    id: 'acc-ch-07',
    name: 'Lace Leggings',
    category: 'Character-Unique',
    statsAndEffects: 'DEF +40, Auto-Regen (Seven exclusive)',
    acquisition: 'Harvest 800 Phantoma with Seven.',
  },
  {
    id: 'acc-ch-08',
    name: 'Transcendent Scroll',
    category: 'Character-Unique',
    statsAndEffects: 'ATK +80, Auto-Endure, All Magic -40 (Eight exclusive)',
    acquisition: 'Harvest 800 Phantoma with Eight.',
  },
  {
    id: 'acc-ch-09',
    name: 'Meteor Buckle',
    category: 'Character-Unique',
    statsAndEffects: 'HP +60%, Auto-Endure (Nine exclusive)',
    acquisition: 'Harvest 800 Phantoma with Nine.',
  },
  {
    id: 'acc-ch-10',
    name: 'Hagakure',
    category: 'Character-Unique',
    statsAndEffects: 'ATK +80, Auto-Regen, Auto-Endure, DEF -50 (Jack exclusive)',
    acquisition: 'Harvest 800 Phantoma with Jack.',
  },
  {
    id: 'acc-ch-11',
    name: 'Lucid Lenses',
    category: 'Character-Unique',
    statsAndEffects: 'Burn/Freeze/Shock-proof + Berserk revival mode (Queen exclusive)',
    acquisition: 'NG+ Chapter 2 Free Time 2 Back Garden event with Queen (NOT 800 Phantoma).',
  },
  {
    id: 'acc-ch-12',
    name: 'Tailored Suit',
    category: 'Character-Unique',
    statsAndEffects: 'HP +50%, Weather-proof (King exclusive)',
    acquisition: 'Harvest 800 Phantoma with King.',
  },
  {
    id: 'acc-ch-13',
    name: 'Pluviale',
    category: 'Character-Unique',
    statsAndEffects: 'DEF +30, Weather-proof (Machina exclusive)',
    acquisition: 'Harvest 800 Phantoma with Machina.',
  },
  {
    id: 'acc-ch-14',
    name: 'Betrothal Ring',
    category: 'Character-Unique',
    statsAndEffects: 'All Magic +30, Auto-Regen (Rem exclusive)',
    acquisition: 'Harvest 800 Phantoma with Rem.',
  },

  // --- Atra's 4 Breakable Accessories (Exact 4) ---
  {
    id: 'acc-atra-01',
    name: 'Ring of Pulse',
    category: 'Atra Breakable',
    statsAndEffects: 'Auto-Freecast; sets EXP gained to 0 and breaks quickly in combat',
    acquisition:
      "Atra's Shop in Rebuilt Iscah After-Dark Market (300,000 Gil after submitting l'Cie Crystals to Atra).",
  },
  {
    id: 'acc-atra-02',
    name: 'Glove of Lindzei',
    category: 'Atra Breakable',
    statsAndEffects: 'ATK +100; sets EXP gained to 0 and breaks quickly in combat',
    acquisition:
      "Atra's Shop in Rebuilt Iscah After-Dark Market (500,000 Gil after submitting l'Cie Crystals to Atra).",
  },
  {
    id: 'acc-atra-03',
    name: 'Armlet of Etro',
    category: 'Atra Breakable',
    statsAndEffects: 'All Magic +100, MP +100%, Auto-Quick; sets EXP gained to 0 and breaks quickly',
    acquisition:
      "Atra's Shop in Rebuilt Iscah After-Dark Market (800,000 Gil after submitting l'Cie Crystals to Atra).",
  },
  {
    id: 'acc-atra-04',
    name: 'Amulet of Mwynn',
    category: 'Atra Breakable',
    statsAndEffects: 'ATK +100, HP +100%, Auto-Aura; sets EXP gained to 0 and breaks quickly',
    acquisition:
      "Atra's Shop in Rebuilt Iscah After-Dark Market (1,000,000 Gil after submitting l'Cie Crystals to Atra).",
  },
];

// ===========================================================================
// 4. ALTOCRYSTARIUM MAGIC SPELLS
// Exact 44 Permanent Spells (10 Fire + 10 Ice + 9 Lightning + 7 Defense + 8 Unique)
// + 16 Temporary SP Class Spells (8 Classes × 2 Tiers) = 60 Entries Total.
// ===========================================================================
export const ALTOCRYSTARIUM_SPELLS: SpellEntry[] = [
  // --- Fire (10) ---
  {
    id: 'spell-01',
    name: 'Fire RF',
    category: 'Fire',
    archetype: 'Rifle (RF)',
    unlockMethod: 'Available from the start.',
  },
  {
    id: 'spell-02',
    name: 'Fire RF-II',
    category: 'Fire',
    archetype: 'Rifle II (RF-II)',
    unlockMethod: 'Clear Chapter 5 Expert Trial Covering the Cadets (Officer).',
  },
  {
    id: 'spell-03',
    name: 'Fire SHG',
    category: 'Fire',
    archetype: 'Shotgun (SHG)',
    unlockMethod: 'Clear Chapter 2 mission The Cadets’ First Deployment (Officer).',
  },
  {
    id: 'spell-04',
    name: 'Fire SHG-II',
    category: 'Fire',
    archetype: 'Shotgun II (SHG-II)',
    unlockMethod: 'Cast Fire SHG 300 cumulative times and clear any mission.',
  },
  {
    id: 'spell-05',
    name: 'Fire ROK',
    category: 'Fire',
    archetype: 'Rocket (ROK)',
    unlockMethod: 'Clear Chapter 3 mission Operation MA Demolition (Officer).',
  },
  {
    id: 'spell-06',
    name: 'Fire ROK-II',
    category: 'Fire',
    archetype: 'Rocket II (ROK-II)',
    unlockMethod: 'Complete the No-Casualties Special Order in The Capture of Togoreth Stronghold (Ch. 2).',
  },
  {
    id: 'spell-07',
    name: 'Fire MIS',
    category: 'Fire',
    archetype: 'Missile (MIS)',
    unlockMethod: 'Clear Chapter 5 mission The Battle of Judecca (Officer) after summoning Bahamut ZERO.',
  },
  {
    id: 'spell-08',
    name: 'Fire MIS-II',
    category: 'Fire',
    archetype: 'Missile II (MIS-II)',
    unlockMethod: 'Complete the No-Casualties Special Order in The Clash on Big Bridge (Ch. 6).',
  },
  {
    id: 'spell-09',
    name: 'Fire BOM',
    category: 'Fire',
    archetype: 'Bomb (BOM)',
    unlockMethod: 'Attend Chapter 3 Free Time 2 Moglin Lecture FRMG-101.',
  },
  {
    id: 'spell-10',
    name: 'Fire BOM-II',
    category: 'Fire',
    archetype: 'Bomb II (BOM-II)',
    unlockMethod: 'Clear Chapter 7 mission Capturing the Imperial Capital (Officer).',
    notes: 'Premier endgame AoE spell—essential for Tower of Agito Tonberries, Malboros, and Behemoth Kings.',
  },

  // --- Ice (10) ---
  {
    id: 'spell-11',
    name: 'Blizzard RF',
    category: 'Ice',
    archetype: 'Rifle (RF)',
    unlockMethod: 'Attend Chapter 3 Free Time 2 Moglin Lecture ICMG-101.',
  },
  {
    id: 'spell-12',
    name: 'Blizzard RF-II',
    category: 'Ice',
    archetype: 'Rifle II (RF-II)',
    unlockMethod: 'Clear Chapter 7 Expert Trial The Retreat from Roshana (Officer).',
  },
  {
    id: 'spell-13',
    name: 'Blizzard SHG',
    category: 'Ice',
    archetype: 'Shotgun (SHG)',
    unlockMethod: 'Clear Chapter 5 RTS mission The Reclamation of Eibon (Officer).',
  },
  {
    id: 'spell-14',
    name: 'Blizzard SHG-II',
    category: 'Ice',
    archetype: 'Shotgun II (SHG-II)',
    unlockMethod: 'Cast Blizzard SHG 300 cumulative times and clear any mission.',
  },
  {
    id: 'spell-15',
    name: 'Blizzard ROK',
    category: 'Ice',
    archetype: 'Rocket (ROK)',
    unlockMethod: 'Complete the stealth Special Order in Operation MA Demolition (Ch. 3).',
  },
  {
    id: 'spell-16',
    name: 'Blizzard ROK-II',
    category: 'Ice',
    archetype: 'Rocket II (ROK-II)',
    unlockMethod: 'Complete the Carrier Special Order in Escaping the Imperial Capital (Ch. 4).',
  },
  {
    id: 'spell-17',
    name: 'Blizzard MIS',
    category: 'Ice',
    archetype: 'Missile (MIS)',
    unlockMethod: 'Clear Chapter 3 Expert Trial The Clash in the Caverns (Officer).',
  },
  {
    id: 'spell-18',
    name: 'Blizzard MIS-II',
    category: 'Ice',
    archetype: 'Missile II (MIS-II)',
    unlockMethod: 'Complete the Don’t-Engage Special Order in The Battle of Judecca (Ch. 5).',
  },
  {
    id: 'spell-19',
    name: 'Blizzard BOM',
    category: 'Ice',
    archetype: 'Bomb (BOM)',
    unlockMethod: 'Available from the start.',
  },
  {
    id: 'spell-20',
    name: 'Blizzard BOM-II',
    category: 'Ice',
    archetype: 'Bomb II (BOM-II)',
    unlockMethod: 'Clear NG+ Chapter 6 Code Crimson mission The Last Line of Defense (Officer).',
  },

  // --- Lightning (9 — Thunder RF-II does NOT exist in Type-0 HD) ---
  {
    id: 'spell-21',
    name: 'Thunder RF',
    category: 'Lightning',
    archetype: 'Rifle (RF)',
    unlockMethod: 'Unlocks upon accessing the Altocrystarium in Chapter 2.',
    notes: 'Thunder RF-II does not exist in Final Fantasy Type-0 HD (only Fire RF-II and Blizzard RF-II exist).',
  },
  {
    id: 'spell-22',
    name: 'Thunder SHG',
    category: 'Lightning',
    archetype: 'Shotgun (SHG)',
    unlockMethod: 'Available from the start.',
  },
  {
    id: 'spell-23',
    name: 'Thunder SHG-II',
    category: 'Lightning',
    archetype: 'Shotgun II (SHG-II)',
    unlockMethod: 'Cast Thunder SHG 300 cumulative times and clear any mission.',
  },
  {
    id: 'spell-24',
    name: 'Thunder ROK',
    category: 'Lightning',
    archetype: 'Rocket (ROK)',
    unlockMethod: 'Clear Chapter 4 mission Escaping the Imperial Capital (Officer).',
  },
  {
    id: 'spell-25',
    name: 'Thunder ROK-II',
    category: 'Lightning',
    archetype: 'Rocket II (ROK-II)',
    unlockMethod: 'Complete the 2 Snow Giants Special Order in Escaping the Imperial Capital (Ch. 4).',
  },
  {
    id: 'spell-26',
    name: 'Thunder MIS',
    category: 'Lightning',
    archetype: 'Missile (MIS)',
    unlockMethod: 'Complete Chapter 7 Free Time 1 Task The Phantoma Menace VI (15× Mauve Phantoma).',
  },
  {
    id: 'spell-27',
    name: 'Thunder MIS-II',
    category: 'Lightning',
    archetype: 'Missile II (MIS-II)',
    unlockMethod: 'Complete the 2 Colossi Special Order in The Clash on Big Bridge (Ch. 6).',
  },
  {
    id: 'spell-28',
    name: 'Thunder BOM',
    category: 'Lightning',
    archetype: 'Bomb (BOM)',
    unlockMethod: 'Attend Chapter 3 Free Time 2 Moglin Lecture LTMG-101.',
  },
  {
    id: 'spell-29',
    name: 'Thunder BOM-II',
    category: 'Lightning',
    archetype: 'Bomb II (BOM-II)',
    unlockMethod: 'Clear NG+ Chapter 7 Code Crimson mission Machina’s Struggle (Officer).',
  },

  // --- Defense & Support (7) ---
  {
    id: 'spell-30',
    name: 'Cure',
    category: 'Defense & Support',
    archetype: 'Healing',
    unlockMethod: 'Available from the start.',
  },
  {
    id: 'spell-31',
    name: 'Wall',
    category: 'Defense & Support',
    archetype: 'Barrier',
    unlockMethod: 'Available from the start.',
  },
  {
    id: 'spell-32',
    name: 'Protect',
    category: 'Defense & Support',
    archetype: 'Defense Buff',
    unlockMethod: 'Speak to Kurasame before Chapter 3 mission The Infiltration of Iscah.',
  },
  {
    id: 'spell-33',
    name: 'Esuna',
    category: 'Defense & Support',
    archetype: 'Status Recovery',
    unlockMethod: 'Attend Chapter 3 Free Time 2 Moglin Lecture DFMG-102.',
  },
  {
    id: 'spell-34',
    name: 'Raise',
    category: 'Defense & Support',
    archetype: 'Revival',
    unlockMethod: 'Clear Chapter 3 mission The Infiltration of Iscah on Agito difficulty.',
  },
  {
    id: 'spell-35',
    name: 'Avoid',
    category: 'Defense & Support',
    archetype: 'Auto-Evasion',
    unlockMethod: 'Speak to the Class First Moogle after accumulating 10 hours of playtime.',
  },
  {
    id: 'spell-36',
    name: 'Invisible',
    category: 'Defense & Support',
    archetype: 'Stealth',
    unlockMethod: 'Complete the stealth Special Order in NG+ Chapter 3 Code Crimson (A Fog-Laden Foray).',
  },

  // --- Unique (8) ---
  {
    id: 'spell-37',
    name: 'Bio',
    category: 'Unique',
    archetype: 'Poison',
    unlockMethod: 'Clear Chapter 3 Expert Trial The Keziah Diversion (Officer).',
  },
  {
    id: 'spell-38',
    name: 'Aloud',
    category: 'Unique',
    archetype: 'Sonic Lure',
    unlockMethod: 'Clear Chapter 7 Expert Trial The Amiter Resistance (Officer).',
  },
  {
    id: 'spell-39',
    name: 'Death',
    category: 'Unique',
    archetype: 'Instant Death',
    unlockMethod: 'Complete the Area 4 Diepvern Special Order in The Amiter Resistance (Ch. 7).',
  },
  {
    id: 'spell-40',
    name: 'Quake',
    category: 'Unique',
    archetype: 'Earth AoE',
    unlockMethod: 'Complete the Area 14 Demonicorn Special Order in NG+ Operation Breakthrough (Ch. 2 Code Crimson).',
  },
  {
    id: 'spell-41',
    name: 'Tornado',
    category: 'Unique',
    archetype: 'Wind Vortex',
    unlockMethod: 'Clear NG+ Chapter 3 Code Crimson mission A Fog-Laden Foray on Agito difficulty.',
  },
  {
    id: 'spell-42',
    name: 'Meteor',
    category: 'Unique',
    archetype: 'Non-Elemental Barrage',
    unlockMethod: 'Clear Chapter 5 Expert Trial Colonel Faith’s Revolt on Finis difficulty.',
    notes: 'Counts as "Other" for Phantoma drops—avoid finishing with Meteor when farming colored Phantoma.',
  },
  {
    id: 'spell-43',
    name: 'Holy',
    category: 'Unique',
    archetype: 'Light Burst',
    unlockMethod: 'Clear Chapter 7 Expert Trial Dominating the Dragon’s Nest on Finis difficulty.',
  },
  {
    id: 'spell-44',
    name: 'Ultima',
    category: 'Unique',
    archetype: 'Supreme AoE (Breaks 9,999 Cap)',
    unlockMethod: 'Accumulate 150,000 lifetime SPP in Type-0 HD (reduced from 500,000 SPP on PSP).',
    notes: 'Counts as "Other" for Phantoma drops—yields White Phantoma on Generic enemies if used as the final blow.',
  },

  // --- SP Class Temporary Spells (Exact 16: 8 SP Classes × 2 Tiers) ---
  // Only usable while maintaining the matching SP Class; Tier II / III spells also require SP Rank King (60,000 SPP) or higher.
  {
    id: 'spell-sp-01',
    name: 'Full Cure',
    category: 'SP Class (Temporary)',
    archetype: 'Healing SP Class',
    unlockMethod: 'Active only while holding SP Class: Healing.',
    notes: 'Fully restores HP and dispels negative status ailments.',
  },
  {
    id: 'spell-sp-02',
    name: 'Full Cure II',
    category: 'SP Class (Temporary)',
    archetype: 'Healing SP Class (King+)',
    unlockMethod: 'Active only while holding SP Class: Healing at SP Rank King (60,000 SPP) or above.',
    notes: 'Fully restores HP and MP and cures negative status ailments across living party members.',
  },
  {
    id: 'spell-sp-03',
    name: 'Reraise',
    category: 'SP Class (Temporary)',
    archetype: 'Guardian SP Class',
    unlockMethod: 'Active only while holding SP Class: Guardian.',
    notes: 'Grants the Reraise status to the caster.',
  },
  {
    id: 'spell-sp-04',
    name: 'Reraise II',
    category: 'SP Class (Temporary)',
    archetype: 'Guardian SP Class (King+)',
    unlockMethod: 'Active only while holding SP Class: Guardian at SP Rank King (60,000 SPP) or above.',
    notes: 'Upgraded Reraise extending party-wide revival protection and recovery.',
  },
  {
    id: 'spell-sp-05',
    name: 'Ultima II',
    category: 'SP Class (Temporary)',
    archetype: 'Wise SP Class',
    unlockMethod: 'Active only while holding SP Class: Wise.',
    notes: 'Upgraded Ultima blast that additionally inflicts Stun.',
  },
  {
    id: 'spell-sp-06',
    name: 'Ultima III',
    category: 'SP Class (Temporary)',
    archetype: 'Wise SP Class (King+)',
    unlockMethod: 'Active only while holding SP Class: Wise at SP Rank King (60,000 SPP) or above.',
    notes: 'Upgraded Ultima blast that additionally inflicts Stop.',
  },
  {
    id: 'spell-sp-07',
    name: 'Boost',
    category: 'SP Class (Temporary)',
    archetype: 'Supreme SP Class',
    unlockMethod: 'Active only while holding SP Class: Supreme.',
    notes: 'Grants powerful self-protection and combat buffs.',
  },
  {
    id: 'spell-sp-08',
    name: 'Boost II',
    category: 'SP Class (Temporary)',
    archetype: 'Supreme SP Class (King+)',
    unlockMethod: 'Active only while holding SP Class: Supreme at SP Rank King (60,000 SPP) or above.',
    notes: 'Upgraded Boost extending Protect, Aura, and stealth/invincibility buffs.',
  },
  {
    id: 'spell-sp-09',
    name: 'Kill Fire',
    category: 'SP Class (Temporary)',
    archetype: 'Violent SP Class',
    unlockMethod: 'Active only while holding SP Class: Violent.',
    notes: 'Fire RF-style projectile that inflicts the Killsight status on impact.',
  },
  {
    id: 'spell-sp-10',
    name: 'Kill Fire II',
    category: 'SP Class (Temporary)',
    archetype: 'Violent SP Class (King+)',
    unlockMethod: 'Active only while holding SP Class: Violent at SP Rank King (60,000 SPP) or above.',
    notes: 'Upgraded Fire RF-II-style projectile that inflicts Killsight on impact.',
  },
  {
    id: 'spell-sp-11',
    name: 'Flux Blizzard',
    category: 'SP Class (Temporary)',
    archetype: 'Squenix SP Class',
    unlockMethod: 'Active only while holding SP Class: Squenix.',
    notes: 'Blizzard RF-style projectile dealing bonus percentage-HP damage.',
  },
  {
    id: 'spell-sp-12',
    name: 'Flux Blizzard II',
    category: 'SP Class (Temporary)',
    archetype: 'Squenix SP Class (King+)',
    unlockMethod: 'Active only while holding SP Class: Squenix at SP Rank King (60,000 SPP) or above.',
    notes: 'Upgraded Blizzard RF-II-style projectile dealing percentage-HP damage.',
  },
  {
    id: 'spell-sp-13',
    name: 'Full Magic',
    category: 'SP Class (Temporary)',
    archetype: 'Battle SP Class',
    unlockMethod: 'Active only while holding SP Class: Battle.',
    notes: 'Grants Freecast magic-casting enhancement.',
  },
  {
    id: 'spell-sp-14',
    name: 'Full Magic II',
    category: 'SP Class (Temporary)',
    archetype: 'Battle SP Class (King+)',
    unlockMethod: 'Active only while holding SP Class: Battle at SP Rank King (60,000 SPP) or above.',
    notes: 'Grants Freecast, Quick, and Trance.',
  },
  {
    id: 'spell-sp-15',
    name: 'Hell Thunder',
    category: 'SP Class (Temporary)',
    archetype: 'Type-0 SP Class',
    unlockMethod: 'Active only while holding SP Class: Type-0.',
    notes: 'Thunder RF-style strike inflicting multiple negative status ailments.',
  },
  {
    id: 'spell-sp-16',
    name: 'Hell Thunder II',
    category: 'SP Class (Temporary)',
    archetype: 'Type-0 SP Class (King+)',
    unlockMethod: 'Active only while holding SP Class: Type-0 at SP Rank King (60,000 SPP) or above.',
    notes: 'Extended, upgraded Hell Thunder inflicting multiple negative status ailments.',
  },
];

// ===========================================================================
// 5. PHANTOMA CATALOG (6 Color Families / 29 Phantoma Types) + RULES + TRADES
// ===========================================================================
export const PHANTOMA_CATALOG: PhantomaEntry[] = [
  {
    id: 'phan-red',
    color: 'Red',
    tiers: 'T1 Red (1,000 Gil) → T2 Magenta (2,000 Gil) → T3 Cerise (3,000 Gil) → T4 Rouge → T5 Cinnabar',
    mpRecovery: '8 MP per harvest',
    primaryUse: 'Fire magic upgrades, Blizzard/Thunder RF upgrades, Meteor, and ATK/Fire Enhancer trades.',
    bestFarm:
      'T1–T3: The Capture of Togoreth Stronghold (Officer / Agito / Finis) with Fire BOM-II; T4 Rouge: Black Tortoise Crevasse Lv. 72 eyes; T5 Cinnabar: Tower of Agito Fl. 3 Glasya Labolas & Fl. 5 Behemoth Kings.',
  },
  {
    id: 'phan-blue',
    color: 'Blue',
    tiers: 'T1 Blue (1,000 Gil) → T2 Cyan (2,000 Gil) → T3 Smalt (3,000 Gil) → T4 Cobalt → T5 Cerulean',
    mpRecovery: '8 MP per harvest',
    primaryUse: 'Ice magic upgrades, Fire/Thunder BOM upgrades, Death, and DEF/Ice Enhancer trades.',
    bestFarm:
      'T1–T3: Togoreth Stronghold with Blizzard BOM-II (Smalt is also buyable in Valley of Monsters for easy DEF Enhancers!); T4 Cobalt: Black Tortoise Crevasse; T5 Cerulean: Tower of Agito Fl. 3 & Fl. 5.',
  },
  {
    id: 'phan-yellow',
    color: 'Yellow',
    tiers: 'T1 Yellow (1,000 Gil) → T2 Sepia (2,000 Gil) → T3 Jasmine (3,000 Gil) → T4 Topaz → T5 Golden',
    mpRecovery: '8 MP per harvest',
    primaryUse: 'Lightning magic upgrades, Fire/Blizzard SHG upgrades, Tornado, and Lightning Enhancer trades.',
    bestFarm:
      'T1–T3: Togoreth Stronghold with Thunder BOM-II; T4 Topaz: Black Tortoise Crevasse Lv. 72 eyes; T5 Golden: Tower of Agito Fl. 3 & Fl. 5.',
  },
  {
    id: 'phan-green',
    color: 'Green',
    tiers: 'T1 Green (1,000 Gil) → T2 Verdant (2,000 Gil) → T3 Ivy (3,000 Gil) → T4 Jade → T5 Celadon',
    mpRecovery: '12 MP per harvest',
    primaryUse: 'Defense & Support magic upgrades, Ultima, Bio, and MP/Defense Magic Enhancer trades.',
    bestFarm:
      'Killsight finishes on Generic enemies yield 52.9% Green; T1 buyable in Toguagh, T2 Verdant in Rilochy, T3 Ivy in Valley of Monsters.',
  },
  {
    id: 'phan-purple',
    color: 'Purple',
    tiers: 'T1 Purple (5,000 Gil) → T2 Mauve → T3 Lavender → T4 Violet → T5 Indigo',
    mpRecovery: '30 MP per harvest',
    primaryUse: 'Unique & Special magic upgrades, MIS/MIS-II, Holy, Invisible, and HP Enhancer trades.',
    bestFarm:
      'T1–T3: Togoreth Stronghold (Officer/Agito/Finis) via elemental finishes; T4 Violet: Tower of Agito Fl. 1 (100× Tonberries) or Mission Under Ceasefire (Finis); T5 Indigo: Valley of Monsters Great Malboros (Officer) or Tower Fl. 5.',
  },
  {
    id: 'phan-white',
    color: 'White & Special',
    tiers: 'White (sells 10 Gil) · Ivory (no-penalty max upgrade) · Pearl (sells 1,000 Gil) · Argent (Tonogiri in Ch. 7-1 only)',
    mpRecovery: 'Varies by special drop (conserve Ivory exclusively for Altocrystarium)',
    primaryUse:
      'Only Ivory Phantoma is functional in the Altocrystarium—it grants a larger upgrade without the normal stat-tradeoff penalty. White and Pearl exist only to sell; Argent is a unique collector drop.',
    bestFarm:
      'Ivory: Killsight finishes on High-Level enemies (11.8% chance) or Tower of Agito Fl. 3 & Fl. 5; Argent: Tonogiri Dracoknight in Chapter 7 The Kingdom’s Final Hours only.',
  },
];

export const PHANTOMA_DROP_RULES: PhantomaDropRule[] = [
  {
    id: 'prule-01',
    finishingBlow: 'Elemental Spell (Fire / Ice / Lightning)',
    dropBehavior:
      'Generic enemies: 78.4% same-color Phantoma + 9.8% Green/Purple. High-Level enemies: 78.4% Tier+1 same-color + 13.7% Purple + 2% Ivory.',
    tacticalNote:
      'Best method for farming targeted Red, Blue, Yellow, and Purple Phantoma across Togoreth Stronghold, Black Tortoise Crevasse, and Tower of Agito.',
  },
  {
    id: 'prule-02',
    finishingBlow: 'Killsight Strike',
    dropBehavior:
      'Generic enemies: 52.9% Green. High-Level enemies: 29.4% Red/Blue/Yellow Tier+1 + 11.8% Ivory. Elemental-type enemies: 78.4% Tier+1.',
    tacticalNote:
      'Primary source of Green Phantoma on standard troops and the highest Ivory Phantoma rate (11.8%) on High-Level foes.',
  },
  {
    id: 'prule-03',
    finishingBlow: 'Other / Ultima / Meteor Warning',
    dropBehavior:
      'Meteor and Ultima count as "Other" finishing blows and yield useless White Phantoma on Generic enemies.',
    tacticalNote:
      'Always finish enemies with Fire, Blizzard, or Thunder BOM-II instead of Ultima/Meteor whenever farming colored Altocrystarium Phantoma.',
  },
];

export const PHANTOMA_ENHANCER_TRADES: PhantomaEnhancerTrade[] = [
  {
    id: 'trade-hp',
    enhancer: 'HP Enhancer',
    statGain: 'Max HP +100',
    cost: '40× Lavender Phantoma',
    location: 'Bazz',
  },
  {
    id: 'trade-mp',
    enhancer: 'MP Enhancer',
    statGain: 'Max MP +100',
    cost: '40× Ivy Phantoma',
    location: 'Amiter (during Fog weather)',
    notes: 'Ivy Phantoma can be bought in Valley of Monsters (3,000 Gil each).',
  },
  {
    id: 'trade-atk',
    enhancer: 'ATK Enhancer',
    statGain: 'Attack +1',
    cost: '40× Rouge Phantoma',
    location: 'Black Tortoise Crevasse (Akane)',
  },
  {
    id: 'trade-def',
    enhancer: 'DEF Enhancer',
    statGain: 'Defense +1',
    cost: '40× Smalt Phantoma',
    location: 'Bethnel Caverns (Akane)',
    notes: 'Best stat-farming trade because Smalt Phantoma is directly buyable in Valley of Monsters!',
  },
  {
    id: 'trade-fir',
    enhancer: 'Fire Magic Enhancer',
    statGain: 'Fire Magic +1',
    cost: '40× Magenta Phantoma',
    location: 'Iscah (Rebuilt Phantoma Traders, Ch. 5/7)',
  },
  {
    id: 'trade-ice',
    enhancer: 'Ice Magic Enhancer',
    statGain: 'Ice Magic +1',
    cost: '40× Cyan Phantoma',
    location: 'Iscah (Rebuilt Phantoma Traders, Ch. 5/7)',
  },
  {
    id: 'trade-ltg',
    enhancer: 'Lightning Magic Enhancer',
    statGain: 'Lightning Magic +1',
    cost: '40× Sepia Phantoma',
    location: 'Iscah (Rebuilt Phantoma Traders, Ch. 5/7)',
  },
  {
    id: 'trade-dmg',
    enhancer: 'Defense Magic Enhancer',
    statGain: 'Defense Magic +1',
    cost: '40× Verdant Phantoma',
    location: 'Iscah (Rebuilt Phantoma Traders, Ch. 5/7)',
  },
];

// ===========================================================================
// 6. BATTLE CONSUMABLES & ALL 18 MONSTER SPOILS
// Every `droppedBy` entry matches an exact `name` in `RUBICUS_BESTIARY`.
// ===========================================================================
export const CONSUMABLES_AND_SPOILS: ConsumableOrSpoilEntry[] = [
  // --- Standard Recovery (17) ---
  {
    id: 'item-01',
    name: 'Potion',
    category: 'Recovery',
    effect: 'Restores 50% HP to the active cadet.',
    sources: 'Orderly Shop (100 Gil), Knowing Tags (1–9), chests, mission drops.',
  },
  {
    id: 'item-02',
    name: 'Hi-Potion',
    category: 'Recovery',
    effect: 'Restores 100% HP to the active cadet.',
    sources: 'Orderly Shop (800 Gil after Big Bridge), SPP Post (160 SPP), Iron/Red Giant drops (12.5%).',
  },
  {
    id: 'item-03',
    name: 'Mega-Potion',
    category: 'Recovery',
    effect: 'Restores 50% HP to the active party.',
    sources: 'Orderly Shop (1,500 Gil after MA Demolition Agito), Iron/Red Giant drops (50%).',
  },
  {
    id: 'item-04',
    name: 'X-Potion',
    category: 'Recovery',
    effect: 'Restores 100% HP to the active party.',
    sources: 'SPP Post (1,000 SPP at 15k SPP), Knowing Tags (10–19), Iron/Red Giant drops (25%).',
  },
  {
    id: 'item-05',
    name: 'Ether',
    category: 'Recovery',
    effect: 'Restores 50% MP to the active cadet.',
    sources: 'Orderly Shop (2,000 Gil), SPP Post (400 SPP), Free Time events.',
  },
  {
    id: 'item-06',
    name: 'Turbo Ether',
    category: 'Recovery',
    effect: 'Restores 100% MP to the active cadet.',
    sources: 'Orderly Shop (5,000 Gil after Battle of Judecca Finis with Eidolon), Free Time events.',
  },
  {
    id: 'item-07',
    name: 'Mega-Ether',
    category: 'Recovery',
    effect: 'Restores 50% MP to the active party.',
    sources: 'Orderly Shop (8,000 Gil after Escaping the Imperial Capital Agito).',
  },
  {
    id: 'item-08',
    name: 'X-Ether',
    category: 'Recovery',
    effect: 'Restores 100% MP to the active party.',
    sources: 'SPP Post (2,000 SPP at 20k SPP), Knowing Tags (20–39), Free Time events.',
  },
  {
    id: 'item-09',
    name: 'Remedy',
    category: 'Recovery',
    effect: 'Cures status ailments on the active cadet.',
    sources: 'Orderly Shop (50 Gil after The Cadets’ First Deployment).',
  },
  {
    id: 'item-10',
    name: 'Mega-Remedy',
    category: 'Recovery',
    effect: 'Cures status ailments for the entire active party.',
    sources: 'SPP Post (400 SPP at 1,000 SPP), Free Time events.',
  },
  {
    id: 'item-11',
    name: 'Elixir',
    category: 'Recovery',
    effect: 'Restores 100% HP and MP to the active cadet.',
    sources: 'Orderly Shop (10,000 Gil after Big Bridge Finis), Tasks, first-Task Mog gift.',
  },
  {
    id: 'item-12',
    name: 'Megalixir',
    category: 'Recovery',
    effect: 'Restores 100% HP and MP to the entire active party.',
    sources:
      'SPP Post (4,000 SPP after Operation Dragon Slayer Finis), Knowing Tags (60–79), Iron/Red Giant (12.5%), Ch. 8 events.',
  },
  {
    id: 'item-13',
    name: 'Phoenix Down',
    category: 'Recovery',
    effect: 'Revives all fallen cadets in the reserve/active roster.',
    sources: 'Knowing Tags (80–98), Tasks, Free Time events.',
  },
  {
    id: 'item-14',
    name: 'Phoenix Pinion',
    category: 'Recovery',
    effect: 'Grants Reraise status.',
    sources: 'SPP Post (4,000 SPP after The Climactic Clash at Azurr Agito), Knowing Tags (exact 99), Tasks.',
  },
  {
    id: 'item-15',
    name: 'Teleport Stone',
    category: 'Recovery',
    effect: 'Escapes immediately from an optional dungeon or world-map battle.',
    sources: 'McTighe Shop (2,000 Gil), dungeon chests.',
  },
  {
    id: 'item-16',
    name: 'Argentic Hourglass',
    category: 'Recovery',
    effect: 'Restores +12 hours (+1 Free Time day), capped at the break’s starting maximum.',
    sources: 'NG+ rewards (cannot be used on Mission Day).',
  },
  {
    id: 'item-17',
    name: 'Auric Hourglass',
    category: 'Recovery',
    effect: 'Restores +24 hours (+2 Free Time days), capped at the break’s starting maximum.',
    sources:
      'Playthrough 1 Officer completion (3×) and first Officer clear of each of the 6 NG+ Code Crimson missions.',
  },

  // --- Militesi & Concordian Drops (10) ---
  {
    id: 'item-mc-01',
    name: 'Combat Ration',
    category: 'Militesi & Concordian',
    effect: 'Restores 50% HP.',
    sources: 'Dropped by Militesi infantry and armored forces.',
  },
  {
    id: 'item-mc-02',
    name: 'Fortified Ration',
    category: 'Militesi & Concordian',
    effect: 'Restores 50% HP and grants Aura.',
    sources: 'Dropped by Militesi infantry and elite imperial units.',
  },
  {
    id: 'item-mc-03',
    name: 'First Aid Kit',
    category: 'Militesi & Concordian',
    effect: 'Restores 100% HP and grants Aura.',
    sources: 'Dropped by Militesi soldiers and command units.',
  },
  {
    id: 'item-mc-04',
    name: 'Strength Serum',
    category: 'Militesi & Concordian',
    effect: 'Grants Aura to the active cadet.',
    sources: 'Dropped by Militesi enhanced infantry and imperial squads.',
  },
  {
    id: 'item-mc-05',
    name: 'Support Serum',
    category: 'Militesi & Concordian',
    effect: 'Grants Aura to the entire active party.',
    sources: 'Dropped by Militesi officers and late-game imperial units.',
  },
  {
    id: 'item-mc-06',
    name: 'Ferrum Medica',
    category: 'Militesi & Concordian',
    effect: 'Restores 25% HP and grants Regen.',
    sources: 'Dropped by Concordian Dracoknights and wyvern forces.',
  },
  {
    id: 'item-mc-07',
    name: 'Aes Medica',
    category: 'Militesi & Concordian',
    effect: 'Restores 50% HP and grants Regen.',
    sources: 'Dropped by Concordian forces in Chapter 5–7 missions.',
  },
  {
    id: 'item-mc-08',
    name: 'Argentum Medica',
    category: 'Militesi & Concordian',
    effect: 'Restores 100% HP and grants Regen.',
    sources: 'Dropped by high-rank Concordian troops and dragons.',
  },
  {
    id: 'item-mc-09',
    name: 'Aurum Medica',
    category: 'Militesi & Concordian',
    effect: 'Restores 100% HP and MP and casts Esuna.',
    sources: 'Dropped by elite Concordian draconic units.',
  },
  {
    id: 'item-mc-10',
    name: 'Draco Medica',
    category: 'Militesi & Concordian',
    effect: 'Restores 100% HP and MP and grants brief Invincibility.',
    sources: 'Rare drop from top-tier Concordian dragons and Expert Trials.',
  },

  // --- All 18 Monster Spoils (Exact 18) ---
  {
    id: 'spoil-01',
    name: 'Rigid Scaleskin',
    category: 'Monster Spoil',
    effect: 'Grants Protect in battle.',
    sources: 'Operation MA Demolition treasure chests.',
  },
  {
    id: 'spoil-02',
    name: 'Thick Hide',
    category: 'Monster Spoil',
    effect: 'Grants Endure in battle.',
    sources: 'Dropped by Doublicorn and Diceratops.',
    droppedBy: ['Doublicorn', 'Diceratops'],
  },
  {
    id: 'spoil-03',
    name: 'Fire Shard',
    category: 'Monster Spoil',
    effect: 'Grants Aura in battle.',
    sources: 'Dropped by Bomb and Flame Flan (needed for Spelunk and Search & Slayer’s Spoils IV).',
    droppedBy: ['Bomb', 'Flame Flan'],
  },
  {
    id: 'spoil-04',
    name: 'Ice Shard',
    category: 'Monster Spoil',
    effect: 'Grants Protect in battle.',
    sources: 'Dropped by Ice Bomb and Aqua Flan.',
    droppedBy: ['Ice Bomb', 'Aqua Flan'],
  },
  {
    id: 'spoil-05',
    name: 'Lightning Shard',
    category: 'Monster Spoil',
    effect: 'Grants Quick in battle.',
    sources: 'Dropped by Thunder Bomb and Electric Flan.',
    droppedBy: ['Thunder Bomb', 'Electric Flan'],
  },
  {
    id: 'spoil-06',
    name: 'Light Feather',
    category: 'Monster Spoil',
    effect: 'Grants Freecast in battle.',
    sources: 'Dropped by Evil Eye and Marduk (5× needed for Ch. 3 Slayer’s Spoils III).',
    droppedBy: ['Evil Eye', 'Marduk'],
  },
  {
    id: 'spoil-07',
    name: 'Fury Bristle',
    category: 'Monster Spoil',
    effect: 'Grants Aura in battle.',
    sources: 'Dropped by Snow Giant and Wendigo.',
    droppedBy: ['Snow Giant', 'Wendigo'],
  },
  {
    id: 'spoil-08',
    name: 'Tree Sap',
    category: 'Monster Spoil',
    effect: 'Grants Regen in battle.',
    sources: 'Dropped by Mandragora and Togoreth Capparwire (3× needed for Slayer’s Spoils II).',
    droppedBy: ['Mandragora', 'Capparwire'],
  },
  {
    id: 'spoil-09',
    name: 'Insect Oil',
    category: 'Monster Spoil',
    effect: 'Applies Esuna to cure status ailments.',
    sources: 'Dropped by Hundlegs and Ankheg.',
    droppedBy: ['Hundlegs', 'Ankheg'],
  },
  {
    id: 'spoil-10',
    name: 'Pretty Pelt',
    category: 'Monster Spoil',
    effect: 'Grants Aura and Protect in battle.',
    sources: 'Dropped by Lesser Coeurl (Corsi Cave) or gifted by Carla in Ch. 2 Free Time 2.',
    droppedBy: ['Lesser Coeurl'],
  },
  {
    id: 'spoil-11',
    name: 'Flan Ooze',
    category: 'Monster Spoil',
    effect: 'Grants Trance and Quick in battle.',
    sources: 'Dropped by Flame Flan, Ice Flan, Electric Flan, and Aqua Flan.',
    droppedBy: ['Flame Flan', 'Ice Flan', 'Electric Flan', 'Aqua Flan'],
  },
  {
    id: 'spoil-12',
    name: 'Bomb Core',
    category: 'Monster Spoil',
    effect: 'Grants Aura and Trance in battle.',
    sources: 'Dropped by Bomb, Ice Bomb, and Thunder Bomb.',
    droppedBy: ['Bomb', 'Ice Bomb', 'Thunder Bomb'],
  },
  {
    id: 'spoil-13',
    name: 'Turtle Shell',
    category: 'Monster Spoil',
    effect: 'Grants Protect and Regen in battle.',
    sources: '100% drop from Innsmouth Coast Adamantoise (10× needed for Slayer’s Spoils VI).',
    droppedBy: ['Adamantoise'],
  },
  {
    id: 'spoil-14',
    name: 'Dragon Fang',
    category: 'Monster Spoil',
    effect: 'Grants Quick and Freecast in battle.',
    sources: 'Dropped by Lesser Lopros (Skyvern variant in Dragon Sanctuary).',
    droppedBy: ['Skyvern'],
  },
  {
    id: 'spoil-15',
    name: 'Cactus Spine',
    category: 'Monster Spoil',
    effect: 'Grants Quick in battle.',
    sources: 'Dropped by Cactuar, Kactuar, and Blooming Cactuar.',
    droppedBy: ['Cactuar', 'Kactuar', 'Blooming Cactuar'],
  },
  {
    id: 'spoil-16',
    name: 'Anima Lantern',
    category: 'Monster Spoil',
    effect: 'Grants permanent Reraise until KO (#1 endgame survival consumable).',
    sources: '50% drop from Tonberry (farm in Tower of Agito Floor 1 or Mission Under Ceasefire).',
    droppedBy: ['Tonberry'],
  },
  {
    id: 'spoil-17',
    name: 'Beast Flesh',
    category: 'Monster Spoil',
    effect: 'Restores 100% HP and MP and grants Trance.',
    sources: '50% drop from Behemoth / Behemoth King; 100% drop from Malboro, Great Malboro, and Cosmic Malboro.',
    droppedBy: ['Behemoth', 'Behemoth King', 'Malboro', 'Great Malboro', 'Cosmic Malboro'],
  },
  {
    id: 'spoil-18',
    name: 'Beast Horn',
    category: 'Monster Spoil',
    effect: 'Restores 100% HP and MP and grants Freecast.',
    sources: '50% drop from Behemoth / Behemoth King; also dropped by Marduk.',
    droppedBy: ['Behemoth', 'Behemoth King', 'Marduk'],
  },
];

// ===========================================================================
// 7. ORIENCE SHOPS (3 Akademeia + 17 Orience Towns + Akane's 3 Dungeon Shops = 23)
// ===========================================================================
export const ORIENCE_SHOPS: ShopEntry[] = [
  // --- Akademeia Core Shops (3) ---
  {
    id: 'shop-orderly',
    name: 'Orderly Shop (Classroom Zero)',
    region: 'Akademeia',
    unlockWindow: 'Chapter 2 onward (the only regular Potion and Ether shop)',
    stock: [
      { item: 'Potion', price: '100 Gil' },
      { item: 'Remedy', price: '50 Gil', notes: 'After The Cadets’ First Deployment' },
      { item: 'Hi-Potion', price: '800 Gil', notes: 'After The Clash on Big Bridge' },
      { item: 'Mega-Potion', price: '1,500 Gil', notes: 'After Operation MA Demolition (Agito)' },
      { item: 'Ether', price: '2,000 Gil' },
      {
        item: 'Turbo Ether',
        price: '5,000 Gil',
        notes: 'After The Battle of Judecca (Finis with Eidolon)',
      },
      {
        item: 'Mega-Ether',
        price: '8,000 Gil',
        notes: 'After Escaping the Imperial Capital (Agito)',
      },
      { item: 'Elixir', price: '10,000 Gil', notes: 'After The Clash on Big Bridge (Finis)' },
    ],
  },
  {
    id: 'shop-armory',
    name: 'Akademeia Armory',
    region: 'Akademeia',
    unlockWindow: 'Chapter 2 onward (expands via Killsights, Officer, Agito, and Finis clears)',
    stock: [
      { item: 'Starter Upgrade Weapons (14 cadets)', price: '1,200 Gil' },
      { item: '200-Killsight Armory Weapons (14 cadets)', price: '35,000 Gil' },
      { item: 'Finis Mission Armory Weapons (14 cadets)', price: '60,000 Gil' },
      {
        item: 'Bangles, Rings & Gloves',
        price: 'Varies',
        notes: 'Unlocks progressively via story and Expert Trial clears',
      },
      {
        item: 'Essentia / Veritas / Magnum Magic Tomes',
        price: 'Varies',
        notes: 'Unlocked by Chapter 5–7 Expert Trials',
      },
      {
        item: 'Red Beret / Mage’s Miter / Warlock’s Headdress',
        price: 'Varies',
        notes: 'Wyverns in the Woods (Officer / Agito / Finis)',
      },
      {
        item: 'Topaz / Ruby / Diamond / Opal Shields',
        price: 'Varies',
        notes: 'Code Crimson & Expert Trial Agito clears',
      },
      {
        item: 'Armlets of Ifrit / Shiva / Ramuh',
        price: 'Varies',
        notes: 'Ch. 7 Expert Trial Finis clears',
      },
    ],
  },
  {
    id: 'shop-spp',
    name: 'SPP Post (Central Command)',
    region: 'Akademeia',
    unlockWindow: 'Chapter 2 onward (expands via cumulative SPP, kills, Killsights, and Trials)',
    stock: [
      { item: 'Hi-Potion', price: '160 SPP' },
      { item: 'Ether', price: '400 SPP' },
      { item: 'Mega-Remedy', price: '400 SPP', notes: '1,000 cumulative SPP' },
      { item: 'X-Potion', price: '1,000 SPP', notes: '15,000 cumulative SPP' },
      { item: 'X-Ether', price: '2,000 SPP', notes: '20,000 cumulative SPP' },
      {
        item: 'Phoenix Pinion',
        price: '4,000 SPP',
        notes: 'After The Climactic Clash at Azurr (Agito)',
      },
      {
        item: 'Megalixir',
        price: '4,000 SPP',
        notes: 'After Operation Dragon Slayer (Finis)',
      },
      { item: '30-Kill Cadet Weapons (14 cadets)', price: '200 SPP' },
      { item: '700-Kill Cadet Weapons (14 cadets)', price: '2,500 SPP' },
      { item: '300-Killsight Double-EXP Weapons (14 cadets)', price: '5,000 SPP' },
      {
        item: 'Power Sash (40k SPP) & Luminous Robe (80k SPP)',
        price: 'Varies',
        notes: 'Cumulative SPP milestones',
      },
      {
        item: 'Reed Cloak / Lilith Rod / Crystal Mail / Onion Armor',
        price: '20,000 SPP (high-tier armor/rods)',
        notes: 'Unlocked by RTS Expert Trials on Agito & Finis',
      },
    ],
  },

  // --- All 17 Orience Towns ---
  {
    id: 'shop-mctighe',
    name: 'McTighe',
    region: 'Rubrum Region',
    unlockWindow: 'Chapter 2 (after The Cadets’ First Deployment)',
    stock: [
      { item: 'Bronze Bangle', price: 'Standard town rate' },
      { item: 'Cupric Ring', price: 'Standard town rate' },
      { item: 'Teleport Stone', price: '2,000 Gil' },
    ],
  },
  {
    id: 'shop-aqvi',
    name: 'Aqvi',
    region: 'Rubrum Region',
    unlockWindow: 'Chapter 2 (after Operation Reconquista)',
    stock: [{ item: 'Primus Vol. I Magic Tomes', price: '800 Gil' }],
  },
  {
    id: 'shop-corsi',
    name: 'Corsi',
    region: 'Rubrum Region',
    unlockWindow: 'Chapter 2 (after Operation Reconquista)',
    stock: [
      { item: 'Red / Blue / Yellow Phantoma (Tier 1)', price: '1,000 Gil each' },
      { item: 'Hydrangea Bouquet (Emina Gift #4)', price: '1,000 Gil' },
      { item: '"\'Til Finis Comes, With You" (Emina Gift #5)', price: '1,000 Gil' },
      { item: 'Sexy Swimsuit (Task: An Education in Love)', price: '1,500 Gil' },
    ],
  },
  {
    id: 'shop-keziah',
    name: 'Keziah',
    region: 'Togoreth Region',
    unlockWindow: 'Chapter 2–3 (early via The Keziah Diversion or after Iscah story progression)',
    stock: [
      { item: 'Primus Vol. II Magic Tomes', price: 'Standard town rate' },
      { item: 'Basic Elemental Armlets', price: 'Standard town rate' },
      { item: 'Gysahl Greens', price: '100 Gil', notes: 'Core Chocobo breeding green' },
    ],
  },
  {
    id: 'shop-migo',
    name: 'Mi-Go',
    region: 'North Togoreth Region',
    unlockWindow: 'Chapter 3 (early via United Front or after story liberation)',
    stock: [
      { item: 'Secundus Vol. I Magic Tomes', price: 'Standard town rate' },
      { item: 'Tantal Greens / Pahsana Greens', price: '100 Gil each' },
      { item: 'Tea Set (Emina Gift #2) & Compact Mirror (Gift #5)', price: '2,000 Gil each' },
      { item: 'Perfume Set (Emina Gift #6)', price: '3,000 Gil' },
    ],
  },
  {
    id: 'shop-iscah',
    name: 'Iscah (Regular, Phantoma Traders & Rebuilt After-Dark Market)',
    region: 'Iscah Region',
    unlockWindow:
      'Chapter 3 onward — complete Mayor Aoba’s missable Task The People’s Hero to trigger the 3-phase rebuild!',
    stock: [
      { item: 'Silver Bangle, Secundus Vol. II, Shield Talisman', price: 'Regular Shop' },
      {
        item: '4 Magic Enhancer Traders (Ch. 5/7)',
        price: '40× Magenta / Cyan / Sepia / Verdant Phantoma',
        notes: 'Trades for Fire, Ice, Lightning, and Defense Magic Enhancers',
      },
      {
        item: 'After-Dark Market: Iceblade Hilt (Ch. 7)',
        price: '100,000 Gil',
        notes: 'Limit 1; also stocks breakable U1/U2 gear & collector wreckage',
      },
      {
        item: "Atra's Shop: Ring of Pulse / Glove of Lindzei / Armlet of Etro / Amulet of Mwynn",
        price: '300k / 500k / 800k / 1,000,000 Gil',
        notes: 'Unlocks after turning in l’Cie Crystals to Atra; EXP=0 breakable gear',
      },
    ],
  },
  {
    id: 'shop-rokol',
    name: 'Rokol',
    region: 'Iscah Region',
    unlockWindow: 'Chapter 3 (early via Expelling the Empire) or Chapter 5',
    stock: [
      { item: 'Tier-4 Cadet Weapons', price: '1,600 Gil' },
      { item: 'Status Cloaks & Sandals', price: 'Standard town rate' },
      {
        item: 'Potted Plant (#1), Antique Cameo (#4), Music Box (#8)',
        price: '5,000 Gil each',
        notes: 'Emina quest gifts',
      },
    ],
  },
  {
    id: 'shop-meroe',
    name: 'Meroë',
    region: 'Meroë Region',
    unlockWindow: 'Chapter 5 (via Covering the Cadets) or Chapter 7',
    stock: [
      { item: 'Tertius Vol. I Magic Tomes', price: 'Standard town rate' },
      { item: 'Krakka Greens', price: '1,000 Gil', notes: 'Raises odds of new Chocobo breeds' },
      {
        item: 'Fancy Tapestry (8k), Jewelry Box (12k), Famous Painting (15k)',
        price: '8,000–15,000 Gil',
        notes: 'High-end Emina gifts',
      },
    ],
  },
  {
    id: 'shop-toguagh',
    name: 'Toguagh',
    region: 'Eibon Region',
    unlockWindow: 'Chapter 5 (after The Reclamation of Eibon)',
    stock: [
      { item: 'Red / Blue / Yellow / Green Phantoma (Tier 1)', price: '1,000 Gil each' },
      { item: 'Purple Phantoma (Tier 1)', price: '5,000 Gil' },
      {
        item: 'Ornamental Plant (8k), Luconia Doll (8k), Wooden Coeurl (10k), Crystal Chandelier (15k)',
        price: '8,000–15,000 Gil',
        notes: 'Emina quest gifts',
      },
    ],
  },
  {
    id: 'shop-rama',
    name: 'Rama',
    region: 'Roshana Province (Concordia)',
    unlockWindow: 'Chapter 7 (after Operation Dragon Slayer or The Kingdom’s Final Hours; password gate)',
    stock: [
      {
        item: 'Magenta / Cyan / Sepia Phantoma (Tier 2)',
        price: '2,000 Gil each',
        notes: 'Requires solving the changing countersign gate',
      },
    ],
  },
  {
    id: 'shop-roshana',
    name: 'Roshana',
    region: 'Roshana Province (Concordia)',
    unlockWindow: 'Chapter 7 (after Operation Dragon Slayer or The Kingdom’s Final Hours)',
    stock: [
      { item: 'Draconic Cadet Weapons', price: '2,400 Gil' },
      { item: 'Draconic Ring', price: 'Standard town rate' },
    ],
  },
  {
    id: 'shop-shakara',
    name: 'Shakara',
    region: 'Rilochy Province (Concordia)',
    unlockWindow: 'Chapter 7 (after The Kingdom’s Final Hours)',
    stock: [
      { item: 'Tertius Vol. II Magic Tomes', price: 'Standard town rate' },
      { item: 'Wyrm Armlets', price: 'Standard town rate' },
      { item: 'Codex Magic Tomes', price: '12,000 Gil' },
    ],
  },
  {
    id: 'shop-rilochy',
    name: 'Rilochy',
    region: 'Rilochy Province (Concordia)',
    unlockWindow: 'Chapter 7 (after The Kingdom’s Final Hours)',
    stock: [
      {
        item: 'Magenta / Cyan / Sepia / Verdant Phantoma (Tier 2)',
        price: '2,000 Gil each',
        notes: 'Full Tier-2 elemental & green Phantoma stock (no password gate)',
      },
    ],
  },
  {
    id: 'shop-amiter',
    name: 'Amiter',
    region: 'Dragon Sanctuary (Setzer Required)',
    unlockWindow: 'Chapter 7 (fly Setzer after clearing The Amiter Resistance)',
    stock: [
      {
        item: 'Mythril Cadet Weapons (All Magic +10)',
        price: '9,000 Gil',
      },
      {
        item: 'MP Enhancer Trader (Fog weather only)',
        price: '40× Ivy Phantoma',
        notes: 'Grants +100 Max MP Enhancer',
      },
    ],
  },
  {
    id: 'shop-cetme',
    name: 'Cetme',
    region: 'Cetme District (Milites)',
    unlockWindow: 'Chapter 7 (after Operation Sticky Fingers or The Kingdom’s Final Hours)',
    stock: [
      { item: 'Imperial Cadet Weapons', price: '2,000 Gil' },
      { item: 'Zircon Shield', price: '20,000 Gil' },
    ],
  },
  {
    id: 'shop-azurr',
    name: 'Azurr',
    region: 'Azurr District (Milites)',
    unlockWindow: 'Chapter 7 (after RTS Expert Trial The Climactic Clash at Azurr)',
    stock: [
      { item: 'H2 Armor', price: 'Standard town rate' },
      { item: 'Medical Kit & Mobility Gear', price: 'Standard town rate' },
      { item: 'Gold Anklet', price: '12,000 Gil' },
    ],
  },
  {
    id: 'shop-bazz',
    name: 'Bazz',
    region: 'West Nesher District (Milites)',
    unlockWindow: 'Chapter 7 (after Operation Homecoming — assist the NPC near the Colossus)',
    stock: [
      { item: 'Tier-8 Cadet Weapons', price: '6,500 Gil' },
      { item: 'Combat Apparatus', price: 'Standard town rate' },
      {
        item: 'HP Enhancer Trader',
        price: '40× Lavender Phantoma',
        notes: 'Grants +100 Max HP Enhancer',
      },
    ],
  },

  // --- Akane's 3 Dungeon Shops ---
  {
    id: 'shop-akane-bethnel',
    name: 'Akane — Bethnel Caverns',
    region: 'Meroë Region (First Safe Room)',
    unlockWindow: 'Chapter 5 / Chapter 7 (Lv. 55 optional dungeon)',
    stock: [
      {
        item: 'DEF Enhancer (+1 DEF)',
        price: '40× Smalt Phantoma',
        notes: 'Best stat-maxing trade once Smalt Phantoma is buyable in Valley of Monsters',
      },
    ],
  },
  {
    id: 'shop-akane-crevasse',
    name: 'Akane — Black Tortoise Crevasse',
    region: 'Old Lorica (First Safe Room)',
    unlockWindow: 'Chapter 4 / Chapter 7 (Lv. 72 optional dungeon)',
    stock: [
      {
        item: 'ATK Enhancer (+1 ATK)',
        price: '40× Rouge Phantoma',
        notes: 'Farm Rouge Phantoma from the Lv. 72 flying eyes inside the Crevasse on Officer',
      },
    ],
  },
  {
    id: 'shop-akane-valley',
    name: 'Akane — Valley of Monsters',
    region: 'Northern Valley (First Safe Room — Setzer Required)',
    unlockWindow: 'Chapter 7+ (Lv. 93–94 optional dungeon; Akane’s finale shop)',
    stock: [
      { item: 'Cerise Phantoma (Red Tier 3)', price: '3,000 Gil' },
      {
        item: 'Smalt Phantoma (Blue Tier 3)',
        price: '3,000 Gil',
        notes: 'Buy in bulk for Bethnel Caverns DEF Enhancer trades',
      },
      { item: 'Jasmine Phantoma (Yellow Tier 3)', price: '3,000 Gil' },
      {
        item: 'Ivy Phantoma (Green Tier 3)',
        price: '3,000 Gil',
        notes: 'Buy in bulk for Amiter Fog MP Enhancer trades',
      },
    ],
  },
];
