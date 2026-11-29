import type { StickerRenderOptions } from "./types";

const TAU = Math.PI * 2;
const SIZE = 512;
const TEXT_FONT = '"Cairo", "Segoe UI", system-ui, sans-serif';
const EMOJI_FONT =
  '"Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';

function seeded(index: number): number {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  alpha = 1,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 24, size / 24);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 7);
  ctx.bezierCurveTo(-14, -5, -10, -18, 0, -10);
  ctx.bezierCurveTo(10, -18, 14, -5, 0, 7);
  ctx.fill();
  ctx.restore();
}

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  alpha = 1,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.18, -size * 0.18, size, 0);
  ctx.quadraticCurveTo(size * 0.18, size * 0.18, 0, size);
  ctx.quadraticCurveTo(-size * 0.18, size * 0.18, -size, 0);
  ctx.quadraticCurveTo(-size * 0.18, -size * 0.18, 0, -size);
  ctx.fill();
  ctx.restore();
}

function drawPattern(
  ctx: CanvasRenderingContext2D,
  color: string,
  alpha: number,
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  for (let y = -32; y <= SIZE + 32; y += 72) {
    for (let x = -32; x <= SIZE + 32; x += 72) {
      const offset = ((y / 72) % 2) * 36;
      ctx.save();
      ctx.translate(x + offset, y);
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-17, -17, 34, 34);
      ctx.restore();
      ctx.beginPath();
      ctx.arc(x + offset, y, 7, 0, TAU);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function layoutText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxSize: number,
  minSize: number,
): { size: number; lines: string[] } {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return { size: maxSize, lines: [] };
  const words = clean.split(" ");

  for (let size = maxSize; size >= minSize; size -= 2) {
    ctx.font = `900 ${size}px ${TEXT_FONT}`;
    if (ctx.measureText(clean).width <= maxWidth) {
      return { size, lines: [clean] };
    }
    if (words.length < 2) continue;

    let best: { lines: string[]; width: number } | null = null;
    for (let i = 1; i < words.length; i++) {
      const first = words.slice(0, i).join(" ");
      const second = words.slice(i).join(" ");
      const width = Math.max(
        ctx.measureText(first).width,
        ctx.measureText(second).width,
      );
      if (!best || width < best.width) best = { lines: [first, second], width };
    }
    if (best && best.width <= maxWidth) {
      return { size, lines: best.lines };
    }
  }

  return { size: minSize, lines: [clean] };
}

function drawDecorations(
  ctx: CanvasRenderingContext2D,
  options: StickerRenderOptions,
) {
  const { template, time } = options;
  const { accent } = template.palette;

  if (template.decor === "confetti") {
    for (let i = 0; i < 20; i++) {
      const x = seeded(i + 2) * SIZE;
      const speed = 22 + seeded(i + 8) * 30;
      const y = ((seeded(i + 4) * SIZE + time * speed) % (SIZE + 80)) - 40;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(time * (0.4 + seeded(i + 6)) + seeded(i + 9) * TAU);
      ctx.globalAlpha = 0.22 + seeded(i + 11) * 0.3;
      ctx.fillStyle = i % 3 === 0 ? "#FFFFFF" : accent;
      if (i % 2 === 0) {
        ctx.fillRect(-5, -2, 10, 4);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, 3.5, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  if (template.decor === "stars") {
    for (let i = 0; i < 9; i++) {
      const x = 30 + seeded(i + 2) * (SIZE - 60);
      const y = 30 + seeded(i + 7) * (SIZE - 60);
      const twinkle = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(time * 2.2 + i));
      drawSparkle(ctx, x, y, 3 + seeded(i + 3) * 5, accent, twinkle * 0.55);
    }
  }

  if (template.decor === "hearts") {
    for (let i = 0; i < 7; i++) {
      const x = 34 + seeded(i + 2) * (SIZE - 68);
      const y = 34 + seeded(i + 8) * (SIZE - 68);
      const pulse = 0.75 + 0.25 * Math.sin(time * 2 + i);
      drawHeart(ctx, x, y, 14 + seeded(i + 4) * 16, accent, 0.16 * pulse);
    }
  }

  if (template.decor === "rings") {
    ctx.save();
    ctx.translate(SIZE / 2, SIZE / 2);
    for (let i = 0; i < 4; i++) {
      const radius = 132 + i * 38 + Math.sin(time * 1.2 + i) * 4;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, TAU);
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.08 - i * 0.012;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.restore();
  }

  if (template.decor === "rays") {
    ctx.save();
    ctx.translate(SIZE / 2, SIZE / 2);
    ctx.rotate(time * 0.14);
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * TAU;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * 118, Math.sin(angle) * 118);
      ctx.lineTo(Math.cos(angle) * 330, Math.sin(angle) * 330);
      ctx.strokeStyle = accent;
      ctx.globalAlpha = i % 2 === 0 ? 0.08 : 0.035;
      ctx.lineWidth = i % 2 === 0 ? 2 : 1;
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawEmoji(
  ctx: CanvasRenderingContext2D,
  emoji: string,
  x: number,
  y: number,
  size: number,
) {
  ctx.save();
  ctx.font = `${size}px ${EMOJI_FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(0,0,0,0.28)";
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  ctx.fillText(emoji, x, y);
  ctx.restore();
}

function drawShapePath(
  ctx: CanvasRenderingContext2D,
  shape: "square" | "rounded" | "circle",
) {
  if (shape === "circle") {
    ctx.beginPath();
    ctx.arc(SIZE / 2, SIZE / 2, 244, 0, TAU);
    return;
  }
  if (shape === "rounded") {
    roundRect(ctx, 12, 12, SIZE - 24, SIZE - 24, 42);
    return;
  }
  ctx.beginPath();
  ctx.rect(0, 0, SIZE, SIZE);
}

function drawVideoCover(ctx: CanvasRenderingContext2D, video: HTMLVideoElement) {
  const width = video.videoWidth || 512;
  const height = video.videoHeight || 512;
  const scale = Math.max(SIZE / width, SIZE / height);
  const drawWidth = width * scale;
  const drawHeight = height * scale;
  ctx.drawImage(video, (SIZE - drawWidth) / 2, (SIZE - drawHeight) / 2, drawWidth, drawHeight);
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  zoom: number,
  offsetY: number,
) {
  const scale = Math.max(SIZE / image.naturalWidth, SIZE / image.naturalHeight) * zoom;
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;
  const x = (SIZE - width) / 2;
  const y = (SIZE - height) / 2 + offsetY * 90;
  ctx.drawImage(image, x, y, width, height);
}

export function drawSticker(
  ctx: CanvasRenderingContext2D,
  options: StickerRenderOptions,
) {
  const { template, locale, text, subtitle, image, time } = options;
  const palette = template.palette;

  ctx.save();
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.direction = locale === "ar" ? "rtl" : "ltr";

  const video = options.video;
  if (video && video.videoWidth > 0 && video.videoHeight > 0) {
    const scale = Math.max(SIZE / video.videoWidth, SIZE / video.videoHeight);
    const width = video.videoWidth * scale;
    const height = video.videoHeight * scale;
    ctx.drawImage(video, (SIZE - width) / 2, (SIZE - height) / 2, width, height);
    ctx.restore();
    return;
  }

  const gradient = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  gradient.addColorStop(0, palette.from);
  gradient.addColorStop(0.52, palette.via);
  gradient.addColorStop(1, palette.to);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, SIZE, SIZE);

  if (options.video && options.video.readyState >= 2) {
    drawVideoCover(ctx, options.video);
    const shade = ctx.createLinearGradient(0, 0, 0, SIZE);
    shade.addColorStop(0, "rgba(0,0,0,0.06)");
    shade.addColorStop(0.6, "rgba(0,0,0,0.04)");
    shade.addColorStop(1, "rgba(0,0,0,0.6)");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, SIZE, SIZE);
  } else if (image) {
    const shape = options.imageShape ?? "square";
    if (shape !== "square") {
      ctx.fillStyle = "#FBF7EE";
      ctx.fillRect(0, 0, SIZE, SIZE);
    }
    ctx.save();
    drawShapePath(ctx, shape);
    ctx.clip();
    drawImageCover(ctx, image, options.imageZoom ?? 1, options.imageOffsetY ?? 0);
    const shade = ctx.createLinearGradient(0, 0, 0, SIZE);
    shade.addColorStop(0, "rgba(0,0,0,0.08)");
    shade.addColorStop(0.5, "rgba(0,0,0,0.06)");
    shade.addColorStop(1, "rgba(0,0,0,0.72)");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, SIZE, SIZE);
    ctx.restore();
    if (options.whiteBorder) {
      ctx.save();
      drawShapePath(ctx, shape);
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 18;
      ctx.stroke();
      ctx.restore();
    }
  } else {
    drawPattern(ctx, palette.accent, 0.06);
    drawDecorations(ctx, options);

    const halo = ctx.createRadialGradient(
      SIZE / 2,
      SIZE / 2 - 30,
      20,
      SIZE / 2,
      SIZE / 2,
      280,
    );
    halo.addColorStop(0, `${palette.accent}22`);
    halo.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, SIZE, SIZE);
  }

  let scale = 1;
  let translateX = 0;
  let translateY = 0;
  let rotate = 0;
  switch (template.animation) {
    case "pop":
      scale = 1 + 0.035 * Math.sin((time * TAU) / 1.1);
      break;
    case "bounce":
      translateY = -Math.abs(Math.sin((time * Math.PI) / 0.9)) * 14;
      break;
    case "shake":
      rotate = Math.sin((time * TAU) / 0.55) * 0.026;
      break;
    case "slide":
      translateX = Math.sin((time * TAU) / 2.2) * 10;
      break;
    case "pulse":
      scale = 1 + 0.04 * Math.sin((time * TAU) / 1.25);
      break;
    case "float":
    default:
      translateY = Math.sin((time * TAU) / 2.5) * 8;
      break;
  }

  ctx.save();
  ctx.translate(SIZE / 2 + translateX, SIZE / 2 + translateY);
  ctx.rotate(rotate);
  ctx.scale(scale, scale);

  if (options.video || image) {
    const customText = text.trim();
    if (customText) {
      const layout = layoutText(ctx, customText, 410, 58, 28);
      const lineHeight = layout.size * 1.25;
      const startY = 164 - ((layout.lines.length - 1) * lineHeight) / 2;
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `900 ${layout.size}px ${TEXT_FONT}`;
      ctx.fillStyle = palette.ink;
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 4;
      layout.lines.forEach((line, index) => {
        ctx.fillText(line, 0, startY + index * lineHeight);
      });
      ctx.restore();
    }
  } else {
    const emojiY = -88;
    drawEmoji(ctx, template.emoji, 0, emojiY, 132);

    const title = text.trim() || template[locale].title;
    const layout = layoutText(ctx, title, 420, 70, 30);
    const lineHeight = layout.size * 1.18;
    const textY = 54 - ((layout.lines.length - 1) * lineHeight) / 2;
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `900 ${layout.size}px ${TEXT_FONT}`;
    ctx.fillStyle = palette.ink;
    ctx.shadowColor = "rgba(0,0,0,0.3)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    layout.lines.forEach((line, index) => {
      ctx.fillText(line, 0, textY + index * lineHeight);
    });
    ctx.restore();

    const sub = subtitle?.trim() || template[locale].subtitle;
    if (sub) {
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `700 24px ${TEXT_FONT}`;
      ctx.fillStyle = palette.sub;
      ctx.globalAlpha = 0.92;
      ctx.fillText(sub, 0, 154, 420);
      ctx.restore();
    }
  }

  ctx.restore();

  if (!(image && (options.imageShape ?? "square") !== "square")) {
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.2)";
    ctx.lineWidth = 4;
    roundRect(ctx, 11, 11, SIZE - 22, SIZE - 22, 38);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}
