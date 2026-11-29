import { ArrayBufferTarget, Muxer } from "mp4-muxer";
import { drawSticker } from "./render";
import { trimOrPad } from "./audio";
import type { StickerRenderOptions } from "./types";

export const STICKER_SIZE = 512;
export const STICKER_FPS = 30;
export const MAX_MP4_SECONDS = 5;

export class StickerExportError extends Error {
  code: "H264_UNSUPPORTED" | "AAC_UNSUPPORTED" | "ENCODE_FAILED" | "EMPTY_OUTPUT";

  constructor(code: StickerExportError["code"], message?: string) {
    super(message ?? code);
    this.name = "StickerExportError";
    this.code = code;
  }
}

const H264_CANDIDATES = ["avc1.4d001f", "avc1.42001f", "avc1.4d0028"];

export async function supportsMp4Export(): Promise<boolean> {
  if (
    typeof window === "undefined" ||
    typeof VideoEncoder === "undefined" ||
    typeof AudioEncoder === "undefined" ||
    typeof AudioData === "undefined" ||
    typeof VideoFrame === "undefined"
  ) {
    return false;
  }
  const video = await Promise.all(
    H264_CANDIDATES.map((codec) =>
      VideoEncoder.isConfigSupported({
        codec,
        width: STICKER_SIZE,
        height: STICKER_SIZE,
        bitrate: 850_000,
        framerate: STICKER_FPS,
        avc: { format: "avc" },
      })
        .then((result) => result.supported)
        .catch(() => false),
    ),
  );
  const audio = await AudioEncoder.isConfigSupported({
    codec: "mp4a.40.2",
    sampleRate: 48000,
    numberOfChannels: 1,
    bitrate: 96_000,
  })
    .then((result) => result.supported)
    .catch(() => false);
  return video.some(Boolean) && Boolean(audio);
}

export function createStickerCanvas(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = STICKER_SIZE;
  canvas.height = STICKER_SIZE;
  return canvas;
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

export async function exportStickerMp4(
  options: StickerRenderOptions,
  audioSamples: Float32Array,
  onProgress?: (value: number) => void,
): Promise<Blob> {
  if (typeof VideoEncoder === "undefined" || typeof AudioEncoder === "undefined") {
    throw new StickerExportError("H264_UNSUPPORTED");
  }

  const duration = Math.min(MAX_MP4_SECONDS, Math.max(1, options.duration));
  let videoCodec = "";
  for (const codec of H264_CANDIDATES) {
    const support = await VideoEncoder.isConfigSupported({
      codec,
      width: STICKER_SIZE,
      height: STICKER_SIZE,
      bitrate: 850_000,
      framerate: STICKER_FPS,
      avc: { format: "avc" },
    }).catch(() => null);
    if (support?.supported) {
      videoCodec = codec;
      break;
    }
  }
  if (!videoCodec) throw new StickerExportError("H264_UNSUPPORTED");

  const audioConfig = {
    codec: "mp4a.40.2",
    sampleRate: 48000,
    numberOfChannels: 1,
    bitrate: 96_000,
  };
  const audioSupport = await AudioEncoder.isConfigSupported(audioConfig).catch(
    () => null,
  );
  if (!audioSupport?.supported) throw new StickerExportError("AAC_UNSUPPORTED");

  const target = new ArrayBufferTarget();
  const muxer = new Muxer({
    target,
    video: {
      codec: "avc",
      width: STICKER_SIZE,
      height: STICKER_SIZE,
      frameRate: STICKER_FPS,
    },
    audio: {
      codec: "aac",
      sampleRate: 48000,
      numberOfChannels: 1,
    },
    fastStart: "in-memory",
  });

  let encoderError: Error | null = null;
  const videoEncoder = new VideoEncoder({
    output: (chunk, meta) => {
      muxer.addVideoChunk(chunk, meta);
    },
    error: (error) => {
      encoderError = error;
    },
  });
  videoEncoder.configure({
    codec: videoCodec,
    width: STICKER_SIZE,
    height: STICKER_SIZE,
    bitrate: 850_000,
    framerate: STICKER_FPS,
    avc: { format: "avc" },
  });

  const audioEncoder = new AudioEncoder({
    output: (chunk, meta) => {
      muxer.addAudioChunk(chunk, meta);
    },
    error: (error) => {
      encoderError = error;
    },
  });
  audioEncoder.configure(audioConfig);

  try {
    const canvas = createStickerCanvas();
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new StickerExportError("ENCODE_FAILED", "Canvas unavailable");
    await document.fonts?.ready;

    if (options.video) {
      try {
        options.video.pause();
        options.video.currentTime = 0;
      } catch {}
    }

    const totalFrames = Math.round(duration * STICKER_FPS);
    for (let frame = 0; frame < totalFrames; frame++) {
      if (encoderError) throw encoderError;
      const time = frame / STICKER_FPS;
      if (options.video) {
        const clipDuration = options.video.duration || duration;
        await seekVideo(options.video, time % Math.max(0.1, clipDuration));
      }
      drawSticker(ctx, { ...options, time, duration });
      const videoFrame = new VideoFrame(canvas, {
        timestamp: Math.round((frame * 1_000_000) / STICKER_FPS),
        duration: Math.round(1_000_000 / STICKER_FPS),
      });
      videoEncoder.encode(videoFrame, { keyFrame: frame % 30 === 0 });
      videoFrame.close();

      if (frame % 10 === 0) {
        onProgress?.(0.06 + (frame / totalFrames) * 0.66);
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      while (videoEncoder.encodeQueueSize > 8) {
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
    }
    await videoEncoder.flush();
    if (encoderError) throw encoderError;

    // Keep the container at or below the 5-second limit: AAC adds a short
    // encoder tail, so leave 50 ms of silence at the end of the audio track.
    const audioDuration = Math.max(0.5, duration - 0.05);
    const padded = trimOrPad(audioSamples, audioDuration, 48000);
    const chunkSize = 4096;
    for (let offset = 0; offset < padded.length; offset += chunkSize) {
      const frames = Math.min(chunkSize, padded.length - offset);
      const data = padded.slice(offset, offset + frames);
      const audioData = new AudioData({
        format: "f32-planar",
        sampleRate: 48000,
        numberOfFrames: frames,
        numberOfChannels: 1,
        timestamp: Math.round((offset / 48000) * 1_000_000),
        data,
      });
      audioEncoder.encode(audioData);
      audioData.close();
    }
    await audioEncoder.flush();
    if (encoderError) throw encoderError;

    onProgress?.(0.94);
    muxer.finalize();
    if (!target.buffer || target.buffer.byteLength === 0) {
      throw new StickerExportError("EMPTY_OUTPUT");
    }
    onProgress?.(1);
    return new Blob([target.buffer], { type: "video/mp4" });
  } finally {
    try {
      videoEncoder.close();
    } catch {}
    try {
      audioEncoder.close();
    } catch {}
  }
}

export function canvasToPng(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("PNG export failed"));
    }, "image/png");
  });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
