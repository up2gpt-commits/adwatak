import { drawSticker } from "./render";
import type { StickerRenderOptions } from "./types";

/** WhatsApp sticker rules: 512×512 animated WebP, ≤500 KB, ≤10 s, ≥8 ms frames. */
export const WEBP_SIZE = 512;
export const WEBP_MAX_BYTES = 500_000;
export const WEBP_MAX_SECONDS = 10;
const DEFAULT_FPS = 15;

class WebpBuildError extends Error {}

function ascii(text: string): Uint8Array {
  const out = new Uint8Array(text.length);
  for (let i = 0; i < text.length; i++) out[i] = text.charCodeAt(i) & 0xff;
  return out;
}

function putLE24(target: Uint8Array, offset: number, value: number) {
  target[offset] = value & 0xff;
  target[offset + 1] = (value >> 8) & 0xff;
  target[offset + 2] = (value >> 16) & 0xff;
}

function putLE32(target: Uint8Array, offset: number, value: number) {
  target[offset] = value & 0xff;
  target[offset + 1] = (value >> 8) & 0xff;
  target[offset + 2] = (value >> 16) & 0xff;
  target[offset + 3] = (value >>> 24) & 0xff;
}

function chunk(id: string, payload: Uint8Array): Uint8Array {
  const padded = payload.length + (payload.length & 1);
  const out = new Uint8Array(8 + padded);
  out.set(ascii(id), 0);
  putLE32(out, 4, payload.length);
  out.set(payload, 8);
  return out;
}

/** Pulls the VP8/VP8L bitstream out of a still WebP produced by canvas.toBlob. */
function extractBitstream(buffer: ArrayBuffer): Uint8Array {
  const view = new Uint8Array(buffer);
  const tag = String.fromCharCode(view[0], view[1], view[2], view[3]);
  if (tag !== "RIFF") throw new WebpBuildError("WebP encode failed");
  let pos = 12;
  while (pos + 8 <= view.length) {
    const id = String.fromCharCode(view[pos], view[pos + 1], view[pos + 2], view[pos + 3]);
    const size =
      view[pos + 4] | (view[pos + 5] << 8) | (view[pos + 6] << 16) | (view[pos + 7] << 24);
    const start = pos + 8;
    if (size < 0 || start + size > view.length) break;
    if (id === "VP8 " || id === "VP8L") return view.slice(start, start + size);
    pos = start + size + (size & 1);
  }
  throw new WebpBuildError("No VP8 data in encoded frame");
}

function assemble(frames: Uint8Array[], width: number, height: number, durationMs: number): Blob {
  const parts: Uint8Array[] = [];

  const vp8x = new Uint8Array(10);
  vp8x[0] = 0x02; // animation flag
  putLE24(vp8x, 4, width - 1);
  putLE24(vp8x, 7, height - 1);
  parts.push(chunk("VP8X", vp8x));

  const anim = new Uint8Array(6); // transparent background, loop forever
  parts.push(chunk("ANIM", anim));

  for (const frame of frames) {
    const sub = chunk("VP8 ", frame);
    const payload = new Uint8Array(16 + sub.length);
    putLE24(payload, 0, 0);
    putLE24(payload, 3, 0);
    putLE24(payload, 6, width - 1);
    putLE24(payload, 9, height - 1);
    putLE24(payload, 12, durationMs);
    payload[15] = 0x02; // dispose to background
    payload.set(sub, 16);
    parts.push(chunk("ANMF", payload));
  }

  const bodySize = parts.reduce((sum, part) => sum + part.length, 0) + 4;
  const out = new Uint8Array(8 + bodySize);
  out.set(ascii("RIFF"), 0);
  putLE32(out, 4, bodySize);
  out.set(ascii("WEBP"), 8);
  let offset = 12;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return new Blob([out], { type: "image/webp" });
}

async function canvasToWebpBytes(canvas: HTMLCanvasElement, quality: number): Promise<Uint8Array> {
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((result) => resolve(result), "image/webp", quality),
  );
  if (!blob) throw new WebpBuildError("Browser cannot encode WebP");
  return extractBitstream(await blob.arrayBuffer());
}

async function seekVideo(video: HTMLVideoElement, time: number): Promise<void> {
  const target = Math.min(Math.max(0, time), Math.max(0, (video.duration || 1) - 0.05));
  await new Promise<void>((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      video.removeEventListener("seeked", done);
      resolve();
    };
    video.addEventListener("seeked", done);
    try {
      video.currentTime = target;
    } catch {
      done();
      return;
    }
    window.setTimeout(done, 500);
  });
}

/**
 * Renders the animation and wraps the frames in an animated WebP container —
 * the only format WhatsApp accepts for real animated stickers.
 */
export async function exportStickerWebp(
  options: StickerRenderOptions,
  onProgress?: (value: number) => void,
): Promise<Blob> {
  const duration = Math.min(WEBP_MAX_SECONDS, Math.max(1, options.duration));
  const canvas = document.createElement("canvas");
  canvas.width = WEBP_SIZE;
  canvas.height = WEBP_SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new WebpBuildError("Canvas unavailable");
  await document.fonts?.ready;

  if (options.video) {
    try {
      options.video.pause();
      options.video.currentTime = 0;
    } catch {}
  }

  let fps = DEFAULT_FPS;
  let quality = 0.82;
  let blob = new Blob();

  for (let attempt = 0; attempt < 6; attempt++) {
    const frames = Math.max(6, Math.round(duration * fps));
    const frameMs = Math.round(1000 / fps);
    const bitstreams: Uint8Array[] = [];
    for (let index = 0; index < frames; index++) {
      const time = index / fps;
      if (options.video) {
        const clip = options.video.duration || duration;
        await seekVideo(options.video, time % Math.max(0.1, clip));
      }
      drawSticker(ctx, { ...options, time, duration });
      bitstreams.push(await canvasToWebpBytes(canvas, quality));
      onProgress?.(0.1 + (index / frames) * 0.8);
      if (index % 4 === 0) await new Promise((resolve) => setTimeout(resolve, 0));
    }
    blob = assemble(bitstreams, WEBP_SIZE, WEBP_SIZE, frameMs);
    if (blob.size <= WEBP_MAX_BYTES) break;
    if (quality > 0.45) {
      quality -= 0.12;
    } else if (fps > 8) {
      fps = Math.round(fps * 0.7);
      quality = 0.7;
    } else {
      break;
    }
  }

  onProgress?.(1);
  return blob;
}

/** 16-bit mono PCM WAV, so the sticker keeps its sound next to the webp. */
export function encodeWav(samples: Float32Array, sampleRate: number): Blob {
  const length = samples.length;
  const buffer = new ArrayBuffer(44 + length * 2);
  const view = new DataView(buffer);
  const writeText = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
  };
  writeText(0, "RIFF");
  view.setUint32(4, 36 + length * 2, true);
  writeText(8, "WAVE");
  writeText(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeText(36, "data");
  view.setUint32(40, length * 2, true);
  let offset = 44;
  for (let i = 0; i < length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    offset += 2;
  }
  return new Blob([buffer], { type: "audio/wav" });
}
