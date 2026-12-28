"use strict";

/**
 * G1268 – Granary Archimedes
 * Foundation module: canvas setup, fixed logical resolution, and render loop.
 * Gameplay systems will be attached here in future milestones.
 */

const GAME_CONFIG = Object.freeze({
  TITLE: "G1268 – Granary Archimedes",
  WIDTH: 1200,
  HEIGHT: 700,
  MAX_DELTA_SECONDS: 0.05,
  COLORS: Object.freeze({
    SKY_TOP: "#17140f",
    SKY_BOTTOM: "#241d13",
    HORIZON_GLOW: "rgba(212, 166, 74, 0.12)",
    SOIL_TOP: "#261c12",
    SOIL_BOTTOM: "#140e09",
    FURROW: "rgba(212, 166, 74, 0.06)",
    GRID_LINE: "rgba(166, 149, 120, 0.07)",
    TITLE_TEXT: "#e6c473",
    SUBTITLE_TEXT: "#a69578",
    FRAME_ACCENT: "rgba(212, 166, 74, 0.25)",
  }),
});

const state = {
  canvas: null,
  ctx: null,
  isRunning: false,
  rafId: null,
  lastTimestamp: 0,
  elapsedTime: 0,
};

/**
 * Initializes the canvas context and starts the main loop.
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

  // Enforce the logical game resolution.
  canvas.width = GAME_CONFIG.WIDTH;
  canvas.height = GAME_CONFIG.HEIGHT;

  state.canvas = canvas;
  state.ctx = ctx;
  state.isRunning = true;
  state.lastTimestamp = performance.now();

  handleResize();
  window.addEventListener("resize", handleResize);

  // Start the animation loop.
  state.rafId = requestAnimationFrame(gameLoop);
}

/**
 * Placeholder for any future DPR/layout calculations on viewport resize.
 * Visual scaling is handled responsively via CSS aspect-ratio.
 */
function handleResize() {
  if (!state.canvas) {
    return;
  }
  // Keep logical coordinate space locked at 1200x700.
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
 * Updates game state. Intentionally minimal until gameplay is implemented.
 * @param {number} deltaTime - Seconds elapsed since the previous frame.
 */
function update(deltaTime) {
  // Reserved for future physics, Archimedes screw mechanics, and grain simulation.
  void deltaTime;
}

/**
 * Renders the current frame to the 2D canvas.
 * @param {CanvasRenderingContext2D} ctx
 */
function render(ctx) {
  const { WIDTH, HEIGHT } = GAME_CONFIG;

  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  drawBackground(ctx, WIDTH, HEIGHT);
  drawTitlePlaceholder(ctx, WIDTH, HEIGHT);
}

/**
 * Draws the dark agricultural-themed backdrop with subtle horizon and soil layers.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} width
 * @param {number} height
 */
function drawBackground(ctx, width, height) {
  const { COLORS } = GAME_CONFIG;
  const horizonY = Math.round(height * 0.68);

  // Nighttime barn/field sky gradient.
  const skyGradient = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGradient.addColorStop(0, COLORS.SKY_TOP);
  skyGradient.addColorStop(1, COLORS.SKY_BOTTOM);
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, width, horizonY);

  // Warm harvest glow near the horizon.
  const glowGradient = ctx.createRadialGradient(
    width * 0.5,
    horizonY,
    20,
    width * 0.5,
    horizonY,
    width * 0.48
  );
  glowGradient.addColorStop(0, COLORS.HORIZON_GLOW);
  glowGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glowGradient;
  ctx.fillRect(0, 0, width, horizonY);

  // Dark soil ground gradient.
  const soilGradient = ctx.createLinearGradient(0, horizonY, 0, height);
  soilGradient.addColorStop(0, COLORS.SOIL_TOP);
  soilGradient.addColorStop(1, COLORS.SOIL_BOTTOM);
  ctx.fillStyle = soilGradient;
  ctx.fillRect(0, horizonY, width, height - horizonY);

  // Subtle architectural drafting grid for layout reference.
  ctx.strokeStyle = COLORS.GRID_LINE;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 100; x < width; x += 100) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, height);
  }
  for (let y = 100; y < height; y += 100) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
  }
  ctx.stroke();

  // Soft furrow lines on the lower ground plane.
  ctx.strokeStyle = COLORS.FURROW;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 1; i <= 6; i += 1) {
    const y = horizonY + i * 32;
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  ctx.stroke();

  // Crisp horizon divider.
  ctx.strokeStyle = COLORS.FRAME_ACCENT;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, horizonY + 0.5);
  ctx.lineTo(width, horizonY + 0.5);
  ctx.stroke();
}

/**
 * Draws a minimal title placeholder to confirm the render loop is active.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} width
 * @param {number} height
 */
function drawTitlePlaceholder(ctx, width, height) {
  const pulse = 0.72 + Math.sin(state.elapsedTime * 1.8) * 0.18;

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillStyle = GAME_CONFIG.COLORS.TITLE_TEXT;
  ctx.font = '600 42px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(GAME_CONFIG.TITLE, width * 0.5, height * 0.42);

  ctx.globalAlpha = pulse;
  ctx.fillStyle = GAME_CONFIG.COLORS.SUBTITLE_TEXT;
  ctx.font = '400 18px "Segoe UI", system-ui, sans-serif';
  ctx.fillText("1200 × 700 Canvas Ready — Foundation Initialized", width * 0.5, height * 0.5);
  ctx.restore();
}

/**
 * Safely stops the game loop if teardown is ever required.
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
