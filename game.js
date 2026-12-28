"use strict";

/**
 * G1268 – Granary Archimedes
 * Main menu screen + complete terraced grain elevator environment.
 * Includes five static solid platform levels with collision boundaries,
 * two upper cistern tanks, grain silos, vertical support beams, water channels,
 * pipes, decorative grain textures, and environmental details.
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
    HORIZON_GLOW: "rgba(229, 185, 92, 0.16)",
    HILL_FAR: "#1b1812",
    HILL_NEAR: "#241d13",
    SOIL_TOP: "#261b11",
    SOIL_BOTTOM: "#120c08",
    SILO_DARK: "#3f382f",
    SILO_MID: "#6b5f50",
    SILO_LIGHT: "#9c8d79",
    SILO_ROOF: "#543f2c",
    WOOD_DARK: "#382413",
    WOOD_MID: "#5e3e22",
    WOOD_LIGHT: "#875f37",
    WOOD_HIGHLIGHT: "#a67848",
    PIPE_DARK: "#24343b",
    PIPE_MID: "#3c5863",
    PIPE_HIGHLIGHT: "#6e93a0",
    WATER_DEEP: "#1c6785",
    WATER_MID: "#2e96bd",
    WATER_BRIGHT: "#63d2f2",
    WHEAT_DARK: "#8a6726",
    WHEAT_LIGHT: "#dfb658",
    GRAIN_BASE: "#c99a3e",
    GRAIN_DARK: "#8c641f",
  }),
});

/**
 * Helper to create a static solid rectangular object with explicit collision boundaries.
 */
function createStaticSolid({ id, kind, level, x, y, width, height, ...extra }) {
  return {
    id,
    kind,
    level,
    x,
    y,
    width,
    height,
    isStatic: true,
    isSolid: true,
    bounds: {
      left: x,
      right: x + width,
      top: y,
      bottom: y + height,
    },
    ...extra,
  };
}

/**
 * Complete static world layout for the 5-level terraced grain elevator.
 */
const WORLD = {
  // Five distinct terraced platform levels (Level 1 = floor, Level 5 = top cistern decks)
  platforms: [
    // Level 5 — Top Cistern Terraces
    createStaticSolid({
      id: "platform-l5-left",
      kind: "platform",
      level: 5,
      x: 70,
      y: 162,
      width: 230,
      height: 22,
    }),
    createStaticSolid({
      id: "platform-l5-right",
      kind: "platform",
      level: 5,
      x: 900,
      y: 162,
      width: 230,
      height: 22,
    }),

    // Level 4 — Upper-Mid Terraces
    createStaticSolid({
      id: "platform-l4-left",
      kind: "platform",
      level: 4,
      x: 230,
      y: 268,
      width: 300,
      height: 22,
    }),
    createStaticSolid({
      id: "platform-l4-right",
      kind: "platform",
      level: 4,
      x: 670,
      y: 268,
      width: 300,
      height: 22,
    }),

    // Level 3 — Central Mill Terrace
    createStaticSolid({
      id: "platform-l3-center",
      kind: "platform",
      level: 3,
      x: 390,
      y: 374,
      width: 420,
      height: 24,
    }),

    // Level 2 — Lower-Mid Terraces
    createStaticSolid({
      id: "platform-l2-left",
      kind: "platform",
      level: 2,
      x: 80,
      y: 480,
      width: 350,
      height: 24,
    }),
    createStaticSolid({
      id: "platform-l2-right",
      kind: "platform",
      level: 2,
      x: 770,
      y: 480,
      width: 350,
      height: 24,
    }),

    // Level 1 — Base Foundation Floor
    createStaticSolid({
      id: "platform-l1-floor",
      kind: "ground",
      level: 1,
      x: 0,
      y: 590,
      width: 1200,
      height: 110,
    }),
  ],

  // Two upper cistern tanks positioned at the top of the environment
  cisterns: [
    createStaticSolid({
      id: "cistern-left",
      kind: "cistern",
      level: 5,
      x: 110,
      y: 66,
      width: 150,
      height: 96,
      waterLevel: 0.78,
      label: "WEST CISTERN",
    }),
    createStaticSolid({
      id: "cistern-right",
      kind: "cistern",
      level: 5,
      x: 940,
      y: 66,
      width: 150,
      height: 96,
      waterLevel: 0.78,
      label: "EAST CISTERN",
    }),
  ],

  // Vertical wooden support beams connecting each terrace downward
  beams: [
    // Level 5 to Level 1 / Level 2
    { x: 96, y: 184, w: 14, h: 296 },
    { x: 266, y: 184, w: 14, h: 84 },
    { x: 920, y: 184, w: 14, h: 84 },
    { x: 1090, y: 184, w: 14, h: 296 },
    // Level 4 to Level 3 / Level 2
    { x: 252, y: 290, w: 14, h: 190 },
    { x: 500, y: 290, w: 14, h: 84 },
    { x: 686, y: 290, w: 14, h: 84 },
    { x: 934, y: 290, w: 14, h: 190 },
    // Level 3 to Level 1
    { x: 416, y: 398, w: 16, h: 192 },
    { x: 592, y: 398, w: 16, h: 192 },
    { x: 768, y: 398, w: 16, h: 192 },
    // Level 2 to Level 1
    { x: 106, y: 504, w: 16, h: 86 },
    { x: 248, y: 504, w: 16, h: 86 },
    { x: 390, y: 504, w: 16, h: 86 },
    { x: 794, y: 504, w: 16, h: 86 },
    { x: 936, y: 504, w: 16, h: 86 },
    { x: 1078, y: 504, w: 16, h: 86 },
  ],

  // Grain silos integrated across the terraced elevator
  silos: [
    { x: 22, y: 300, w: 72, h: 290, grainLevel: 0.72 },
    { x: 1106, y: 300, w: 72, h: 290, grainLevel: 0.64 },
    { x: 548, y: 196, w: 104, h: 178, grainLevel: 0.82 },
  ],

  // Connected water channels & pipes linking upper cisterns through all 5 levels
  channels: [
    // Left cistern feed down to Level 4 left, Level 3 center, Level 2 left, Level 1
    { x1: 260, y1: 126, x2: 330, y2: 126, thickness: 18, hasWater: true },
    { x1: 330, y1: 126, x2: 330, y2: 260, thickness: 18, hasWater: true },
    { x1: 330, y1: 260, x2: 500, y2: 260, thickness: 16, hasWater: true },
    { x1: 455, y1: 290, x2: 455, y2: 366, thickness: 16, hasWater: true },
    { x1: 390, y1: 386, x2: 295, y2: 386, thickness: 16, hasWater: true },
    { x1: 295, y1: 386, x2: 295, y2: 472, thickness: 16, hasWater: true },
    { x1: 180, y1: 504, x2: 180, y2: 582, thickness: 16, hasWater: true },

    // Right cistern feed down to Level 4 right, Level 3 center, Level 2 right, Level 1
    { x1: 940, y1: 126, x2: 870, y2: 126, thickness: 18, hasWater: true },
    { x1: 870, y1: 126, x2: 870, y2: 260, thickness: 18, hasWater: true },
    { x1: 870, y1: 260, x2: 700, y2: 260, thickness: 16, hasWater: true },
    { x1: 745, y1: 290, x2: 745, y2: 366, thickness: 16, hasWater: true },
    { x1: 810, y1: 386, x2: 905, y2: 386, thickness: 16, hasWater: true },
    { x1: 905, y1: 386, x2: 905, y2: 472, thickness: 16, hasWater: true },
    { x1: 1020, y1: 504, x2: 1020, y2: 582, thickness: 16, hasWater: true },

    // Lower collection channel along Level 1
    { x1: 180, y1: 582, x2: 1020, y2: 582, thickness: 16, hasWater: true },
  ],

  // Ladders connecting adjacent platform levels
  ladders: [
    { x: 128, topY: 480, bottomY: 590 },
    { x: 1046, topY: 480, bottomY: 590 },
    { x: 468, topY: 268, bottomY: 374 },
    { x: 706, topY: 268, bottomY: 374 },
    { x: 356, topY: 374, bottomY: 480 },
    { x: 818, topY: 374, bottomY: 480 },
  ],

  // Hanging brass lanterns for warm industrial ambiance
  lanterns: [
    { x: 185, y: 184 },
    { x: 1015, y: 184 },
    { x: 600, y: 398 },
    { x: 315, y: 504 },
    { x: 885, y: 504 },
  ],

  // Collection tank at the bottom-left resting on the Level 1 floor (y: 590)
  collectionTank: {
    x: 26,
    y: 512,
    width: 170,
    height: 78,
    wallThickness: 5,
    label: "COLLECTION TANK",
  },
};

/**
 * Represents a clogged auger hopper that blocks water parcels from incorrect pathways.
 */
class CloggedHopper {
  /**
   * @param {{x: number, y: number, width?: number, height?: number, label?: string, moveSpeed?: number, moveDir?: number, minX?: number, maxX?: number}} config
   */
  constructor({
    x,
    y,
    width = 58,
    height = 44,
    label = "CLOGGED",
    moveSpeed = 0,
    moveDir = 1,
    minX = x,
    maxX = x,
  }) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.label = label;
    this.moveSpeed = moveSpeed;
    this.moveDir = moveDir >= 0 ? 1 : -1;
    this.minX = minX;
    this.maxX = maxX;
    this.vx = 0;
    this.augerAngle = 0;
    this.blockedFlash = 0;
  }

  /**
   * Moves the hopper along its horizontal path (if configured), animates the jammed auger,
   * and decays the blocked warning flash.
   * @param {number} deltaTime
   * @param {number} elapsedTime
   */
  update(deltaTime, elapsedTime) {
    if (this.moveSpeed > 0 && this.maxX > this.minX) {
      this.vx = this.moveSpeed * this.moveDir;
      this.x += this.vx * deltaTime;
      if (this.x <= this.minX) {
        this.x = this.minX;
        this.moveDir = 1;
      } else if (this.x + this.width >= this.maxX) {
        this.x = this.maxX - this.width;
        this.moveDir = -1;
      }
    } else {
      this.vx = 0;
    }

    // Jammed back-and-forth stutter rotation
    this.augerAngle = Math.sin(elapsedTime * 5.2 + this.x * 0.03) * 0.25;
    if (this.blockedFlash > 0) {
      this.blockedFlash = Math.max(0, this.blockedFlash - deltaTime * 3.0);
    }
  }

  /**
   * Blocks and rebounds a WaterParcel encountering this hopper, adding a slight impulse
   * from the hopper's horizontal motion so moving hoppers never pass through parcels.
   * @param {WaterParcel} parcel
   * @returns {boolean}
   */
  resolveCollision(parcel) {
    const hit = resolveCircleVsAABB(parcel, this, 0.56);
    if (hit) {
      if (this.vx !== 0) {
        parcel.vx += this.vx * 0.35;
      }
      this.blockedFlash = 1;
      spawnBounceRipple(parcel.x, parcel.y);
      spawnSplash(parcel.x, parcel.y, 4);
    }
    return hit;
  }

  /**
   * Renders the metal container, jammed auger detail, and warning indicator.
   * @param {CanvasRenderingContext2D} ctx
   * @param {number} elapsedTime
   */
  draw(ctx, elapsedTime) {
    ctx.save();

    if (this.blockedFlash > 0) {
      ctx.shadowColor = "#ff5c45";
      ctx.shadowBlur = 16 * this.blockedFlash;
    }

    // Metal hopper container body
    const bodyGrad = ctx.createLinearGradient(this.x, 0, this.x + this.width, 0);
    bodyGrad.addColorStop(0, "#2f3338");
    bodyGrad.addColorStop(0.45, "#596069");
    bodyGrad.addColorStop(1, "#26292e");
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.roundRect(this.x, this.y, this.width, this.height, 5);
    ctx.fill();

    // Hazard stripe trim across top lip
    ctx.fillStyle = this.blockedFlash > 0 ? "#ff6b57" : "#c74432";
    ctx.fillRect(this.x + 2, this.y + 2, this.width - 4, 7);

    // Cutaway auger window
    const wx = this.x + 8;
    const wy = this.y + 13;
    const ww = this.width - 16;
    const wh = this.height - 20;
    ctx.fillStyle = "#16191c";
    ctx.fillRect(wx, wy, ww, wh);

    // Jammed rotating auger detail
    ctx.save();
    ctx.translate(wx + ww * 0.5, wy + wh * 0.5);
    ctx.rotate(this.augerAngle);
    ctx.strokeStyle = "#b8904a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-ww * 0.4, 0);
    ctx.lineTo(ww * 0.4, 0);
    for (let sx = -ww * 0.32; sx <= ww * 0.32; sx += 9) {
      ctx.moveTo(sx, -7);
      ctx.lineTo(sx + 4, 7);
    }
    ctx.stroke();
    ctx.restore();

    // Border & rivets
    ctx.strokeStyle = this.blockedFlash > 0 ? "#ff8b78" : "#181a1d";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(this.x, this.y, this.width, this.height, 5);
    ctx.stroke();

    // Pulsing warning light & exclamation badge above hopper
    const warnPulse = 0.55 + 0.45 * Math.sin(elapsedTime * 6 + this.x * 0.02);
    const badgeX = this.x + this.width * 0.5;
    const badgeY = this.y - 10;
    ctx.fillStyle = this.blockedFlash > 0 ? "#ff3b24" : `rgba(224, 78, 52, ${(0.72 + warnPulse * 0.28).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(badgeX, badgeY, this.blockedFlash > 0 ? 9 : 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#1c120d";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#fff5e6";
    ctx.font = '700 10px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("!", badgeX, badgeY + 0.5);

    ctx.restore();
  }
}

/**
 * Represents a solid angled bumper wall (metal or wood) that reflects water parcels.
 */
class AngledBumper {
  /**
   * @param {{x1: number, y1: number, x2: number, y2: number, thickness?: number, material?: "metal"|"wood", restitution?: number}} config
   */
  constructor({ x1, y1, x2, y2, thickness = 14, material = "metal", restitution = 0.72 }) {
    this.x1 = x1;
    this.y1 = y1;
    this.x2 = x2;
    this.y2 = y2;
    this.thickness = thickness;
    this.material = material;
    this.restitution = restitution;
    this.hitFlash = 0;

    const dx = x2 - x1;
    const dy = y2 - y1;
    this.length = Math.hypot(dx, dy) || 1;
    this.ux = dx / this.length;
    this.uy = dy / this.length;
    this.angle = Math.atan2(dy, dx);
  }

  /**
   * Decays the visual bounce flash effect.
   * @param {number} deltaTime
   */
  update(deltaTime) {
    if (this.hitFlash > 0) {
      this.hitFlash = Math.max(0, this.hitFlash - deltaTime * 3.5);
    }
  }

  /**
   * Checks collision between this bumper segment and a WaterParcel,
   * pushing the parcel out and reflecting its velocity along the surface normal.
   * @param {WaterParcel} parcel
   * @returns {boolean} true if a bounce occurred
   */
  resolveCollision(parcel) {
    const dx = this.x2 - this.x1;
    const dy = this.y2 - this.y1;
    const lenSq = dx * dx + dy * dy || 1;

    // Closest point parameter t clamped to [0, 1]
    const t = Math.max(0, Math.min(1, ((parcel.x - this.x1) * dx + (parcel.y - this.y1) * dy) / lenSq));
    const closestX = this.x1 + t * dx;
    const closestY = this.y1 + t * dy;

    const distX = parcel.x - closestX;
    const distY = parcel.y - closestY;
    const dist = Math.hypot(distX, distY);
    const minDist = parcel.radius + this.thickness * 0.5;

    if (dist >= minDist) {
      return false;
    }

    // Surface normal pointing from bumper toward parcel
    let nx = 0;
    let ny = -1;
    if (dist > 0.0001) {
      nx = distX / dist;
      ny = distY / dist;
    }

    // Push parcel out of overlap
    const overlap = minDist - dist;
    parcel.x += nx * overlap;
    parcel.y += ny * overlap;

    // Reflect velocity only when moving into the bumper
    const vn = parcel.vx * nx + parcel.vy * ny;
    if (vn < 0) {
      parcel.vx -= (1 + this.restitution) * vn * nx;
      parcel.vy -= (1 + this.restitution) * vn * ny;
      this.hitFlash = 1;
      spawnBounceRipple(closestX, closestY);
      if (Math.abs(vn) > 60) {
        spawnSplash(closestX, closestY, 6);
        playBumperSound(this.material);
      }
      return true;
    }
    return false;
  }

  /**
   * Renders the angled bumper as a solid metal or wooden surface with a bounce glow effect.
   * @param {CanvasRenderingContext2D} ctx
   */
  draw(ctx) {
    ctx.save();
    ctx.translate(this.x1, this.y1);
    ctx.rotate(this.angle);

    const h = this.thickness;
    const halfH = h * 0.5;

    if (this.hitFlash > 0) {
      ctx.shadowColor = this.material === "metal" ? "#7ce0ff" : "#f7d88b";
      ctx.shadowBlur = 14 * this.hitFlash;
    }

    if (this.material === "metal") {
      const grad = ctx.createLinearGradient(0, -halfH, 0, halfH);
      grad.addColorStop(0, this.hitFlash > 0 ? "#a9e8ff" : "#7e9aa6");
      grad.addColorStop(0.5, this.hitFlash > 0 ? "#5ec0e6" : "#445f6b");
      grad.addColorStop(1, "#203038");
      ctx.fillStyle = grad;
    } else {
      const grad = ctx.createLinearGradient(0, -halfH, 0, halfH);
      grad.addColorStop(0, this.hitFlash > 0 ? "#ffe09a" : "#9c6f41");
      grad.addColorStop(0.55, this.hitFlash > 0 ? "#d9a452" : "#6b4725");
      grad.addColorStop(1, "#3a2412");
      ctx.fillStyle = grad;
    }

    ctx.beginPath();
    ctx.roundRect(0, -halfH, this.length, h, 4);
    ctx.fill();

    ctx.strokeStyle = this.hitFlash > 0 ? "#ffffff" : this.material === "metal" ? "#1d2c33" : "#29180b";
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Rivets for metal or plank notches for wood
    ctx.fillStyle = this.material === "metal" ? "#c2d6de" : "#2b1a0c";
    for (let rx = 14; rx < this.length - 10; rx += 26) {
      ctx.beginPath();
      ctx.arc(rx, 0, this.material === "metal" ? 2 : 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

/**
 * Represents a rotating Archimedes screw-pump that lifts nearby water parcels upward.
 */
class ArchimedesScrew {
  /**
   * @param {{x: number, y: number, endX: number, endY: number, radius?: number, rotationSpeed?: number, liftSpeed?: number, label?: string}} config
   */
  constructor({
    x,
    y,
    endX,
    endY,
    radius = 18,
    rotationSpeed = 4.2,
    liftSpeed = 125,
    label = "",
  }) {
    this.x = x;
    this.y = y;
    this.endX = endX;
    this.endY = endY;
    this.radius = radius;
    this.rotationAngle = 0;
    this.rotationSpeed = rotationSpeed;
    this.liftSpeed = liftSpeed;
    this.label = label;

    const dx = endX - x;
    const dy = endY - y;
    this.length = Math.hypot(dx, dy) || 1;
    this.ux = dx / this.length;
    this.uy = dy / this.length;
    this.angle = Math.atan2(dy, dx);
  }

  /**
   * Updates the pump alignment angle around its lower pivot (x, y).
   * @param {number} newAngle - Angle in radians
   */
  setAlignmentAngle(newAngle) {
    this.angle = newAngle;
    this.ux = Math.cos(newAngle);
    this.uy = Math.sin(newAngle);
    this.endX = this.x + this.ux * this.length;
    this.endY = this.y + this.uy * this.length;
  }

  /**
   * Returns true if the given canvas coordinates hit the screw body or its drag handle.
   * @param {number} mx
   * @param {number} my
   * @returns {boolean}
   */
  hitTest(mx, my) {
    // Check drag handle at discharge end first
    if (Math.hypot(mx - this.endX, my - this.endY) <= this.radius + 12) {
      return true;
    }

    // Check distance to screw body segment
    const px = mx - this.x;
    const py = my - this.y;
    const along = px * this.ux + py * this.uy;
    if (along < -12 || along > this.length + 12) {
      return false;
    }
    const perp = Math.abs(-px * this.uy + py * this.ux);
    return perp <= this.radius + 10;
  }

  /**
   * Advances the screw's circular rotation angle.
   * @param {number} deltaTime
   */
  update(deltaTime) {
    this.rotationAngle = (this.rotationAngle + this.rotationSpeed * deltaTime) % (Math.PI * 2);
  }

  /**
   * Checks if a water parcel is near the screw corridor and lifts it upward.
   * @param {WaterParcel} parcel
   * @param {number} deltaTime
   * @returns {boolean} true if the screw is actively lifting the parcel
   */
  interactWithParcel(parcel, deltaTime) {
    const px = parcel.x - this.x;
    const py = parcel.y - this.y;

    // Projection along the screw axis
    const along = px * this.ux + py * this.uy;
    if (along < -parcel.radius * 1.4 || along > this.length + parcel.radius * 0.4) {
      return false;
    }

    // Perpendicular distance from central shaft
    const perp = -px * this.uy + py * this.ux;
    const captureRadius = this.radius + parcel.radius * 1.25;
    if (Math.abs(perp) > captureRadius) {
      return false;
    }

    // Pull gently toward the spiral trough and propel upward toward higher channel
    const speedFactor = Math.max(0.2, Math.abs(this.rotationSpeed) / 4.2);
    const lift = this.liftSpeed * speedFactor;
    parcel.vx = this.ux * lift;
    parcel.vy = this.uy * lift;

    // Gently center the parcel along the screw axis
    const pull = Math.min(1, deltaTime * 8);
    parcel.x -= -this.uy * perp * pull;
    parcel.y -= this.ux * perp * pull;
    parcel.inScrew = true;
    return true;
  }

  /**
   * Draws the translucent trough, central shaft, animated spiral blades, rotating end wheel,
   * and optional selection highlight with rotation indicator.
   * @param {CanvasRenderingContext2D} ctx
   * @param {boolean} [isSelected=false]
   * @param {boolean} [isHovered=false]
   */
  draw(ctx, isSelected = false, isHovered = false) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);

    // Selection / hover glow outline
    if (isSelected || isHovered) {
      ctx.save();
      ctx.strokeStyle = isSelected ? "rgba(247, 216, 139, 0.95)" : "rgba(99, 210, 242, 0.65)";
      ctx.lineWidth = isSelected ? 4 : 2.5;
      ctx.shadowColor = isSelected ? "#f7d88b" : "#63d2f2";
      ctx.shadowBlur = isSelected ? 14 : 8;
      ctx.beginPath();
      ctx.roundRect(-4, -this.radius - 4, this.length + 8, this.radius * 2 + 8, 9);
      ctx.stroke();
      ctx.restore();
    }

    // Outer translucent housing
    ctx.fillStyle = "rgba(32, 48, 58, 0.56)";
    ctx.strokeStyle = isSelected ? "#f7d88b" : "#5c7d8c";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(0, -this.radius, this.length, this.radius * 2, 6);
    ctx.fill();
    ctx.stroke();

    // Animated spiral blades wrapping around central shaft
    const turns = Math.max(4, Math.floor(this.length / 26));
    const phaseShift = (this.rotationAngle / (Math.PI * 2)) * (this.length / turns);
    ctx.save();
    ctx.beginPath();
    ctx.rect(2, -this.radius + 2, this.length - 4, this.radius * 2 - 4);
    ctx.clip();

    ctx.strokeStyle = "#d9b052";
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let sx = -26; sx <= this.length + 26; sx += 4) {
      const waveY = Math.sin(((sx - phaseShift) / (this.length / turns)) * Math.PI * 2) * (this.radius - 4);
      if (sx === -26) {
        ctx.moveTo(sx, waveY);
      } else {
        ctx.lineTo(sx, waveY);
      }
    }
    ctx.stroke();
    ctx.restore();

    // Central metallic shaft
    const shaftGrad = ctx.createLinearGradient(0, -5, 0, 5);
    shaftGrad.addColorStop(0, "#8ea1a8");
    shaftGrad.addColorStop(0.5, "#dbe4e8");
    shaftGrad.addColorStop(1, "#4c5b61");
    ctx.fillStyle = shaftGrad;
    ctx.fillRect(-6, -4.5, this.length + 12, 9);

    // Circular rotation crank wheel at the lower intake end
    this.drawDriveWheel(ctx, 0, 0, this.radius + 3);
    // Small bearing cap at discharge end
    this.drawDriveWheel(ctx, this.length, 0, this.radius * 0.65);

    ctx.restore();

    // Draggable handle indicator at discharge end
    ctx.save();
    ctx.beginPath();
    ctx.arc(this.endX, this.endY, isSelected ? 10 : 7.5, 0, Math.PI * 2);
    ctx.fillStyle = isSelected ? "rgba(247, 216, 139, 0.9)" : isHovered ? "rgba(99, 210, 242, 0.85)" : "rgba(212, 166, 74, 0.65)";
    ctx.fill();
    ctx.strokeStyle = "#1c1206";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Rotation angle arc & degree indicator when selected
    if (isSelected) {
      const deg = Math.round((-this.angle * 180) / Math.PI);
      const indicatorRadius = 38;
      ctx.save();
      ctx.strokeStyle = "rgba(247, 216, 139, 0.78)";
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x + indicatorRadius + 10, this.y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(this.x, this.y, indicatorRadius, 0, this.angle, this.angle < 0);
      ctx.stroke();

      ctx.fillStyle = "#140e08";
      ctx.strokeStyle = "#f7d88b";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(this.x - 24, this.y - this.radius - 30, 48, 20, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#f7d88b";
      ctx.font = '700 11px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`${deg}°`, this.x, this.y - this.radius - 20);
      ctx.restore();
    }
  }

  /**
   * Draws a circular rotating gear/wheel to visualize rotationAngle.
   */
  drawDriveWheel(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.rotationAngle);

    ctx.fillStyle = "#5c4328";
    ctx.strokeStyle = "#d4a64a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rotating spokes
    ctx.strokeStyle = "#f0cf82";
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i += 1) {
      ctx.rotate(Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(r * 0.56, 0);
      ctx.stroke();
    }

    ctx.fillStyle = "#2b1d12";
    ctx.beginPath();
    ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Represents a single animated blue water parcel subject to gravity and bounds.
 */
class WaterParcel {
  /**
   * @param {number} x
   * @param {number} y
   * @param {number} radius
   * @param {number} [vx=0]
   * @param {number} [vy=0]
   * @param {number} [gravity=420]
   */
  constructor(x, y, radius = 12, vx = 0, vy = 0, gravity = 420) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.vx = vx;
    this.vy = vy;
    this.gravity = gravity;
    this.inScrew = false;
    this.phase = Math.random() * Math.PI * 2;
  }

  /**
   * Advances gravity-based physics and clamps the parcel inside game and tank bounds.
   * @param {number} deltaTime
   * @param {object} [tank]
   */
  update(deltaTime, tank = null) {
    if (!this.inScrew) {
      this.vy += this.gravity * deltaTime;
      // Gentle damping for calm settling
      this.vx *= 0.992;
    }

    this.x += this.vx * deltaTime;
    this.y += this.vy * deltaTime;

    // Clamp maximum speed to keep trajectories smooth and prevent tunneling
    const maxSpeed = 520;
    const speed = Math.hypot(this.vx, this.vy);
    if (speed > maxSpeed) {
      const s = maxSpeed / speed;
      this.vx *= s;
      this.vy *= s;
    }

    // Reset flag; will be set again by any screw interacting on the next frame
    this.inScrew = false;

    // Game canvas outer boundary constraints
    const minX = this.radius;
    const maxX = GAME_CONFIG.WIDTH - this.radius;
    const minY = this.radius;
    const maxY = GAME_CONFIG.HEIGHT - this.radius;

    if (this.x < minX) {
      this.x = minX;
      this.vx = Math.abs(this.vx) * 0.45;
    } else if (this.x > maxX) {
      this.x = maxX;
      this.vx = -Math.abs(this.vx) * 0.45;
    }

    if (this.y < minY) {
      this.y = minY;
      this.vy = Math.abs(this.vy) * 0.35;
    } else if (this.y > maxY) {
      this.y = maxY;
      this.vy = -Math.abs(this.vy) * 0.35;
    }

    // Keep parcel inside the collection tank only while it sits inside the tank's vertical span
    if (tank && this.y >= tank.y) {
      const tLeft = tank.x + tank.wallThickness + this.radius;
      const tRight = tank.x + tank.width - tank.wallThickness - this.radius;
      const tBottom = tank.y + tank.height - tank.wallThickness - this.radius;

      if (this.x >= tank.x && this.x <= tank.x + tank.width) {
        if (this.x < tLeft) {
          this.x = tLeft;
          this.vx = Math.abs(this.vx) * 0.45;
        } else if (this.x > tRight) {
          this.x = tRight;
          this.vx = -Math.abs(this.vx) * 0.45;
        }

        if (this.y > tBottom) {
          this.y = tBottom;
          this.vy = Math.abs(this.vy) > 18 ? -Math.abs(this.vy) * 0.32 : 0;
        }
      }
    }
  }

  /**
   * Renders the parcel as a transparent blue animated water sphere with highlights.
   * @param {CanvasRenderingContext2D} ctx
   * @param {number} elapsedTime
   */
  draw(ctx, elapsedTime) {
    const wobbleX = 1 + Math.sin(elapsedTime * 3.4 + this.phase) * 0.06;
    const wobbleY = 1 - Math.sin(elapsedTime * 3.4 + this.phase) * 0.06;
    const rx = this.radius * wobbleX;
    const ry = this.radius * wobbleY;

    ctx.save();
    ctx.translate(this.x, this.y);

    // Outer translucent sphere
    const bodyGrad = ctx.createRadialGradient(-rx * 0.3, -ry * 0.35, rx * 0.1, 0, 0, Math.max(rx, ry));
    bodyGrad.addColorStop(0, "rgba(180, 240, 255, 0.88)");
    bodyGrad.addColorStop(0.45, "rgba(74, 186, 232, 0.72)");
    bodyGrad.addColorStop(0.85, "rgba(28, 114, 163, 0.68)");
    bodyGrad.addColorStop(1, "rgba(14, 68, 105, 0.75)");

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle rim outline
    ctx.strokeStyle = "rgba(165, 232, 255, 0.65)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Primary glossy specular highlight
    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    ctx.beginPath();
    ctx.ellipse(-rx * 0.34, -ry * 0.34, rx * 0.28, ry * 0.16, -0.55, 0, Math.PI * 2);
    ctx.fill();

    // Secondary soft inner glint
    ctx.fillStyle = "rgba(195, 244, 255, 0.45)";
    ctx.beginPath();
    ctx.arc(rx * 0.28, ry * 0.3, rx * 0.14, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

/**
 * Checks whether an AABB rect collides with any static solid platform or cistern.
 * Ready for future physics/gameplay entities.
 * @param {{x: number, y: number, width: number, height: number}} rect
 * @returns {Array<object>} List of colliding solid objects
 */
function getSolidCollisions(rect) {
  const hits = [];
  const solids = WORLD.platforms.concat(WORLD.cisterns);
  const rLeft = rect.x;
  const rRight = rect.x + rect.width;
  const rTop = rect.y;
  const rBottom = rect.y + rect.height;

  for (let i = 0; i < solids.length; i += 1) {
    const s = solids[i];
    const b = s.bounds;
    if (rRight > b.left && rLeft < b.right && rBottom > b.top && rTop < b.bottom) {
      hits.push(s);
    }
  }
  return hits;
}

/**
 * Resolves circle-vs-AABB collision between a WaterParcel and a solid rectangle.
 * Handles all four sides and corners cleanly so parcels never get trapped inside objects.
 * @param {WaterParcel} parcel
 * @param {{x: number, y: number, width: number, height: number}} box
 * @param {number} [restitution=0.38]
 * @returns {boolean} true if a collision was resolved
 */
function resolveCircleVsAABB(parcel, box, restitution = 0.38) {
  const closestX = Math.max(box.x, Math.min(parcel.x, box.x + box.width));
  const closestY = Math.max(box.y, Math.min(parcel.y, box.y + box.height));

  const dx = parcel.x - closestX;
  const dy = parcel.y - closestY;
  const distSq = dx * dx + dy * dy;

  if (distSq >= parcel.radius * parcel.radius) {
    return false;
  }

  let nx = 0;
  let ny = -1;
  let overlap = 0;

  if (distSq > 0.0001) {
    const dist = Math.sqrt(distSq);
    nx = dx / dist;
    ny = dy / dist;
    overlap = parcel.radius - dist;
  } else {
    // Parcel center is deep inside the box; eject toward the nearest face
    const leftPen = parcel.x - box.x;
    const rightPen = box.x + box.width - parcel.x;
    const topPen = parcel.y - box.y;
    const bottomPen = box.y + box.height - parcel.y;
    const minPen = Math.min(leftPen, rightPen, topPen, bottomPen);

    if (minPen === topPen) {
      nx = 0;
      ny = -1;
      overlap = topPen + parcel.radius;
    } else if (minPen === bottomPen) {
      nx = 0;
      ny = 1;
      overlap = bottomPen + parcel.radius;
    } else if (minPen === leftPen) {
      nx = -1;
      ny = 0;
      overlap = leftPen + parcel.radius;
    } else {
      nx = 1;
      ny = 0;
      overlap = rightPen + parcel.radius;
    }
  }

  // Separate circle from solid rectangle
  parcel.x += nx * overlap;
  parcel.y += ny * overlap;

  // Reflect velocity only if moving into the surface
  const vn = parcel.vx * nx + parcel.vy * ny;
  if (vn < 0) {
    const bounce = Math.abs(vn) > 22 ? restitution : 0;
    parcel.vx -= (1 + bounce) * vn * nx;
    parcel.vy -= (1 + bounce) * vn * ny;

    if (Math.abs(vn) > 95) {
      spawnSplash(closestX, closestY, 5);
    }

    // Gentle tangential damping when resting on horizontal surfaces
    if (Math.abs(ny) > 0.7) {
      parcel.vx *= 0.94;
    }
  }

  return true;
}

/**
 * Guides a water parcel gently along nearby connected water channels so it follows
 * the grain elevator's pipe network toward upper platforms and cisterns.
 * @param {WaterParcel} parcel
 * @param {number} deltaTime
 */
function guideParcelAlongChannels(parcel, deltaTime) {
  for (let i = 0; i < WORLD.channels.length; i += 1) {
    const c = WORLD.channels[i];
    if (!c.hasWater) {
      continue;
    }
    const dx = c.x2 - c.x1;
    const dy = c.y2 - c.y1;
    const lenSq = dx * dx + dy * dy || 1;
    const len = Math.sqrt(lenSq);
    const t = ((parcel.x - c.x1) * dx + (parcel.y - c.y1) * dy) / lenSq;
    if (t < 0 || t > 1) {
      continue;
    }
    const cx = c.x1 + t * dx;
    const cy = c.y1 + t * dy;
    const dist = Math.hypot(parcel.x - cx, parcel.y - cy);
    if (dist <= c.thickness * 0.9 + parcel.radius) {
      const ux = dx / len;
      const uy = dy / len;
      // Gentle flow boost along the channel direction
      parcel.vx += ux * 110 * deltaTime;
      parcel.vy += uy * 110 * deltaTime;
      break;
    }
  }
}

const state = {
  canvas: null,
  ctx: null,
  isRunning: false,
  rafId: null,
  lastTimestamp: 0,
  elapsedTime: 0,
  screen: GAME_STATES.MENU, // MENU | INSTRUCTIONS | PLAYING | PAUSED | LEVEL_COMPLETE | GAME_OVER
  soundEnabled: true,
  audioCtx: null,
  dom: {},
  particles: [],
  stars: [],
  waterParcels: [],
  screws: [],
  bumpers: [],
  hoppers: [],
  bounceRipples: [],
  splashes: [],
  selectedScrew: null,
  hoveredScrew: null,
  isDraggingScrew: false,
  keys: {
    rotateLeft: false,
    rotateRight: false,
  },
  currentLevel: 1,
  deliveredCount: 0,
  targetDeliveries: LEVEL_1_CONFIG.targetDeliveries,
  score: 0,
  levelComplete: false,
  celebrationTimer: 0,
};

/**
 * Spawns a brief expanding visual bounce effect at a bumper impact point.
 * @param {number} x
 * @param {number} y
 */
function spawnBounceRipple(x, y) {
  state.bounceRipples.push({ x, y, radius: 4, life: 1 });
}

/**
 * Spawns small blue water splash droplets at an impact or discharge point.
 * @param {number} x
 * @param {number} y
 * @param {number} [count=5]
 */
function spawnSplash(x, y, count = 5) {
  if (state.splashes.length > 90) {
    return;
  }
  for (let i = 0; i < count; i += 1) {
    const angle = -Math.PI + Math.random() * Math.PI;
    const speed = 45 + Math.random() * 95;
    state.splashes.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 20,
      r: 2 + Math.random() * 2.5,
      life: 1,
    });
  }
}

/**
 * Loads a level configuration cleanly without resetting the entire application.
 * @param {number} levelNumber
 */
function loadLevel(levelNumber) {
  const cfg = levelNumber === 2 ? LEVEL_2_CONFIG : LEVEL_1_CONFIG;
  state.currentLevel = cfg.number;
  state.deliveredCount = 0;
  state.targetDeliveries = cfg.targetDeliveries;
  state.levelComplete = false;
  state.selectedScrew = null;
  state.isDraggingScrew = false;
  state.bounceRipples = [];
  state.splashes = [];
  state.celebrationTimer = 0;

  state.screws = cfg.screws.map((item) => new ArchimedesScrew(item));
  state.bumpers = cfg.bumpers.map((item) => new AngledBumper(item));
  state.hoppers = cfg.hoppers.map((item) => new CloggedHopper(item));

  const tank = WORLD.collectionTank;
  const count = cfg.parcelCount || 5;
  state.waterParcels = [];
  for (let i = 0; i < count; i += 1) {
    const px = tank.x + 24 + (i * (tank.width - 48)) / Math.max(1, count - 1);
    const py = tank.y + 18 + (i % 2) * 10;
    const vx = (i % 2 === 0 ? 1 : -1) * (10 + i * 2);
    state.waterParcels.push(new WaterParcel(px, py, 12, vx, 0, 420));
  }
}

/**
 * Loads the dedicated Level 1 configuration (1 tank, 2 screws, 3 bumpers, 1 clogged hopper).
 */
function loadLevel1() {
  state.score = 0;
  loadLevel(1);
}

/**
 * Initializes four clogged auger hoppers blocking incorrect pathways in the elevator.
 */
function initHoppers() {
  state.hoppers = [
    new CloggedHopper({ x: 245, y: 224, width: 58, height: 44, label: "CLOGGED" }),
    new CloggedHopper({ x: 845, y: 224, width: 58, height: 44, label: "CLOGGED" }),
    new CloggedHopper({ x: 695, y: 330, width: 58, height: 44, label: "CLOGGED" }),
    new CloggedHopper({ x: 805, y: 436, width: 58, height: 44, label: "CLOGGED" }),
  ];
}

/**
 * Initializes six angled bumper walls with varied slopes and materials across the elevator.
 */
function initBumpers() {
  state.bumpers = [
    new AngledBumper({ x1: 215, y1: 230, x2: 335, y2: 262, thickness: 14, material: "metal", restitution: 0.78 }),
    new AngledBumper({ x1: 865, y1: 262, x2: 985, y2: 224, thickness: 14, material: "metal", restitution: 0.78 }),
    new AngledBumper({ x1: 375, y1: 336, x2: 495, y2: 368, thickness: 15, material: "wood", restitution: 0.68 }),
    new AngledBumper({ x1: 705, y1: 368, x2: 830, y2: 326, thickness: 15, material: "wood", restitution: 0.68 }),
    new AngledBumper({ x1: 225, y1: 448, x2: 345, y2: 416, thickness: 14, material: "metal", restitution: 0.75 }),
    new AngledBumper({ x1: 855, y1: 418, x2: 975, y2: 454, thickness: 14, material: "wood", restitution: 0.7 }),
  ];
}

/**
 * Initializes three Archimedes screw-pumps at different heights along the channels.
 */
function initScrews() {
  state.screws = [
    new ArchimedesScrew({
      x: 162,
      y: 556,
      endX: 295,
      endY: 468,
      radius: 17,
      rotationSpeed: 4.4,
      liftSpeed: 120,
      label: "LOWER PUMP",
    }),
    new ArchimedesScrew({
      x: 345,
      y: 470,
      endX: 465,
      endY: 364,
      radius: 17,
      rotationSpeed: 5.0,
      liftSpeed: 132,
      label: "MID PUMP",
    }),
    new ArchimedesScrew({
      x: 505,
      y: 364,
      endX: 645,
      endY: 256,
      radius: 18,
      rotationSpeed: 5.6,
      liftSpeed: 140,
      label: "UPPER PUMP",
    }),
  ];
}

/**
 * Spawns five blue water parcels inside the bottom-left collection tank.
 */
function initWaterParcels() {
  const tank = WORLD.collectionTank;
  state.waterParcels = [];
  for (let i = 0; i < 5; i += 1) {
    const px = tank.x + 28 + i * 28;
    const py = tank.y + 18 + (i % 2) * 10;
    const vx = (i % 2 === 0 ? 1 : -1) * (10 + i * 2);
    state.waterParcels.push(new WaterParcel(px, py, 12, vx, 0, 420));
  }
}

/**
 * Dedicated Level 1 configuration with a simple puzzle layout.
 */
const LEVEL_1_CONFIG = Object.freeze({
  number: 1,
  name: "The First Harvest Lift",
  targetDeliveries: 5,
  screws: [
    {
      x: 162,
      y: 556,
      endX: 295,
      endY: 440,
      radius: 17,
      rotationSpeed: 4.5,
      liftSpeed: 126,
      label: "LOWER PUMP",
    },
    {
      x: 318,
      y: 416,
      endX: 220,
      endY: 160,
      radius: 18,
      rotationSpeed: 5.1,
      liftSpeed: 142,
      label: "UPPER PUMP",
    },
  ],
  bumpers: [
    { x1: 250, y1: 250, x2: 365, y2: 282, thickness: 14, material: "metal", restitution: 0.78 },
    { x1: 375, y1: 356, x2: 495, y2: 388, thickness: 15, material: "wood", restitution: 0.68 },
    { x1: 225, y1: 448, x2: 345, y2: 416, thickness: 14, material: "metal", restitution: 0.75 },
  ],
  hoppers: [
    { x: 695, y: 330, width: 58, height: 44, label: "CLOGGED" },
  ],
});

/**
 * Dedicated Level 2 configuration loaded seamlessly via "Next Level".
 * Features 4 screw-pumps, 8 angled bumper walls, 2 clogged hoppers,
 * and an 8-parcel water delivery target across multiple connected routes.
 */
const LEVEL_2_CONFIG = Object.freeze({
  number: 2,
  name: "Twin Terrace Cascade",
  targetDeliveries: 8,
  parcelCount: 8,
  screws: [
    // Route A: Collection tank -> Level 2 -> Level 3
    {
      x: 162,
      y: 556,
      endX: 295,
      endY: 468,
      radius: 17,
      rotationSpeed: 4.8,
      liftSpeed: 132,
      label: "LOWER PUMP",
    },
    {
      x: 345,
      y: 470,
      endX: 465,
      endY: 364,
      radius: 17,
      rotationSpeed: 5.2,
      liftSpeed: 140,
      label: "MID-WEST PUMP",
    },
    // Route B: Level 3 -> Upper West Cistern
    {
      x: 505,
      y: 364,
      endX: 245,
      endY: 160,
      radius: 18,
      rotationSpeed: 5.8,
      liftSpeed: 152,
      label: "UPPER-WEST PUMP",
    },
    // Alternative Route C: Level 3 -> Level 4 -> Upper East Cistern
    {
      x: 695,
      y: 364,
      endX: 940,
      endY: 160,
      radius: 18,
      rotationSpeed: 5.6,
      liftSpeed: 150,
      label: "UPPER-EAST PUMP",
    },
  ],
  bumpers: [
    { x1: 215, y1: 230, x2: 335, y2: 262, thickness: 14, material: "metal", restitution: 0.78 },
    { x1: 865, y1: 262, x2: 985, y2: 224, thickness: 14, material: "metal", restitution: 0.78 },
    { x1: 375, y1: 336, x2: 495, y2: 368, thickness: 15, material: "wood", restitution: 0.68 },
    { x1: 705, y1: 368, x2: 830, y2: 326, thickness: 15, material: "wood", restitution: 0.68 },
    { x1: 225, y1: 448, x2: 345, y2: 416, thickness: 14, material: "metal", restitution: 0.75 },
    { x1: 855, y1: 418, x2: 975, y2: 454, thickness: 14, material: "wood", restitution: 0.7 },
    { x1: 540, y1: 245, x2: 660, y2: 270, thickness: 13, material: "metal", restitution: 0.76 },
    { x1: 445, y1: 520, x2: 565, y2: 492, thickness: 13, material: "wood", restitution: 0.72 },
  ],
  hoppers: [
    {
      x: 245,
      y: 224,
      width: 58,
      height: 44,
      label: "CLOGGED",
      moveSpeed: 72,
      moveDir: 1,
      minX: 230,
      maxX: 530,
    },
    {
      x: 695,
      y: 330,
      width: 58,
      height: 44,
      label: "CLOGGED",
      moveSpeed: 88,
      moveDir: -1,
      minX: 410,
      maxX: 800,
    },
  ],
});

/**
 * Formal game state machine constants.
 */
const GAME_STATES = Object.freeze({
  MENU: "MENU",
  INSTRUCTIONS: "INSTRUCTIONS",
  PLAYING: "PLAYING",
  PAUSED: "PAUSED",
  LEVEL_COMPLETE: "LEVEL_COMPLETE",
  GAME_OVER: "GAME_OVER",
});

/**
 * Generates static background stars and floating golden chaff particles.
 */
function initDecorData() {
  state.stars = [
    { x: 60, y: 48, r: 1.3, phase: 0.2 },
    { x: 345, y: 36, r: 1.2, phase: 1.1 },
    { x: 465, y: 74, r: 1.5, phase: 2.3 },
    { x: 585, y: 44, r: 1.0, phase: 0.7 },
    { x: 705, y: 68, r: 1.3, phase: 1.9 },
    { x: 830, y: 38, r: 1.6, phase: 2.8 },
    { x: 1140, y: 52, r: 1.4, phase: 0.4 },
    { x: 42, y: 120, r: 1.1, phase: 1.6 },
    { x: 1156, y: 132, r: 1.2, phase: 2.1 },
  ];

  state.particles = [];
  for (let i = 0; i < 28; i += 1) {
    state.particles.push({
      x: (i * 47) % GAME_CONFIG.WIDTH,
      y: 90 + ((i * 41) % 490),
      vx: 7 + (i % 5) * 3.5,
      vy: -2.5 + (i % 3) * 2,
      r: 1.1 + (i % 3) * 0.65,
      alpha: 0.14 + (i % 4) * 0.07,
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

let lastPumpToneTime = 0;

function playPumpSound() {
  const now = performance.now();
  if (now - lastPumpToneTime < 140) {
    return;
  }
  lastPumpToneTime = now;
  playUiTone(290);
}

function playBumperSound(material) {
  playUiTone(material === "metal" ? 640 : 380);
}

function playDeliverySound() {
  playUiTone(720);
  setTimeout(() => playUiTone(920), 75);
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
    levelIntroModal: document.getElementById("levelIntroModal"),
    startLevelBtn: document.getElementById("startLevelBtn"),
    victoryModal: document.getElementById("victoryModal"),
    victoryBadge: document.getElementById("victoryBadge"),
    victoryTitle: document.getElementById("victoryTitle"),
    victoryMessage: document.getElementById("victoryMessage"),
    victoryScore: document.getElementById("victoryScore"),
    victoryDelivered: document.getElementById("victoryDelivered"),
    nextLevelBtn: document.getElementById("nextLevelBtn"),
    playAgainBtn: document.getElementById("playAgainBtn"),
    gameHud: document.getElementById("gameHud"),
    hudLevel: document.getElementById("hudLevel"),
    hudScore: document.getElementById("hudScore"),
    hudDelivered: document.getElementById("hudDelivered"),
    hudProgressFill: document.getElementById("hudProgressFill"),
    hudStatus: document.getElementById("hudStatus"),
    pauseBtn: document.getElementById("pauseBtn"),
    restartBtn: document.getElementById("restartBtn"),
    pauseModal: document.getElementById("pauseModal"),
    resumeBtn: document.getElementById("resumeBtn"),
    pauseRestartBtn: document.getElementById("pauseRestartBtn"),
    pauseMenuBtn: document.getElementById("pauseMenuBtn"),
    backToMenuBtn: document.getElementById("backToMenuBtn"),
  };

  if (state.dom.playBtn) {
    state.dom.playBtn.addEventListener("click", handlePlayClick);
  }
  if (state.dom.startLevelBtn) {
    state.dom.startLevelBtn.addEventListener("click", handleStartLevelClick);
  }
  if (state.dom.nextLevelBtn) {
    state.dom.nextLevelBtn.addEventListener("click", handleNextLevelClick);
  }
  if (state.dom.playAgainBtn) {
    state.dom.playAgainBtn.addEventListener("click", handlePlayAgainClick);
  }
  if (state.dom.pauseBtn) {
    state.dom.pauseBtn.addEventListener("click", handlePauseToggle);
  }
  if (state.dom.resumeBtn) {
    state.dom.resumeBtn.addEventListener("click", handleResumeClick);
  }
  if (state.dom.restartBtn) {
    state.dom.restartBtn.addEventListener("click", handleRestartClick);
  }
  if (state.dom.pauseRestartBtn) {
    state.dom.pauseRestartBtn.addEventListener("click", handleRestartClick);
  }
  if (state.dom.pauseMenuBtn) {
    state.dom.pauseMenuBtn.addEventListener("click", handleBackToMenu);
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

function updateHudDOM() {
  if (!state.dom.gameHud) {
    return;
  }
  const showHud = state.screen === GAME_STATES.PLAYING || state.screen === GAME_STATES.PAUSED;
  state.dom.gameHud.classList.toggle("hidden", !showHud);

  if (state.dom.hudLevel) {
    state.dom.hudLevel.textContent = String(state.currentLevel);
  }
  if (state.dom.hudScore) {
    state.dom.hudScore.textContent = String(state.score);
  }
  if (state.dom.hudDelivered) {
    state.dom.hudDelivered.textContent = `${state.deliveredCount} / ${state.targetDeliveries}`;
  }
  if (state.dom.hudProgressFill) {
    const pct = Math.max(0, Math.min(100, (state.deliveredCount / state.targetDeliveries) * 100));
    state.dom.hudProgressFill.style.width = `${pct}%`;
  }
  if (state.dom.hudStatus) {
    state.dom.hudStatus.textContent =
      state.screen === GAME_STATES.PAUSED
        ? "Game Paused"
        : state.currentLevel === 1
          ? `Deliver ${state.targetDeliveries} parcels to West Cistern`
          : `Deliver ${state.targetDeliveries} parcels to Upper Cisterns`;
  }
  if (state.dom.pauseBtn) {
    state.dom.pauseBtn.textContent = state.screen === GAME_STATES.PAUSED ? "Resume" : "Pause";
  }
}

/**
 * Centralized state transition helper ensuring overlays stay in sync.
 * @param {string} nextState
 */
function setGameState(nextState) {
  state.screen = nextState;

  if (state.dom.mainMenu) {
    state.dom.mainMenu.classList.toggle("hidden", nextState !== GAME_STATES.MENU);
  }
  if (state.dom.instructionsModal) {
    state.dom.instructionsModal.classList.toggle("hidden", nextState !== GAME_STATES.INSTRUCTIONS);
  }
  if (state.dom.pauseModal) {
    state.dom.pauseModal.classList.toggle("hidden", nextState !== GAME_STATES.PAUSED);
  }
  if (state.dom.victoryModal) {
    const showVictory = nextState === GAME_STATES.LEVEL_COMPLETE || nextState === GAME_STATES.GAME_OVER;
    state.dom.victoryModal.classList.toggle("hidden", !showVictory);
  }

  updateHudDOM();
}

function handlePlayClick() {
  playUiTone(620);
  loadLevel1();
  if (state.dom.levelIntroModal) {
    state.dom.levelIntroModal.classList.remove("hidden");
  }
  if (state.dom.mainMenu) {
    state.dom.mainMenu.classList.add("hidden");
  }
  if (state.dom.instructionsModal) {
    state.dom.instructionsModal.classList.add("hidden");
  }
  if (state.dom.pauseModal) {
    state.dom.pauseModal.classList.add("hidden");
  }
  state.screen = "levelIntro";
  updateHudDOM();
}

function handleStartLevelClick() {
  playUiTone(680);
  if (state.dom.levelIntroModal) {
    state.dom.levelIntroModal.classList.add("hidden");
  }
  setGameState(GAME_STATES.PLAYING);
}

function handlePauseToggle() {
  if (state.screen === GAME_STATES.PLAYING) {
    playUiTone(440);
    setGameState(GAME_STATES.PAUSED);
  } else if (state.screen === GAME_STATES.PAUSED) {
    handleResumeClick();
  }
}

function handleResumeClick() {
  playUiTone(580);
  setGameState(GAME_STATES.PLAYING);
}

function handleRestartClick() {
  playUiTone(520);
  loadLevel(state.currentLevel);
  setGameState(GAME_STATES.PLAYING);
}

function handleBackToMenu() {
  playUiTone(440);
  if (state.dom.levelIntroModal) {
    state.dom.levelIntroModal.classList.add("hidden");
  }
  setGameState(GAME_STATES.MENU);
}

function showVictoryScreen() {
  state.levelComplete = true;
  state.score += 250; // Level completion bonus
  const isFinalLevel = state.currentLevel >= 2;

  if (state.dom.victoryBadge) {
    state.dom.victoryBadge.textContent = isFinalLevel ? "FINAL VICTORY" : `LEVEL ${state.currentLevel}`;
  }
  if (state.dom.victoryTitle) {
    state.dom.victoryTitle.textContent = isFinalLevel
      ? "ALL LEVELS COMPLETED!"
      : `LEVEL ${state.currentLevel} COMPLETED!`;
  }
  if (state.dom.victoryScore) {
    state.dom.victoryScore.textContent = String(state.score);
  }
  if (state.dom.victoryDelivered) {
    state.dom.victoryDelivered.textContent = `${state.deliveredCount} / ${state.targetDeliveries}`;
  }
  if (state.dom.victoryMessage) {
    state.dom.victoryMessage.textContent = isFinalLevel
      ? "Master engineer! You delivered water through every terrace of Granary Archimedes."
      : "All 5 water parcels reached the West Cistern! Ready for Level 2?";
  }
  if (state.dom.nextLevelBtn) {
    state.dom.nextLevelBtn.style.display = isFinalLevel ? "none" : "inline-flex";
  }

  setGameState(isFinalLevel ? GAME_STATES.GAME_OVER : GAME_STATES.LEVEL_COMPLETE);
}

function handleNextLevelClick() {
  playUiTone(680);
  loadLevel(2);
  setGameState(GAME_STATES.PLAYING);
}

function handlePlayAgainClick() {
  playUiTone(560);
  if (state.screen === GAME_STATES.GAME_OVER) {
    loadLevel1();
  } else {
    loadLevel(state.currentLevel);
  }
  setGameState(GAME_STATES.PLAYING);
}

function handleInstructionsOpen() {
  playUiTone(520);
  setGameState(GAME_STATES.INSTRUCTIONS);
}

function handleInstructionsClose() {
  playUiTone(420);
  setGameState(GAME_STATES.MENU);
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
  loadLevel1();
  initMenuUI();
  initInput();
  handleResize();
  window.addEventListener("resize", handleResize);

  state.rafId = requestAnimationFrame(gameLoop);
}

/**
 * Converts a mouse event's client coordinates to the 1200x700 canvas coordinate space.
 * @param {MouseEvent} event
 * @returns {{x: number, y: number}}
 */
function getCanvasMousePos(event) {
  const rect = state.canvas.getBoundingClientRect();
  const scaleX = state.canvas.width / rect.width;
  const scaleY = state.canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

/**
 * Finds the topmost screw-pump under the given canvas coordinates.
 * @param {number} mx
 * @param {number} my
 * @returns {ArchimedesScrew|null}
 */
function findScrewAt(mx, my) {
  for (let i = state.screws.length - 1; i >= 0; i -= 1) {
    if (state.screws[i].hitTest(mx, my)) {
      return state.screws[i];
    }
  }
  return null;
}

/**
 * Wires mouse events for clicking, dragging, and rotating Archimedes screw-pumps.
 */
function initInput() {
  if (!state.canvas) {
    return;
  }

  state.canvas.addEventListener("mousedown", (event) => {
    if (state.screen !== GAME_STATES.PLAYING) {
      return;
    }
    const pos = getCanvasMousePos(event);
    const hit = findScrewAt(pos.x, pos.y);
    if (hit) {
      event.preventDefault();
      state.selectedScrew = hit;
      state.isDraggingScrew = true;
      state.canvas.style.cursor = "grabbing";
      playUiTone(480);
    } else {
      state.selectedScrew = null;
      state.isDraggingScrew = false;
    }
  });

  state.canvas.addEventListener("mousemove", (event) => {
    if (state.screen !== GAME_STATES.PLAYING) {
      state.hoveredScrew = null;
      state.canvas.style.cursor = "default";
      return;
    }
    const pos = getCanvasMousePos(event);

    // Lock interaction exclusively to the dragged pump to prevent accidental selection
    if (state.isDraggingScrew && state.selectedScrew) {
      const angle = Math.atan2(pos.y - state.selectedScrew.y, pos.x - state.selectedScrew.x);
      state.selectedScrew.setAlignmentAngle(angle);
      playPumpSound();
      state.canvas.style.cursor = "grabbing";
      return;
    }

    const hit = findScrewAt(pos.x, pos.y);
    state.hoveredScrew = hit;
    state.canvas.style.cursor = hit ? "grab" : "default";
  });

  const endDrag = () => {
    if (state.isDraggingScrew) {
      state.isDraggingScrew = false;
      if (state.canvas) {
        state.canvas.style.cursor = state.hoveredScrew ? "grab" : "default";
      }
    }
  };

  window.addEventListener("mouseup", endDrag);
  state.canvas.addEventListener("mouseleave", endDrag);

  window.addEventListener("keydown", (event) => {
    if (state.screen !== GAME_STATES.PLAYING) {
      return;
    }

    const key = event.key;
    if (key === "a" || key === "A") {
      state.keys.rotateLeft = true;
      if (!state.selectedScrew && state.screws.length > 0) {
        state.selectedScrew = state.screws[0];
      }
    } else if (key === "d" || key === "D") {
      state.keys.rotateRight = true;
      if (!state.selectedScrew && state.screws.length > 0) {
        state.selectedScrew = state.screws[0];
      }
    } else if (key === "ArrowLeft" || key === "ArrowUp") {
      event.preventDefault();
      cycleSelectedScrew(-1);
    } else if (key === "ArrowRight" || key === "ArrowDown") {
      event.preventDefault();
      cycleSelectedScrew(1);
    }
  });

  window.addEventListener("keyup", (event) => {
    const key = event.key;
    if (key === "a" || key === "A") {
      state.keys.rotateLeft = false;
    } else if (key === "d" || key === "D") {
      state.keys.rotateRight = false;
    }
  });

  window.addEventListener("blur", () => {
    state.keys.rotateLeft = false;
    state.keys.rotateRight = false;
  });
}

/**
 * Cycles the currently selected screw-pump by delta (-1 previous, +1 next).
 * @param {number} delta
 */
function cycleSelectedScrew(delta) {
  if (state.screws.length === 0) {
    return;
  }
  const currentIndex = state.selectedScrew ? state.screws.indexOf(state.selectedScrew) : -1;
  const nextIndex = (currentIndex + delta + state.screws.length) % state.screws.length;
  state.selectedScrew = state.screws[nextIndex];
  playUiTone(460 + nextIndex * 40);
}

function handleResize() {
  if (!state.canvas) {
    return;
  }
  if (state.canvas.width !== GAME_CONFIG.WIDTH || state.canvas.height !== GAME_CONFIG.HEIGHT) {
    state.canvas.width = GAME_CONFIG.WIDTH;
    state.canvas.height = GAME_CONFIG.HEIGHT;
  }
}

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

function update(deltaTime) {
  if (state.screen === GAME_STATES.PAUSED) {
    return;
  }

  const { WIDTH, HEIGHT } = GAME_CONFIG;
  for (let i = 0; i < state.particles.length; i += 1) {
    const p = state.particles[i];
    p.x += p.vx * deltaTime;
    p.y += (p.vy + Math.sin(state.elapsedTime * 0.9 + i) * 3.5) * deltaTime;
    if (p.x > WIDTH + 10) {
      p.x = -10;
    }
    if (p.y < 60) {
      p.y = HEIGHT * 0.78;
    } else if (p.y > HEIGHT * 0.85) {
      p.y = 90;
    }
  }

  // Manual keyboard rotation of the selected screw-pump (A / D)
  if (state.screen === GAME_STATES.PLAYING && state.selectedScrew) {
    const manualRotateSpeed = 1.85; // radians per second
    if (state.keys.rotateLeft && !state.keys.rotateRight) {
      state.selectedScrew.setAlignmentAngle(state.selectedScrew.angle - manualRotateSpeed * deltaTime);
    } else if (state.keys.rotateRight && !state.keys.rotateLeft) {
      state.selectedScrew.setAlignmentAngle(state.selectedScrew.angle + manualRotateSpeed * deltaTime);
    }
  }

  for (let i = 0; i < state.screws.length; i += 1) {
    state.screws[i].update(deltaTime);
  }

  for (let i = 0; i < state.bumpers.length; i += 1) {
    state.bumpers[i].update(deltaTime);
  }

  for (let i = 0; i < state.hoppers.length; i += 1) {
    state.hoppers[i].update(deltaTime, state.elapsedTime);
  }

  for (let i = state.bounceRipples.length - 1; i >= 0; i -= 1) {
    const r = state.bounceRipples[i];
    r.radius += deltaTime * 68;
    r.life -= deltaTime * 2.8;
    if (r.life <= 0) {
      state.bounceRipples.splice(i, 1);
    }
  }

  for (let i = state.splashes.length - 1; i >= 0; i -= 1) {
    const s = state.splashes[i];
    s.vy += 320 * deltaTime;
    s.x += s.vx * deltaTime;
    s.y += s.vy * deltaTime;
    s.life -= deltaTime * 2.2;
    if (s.life <= 0) {
      state.splashes.splice(i, 1);
    }
  }

  // Continuous animated water celebration effect on victory / final completion screen
  if (state.screen === GAME_STATES.LEVEL_COMPLETE || state.screen === GAME_STATES.GAME_OVER) {
    state.celebrationTimer += deltaTime;
    if (state.celebrationTimer >= 0.16) {
      state.celebrationTimer = 0;
      const cistern = WORLD.cisterns[0];
      spawnSplash(cistern.x + cistern.width * 0.5, cistern.y + 12, 7);
      spawnSplash(GAME_CONFIG.WIDTH * 0.5, GAME_CONFIG.HEIGHT * 0.25, 5);
    }
  }

  for (let i = 0; i < state.waterParcels.length; i += 1) {
    const parcel = state.waterParcels[i];
    const inScrew = state.screws.some((screw) => screw.interactWithParcel(parcel, deltaTime));

    if (!inScrew) {
      guideParcelAlongChannels(parcel, deltaTime);
    }

    parcel.update(deltaTime, WORLD.collectionTank);

    // Collide with angled bumper walls (circle vs segment)
    for (let k = 0; k < state.bumpers.length; k += 1) {
      state.bumpers[k].resolveCollision(parcel);
    }

    // Collide with clogged auger hoppers
    for (let h = 0; h < state.hoppers.length; h += 1) {
      state.hoppers[h].resolveCollision(parcel);
    }

    // Collide with static solid platforms when not actively being lifted through a screw
    if (!inScrew) {
      for (let p = 0; p < WORLD.platforms.length; p += 1) {
        resolveCircleVsAABB(parcel, WORLD.platforms[p], 0.36);
      }
    }

    // Check successful delivery into the upper cistern(s)
    // Level 1 targets West Cistern; Level 2 allows both West & East Cisterns
    let delivered = false;
    const cisternCount = state.currentLevel === 2 ? WORLD.cisterns.length : 1;
    for (let cIdx = 0; cIdx < cisternCount; cIdx += 1) {
      const cistern = WORLD.cisterns[cIdx];
      if (
        state.screen === GAME_STATES.PLAYING &&
        parcel.x > cistern.x &&
        parcel.x < cistern.x + cistern.width &&
        parcel.y > cistern.y &&
        parcel.y < cistern.y + cistern.height
      ) {
        delivered = true;
        break;
      }
    }

    if (delivered) {
      state.deliveredCount += 1;
      state.score += 150;
      spawnSplash(parcel.x, parcel.y, 14);
      spawnBounceRipple(parcel.x, parcel.y);
      playDeliverySound();
      // Remove delivered parcel
      state.waterParcels.splice(i, 1);
      i -= 1;
      updateHudDOM();
      if (state.deliveredCount >= state.targetDeliveries) {
        showVictoryScreen();
      }
    }
  }
}

function render(ctx) {
  const { WIDTH, HEIGHT } = GAME_CONFIG;
  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  drawSkyAndHills(ctx, WIDTH, HEIGHT);
  drawWindmill(ctx, 600, 148);
  drawSupportBeams(ctx);
  drawLadders(ctx);
  drawSilos(ctx);
  drawWaterChannels(ctx);
  drawPlatforms(ctx);
  drawCisternTanks(ctx);
  drawCollectionTank(ctx);
  drawBumpers(ctx);
  drawHoppers(ctx);
  drawScrews(ctx);
  drawWaterParcels(ctx);
  drawSplashes(ctx);
  drawBounceRipples(ctx);
  drawEnvironmentDetails(ctx);
  drawAmbientParticles(ctx);

  if (
    state.screen === GAME_STATES.PLAYING ||
    state.screen === GAME_STATES.PAUSED ||
    state.screen === GAME_STATES.LEVEL_COMPLETE ||
    state.screen === GAME_STATES.GAME_OVER
  ) {
    drawLevelMarkers(ctx);
    if (state.screen === GAME_STATES.PLAYING) {
      drawControlGuide(ctx);
    }
  }
}

function drawSkyAndHills(ctx, width, height) {
  const { COLORS } = GAME_CONFIG;
  const horizonY = 590;

  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGrad.addColorStop(0, COLORS.SKY_TOP);
  skyGrad.addColorStop(0.58, COLORS.SKY_MID);
  skyGrad.addColorStop(1, COLORS.SKY_BOTTOM);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, horizonY);

  const glowGrad = ctx.createRadialGradient(width * 0.5, horizonY - 120, 40, width * 0.5, horizonY - 120, 560);
  glowGrad.addColorStop(0, COLORS.HORIZON_GLOW);
  glowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glowGrad;
  ctx.fillRect(0, 0, width, horizonY);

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
  ctx.quadraticCurveTo(260, horizonY - 120, 580, horizonY - 56);
  ctx.quadraticCurveTo(880, horizonY + 8, width, horizonY - 104);
  ctx.lineTo(width, horizonY + 20);
  ctx.lineTo(0, horizonY + 20);
  ctx.closePath();
  ctx.fill();

  // Near rolling hill
  ctx.fillStyle = COLORS.HILL_NEAR;
  ctx.beginPath();
  ctx.moveTo(0, horizonY);
  ctx.quadraticCurveTo(320, horizonY - 58, 620, horizonY - 22);
  ctx.quadraticCurveTo(940, horizonY - 68, width, horizonY - 24);
  ctx.lineTo(width, horizonY + 20);
  ctx.lineTo(0, horizonY + 20);
  ctx.closePath();
  ctx.fill();
}

function drawWindmill(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = "rgba(38, 30, 22, 0.72)";
  ctx.beginPath();
  ctx.moveTo(x - 20, y + 140);
  ctx.lineTo(x - 8, y);
  ctx.lineTo(x + 8, y);
  ctx.lineTo(x + 20, y + 140);
  ctx.closePath();
  ctx.fill();

  ctx.translate(x, y);
  ctx.rotate(state.elapsedTime * 0.25);
  ctx.strokeStyle = "rgba(78, 61, 43, 0.7)";
  ctx.fillStyle = "rgba(180, 145, 92, 0.16)";
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 4; i += 1) {
    ctx.rotate(Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -64);
    ctx.stroke();
    ctx.fillRect(3, -60, 12, 40);
  }
  ctx.restore();
}

function drawSupportBeams(ctx) {
  const { COLORS } = GAME_CONFIG;
  ctx.save();

  for (let i = 0; i < WORLD.beams.length; i += 1) {
    const b = WORLD.beams[i];
    const grad = ctx.createLinearGradient(b.x, 0, b.x + b.w, 0);
    grad.addColorStop(0, COLORS.WOOD_DARK);
    grad.addColorStop(0.5, COLORS.WOOD_MID);
    grad.addColorStop(1, COLORS.WOOD_DARK);
    ctx.fillStyle = grad;
    ctx.fillRect(b.x, b.y, b.w, b.h);

    // Subtle timber border & rivet ticks
    ctx.strokeStyle = "rgba(18, 11, 6, 0.65)";
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1);

    ctx.fillStyle = "#2b1d12";
    ctx.fillRect(b.x + 3, b.y + 6, b.w - 6, 3);
    ctx.fillRect(b.x + 3, b.y + b.h - 9, b.w - 6, 3);
  }

  ctx.restore();
}

function drawLadders(ctx) {
  ctx.save();
  ctx.strokeStyle = "#6e4b2a";
  ctx.lineWidth = 3;
  for (let i = 0; i < WORLD.ladders.length; i += 1) {
    const l = WORLD.ladders[i];
    ctx.beginPath();
    ctx.moveTo(l.x, l.topY);
    ctx.lineTo(l.x, l.bottomY);
    ctx.moveTo(l.x + 26, l.topY);
    ctx.lineTo(l.x + 26, l.bottomY);
    for (let y = l.topY + 14; y < l.bottomY; y += 18) {
      ctx.moveTo(l.x, y);
      ctx.lineTo(l.x + 26, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawGrainTexture(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = GAME_CONFIG.COLORS.GRAIN_BASE;
  ctx.fillRect(x, y, w, h);

  // Textured grain speckles
  for (let gy = y + 4; gy < y + h - 2; gy += 7) {
    for (let gx = x + 4; gx < x + w - 2; gx += 8) {
      const shift = ((gx * 3 + gy * 7) % 5) - 2;
      ctx.fillStyle = (gx + gy) % 14 === 0 ? "#edd07d" : GAME_CONFIG.COLORS.GRAIN_DARK;
      ctx.beginPath();
      ctx.arc(gx + shift, gy, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawSilos(ctx) {
  const { COLORS } = GAME_CONFIG;
  for (let i = 0; i < WORLD.silos.length; i += 1) {
    const s = WORLD.silos[i];
    const radius = s.w * 0.5;

    ctx.save();
    // Silo body
    const bodyGrad = ctx.createLinearGradient(s.x, 0, s.x + s.w, 0);
    bodyGrad.addColorStop(0, COLORS.SILO_DARK);
    bodyGrad.addColorStop(0.32, COLORS.SILO_LIGHT);
    bodyGrad.addColorStop(0.7, COLORS.SILO_MID);
    bodyGrad.addColorStop(1, COLORS.SILO_DARK);
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(s.x, s.y, s.w, s.h);

    // Metal hoops
    ctx.strokeStyle = "rgba(25, 19, 13, 0.58)";
    ctx.lineWidth = 2;
    for (let by = s.y + 28; by < s.y + s.h; by += 34) {
      ctx.beginPath();
      ctx.moveTo(s.x, by);
      ctx.lineTo(s.x + s.w, by);
      ctx.stroke();
    }

    // Domed roof
    const roofGrad = ctx.createLinearGradient(s.x, s.y - radius * 0.7, s.x + s.w, s.y);
    roofGrad.addColorStop(0, "#3a2a1c");
    roofGrad.addColorStop(0.45, "#785c3f");
    roofGrad.addColorStop(1, COLORS.SILO_ROOF);
    ctx.fillStyle = roofGrad;
    ctx.beginPath();
    ctx.moveTo(s.x - 3, s.y);
    ctx.quadraticCurveTo(s.x + radius, s.y - radius * 0.9, s.x + s.w + 3, s.y);
    ctx.closePath();
    ctx.fill();

    // Cutaway sight-glass showing decorative grain texture
    const winW = Math.max(18, s.w * 0.34);
    const winH = Math.min(82, s.h * 0.44);
    const winX = s.x + (s.w - winW) * 0.5;
    const winY = s.y + 38;
    ctx.fillStyle = "#1b140d";
    ctx.fillRect(winX, winY, winW, winH);

    const fillH = Math.round(winH * s.grainLevel);
    drawGrainTexture(ctx, winX + 2, winY + winH - fillH, winW - 4, fillH - 2);

    ctx.strokeStyle = "#2b1f14";
    ctx.lineWidth = 2;
    ctx.strokeRect(winX, winY, winW, winH);

    ctx.restore();
  }
}

function drawWaterChannels(ctx) {
  const { COLORS } = GAME_CONFIG;
  ctx.save();
  ctx.lineCap = "round";

  for (let i = 0; i < WORLD.channels.length; i += 1) {
    const c = WORLD.channels[i];

    // Outer casing
    ctx.strokeStyle = COLORS.PIPE_DARK;
    ctx.lineWidth = c.thickness + 4;
    ctx.beginPath();
    ctx.moveTo(c.x1, c.y1);
    ctx.lineTo(c.x2, c.y2);
    ctx.stroke();

    // Pipe body
    ctx.strokeStyle = COLORS.PIPE_MID;
    ctx.lineWidth = c.thickness;
    ctx.beginPath();
    ctx.moveTo(c.x1, c.y1);
    ctx.lineTo(c.x2, c.y2);
    ctx.stroke();

    if (c.hasWater) {
      ctx.strokeStyle = COLORS.WATER_DEEP;
      ctx.lineWidth = Math.max(6, c.thickness * 0.5);
      ctx.beginPath();
      ctx.moveTo(c.x1, c.y1);
      ctx.lineTo(c.x2, c.y2);
      ctx.stroke();

      ctx.strokeStyle = COLORS.WATER_BRIGHT;
      ctx.lineWidth = Math.max(2.5, c.thickness * 0.22);
      ctx.setLineDash([14, 18]);
      ctx.lineDashOffset = -state.elapsedTime * 48;
      ctx.beginPath();
      ctx.moveTo(c.x1, c.y1);
      ctx.lineTo(c.x2, c.y2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Flanged end joints
    drawJoint(ctx, c.x1, c.y1, c.thickness * 0.56);
    drawJoint(ctx, c.x2, c.y2, c.thickness * 0.56);
  }

  ctx.restore();
}

function drawJoint(ctx, x, y, r) {
  ctx.fillStyle = "#4d6d7a";
  ctx.strokeStyle = "#1c282e";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawPlatforms(ctx) {
  const { COLORS } = GAME_CONFIG;
  for (let i = 0; i < WORLD.platforms.length; i += 1) {
    const p = WORLD.platforms[i];
    ctx.save();

    if (p.kind === "ground") {
      const soilGrad = ctx.createLinearGradient(0, p.y, 0, p.y + p.height);
      soilGrad.addColorStop(0, COLORS.SOIL_TOP);
      soilGrad.addColorStop(1, COLORS.SOIL_BOTTOM);
      ctx.fillStyle = soilGrad;
      ctx.fillRect(p.x, p.y, p.width, p.height);

      // Stone foundation cap along top of Level 1
      ctx.fillStyle = "#4a3f35";
      ctx.fillRect(p.x, p.y, p.width, 10);
      ctx.strokeStyle = "rgba(229, 185, 92, 0.22)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y + 0.5);
      ctx.lineTo(p.x + p.width, p.y + 0.5);
      ctx.stroke();

      // Furrow texture lines
      ctx.strokeStyle = "rgba(229, 185, 92, 0.06)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let fy = p.y + 28; fy < p.y + p.height; fy += 24) {
        ctx.moveTo(0, fy);
        ctx.lineTo(p.width, fy);
      }
      ctx.stroke();
    } else {
      // Wooden terraced platform deck
      const deckGrad = ctx.createLinearGradient(0, p.y, 0, p.y + p.height);
      deckGrad.addColorStop(0, COLORS.WOOD_HIGHLIGHT);
      deckGrad.addColorStop(0.28, COLORS.WOOD_LIGHT);
      deckGrad.addColorStop(0.75, COLORS.WOOD_MID);
      deckGrad.addColorStop(1, COLORS.WOOD_DARK);
      ctx.fillStyle = deckGrad;
      ctx.fillRect(p.x, p.y, p.width, p.height);

      // Plank seams
      ctx.strokeStyle = "rgba(28, 16, 8, 0.55)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(p.x + 0.5, p.y + 0.5, p.width - 1, p.height - 1);
      ctx.beginPath();
      for (let px = p.x + 42; px < p.x + p.width; px += 42) {
        ctx.moveTo(px, p.y);
        ctx.lineTo(px, p.y + p.height);
      }
      ctx.stroke();

      // Brass corner bolts
      ctx.fillStyle = "#d4a64a";
      for (let bx = p.x + 12; bx < p.x + p.width - 8; bx += 42) {
        ctx.beginPath();
        ctx.arc(bx, p.y + p.height * 0.5, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }
}

function drawCisternTanks(ctx) {
  const { COLORS } = GAME_CONFIG;
  for (let i = 0; i < WORLD.cisterns.length; i += 1) {
    const t = WORLD.cisterns[i];
    ctx.save();

    // Tank shell
    const shellGrad = ctx.createLinearGradient(t.x, 0, t.x + t.width, 0);
    shellGrad.addColorStop(0, "#293940");
    shellGrad.addColorStop(0.35, "#567582");
    shellGrad.addColorStop(0.75, "#3a535e");
    shellGrad.addColorStop(1, "#223036");
    ctx.fillStyle = shellGrad;
    ctx.fillRect(t.x, t.y, t.width, t.height);

    // Cutaway glass showing water level with gentle wave
    const glassX = t.x + 14;
    const glassY = t.y + 18;
    const glassW = t.width - 28;
    const glassH = t.height - 28;
    ctx.fillStyle = "#101b21";
    ctx.fillRect(glassX, glassY, glassW, glassH);

    const waterH = glassH * t.waterLevel;
    const waterTop = glassY + glassH - waterH;
    const waterGrad = ctx.createLinearGradient(0, waterTop, 0, glassY + glassH);
    waterGrad.addColorStop(0, COLORS.WATER_BRIGHT);
    waterGrad.addColorStop(0.22, COLORS.WATER_MID);
    waterGrad.addColorStop(1, COLORS.WATER_DEEP);

    ctx.fillStyle = waterGrad;
    ctx.beginPath();
    ctx.moveTo(glassX, glassY + glassH);
    for (let wx = 0; wx <= glassW; wx += 10) {
      const wave = Math.sin(state.elapsedTime * 2.6 + wx * 0.1 + i) * 2.2;
      ctx.lineTo(glassX + wx, waterTop + wave);
    }
    ctx.lineTo(glassX + glassW, glassY + glassH);
    ctx.closePath();
    ctx.fill();

    // Reinforcing metal bands
    ctx.strokeStyle = "#1c282e";
    ctx.lineWidth = 3;
    ctx.strokeRect(t.x, t.y, t.width, t.height);
    ctx.strokeRect(glassX, glassY, glassW, glassH);

    // Top rim cap
    ctx.fillStyle = "#4d6b78";
    ctx.fillRect(t.x - 6, t.y - 6, t.width + 12, 8);

    // Small label plaque
    ctx.fillStyle = "#e8d29c";
    ctx.font = '700 10px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(t.label, t.x + t.width * 0.5, t.y + 12);

    ctx.restore();
  }
}

function drawCrate(ctx, x, y, size) {
  ctx.save();
  ctx.fillStyle = "#694524";
  ctx.fillRect(x, y, size, size);
  ctx.strokeStyle = "#332010";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(x, y, size, size);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + size, y + size);
  ctx.moveTo(x + size, y);
  ctx.lineTo(x, y + size);
  ctx.stroke();
  ctx.restore();
}

function drawGrainSack(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = "#a88d61";
  ctx.beginPath();
  ctx.ellipse(x, y, 12, 16, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#5c4a2e";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // Tied top
  ctx.fillStyle = "#7a613a";
  ctx.fillRect(x - 5, y - 18, 10, 4);
  ctx.restore();
}

function drawLantern(ctx, x, y) {
  const pulse = 0.72 + Math.sin(state.elapsedTime * 3.1 + x * 0.05) * 0.14;
  ctx.save();
  // Soft glow
  const glow = ctx.createRadialGradient(x, y + 10, 2, x, y + 10, 34);
  glow.addColorStop(0, `rgba(255, 210, 110, ${(0.34 * pulse).toFixed(2)})`);
  glow.addColorStop(1, "rgba(255, 210, 110, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y + 10, 34, 0, Math.PI * 2);
  ctx.fill();

  // Hook & body
  ctx.strokeStyle = "#33271d";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y + 6);
  ctx.stroke();
  ctx.fillStyle = "#f7cf72";
  ctx.fillRect(x - 4, y + 6, 8, 10);
  ctx.strokeRect(x - 4, y + 6, 8, 10);
  ctx.restore();
}

function drawCollectionTank(ctx) {
  const t = WORLD.collectionTank;
  ctx.save();

  // Glass basin interior
  ctx.fillStyle = "rgba(12, 26, 36, 0.78)";
  ctx.fillRect(t.x, t.y, t.width, t.height);

  // Subtle ambient water fill at bottom of tank
  const fillGrad = ctx.createLinearGradient(0, t.y + t.height * 0.48, 0, t.y + t.height);
  fillGrad.addColorStop(0, "rgba(46, 150, 189, 0.25)");
  fillGrad.addColorStop(1, "rgba(22, 86, 120, 0.48)");
  ctx.fillStyle = fillGrad;
  ctx.fillRect(t.x + t.wallThickness, t.y + t.height * 0.5, t.width - t.wallThickness * 2, t.height * 0.5 - t.wallThickness);

  // Open-top metal frame (left, bottom, right walls)
  ctx.strokeStyle = "#4d6b78";
  ctx.lineWidth = t.wallThickness;
  ctx.beginPath();
  ctx.moveTo(t.x + t.wallThickness * 0.5, t.y);
  ctx.lineTo(t.x + t.wallThickness * 0.5, t.y + t.height - t.wallThickness * 0.5);
  ctx.lineTo(t.x + t.width - t.wallThickness * 0.5, t.y + t.height - t.wallThickness * 0.5);
  ctx.lineTo(t.x + t.width - t.wallThickness * 0.5, t.y);
  ctx.stroke();

  // Label plaque
  ctx.fillStyle = "#e8d29c";
  ctx.font = '700 9px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(t.label, t.x + t.width * 0.5, t.y - 6);

  ctx.restore();
}

function drawHoppers(ctx) {
  for (let i = 0; i < state.hoppers.length; i += 1) {
    state.hoppers[i].draw(ctx, state.elapsedTime);
  }
}

function drawBumpers(ctx) {
  for (let i = 0; i < state.bumpers.length; i += 1) {
    state.bumpers[i].draw(ctx);
  }
}

function drawSplashes(ctx) {
  ctx.save();
  for (let i = 0; i < state.splashes.length; i += 1) {
    const s = state.splashes[i];
    ctx.fillStyle = `rgba(130, 224, 255, ${(s.life * 0.85).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawBounceRipples(ctx) {
  ctx.save();
  for (let i = 0; i < state.bounceRipples.length; i += 1) {
    const r = state.bounceRipples[i];
    ctx.strokeStyle = `rgba(170, 236, 255, ${(r.life * 0.85).toFixed(2)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawScrews(ctx) {
  for (let i = 0; i < state.screws.length; i += 1) {
    const screw = state.screws[i];
    const isSelected = state.selectedScrew === screw;
    const isHovered = !state.isDraggingScrew && state.hoveredScrew === screw;
    screw.draw(ctx, isSelected, isHovered);
  }
}

function drawWaterParcels(ctx) {
  // Continuous animated water celebration effect on victory / final completion screen
  if (state.screen === GAME_STATES.LEVEL_COMPLETE || state.screen === GAME_STATES.GAME_OVER) {
    state.celebrationTimer += deltaTime;
    if (state.celebrationTimer >= 0.16) {
      state.celebrationTimer = 0;
      const cistern = WORLD.cisterns[0];
      spawnSplash(cistern.x + cistern.width * 0.5, cistern.y + 12, 7);
      spawnSplash(GAME_CONFIG.WIDTH * 0.5, GAME_CONFIG.HEIGHT * 0.25, 5);
    }
  }

  for (let i = 0; i < state.waterParcels.length; i += 1) {
    state.waterParcels[i].draw(ctx, state.elapsedTime);
  }
}

function drawEnvironmentDetails(ctx) {
  // Crates & sacks resting on terraced platforms
  drawCrate(ctx, 110, 448, 32);
  drawCrate(ctx, 146, 456, 24);
  drawCrate(ctx, 1020, 448, 32);
  drawCrate(ctx, 260, 240, 28);
  drawCrate(ctx, 908, 240, 28);

  drawGrainSack(ctx, 505, 358);
  drawGrainSack(ctx, 526, 360);
  drawGrainSack(ctx, 680, 358);

  // Hanging lanterns under platforms
  for (let i = 0; i < WORLD.lanterns.length; i += 1) {
    drawLantern(ctx, WORLD.lanterns[i].x, WORLD.lanterns[i].y);
  }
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

/**
 * Draws subtle terrace level indicators when viewing the playing screen.
 */
function drawLevelMarkers(ctx) {
  const markers = [
    { label: "L5", y: 173 },
    { label: "L4", y: 279 },
    { label: "L3", y: 386 },
    { label: "L2", y: 492 },
    { label: "L1", y: 604 },
  ];
  ctx.save();
  ctx.font = '700 11px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  for (let i = 0; i < markers.length; i += 1) {
    const m = markers[i];
    ctx.fillStyle = "rgba(229, 185, 92, 0.72)";
    ctx.fillText(m.label, 14, m.y);
  }
  ctx.restore();
}

/**
 * Draws the Level 1 objective HUD with a visual progress bar toward the 5-parcel target.
 * @param {CanvasRenderingContext2D} ctx
 */
function drawLevelHUD(ctx) {
  const boxW = 228;
  const boxH = 68;
  const boxX = GAME_CONFIG.WIDTH - boxW - 16;
  const boxY = 14;
  const progress = Math.max(0, Math.min(1, state.deliveredCount / state.targetDeliveries));

  ctx.save();
  ctx.fillStyle = "rgba(18, 13, 8, 0.86)";
  ctx.strokeStyle = state.levelComplete ? "rgba(126, 232, 162, 0.8)" : "rgba(229, 185, 92, 0.48)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 7);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#f7d88b";
  ctx.font = '700 11px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(`LEVEL ${state.currentLevel}  •  WEST CISTERN`, boxX + 12, boxY + 17);

  ctx.fillStyle = state.levelComplete ? "#7ee8a2" : "#63d2f2";
  ctx.font = '600 13px "Segoe UI", system-ui, sans-serif';
  const status = state.levelComplete
    ? `Complete! ${state.deliveredCount} / ${state.targetDeliveries}`
    : `Delivered: ${state.deliveredCount} / ${state.targetDeliveries}`;
  ctx.fillText(status, boxX + 12, boxY + 36);

  // Progress bar track
  const barX = boxX + 12;
  const barY = boxY + 49;
  const barW = boxW - 24;
  const barH = 10;
  ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
  ctx.beginPath();
  ctx.roundRect(barX, barY, barW, barH, 5);
  ctx.fill();

  // Progress bar fill
  if (progress > 0) {
    const fillGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    if (state.levelComplete) {
      fillGrad.addColorStop(0, "#4ec97f");
      fillGrad.addColorStop(1, "#8ef2b2");
    } else {
      fillGrad.addColorStop(0, "#2488b5");
      fillGrad.addColorStop(1, "#63d2f2");
    }
    ctx.fillStyle = fillGrad;
    ctx.beginPath();
    ctx.roundRect(barX, barY, Math.max(10, barW * progress), barH, 5);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draws a compact keyboard & mouse control guide in the bottom-right corner.
 * @param {CanvasRenderingContext2D} ctx
 */
function drawControlGuide(ctx) {
  const x = GAME_CONFIG.WIDTH - 252;
  const y = GAME_CONFIG.HEIGHT - 78;
  const w = 236;
  const h = 62;

  ctx.save();
  ctx.fillStyle = "rgba(18, 13, 8, 0.82)";
  ctx.strokeStyle = "rgba(229, 185, 92, 0.45)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#f7d88b";
  ctx.font = '700 10px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("CONTROLS", x + 12, y + 14);

  ctx.fillStyle = "#d4c3a3";
  ctx.font = '500 11px "Segoe UI", system-ui, sans-serif';
  ctx.fillText("Arrow Keys: Prev / Next Pump", x + 12, y + 32);
  ctx.fillText("A / D: Rotate   |   Mouse: Drag", x + 12, y + 48);
  ctx.restore();
}

function stopGame() {
  state.isRunning = false;
  if (state.rafId !== null) {
    cancelAnimationFrame(state.rafId);
    state.rafId = null;
  }
  window.removeEventListener("resize", handleResize);
}

// Expose world definitions, classes, and collision helper for future gameplay modules.
window.GRANARY_WORLD = WORLD;
window.CloggedHopper = CloggedHopper;
window.AngledBumper = AngledBumper;
window.ArchimedesScrew = ArchimedesScrew;
window.WaterParcel = WaterParcel;
window.getSolidCollisions = getSolidCollisions;

window.addEventListener("DOMContentLoaded", initGame);
window.addEventListener("beforeunload", stopGame);
