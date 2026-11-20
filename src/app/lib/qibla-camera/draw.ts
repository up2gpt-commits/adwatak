/**
 * Canvas drawing for the camera Qibla overlay.
 *
 * The pointer is an architectural isometric Kaaba (Kiswah walls, gold Hizam,
 * Bab al-Kaaba door) with a faceted champagne-gold arrowhead on top. It is
 * rotated as one unit to the Qibla bearing relative to the device heading.
 *
 * Everything here is pure Canvas 2D and deterministic for a given time value
 * so the overlay stays cheap and does not depend on React state.
 */

import { C } from "./constants";

const TAU = Math.PI * 2;

export type QiblaPointerOptions = {
  x: number;
  y: number;
  /** Full width of the pointer box, in CSS pixels. */
  width: number;
  /** Full height of the pointer box, in CSS pixels. */
  height: number;
  /** Clockwise rotation in radians (0 = pointing up / north). */
  rotation: number;
  aligned: boolean;
  /** Monotonic timestamp in ms used for the alignment pulse. */
  time: number;
  reducedMotion: boolean;
};

type Point = readonly [number, number];

/**
 * Draw the Kaaba + gold spear pointer. The origin (x, y) is the centre of the
 * box and rotation happens around that centre, mirroring a rotating compass.
 */
export function drawQiblaPointer(
  ctx: CanvasRenderingContext2D,
  opts: QiblaPointerOptions
) {
  const { x, y, width: w, height: h, rotation, aligned, time, reducedMotion } = opts;
  const pulse = reducedMotion ? 0.5 : (Math.sin(time / 420) + 1) / 2;

  ctx.save();
  ctx.translate(x, y);

  /* 1) Soft layered glow behind the pointer and the Kaaba. */
  const glowColor = aligned ? C.gold : C.purpleGlow;
  const glowRadius = w * 0.72;
  const glow = ctx.createRadialGradient(0, h * 0.06, 0, 0, h * 0.06, glowRadius);
  glow.addColorStop(0, hexToRgba(glowColor, aligned ? 0.26 + pulse * 0.06 : 0.14));
  glow.addColorStop(0.55, hexToRgba(glowColor, aligned ? 0.1 + pulse * 0.03 : 0.05));
  glow.addColorStop(1, hexToRgba(glowColor, 0));
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, h * 0.06, glowRadius, 0, TAU);
  ctx.fill();

  if (aligned) {
    ctx.beginPath();
    ctx.arc(0, h * 0.11, w * 0.34, 0, TAU);
    ctx.strokeStyle = hexToRgba(C.gold, 0.2 + pulse * 0.12);
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  /* Coordinates expressed as fractions of the pointer box. */
  const px = (f: number) => (f - 0.5) * w;
  const py = (f: number) => (f - 0.5) * h;
  const pt = (fx: number, fy: number): Point => [px(fx), py(fy)];

  ctx.rotate(rotation);

  /* 2) Faceted champagne-gold arrowhead. */
  const arrowLeft: Point[] = [pt(0.5, 0.04), pt(0.5, 0.25), pt(0.26, 0.33)];
  const arrowRight: Point[] = [pt(0.5, 0.04), pt(0.74, 0.33), pt(0.5, 0.25)];
  fillPolygon(ctx, arrowLeft, C.goldLight);
  fillPolygon(ctx, arrowRight, C.gold);

  ctx.beginPath();
  ctx.moveTo(px(0.5), py(0.04));
  ctx.lineTo(px(0.74), py(0.33));
  ctx.lineTo(px(0.5), py(0.25));
  ctx.lineTo(px(0.26), py(0.33));
  ctx.closePath();
  ctx.strokeStyle = hexToRgba("#FFF7E6", aligned ? 0.98 : 0.86);
  ctx.lineWidth = 1.2;
  ctx.lineJoin = "round";
  ctx.stroke();

  /* Short bridge stem linking the arrow notch to the Kaaba roof apex. */
  ctx.beginPath();
  ctx.moveTo(px(0.5), py(0.265));
  ctx.lineTo(px(0.5), py(0.375));
  ctx.strokeStyle = hexToRgba(C.goldLight, 0.92);
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";
  ctx.stroke();

  /* 3) Isometric Kaaba cube. */
  const topApex = pt(0.5, 0.39);
  const rightMid = pt(0.77, 0.5);
  const centerMid = pt(0.5, 0.61);
  const leftMid = pt(0.23, 0.5);
  const leftBot = pt(0.23, 0.74);
  const centerBot = pt(0.5, 0.85);
  const rightBot = pt(0.77, 0.74);

  const roofGradient = ctx.createLinearGradient(0, py(0.39), 0, py(0.61));
  roofGradient.addColorStop(0, "#3B3160");
  roofGradient.addColorStop(1, "#2A2248");
  fillPolygon(ctx, [topApex, rightMid, centerMid, leftMid], roofGradient);

  const leftGradient = ctx.createLinearGradient(px(0.23), 0, px(0.5), 0);
  leftGradient.addColorStop(0, "#221B3A");
  leftGradient.addColorStop(1, "#2C2448");
  fillPolygon(ctx, [leftMid, centerMid, centerBot, leftBot], leftGradient);

  const rightGradient = ctx.createLinearGradient(px(0.5), 0, px(0.77), 0);
  rightGradient.addColorStop(0, "#120F24");
  rightGradient.addColorStop(1, "#1B1533");
  fillPolygon(ctx, [centerMid, rightMid, rightBot, centerBot], rightGradient);

  /* 4) Hizam — the golden Kiswah band wrapping both walls. */
  const bandTop = h * 0.068;
  const bandBot = h * 0.112;

  const leftBand = [
    [leftMid[0], leftMid[1] + bandTop],
    [centerMid[0], centerMid[1] + bandTop],
    [centerMid[0], centerMid[1] + bandBot],
    [leftMid[0], leftMid[1] + bandBot],
  ] as Point[];
  const rightBand = [
    [centerMid[0], centerMid[1] + bandTop],
    [rightMid[0], rightMid[1] + bandTop],
    [rightMid[0], rightMid[1] + bandBot],
    [centerMid[0], centerMid[1] + bandBot],
  ] as Point[];
  fillPolygon(ctx, leftBand, C.goldDeep);
  fillPolygon(ctx, rightBand, C.gold);

  ctx.beginPath();
  ctx.moveTo(leftBand[0][0], leftBand[0][1]);
  ctx.lineTo(leftBand[1][0], leftBand[1][1]);
  ctx.lineTo(rightBand[1][0], rightBand[1][1]);
  ctx.strokeStyle = hexToRgba("#FFF7E6", 0.24);
  ctx.lineWidth = 0.8;
  ctx.stroke();

  /* 5) Bab al-Kaaba — the door on the right wall, following its perspective. */
  const doorT1 = 0.28;
  const doorT2 = 0.56;
  const rightWallPt = (t: number, yFraction: number): Point => {
    const xOnWall = centerMid[0] + (rightMid[0] - centerMid[0]) * t;
    const topY = centerMid[1] + (rightMid[1] - centerMid[1]) * t;
    const bottomY = centerBot[1] + (rightBot[1] - centerBot[1]) * t;
    return [xOnWall, topY + (bottomY - topY) * yFraction];
  };
  const door = [
    rightWallPt(doorT1, 0.5),
    rightWallPt(doorT2, 0.5),
    rightWallPt(doorT2, 0.9),
    rightWallPt(doorT1, 0.9),
  ] as Point[];
  fillPolygon(ctx, door, C.goldLight);
  ctx.beginPath();
  door.forEach(([dx, dy], index) => {
    if (index === 0) ctx.moveTo(dx, dy);
    else ctx.lineTo(dx, dy);
  });
  ctx.closePath();
  ctx.strokeStyle = hexToRgba(C.goldDeep, 0.9);
  ctx.lineWidth = 0.8;
  ctx.stroke();

  /* 6) Crisp architectural outlines, readable over any camera frame. */
  ctx.beginPath();
  const silhouette = [topApex, rightMid, rightBot, centerBot, leftBot, leftMid];
  silhouette.forEach(([sx, sy], index) => {
    if (index === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  });
  ctx.closePath();
  ctx.strokeStyle = aligned ? C.goldLight : hexToRgba("#FFF7E6", 0.86);
  ctx.lineWidth = 1.5;
  ctx.lineJoin = "round";
  ctx.stroke();

  /* Subtle front corner ridges. */
  ctx.strokeStyle = hexToRgba("#FFF7E6", 0.38);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(centerMid[0], centerMid[1]);
  ctx.lineTo(centerBot[0], centerBot[1]);
  ctx.moveTo(leftMid[0], leftMid[1]);
  ctx.lineTo(centerMid[0], centerMid[1]);
  ctx.moveTo(rightMid[0], rightMid[1]);
  ctx.lineTo(centerMid[0], centerMid[1]);
  ctx.stroke();

  /* 7) Bottom pivot dot for visual balance. */
  ctx.beginPath();
  ctx.arc(0, h * 0.425, Math.max(2.2, w * 0.028), 0, TAU);
  ctx.fillStyle = hexToRgba(C.gold, 0.9);
  ctx.fill();

  ctx.restore();
}

export type CompassRoseOptions = {
  x: number;
  y: number;
  radius: number;
  time: number;
  reducedMotion: boolean;
  labels?: readonly string[];
};

/**
 * Static compass rose used behind the pointer when the camera is unavailable.
 * The rose itself does not rotate — the Qibla pointer above it does.
 */
export function drawCompassRose(
  ctx: CanvasRenderingContext2D,
  opts: CompassRoseOptions
) {
  const { x, y, radius: r, time, reducedMotion, labels } = opts;
  const pulse = reducedMotion ? 0.5 : (Math.sin(time / 900) + 1) / 2;

  ctx.save();

  const background = ctx.createRadialGradient(x, y, 0, x, y, r * 1.22);
  background.addColorStop(0, "rgba(230,190,99,0.055)");
  background.addColorStop(0.7, "rgba(230,190,99,0.025)");
  background.addColorStop(1, "rgba(230,190,99,0)");
  ctx.fillStyle = background;
  ctx.beginPath();
  ctx.arc(x, y, r * 1.22, 0, TAU);
  ctx.fill();

  ctx.strokeStyle = `rgba(230,190,99,${0.13 + pulse * 0.03})`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.stroke();

  ctx.strokeStyle = "rgba(230,190,99,0.06)";
  ctx.beginPath();
  ctx.arc(x, y, r * 0.8, 0, TAU);
  ctx.stroke();

  for (let i = 0; i < 72; i++) {
    const angle = (i * 5 - 90) * (Math.PI / 180);
    const major = i % 6 === 0;
    const length = major ? 12 : 5;
    const startX = x + (r - length) * Math.cos(angle);
    const startY = y + (r - length) * Math.sin(angle);
    const endX = x + r * Math.cos(angle);
    const endY = y + r * Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.strokeStyle = `rgba(230,190,99,${major ? 0.3 : 0.12})`;
    ctx.lineWidth = major ? 1.5 : 1;
    ctx.stroke();
  }

  if (labels) {
    ctx.fillStyle = "rgba(255,247,230,0.42)";
    ctx.font = "600 10px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const positions: Point[] = [
      [x, y - r - 16],
      [x + r + 16, y],
      [x, y + r + 16],
      [x - r - 16, y],
    ];
    labels.forEach((label, index) => {
      ctx.fillText(label, positions[index][0], positions[index][1]);
    });
  }

  ctx.restore();
}

function fillPolygon(
  ctx: CanvasRenderingContext2D,
  points: readonly Point[],
  fill: string | CanvasGradient
) {
  if (points.length === 0) return;
  ctx.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

/** #RRGGBB -> rgba() with the given alpha. Falls back to the input. */
function hexToRgba(hex: string, alpha: number): string {
  if (!hex.startsWith("#") || (hex.length !== 7 && hex.length !== 4)) return hex;
  const normalized =
    hex.length === 4
      ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
      : hex;
  const r = Number.parseInt(normalized.slice(1, 3), 16);
  const g = Number.parseInt(normalized.slice(3, 5), 16);
  const b = Number.parseInt(normalized.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
