/* ==========================================================================
   MODULE 1: GLOBAL CONSTANTS & CONFIGURATION
   ========================================================================== */
const CANVAS_W = 1280;
const CANVAS_H = 720;

const ELEMENTS = {
  terra: {
    id: 'terra',
    name: 'TERRA',
    color: '#38d996',
    glow: 'rgba(56, 217, 150, 0.55)',
    dark: '#166b47',
    speed: 740,
    cost: 16
  },
  aether: {
    id: 'aether',
    name: 'AETHER',
    color: '#4cc9f0',
    glow: 'rgba(76, 201, 240, 0.55)',
    dark: '#185c75',
    speed: 860,
    cost: 16
  },
  flux: {
    id: 'flux',
    name: 'FLUX',
    color: '#ffb703',
    glow: 'rgba(255, 183, 3, 0.55)',
    dark: '#7a5200',
    speed: 920,
    cost: 18
  }
};

const ELEMENT_ORDER = ['terra', 'aether', 'flux'];

const ACHIEVEMENT_DEFS = [
  { id: 'first_transmute', icon: '🪄', title: 'Arcane Apprentice', desc: 'Cast your first terrain-altering spell.' },
  { id: 'level1_clear', icon: '🏛️', title: 'Sanctum Awakened', desc: 'Complete Level 1: The Astral Sanctum.' },
  { id: 'dual_sync', icon: '⚡', title: 'Chrono-Linker', desc: 'Synchronize dual simultaneous conduits in Level 2.' },
  { id: 'shard_hunter', icon: '💎', title: 'Astral Collector', desc: 'Collect all 3 Astral Shards in any level.' },
  { id: 'golem_breaker', icon: '🗿', title: 'Runic Tactician', desc: 'Defeat an Arcane Sentinel using spell projectiles.' },
  { id: 'boss_slayer', icon: '👑', title: 'Archmage of the Switch', desc: 'Defeat Malakor’s Construct in Level 4.' }
];

/* ==========================================================================
   MODULE 2: PROCEDURAL WEB AUDIO SYNTHESIZER (MUSIC + SFX)
   ========================================================================== */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.musicVol = 0.55;
    this.sfxVol = 0.75;
    this.musicTimer = null;
    this.step = 0;
    this.isPlayingMusic = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setVolumes(music, sfx) {
    this.musicVol = music / 100;
    this.sfxVol = sfx / 100;
  }

  playTone(freq, type, duration, vol = 0.25, slideTo = null) {
    if (!this.ctx || this.sfxVol <= 0.01) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(vol * this.sfxVol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  sfxJump() {
    this.playTone(220, 'triangle', 0.18, 0.22, 480);
  }

  sfxSwitch(elem) {
    const map = { terra: 330, aether: 440, flux: 554 };
    this.playTone(map[elem] || 400, 'sine', 0.14, 0.2, (map[elem] || 400) * 1.25);
  }

  sfxCast(elem) {
    if (elem === 'terra') this.playTone(180, 'sawtooth', 0.22, 0.22, 95);
    else if (elem === 'aether') this.playTone(520, 'sine', 0.24, 0.22, 880);
    else this.playTone(680, 'square', 0.18, 0.16, 320);
  }

  sfxTransmute() {
    this.playTone(392, 'triangle', 0.12, 0.25);
    setTimeout(() => this.playTone(587.33, 'sine', 0.25, 0.25), 70);
  }

  sfxSyncTick() {
    this.playTone(880, 'sine', 0.07, 0.14);
  }

  sfxShard() {
    this.playTone(659.25, 'sine', 0.12, 0.25);
    setTimeout(() => this.playTone(987.77, 'sine', 0.24, 0.25), 80);
  }

  sfxHit() {
    this.playTone(140, 'sawtooth', 0.28, 0.32, 55);
  }

  sfxVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 'triangle', 0.35, 0.26), i * 110);
    });
  }

  sfxGameOver() {
    const notes = [329.63, 293.66, 246.94, 196.0];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 'sawtooth', 0.35, 0.22), i * 140);
    });
  }

  startMusic() {
    if (this.isPlayingMusic) return;
    this.isPlayingMusic = true;
    const scale = [220, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];
    const pattern = [0, 2, 4, 5, 4, 2, 3, 1, 0, 4, 7, 5, 4, 3, 2, 1];
    this.musicTimer = setInterval(() => {
      if (!this.ctx || this.musicVol <= 0.01) return;
      const now = this.ctx.currentTime;
      const note = scale[pattern[this.step % pattern.length]];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = this.step % 4 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(note * (this.step % 8 === 0 ? 0.5 : 1), now);
      gain.gain.setValueAtTime(0.065 * this.musicVol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
      this.step++;
    }, 340);
  }
}

const audio = new SoundEngine();

/* ==========================================================================
   MODULE 3: PERSISTENT SAVE & PROGRESSION MANAGER
   ========================================================================== */
const SAVE_KEY = 'g0428_wizard_switch_save_v1';

const defaultSave = {
  unlockedLevel: 1,
  bestScores: {},
  bestStars: {},
  achievements: {},
  settings: {
    music: 55,
    sfx: 75,
    difficulty: 'archmage',
    shake: true
  }
};

let saveData = loadSave();

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(defaultSave));
    const parsed = JSON.parse(raw);
    return {
      ...JSON.parse(JSON.stringify(defaultSave)),
      ...parsed,
      settings: { ...defaultSave.settings, ...(parsed.settings || {}) }
    };
  } catch (e) {
    return JSON.parse(JSON.stringify(defaultSave));
  }
}

function persistSave() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
  } catch (e) {}
}

function unlockAchievement(id) {
  if (saveData.achievements[id]) return;
  saveData.achievements[id] = true;
  persistSave();
  const def = ACHIEVEMENT_DEFS.find(a => a.id === id);
  if (def) {
    showToast(`${def.icon} Achievement Unlocked: ${def.title}`);
  }
}

/* ==========================================================================
   MODULE 4: LEVEL DEFINITIONS (4 COMPLETE LEVELS)
   ========================================================================== */
const LEVELS = [
  {
    id: 1,
    code: 'SECTOR I',
    name: 'THE ASTRAL SANCTUM',
    subtitle: 'Level 1 Focus: Two-step terrain transmutation across static obstacles.',
    timeLimit: 180,
    theme: { skyTop: '#0b1026', skyBot: '#1b284f', accent: '#38d996', ruin: '#28345c' },
    spawn: { x: 90, y: 520 },
    portal: { x: 1150, y: 210, w: 54, h: 84 },
    hint: 'STEP 1: Press [1] TERRA & shoot the dashed green bridge. STEP 2: Press [2] AETHER & dispel the blue barrier!',
    platforms: [
      { x: 0, y: 600, w: 360, h: 120, kind: 'stone' },
      { x: 560, y: 600, w: 280, h: 120, kind: 'stone' },
      { x: 840, y: 450, w: 210, h: 270, kind: 'stone' },
      { x: 1050, y: 300, w: 230, h: 420, kind: 'stone' },
      { x: 380, y: 480, w: 120, h: 22, kind: 'stone' }
    ],
    // Terrain-altering wizard switch targets
    alterables: [
      // Step 1: Ethereal Bridge -> Solidified by TERRA
      {
        id: 'l1_bridge',
        type: 'ghost_bridge',
        reqElem: 'terra',
        x: 360, y: 600, w: 200, h: 28,
        active: false,
        label: 'TERRA BRIDGE [1]'
      },
      // Step 2: Cursed Barrier -> Phased away by AETHER
      {
        id: 'l1_wall',
        type: 'phase_wall',
        reqElem: 'aether',
        x: 845, y: 290, w: 30, h: 160,
        active: true, // true = blocking, spell turns it false
        label: 'AETHER WALL [2]'
      },
      // Step 3: Rising Stone Pillar -> Elevated by TERRA
      {
        id: 'l1_pillar',
        type: 'raise_pillar',
        reqElem: 'terra',
        x: 960, y: 375, w: 75, h: 75,
        active: false,
        label: 'TERRA LIFT [1]'
      }
    ],
    hazards: [
      { x: 360, y: 695, w: 200, h: 25, kind: 'void_spikes' }
    ],
    shards: [
      { x: 435, y: 430, collected: false },
      { x: 700, y: 545, collected: false },
      { x: 995, y: 260, collected: false }
    ],
    enemies: [],
    boss: null
  },
  {
    id: 2,
    code: 'SECTOR II',
    name: 'TWIN PENDULUM SPIRE',
    subtitle: 'Level 2 Focus: Dual simultaneous targets & dynamic hazards with precision casting.',
    timeLimit: 210,
    theme: { skyTop: '#140e29', skyBot: '#2d1b4e', accent: '#ffb703', ruin: '#3b2663' },
    spawn: { x: 70, y: 540 },
    portal: { x: 1165, y: 150, w: 54, h: 84 },
    hint: 'DUAL TARGETS: Hit BOTH Flux Conduits [3] within 4.5s to unlock the Sky Bridge while dodging dynamic hazards!',
    platforms: [
      { x: 0, y: 620, w: 310, h: 100, kind: 'stone' },
      { x: 490, y: 620, w: 310, h: 100, kind: 'stone' },
      { x: 140, y: 440, w: 180, h: 24, kind: 'stone' },
      { x: 640, y: 440, w: 190, h: 24, kind: 'stone' },
      { x: 1070, y: 240, w: 210, h: 480, kind: 'stone' }
    ],
    alterables: [
      // Lower Terra bridge
      {
        id: 'l2_bridge1',
        type: 'ghost_bridge',
        reqElem: 'terra',
        x: 310, y: 620, w: 180, h: 26,
        active: false,
        label: 'TERRA [1]'
      },
      // Dual Simultaneous Target A (Left)
      {
        id: 'l2_sync_a',
        type: 'sync_crystal',
        syncGroup: 'spire_gate',
        syncDuration: 4.5,
        reqElem: 'flux',
        x: 195, y: 365, w: 38, h: 38,
        active: false,
        timer: 0,
        label: 'SYNC A [3]'
      },
      // Dual Simultaneous Target B (Right)
      {
        id: 'l2_sync_b',
        type: 'sync_crystal',
        syncGroup: 'spire_gate',
        syncDuration: 4.5,
        reqElem: 'flux',
        x: 725, y: 365, w: 38, h: 38,
        active: false,
        timer: 0,
        label: 'SYNC B [3]'
      },
      // Linked Bridge unlocked only when BOTH sync_a & sync_b are active simultaneously
      {
        id: 'l2_linked_bridge',
        type: 'linked_bridge',
        syncGroup: 'spire_gate',
        x: 830, y: 320, w: 240, h: 26,
        active: false,
        label: 'DUAL-LINK BRIDGE'
      }
    ],
    hazards: [
      // Dynamic Sweeping Arcane Laser
      {
        x: 540, y: 470, w: 16, h: 150,
        kind: 'laser_sweep',
        baseX: 540, range: 110, speed: 2.3, phase: 0
      },
      // Dynamic Oscillating Void Orb
      {
        x: 390, y: 480, w: 34, h: 34,
        kind: 'moving_orb',
        baseX: 390, baseY: 480, rangeX: 0, rangeY: 110, speed: 3.1, phase: 1.2
      },
      // Upper Pendulum Orb guarding the Sync Bridge
      {
        x: 930, y: 230, w: 34, h: 34,
        kind: 'moving_orb',
        baseX: 930, baseY: 230, rangeX: 75, rangeY: 0, speed: 3.6, phase: 0.4
      }
    ],
    shards: [
      { x: 165, y: 390, collected: false },
      { x: 645, y: 565, collected: false },
      { x: 945, y: 265, collected: false }
    ],
    enemies: [
      { x: 560, y: 568, w: 40, h: 52, minX: 505, maxX: 750, vx: 95, hp: 2, maxHp: 2, type: 'golem' }
    ],
    boss: null
  },
  {
    id: 3,
    code: 'SECTOR III',
    name: 'SUNKEN CLOCKWORK VAULT',
    subtitle: 'Combine Magma Solidification, Aether Wind Currents, and Dual Conduits.',
    timeLimit: 240,
    theme: { skyTop: '#1c0f13', skyBot: '#3b1822', accent: '#4cc9f0', ruin: '#4a202c' },
    spawn: { x: 65, y: 530 },
    portal: { x: 1175, y: 145, w: 54, h: 84 },
    hint: 'Freeze Magma with TERRA [1], ride AETHER [2] wind geysers, and synchronize the Twin Flux [3] Relays!',
    platforms: [
      { x: 0, y: 615, w: 260, h: 105, kind: 'stone' },
      { x: 520, y: 615, w: 260, h: 105, kind: 'stone' },
      { x: 1030, y: 615, w: 250, h: 105, kind: 'stone' },
      { x: 1060, y: 235, w: 220, h: 35, kind: 'stone' },
      { x: 640, y: 330, w: 210, h: 24, kind: 'stone' }
    ],
    alterables: [
      // Magma Pit -> Solidifies into Obsidian Crust with TERRA
      {
        id: 'l3_magma1',
        type: 'magma_crust',
        reqElem: 'terra',
        x: 260, y: 625, w: 260, h: 95,
        active: false, // false = lethal magma, true = safe stone crust
        label: 'SOLIDIFY MAGMA [1]'
      },
      // Aether Wind Geyser -> Lifts wizard up to upper gallery
      {
        id: 'l3_geyser',
        type: 'wind_geyser',
        reqElem: 'aether',
        x: 1120, y: 270, w: 90, h: 345,
        active: false,
        label: 'AETHER UPDRAFT [2]'
      },
      // Twin Sync Targets
      {
        id: 'l3_sync1',
        type: 'sync_crystal',
        syncGroup: 'vault_door',
        syncDuration: 5.0,
        reqElem: 'flux',
        x: 590, y: 540, w: 38, h: 38,
        active: false,
        timer: 0,
        label: 'RELAY 1 [3]'
      },
      {
        id: 'l3_sync2',
        type: 'sync_crystal',
        syncGroup: 'vault_door',
        syncDuration: 5.0,
        reqElem: 'flux',
        x: 730, y: 255, w: 38, h: 38,
        active: false,
        timer: 0,
        label: 'RELAY 2 [3]'
      },
      // Linked Aether Gate blocking the portal
      {
        id: 'l3_gate',
        type: 'linked_wall',
        syncGroup: 'vault_door',
        x: 1135, y: 110, w: 26, h: 125,
        active: true,
        label: 'SEALED GATE'
      }
    ],
    hazards: [
      {
        x: 880, y: 470, w: 34, h: 34,
        kind: 'moving_orb',
        baseX: 880, baseY: 470, rangeX: 90, rangeY: 90, speed: 2.8, phase: 0
      }
    ],
    shards: [
      { x: 385, y: 560, collected: false },
      { x: 665, y: 275, collected: false },
      { x: 1065, y: 560, collected: false }
    ],
    enemies: [
      { x: 560, y: 563, w: 40, h: 52, minX: 535, maxX: 740, vx: 115, hp: 2, maxHp: 2, type: 'golem' },
      { x: 680, y: 278, w: 38, h: 48, minX: 650, maxX: 810, vx: -105, hp: 2, maxHp: 2, type: 'wraith' }
    ],
    boss: null
  },
  {
    id: 4,
    code: 'FINAL NEXUS',
    name: 'THE OBSIDIAN NEXUS',
    subtitle: 'Boss Encounter: Shatter Malakor’s Elemental Shields using matching Wizard Switches!',
    timeLimit: 300,
    theme: { skyTop: '#0d071a', skyBot: '#24113d', accent: '#ff4d6d', ruin: '#2f194d' },
    spawn: { x: 90, y: 530 },
    portal: { x: 1170, y: 530, w: 54, h: 84 }, // Appears after Boss is defeated
    hint: 'BOSS TACTIC: Match Malakor’s Shield Color ([1] Terra, [2] Aether, [3] Flux) to stun him, then strike!',
    platforms: [
      { x: 0, y: 615, w: 1280, h: 105, kind: 'stone' },
      { x: 140, y: 455, w: 210, h: 22, kind: 'stone' },
      { x: 930, y: 455, w: 210, h: 22, kind: 'stone' },
      { x: 500, y: 350, w: 280, h: 22, kind: 'stone' }
    ],
    alterables: [
      {
        id: 'l4_left_pillar',
        type: 'ghost_bridge',
        reqElem: 'terra',
        x: 350, y: 455, w: 150, h: 22,
        active: false,
        label: 'TERRA SPAN [1]'
      },
      {
        id: 'l4_right_pillar',
        type: 'ghost_bridge',
        reqElem: 'aether',
        x: 780, y: 455, w: 150, h: 22,
        active: false,
        label: 'AETHER SPAN [2]'
      }
    ],
    hazards: [],
    shards: [
      { x: 220, y: 405, collected: false },
      { x: 640, y: 295, collected: false },
      { x: 1040, y: 405, collected: false }
    ],
    enemies: [],
    boss: {
      name: "MALAKOR'S CONSTRUCT",
      x: 640, y: 210,
      w: 96, h: 96,
      hp: 9, maxHp: 9,
      shieldElem: 'terra',
      stunTimer: 0,
      attackTimer: 2.2,
      phaseAngle: 0,
      defeated: false
    }
  }
];

/* ==========================================================================
   MODULE 5: PARTICLE & FLOATING TEXT SYSTEM
   ========================================================================== */
function spawnParticles(x, y, color, count = 14, speed = 220) {
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = (0.3 + Math.random() * 0.7) * speed;
    game.particles.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      life: 0.35 + Math.random() * 0.35,
      maxLife: 0.7,
      size: 2.5 + Math.random() * 4,
      color
    });
  }
}

function spawnFloatingText(x, y, text, color = '#fff') {
  game.floatingTexts.push({ x, y, text, color, life: 1.05 });
}

function updateParticlesAndTexts(dt) {
  for (let i = game.particles.length - 1; i >= 0; i--) {
    const p = game.particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.94;
    p.vy *= 0.94;
    p.life -= dt;
    if (p.life <= 0) game.particles.splice(i, 1);
  }

  for (let i = game.floatingTexts.length - 1; i >= 0; i--) {
    const ft = game.floatingTexts[i];
    ft.y -= 36 * dt;
    ft.life -= dt;
    if (ft.life <= 0) game.floatingTexts.splice(i, 1);
  }
}