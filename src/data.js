// ---------------------------------------------------------------------------
// AVENGERS: WORLD PROTOCOL — hero, ability and world-event data
// ---------------------------------------------------------------------------

export const HERO_ORDER = [
  'ironman', 'cap', 'thor', 'hulk', 'widow', 'hawkeye',
  'witch', 'strange', 'panther', 'spiderman', 'marvel', 'vision',
];

export const HEROES = {
  ironman: {
    id: 'ironman', name: 'Iron Man', alias: 'Tony Stark', role: 'TECH · FLIGHT', icon: 'ironman',
    color: '#e3342b', color2: '#ffb52e', ui: '#ff6a4d', glow: '#72ecff', flight: true,
    hp: 145, speed: 9.6, stats: { power: 8, speed: 8, mobility: 10 },
    desc: 'Genius. Billionaire. Philanthropist. Armored in bleeding-edge Stark tech, Iron Man owns the sky with repulsors, missiles and the devastating Unibeam.',
    basic: { type: 'ranged', label: 'BLAST', dmg: 21, rate: 0.22, speed: 72, color: '#7cecff', fx: 'repulsor', size: 0.24 },
    abilities: [
      { name: 'Repulsor Barrage', short: 'BARRAGE', icon: 'blast', cd: 4, kind: 'barrage', fx: 'repulsor', count: 6, interval: 0.06, dmg: 15, speed: 64, radius: 0.65, size: 0.3, color: '#6fe9ff', desc: 'Rapid-fire volley of palm repulsor blasts.' },
      { name: 'Unibeam', short: 'UNIBEAM', icon: 'beam', cd: 7, kind: 'beam', fx: 'unibeam', dmg: 64, range: 38, width: 1.1, knock: 10, color: '#8ff5ff', desc: 'Chest-mounted particle beam that cuts through everything in its path.' },
      { name: 'Micro-Missiles', short: 'MISSILES', icon: 'rocket', cd: 9, kind: 'rain', fx: 'missile', count: 8, dmg: 25, radius: 3.1, range: 30, interval: 0.07, color: '#ffb347', desc: 'Homing micro-missile swarm that blankets nearby targets.' },
      { name: 'House Party Protocol', short: 'HOUSE PARTY', icon: 'rocket', cd: 0, ult: true, kind: 'ultimate', fx: 'houseparty', dmg: 135, radius: 18, heal: 30, color: '#ffcf5a', desc: 'Call in an Iron Legion missile strike from above. Devastating area bombardment.' },
    ],
  },

  cap: {
    id: 'cap', name: 'Captain America', alias: 'Steve Rogers', role: 'VANGUARD · GROUND', icon: 'cap',
    color: '#2456ba', color2: '#e2474b', ui: '#5a93ff', glow: '#ffd66b', flight: false,
    hp: 170, speed: 8.9, stats: { power: 8, speed: 7, mobility: 7 },
    desc: 'The world\'s first super-soldier and its greatest tactical mind. Armed with an indestructible vibranium shield, he leads from the front.',
    basic: { type: 'melee', label: 'STRIKE', dmg: 25, rate: 0.36, range: 4.0, color: '#ffd66b', fx: 'shieldbash' },
    abilities: [
      { name: 'Shield Throw', short: 'SHIELD', icon: 'shield', cd: 3.5, kind: 'bolt', fx: 'shield', count: 1, dmg: 31, speed: 50, radius: 0.8, pierce: 5, homing: 2.4, size: 0.75, color: '#ff5b4d', desc: 'Hurl the shield to ricochet between up to five enemies.' },
      { name: 'Shield Rush', short: 'RUSH', icon: 'dash', cd: 5, kind: 'dash', fx: 'shieldrush', distance: 13, dmg: 39, radius: 1.9, color: '#ffd66b', desc: 'Charge through enemies behind a raised vibranium shield.' },
      { name: 'Liberty Slam', short: 'SLAM', icon: 'slam', cd: 7, kind: 'leap', fx: 'star', distance: 9, up: 8.5, dmg: 47, radius: 5.3, color: '#ff5b4d', desc: 'Leap high and crash down with a star-spangled shockwave.' },
      { name: 'Avengers Assemble', short: 'ASSEMBLE', icon: 'star', cd: 0, ult: true, kind: 'ultimate', fx: 'assemble', dmg: 88, radius: 13, heal: 45, color: '#ffd66b', desc: 'A rallying war cry that staggers every foe and restores your health.' },
    ],
  },

  thor: {
    id: 'thor', name: 'Thor', alias: 'God of Thunder', role: 'ASGARDIAN · FLIGHT', icon: 'thor',
    color: '#2f5f9e', color2: '#9fd8ff', ui: '#7cc8ff', glow: '#8ee7ff', flight: true,
    hp: 180, speed: 8.6, stats: { power: 10, speed: 7, mobility: 9 },
    desc: 'King of Asgard and wielder of Mjolnir. The God of Thunder commands storms, lightning and the fury of the heavens themselves.',
    basic: { type: 'melee', label: 'STRIKE', dmg: 29, rate: 0.45, range: 4.2, color: '#8ee7ff', fx: 'hammer' },
    abilities: [
      { name: 'Lightning Bolt', short: 'BOLT', icon: 'bolt', cd: 3.2, kind: 'bolt', fx: 'lightningbolt', count: 1, dmg: 42, speed: 88, radius: 2.0, chain: 2, size: 0.7, color: '#8ee7ff', desc: 'Hurl a charged bolt of lightning that arcs to nearby foes.' },
      { name: 'Chain Lightning', short: 'CHAIN', icon: 'i-chain', cd: 6, kind: 'chain', fx: 'chain', count: 5, dmg: 32, range: 15, stun: 1.2, color: '#8ee7ff', desc: 'Arc lightning between up to five enemies, stunning them.' },
      { name: 'Thunder Slam', short: 'SLAM', icon: 'slam', cd: 7, kind: 'nova', fx: 'thunder', dmg: 53, radius: 8.2, stun: 1.8, knock: 12, color: '#8ee7ff', desc: 'Summon a thunderclap around you that stuns everything nearby.' },
      { name: 'God of Thunder', short: 'GODSTORM', icon: 'storm', cd: 0, ult: true, kind: 'strike', fx: 'storm', count: 9, dmg: 70, radius: 4.2, range: 40, stun: 2.4, interval: 0.09, color: '#c5f2ff', desc: 'The sky splits open. Nine bolts of divine lightning hammer the battlefield.' },
    ],
  },

  hulk: {
    id: 'hulk', name: 'Hulk', alias: 'Bruce Banner', role: 'BRUISER · GROUND', icon: 'hulk',
    color: '#3f8c33', color2: '#a5ff6b', ui: '#8ee867', glow: '#a5ff6b', flight: false, scale: 1.36,
    hp: 250, speed: 8.4, stats: { power: 10, speed: 5, mobility: 6 },
    desc: 'The strongest there is. When Bruce Banner loses control, the Jade Giant smashes through anything standing in his way.',
    basic: { type: 'melee', label: 'SMASH', dmg: 40, rate: 0.56, range: 4.8, color: '#a5ff6b', fx: 'hulksmash' },
    abilities: [
      { name: 'Thunder Clap', short: 'CLAP', icon: 'clap', cd: 4, kind: 'nova', fx: 'clap', dmg: 46, radius: 7.5, knock: 22, color: '#b6ff8a', desc: 'A concussive thunderclap that sends enemies flying.' },
      { name: 'Gamma Leap', short: 'LEAP', icon: 'leap', cd: 4.5, kind: 'leap', fx: 'hulksmash', distance: 19, up: 14.5, dmg: 52, radius: 6.2, color: '#9dff6b', desc: 'Soar across the city and smash down like a meteor.' },
      { name: 'Seismic Slam', short: 'SLAM', icon: 'slam', cd: 7, kind: 'nova', fx: 'seismic', dmg: 64, radius: 9.6, knock: 15, stun: 1.2, color: '#9dff6b', desc: 'Ground-shaking double-fist smash with massive reach.' },
      { name: 'Worldbreaker', short: 'WORLDBRK', icon: 'fist', cd: 0, ult: true, kind: 'ultimate', fx: 'worldbreaker', dmg: 138, radius: 14, heal: 55, color: '#9dff6b', desc: 'Unleash the Hulk\'s bottomless rage in a chain of earth-shattering blows.' },
    ],
  },

  widow: {
    id: 'widow', name: 'Black Widow', alias: 'Natasha Romanoff', role: 'SPY · GROUND', icon: 'widow',
    color: '#2a2c36', color2: '#e5314a', ui: '#ff5b6e', glow: '#ff4d6d', flight: false,
    hp: 130, speed: 10.4, stats: { power: 6, speed: 10, mobility: 8 },
    desc: 'Master spy, martial artist and assassin. Natasha turns every battlefield into her Red Room with acrobatics, gadgets and lethal precision.',
    basic: { type: 'ranged', label: 'STRIKE', dmg: 15, rate: 0.15, speed: 68, color: '#ff5b6e', fx: 'bite', size: 0.17 },
    abilities: [
      { name: "Widow's Bite", short: 'BITE', icon: 'zap', cd: 3, kind: 'barrage', fx: 'bite', count: 5, interval: 0.055, dmg: 20, speed: 78, radius: 0.6, size: 0.22, stun: 1.0, color: '#ff4d6d', desc: 'Rapid-fire electro-stun darts from her gauntlets.' },
      { name: 'Acrobatic Strike', short: 'STRIKE', icon: 'dash', cd: 4, kind: 'dash', fx: 'acrobat', distance: 12, dmg: 39, radius: 2.3, color: '#ff4d6d', desc: 'A flipping kick-flurry that tears through a line of foes.' },
      { name: 'Taser Grenade', short: 'TASER', icon: 'blast', cd: 7, kind: 'bolt', fx: 'grenade', count: 1, dmg: 45, speed: 38, radius: 4.2, stun: 2.2, size: 0.34, color: '#ff6b81', desc: 'Lob an electric grenade that shocks and stuns a crowd.' },
      { name: 'Red Room Onslaught', short: 'ONSLAUGHT', icon: 'spin', cd: 0, ult: true, kind: 'spin', duration: 1.8, interval: 0.15, radius: 5.2, tickDmg: 11, color: '#ff4d6d', fx: 'redroom', desc: 'A whirlwind of takedowns and widow bites against everything nearby.' },
    ],
  },

  hawkeye: {
    id: 'hawkeye', name: 'Hawkeye', alias: 'Clint Barton', role: 'MARKSMAN · GROUND', icon: 'hawkeye',
    color: '#5a2b9a', color2: '#b7ff5e', ui: '#b58cff', glow: '#c7ff5e', flight: false,
    hp: 135, speed: 9.0, stats: { power: 7, speed: 8, mobility: 7 },
    desc: 'The greatest marksman alive. Clint Barton never misses — and every arrow in his quiver is a different kind of trouble.',
    basic: { type: 'ranged', label: 'SHOOT', dmg: 26, rate: 0.31, speed: 92, color: '#c7ff5e', fx: 'arrow', size: 0.28 },
    abilities: [
      { name: 'Explosive Arrow', short: 'BOOM', icon: 'rocket', cd: 3.5, kind: 'bolt', fx: 'explosivearrow', count: 1, dmg: 46, speed: 74, radius: 4.3, size: 0.4, color: '#ff9f43', desc: 'A trick arrow tipped with a volatile warhead.' },
      { name: 'Trick Shot', short: 'TRICK', icon: 'arrows', cd: 5, kind: 'barrage', fx: 'arrow', count: 5, spread: 15, interval: 0.05, dmg: 21, speed: 86, size: 0.3, color: '#c7ff5e', desc: 'A fan of five precision arrows in a single breath.' },
      { name: 'Grapple Zip', short: 'ZIP', icon: 'grapple', cd: 4, kind: 'dash', fx: 'grapple', distance: 18, dmg: 31, radius: 2.0, color: '#c7ff5e', desc: 'Fire a grapple line and zip across the battlefield.' },
      { name: 'Rain of Arrows', short: 'ARROWRAIN', icon: 'rain', cd: 0, ult: true, kind: 'rain', fx: 'arrowrain', count: 14, dmg: 25, radius: 3.3, range: 30, interval: 0.055, color: '#e9ff9c', desc: 'Blot out the sky with fourteen explosive arrows.' },
    ],
  },

  witch: {
    id: 'witch', name: 'Scarlet Witch', alias: 'Wanda Maximoff', role: 'MYSTIC · FLIGHT', icon: 'witch',
    color: '#a8173b', color2: '#ff567c', ui: '#ff5c8a', glow: '#ff3c78', flight: true,
    hp: 130, speed: 8.8, stats: { power: 9, speed: 7, mobility: 9 },
    desc: 'Nexus being and wielder of chaos magic. Wanda twists probability, rewrites reality and turns the tide with a thought.',
    basic: { type: 'ranged', label: 'BLAST', dmg: 24, rate: 0.26, speed: 58, color: '#ff466e', fx: 'chaos', size: 0.28 },
    abilities: [
      { name: 'Hex Bolt', short: 'HEX BOLT', icon: 'hex', cd: 3.2, kind: 'bolt', fx: 'chaos', count: 3, spread: 11, dmg: 25, speed: 54, radius: 1.9, size: 0.34, color: '#ff466e', desc: 'A triplicate volley of reality-warping hex bolts.' },
      { name: 'Chaos Sphere', short: 'CHAOS', icon: 'orb', cd: 6.5, kind: 'bolt', fx: 'chaosorb', count: 1, dmg: 62, speed: 28, radius: 5.6, slow: 2.5, size: 0.7, color: '#ff3c78', desc: 'A slow-moving orb of chaos that erupts on impact.' },
      { name: 'Telekinesis', short: 'LIFT', icon: 'telekinesis', cd: 7, kind: 'nova', fx: 'telekinesis', dmg: 54, radius: 10, knock: 8, stun: 1.8, color: '#ff466e', desc: 'Lift nearby enemies into the air and crush them back down.' },
      { name: 'Reality Warp', short: 'WARP', icon: 'chaos', cd: 0, ult: true, kind: 'ultimate', fx: 'realitywarp', dmg: 142, radius: 20, heal: 40, color: '#ff3c78', desc: 'Rewrite reality in a crimson eruption that consumes all nearby foes.' },
    ],
  },

  strange: {
    id: 'strange', name: 'Doctor Strange', alias: 'Stephen Strange', role: 'SORCERER · FLIGHT', icon: 'strange',
    color: '#20489a', color2: '#ffb44a', ui: '#ffbd5c', glow: '#ffb44a', flight: true,
    hp: 135, speed: 8.9, stats: { power: 9, speed: 7, mobility: 9 },
    desc: 'Master of the Mystic Arts and former Sorcerer Supreme. Strange bends space and time with eldritch energy and forbidden spells.',
    basic: { type: 'ranged', label: 'CAST', dmg: 23, rate: 0.27, speed: 60, color: '#ffb44a', fx: 'mystic', size: 0.26 },
    abilities: [
      { name: 'Eldritch Bolts', short: 'BOLTS', icon: 'spark', cd: 3, kind: 'barrage', fx: 'mystic', count: 4, spread: 9, interval: 0.065, dmg: 23, speed: 66, radius: 0.7, size: 0.3, color: '#ffb44a', desc: 'A rapid volley of searing eldritch bolts.' },
      { name: 'Mirror Dimension', short: 'MIRROR', icon: 'portal', cd: 6, kind: 'nova', fx: 'mirror', dmg: 48, radius: 9.5, slow: 3.2, stun: 0.8, color: '#7fffd4', desc: 'Fold space around you, fracturing and slowing enemies.' },
      { name: 'Portal Blink', short: 'BLINK', icon: 'blink', cd: 5, kind: 'dash', teleport: true, fx: 'portal', distance: 17, dmg: 43, radius: 3.5, color: '#ffb44a', desc: 'Open a portal, step through and emerge in a mystic burst.' },
      { name: 'Time Loop', short: 'TIMELOOP', icon: 'eye', cd: 0, ult: true, kind: 'ultimate', fx: 'timeloop', dmg: 128, radius: 22, heal: 35, stun: 3.5, color: '#ffae42', desc: 'Freeze time in a crimson loop and shatter it with mystic force.' },
    ],
  },

  panther: {
    id: 'panther', name: 'Black Panther', alias: 'T\'Challa', role: 'KING · GROUND', icon: 'panther',
    color: '#3d2c78', color2: '#a56bff', ui: '#b27aff', glow: '#a56bff', flight: false,
    hp: 160, speed: 9.9, stats: { power: 8, speed: 9, mobility: 8 },
    desc: 'King of Wakanda, protected by a vibranium suit that absorbs energy and returns it with interest. Grace, ferocity and honor.',
    basic: { type: 'melee', label: 'SLASH', dmg: 31, rate: 0.32, range: 4.1, color: '#b168ff', fx: 'claw' },
    abilities: [
      { name: 'Vibranium Slash', short: 'CLAWS', icon: 'claw', cd: 3.5, kind: 'dash', fx: 'pantherslash', distance: 11, dmg: 45, radius: 2.1, color: '#b168ff', desc: 'Kinetic claw dash straight through your targets.' },
      { name: 'Kinetic Pulse', short: 'PULSE', icon: 'pulse', cd: 6, kind: 'nova', fx: 'kinetic', dmg: 55, radius: 8.2, knock: 13, color: '#b168ff', desc: 'Release stored kinetic energy in a purple shockwave.' },
      { name: 'Pounce', short: 'POUNCE', icon: 'leap', cd: 4.5, kind: 'leap', fx: 'pounce', distance: 15, up: 9.5, dmg: 43, radius: 4.7, color: '#c894ff', desc: 'Leap onto your prey with claws extended.' },
      { name: 'Ancestral Fury', short: 'FURY', icon: 'panther', cd: 0, ult: true, kind: 'spin', duration: 1.7, interval: 0.17, radius: 7.2, tickDmg: 19, heal: 35, color: '#b168ff', fx: 'ancestral', desc: 'Channel the power of the ancestors in a swirling vibranium storm.' },
    ],
  },

  spiderman: {
    id: 'spiderman', name: 'Spider-Man', alias: 'Peter Parker', role: 'ACROBAT · GROUND', icon: 'spidey',
    color: '#c62330', color2: '#3a78ff', ui: '#ff5a5a', glow: '#eaf2ff', flight: false,
    hp: 140, speed: 10.9, stats: { power: 7, speed: 10, mobility: 10 },
    desc: 'Your friendly neighborhood Spider-Man. Grapple across the city, snare enemies in webs and strike before they even know he\'s there.',
    basic: { type: 'ranged', label: 'WEB', dmg: 20, rate: 0.2, speed: 76, color: '#eaf2ff', fx: 'web', size: 0.22 },
    abilities: [
      { name: 'Web Strike', short: 'ZIP', icon: 'web', cd: 3, kind: 'webzip', fx: 'webstrike', dmg: 41, radius: 2.7, range: 20, color: '#eaf2ff', desc: 'Zip to the nearest enemy and slam into them.' },
      { name: 'Web Swing', short: 'SWING', icon: 'swing', cd: 4, kind: 'leap', fx: 'webswing', distance: 21, up: 10.5, dmg: 25, radius: 3.6, color: '#eaf2ff', desc: 'Swing high across the plaza and crash down on foes.' },
      { name: 'Web Bomb', short: 'WEB BOMB', icon: 'webbomb', cd: 6, kind: 'bolt', fx: 'webbomb', count: 1, dmg: 39, speed: 40, radius: 5.2, stun: 2.5, size: 0.45, color: '#dfeaff', desc: 'Burst of web fluid that traps enemies in place.' },
      { name: 'Spider-Sense Strike', short: 'SENSE', icon: 'spidey', cd: 0, ult: true, kind: 'ultimate', fx: 'spiderstrike', dmg: 132, radius: 18, heal: 25, color: '#ff5a5a', desc: 'Spider-sense flares — flash-strike every threat in range.' },
    ],
  },

  marvel: {
    id: 'marvel', name: 'Captain Marvel', alias: 'Carol Danvers', role: 'COSMIC · FLIGHT', icon: 'marvel',
    color: '#1f4fae', color2: '#ffd24a', ui: '#ffd45e', glow: '#ffd76a', flight: true,
    hp: 185, speed: 10.2, stats: { power: 10, speed: 8, mobility: 10 },
    desc: 'Cosmically empowered and utterly fearless. Carol Danvers hits like a meteor and can go binary to unleash a supernova.',
    basic: { type: 'ranged', label: 'BLAST', dmg: 27, rate: 0.24, speed: 80, color: '#ffd76a', fx: 'photon', size: 0.28 },
    abilities: [
      { name: 'Photon Punch', short: 'PUNCH', icon: 'punch', cd: 3.5, kind: 'dash', fx: 'photonpunch', distance: 14, dmg: 49, radius: 2.3, color: '#ffe17a', desc: 'Rocket forward with a glowing cosmic haymaker.' },
      { name: 'Stellar Burst', short: 'BURST', icon: 'star', cd: 6, kind: 'nova', fx: 'stellar', dmg: 57, radius: 8.6, knock: 12, color: '#ffd76a', desc: 'Detonate a burst of stellar energy around you.' },
      { name: 'Photon Beam', short: 'BEAM', icon: 'beam', cd: 7, kind: 'beam', fx: 'photonbeam', dmg: 67, range: 40, width: 1.4, knock: 8, color: '#ffe17a', desc: 'A searing beam of concentrated photon energy.' },
      { name: 'Binary Form', short: 'BINARY', icon: 'binary', cd: 0, ult: true, kind: 'ultimate', fx: 'binary', dmg: 152, radius: 24, heal: 60, color: '#ffe17a', desc: 'Go binary and unleash a supernova that lights up the sky.' },
    ],
  },

  vision: {
    id: 'vision', name: 'Vision', alias: 'Synthetic Avenger', role: 'SYNTHETIC · FLIGHT', icon: 'vision',
    color: '#2c7b52', color2: '#ffe066', ui: '#ffe169', glow: '#ffe066', flight: true,
    hp: 145, speed: 8.9, stats: { power: 9, speed: 7, mobility: 9 },
    desc: 'An android forged from vibranium and powered by the Mind Stone. Vision phases through matter and wields solar energy at will.',
    basic: { type: 'ranged', label: 'BLAST', dmg: 25, rate: 0.26, speed: 68, color: '#ffe066', fx: 'solar', size: 0.27 },
    abilities: [
      { name: 'Solar Beam', short: 'SOLAR', icon: 'beam', cd: 4, kind: 'beam', fx: 'solarbeam', dmg: 53, range: 34, width: 0.95, color: '#ffe066', desc: 'A focused beam fired from the Mind Stone.' },
      { name: 'Phase Dash', short: 'PHASE', icon: 'phase', cd: 4, kind: 'dash', teleport: true, fx: 'phase', distance: 15, dmg: 41, radius: 2.9, invuln: 0.7, color: '#ffe066', desc: 'Phase through danger and rematerialize with a solar pulse.' },
      { name: 'Density Slam', short: 'SLAM', icon: 'slam', cd: 6, kind: 'nova', fx: 'density', dmg: 51, radius: 8.2, knock: 16, color: '#ffe066', desc: 'Become super-dense and send enemies flying.' },
      { name: 'Mind Stone Overload', short: 'OVERLOAD', icon: 'gem', cd: 0, ult: true, kind: 'ultimate', fx: 'mindstone', dmg: 136, radius: 22, heal: 40, color: '#ffe066', desc: 'Overload the Mind Stone in a searing golden pulse.' },
    ],
  },
};

// ---------------------------------------------------------------------------
// Open-world incident rotation (coordinates in world metres)
// ---------------------------------------------------------------------------
export const INCIDENTS = [
  { title: 'ULTRON INCURSION', desc: 'Neutralize the Ultron squad', x: 0, z: 22, enemyCount: 6, kind: 'mixed' },
  { title: 'STARK EXPO BREAK-IN', desc: 'Drive HYDRA off the expo floor', x: 60, z: 60, enemyCount: 7, kind: 'mixed' },
  { title: 'HARBOR SIGNAL', desc: 'Destroy the rogue Ultron cell', x: 180, z: -180, enemyCount: 7, kind: 'mixed' },
  { title: 'MIDTOWN AMBUSH', desc: 'Stop the HYDRA weapons convoy', x: -60, z: -60, enemyCount: 8, kind: 'mixed' },
  { title: 'UPPER WEST SIEGE', desc: 'Break the Chitauri drone swarm', x: -180, z: -180, enemyCount: 8, kind: 'mixed' },
  { title: 'EAST RIVER RAID', desc: 'Repel the invasion vanguard', x: 180, z: 180, enemyCount: 9, kind: 'mixed' },
  { title: 'GREENWICH SORCERY', desc: 'Seal the dimensional breach', x: -180, z: 180, enemyCount: 9, kind: 'mixed' },
  { title: 'WAKANDA DAY', desc: 'Defend the embassy from mercenaries', x: 60, z: -60, enemyCount: 10, kind: 'mixed' },
];

// Cache spots: central plaza + streets across the city (all on walkable ground)
export const CACHE_SPOTS = [
  [-14, 38], [16, 36], [-34, 20], [34, 18], [-41, -8], [41, -10], [-38, -34], [40, -37],
  [-14, -22], [16, -22], [-49, 44], [49, 44], [-24, 4], [24, 2],
  [60, 40], [60, -40], [-60, 42], [-60, -42], [0, 60], [0, -60],
  [120, 0], [-120, 0], [0, 120], [0, -120], [120, 60], [-120, 60], [120, -60], [-120, -60],
  [180, 0], [0, 180], [-180, 0], [0, -180],
];

export const ZONES = [
  { name: 'Avengers Plaza', x: 0, z: 0, r: 92 },
  { name: 'Stark District', x: 120, z: 30, r: 62 },
  { name: 'Hell\'s Kitchen', x: -120, z: 30, r: 62 },
  { name: 'Oscorp Heights', x: 120, z: -120, r: 62 },
  { name: 'Avengers Tower', x: -90, z: -120, r: 62 },
  { name: 'Greenwich Village', x: -120, z: 120, r: 62 },
  { name: 'Wakandan Quarter', x: 120, z: 120, r: 62 },
  { name: 'Upper Bay', x: 150, z: -210, r: 62 },
  { name: 'Harbor District', x: -150, z: 210, r: 62 },
];

export function zoneAt(x, z) {
  let best = 'New York City';
  let bestD = 1e9;
  for (const zone of ZONES) {
    const d = Math.hypot(x - zone.x, z - zone.z);
    if (d < zone.r && d < bestD) { best = zone.name; bestD = d; }
  }
  return best;
}

export function xpForLevel(level) {
  return 160 + (level - 1) * 130;
}
