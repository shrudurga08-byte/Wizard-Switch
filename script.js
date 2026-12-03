/**
 * ============================================================================
 * G0428: WIZARD SWITCH — PRODUCTION 2D FANTASY PUZZLE-PLATFORMER ENGINE
 * ============================================================================
 */

(function() {
  'use strict';

  /* ==========================================================================
   * 1. STORAGE & WIZARD SWITCH CREST DEFINITIONS
   * ========================================================================== */
  const STORAGE_KEY = 'g0428_wizard_switch_save_v3';

  const CREST_CONFIG = {
    phase: {
      symbol: '◈',
      tag: 'AETHER PHASE SPECIALIST',
      perk: 'Shifts solid stone and ethereal bridges across dimensional planes.',
      defaultTitle: 'Phase Walker',
      borderClass: 'border-cyan-400/60',
      bgClass: 'from-cyan-950/60 via-slate-900/90 to-indigo-950/60',
      orbClass: 'border-cyan-400 bg-cyan-500/20 text-cyan-200 shadow-[0_0_22px_rgba(34,211,238,0.5)]',
      tagClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30'
    },
    transmute: {
      symbol: '❖',
      tag: 'MAGMA & FROST ALCHEMIST',
      perk: 'Freezes scorching magma pits into glacial ice bridges in a single cast.',
      defaultTitle: 'Frostfire Alchemist',
      borderClass: 'border-orange-400/60',
      bgClass: 'from-orange-950/60 via-slate-900/90 to-red-950/60',
      orbClass: 'border-orange-400 bg-orange-500/20 text-orange-200 shadow-[0_0_22px_rgba(251,146,60,0.5)]',
      tagClass: 'bg-orange-500/20 text-orange-300 border-orange-400/30'
    },
    levitate: {
      symbol: '▲',
      tag: 'GRAVITY MONOLITH WEAVER',
      perk: 'Reverses gravity on heavy runic blocks to ascend towers or crush foes.',
      defaultTitle: 'Gravity Architect',
      borderClass: 'border-fuchsia-400/60',
      bgClass: 'from-fuchsia-950/60 via-slate-900/90 to-purple-950/60',
      orbClass: 'border-fuchsia-400 bg-fuchsia-500/20 text-fuchsia-200 shadow-[0_0_22px_rgba(232,121,249,0.5)]',
      tagClass: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-400/30'
    },
    sovereign: {
      symbol: '✦',
      tag: 'TRI-SPELL GRAND SOVEREIGN',
      perk: 'Commands Phase, Transmute, and Levitate in seamless arcane harmony.',
      defaultTitle: 'Rift Sovereign',
      borderClass: 'border-amber-400/60',
      bgClass: 'from-amber-950/60 via-slate-900/90 to-purple-950/60',
      orbClass: 'border-amber-400 bg-amber-500/20 text-amber-200 shadow-[0_0_22px_rgba(251,191,36,0.5)]',
      tagClass: 'bg-amber-500/20 text-amber-300 border-amber-400/30'
    }
  };

  const PROPHECIES = [
    '"The leylines hum with anticipation. Step onto the threshold to bend reality."',
    '"Phase the unseen, freeze the molten, and command gravity itself."',
    '"Twin conduits await a steady hand inside the Astral Sanctum."',
    '"Malakor\'s Aegis fears not raw magic—only the shifting earth beneath him."'
  ];

  const ACHIEVEMENTS_DEF = [
    { id: 'first_switch', title: 'Reality Weaver', desc: 'Cast your first Wizard Switch transmutation spell.' },
    { id: 'novice_clear', title: 'Threshold Crossed', desc: 'Complete Chapter I: The Novice\'s Threshold.' },
    { id: 'twin_master', title: 'Harmonic Conduit', desc: 'Complete Chapter II: Twin Conduits.' },
    { id: 'clockwork_clear', title: 'Chronomancer\'s Step', desc: 'Complete Chapter III: The Clockwork Observatory.' },
    { id: 'boss_slayer', title: 'Rift Warden Vanquished', desc: 'Defeat Malakor in Chapter IV using terrain transmutation.' },
    { id: 'shard_hunter', title: 'Astral Collector', desc: 'Collect all 3 Arcane Shards in any chapter.' },
    { id: 'pacifist_puzzle', title: 'Pure Transmuter', desc: 'Clear a chapter with S-Rank mastery.' },
    { id: 'speed_caster', title: 'Swift Arcanist', desc: 'Complete any chapter in under 45 seconds.' }
  ];

  class StorageManager {
    constructor() {
      this.data = this.load();
    }

    getDefaultData() {
      return {
        profile: {
          loggedIn: false,
          name: '',
          title: 'Phase Walker',
          crest: 'phase'
        },
        unlockedLevel: 1,
        levels: {
          1: { completed: false, bestScore: 0, bestTime: null, shards: 0, rank: '-' },
          2: { completed: false, bestScore: 0, bestTime: null, shards: 0, rank: '-' },
          3: { completed: false, bestScore: 0, bestTime: null, shards: 0, rank: '-' },
          4: { completed: false, bestScore: 0, bestTime: null, shards: 0, rank: '-' }
        },
        achievements: {},
        settings: {
          musicVolume: 0.6,
          sfxVolume: 0.8,
          screenShake: true
        }
      };
    }

    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return this.getDefaultData();
        const parsed = JSON.parse(raw);
        return {
          ...this.getDefaultData(),
          ...parsed,
          profile: { ...this.getDefaultData().profile, ...(parsed.profile || {}) },
          levels: { ...this.getDefaultData().levels, ...(parsed.levels || {}) },
          settings: { ...this.getDefaultData().settings, ...(parsed.settings || {}) }
        };
      } catch (e) {
        return this.getDefaultData();
      }
    }

    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch (e) {
        // Ignore storage errors
      }
    }

    reset() {
      this.data = this.getDefaultData();
      this.save();
    }
  }

  /* ==========================================================================
   * 2. PROCEDURAL WEB AUDIO ENGINE
   * ========================================================================== */
  class AudioEngine {
    constructor(settings) {
      this.settings = settings;
      this.ctx = null;
      this.musicGain = null;
      this.sfxGain = null;
      this.musicTimer = null;
      this.stepIndex = 0;
      this.isPlayingMusic = false;
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain.connect(this.ctx.destination);
      this.sfxGain.connect(this.ctx.destination);
      this.updateVolumes();
    }

    updateVolumes() {
      if (!this.ctx) return;
      this.musicGain.gain.setTargetAtTime(this.settings.musicVolume * 0.22, this.ctx.currentTime, 0.05);
      this.sfxGain.gain.setTargetAtTime(this.settings.sfxVolume * 0.45, this.ctx.currentTime, 0.05);
    }

    startMusic() {
      this.init();
      if (!this.ctx || this.isPlayingMusic) return;
      this.isPlayingMusic = true;
      const scale = [146.83, 174.61, 220.00, 261.63, 293.66, 329.63, 349.23, 440.00];
      const pattern = [0, 2, 4, 7, 4, 2, 1, 3, 5, 7, 5, 3, 0, 2, 5, 6];

      const playNote = () => {
        if (!this.isPlayingMusic || !this.ctx) return;
        if (this.settings.musicVolume > 0.01 && this.ctx.state === 'running') {
          const now = this.ctx.currentTime;
          const freq = scale[pattern[this.stepIndex % pattern.length]];
          const osc = this.ctx.createOscillator();
          const noteGain = this.ctx.createGain();
          osc.type = this.stepIndex % 4 === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(freq, now);

          noteGain.gain.setValueAtTime(0.001, now);
          noteGain.gain.exponentialRampToValueAtTime(0.28, now + 0.08);
          noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.68);

          osc.connect(noteGain);
          noteGain.connect(this.musicGain);
          osc.start(now);
          osc.stop(now + 0.72);

          if (this.stepIndex % 8 === 0) {
            const bass = this.ctx.createOscillator();
            const bassGain = this.ctx.createGain();
            bass.type = 'sine';
            bass.frequency.setValueAtTime(freq * 0.5, now);
            bassGain.gain.setValueAtTime(0.001, now);
            bassGain.gain.exponentialRampToValueAtTime(0.35, now + 0.3);
            bassGain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);
            bass.connect(bassGain);
            bassGain.connect(this.musicGain);
            bass.start(now);
            bass.stop(now + 2.5);
          }
        }
        this.stepIndex++;
        this.musicTimer = setTimeout(playNote, 360);
      };
      playNote();
    }

    playTone(freqStart, freqEnd, duration, type = 'sine', vol = 0.4, delay = 0) {
      this.init();
      if (!this.ctx || this.settings.sfxVolume <= 0.01) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
      }
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playJump() {
      this.playTone(210, 480, 0.18, 'triangle', 0.35);
    }

    playLand() {
      this.playTone(130, 55, 0.1, 'sine', 0.25);
    }

    playSpell(spellType) {
      if (spellType === 'phase') {
        this.playTone(520, 980, 0.24, 'sine', 0.45);
        this.playTone(780, 1240, 0.22, 'triangle', 0.25, 0.04);
      } else if (spellType === 'element') {
        this.playTone(300, 140, 0.28, 'sawtooth', 0.3);
        this.playTone(600, 900, 0.2, 'sine', 0.3, 0.05);
      } else {
        this.playTone(180, 640, 0.32, 'triangle', 0.45);
        this.playTone(360, 820, 0.28, 'sine', 0.25, 0.05);
      }
    }

    playSwitchTrigger() {
      this.playTone(440, 660, 0.12, 'triangle', 0.3);
    }

    playShard() {
      this.playTone(587.33, 587.33, 0.12, 'sine', 0.4, 0);
      this.playTone(783.99, 783.99, 0.12, 'sine', 0.4, 0.07);
      this.playTone(1046.50, 1318.5, 0.28, 'triangle', 0.45, 0.14);
    }

    playHurt() {
      this.playTone(190, 65, 0.32, 'sawtooth', 0.5);
    }

    playBossHit() {
      this.playTone(140, 42, 0.48, 'sawtooth', 0.6);
      this.playTone(320, 110, 0.35, 'square', 0.35, 0.05);
    }

    playVictory() {
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((n, i) => this.playTone(n, n * 1.02, 0.35, 'triangle', 0.45, i * 0.11));
    }

    playUiClick() {
      this.playTone(620, 840, 0.07, 'sine', 0.22);
    }
  }

  /* ==========================================================================
   * 3. PARTICLE & SHOCKWAVE SYSTEM
   * ========================================================================== */
  class ParticleSystem {
    constructor() {
      this.particles = [];
      this.rings = [];
    }

    emit(x, y, count, options = {}) {
      const {
        color = '#38bdf8',
        speedMin = 30,
        speedMax = 160,
        sizeMin = 2,
        sizeMax = 5,
        lifeMin = 0.25,
        lifeMax = 0.65,
        gravity = 120,
        glow = true
      } = options;

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: sizeMin + Math.random() * (sizeMax - sizeMin),
          life: 0,
          maxLife: lifeMin + Math.random() * (lifeMax - lifeMin),
          color,
          gravity,
          glow
        });
      }
    }

    emitRing(x, y, maxRadius, color = '#38bdf8', lineWidth = 4) {
      this.rings.push({
        x,
        y,
        radius: 8,
        maxRadius,
        color,
        lineWidth,
        life: 0,
        maxLife: 0.38
      });
    }

    update(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          this.particles.splice(i, 1);
          continue;
        }
        p.vy += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }

      for (let i = this.rings.length - 1; i >= 0; i--) {
        const r = this.rings[i];
        r.life += dt;
        if (r.life >= r.maxLife) {
          this.rings.splice(i, 1);
          continue;
        }
        const t = r.life / r.maxLife;
        r.radius = 8 + (r.maxRadius - 8) * (1 - Math.pow(1 - t, 3));
      }
    }

    render(ctx) {
      ctx.save();
      for (const r of this.rings) {
        const alpha = 1 - r.life / r.maxLife;
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = Math.max(0, alpha * 0.85);
        ctx.lineWidth = r.lineWidth * alpha;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (const p of this.particles) {
        const alpha = 1 - p.life / p.maxLife;
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = p.color;
        if (p.glow) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.4 + 0.6 * alpha), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  /* ==========================================================================
   * 4. CAMPAIGN LEVEL DEFINITIONS (4 HANDCRAFTED CHAPTERS)
   * ========================================================================== */
  const LEVELS = [
    {
      id: 1,
      chapter: 'CHAPTER I',
      title: "The Novice's Threshold",
      subtitle: 'Step 1: Phase Reality • Step 2: Transmute Fire',
      parTime: 40,
      theme: 'sanctum',
      width: 1750,
      height: 760,
      spawn: { x: 110, y: 520 },
      portal: { x: 1610, y: 310 },
      tutorials: [
        { x: 260, y: 450, title: 'STEP I: AETHER PHASE', text: 'Press [1] & Click to solidify the Phantom Bridge, then phase out the Rune Gate!' },
        { x: 960, y: 430, title: 'STEP II: TRANSMUTE', text: 'Select [2] Transmute & Click the Magma Pit to freeze it into walkable Glacial Ice!' }
      ],
      platforms: [
        { x: 0, y: 600, w: 360, h: 160, type: 'stone' },
        { x: 0, y: 0, w: 40, h: 760, type: 'stone' },
        { x: 380, y: 600, w: 220, h: 32, type: 'phase', solid: false, channel: 1 },
        { x: 620, y: 600, w: 320, h: 160, type: 'stone' },
        { x: 740, y: 420, w: 36, h: 180, type: 'phase', solid: true, channel: 1 },
        { x: 940, y: 600, w: 260, h: 48, type: 'element', state: 'magma', channel: 2 },
        { x: 940, y: 648, w: 260, h: 112, type: 'stone' },
        { x: 1200, y: 540, w: 160, h: 220, type: 'stone' },
        { x: 1380, y: 460, w: 140, h: 36, type: 'phase', solid: false, channel: 3 },
        { x: 1530, y: 390, w: 220, h: 370, type: 'stone' },
        { x: 1710, y: 0, w: 40, h: 760, type: 'stone' }
      ],
      shards: [
        { x: 490, y: 545 },
        { x: 1070, y: 545 },
        { x: 1450, y: 405 }
      ],
      enemies: [],
      hazards: []
    },
    {
      id: 2,
      chapter: 'CHAPTER II',
      title: 'Twin Conduits',
      subtitle: 'Dual Simultaneous Targets & Dynamic Hazards',
      parTime: 55,
      theme: 'astrarium',
      width: 2100,
      height: 820,
      spawn: { x: 100, y: 580 },
      portal: { x: 1960, y: 260 },
      tutorials: [
        { x: 420, y: 490, title: 'DUAL CONDUIT SYNC', text: 'Both Twin Runes must be attuned simultaneously while dodging Sentinel beams!' },
        { x: 1320, y: 370, title: 'PRECISION TIMING', text: 'Freeze the thermal surge and levitate the monolith at the apex of your leap!' }
      ],
      platforms: [
        { x: 0, y: 660, w: 340, h: 160, type: 'stone' },
        { x: 0, y: 0, w: 40, h: 820, type: 'stone' },
        { x: 370, y: 640, w: 150, h: 28, type: 'phase', solid: true, channel: 1 },
        { x: 560, y: 590, w: 150, h: 28, type: 'phase', solid: false, channel: 1 },
        { x: 750, y: 560, w: 280, h: 260, type: 'stone' },
        { x: 960, y: 380, w: 34, h: 180, type: 'conduit_gate', requiredConduits: 2 },
        { x: 1030, y: 560, w: 220, h: 40, type: 'element', state: 'magma', channel: 2 },
        { x: 1030, y: 600, w: 220, h: 220, type: 'stone' },
        { x: 1290, y: 540, w: 130, h: 42, type: 'gravity', lifted: false, baseY: 540, liftY: 360, channel: 3 },
        { x: 1470, y: 360, w: 210, h: 36, type: 'phase', solid: false, channel: 4 },
        { x: 1710, y: 340, w: 390, h: 480, type: 'stone' },
        { x: 2060, y: 0, w: 40, h: 820, type: 'stone' }
      ],
      conduits: [
        { id: 'c1', x: 445, y: 565, active: false },
        { id: 'c2', x: 850, y: 495, active: false }
      ],
      shards: [
        { x: 635, y: 530 },
        { x: 1140, y: 495 },
        { x: 1575, y: 295 }
      ],
      enemies: [
        { type: 'sentinel', x: 840, y: 440, minX: 770, maxX: 930, speed: 95 },
        { type: 'sentinel', x: 1790, y: 260, minX: 1730, maxX: 1920, speed: 125 }
      ],
      hazards: [
        { type: 'geyser', x: 650, y: 780, height: 260, interval: 2.6, phase: 0 },
        { type: 'pendulum', pivotX: 1575, pivotY: 110, length: 185, speed: 2.3, maxAngle: 0.72 }
      ]
    },
    {
      id: 3,
      chapter: 'CHAPTER III',
      title: 'Clockwork Observatory',
      subtitle: 'Ascend the Arcane Spire & Outsmart the Golems',
      parTime: 65,
      theme: 'observatory',
      width: 1900,
      height: 1080,
      spawn: { x: 110, y: 900 },
      portal: { x: 1730, y: 210 },
      tutorials: [
        { x: 320, y: 840, title: 'TACTICAL TRANSMUTATION', text: 'Phase floors beneath Shadow Golems or drop Levitating Monoliths to clear your path!' }
      ],
      platforms: [
        { x: 0, y: 980, w: 1900, h: 100, type: 'stone' },
        { x: 0, y: 0, w: 40, h: 1080, type: 'stone' },
        { x: 1860, y: 0, w: 40, h: 1080, type: 'stone' },
        { x: 360, y: 860, w: 180, h: 32, type: 'gravity', lifted: false, baseY: 860, liftY: 720, channel: 1 },
        { x: 580, y: 720, w: 460, h: 36, type: 'stone' },
        { x: 740, y: 720, w: 140, h: 36, type: 'phase', solid: true, channel: 2 },
        { x: 40, y: 580, w: 220, h: 32, type: 'stone' },
        { x: 260, y: 450, w: 30, h: 162, type: 'phase', solid: true, channel: 3 },
        { x: 320, y: 620, w: 170, h: 28, type: 'phase', solid: false, channel: 3 },
        { x: 1100, y: 650, w: 240, h: 34, type: 'element', state: 'magma', channel: 4 },
        { x: 1400, y: 560, w: 160, h: 36, type: 'gravity', lifted: false, baseY: 560, liftY: 410, channel: 5 },
        { x: 980, y: 410, w: 360, h: 34, type: 'stone' },
        { x: 740, y: 340, w: 180, h: 30, type: 'phase', solid: false, channel: 6 },
        { x: 1420, y: 310, w: 160, h: 30, type: 'phase', solid: true, channel: 6 },
        { x: 1620, y: 290, w: 240, h: 42, type: 'stone' }
      ],
      shards: [
        { x: 110, y: 525 },
        { x: 1220, y: 590 },
        { x: 830, y: 280 }
      ],
      enemies: [
        { type: 'golem', x: 810, y: 664, minX: 600, maxX: 1000, speed: 75 },
        { type: 'golem', x: 1150, y: 354, minX: 1000, maxX: 1300, speed: 95 },
        { type: 'sentinel', x: 1500, y: 210, minX: 1400, maxX: 1650, speed: 135 }
      ],
      hazards: [
        { type: 'geyser', x: 1220, y: 980, height: 300, interval: 2.4, phase: 0.8 }
      ]
    },
    {
      id: 4,
      chapter: 'CHAPTER IV',
      title: 'Heart of the Sanctum',
      subtitle: 'BOSS: Malakor, the Rift Warden — Use Terrain to Shatter His Aegis!',
      parTime: 85,
      theme: 'boss',
      width: 1440,
      height: 820,
      spawn: { x: 140, y: 600 },
      portal: { x: 720, y: 590, hiddenUntilBossDefeated: true },
      tutorials: [
        { x: 320, y: 480, title: 'BOSS: MALAKOR', text: 'Direct magic bounces off his Aegis! Levitate & drop Monoliths or freeze Lava Surges!' }
      ],
      platforms: [
        { x: 0, y: 680, w: 320, h: 140, type: 'stone' },
        { x: 320, y: 680, w: 240, h: 42, type: 'element', state: 'frost', channel: 1 },
        { x: 560, y: 680, w: 320, h: 42, type: 'phase', solid: true, channel: 2 },
        { x: 880, y: 680, w: 240, h: 42, type: 'element', state: 'frost', channel: 1 },
        { x: 1120, y: 680, w: 320, h: 140, type: 'stone' },
        { x: 0, y: 0, w: 40, h: 820, type: 'stone' },
        { x: 1400, y: 0, w: 40, h: 820, type: 'stone' },
        { x: 160, y: 490, w: 220, h: 30, type: 'phase', solid: true, channel: 3 },
        { x: 1060, y: 490, w: 220, h: 30, type: 'phase', solid: true, channel: 3 },
        { x: 430, y: 240, w: 120, h: 52, type: 'gravity_bomb', lifted: true, baseY: 628, liftY: 240, channel: 4 },
        { x: 890, y: 240, w: 120, h: 52, type: 'gravity_bomb', lifted: true, baseY: 628, liftY: 240, channel: 5 }
      ],
      shards: [
        { x: 270, y: 430 },
        { x: 720, y: 360 },
        { x: 1170, y: 430 }
      ],
      enemies: [],
      hazards: [],
      boss: {
        name: 'MALAKOR, THE RIFT WARDEN',
        x: 1040,
        y: 552,
        w: 96,
        h: 128,
        hp: 3,
        maxHp: 3
      }
    }
  ];

  /* ==========================================================================
   * 5. PLAYER CONTROLLER & PROCEDURAL WIZARD SPRITE RENDERER
   * ========================================================================== */
  class Player {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.w = 34;
      this.h = 54;
      this.vx = 0;
      this.vy = 0;
      this.facing = 1;
      this.onGround = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;

      this.hp = 3;
      this.maxHp = 3;
      this.mana = 100;
      this.maxMana = 100;
      this.invulnTimer = 0;
      this.castAnimTimer = 0;
      this.walkCycle = 0;
      this.idleTimer = 0;
      this.squashX = 1;
      this.squashY = 1;
      this.dead = false;
      this.deathTimer = 0;
      this.selectedSpell = 'phase';
      this.staffTipX = x + 20;
      this.staffTipY = y + 20;
    }

    update(dt, input, level, audio, particles) {
      if (this.dead) {
        this.deathTimer += dt;
        return;
      }

      this.idleTimer += dt;
      if (this.invulnTimer > 0) this.invulnTimer -= dt;
      if (this.castAnimTimer > 0) this.castAnimTimer -= dt;

      this.mana = Math.min(this.maxMana, this.mana + 26 * dt);

      const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
      if (moveDir !== 0) this.facing = moveDir;

      const onIce = this.checkOnIce(level);
      const maxSpeed = 310;
      const accel = this.onGround ? (onIce ? 620 : 2400) : 1650;
      const friction = this.onGround ? (onIce ? 180 : 2100) : 450;

      if (moveDir !== 0) {
        this.vx += moveDir * accel * dt;
        if (Math.abs(this.vx) > maxSpeed) {
          this.vx = Math.sign(this.vx) * maxSpeed;
        }
      } else {
        const drop = friction * dt;
        if (Math.abs(this.vx) <= drop) this.vx = 0;
        else this.vx -= Math.sign(this.vx) * drop;
      }

      if (this.onGround) {
        this.coyoteTimer = 0.12;
      } else {
        this.coyoteTimer -= dt;
      }

      if (input.jumpPressed) {
        this.jumpBufferTimer = 0.13;
        input.jumpPressed = false;
      } else {
        this.jumpBufferTimer -= dt;
      }

      if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
        this.vy = -590;
        this.onGround = false;
        this.coyoteTimer = 0;
        this.jumpBufferTimer = 0;
        this.squashX = 0.78;
        this.squashY = 1.26;
        audio.playJump();
        particles.emit(this.x + this.w / 2, this.y + this.h, 8, {
          color: '#c4b5fd',
          speedMin: 20,
          speedMax: 90,
          sizeMin: 2,
          sizeMax: 4,
          lifeMax: 0.35
        });
      }

      if (!input.jumpHeld && this.vy < -220) {
        this.vy += 1400 * dt;
      }

      this.vy = Math.min(920, this.vy + 1480 * dt);

      const wasOnGround = this.onGround;
      this.x += this.vx * dt;
      this.resolveCollisionsX(level);

      this.y += this.vy * dt;
      this.onGround = false;
      this.resolveCollisionsY(level);

      if (!wasOnGround && this.onGround) {
        this.squashX = 1.24;
        this.squashY = 0.78;
        audio.playLand();
        particles.emit(this.x + this.w / 2, this.y + this.h, 6, {
          color: '#94a3b8',
          speedMin: 15,
          speedMax: 70,
          sizeMin: 2,
          sizeMax: 3.5,
          lifeMax: 0.28,
          glow: false
        });
      }

      this.squashX += (1 - this.squashX) * Math.min(1, dt * 14);
      this.squashY += (1 - this.squashY) * Math.min(1, dt * 14);

      if (this.onGround && Math.abs(this.vx) > 25) {
        this.walkCycle += dt * (Math.abs(this.vx) / 28);
      } else {
        this.walkCycle = 0;
      }

      if (this.y > level.height + 60) {
        this.takeDamage(3, audio, particles, 'You fell into the endless Astral Abyss.');
      }
    }

    isPlatformSolid(p) {
      if (p.type === 'stone') return true;
      if (p.type === 'phase') return !!p.solid;
      if (p.type === 'conduit_gate') return !p.open;
      if (p.type === 'element') return true;
      if (p.type === 'gravity' || p.type === 'gravity_bomb') return true;
      return false;
    }

    checkOnIce(level) {
      for (const p of level.platforms) {
        if (p.type === 'element' && p.state === 'frost') {
          if (
            this.x + this.w > p.x &&
            this.x < p.x + p.w &&
            Math.abs(this.y + this.h - p.y) < 6
          ) {
            return true;
          }
        }
      }
      return false;
    }

    resolveCollisionsX(level) {
      for (const p of level.platforms) {
        if (!this.isPlatformSolid(p)) continue;
        if (this.aabb(this, p)) {
          if (this.vx > 0) {
            this.x = p.x - this.w;
            this.vx = 0;
          } else if (this.vx < 0) {
            this.x = p.x + p.w;
            this.vx = 0;
          }
        }
      }
    }

    resolveCollisionsY(level) {
      for (const p of level.platforms) {
        if (!this.isPlatformSolid(p)) continue;
        if (this.aabb(this, p)) {
          if (this.vy > 0) {
            this.y = p.y - this.h;
            this.vy = 0;
            this.onGround = true;
            if (p.vy) this.y += p.vy * 0.016;
          } else if (this.vy < 0) {
            this.y = p.y + p.h;
            this.vy = 0;
          }
        }
      }
    }

    aabb(a, b) {
      return (
        a.x < b.x + b.w &&
        a.x + a.w > b.x &&
        a.y < b.y + b.h &&
        a.y + a.h > b.y
      );
    }

    takeDamage(amount, audio, particles, reason = 'Struck by arcane hazards.') {
      if (this.invulnTimer > 0 || this.dead) return false;
      this.hp = Math.max(0, this.hp - amount);
      this.invulnTimer = 1.25;
      this.vy = -340;
      this.vx = -this.facing * 200;
      audio.playHurt();
      particles.emit(this.x + this.w / 2, this.y + this.h / 2, 22, {
        color: '#f43f5e',
        speedMin: 60,
        speedMax: 220,
        sizeMin: 3,
        sizeMax: 6
      });
      if (this.hp <= 0) {
        this.dead = true;
        this.deathReason = reason;
      }
      return true;
    }

    getSpellColor() {
      if (this.selectedSpell === 'phase') return '#22d3ee';
      if (this.selectedSpell === 'element') return '#fb923c';
      return '#e879f9';
    }

    render(ctx) {
      if (this.dead && this.deathTimer > 0.8) return;

      ctx.save();
      const cx = this.x + this.w / 2;
      const bottomY = this.y + this.h;

      if (this.invulnTimer > 0 && Math.floor(this.invulnTimer * 16) % 2 === 0) {
        ctx.globalAlpha = 0.45;
      }
      if (this.dead) {
        ctx.globalAlpha = Math.max(0, 1 - this.deathTimer / 0.8);
      }

      ctx.translate(cx, bottomY);
      ctx.scale(this.facing * this.squashX, this.squashY);

      const breathe = Math.sin(this.idleTimer * 4) * 1.5;
      const stride = Math.sin(this.walkCycle) * 6;
      const lean = (this.vx / 310) * 0.12;
      ctx.rotate(lean);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath();
      ctx.roundRect(-10 + stride, -9, 9, 9, 3);
      ctx.roundRect(2 - stride, -9, 9, 9, 3);
      ctx.fill();

      const cloakGrad = ctx.createLinearGradient(0, -44, 0, -4);
      cloakGrad.addColorStop(0, '#4338ca');
      cloakGrad.addColorStop(0.6, '#312e81');
      cloakGrad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = cloakGrad;
      ctx.beginPath();
      ctx.moveTo(-11, -38 + breathe);
      ctx.lineTo(11, -38 + breathe);
      ctx.lineTo(16 - stride * 0.4, -6);
      ctx.lineTo(-16 + stride * 0.4, -6);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-15 + stride * 0.4, -7);
      ctx.lineTo(15 - stride * 0.4, -7);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-10, -24 + breathe, 20, 4);

      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(1, -41 + breathe, 8.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(-6, -37 + breathe);
      ctx.lineTo(8, -37 + breathe);
      ctx.lineTo(3, -27 + breathe);
      ctx.closePath();
      ctx.fill();

      const spellColor = this.getSpellColor();
      ctx.fillStyle = spellColor;
      ctx.shadowColor = spellColor;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(4.5, -42 + breathe, 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = '#3730a3';
      ctx.beginPath();
      ctx.ellipse(0, -47 + breathe, 16, 4.2, -0.06, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-10, -47 + breathe);
      ctx.quadraticCurveTo(-2, -64 + breathe, -8 - stride * 0.25, -69 + breathe);
      ctx.quadraticCurveTo(6, -61 + breathe, 10, -47 + breathe);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-9, -48.5 + breathe);
      ctx.lineTo(9, -48.5 + breathe);
      ctx.stroke();

      const castLift = this.castAnimTimer > 0 ? Math.sin((this.castAnimTimer / 0.3) * Math.PI) * 14 : 0;
      const staffX = 15;
      const staffTopY = -52 + breathe - castLift;
      const staffBotY = -3 - castLift * 0.5;

      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(staffX - 2, staffBotY);
      ctx.lineTo(staffX + 3, staffTopY);
      ctx.stroke();

      const orbX = staffX + 3;
      const orbY = staffTopY - 3;
      ctx.fillStyle = spellColor;
      ctx.shadowColor = spellColor;
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(orbX, orbY, 5.5 + (castLift > 0 ? 2 : 0), 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(orbX - 1.2, orbY - 1.2, 2, 0, Math.PI * 2);
      ctx.fill();

      this.staffTipX = cx + orbX * this.facing;
      this.staffTipY = bottomY + orbY;

      ctx.restore();
    }
  }

  /* ==========================================================================
   * 6. ENTITY & SPELL PROJECTILE SYSTEM
   * ========================================================================== */
  class SpellProjectile {
    constructor(x, y, vx, vy, spellType, color) {
      this.x = x;
      this.y = y;
      this.vx = vx;
      this.vy = vy;
      this.spellType = spellType;
      this.color = color;
      this.radius = 8;
      this.life = 0;
      this.maxLife = 0.9;
      this.dead = false;
    }

    update(dt, particles) {
      this.life += dt;
      if (this.life >= this.maxLife) {
        this.dead = true;
        return;
      }
      this.x += this.vx * dt;
      this.y += this.vy * dt;

      if (Math.random() < 0.75) {
        particles.emit(this.x, this.y, 1, {
          color: this.color,
          speedMin: 5,
          speedMax: 35,
          sizeMin: 2,
          sizeMax: 4.5,
          lifeMax: 0.25,
          gravity: 0
        });
      }
    }

    render(ctx) {
      ctx.save();
      ctx.fillStyle = this.color;
      ctx.shadowColor = this.color;
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius * 0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  /* ==========================================================================
   * 7. PARALLAX & DYNAMIC 2D WORLD RENDERER
   * ========================================================================== */
  class WorldRenderer {
    constructor() {
      this.stars = Array.from({ length: 85 }, () => ({
        x: Math.random(),
        y: Math.random() * 0.75,
        size: 0.8 + Math.random() * 2,
        twinkle: Math.random() * Math.PI * 2
      }));
    }

    renderBackground(ctx, width, height, cameraX, cameraY, time, theme) {
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      if (theme === 'boss') {
        skyGrad.addColorStop(0, '#18091f');
        skyGrad.addColorStop(0.55, '#2b1033');
        skyGrad.addColorStop(1, '#0d0614');
      } else if (theme === 'observatory') {
        skyGrad.addColorStop(0, '#091326');
        skyGrad.addColorStop(0.55, '#13274a');
        skyGrad.addColorStop(1, '#070b14');
      } else {
        skyGrad.addColorStop(0, '#0b0d21');
        skyGrad.addColorStop(0.55, '#171c42');
        skyGrad.addColorStop(1, '#080a17');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      for (const s of this.stars) {
        const sx = ((s.x * 2000 - cameraX * 0.08) % width + width) % width;
        const sy = s.y * height;
        const alpha = 0.35 + 0.55 * Math.sin(time * 2.2 + s.twinkle);
        ctx.fillStyle = `rgba(224, 242, 254, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      const moonX = width * 0.74 - cameraX * 0.1;
      const moonY = height * 0.22;
      ctx.save();
      const moonGlow = ctx.createRadialGradient(moonX, moonY, 15, moonX, moonY, 130);
      moonGlow.addColorStop(0, theme === 'boss' ? 'rgba(244, 63, 94, 0.35)' : 'rgba(139, 92, 246, 0.28)');
      moonGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = moonGlow;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 130, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = theme === 'boss' ? 'rgba(251, 113, 133, 0.35)' : 'rgba(196, 181, 253, 0.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 54, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.fillStyle = theme === 'boss' ? 'rgba(38, 14, 46, 0.75)' : 'rgba(20, 25, 58, 0.75)';
      for (let i = 0; i < 9; i++) {
        const spireX = ((i * 340 - cameraX * 0.22) % (width + 340) + (width + 340)) % (width + 340) - 120;
        const spireH = 180 + (i % 3) * 75;
        const floatOffset = Math.sin(time * 1.1 + i) * 10;
        const baseY = height - 80 + floatOffset;

        ctx.beginPath();
        ctx.moveTo(spireX, baseY);
        ctx.lineTo(spireX + 35, baseY - spireH);
        ctx.lineTo(spireX + 70, baseY);
        ctx.lineTo(spireX + 35, baseY + 45);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      ctx.save();
      ctx.fillStyle = 'rgba(15, 19, 44, 0.65)';
      for (let i = 0; i < 8; i++) {
        const px = ((i * 420 - cameraX * 0.42) % (width + 420) + (width + 420)) % (width + 420) - 100;
        ctx.fillRect(px, 120, 44, height);
        ctx.fillRect(px - 10, 120, 64, 18);
      }
      ctx.restore();
    }

    renderPlatform(ctx, p, time) {
      ctx.save();
      if (p.type === 'stone') {
        const grad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.h);
        grad.addColorStop(0, '#334155');
        grad.addColorStop(0.15, '#1e293b');
        grad.addColorStop(1, '#0f172a');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 6);
        ctx.fill();

        ctx.fillStyle = '#475569';
        ctx.fillRect(p.x + 2, p.y, p.w - 4, 5);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(p.x + 0.5, p.y + 0.5, p.w - 1, p.h - 1);
      } else if (p.type === 'phase') {
        if (p.solid) {
          ctx.fillStyle = 'rgba(8, 145, 178, 0.85)';
          ctx.shadowColor = '#22d3ee';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.roundRect(p.x, p.y, p.w, p.h, 8);
          ctx.fill();
          ctx.strokeStyle = '#a5f3fc';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = '#ecfeff';
          ctx.beginPath();
          ctx.arc(p.x + p.w / 2, p.y + p.h / 2, 4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = 'rgba(34, 211, 238, 0.08)';
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.55)';
          ctx.lineWidth = 2;
          ctx.setLineDash([7, 5]);
          ctx.lineDashOffset = -time * 18;
          ctx.beginPath();
          ctx.roundRect(p.x, p.y, p.w, p.h, 8);
          ctx.fill();
          ctx.stroke();
        }
      } else if (p.type === 'element') {
        if (p.state === 'magma') {
          const magmaGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.h);
          magmaGrad.addColorStop(0, '#f97316');
          magmaGrad.addColorStop(0.5, '#dc2626');
          magmaGrad.addColorStop(1, '#7f1d1d');
          ctx.fillStyle = magmaGrad;
          ctx.shadowColor = '#f97316';
          ctx.shadowBlur = 16;
          ctx.beginPath();
          ctx.roundRect(p.x, p.y, p.w, p.h, 6);
          ctx.fill();

          ctx.fillStyle = '#fde047';
          for (let bx = p.x + 18; bx < p.x + p.w - 14; bx += 36) {
            const by = p.y + 6 + Math.sin(time * 5 + bx) * 2;
            ctx.beginPath();
            ctx.arc(bx, by, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          const iceGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.h);
          iceGrad.addColorStop(0, '#bae6fd');
          iceGrad.addColorStop(0.5, '#38bdf8');
          iceGrad.addColorStop(1, '#0284c7');
          ctx.fillStyle = iceGrad;
          ctx.shadowColor = '#7dd3fc';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.roundRect(p.x, p.y, p.w, p.h, 6);
          ctx.fill();
          ctx.strokeStyle = '#f0f9ff';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      } else if (p.type === 'gravity' || p.type === 'gravity_bomb') {
        const isBomb = p.type === 'gravity_bomb';
        ctx.fillStyle = isBomb ? '#581c87' : '#4c1d95';
        ctx.shadowColor = '#e879f9';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 8);
        ctx.fill();
        ctx.strokeStyle = '#f0abfc';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.strokeStyle = '#fae8ff';
        ctx.lineWidth = 2.2;
        const cx = p.x + p.w / 2;
        const cy = p.y + p.h / 2;
        ctx.beginPath();
        if (p.lifted) {
          ctx.moveTo(cx - 8, cy + 3);
          ctx.lineTo(cx, cy - 5);
          ctx.lineTo(cx + 8, cy + 3);
        } else {
          ctx.moveTo(cx - 8, cy - 3);
          ctx.lineTo(cx, cy + 5);
          ctx.lineTo(cx + 8, cy - 3);
        }
        ctx.stroke();
      } else if (p.type === 'conduit_gate') {
        if (!p.open) {
          ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.5;
          ctx.shadowColor = '#f59e0b';
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.roundRect(p.x, p.y, p.w, p.h, 6);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.2)';
          ctx.setLineDash([4, 6]);
          ctx.strokeRect(p.x, p.y, p.w, p.h);
        }
      }
      ctx.restore();
    }

    renderPortal(ctx, portal, time) {
      if (portal.hiddenUntilBossDefeated) return;
      ctx.save();
      const cx = portal.x + 24;
      const cy = portal.y + 40;

      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 46);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.35, '#a855f7');
      grad.addColorStop(0.75, 'rgba(56, 189, 248, 0.45)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 46 + Math.sin(time * 4) * 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.translate(cx, cy);
      ctx.rotate(time * 1.6);
      ctx.strokeStyle = '#e9d5ff';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(-18, -18, 36, 36);

      ctx.rotate(-time * 3.2);
      ctx.strokeStyle = '#38bdf8';
      ctx.strokeRect(-13, -13, 26, 26);
      ctx.restore();
    }
  }

  /* ==========================================================================
   * 8. MAIN GAME ENGINE & ORCHESTRATOR
   * ========================================================================== */
  class GameEngine {
    constructor() {
      this.canvas = document.getElementById('gameCanvas');
      this.ctx = this.canvas.getContext('2d');
      this.storage = new StorageManager();
      this.audio = new AudioEngine(this.storage.data.settings);
      this.particles = new ParticleSystem();
      this.renderer = new WorldRenderer();

      this.state = 'MENU';
      this.currentLevelId = 1;
      this.level = null;
      this.player = null;
      this.projectiles = [];
      this.levelTime = 0;
      this.score = 0;
      this.castsCount = 0;
      this.shardsCollected = 0;
      this.selectedCrest = this.storage.data.profile.crest || 'phase';

      this.camera = { x: 0, y: 0, shake: 0 };
      this.worldTime = 0;
      this.lastFrameTime = performance.now();

      this.input = {
        left: false,
        right: false,
        jumpHeld: false,
        jumpPressed: false,
        mouseX: 0,
        mouseY: 0
      };

      this.bindEvents();
      this.resizeCanvas();
      this.refreshMenuUI();

      // Transition from Loading Screen to Wizard Switch Profile Gate or Welcome Board Menu
      setTimeout(() => {
        const loader = document.getElementById('screen-loading');
        loader.classList.add('opacity-0', 'pointer-events-none');
        if (this.storage.data.profile && this.storage.data.profile.loggedIn) {
          document.getElementById('screen-menu').classList.remove('hidden');
        } else {
          this.openProfileLogin();
        }
        setTimeout(() => loader.classList.add('hidden'), 500);
      }, 650);

      requestAnimationFrame((t) => this.loop(t));
    }

    openProfileLogin() {
      const prof = this.storage.data.profile;
      document.getElementById('login-wizard-name').value = prof.name || '';
      document.getElementById('login-wizard-title').value = prof.title || 'Phase Walker';
      this.selectLoginCrest(prof.crest || 'phase', false);
      this.updateLoginPreview();
      document.getElementById('screen-login').classList.remove('hidden');
      setTimeout(() => document.getElementById('login-wizard-name').focus(), 100);
    }

    selectLoginCrest(crestKey, syncTitle = true) {
      this.selectedCrest = CREST_CONFIG[crestKey] ? crestKey : 'phase';
      document.querySelectorAll('.crest-option').forEach((btn) => {
        if (btn.dataset.crest === this.selectedCrest) {
          btn.classList.add('selected-crest');
        } else {
          btn.classList.remove('selected-crest');
        }
      });

      if (syncTitle) {
        const cfg = CREST_CONFIG[this.selectedCrest];
        document.getElementById('login-wizard-title').value = cfg.defaultTitle;
      }
      this.updateLoginPreview();
    }

    updateLoginPreview() {
      const cfg = CREST_CONFIG[this.selectedCrest] || CREST_CONFIG.phase;
      const nameInput = document.getElementById('login-wizard-name').value.trim();
      const titleInput = document.getElementById('login-wizard-title').value;

      const card = document.getElementById('login-preview-card');
      card.className = `mb-5 rounded-2xl p-3.5 border ${cfg.borderClass} bg-gradient-to-r ${cfg.bgClass} flex items-center gap-3.5 transition-all duration-300`;

      const orb = document.getElementById('preview-crest-orb');
      orb.className = `w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold shrink-0 border-2 ${cfg.orbClass} transition-all duration-300`;
      orb.textContent = cfg.symbol;

      const tag = document.getElementById('preview-specialty-tag');
      tag.className = `text-[10px] font-mono-code font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${cfg.tagClass}`;
      tag.textContent = cfg.tag;

      document.getElementById('preview-wizard-name').textContent = nameInput || 'Archmage';
      document.getElementById('preview-wizard-title').textContent = titleInput;
      document.getElementById('preview-crest-perk').textContent = cfg.perk;
    }

    submitProfileLogin() {
      const rawName = document.getElementById('login-wizard-name').value.trim();
      const wizardName = rawName.length > 0 ? rawName : 'Archmage';
      const wizardTitle = document.getElementById('login-wizard-title').value;

      this.storage.data.profile = {
        loggedIn: true,
        name: wizardName,
        title: wizardTitle,
        crest: this.selectedCrest
      };
      this.storage.save();
      this.audio.playSpell(this.selectedCrest === 'transmute' ? 'element' : this.selectedCrest === 'levitate' ? 'gravity' : 'phase');
      this.refreshMenuUI();

      document.getElementById('screen-login').classList.add('hidden');
      document.getElementById('screen-menu').classList.remove('hidden');
    }

    resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = this.width * dpr;
      this.canvas.height = this.height * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    cloneLevel(levelId) {
      const src = LEVELS.find((l) => l.id === levelId) || LEVELS[0];
      return JSON.parse(JSON.stringify(src));
    }

    startLevel(levelId) {
      this.audio.startMusic();
      this.currentLevelId = levelId;
      this.level = this.cloneLevel(levelId);
      this.player = new Player(this.level.spawn.x, this.level.spawn.y);
      this.projectiles = [];
      this.particles.particles = [];
      this.particles.rings = [];
      this.levelTime = 0;
      this.score = 0;
      this.castsCount = 0;
      this.shardsCollected = 0;

      if (this.level.enemies) {
        this.level.enemies.forEach((e) => {
          e.dir = 1;
          e.alive = true;
          e.vy = 0;
        });
      }
      if (this.level.boss) {
        this.level.boss.vx = -150;
        this.level.boss.state = 'patrol';
        this.level.boss.stateTimer = 0;
        this.level.boss.stunTimer = 0;
        this.level.boss.invulnTimer = 0;
      }

      this.camera.x = Math.max(0, this.player.x - this.width * 0.35);
      this.camera.y = Math.max(0, this.player.y - this.height * 0.55);

      this.hideAllOverlays();
      document.getElementById('hud-overlay').classList.remove('hidden');
      document.getElementById('hud-level-badge').textContent = this.level.chapter;
      document.getElementById('hud-level-title').textContent = this.level.title;

      // Start with spell aligned to player's chosen crest
      const crestSpellMap = { phase: 'phase', transmute: 'element', levitate: 'gravity', sovereign: 'phase' };
      this.selectSpell(crestSpellMap[this.storage.data.profile.crest] || 'phase');
      this.updateHUD();
      this.state = 'PLAYING';
    }

    selectSpell(spellType) {
      if (!this.player) return;
      this.player.selectedSpell = spellType;
      ['phase', 'element', 'gravity'].forEach((type, idx) => {
        const btn = document.getElementById(`spell-btn-${idx + 1}`);
        if (!btn) return;
        if (type === spellType) {
          btn.classList.add('active-spell', 'border-2');
          btn.style.borderColor = type === 'phase' ? '#22d3ee' : type === 'element' ? '#fb923c' : '#e879f9';
        } else {
          btn.classList.remove('active-spell', 'border-2');
          btn.style.borderColor = '';
        }
      });
    }

    castWizardSwitch(targetWorldX = null, targetWorldY = null) {
      if (this.state !== 'PLAYING' || !this.player || this.player.dead) return;
      if (this.player.mana < 18) {
        this.audio.playTone(150, 120, 0.12, 'sawtooth', 0.2);
        return;
      }

      this.player.mana -= 18;
      this.player.castAnimTimer = 0.3;
      this.castsCount++;
      this.unlockAchievement('first_switch');

      const spell = this.player.selectedSpell;
      const color = this.player.getSpellColor();
      this.audio.playSpell(spell);

      const startX = this.player.staffTipX;
      const startY = this.player.staffTipY;

      let dirX = this.player.facing;
      let dirY = 0;

      if (targetWorldX !== null && targetWorldY !== null) {
        const dx = targetWorldX - startX;
        const dy = targetWorldY - startY;
        const len = Math.hypot(dx, dy);
        if (len > 8) {
          dirX = dx / len;
          dirY = dy / len;
          this.player.facing = dirX >= 0 ? 1 : -1;
        }
      }

      const speed = 780;
      this.projectiles.push(new SpellProjectile(startX, startY, dirX * speed, dirY * speed, spell, color));
      this.particles.emitRing(startX, startY, 150, color, 3);
      this.particles.emit(startX, startY, 14, {
        color,
        speedMin: 40,
        speedMax: 150,
        sizeMin: 2,
        sizeMax: 4.5,
        gravity: 0
      });

      this.applyTransmutationInRadius(startX, startY, 165, spell, color);
    }

    applyTransmutationInRadius(cx, cy, radius, spellType, color) {
      let switchedAny = false;

      for (const p of this.level.platforms) {
        const closestX = Math.max(p.x, Math.min(cx, p.x + p.w));
        const closestY = Math.max(p.y, Math.min(cy, p.y + p.h));
        const dist = Math.hypot(cx - closestX, cy - closestY);
        if (dist <= radius) {
          if (spellType === 'phase' && p.type === 'phase') {
            p.solid = !p.solid;
            switchedAny = true;
            this.particles.emit(p.x + p.w / 2, p.y + p.h / 2, 18, { color, speedMax: 140 });
          } else if (spellType === 'element' && p.type === 'element') {
            p.state = p.state === 'magma' ? 'frost' : 'magma';
            switchedAny = true;
            this.particles.emit(p.x + p.w / 2, p.y + p.h / 2, 20, {
              color: p.state === 'frost' ? '#7dd3fc' : '#f97316',
              speedMax: 160
            });
          } else if (spellType === 'gravity' && (p.type === 'gravity' || p.type === 'gravity_bomb')) {
            p.lifted = !p.lifted;
            switchedAny = true;
            this.particles.emit(p.x + p.w / 2, p.y + p.h / 2, 20, { color: '#e879f9', speedMax: 160 });
          }
        }
      }

      if (this.level.conduits) {
        for (const c of this.level.conduits) {
          if (Math.hypot(cx - c.x, cy - c.y) <= radius + 15) {
            c.active = !c.active;
            switchedAny = true;
            this.particles.emit(c.x, c.y, 18, { color: '#fbbf24', speedMax: 150 });
          }
        }
        const activeCount = this.level.conduits.filter((c) => c.active).length;
        for (const p of this.level.platforms) {
          if (p.type === 'conduit_gate') {
            p.open = activeCount >= (p.requiredConduits || 2);
          }
        }
      }

      if (switchedAny) {
        this.audio.playSwitchTrigger();
        this.score += 50;
      }
      return switchedAny;
    }

    update(dt) {
      this.worldTime += dt;
      if (this.state !== 'PLAYING') return;

      this.levelTime += dt;
      this.player.update(dt, this.input, this.level, this.audio, this.particles);
      this.particles.update(dt);

      if (this.player.dead && this.player.deathTimer >= 0.75) {
        this.triggerGameOver(this.player.deathReason);
        return;
      }

      for (const p of this.level.platforms) {
        if (p.type === 'gravity') {
          const targetY = p.lifted ? p.liftY : p.baseY;
          const diff = targetY - p.y;
          p.vy = Math.abs(diff) > 1 ? Math.sign(diff) * Math.min(Math.abs(diff) * 5, 240) : 0;
          p.y += p.vy * dt;
        } else if (p.type === 'gravity_bomb') {
          const targetY = p.lifted ? p.liftY : p.baseY;
          const speed = p.lifted ? 170 : 620;
          const diff = targetY - p.y;
          if (Math.abs(diff) > 2) {
            p.vy = Math.sign(diff) * Math.min(Math.abs(diff) * 8, speed);
            p.y += p.vy * dt;
          } else {
            if (p.vy > 300) {
              this.triggerShake(10);
              this.audio.playBossHit();
              this.particles.emit(p.x + p.w / 2, p.y + p.h, 24, { color: '#e879f9', speedMax: 220 });
            }
            p.y = targetY;
            p.vy = 0;
          }
        }

        if (p.type === 'element' && p.state === 'magma') {
          const hazardBox = { x: p.x + 4, y: p.y - 6, w: p.w - 8, h: p.h };
          if (this.player.aabb(this.player, hazardBox)) {
            if (this.player.takeDamage(1, this.audio, this.particles, 'Scorched by molten Magma!')) {
              this.triggerShake(8);
            }
          }
        }
      }

      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const proj = this.projectiles[i];
        proj.update(dt, this.particles);
        if (proj.dead) {
          this.projectiles.splice(i, 1);
          continue;
        }

        const hit = this.applyTransmutationInRadius(proj.x, proj.y, 44, proj.spellType, proj.color);
        if (hit) {
          this.particles.emitRing(proj.x, proj.y, 75, proj.color, 3);
          this.projectiles.splice(i, 1);
          continue;
        }

        for (const p of this.level.platforms) {
          if (p.type === 'stone' && proj.x > p.x && proj.x < p.x + p.w && proj.y > p.y && proj.y < p.y + p.h) {
            this.particles.emit(proj.x, proj.y, 10, { color: proj.color, speedMax: 100 });
            this.projectiles.splice(i, 1);
            break;
          }
        }
      }

      if (this.level.shards) {
        for (let i = this.level.shards.length - 1; i >= 0; i--) {
          const s = this.level.shards[i];
          const shardBox = { x: s.x - 14, y: s.y - 14, w: 28, h: 28 };
          if (this.player.aabb(this.player, shardBox)) {
            this.level.shards.splice(i, 1);
            this.shardsCollected++;
            this.score += 500;
            this.player.mana = this.player.maxMana;
            this.audio.playShard();
            this.particles.emit(s.x, s.y, 26, { color: '#fbbf24', speedMax: 190 });
            this.particles.emitRing(s.x, s.y, 65, '#fde047', 3);
            if (this.shardsCollected >= 3) {
              this.unlockAchievement('shard_hunter');
            }
          }
        }
      }

      if (this.level.hazards) {
        for (const h of this.level.hazards) {
          if (h.type === 'geyser') {
            const cycle = (this.levelTime + h.phase) % h.interval;
            h.active = cycle < h.interval * 0.42;
            if (h.active) {
              const gBox = { x: h.x - 16, y: h.y - h.height, w: 32, h: h.height };
              if (this.player.aabb(this.player, gBox)) {
                if (this.player.takeDamage(1, this.audio, this.particles, 'Incinerated by an Arcane Flame Geyser!')) {
                  this.triggerShake(8);
                }
              }
            }
          } else if (h.type === 'pendulum') {
            const angle = Math.sin(this.levelTime * h.speed) * h.maxAngle;
            h.bobX = h.pivotX + Math.sin(angle) * h.length;
            h.bobY = h.pivotY + Math.cos(angle) * h.length;
            const dist = Math.hypot(this.player.x + this.player.w / 2 - h.bobX, this.player.y + this.player.h / 2 - h.bobY);
            if (dist < 34) {
              if (this.player.takeDamage(1, this.audio, this.particles, 'Struck by a Pendulum Blade!')) {
                this.triggerShake(9);
              }
            }
          }
        }
      }

      if (this.level.enemies) {
        for (const e of this.level.enemies) {
          if (!e.alive) continue;
          if (e.type === 'sentinel') {
            e.x += e.dir * e.speed * dt;
            if (e.x <= e.minX) { e.x = e.minX; e.dir = 1; }
            if (e.x >= e.maxX) { e.x = e.maxX; e.dir = -1; }
            const eBox = { x: e.x - 18, y: e.y - 18, w: 36, h: 36 };
            if (this.player.aabb(this.player, eBox)) {
              if (this.player.takeDamage(1, this.audio, this.particles, 'Zapped by an Arcane Sentinel!')) {
                this.triggerShake(7);
              }
            }
          } else if (e.type === 'golem') {
            e.x += e.dir * e.speed * dt;
            if (e.x <= e.minX) { e.x = e.minX; e.dir = 1; }
            if (e.x >= e.maxX) { e.x = e.maxX; e.dir = -1; }

            let supported = false;
            for (const p of this.level.platforms) {
              if (!this.player.isPlatformSolid(p)) continue;
              if (e.x + 20 > p.x && e.x - 20 < p.x + p.w && Math.abs(e.y + 56 - p.y) < 12) {
                supported = true;
                break;
              }
            }
            if (!supported) {
              e.vy += 900 * dt;
              e.y += e.vy * dt;
              if (e.y > this.level.height + 50) {
                e.alive = false;
                this.score += 350;
                this.audio.playShard();
                continue;
              }
            } else {
              e.vy = 0;
            }

            const gBox = { x: e.x - 20, y: e.y, w: 40, h: 56 };
            if (this.player.aabb(this.player, gBox)) {
              if (this.player.takeDamage(1, this.audio, this.particles, 'Crushed by a Shadow Golem!')) {
                this.triggerShake(9);
              }
            }
          }
        }
      }

      if (this.level.boss && this.level.boss.hp > 0) {
        this.updateBoss(dt);
      }

      const portal = this.level.portal;
      if (!portal.hiddenUntilBossDefeated) {
        const portalBox = { x: portal.x, y: portal.y, w: 48, h: 80 };
        if (this.player.aabb(this.player, portalBox)) {
          this.completeLevel();
          return;
        }
      }

      const targetCamX = this.player.x + this.player.w / 2 + this.player.facing * 90 - this.width / 2;
      const targetCamY = this.player.y + this.player.h / 2 - this.height * 0.56;
      const maxCamX = Math.max(0, this.level.width - this.width);
      const maxCamY = Math.max(0, this.level.height - this.height);

      this.camera.x += (Math.max(0, Math.min(maxCamX, targetCamX)) - this.camera.x) * Math.min(1, dt * 6.5);
      this.camera.y += (Math.max(0, Math.min(maxCamY, targetCamY)) - this.camera.y) * Math.min(1, dt * 5.5);

      if (this.camera.shake > 0) {
        this.camera.shake = Math.max(0, this.camera.shake - dt * 28);
      }

      this.updateHUD();
    }

    updateBoss(dt) {
      const boss = this.level.boss;
      if (boss.invulnTimer > 0) boss.invulnTimer -= dt;

      const speedMult = 1 + (boss.maxHp - boss.hp) * 0.35;
      boss.x += boss.vx * speedMult * dt;
      if (boss.x < 120) {
        boss.x = 120;
        boss.vx = Math.abs(boss.vx);
      } else if (boss.x + boss.w > 1320) {
        boss.x = 1320 - boss.w;
        boss.vx = -Math.abs(boss.vx);
      }

      for (const p of this.level.platforms) {
        if (p.type === 'gravity_bomb' && !p.lifted && p.vy > 180) {
          if (
            p.x < boss.x + boss.w &&
            p.x + p.w > boss.x &&
            p.y + p.h >= boss.y &&
            p.y < boss.y + boss.h
          ) {
            this.damageBoss(boss, 'Slammed by a Transmuted Sky Monolith!');
            p.lifted = true;
          }
        }
      }

      for (const p of this.level.platforms) {
        if (p.type === 'element' && p.state === 'magma') {
          if (boss.x + boss.w * 0.5 > p.x && boss.x + boss.w * 0.5 < p.x + p.w) {
            this.damageBoss(boss, 'Seared by Transmuted Magma!');
            p.state = 'frost';
          }
        }
      }

      const bossBox = { x: boss.x + 12, y: boss.y + 12, w: boss.w - 24, h: boss.h - 12 };
      if (this.player.aabb(this.player, bossBox)) {
        if (this.player.takeDamage(1, this.audio, this.particles, 'Overwhelmed by Malakor, the Rift Warden!')) {
          this.triggerShake(11);
        }
      }
    }

    damageBoss(boss) {
      if (boss.invulnTimer > 0) return;
      boss.hp = Math.max(0, boss.hp - 1);
      boss.invulnTimer = 1.6;
      this.score += 1000;
      this.triggerShake(14);
      this.audio.playBossHit();
      this.particles.emit(boss.x + boss.w / 2, boss.y + boss.h / 2, 42, {
        color: '#f43f5e',
        speedMin: 80,
        speedMax: 320,
        sizeMin: 4,
        sizeMax: 8
      });
      this.particles.emitRing(boss.x + boss.w / 2, boss.y + boss.h / 2, 180, '#fbbf24', 5);

      if (boss.hp <= 0) {
        this.level.portal.hiddenUntilBossDefeated = false;
        this.unlockAchievement('boss_slayer');
        this.audio.playVictory();
      }
    }

    triggerShake(amount) {
      if (this.storage.data.settings.screenShake) {
        this.camera.shake = Math.max(this.camera.shake, amount);
      }
    }

    completeLevel() {
      this.state = 'VICTORY';
      this.audio.playVictory();

      const timeBonus = Math.max(0, Math.round((this.level.parTime * 2 - this.levelTime) * 25));
      const shardBonus = this.shardsCollected * 500;
      const finalScore = this.score + timeBonus + shardBonus;

      let rank = 'C';
      if (this.shardsCollected === 3 && this.levelTime <= this.level.parTime) rank = 'S';
      else if (this.shardsCollected >= 2 || this.levelTime <= this.level.parTime * 1.2) rank = 'A';
      else if (this.shardsCollected >= 1) rank = 'B';

      const lvlData = this.storage.data.levels[this.currentLevelId];
      lvlData.completed = true;
      lvlData.bestScore = Math.max(lvlData.bestScore, finalScore);
      lvlData.shards = Math.max(lvlData.shards, this.shardsCollected);
      if (lvlData.bestTime === null || this.levelTime < lvlData.bestTime) {
        lvlData.bestTime = this.levelTime;
      }
      const rankOrder = { '-': 0, 'C': 1, 'B': 2, 'A': 3, 'S': 4 };
      if (rankOrder[rank] > rankOrder[lvlData.rank || '-']) {
        lvlData.rank = rank;
      }

      if (this.currentLevelId < LEVELS.length) {
        this.storage.data.unlockedLevel = Math.max(this.storage.data.unlockedLevel, this.currentLevelId + 1);
      }
      this.storage.save();

      if (this.currentLevelId === 1) this.unlockAchievement('novice_clear');
      if (this.currentLevelId === 2) this.unlockAchievement('twin_master');
      if (this.currentLevelId === 3) this.unlockAchievement('clockwork_clear');
      if (rank === 'S') this.unlockAchievement('pacifist_puzzle');
      if (this.levelTime < 45) this.unlockAchievement('speed_caster');

      document.getElementById('hud-overlay').classList.add('hidden');
      document.getElementById('vic-time').textContent = this.formatTime(this.levelTime);
      document.getElementById('vic-shards').textContent = `${this.shardsCollected} / 3`;
      document.getElementById('vic-casts').textContent = this.castsCount;
      document.getElementById('vic-score').textContent = finalScore.toLocaleString();
      document.getElementById('vic-rank').textContent = rank;

      const nextBtn = document.getElementById('vic-btn-next');
      if (this.currentLevelId >= LEVELS.length) {
        document.getElementById('victory-subtitle').textContent = 'GRAND SANCTUM LIBERATED';
        document.getElementById('victory-title').textContent = 'ARCANE MASTER';
        nextBtn.textContent = 'PLAY CHAPTER I';
      } else {
        document.getElementById('victory-subtitle').textContent = `${this.level.chapter} CLEARED`;
        document.getElementById('victory-title').textContent = 'CHAPTER COMPLETE';
        nextBtn.textContent = 'NEXT CHAPTER';
      }

      document.getElementById('screen-victory').classList.remove('hidden');
      this.refreshMenuUI();
    }

    triggerGameOver(reason) {
      this.state = 'GAMEOVER';
      document.getElementById('hud-overlay').classList.add('hidden');
      document.getElementById('gameover-reason').textContent = reason || 'Your physical form unraveled within the shifting sanctum.';
      document.getElementById('screen-gameover').classList.remove('hidden');
    }

    unlockAchievement(id) {
      if (this.storage.data.achievements[id]) return;
      const def = ACHIEVEMENTS_DEF.find((a) => a.id === id);
      if (!def) return;

      this.storage.data.achievements[id] = true;
      this.storage.save();
      this.refreshMenuUI();

      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      toast.className = 'achievement-toast arcane-panel rounded-2xl px-4 py-3 border-amber-400/70 flex items-center gap-3 shadow-xl';
      toast.innerHTML = `
        <div class="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-300 font-bold">★</div>
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-400">Arcane Feat Unlocked</div>
          <div class="text-xs font-bold text-white">${def.title}</div>
        </div>
      `;
      container.appendChild(toast);
      setTimeout(() => toast.remove(), 4400);
    }

    formatTime(sec) {
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      const tenths = Math.floor((sec * 10) % 10);
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${tenths}`;
    }

    updateHUD() {
      if (!this.player) return;
      const heartsEl = document.getElementById('hud-hearts');
      let heartsHtml = '';
      for (let i = 0; i < this.player.maxHp; i++) {
        const active = i < this.player.hp;
        heartsHtml += `<svg class="w-5 h-5 ${active ? 'text-rose-500 drop-shadow-[0_0_6px_rgba(244,63,94,0.8)]' : 'text-slate-700'}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
      }
      heartsEl.innerHTML = heartsHtml;

      const manaPct = Math.round((this.player.mana / this.player.maxMana) * 100);
      document.getElementById('hud-mana-bar').style.width = `${manaPct}%`;
      document.getElementById('hud-mana-text').textContent = `${manaPct}%`;
      document.getElementById('hud-shards').textContent = `${this.shardsCollected}/3`;
      document.getElementById('hud-score').textContent = String(this.score).padStart(5, '0');
      document.getElementById('hud-timer').textContent = this.formatTime(this.levelTime);
    }

    render() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      const theme = this.level ? this.level.theme : 'sanctum';
      this.renderer.renderBackground(ctx, this.width, this.height, this.camera.x, this.camera.y, this.worldTime, theme);

      if (!this.level) return;

      ctx.save();
      const shakeX = this.camera.shake > 0 ? (Math.random() - 0.5) * this.camera.shake * 2 : 0;
      const shakeY = this.camera.shake > 0 ? (Math.random() - 0.5) * this.camera.shake * 2 : 0;
      ctx.translate(-Math.round(this.camera.x + shakeX), -Math.round(this.camera.y + shakeY));

      if (this.level.tutorials) {
        for (const tut of this.level.tutorials) {
          ctx.save();
          ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
          ctx.strokeStyle = 'rgba(167, 139, 250, 0.45)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(tut.x - 165, tut.y - 44, 330, 64, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#c4b5fd';
          ctx.font = 'bold 11px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(tut.title, tut.x, tut.y - 23);

          ctx.fillStyle = '#e2e8f0';
          ctx.font = '12px Inter, sans-serif';
          ctx.fillText(tut.text, tut.x, tut.y - 4);
          ctx.restore();
        }
      }

      for (const p of this.level.platforms) {
        this.renderer.renderPlatform(ctx, p, this.worldTime);
      }

      if (this.level.conduits) {
        for (const c of this.level.conduits) {
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(this.worldTime * 1.5);
          ctx.fillStyle = c.active ? '#fbbf24' : 'rgba(148, 163, 184, 0.35)';
          ctx.shadowColor = c.active ? '#f59e0b' : 'transparent';
          ctx.shadowBlur = c.active ? 18 : 0;
          ctx.fillRect(-12, -12, 24, 24);
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 2;
          ctx.strokeRect(-12, -12, 24, 24);
          ctx.restore();
        }
      }

      this.renderer.renderPortal(ctx, this.level.portal, this.worldTime);

      if (this.level.shards) {
        for (const s of this.level.shards) {
          const floatY = s.y + Math.sin(this.worldTime * 3.5 + s.x) * 6;
          ctx.save();
          ctx.translate(s.x, floatY);
          ctx.fillStyle = '#fbbf24';
          ctx.shadowColor = '#f59e0b';
          ctx.shadowBlur = 16;
          ctx.beginPath();
          ctx.moveTo(0, -14);
          ctx.lineTo(10, 0);
          ctx.lineTo(0, 14);
          ctx.lineTo(-10, 0);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = '#fef9c3';
          ctx.beginPath();
          ctx.moveTo(0, -7);
          ctx.lineTo(5, 0);
          ctx.lineTo(0, 7);
          ctx.lineTo(-5, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }

      if (this.level.hazards) {
        for (const h of this.level.hazards) {
          if (h.type === 'geyser') {
            ctx.save();
            ctx.fillStyle = '#7c2d12';
            ctx.fillRect(h.x - 18, h.y - 10, 36, 10);
            if (h.active) {
              const flameGrad = ctx.createLinearGradient(h.x, h.y, h.x, h.y - h.height);
              flameGrad.addColorStop(0, '#fef08a');
              flameGrad.addColorStop(0.4, '#f97316');
              flameGrad.addColorStop(1, 'rgba(220, 38, 38, 0.1)');
              ctx.fillStyle = flameGrad;
              ctx.fillRect(h.x - 15, h.y - h.height, 30, h.height);
            } else {
              ctx.fillStyle = 'rgba(249, 115, 22, 0.35)';
              ctx.fillRect(h.x - 12, h.y - 18, 24, 8);
            }
            ctx.restore();
          } else if (h.type === 'pendulum' && h.bobX !== undefined) {
            ctx.save();
            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(h.pivotX, h.pivotY);
            ctx.lineTo(h.bobX, h.bobY);
            ctx.stroke();

            ctx.fillStyle = '#e11d48';
            ctx.shadowColor = '#f43f5e';
            ctx.shadowBlur = 14;
            ctx.beginPath();
            ctx.arc(h.bobX, h.bobY, 22, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#fda4af';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      if (this.level.enemies) {
        for (const e of this.level.enemies) {
          if (!e.alive) continue;
          ctx.save();
          if (e.type === 'sentinel') {
            const hoverY = e.y + Math.sin(this.worldTime * 5 + e.x) * 5;
            ctx.fillStyle = '#312e81';
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 2.5;
            ctx.shadowColor = '#38bdf8';
            ctx.shadowBlur = 14;
            ctx.beginPath();
            ctx.arc(e.x, hoverY, 18, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#f43f5e';
            ctx.beginPath();
            ctx.arc(e.x + e.dir * 6, hoverY, 6, 0, Math.PI * 2);
            ctx.fill();
          } else if (e.type === 'golem') {
            ctx.fillStyle = '#1e1b4b';
            ctx.strokeStyle = '#a855f7';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.roundRect(e.x - 20, e.y, 40, 56, 8);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#f43f5e';
            ctx.shadowColor = '#f43f5e';
            ctx.shadowBlur = 10;
            ctx.fillRect(e.x - 10 + e.dir * 4, e.y + 14, 16, 6);
          }
          ctx.restore();
        }
      }

      if (this.level.boss && this.level.boss.hp > 0) {
        const b = this.level.boss;
        ctx.save();
        if (b.invulnTimer > 0 && Math.floor(b.invulnTimer * 15) % 2 === 0) {
          ctx.globalAlpha = 0.5;
        }
        const bx = b.x + b.w / 2;
        const by = b.y + b.h / 2;

        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 3;
        ctx.shadowColor = '#f43f5e';
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.arc(bx, by, 72 + Math.sin(this.worldTime * 4) * 4, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#1e1b4b';
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, b.h, 16);
        ctx.fill();
        ctx.strokeStyle = '#c084fc';
        ctx.stroke();

        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(bx, by - 10, 16, 0, Math.PI * 2);
        ctx.fill();

        const barW = 120;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(bx - barW / 2, b.y - 32, barW, 10);
        ctx.fillStyle = '#f43f5e';
        ctx.fillRect(bx - barW / 2 + 2, b.y - 30, (barW - 4) * (b.hp / b.maxHp), 6);
        ctx.restore();
      }

      for (const proj of this.projectiles) proj.render(ctx);
      this.particles.render(ctx);

      if (this.player) this.player.render(ctx);

      ctx.restore();
    }

    loop(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
      this.lastFrameTime = now;

      this.update(dt);
      this.render();

      requestAnimationFrame((t) => this.loop(t));
    }

    hideAllOverlays() {
      ['screen-login', 'screen-menu', 'screen-levels', 'screen-achievements', 'screen-settings', 'screen-credits', 'screen-pause', 'screen-victory', 'screen-gameover', 'hud-overlay'].forEach((id) => {
        document.getElementById(id).classList.add('hidden');
      });
    }

    refreshMenuUI() {
      const prof = this.storage.data.profile || { name: 'Archmage', title: 'Phase Walker', crest: 'phase' };
      const cfg = CREST_CONFIG[prof.crest] || CREST_CONFIG.phase;
      const unlocked = this.storage.data.unlockedLevel;

      // Update Welcome Board
      document.getElementById('welcome-player-name').textContent = prof.name || 'Archmage';
      document.getElementById('welcome-player-title').textContent = prof.title || cfg.defaultTitle;
      const crestIconEl = document.getElementById('welcome-crest-icon');
      crestIconEl.textContent = cfg.symbol;
      crestIconEl.className = `w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl font-bold shrink-0 border-2 ${cfg.orbClass}`;

      const totalShards = Object.values(this.storage.data.levels).reduce((sum, l) => sum + (l.shards || 0), 0);
      document.getElementById('welcome-total-shards').textContent = `${totalShards}/12 Shards`;
      document.getElementById('welcome-prophecy-text').textContent = PROPHECIES[(unlocked - 1) % PROPHECIES.length];

      document.getElementById('menu-continue-badge').textContent = `LVL ${unlocked}`;
      const achCount = Object.keys(this.storage.data.achievements).length;
      document.getElementById('menu-ach-count').textContent = `(${achCount}/${ACHIEVEMENTS_DEF.length})`;

      // Build Level Select Cards
      const grid = document.getElementById('level-cards-grid');
      grid.innerHTML = '';
      LEVELS.forEach((lvl) => {
        const isUnlocked = lvl.id <= unlocked;
        const stats = this.storage.data.levels[lvl.id];
        const card = document.createElement('div');
        card.className = `rounded-2xl p-4 border ${isUnlocked ? 'bg-slate-900/80 border-purple-500/40 hover:border-amber-400 cursor-pointer' : 'bg-slate-950/60 border-slate-800 opacity-55'} transition-all`;
        card.innerHTML = `
          <div class="flex justify-between items-start mb-2">
            <span class="text-[10px] font-bold uppercase tracking-widest text-purple-400">${lvl.chapter}</span>
            <span class="font-display font-black text-lg ${stats.rank === 'S' ? 'text-amber-300' : 'text-slate-300'}">${isUnlocked ? (stats.rank !== '-' ? 'RANK ' + stats.rank : 'READY') : 'LOCKED'}</span>
          </div>
          <h3 class="font-display font-bold text-lg text-white mb-1">${lvl.title}</h3>
          <p class="text-xs text-slate-400 mb-3">${lvl.subtitle}</p>
          <div class="flex justify-between items-center text-xs font-mono-code text-slate-300 border-t border-slate-800 pt-2">
            <span>Shards: ${stats.shards}/3</span>
            <span>Best: ${stats.bestTime ? this.formatTime(stats.bestTime) : '--:--.-'}</span>
          </div>
        `;
        if (isUnlocked) {
          card.addEventListener('click', () => {
            this.audio.playUiClick();
            this.startLevel(lvl.id);
          });
        }
        grid.appendChild(card);
      });

      // Build Achievements List
      const achList = document.getElementById('achievements-list');
      achList.innerHTML = '';
      ACHIEVEMENTS_DEF.forEach((ach) => {
        const earned = !!this.storage.data.achievements[ach.id];
        const item = document.createElement('div');
        item.className = `rounded-2xl p-3.5 border ${earned ? 'bg-amber-950/25 border-amber-400/50' : 'bg-slate-900/60 border-slate-800 opacity-60'} flex items-start gap-3`;
        item.innerHTML = `
          <div class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${earned ? 'bg-amber-400 text-amber-950 font-bold' : 'bg-slate-800 text-slate-500'}">★</div>
          <div>
            <div class="text-xs font-bold ${earned ? 'text-amber-200' : 'text-slate-300'}">${ach.title}</div>
            <div class="text-[11px] text-slate-400 mt-0.5">${ach.desc}</div>
          </div>
        `;
        achList.appendChild(item);
      });
    }

    bindEvents() {
      window.addEventListener('resize', () => this.resizeCanvas());

      // Login Profile Live Preview & Crest Selection
      document.querySelectorAll('.crest-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.audio.playUiClick();
          this.selectLoginCrest(btn.dataset.crest, true);
        });
      });

      document.getElementById('login-wizard-name').addEventListener('input', () => {
        this.updateLoginPreview();
      });

      document.getElementById('login-wizard-title').addEventListener('change', () => {
        this.audio.playUiClick();
        this.updateLoginPreview();
      });

      document.getElementById('login-btn-submit').addEventListener('click', () => {
        this.submitProfileLogin();
      });

      document.getElementById('login-wizard-name').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') this.submitProfileLogin();
      });

      document.getElementById('btn-edit-profile').addEventListener('click', () => {
        this.audio.playUiClick();
        document.getElementById('screen-menu').classList.add('hidden');
        this.openProfileLogin();
      });

      // Keyboard Controls
      window.addEventListener('keydown', (e) => {
        const activeTag = document.activeElement ? document.activeElement.tagName : '';
        if (activeTag === 'INPUT' || activeTag === 'SELECT') return;

        const code = e.code;
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
          e.preventDefault();
        }
        if (code === 'KeyA' || code === 'ArrowLeft') this.input.left = true;
        if (code === 'KeyD' || code === 'ArrowRight') this.input.right = true;
        if (code === 'KeyW' || code === 'ArrowUp' || code === 'Space') {
          if (!this.input.jumpHeld) this.input.jumpPressed = true;
          this.input.jumpHeld = true;
        }
        if (code === 'Digit1' || code === 'KeyQ') this.selectSpell('phase');
        if (code === 'Digit2' || code === 'KeyE') this.selectSpell('element');
        if (code === 'Digit3' || code === 'KeyR') this.selectSpell('gravity');
        if (code === 'KeyF' || code === 'Enter') {
          if (this.state === 'PLAYING') this.castWizardSwitch();
        }
        if (code === 'Escape' || code === 'KeyP') {
          if (this.state === 'PLAYING') {
            this.state = 'PAUSED';
            document.getElementById('screen-pause').classList.remove('hidden');
          } else if (this.state === 'PAUSED') {
            this.state = 'PLAYING';
            document.getElementById('screen-pause').classList.add('hidden');
          }
        }
      });

      window.addEventListener('keyup', (e) => {
        const code = e.code;
        if (code === 'KeyA' || code === 'ArrowLeft') this.input.left = false;
        if (code === 'KeyD' || code === 'ArrowRight') this.input.right = false;
        if (code === 'KeyW' || code === 'ArrowUp' || code === 'Space') this.input.jumpHeld = false;
      });

      // Mouse Aim & Cast on Canvas
      this.canvas.addEventListener('mousedown', (e) => {
        if (this.state !== 'PLAYING') return;
        if (e.button === 2) {
          const order = ['phase', 'element', 'gravity'];
          const next = order[(order.indexOf(this.player.selectedSpell) + 1) % order.length];
          this.selectSpell(next);
          return;
        }
        const rect = this.canvas.getBoundingClientRect();
        const worldX = e.clientX - rect.left + this.camera.x;
        const worldY = e.clientY - rect.top + this.camera.y;
        this.castWizardSwitch(worldX, worldY);
      });
      this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

      // HUD Spell Buttons
      document.getElementById('spell-btn-1').addEventListener('click', () => { this.audio.playUiClick(); this.selectSpell('phase'); });
      document.getElementById('spell-btn-2').addEventListener('click', () => { this.audio.playUiClick(); this.selectSpell('element'); });
      document.getElementById('spell-btn-3').addEventListener('click', () => { this.audio.playUiClick(); this.selectSpell('gravity'); });
      document.getElementById('spell-btn-cast').addEventListener('click', () => this.castWizardSwitch());

      // HUD Restart & Pause
      document.getElementById('btn-hud-restart').addEventListener('click', () => {
        this.audio.playUiClick();
        this.startLevel(this.currentLevelId);
      });
      document.getElementById('btn-hud-pause').addEventListener('click', () => {
        this.audio.playUiClick();
        if (this.state === 'PLAYING') {
          this.state = 'PAUSED';
          document.getElementById('screen-pause').classList.remove('hidden');
        }
      });

      // Main Menu Buttons
      document.getElementById('menu-btn-play').addEventListener('click', () => {
        this.audio.playUiClick();
        this.startLevel(1);
      });
      document.getElementById('menu-btn-continue').addEventListener('click', () => {
        this.audio.playUiClick();
        this.startLevel(this.storage.data.unlockedLevel);
      });
      document.getElementById('menu-btn-levels').addEventListener('click', () => {
        this.audio.playUiClick();
        this.refreshMenuUI();
        document.getElementById('screen-levels').classList.remove('hidden');
      });
      document.getElementById('menu-btn-achievements').addEventListener('click', () => {
        this.audio.playUiClick();
        this.refreshMenuUI();
        document.getElementById('screen-achievements').classList.remove('hidden');
      });
      document.getElementById('menu-btn-settings').addEventListener('click', () => {
        this.audio.playUiClick();
        document.getElementById('screen-settings').classList.remove('hidden');
      });
      document.getElementById('menu-btn-credits').addEventListener('click', () => {
        this.audio.playUiClick();
        document.getElementById('screen-credits').classList.remove('hidden');
      });

      // Close Modals
      document.querySelectorAll('.btn-close-modal').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.audio.playUiClick();
          btn.closest('[id^="screen-"]').classList.add('hidden');
        });
      });

      // Pause Menu Buttons
      document.getElementById('pause-btn-resume').addEventListener('click', () => {
        this.audio.playUiClick();
        document.getElementById('screen-pause').classList.add('hidden');
        this.state = 'PLAYING';
      });
      document.getElementById('pause-btn-restart').addEventListener('click', () => {
        this.audio.playUiClick();
        this.startLevel(this.currentLevelId);
      });
      document.getElementById('pause-btn-settings').addEventListener('click', () => {
        this.audio.playUiClick();
        document.getElementById('screen-settings').classList.remove('hidden');
      });
      document.getElementById('pause-btn-menu').addEventListener('click', () => {
        this.audio.playUiClick();
        this.state = 'MENU';
        this.hideAllOverlays();
        document.getElementById('screen-menu').classList.remove('hidden');
      });

      // Victory & Game Over Buttons
      document.getElementById('vic-btn-next').addEventListener('click', () => {
        this.audio.playUiClick();
        const nextId = this.currentLevelId < LEVELS.length ? this.currentLevelId + 1 : 1;
        this.startLevel(nextId);
      });
      document.getElementById('vic-btn-replay').addEventListener('click', () => {
        this.audio.playUiClick();
        this.startLevel(this.currentLevelId);
      });
      document.getElementById('vic-btn-menu').addEventListener('click', () => {
        this.audio.playUiClick();
        this.state = 'MENU';
        this.hideAllOverlays();
        document.getElementById('screen-menu').classList.remove('hidden');
      });
      document.getElementById('go-btn-retry').addEventListener('click', () => {
        this.audio.playUiClick();
        this.startLevel(this.currentLevelId);
      });
      document.getElementById('go-btn-menu').addEventListener('click', () => {
        this.audio.playUiClick();
        this.state = 'MENU';
        this.hideAllOverlays();
        document.getElementById('screen-menu').classList.remove('hidden');
      });

      // Settings Controls
      const musicSlider = document.getElementById('setting-music');
      const sfxSlider = document.getElementById('setting-sfx');
      const shakeBtn = document.getElementById('setting-shake');

      musicSlider.value = Math.round(this.storage.data.settings.musicVolume * 100);
      sfxSlider.value = Math.round(this.storage.data.settings.sfxVolume * 100);
      document.getElementById('setting-music-val').textContent = `${musicSlider.value}%`;
      document.getElementById('setting-sfx-val').textContent = `${sfxSlider.value}%`;
      shakeBtn.textContent = this.storage.data.settings.screenShake ? 'ENABLED' : 'DISABLED';

      musicSlider.addEventListener('input', (e) => {
        const val = Number(e.target.value) / 100;
        this.storage.data.settings.musicVolume = val;
        document.getElementById('setting-music-val').textContent = `${e.target.value}%`;
        this.audio.updateVolumes();
        this.storage.save();
      });

      sfxSlider.addEventListener('input', (e) => {
        const val = Number(e.target.value) / 100;
        this.storage.data.settings.sfxVolume = val;
        document.getElementById('setting-sfx-val').textContent = `${e.target.value}%`;
        this.audio.updateVolumes();
        this.storage.save();
      });

      shakeBtn.addEventListener('click', () => {
        this.storage.data.settings.screenShake = !this.storage.data.settings.screenShake;
        shakeBtn.textContent = this.storage.data.settings.screenShake ? 'ENABLED' : 'DISABLED';
        this.audio.playUiClick();
        this.storage.save();
      });

      document.getElementById('setting-fullscreen').addEventListener('click', () => {
        this.audio.playUiClick();
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      });

      document.getElementById('setting-reset-save').addEventListener('click', () => {
        this.storage.reset();
        this.audio.playHurt();
        this.refreshMenuUI();
        this.hideAllOverlays();
        this.openProfileLogin();
      });

      // Touch Controls
      const bindTouch = (id, onDown, onUp) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('touchstart', (e) => { e.preventDefault(); onDown(); }, { passive: false });
        el.addEventListener('touchend', (e) => { e.preventDefault(); if (onUp) onUp(); }, { passive: false });
      };
      bindTouch('touch-left', () => { this.input.left = true; }, () => { this.input.left = false; });
      bindTouch('touch-right', () => { this.input.right = true; }, () => { this.input.right = false; });
      bindTouch('touch-jump', () => { this.input.jumpPressed = true; this.input.jumpHeld = true; }, () => { this.input.jumpHeld = false; });
      bindTouch('touch-cast', () => { this.castWizardSwitch(); });
    }
  }

  window.addEventListener('load', () => {
    window.wizardSwitchGame = new GameEngine();
  });
})();