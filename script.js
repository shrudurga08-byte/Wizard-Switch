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