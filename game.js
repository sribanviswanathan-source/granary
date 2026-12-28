"use strict";

/**
 * G1268 – Granary Archimedes
 * Main menu screen with animated agricultural scenery (grain silos, water pipes,
 * wooden platforms, windmill, and swaying wheat) plus interactive menu controls.
 */

const GAME_CONFIG = Object.freeze({
  TITLE: "GRANARY ARCHIMEDES",
  SUBTITLE: "The Ultimate Water Transportation Puzzle",
  WIDTH: 1200,
  HEIGHT: 700,
  MAX_DELTA_SECONDS: 0.05,
  COLORS: Object.freeze({
    SKY_TOP: "#0f1116",
    SKY_MID: "#1d1a14",
    SKY_BOTTOM: "#2d2215",
    HORIZON_GLOW: "rgba(229, 185, 92, 0.18)",
    HILL_FAR: "#1b1812",
    HILL_NEAR: "#241d13",
    SOIL_TOP: "#261b11",
    SOIL_BOTTOM: "#120c08",
    SILO_DARK: "#3f382f",
    SILO_MID: "#6b5f50",
    SILO_LIGHT: "#9c8d79",
    SILO_ROOF: "#543f2c",
    WOOD_DARK: "#3b2716",
    WOOD_MID: "#5e3e22",
    WOOD_LIGHT: "#825a34",
    PIPE_DARK: "#26363d",
    PIPE_MID: "#3c5863",
    PIPE_HIGHLIGHT: "#6e93a0",
    WATER_DEEP: "#1f6f8f",
    WATER_BRIGHT: "#56c7eb",
    WHEAT_DARK: "#8a6726",
    WHEAT_LIGHT: "#d9b052",
  }),
});

const state = {
  canvas: null,
  ctx: null,
  isRunning: false,
  rafId: null,
  lastTimestamp: 0,
  elapsedTime: 0,
  screen: "menu", // "menu" | "playing"
  soundEnabled: true,
  audioCtx: null,
  dom: {},
  particles: [],
  stars: [],
};

/**
 * Generates static background stars and floating golden chaff particles.
 */
function initDecorData() {
  state.stars = [
    { x: 110, y: 68, r: 1.4, phase: 0.2 },
    { x: 245, y: 42, r: 1.1, phase: 1.1 },
    { x: 390, y: 88, r: 1.5, phase: 2.3 },
    { x: 520, y: 52, r: 1.0, phase: 0.7 },
    { x: 650, y: 74, r: 1.3, phase: 1.9 },
    { x: 780, y: 40, r: 1.6, phase: 2.8 },
    { x: 920, y: 82, r: 1.2, phase: 0.4 },
    { x: 1080, y: 58, r: 1.4, phase: 1.6 },
    { x: 1140, y: 120, r: 1.0, phase: 2.1 },
    { x: 65, y: 132, r: 1.2, phase: 3.0 },
  ];

  state.particles = [];
  for (let i = 0; i < 24; i += 1) {
    state.particles.push({
      x: (i * 53) % GAME_CONFIG.WIDTH,
      y: 120 + ((i * 37) % 440),
      vx: 8 + (i % 5) * 4,
      vy: -3 + (i % 3) * 2,
      r: 1.2 + (i % 3) * 0.7,
      alpha: 0.16 + (i % 4) * 0.08,
    });
  }
}

/**
 * Plays a lightweight UI click chime via Web Audio API when sound is enabled.
 * @param {number} frequency
 */
function playUiTone(frequency = 520) {
  if (!state.soundEnabled) {
    return;
  }
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      return;
    }
    if (!state.audioCtx) {
      state.audioCtx = new AudioContextClass();
    }
    if (state.audioCtx.state === "suspended") {
      state.audioCtx.resume().catch(() => {});
    }
    const osc = state.audioCtx.createOscillator();
    const gain = state.audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(frequency, state.audioCtx.currentTime);
    gain.gain.setValueAtTime(0.06, state.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, state.audioCtx.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(state.audioCtx.destination);
    osc.start();
    osc.stop(state.audioCtx.currentTime + 0.15);
  } catch (err) {
    console.warn("Audio feedback unavailable:", err);
  }
}

/**
 * Binds DOM buttons for the main menu and instructions modal.
 */
function initMenuUI() {
  state.dom = {
    mainMenu: document.getElementById("mainMenu"),
    playBtn: document.getElementById("playBtn"),
    instructionsBtn: document.getElementById("instructionsBtn"),
    soundBtn: document.getElementById("soundBtn"),
    soundIcon: document.getElementById("soundIcon"),
    soundLabel: document.getElementById("soundLabel"),
    instructionsModal: document.getElementById("instructionsModal"),
    closeInstructionsBtn: document.getElementById("closeInstructionsBtn"),
    backToMenuBtn: document.getElementById("backToMenuBtn"),
  };

  if (state.dom.playBtn) {
    state.dom.playBtn.addEventListener("click", handlePlayClick);
  }
  if (state.dom.instructionsBtn) {
    state.dom.instructionsBtn.addEventListener("click", handleInstructionsOpen);
  }
  if (state.dom.closeInstructionsBtn) {
    state.dom.closeInstructionsBtn.addEventListener("click", handleInstructionsClose);
  }
  if (state.dom.soundBtn) {
    state.dom.soundBtn.addEventListener("click", handleSoundToggle);
  }
  if (state.dom.backToMenuBtn) {
    state.dom.backToMenuBtn.addEventListener("click", handleBackToMenu);
  }
  if (state.dom.instructionsModal) {
    state.dom.instructionsModal.addEventListener("click", (event) => {
      if (event.target === state.dom.instructionsModal) {
        handleInstructionsClose();
      }
    });
  }
}

function handlePlayClick() {
  playUiTone(620);
  state.screen = "playing";
  if (state.dom.mainMenu) {
    state.dom.mainMenu.classList.add("hidden");
  }
  if (state.dom.instructionsModal) {
    state.dom.instructionsModal.classList.add("hidden");
  }
  if (state.dom.backToMenuBtn) {
    state.dom.backToMenuBtn.classList.remove("hidden");
  }
}

function handleBackToMenu() {
  playUiTone(440);
  state.screen = "menu";
  if (state.dom.mainMenu) {
    state.dom.mainMenu.classList.remove("hidden");
  }
  if (state.dom.backToMenuBtn) {
    state.dom.backToMenuBtn.classList.add("hidden");
  }
}

function handleInstructionsOpen() {
  playUiTone(520);
  if (state.dom.instructionsModal) {
    state.dom.instructionsModal.classList.remove("hidden");
  }
}

function handleInstructionsClose() {
  playUiTone(420);
  if (state.dom.instructionsModal) {
    state.dom.instructionsModal.classList.add("hidden");
  }
}

function handleSoundToggle() {
  state.soundEnabled = !state.soundEnabled;
  if (state.soundEnabled) {
    playUiTone(560);
  }
  if (state.dom.soundBtn) {
    state.dom.soundBtn.setAttribute("aria-pressed", String(state.soundEnabled));
  }
  if (state.dom.soundLabel) {
    state.dom.soundLabel.textContent = state.soundEnabled ? "Sound: ON" : "Sound: OFF";
  }
  if (state.dom.soundIcon) {
    state.dom.soundIcon.innerHTML = state.soundEnabled ? "&#128266;" : "&#128263;";
  }
}

/**
 * Initializes the canvas context, menu UI, and main rendering loop.
 */
function initGame() {
  const canvas = document.getElementById("gameCanvas");
  if (!(canvas instanceof HTMLCanvasElement)) {
    console.error("Failed to initialize: #gameCanvas element not found.");
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    console.error("Failed to initialize: 2D canvas context unavailable.");
    return;
  }

  canvas.width = GAME_CONFIG.WIDTH;
  canvas.height = GAME_CONFIG.HEIGHT;

  state.canvas = canvas;
  state.ctx = ctx;
  state.isRunning = true;
  state.lastTimestamp = performance.now();

  initDecorData();
  initMenuUI();
  handleResize();
  window.addEventListener("resize", handleResize);

  state.rafId = requestAnimationFrame(gameLoop);
}

/**
 * Keeps the logical coordinate space locked at 1200x700.
 */
function handleResize() {
  if (!state.canvas) {
    return;
  }
  if (state.canvas.width !== GAME_CONFIG.WIDTH || state.canvas.height !== GAME_CONFIG.HEIGHT) {
    state.canvas.width = GAME_CONFIG.WIDTH;
    state.canvas.height = GAME_CONFIG.HEIGHT;
  }
}

/**
 * Main frame loop driven by requestAnimationFrame.
 * @param {number} timestamp
 */
function gameLoop(timestamp) {
  if (!state.isRunning) {
    return;
  }

  const rawDelta = (timestamp - state.lastTimestamp) / 1000;
  const deltaTime = Math.min(Math.max(rawDelta, 0), GAME_CONFIG.MAX_DELTA_SECONDS);
  state.lastTimestamp = timestamp;
  state.elapsedTime += deltaTime;

  update(deltaTime);
  render(state.ctx);

  state.rafId = requestAnimationFrame(gameLoop);
}

/**
 * Updates ambient background animations.
 * @param {number} deltaTime
 */
function update(deltaTime) {
  const { WIDTH, HEIGHT } = GAME_CONFIG;
  for (let i = 0; i < state.particles.length; i += 1) {
    const p = state.particles[i];
    p.x += p.vx * deltaTime;
    p.y += (p.vy + Math.sin(state.elapsedTime * 0.9 + i) * 4) * deltaTime;
    if (p.x > WIDTH + 10) {
      p.x = -10;
    }
    if (p.y < 60) {
      p.y = HEIGHT * 0.72;
    } else if (p.y > HEIGHT * 0.85) {
      p.y = 110;
    }
  }
}

/**
 * Renders the active scene.
 * @param {CanvasRenderingContext2D} ctx
 */
function render(ctx) {
  const { WIDTH, HEIGHT } = GAME_CONFIG;
  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  drawSkyAndHills(ctx, WIDTH, HEIGHT);
  drawWindmill(ctx, 1020, 415);
  drawGrainSilo(ctx, 88, 225, 118, 305, true);
  drawGrainSilo(ctx, 212, 285, 86, 245, false);
  drawGrainSilo(ctx, 995, 250, 124, 280, true);
  drawWaterPipes(ctx);
  drawGroundAndFurrows(ctx, WIDTH, HEIGHT);
  drawWoodenPlatform(ctx, 48, 522, 275, 22, 58);
  drawWoodenPlatform(ctx, 890, 522, 265, 22, 58);
  drawAgriculturalDecor(ctx, WIDTH, HEIGHT);
  drawAmbientParticles(ctx);

  if (state.screen === "playing") {
    drawPlayingPlaceholder(ctx, WIDTH, HEIGHT);
  }
}

function drawSkyAndHills(ctx, width, height) {
  const { COLORS } = GAME_CONFIG;
  const horizonY = Math.round(height * 0.72);

  // Twilight sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGrad.addColorStop(0, COLORS.SKY_TOP);
  skyGrad.addColorStop(0.55, COLORS.SKY_MID);
  skyGrad.addColorStop(1, COLORS.SKY_BOTTOM);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, horizonY);

  // Soft harvest moon glow behind menu center
  const glowGrad = ctx.createRadialGradient(width * 0.5, horizonY - 40, 30, width * 0.5, horizonY - 40, 520);
  glowGrad.addColorStop(0, COLORS.HORIZON_GLOW);
  glowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glowGrad;
  ctx.fillRect(0, 0, width, horizonY);

  // Twinkling stars
  for (let i = 0; i < state.stars.length; i += 1) {
    const s = state.stars[i];
    const alpha = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(state.elapsedTime * 1.4 + s.phase));
    ctx.fillStyle = `rgba(255, 238, 195, ${alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Far rolling hill
  ctx.fillStyle = COLORS.HILL_FAR;
  ctx.beginPath();
  ctx.moveTo(0, horizonY);
  ctx.quadraticCurveTo(260, horizonY - 95, 560, horizonY - 38);
  ctx.quadraticCurveTo(860, horizonY + 18, width, horizonY - 82);
  ctx.lineTo(width, horizonY + 40);
  ctx.lineTo(0, horizonY + 40);
  ctx.closePath();
  ctx.fill();

  // Near rolling hill
  ctx.fillStyle = COLORS.HILL_NEAR;
  ctx.beginPath();
  ctx.moveTo(0, horizonY + 10);
  ctx.quadraticCurveTo(320, horizonY - 48, 620, horizonY - 12);
  ctx.quadraticCurveTo(940, horizonY - 56, width, horizonY - 18);
  ctx.lineTo(width, horizonY + 60);
  ctx.lineTo(0, horizonY + 60);
  ctx.closePath();
  ctx.fill();
}

function drawWindmill(ctx, x, y) {
  ctx.save();
  // Tower silhouette
  ctx.fillStyle = "#2b2219";
  ctx.beginPath();
  ctx.moveTo(x - 18, y + 120);
  ctx.lineTo(x - 7, y);
  ctx.lineTo(x + 7, y);
  ctx.lineTo(x + 18, y + 120);
  ctx.closePath();
  ctx.fill();

  // Rotating blades
  ctx.translate(x, y);
  ctx.rotate(state.elapsedTime * 0.28);
  ctx.strokeStyle = "#4d3c2b";
  ctx.fillStyle = "rgba(180, 145, 92, 0.22)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i += 1) {
    ctx.rotate(Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -68);
    ctx.stroke();
    ctx.fillRect(3, -64, 14, 44);
  }
  ctx.fillStyle = "#6e5638";
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawGrainSilo(ctx, x, y, w, h, hasWindow) {
  const { COLORS } = GAME_CONFIG;
  const radius = w * 0.5;

  ctx.save();
  // Silo cylindrical body
  const bodyGrad = ctx.createLinearGradient(x, 0, x + w, 0);
  bodyGrad.addColorStop(0, COLORS.SILO_DARK);
  bodyGrad.addColorStop(0.32, COLORS.SILO_LIGHT);
  bodyGrad.addColorStop(0.68, COLORS.SILO_MID);
  bodyGrad.addColorStop(1, COLORS.SILO_DARK);
  ctx.fillStyle = bodyGrad;
  ctx.fillRect(x, y, w, h);

  // Horizontal metal hoops
  ctx.strokeStyle = "rgba(25, 19, 13, 0.55)";
  ctx.lineWidth = 2.5;
  for (let by = y + 32; by < y + h; by += 38) {
    ctx.beginPath();
    ctx.moveTo(x, by);
    ctx.lineTo(x + w, by);
    ctx.stroke();
  }

  // Side ladder
  ctx.strokeStyle = "rgba(35, 27, 20, 0.72)";
  ctx.lineWidth = 2;
  const lx = x + w - 18;
  ctx.beginPath();
  ctx.moveTo(lx, y + 18);
  ctx.lineTo(lx, y + h - 8);
  ctx.moveTo(lx + 10, y + 18);
  ctx.lineTo(lx + 10, y + h - 8);
  for (let ry = y + 26; ry < y + h - 10; ry += 16) {
    ctx.moveTo(lx, ry);
    ctx.lineTo(lx + 10, ry);
  }
  ctx.stroke();

  // Domed roof
  const roofGrad = ctx.createLinearGradient(x, y - radius * 0.65, x + w, y);
  roofGrad.addColorStop(0, "#3a2a1c");
  roofGrad.addColorStop(0.45, "#785c3f");
  roofGrad.addColorStop(1, COLORS.SILO_ROOF);
  ctx.fillStyle = roofGrad;
  ctx.beginPath();
  ctx.moveTo(x - 4, y);
  ctx.quadraticCurveTo(x + radius, y - radius * 0.85, x + w + 4, y);
  ctx.closePath();
  ctx.fill();

  // Roof vent cap
  ctx.fillStyle = "#5c4a36";
  ctx.fillRect(x + radius - 10, y - radius * 0.45 - 6, 20, 8);

  // Warm lantern-lit hatch window
  if (hasWindow) {
    ctx.fillStyle = "rgba(247, 206, 110, 0.75)";
    ctx.fillRect(x + radius - 10, y + 48, 20, 28);
    ctx.strokeStyle = "#332518";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + radius - 10, y + 48, 20, 28);
  }

  ctx.restore();
}

function drawPipeSegment(ctx, x1, y1, x2, y2, thickness, withWater) {
  const { COLORS } = GAME_CONFIG;
  ctx.save();
  ctx.lineCap = "round";

  // Outer dark casing
  ctx.strokeStyle = COLORS.PIPE_DARK;
  ctx.lineWidth = thickness + 4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  // Metallic mid body
  ctx.strokeStyle = COLORS.PIPE_MID;
  ctx.lineWidth = thickness;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  // Animated water sight-glass channel
  if (withWater) {
    ctx.strokeStyle = COLORS.WATER_DEEP;
    ctx.lineWidth = Math.max(6, thickness * 0.48);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.strokeStyle = COLORS.WATER_BRIGHT;
    ctx.lineWidth = Math.max(3, thickness * 0.22);
    ctx.setLineDash([18, 24]);
    ctx.lineDashOffset = -state.elapsedTime * 52;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    ctx.strokeStyle = COLORS.PIPE_HIGHLIGHT;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1 - thickness * 0.22);
    ctx.lineTo(x2, y2 - thickness * 0.22);
    ctx.stroke();
  }

  ctx.restore();
}

function drawPipeJoint(ctx, x, y, r) {
  ctx.save();
  ctx.fillStyle = "#4d6d7a";
  ctx.strokeStyle = "#1c282e";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#223036";
  ctx.beginPath();
  ctx.arc(x, y, r * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawWaterPipes(ctx) {
  // Left-side intake pipeline feeding silos
  drawPipeSegment(ctx, 0, 440, 96, 440, 22, true);
  drawPipeSegment(ctx, 96, 440, 96, 360, 20, true);
  drawPipeSegment(ctx, 96, 360, 250, 360, 18, true);
  drawPipeJoint(ctx, 96, 440, 13);
  drawPipeJoint(ctx, 96, 360, 12);

  // Lower horizontal irrigation pipe spanning under the menu
  drawPipeSegment(ctx, 290, 585, 920, 585, 18, true);
  drawPipeSegment(ctx, 920, 585, 920, 430, 18, true);
  drawPipeSegment(ctx, 920, 430, 1010, 430, 18, true);
  drawPipeJoint(ctx, 290, 585, 11);
  drawPipeJoint(ctx, 920, 585, 11);
  drawPipeJoint(ctx, 920, 430, 11);

  // Right-side overflow pipe
  drawPipeSegment(ctx, 1110, 465, 1200, 465, 16, false);
  drawPipeJoint(ctx, 1110, 465, 10);
}

function drawGroundAndFurrows(ctx, width, height) {
  const { COLORS } = GAME_CONFIG;
  const groundY = 528;

  const soilGrad = ctx.createLinearGradient(0, groundY, 0, height);
  soilGrad.addColorStop(0, COLORS.SOIL_TOP);
  soilGrad.addColorStop(1, COLORS.SOIL_BOTTOM);
  ctx.fillStyle = soilGrad;
  ctx.fillRect(0, groundY, width, height - groundY);

  // Subtle horizontal furrow lines
  ctx.strokeStyle = "rgba(229, 185, 92, 0.06)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let y = groundY + 24; y < height; y += 30) {
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  ctx.stroke();

  // Top edge rim
  ctx.strokeStyle = "rgba(229, 185, 92, 0.2)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  ctx.lineTo(width, groundY);
  ctx.stroke();
}

function drawWoodenPlatform(ctx, x, y, w, h, legHeight) {
  const { COLORS } = GAME_CONFIG;
  ctx.save();

  // Support legs
  ctx.fillStyle = COLORS.WOOD_DARK;
  const legW = 14;
  ctx.fillRect(x + 20, y + h, legW, legHeight);
  ctx.fillRect(x + w - 34, y + h, legW, legHeight);
  ctx.fillRect(x + w * 0.5 - legW * 0.5, y + h, legW, legHeight);

  // Cross braces
  ctx.strokeStyle = COLORS.WOOD_MID;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + 27, y + h + 6);
  ctx.lineTo(x + w * 0.5, y + h + legHeight - 8);
  ctx.moveTo(x + w - 27, y + h + 6);
  ctx.lineTo(x + w * 0.5, y + h + legHeight - 8);
  ctx.stroke();

  // Deck plank body
  const deckGrad = ctx.createLinearGradient(0, y, 0, y + h);
  deckGrad.addColorStop(0, COLORS.WOOD_LIGHT);
  deckGrad.addColorStop(0.55, COLORS.WOOD_MID);
  deckGrad.addColorStop(1, COLORS.WOOD_DARK);
  ctx.fillStyle = deckGrad;
  ctx.fillRect(x, y, w, h);

  // Plank seams & bolt heads
  ctx.strokeStyle = "rgba(24, 14, 7, 0.65)";
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = "#2b1d12";
  for (let bx = x + 16; bx < x + w - 10; bx += 48) {
    ctx.beginPath();
    ctx.arc(bx, y + h * 0.5, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawCrate(ctx, x, y, size) {
  ctx.save();
  ctx.fillStyle = "#694524";
  ctx.fillRect(x, y, size, size);
  ctx.strokeStyle = "#362211";
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, size, size);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + size, y + size);
  ctx.moveTo(x + size, y);
  ctx.lineTo(x, y + size);
  ctx.stroke();
  ctx.restore();
}

function drawWheatCluster(ctx, baseX, baseY, count) {
  const { COLORS } = GAME_CONFIG;
  ctx.save();
  for (let i = 0; i < count; i += 1) {
    const offsetX = (i - count * 0.5) * 9;
    const h = 38 + (i % 3) * 12;
    const sway = Math.sin(state.elapsedTime * 1.6 + baseX * 0.02 + i * 0.7) * 5;

    ctx.strokeStyle = i % 2 === 0 ? COLORS.WHEAT_LIGHT : COLORS.WHEAT_DARK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(baseX + offsetX, baseY);
    ctx.quadraticCurveTo(baseX + offsetX + sway * 0.5, baseY - h * 0.5, baseX + offsetX + sway, baseY - h);
    ctx.stroke();

    // Wheat head
    ctx.fillStyle = COLORS.WHEAT_LIGHT;
    ctx.beginPath();
    ctx.ellipse(baseX + offsetX + sway, baseY - h, 3, 7, 0.25, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawAgriculturalDecor(ctx, width) {
  // Crates resting on the wooden platforms
  drawCrate(ctx, 72, 480, 42);
  drawCrate(ctx, 118, 492, 30);
  drawCrate(ctx, 1085, 480, 42);

  // Swaying wheat clusters along foreground
  drawWheatCluster(ctx, 355, 535, 6);
  drawWheatCluster(ctx, 435, 540, 5);
  drawWheatCluster(ctx, 765, 540, 5);
  drawWheatCluster(ctx, 845, 535, 6);
  drawWheatCluster(ctx, width - 55, 540, 5);
  drawWheatCluster(ctx, 38, 542, 4);
}

function drawAmbientParticles(ctx) {
  ctx.save();
  for (let i = 0; i < state.particles.length; i += 1) {
    const p = state.particles[i];
    ctx.fillStyle = `rgba(247, 216, 139, ${p.alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawPlayingPlaceholder(ctx, width, height) {
  ctx.save();
  ctx.fillStyle = "rgba(18, 13, 8, 0.58)";
  ctx.fillRect(0, 0, width, height);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#f7d88b";
  ctx.font = '600 36px Georgia, "Palatino Linotype", serif';
  ctx.fillText("Gameplay Area Ready", width * 0.5, height * 0.45);

  ctx.fillStyle = "#c9b594";
  ctx.font = '400 18px "Segoe UI", system-ui, sans-serif';
  ctx.fillText("Level 1 puzzle mechanics will be built here next.", width * 0.5, height * 0.53);
  ctx.restore();
}

/**
 * Safely stops the game loop on teardown.
 */
function stopGame() {
  state.isRunning = false;
  if (state.rafId !== null) {
    cancelAnimationFrame(state.rafId);
    state.rafId = null;
  }
  window.removeEventListener("resize", handleResize);
}

window.addEventListener("DOMContentLoaded", initGame);
window.addEventListener("beforeunload", stopGame);
