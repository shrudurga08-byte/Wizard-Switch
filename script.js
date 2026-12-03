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