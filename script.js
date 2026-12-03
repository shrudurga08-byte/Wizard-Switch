/* =========================================================
   1. CREST CONFIGURATIONS + CUSTOM ANIMATED CARTOON AVATARS
   ========================================================= */
const CREST_DATA = {
  "solid-mist": {
    name: "SOLID-MIST",
    code: "ORD // 01-MIST",
    title: "Veil of Solid-Mist",
    subtitle: '"Form is temporary; vapor passes where stone cannot."',
    speed: "88%",
    power: "68%",
    buttonText: "ENTER REALM WITH SOLID-MIST",
    accentHex: "#e2e8f0",
    secondaryHex: "#94a3b8",
    glowHex: "rgba(226, 232, 240, 0.45)",
    moveSpeed: 4.4,
    jumpForce: -11.8,
    manaDrain: 0.35,
    manaRegen: 0.55,
    updraftLift: -0.65,
    cartoonName: "Zephyr, The Cloud-Dreamer",
    cartoonMood: "Drifts half-asleep between silver mist and moonlit crystal.",
    cartoonSVG: `
      <svg viewBox="0 0 140 140" width="124" height="124" xmlns="http://www.w3.org/2000/svg">
        <!-- Soft Moon Halo -->
        <circle cx="70" cy="70" r="54" fill="rgba(226,232,240,0.08)" stroke="#cbd5e1" stroke-dasharray="4 4" stroke-width="1.5"/>
        <!-- Cloud Tail / Vapor Base -->
        <path d="M42 104 Q32 118 52 122 Q70 128 88 122 Q108 118 98 104 Z" fill="#cbd5e1" opacity="0.75"/>
        <!-- Flowing Dream Cloak -->
        <path d="M44 64 L34 106 Q70 116 106 106 L96 64 Z" fill="#475569" stroke="#e2e8f0" stroke-width="2"/>
        <!-- Wizard Head -->
        <circle cx="70" cy="56" r="19" fill="#f8fafc"/>
        <!-- Dreamy Half-Closed Eyes & Blush -->
        <path d="M60 56 Q64 60 68 56" stroke="#0f172a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M73 56 Q77 60 81 56" stroke="#0f172a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <circle cx="58" cy="61" r="3" fill="#94a3b8" opacity="0.6"/>
        <circle cx="82" cy="61" r="3" fill="#94a3b8" opacity="0.6"/>
        <!-- Droopy Cloud Wizard Hat with Crescent Moon -->
        <path d="M44 46 Q70 10 98 44 Q112 46 108 54 Q94 48 86 46 Q68 52 44 46 Z" fill="#94a3b8" stroke="#f8fafc" stroke-width="2"/>
        <circle cx="70" cy="30" r="4" fill="#f8fafc"/>
        <!-- Floating Cloud Wisp Familiar -->
        <g class="cartoon-familiar-orbit">
          <circle cx="114" cy="42" r="10" fill="#e2e8f0" opacity="0.9"/>
          <circle cx="108" cy="45" r="7" fill="#cbd5e1"/>
          <circle cx="120" cy="45" r="7" fill="#cbd5e1"/>
          <circle cx="112" cy="42" r="1.6" fill="#0f172a"/>
          <circle cx="117" cy="42" r="1.6" fill="#0f172a"/>
        </g>
      </svg>
    `,
    topics: [
      { name: "Spectral Condensation", desc: "Shift body density between solid crystal and weightless fog." },
      { name: "Mirage Refraction", desc: "Pass straight through glowing Phase Gates while in Mist state." },
      { name: "Aqueous Drift", desc: "Ride vertical Mist Vents upward when phased into vapor." }
    ]
  },
  "ember-forge": {
    name: "EMBER-FORGE",
    code: "ORD // 02-PYRO",
    title: "Covenant of Ember-Forge",
    subtitle: '"Every sealed gate yields to white-hot ignition."',
    speed: "68%",
    power: "96%",
    buttonText: "ENTER REALM WITH EMBER-FORGE",
    accentHex: "#fb923c",
    secondaryHex: "#ea580c",
    glowHex: "rgba(249, 115, 22, 0.5)",
    moveSpeed: 4.1,
    jumpForce: -11.5,
    manaDrain: 0.52,
    manaRegen: 0.65,
    updraftLift: -0.48,
    cartoonName: "Ignis, The Cinder-Imp",
    cartoonMood: "Fiery chibi pyromancer ready to detonate obsidian runes.",
    cartoonSVG: `
      <svg viewBox="0 0 140 140" width="124" height="124" xmlns="http://www.w3.org/2000/svg">
        <!-- Flame Aura -->
        <path d="M70 14 Q98 42 94 78 Q106 96 70 122 Q34 96 46 78 Q42 42 70 14 Z" fill="rgba(249,115,22,0.22)"/>
        <!-- Heavy Forge Armor Cloak -->
        <polygon points="42,66 98,66 108,114 32,114" fill="#7c2d12" stroke="#fb923c" stroke-width="2.2"/>
        <!-- Cartoon Head -->
        <circle cx="70" cy="58" r="19" fill="#ffedd5"/>
        <!-- Determined Fierce Eyes -->
        <polygon points="57,54 67,58 57,61" fill="#9a3412"/>
        <polygon points="83,54 73,58 83,61" fill="#9a3412"/>
        <!-- Horned Pyromancer Hood -->
        <path d="M46 48 L70 16 L94 48 Z" fill="#ea580c" stroke="#fdba74" stroke-width="2"/>
        <path d="M48 44 Q34 32 42 22 Q50 32 54 40" fill="#fb923c"/>
        <path d="M92 44 Q106 32 98 22 Q90 32 86 40" fill="#fb923c"/>
        <!-- Bouncing Fireball Familiar -->
        <g class="cartoon-familiar-orbit">
          <path d="M114 26 Q125 40 114 52 Q103 40 114 26 Z" fill="#f97316"/>
          <circle cx="114" cy="42" r="7" fill="#fef08a"/>
          <circle cx="111" cy="41" r="1.5" fill="#7c2d12"/>
          <circle cx="117" cy="41" r="1.5" fill="#7c2d12"/>
        </g>
      </svg>
    `,
    topics: [
      { name: "Thermal Detonation", desc: "Activate heavy Arcane Pressure Runes in Solid form." },
      { name: "Cinder Dash", desc: "Leaves burning ember trails while traversing chambers." },
      { name: "Magma Carapace", desc: "High stability against moving arcane platforms." }
    ]
  },
  "aether-pulse": {
    name: "AETHER-PULSE",
    code: "ORD // 03-VOLT",
    title: "Circuit of Aether-Pulse",
    subtitle: '"Strike between heartbeats; vanish before the echo."',
    speed: "98%",
    power: "76%",
    buttonText: "ENTER REALM WITH AETHER-PULSE",
    accentHex: "#22d3ee",
    secondaryHex: "#0891b2",
    glowHex: "rgba(34, 211, 238, 0.5)",
    moveSpeed: 5.4,
    jumpForce: -12.0,
    manaDrain: 0.48,
    manaRegen: 0.85,
    updraftLift: -0.52,
    cartoonName: "Voltix, The Chrono-Kid",
    cartoonMood: "Hyper-charged techno-mage zipping through lightning circuits.",
    cartoonSVG: `
      <svg viewBox="0 0 140 140" width="124" height="124" xmlns="http://www.w3.org/2000/svg">
        <!-- Electric Orbit Ring -->
        <ellipse cx="70" cy="84" rx="46" ry="14" fill="none" stroke="#22d3ee" stroke-width="2" stroke-dasharray="8 5"/>
        <!-- Cyber Tunic -->
        <path d="M46 68 L94 68 L102 112 L38 112 Z" fill="#0e7490" stroke="#67e8f9" stroke-width="2"/>
        <polygon points="70,74 63,90 71,90 66,104 79,86 71,86" fill="#ecfeff"/>
        <!-- Cartoon Head -->
        <circle cx="70" cy="56" r="18" fill="#ecfeff"/>
        <!-- Glowing Cyber Visor -->
        <rect x="53" y="50" width="34" height="10" rx="5" fill="#083344" stroke="#22d3ee" stroke-width="2"/>
        <circle cx="62" cy="55" r="2.5" fill="#22d3ee"/>
        <circle cx="78" cy="55" r="2.5" fill="#22d3ee"/>
        <!-- Spiky Lightning Mage Hat -->
        <polygon points="44,46 70,14 96,46" fill="#06b6d4" stroke="#ecfeff" stroke-width="2"/>
        <!-- Hovering Volt Drone Familiar -->
        <g class="cartoon-familiar-orbit">
          <circle cx="114" cy="40" r="9" fill="#083344" stroke="#22d3ee" stroke-width="2.5"/>
          <circle cx="114" cy="40" r="4" fill="#67e8f9"/>
        </g>
      </svg>
    `,
    topics: [
      { name: "Arcane Velocity", desc: "Superior sprint speed across collapsing chambers." },
      { name: "Capacitor Surge", desc: "Rapidly recharges Phase Energy upon returning to Solid." },
      { name: "Volt Conduit", desc: "Slip cleanly through high-frequency phase barriers." }
    ]
  },
  "verdant-root": {
    name: "VERDANT-ROOT",
    code: "ORD // 04-TERRA",
    title: "Sanctum of Verdant-Root",
    subtitle: '"What the stone forgets, the ancient root remembers."',
    speed: "74%",
    power: "84%",
    buttonText: "ENTER REALM WITH VERDANT-ROOT",
    accentHex: "#6ee7b7",
    secondaryHex: "#10b981",
    glowHex: "rgba(52, 211, 153, 0.45)",
    moveSpeed: 4.3,
    jumpForce: -13.2,
    manaDrain: 0.45,
    manaRegen: 0.60,
    updraftLift: -0.55,
    cartoonName: "Sylva, The Sprout-Druid",
    cartoonMood: "Playful forest spirit leaping across ancient mossy monoliths.",
    cartoonSVG: `
      <svg viewBox="0 0 140 140" width="124" height="124" xmlns="http://www.w3.org/2000/svg">
        <!-- Leaf Aura -->
        <circle cx="70" cy="72" r="50" fill="rgba(52,211,153,0.12)"/>
        <!-- Mossy Cloak -->
        <path d="M44 66 Q70 60 96 66 L104 114 Q70 120 36 114 Z" fill="#065f46" stroke="#6ee7b7" stroke-width="2"/>
        <!-- Cartoon Head -->
        <circle cx="70" cy="56" r="18" fill="#ecfdf5"/>
        <!-- Happy Cheerful Eyes -->
        <circle cx="63" cy="55" r="2.8" fill="#064e3b"/>
        <circle cx="77" cy="55" r="2.8" fill="#064e3b"/>
        <path d="M66 61 Q70 65 74 61" stroke="#064e3b" stroke-width="2" fill="none" stroke-linecap="round"/>
        <!-- Leafy Druid Hood & Sprout -->
        <path d="M46 48 Q70 16 94 48 Z" fill="#10b981" stroke="#a7f3d0" stroke-width="2"/>
        <path d="M70 20 Q60 8 54 16 Q64 22 70 20 Z" fill="#6ee7b7"/>
        <path d="M70 20 Q80 8 86 16 Q76 22 70 20 Z" fill="#34d399"/>
        <!-- Floating Sprout Sprite Familiar -->
        <g class="cartoon-familiar-orbit">
          <circle cx="114" cy="44" r="8" fill="#a7f3d0"/>
          <path d="M114 36 Q110 26 105 31 Q110 36 114 36 Z" fill="#10b981"/>
          <circle cx="111" cy="43" r="1.4" fill="#064e3b"/>
          <circle cx="117" cy="43" r="1.4" fill="#064e3b"/>
        </g>
      </svg>
    `,
    topics: [
      { name: "Canopy Leap", desc: "Enhanced vertical jump reach across elevated ledges." },
      { name: "Monolith Anchor", desc: "Precise air control while switching states mid-leap." },
      { name: "Spore Resonance", desc: "Harmonizes effortlessly with ancient sanctum runes." }
    ]
  }
};

/* =========================================================
   2. NAVIGATION & PLAYER LOGIN SYSTEM
   ========================================================= */
const screens = {
  loginScreen: document.getElementById("loginScreen"),
  startScreen: document.getElementById("startScreen"),
  mapScreen: document.getElementById("mapScreen"),
  playScreen: document.getElementById("playScreen")
};

const navButtons = document.querySelectorAll(".nav-btn[data-nav]");
const navCrestBtn = document.getElementById("navCrestBtn");
const navMapBtn = document.getElementById("navMapBtn");
const navGuideBtn = document.getElementById("navGuideBtn");
const navPlayerBox = document.getElementById("navPlayerBox");
const navPlayerName = document.getElementById("navPlayerName");
const logoutBtn = document.getElementById("logoutBtn");
const welcomeWizardTag = document.getElementById("welcomeWizardTag");

const wizardLoginForm = document.getElementById("wizardLoginForm");
const wizardUsernameInput = document.getElementById("wizardUsername");
const wizardPasscodeInput = document.getElementById("wizardPasscode");
const wizardRankInput = document.getElementById("wizardRank");
const guestLoginBtn = document.getElementById("guestLoginBtn");
const loginError = document.getElementById("loginError");

const guideModal = document.getElementById("guideModal");
const closeGuideBtn = document.getElementById("closeGuideBtn");

let currentPlayer = null;
let unlockedSectorCount = 1;

function switchScreen(targetScreenId) {
  if (targetScreenId !== "playScreen" && gameRunning) {
    gameRunning = false;
    clearInterval(timerIntervalId);
    cancelAnimationFrame(animationFrameId);
  }

  Object.entries(screens).forEach(([id, el]) => {
    if (id === targetScreenId) el.classList.remove("hidden");
    else el.classList.add("hidden");
  });

  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nav === targetScreenId);
  });

  if (targetScreenId === "mapScreen") {
    renderSectorMap();
  }
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.disabled) return;
    switchScreen(btn.dataset.nav);
  });
});

navGuideBtn.addEventListener("click", () => guideModal.classList.remove("hidden"));
closeGuideBtn.addEventListener("click", () => guideModal.classList.add("hidden"));

function completeLogin(username, rank) {
  currentPlayer = { username, rank };
  localStorage.setItem("wizardSwitchUser", JSON.stringify(currentPlayer));

  const savedProgress = Number(localStorage.getItem(`ws_progress_${username}`)) || 1;
  unlockedSectorCount = Math.min(LEVELS.length, Math.max(1, savedProgress));

  navPlayerName.textContent = `${username.toUpperCase()} • ${rank.toUpperCase()}`;
  welcomeWizardTag.textContent = `WELCOME, ${username.toUpperCase()}`;
  navPlayerBox.classList.remove("hidden");
  navCrestBtn.disabled = false;
  navMapBtn.disabled = false;

  switchScreen("startScreen");
}

wizardLoginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const alias = wizardUsernameInput.value.trim();
  const pass = wizardPasscodeInput.value.trim();
  const rank = wizardRankInput.value;

  if (alias.length < 2 || pass.length < 4) {
    loginError.classList.remove("hidden");
    return;
  }

  loginError.classList.add("hidden");
  completeLogin(alias, rank);
});

guestLoginBtn.addEventListener("click", () => {
  completeLogin("GuestMage", "Apprentice Seeker");
});

logoutBtn.addEventListener("click", () => {
  currentPlayer = null;
  localStorage.removeItem("wizardSwitchUser");
  navPlayerBox.classList.add("hidden");
  navCrestBtn.disabled = true;
  navMapBtn.disabled = true;
  wizardPasscodeInput.value = "";
  switchScreen("loginScreen");
});

window.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("wizardSwitchUser");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.username) {
        completeLogin(parsed.username, parsed.rank || "Apprentice Seeker");
      }
    } catch (_) {}
  }
});

/* =========================================================
   3. FRONT PAGE CREST SELECTION & CARTOON STAGE LOGIC
   ========================================================= */
const bodyEl = document.body;
const crestCards = document.querySelectorAll(".crest-card");
const orderCodeEl = document.getElementById("orderCode");
const crestCartoonStage = document.getElementById("crestCartoonStage");
const arcaneTitleEl = document.getElementById("arcaneTitle");
const arcaneSubtitleEl = document.getElementById("arcaneSubtitle");
const topicListEl = document.getElementById("topicList");
const statSpeedEl = document.getElementById("statSpeed");
const statPowerEl = document.getElementById("statPower");
const confirmCrestBtn = document.getElementById("confirmCrestBtn");
const openMapFromCrestBtn = document.getElementById("openMapFromCrestBtn");

let lockedCrest = "solid-mist";

function applyCrestTheme(themeKey) {
  const data = CREST_DATA[themeKey];
  if (!data) return;

  bodyEl.setAttribute("data-crest", themeKey);
  orderCodeEl.textContent = data.code;
  arcaneTitleEl.textContent = data.title;
  arcaneSubtitleEl.textContent = data.subtitle;
  statSpeedEl.style.width = data.speed;
  statPowerEl.style.width = data.power;
  confirmCrestBtn.textContent = data.buttonText;

  // Render Theme-Specific Animated Cartoon Character & Familiar
  crestCartoonStage.innerHTML = `
    <div class="cartoon-svg-wrap">
      ${data.cartoonSVG}
    </div>
    <div class="cartoon-caption-box">
      <span class="cartoon-badge">CREST AVATAR</span>
      <h3 class="cartoon-character-name">${data.cartoonName}</h3>
      <p class="cartoon-character-mood">${data.cartoonMood}</p>
    </div>
  `;

  topicListEl.innerHTML = data.topics
    .map(
      (t) => `
      <li class="topic-item">
        <span class="topic-name">${t.name}</span>
        <span class="topic-value">${t.desc}</span>
      </li>`
    )
    .join("");
}

applyCrestTheme(lockedCrest);

crestCards.forEach((card) => {
  const themeKey = card.dataset.theme;
  card.addEventListener("mouseenter", () => applyCrestTheme(themeKey));
  card.addEventListener("mouseleave", () => applyCrestTheme(lockedCrest));
  card.addEventListener("click", () => {
    lockedCrest = themeKey;
    crestCards.forEach((c) => {
      c.classList.remove("active");
      c.querySelector(".active-indicator").textContent = "SELECT";
    });
    card.classList.add("active");
    card.querySelector(".active-indicator").textContent = "BOUND";
    applyCrestTheme(lockedCrest);
  });
});

openMapFromCrestBtn.addEventListener("click", () => {
  switchScreen("mapScreen");
});

/* =========================================================
   4. LEVEL DESIGNS & SECTOR MAP RENDERING
   ========================================================= */
const LEVELS = [
  {
    name: "SECTOR 01: MIST SANCTUM",
    summary: "Master Solid-to-Mist phase shifting across glowing gates and updraft vents.",
    timeLimit: 120,
    spawn: { x: 70, y: 410 },
    portal: { x: 920, y: 125, w: 44, h: 65 },
    hint: "Press SPACE to turn into MIST and pass through glowing Phase Gates!",
    platforms: [
      { x: 0, y: 490, w: 1024, h: 50 },
      { x: 0, y: 0, w: 1024, h: 24 },
      { x: 0, y: 0, w: 24, h: 540 },
      { x: 1000, y: 0, w: 24, h: 540 },
      { x: 220, y: 390, w: 170, h: 22 },
      { x: 470, y: 310, w: 170, h: 22 },
      { x: 720, y: 200, w: 270, h: 22 }
    ],
    phaseGates: [
      { x: 340, y: 260, w: 20, h: 130 },
      { x: 750, y: 70, w: 20, h: 130 }
    ],
    vents: [
      { x: 645, y: 180, w: 65, h: 310 }
    ],
    spikes: [
      { x: 430, y: 472, w: 140, h: 18 }
    ],
    switches: [],
    lockedDoors: []
  },
  {
    name: "SECTOR 02: ARCANE CONDUIT",
    summary: "Trigger Runic Pressure Switches in Solid state to unlock sealed chamber doors.",
    timeLimit: 150,
    spawn: { x: 65, y: 420 },
    portal: { x: 925, y: 415, w: 44, h: 65 },
    hint: "Stand on the Rune Switch in SOLID state to open the Runic Gate!",
    platforms: [
      { x: 0, y: 490, w: 1024, h: 50 },
      { x: 0, y: 0, w: 1024, h: 24 },
      { x: 0, y: 0, w: 24, h: 540 },
      { x: 1000, y: 0, w: 24, h: 540 },
      { x: 150, y: 380, w: 150, h: 20 },
      { x: 370, y: 290, w: 150, h: 20 },
      { x: 590, y: 210, w: 180, h: 20 },
      { x: 820, y: 310, w: 180, h: 20 }
    ],
    phaseGates: [
      { x: 440, y: 160, w: 20, h: 130 },
      { x: 850, y: 330, w: 20, h: 160 }
    ],
    vents: [
      { x: 80, y: 200, w: 60, h: 290 }
    ],
    spikes: [
      { x: 260, y: 472, w: 220, h: 18 },
      { x: 560, y: 472, w: 180, h: 18 }
    ],
    switches: [
      { id: "sw1", x: 660, y: 196, w: 44, h: 14, activated: false }
    ],
    lockedDoors: [
      { switchId: "sw1", x: 880, y: 330, w: 22, h: 160 }
    ]
  },
  {
    name: "SECTOR 03: CITADEL NEXUS",
    summary: "Ascend the multi-tier Citadel spire combining vents, phase gates, and switches.",
    timeLimit: 180,
    spawn: { x: 60, y: 110 },
    portal: { x: 925, y: 95, w: 44, h: 65 },
    hint: "Combine Mist Vents, Phase Gates & Rune Switches to reach the Citadel Exit!",
    platforms: [
      { x: 0, y: 490, w: 1024, h: 50 },
      { x: 0, y: 0, w: 1024, h: 24 },
      { x: 0, y: 0, w: 24, h: 540 },
      { x: 1000, y: 0, w: 24, h: 540 },
      { x: 24, y: 180, w: 180, h: 20 },
      { x: 270, y: 270, w: 150, h: 20 },
      { x: 160, y: 390, w: 170, h: 20 },
      { x: 510, y: 370, w: 170, h: 20 },
      { x: 780, y: 170, w: 220, h: 20 }
    ],
    phaseGates: [
      { x: 340, y: 140, w: 20, h: 130 },
      { x: 590, y: 240, w: 20, h: 130 },
      { x: 820, y: 24, w: 20, h: 146 }
    ],
    vents: [
      { x: 700, y: 140, w: 70, h: 350 }
    ],
    spikes: [
      { x: 350, y: 472, w: 320, h: 18 },
      { x: 780, y: 472, w: 210, h: 18 }
    ],
    switches: [
      { id: "swA", x: 210, y: 376, w: 44, h: 14, activated: false }
    ],
    lockedDoors: [
      { switchId: "swA", x: 865, y: 24, w: 22, h: 146 }
    ]
  }
];

const sectorCardsGrid = document.getElementById("sectorCardsGrid");

function renderSectorMap() {
  sectorCardsGrid.innerHTML = LEVELS.map((lvl, idx) => {
    const isUnlocked = idx + 1 <= unlockedSectorCount;
    return `
      <div class="sector-card ${isUnlocked ? "" : "locked"}">
        <div>
          <span class="sector-status">${isUnlocked ? "UNLOCKED • READY" : "SEALED SECTOR"}</span>
          <h2 class="sector-card-title">${lvl.name}</h2>
          <p class="sector-card-desc">${lvl.summary}</p>
        </div>
        <button
          class="launch-btn"
          type="button"
          ${isUnlocked ? "" : "disabled"}
          onclick="launchSectorFromMap(${idx})"
        >
          ${isUnlocked ? "DEPLOY TO SECTOR" : "LOCKED"}
        </button>
      </div>
    `;
  }).join("");
}

window.launchSectorFromMap = function (idx) {
  currentLevelIdx = idx;
  switchScreen("playScreen");
  startLevel(currentLevelIdx);
};

/* =========================================================
   5. GAME ENGINE STATE & DOM REFERENCES
   ========================================================= */
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const hudCrestName = document.getElementById("hudCrestName");
const hudLevelTitle = document.getElementById("hudLevelTitle");
const statePill = document.getElementById("statePill");
const manaBarFill = document.getElementById("manaBarFill");
const hudTimer = document.getElementById("hudTimer");

const resultModal = document.getElementById("resultModal");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalPrimaryBtn = document.getElementById("modalPrimaryBtn");
const modalMenuBtn = document.getElementById("modalMenuBtn");

const exitModal = document.getElementById("exitModal");
const exitGameBtn = document.getElementById("exitGameBtn");
const confirmExitYes = document.getElementById("confirmExitYes");
const confirmExitNo = document.getElementById("confirmExitNo");
const restartLevelBtn = document.getElementById("restartLevelBtn");

let currentLevelIdx = 0;
let gameRunning = false;
let gamePaused = false;
let animationFrameId = null;
let timerIntervalId = null;
let timeRemaining = 120;
let frameTick = 0;

let activeLevel = null;
let particles = [];

const keys = { left: false, right: false, up: false };

const player = {
  x: 70,
  y: 410,
  w: 30,
  h: 42,
  vx: 0,
  vy: 0,
  facing: 1,
  grounded: false,
  isMist: false,
  mana: 100
};

confirmCrestBtn.addEventListener("click", () => {
  currentLevelIdx = 0;
  switchScreen("playScreen");
  startLevel(currentLevelIdx);
});

function startLevel(index) {
  const template = LEVELS[index];
  activeLevel = JSON.parse(JSON.stringify(template));

  const crest = CREST_DATA[lockedCrest];
  hudCrestName.textContent = crest.name;
  hudLevelTitle.textContent = activeLevel.name;

  player.x = activeLevel.spawn.x;
  player.y = activeLevel.spawn.y;
  player.vx = 0;
  player.vy = 0;
  player.facing = 1;
  player.grounded = false;
  player.isMist = false;
  player.mana = 100;
  particles = [];

  updateStateHUD();

  timeRemaining = activeLevel.timeLimit;
  updateTimerDisplay();

  resultModal.classList.add("hidden");
  exitModal.classList.add("hidden");

  gameRunning = true;
  gamePaused = false;

  clearInterval(timerIntervalId);
  timerIntervalId = setInterval(() => {
    if (!gameRunning || gamePaused) return;
    timeRemaining--;
    updateTimerDisplay();
    if (timeRemaining <= 0) {
      triggerGameOver("TIME EXPIRED", "The arcane seal collapsed before you escaped.");
    }
  }, 1000);

  cancelAnimationFrame(animationFrameId);
  gameLoop();
}

function toggleWizardState(forceSolid = false) {
  if (!gameRunning || gamePaused) return;

  if (forceSolid || player.isMist) {
    const insideGate = activeLevel.phaseGates.some((g) => rectsOverlap(player, g));
    if (insideGate && !forceSolid) {
      spawnBurst(player.x + player.w / 2, player.y + player.h / 2, "#f87171", 10);
      return;
    }
    player.isMist = false;
  } else {
    if (player.mana < 12) return;
    player.isMist = true;
  }

  const crest = CREST_DATA[lockedCrest];
  spawnBurst(player.x + player.w / 2, player.y + player.h / 2, crest.accentHex, 18);
  updateStateHUD();
}

function updateStateHUD() {
  if (player.isMist) {
    statePill.className = "state-pill mist";
    statePill.innerHTML = "STATE: <strong>MIST (PHASE)</strong> [SPACE]";
  } else {
    statePill.className = "state-pill solid";
    statePill.innerHTML = "STATE: <strong>SOLID</strong> [SPACE]";
  }
}

function updateTimerDisplay() {
  const mins = String(Math.floor(timeRemaining / 60)).padStart(2, "0");
  const secs = String(timeRemaining % 60).padStart(2, "0");
  hudTimer.textContent = `${mins}:${secs}`;
}

/* =========================================================
   6. KEYBOARD & BUTTON CONTROLS
   ========================================================= */
window.addEventListener("keydown", (e) => {
  if (screens.playScreen.classList.contains("hidden")) return;

  if (e.code === "ArrowLeft" || e.code === "KeyA") {
    keys.left = true;
    player.facing = -1;
  }
  if (e.code === "ArrowRight" || e.code === "KeyD") {
    keys.right = true;
    player.facing = 1;
  }
  if (e.code === "ArrowUp" || e.code === "KeyW") {
    keys.up = true;
    if (player.grounded && gameRunning && !gamePaused) {
      player.vy = CREST_DATA[lockedCrest].jumpForce;
      player.grounded = false;
    }
  }
  if (e.code === "Space" || e.code === "ShiftLeft" || e.code === "ShiftRight") {
    e.preventDefault();
    toggleWizardState();
  }
  if (e.code === "KeyR" && gameRunning && !gamePaused) {
    startLevel(currentLevelIdx);
  }
});

window.addEventListener("keyup", (e) => {
  if (e.code === "ArrowLeft" || e.code === "KeyA") keys.left = false;
  if (e.code === "ArrowRight" || e.code === "KeyD") keys.right = false;
  if (e.code === "ArrowUp" || e.code === "KeyW") keys.up = false;
});

restartLevelBtn.addEventListener("click", () => startLevel(currentLevelIdx));

exitGameBtn.addEventListener("click", () => {
  gamePaused = true;
  exitModal.classList.remove("hidden");
});

confirmExitNo.addEventListener("click", () => {
  exitModal.classList.add("hidden");
  gamePaused = false;
});

confirmExitYes.addEventListener("click", () => {
  exitModal.classList.add("hidden");
  switchScreen("mapScreen");
});

modalMenuBtn.addEventListener("click", () => {
  resultModal.classList.add("hidden");
  switchScreen("startScreen");
});

/* =========================================================
   7. PHYSICS, COLLISIONS & GAME LOOP
   ========================================================= */
function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

function getSolidColliders() {
  const solids = [...activeLevel.platforms];
  if (!player.isMist) solids.push(...activeLevel.phaseGates);

  activeLevel.lockedDoors.forEach((door) => {
    const linkedSwitch = activeLevel.switches.find((s) => s.id === door.switchId);
    if (!linkedSwitch || !linkedSwitch.activated) solids.push(door);
  });

  return solids;
}

function updatePhysics() {
  frameTick++;
  const crest = CREST_DATA[lockedCrest];

  if (player.isMist) {
    player.mana -= crest.manaDrain;
    if (player.mana <= 0) {
      player.mana = 0;
      const insideGate = activeLevel.phaseGates.some((g) => rectsOverlap(player, g));
      if (!insideGate) {
        player.isMist = false;
        updateStateHUD();
      }
    }
  } else {
    player.mana = Math.min(100, player.mana + crest.manaRegen);
  }
  manaBarFill.style.width = `${player.mana}%`;

  if (keys.left) player.vx = -crest.moveSpeed;
  else if (keys.right) player.vx = crest.moveSpeed;
  else player.vx *= 0.78;

  let inVent = false;
  if (player.isMist) {
    inVent = activeLevel.vents.some((v) => rectsOverlap(player, v));
  }

  if (inVent) {
    player.vy += crest.updraftLift;
    if (player.vy < -5.8) player.vy = -5.8;
  } else {
    const gravity = player.isMist ? 0.34 : 0.56;
    player.vy += gravity;
    if (player.vy > 12) player.vy = 12;
  }

  const solids = getSolidColliders();

  player.x += player.vx;
  for (const box of solids) {
    if (rectsOverlap(player, box)) {
      if (player.vx > 0) player.x = box.x - player.w;
      else if (player.vx < 0) player.x = box.x + box.w;
      player.vx = 0;
    }
  }

  player.y += player.vy;
  player.grounded = false;
  for (const box of solids) {
    if (rectsOverlap(player, box)) {
      if (player.vy > 0) {
        player.y = box.y - player.h;
        player.vy = 0;
        player.grounded = true;
      } else if (player.vy < 0) {
        player.y = box.y + box.h;
        player.vy = 0;
      }
    }
  }

  if (!player.isMist) {
    activeLevel.switches.forEach((sw) => {
      if (!sw.activated && rectsOverlap(player, sw)) {
        sw.activated = true;
        spawnBurst(sw.x + sw.w / 2, sw.y, crest.accentHex, 24);
      }
    });
  }

  if (!player.isMist) {
    for (const sp of activeLevel.spikes) {
      if (rectsOverlap(player, sp)) {
        spawnBurst(player.x + player.w / 2, player.y + player.h / 2, "#ef4444", 26);
        triggerGameOver("SHATTERED BY SPIKES", "Switch to MIST state [SPACE] to phase safely over floor spikes!");
        return;
      }
    }
  }

  if (Math.random() < (player.isMist ? 0.75 : 0.28)) {
    particles.push({
      x: player.x + player.w / 2 + (Math.random() - 0.5) * 14,
      y: player.y + player.h / 2 + (Math.random() - 0.5) * 20,
      vx: (Math.random() - 0.5) * 0.8,
      vy: player.isMist ? -0.9 : -0.3,
      size: player.isMist ? 4.5 : 2.5,
      alpha: 0.85,
      color: crest.accentHex
    });
  }

  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.alpha -= 0.025;
  });
  particles = particles.filter((p) => p.alpha > 0);

  if (rectsOverlap(player, activeLevel.portal)) {
    handleLevelComplete();
  }
}

function spawnBurst(x, y, color, count) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 1.5 + Math.random() * 3;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 4,
      alpha: 1,
      color
    });
  }
}

function handleLevelComplete() {
  gameRunning = false;
  clearInterval(timerIntervalId);

  if (currentLevelIdx + 2 > unlockedSectorCount && currentLevelIdx + 1 < LEVELS.length) {
    unlockedSectorCount = currentLevelIdx + 2;
    if (currentPlayer) {
      localStorage.setItem(`ws_progress_${currentPlayer.username}`, String(unlockedSectorCount));
    }
  }

  const isLastLevel = currentLevelIdx >= LEVELS.length - 1;
  resultModal.classList.remove("hidden");

  if (isLastLevel) {
    modalTag.textContent = "REALM CONQUERED";
    modalTitle.textContent = `${CREST_DATA[lockedCrest].title} Mastered!`;
    modalDesc.textContent = `Congratulations ${currentPlayer ? currentPlayer.username : "Wizard"}! All sectors cleared.`;
    modalPrimaryBtn.textContent = "PLAY AGAIN FROM SECTOR 01";
    modalPrimaryBtn.onclick = () => {
      currentLevelIdx = 0;
      startLevel(0);
    };
  } else {
    modalTag.textContent = "SECTOR CLEARED";
    modalTitle.textContent = "Arcane Seal Unlocked";
    modalDesc.textContent = `Proceeding to ${LEVELS[currentLevelIdx + 1].name}`;
    modalPrimaryBtn.textContent = "NEXT SECTOR";
    modalPrimaryBtn.onclick = () => {
      currentLevelIdx++;
      startLevel(currentLevelIdx);
    };
  }
}

function triggerGameOver(tag, desc) {
  gameRunning = false;
  clearInterval(timerIntervalId);

  resultModal.classList.remove("hidden");
  modalTag.textContent = tag;
  modalTitle.textContent = "Wizard Form Lost";
  modalDesc.textContent = desc;
  modalPrimaryBtn.textContent = "RETRY SECTOR";
  modalPrimaryBtn.onclick = () => startLevel(currentLevelIdx);
}

/* =========================================================
   8. RENDERING ENGINE (WITH CREST CARTOON CHARACTER & FAMILIAR)
   ========================================================= */
function drawCartoonWizard(crest) {
  const cx = player.x + player.w / 2;
  const bob = Math.sin(frameTick * 0.14) * (player.isMist ? 3 : 1.2);
  const py = player.y + bob;

  ctx.save();
  if (player.isMist) {
    ctx.globalAlpha = 0.56;
    ctx.shadowColor = crest.accentHex;
    ctx.shadowBlur = 22;
  }

  // Cartoon Cloak Body
  ctx.fillStyle = crest.secondaryHex;
  ctx.beginPath();
  ctx.moveTo(player.x + 4, py + 18);
  ctx.lineTo(player.x + player.w - 4, py + 18);
  ctx.lineTo(player.x + player.w + 2, py + player.h);
  ctx.lineTo(player.x - 2, py + player.h);
  ctx.closePath();
  ctx.fill();

  // Chibi Cartoon Head
  ctx.fillStyle = "#f8fafc";
  ctx.beginPath();
  ctx.arc(cx, py + 15, 10, 0, Math.PI * 2);
  ctx.fill();

  // Crest-Specific Cartoon Hat / Accessories
  ctx.fillStyle = crest.accentHex;
  if (lockedCrest === "solid-mist") {
    // Cloud Wizard Hat + Mist Puffs
    ctx.beginPath();
    ctx.moveTo(cx - 13, py + 9);
    ctx.quadraticCurveTo(cx, py - 12, cx + 14, py + 9);
    ctx.closePath();
    ctx.fill();
  } else if (lockedCrest === "ember-forge") {
    // Horned Pyromancer Hood
    ctx.beginPath();
    ctx.moveTo(cx - 12, py + 10);
    ctx.lineTo(cx, py - 10);
    ctx.lineTo(cx + 12, py + 10);
    ctx.closePath();
    ctx.fill();
  } else if (lockedCrest === "aether-pulse") {
    // Cyber Visor + Volt Crest
    ctx.fillRect(cx - 10, py + 11, 20, 5);
    ctx.beginPath();
    ctx.moveTo(cx - 10, py + 8);
    ctx.lineTo(cx, py - 10);
    ctx.lineTo(cx + 10, py + 8);
    ctx.closePath();
    ctx.fill();
  } else if (lockedCrest === "verdant-root") {
    // Forest Druid Hood + Sprout Leaves
    ctx.beginPath();
    ctx.moveTo(cx - 12, py + 10);
    ctx.lineTo(cx, py - 9);
    ctx.lineTo(cx + 12, py + 10);
    ctx.closePath();
    ctx.fill();
  }

  // Expressive Cartoon Eyes (shift slightly toward facing direction)
  const eyeOffset = player.facing * 2;
  ctx.fillStyle = "#060911";
  if (lockedCrest === "solid-mist" && player.isMist) {
    // Dreamy crescent eyes in Mist form
    ctx.strokeStyle = "#060911";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx - 3 + eyeOffset, py + 15, 2.2, 0, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 4 + eyeOffset, py + 15, 2.2, 0, Math.PI);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(cx - 3 + eyeOffset, py + 15, 2, 0, Math.PI * 2);
    ctx.arc(cx + 4 + eyeOffset, py + 15, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Floating Mini Cartoon Familiar Companion
  const famX = cx - player.facing * 20;
  const famY = py + 4 + Math.cos(frameTick * 0.16) * 4;
  ctx.fillStyle = crest.accentHex;
  ctx.beginPath();
  ctx.arc(famX, famY, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#060911";
  ctx.fillRect(famX - 2, famY - 1, 1.5, 1.5);
  ctx.fillRect(famX + 1, famY - 1, 1.5, 1.5);

  ctx.restore();
}

function renderScene() {
  const crest = CREST_DATA[lockedCrest];
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(255, 255, 255, 0.035)";
  ctx.lineWidth = 1;
  for (let gx = 0; gx < canvas.width; gx += 48) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, canvas.height);
    ctx.stroke();
  }
  for (let gy = 0; gy < canvas.height; gy += 48) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(canvas.width, gy);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
  ctx.font = "600 15px Rajdhani, sans-serif";
  ctx.fillText(activeLevel.hint, 40, 48);

  activeLevel.vents.forEach((v) => {
    const grad = ctx.createLinearGradient(0, v.y + v.h, 0, v.y);
    grad.addColorStop(0, crest.glowHex);
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad;
    ctx.fillRect(v.x, v.y, v.w, v.h);

    ctx.strokeStyle = crest.accentHex;
    ctx.setLineDash([6, 6]);
    ctx.strokeRect(v.x, v.y, v.w, v.h);
    ctx.setLineDash([]);
  });

  activeLevel.platforms.forEach((p) => {
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.strokeRect(p.x, p.y, p.w, p.h);
  });

  activeLevel.phaseGates.forEach((g) => {
    ctx.save();
    ctx.globalAlpha = player.isMist ? 0.25 : 0.85;
    ctx.fillStyle = crest.accentHex;
    ctx.fillRect(g.x, g.y, g.w, g.h);
    ctx.strokeStyle = "#ffffff";
    ctx.strokeRect(g.x, g.y, g.w, g.h);
    ctx.restore();
  });

  activeLevel.switches.forEach((sw) => {
    ctx.fillStyle = sw.activated ? "#4ade80" : "#f59e0b";
    ctx.fillRect(sw.x, sw.y, sw.w, sw.h);
  });

  activeLevel.lockedDoors.forEach((door) => {
    const linked = activeLevel.switches.find((s) => s.id === door.switchId);
    if (!linked || !linked.activated) {
      ctx.fillStyle = "#991b1b";
      ctx.fillRect(door.x, door.y, door.w, door.h);
      ctx.strokeStyle = "#fca5a5";
      ctx.strokeRect(door.x, door.y, door.w, door.h);
    }
  });

  activeLevel.spikes.forEach((sp) => {
    ctx.fillStyle = "#ef4444";
    const spikeCount = Math.floor(sp.w / 16);
    for (let i = 0; i < spikeCount; i++) {
      const sx = sp.x + i * 16;
      ctx.beginPath();
      ctx.moveTo(sx, sp.y + sp.h);
      ctx.lineTo(sx + 8, sp.y);
      ctx.lineTo(sx + 16, sp.y + sp.h);
      ctx.closePath();
      ctx.fill();
    }
  });

  const port = activeLevel.portal;
  ctx.save();
  ctx.shadowColor = crest.accentHex;
  ctx.shadowBlur = 22;
  ctx.strokeStyle = crest.accentHex;
  ctx.lineWidth = 3;
  ctx.strokeRect(port.x, port.y, port.w, port.h);
  ctx.fillStyle = crest.glowHex;
  ctx.fillRect(port.x + 5, port.y + 5, port.w - 10, port.h - 10);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 12px Rajdhani, sans-serif";
  ctx.fillText("EXIT", port.x + 11, port.y + 37);
  ctx.restore();

  particles.forEach((p) => {
    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  drawCartoonWizard(crest);
}

function gameLoop() {
  if (!gameRunning) return;
  if (!gamePaused) {
    updatePhysics();
    renderScene();
  }
  animationFrameId = requestAnimationFrame(gameLoop);
}