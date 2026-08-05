// Video Silence Remover — browser-side processing engine.
// Primary path: WebCodecs (VideoDecoder/VideoEncoder/AudioEncoder) + mp4box demux + mp4-muxer
//   → frame-accurate MP4 (H.264 + AAC) output, faster than real-time.
// Fallback path: canvas capture + MediaRecorder (WebM) for browsers without WebCodecs.
// Silence detection reuses the audio engine so video/audio cuts always match.

import { createFile, DataStream, Endianness, MP4BoxBuffer } from "mp4box";
import { Muxer, ArrayBufferTarget } from "mp4-muxer";
import {
  detectSilence,
  computeKeepRegions,
  processAudio,
  formatDuration,
  type AnalysisResult,
} from "../silence-remover/engine";

export { formatDuration };

export interface VideoKeepRegion {
  start: number;
  end: number;
}

export interface VideoAnalysis extends AnalysisResult {
  keep: VideoKeepRegion[];
  width: number;
  height: number;
  fps: number;
  videoCodec: string;
  audioSampleRate: number;
  audioChannels: number;
}

export interface VideoProcessResult {
  blob: Blob;
  ext: "mp4" | "webm";
}

export interface VideoOptions {
  thresholdDb: number;
  minSilenceMs: number;
  paddingMs: number;
  mode: "remove" | "shorten";
  shortenThresholdMs: number;
  shortenToMs: number;
  trimOnly: boolean;
}

export function supportsWebCodecs(): boolean {
  return (
    typeof VideoEncoder !== "undefined" &&
    typeof VideoDecoder !== "undefined" &&
    typeof AudioEncoder !== "undefined" &&
    typeof AudioDecoder !== "undefined"
  );
}

/** True when the keep regions cover (almost) the whole duration → nothing to cut. */
function isNothingToKeep(audioDuration: number, keep: VideoKeepRegion[]): boolean {
  if (keep.length === 0) return true;
  if (
    keep.length === 1 &&
    keep[0].start <= 0.05 &&
    keep[0].end >= audioDuration - 0.05
  ) {
    return true;
  }
  return false;
}

/** Detect silence from a decoded AudioBuffer and build the shared analysis + keep regions. */
export function analyzeAudioBuffer(
  buffer: AudioBuffer,
  options: VideoOptions
): { analysis: AnalysisResult; keep: VideoKeepRegion[]; resultBuffer: AudioBuffer } {
  const { result, analysis } = processAudio(buffer, {
    thresholdDb: options.thresholdDb,
    minSilenceMs: options.minSilenceMs,
    paddingMs: options.paddingMs,
    mode: options.mode,
    shortenThresholdMs: options.shortenThresholdMs,
    shortenToMs: options.shortenToMs,
    trimOnly: options.trimOnly,
  });
  const rawRegions = detectSilence(buffer, {
    thresholdDb: options.thresholdDb,
    minSilenceMs: options.minSilenceMs,
  });
  const { keep } = computeKeepRegions(buffer.duration, rawRegions, options);
  return {
    analysis,
    keep: keep.map(([start, end]) => ({ start, end })),
    resultBuffer: result,
  };
}

/**
 * Build a NEW AudioBuffer containing only the kept regions, concatenated
 * back-to-back. This buffer's duration equals the sum of keep regions,
 * which is exactly the duration of the re-timed video timeline.
 */
function buildCutAudioBuffer(buffer: AudioBuffer, keep: VideoKeepRegion[]): AudioBuffer {
  const sr = buffer.sampleRate;
  const nCh = buffer.numberOfChannels;

  const regions: Array<[number, number]> = keep
    .map(
      (r) =>
        [
          Math.max(0, Math.min(r.start, buffer.duration)),
          Math.max(0, Math.min(r.end, buffer.duration)),
        ] as [number, number]
    )
    .filter(([s, e]) => e > s);

  const totalSeconds = regions.reduce((a, [s, e]) => a + (e - s), 0);
  const totalFrames = Math.max(1, Math.round(totalSeconds * sr));

  const out = new (window.OfflineAudioContext || (window as any).webkitOfflineAudioContext)(nCh, totalFrames, sr).createBuffer(nCh, totalFrames, sr);

  let writeFrame = 0;
  for (const [s, e] of regions) {
    const startSample = Math.floor(s * sr);
    const endSample = Math.min(buffer.length, Math.ceil(e * sr));
    const n = Math.min(endSample - startSample, totalFrames - writeFrame);
    if (n <= 0) continue;
    for (let c = 0; c < nCh; c++) {
      out.getChannelData(c).set(
        buffer.getChannelData(c).subarray(startSample, startSample + n),
        writeFrame
      );
    }
    writeFrame += n;
  }
  return out;
}

/* ===================== MP4 / WebCodecs pipeline ===================== */

interface Mp4TrackInfo {
  id: number;
  codec: string;
  width?: number;
  height?: number;
  timescale: number;
  fps?: number;
  bitrateKbps?: number;
  description?: Uint8Array;
}

interface Mp4Sample {
  data: Uint8Array;
  cts: number; // presentation timestamp in track timescale
  duration: number;
  timescale: number;
  is_sync: boolean;
}

interface ParsedMp4 {
  videoTrack: Mp4TrackInfo | null;
  audioTrack: Mp4TrackInfo | null;
  videoSamples: Mp4Sample[];
  audioSamples: Mp4Sample[];
}

/** Extract the codec configuration record (avcC/hvcC/vpcC/av1C payload) for VideoDecoder. */
function getCodecDescription(file: any, trackId: number): Uint8Array | undefined {
  const trak = file.getTrackById(trackId);
  const entries = trak?.mdia?.minf?.stbl?.stsd?.entries;
  if (!entries?.length) return undefined;
  const entry = entries[0];
  const box = entry.avcC || entry.hvcC || entry.vpcC || entry.av1C || entry.vvcC;
  if (!box) return undefined;
  const stream = new DataStream(undefined, 0, Endianness.BIG_ENDIAN);
  box.write(stream);
  // Skip the 8-byte box header (size + type) → configuration record only
  return new Uint8Array(stream.buffer, 8);
}

function parseMp4(arrayBuffer: ArrayBuffer): Promise<ParsedMp4> {
  return new Promise((resolve, reject) => {
    let settled = false;
    // Safety net: if mp4box silently stalls (e.g. a detached/empty buffer),
    // time out so the caller can fall back to the MediaRecorder path.
    const timeout = setTimeout(() => {
      if (!settled) { settled = true; reject(new Error("PARSE_TIMEOUT")); }
    }, 20000);

    const finish = (fn: () => void) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      fn();
    };

    const file: any = createFile();
    const videoSamples: Mp4Sample[] = [];
    const audioSamples: Mp4Sample[] = [];
    let videoTrack: Mp4TrackInfo | null = null;
    let audioTrack: Mp4TrackInfo | null = null;

    file.onError = (e: any) => {
      console.error("[vsr] mp4box onError:", e?.message || e);
      finish(() => reject(new Error("MP4 parse error: " + (e?.message || e))));
    };

    file.onReady = (info: any) => {
      console.log("[vsr] mp4box onReady, videoTracks:", info.videoTracks?.length, "audioTracks:", info.audioTracks?.length);
      try {
        if (info.videoTracks?.length) {
          const t = info.videoTracks[0];
          videoTrack = {
            id: t.id,
            codec: t.codec,
            width: t.video?.width,
            height: t.video?.height,
            timescale: t.timescale,
            fps: t.video?.frame_rate ? t.video.frame_rate : t.avg_frame_rate,
            bitrateKbps: t.bitrate,
            description: getCodecDescription(file, t.id),
          };
          file.setExtractionOptions(t.id, null, { nbSamples: 2000 });
        }
        if (info.audioTracks?.length) {
          const t = info.audioTracks[0];
          audioTrack = { id: t.id, codec: t.codec, timescale: t.timescale, bitrateKbps: t.bitrate };
          file.setExtractionOptions(t.id, null, { nbSamples: 4000 });
        }
        file.start();
        if (!videoTrack && !audioTrack) finish(() => reject(new Error("NO_TRACKS")));
      } catch (e) {
        console.error("[vsr] onReady threw:", e);
        finish(() => reject(e as Error));
      }
    };

    file.onSamples = (id: number, _user: any, samples: any[]) => {
      const mapped: Mp4Sample[] = samples.map((s) => ({
        data: s.data,
        cts: s.cts,
        duration: s.duration,
        timescale: s.timescale,
        is_sync: !!s.is_sync,
      }));
      if (videoTrack && id === videoTrack.id) videoSamples.push(...mapped);
      else audioSamples.push(...mapped);
    };

    try {
      console.log("[vsr] appendBuffer start, bytes:", arrayBuffer.byteLength);
      file.appendBuffer(MP4BoxBuffer.fromArrayBuffer(arrayBuffer, 0), true);
      console.log("[vsr] appendBuffer done");
      file.flush();
      console.log("[vsr] flush done");
    } catch (e) {
      console.error("[vsr] appendBuffer/flush threw:", e);
      finish(() => reject(e as Error));
      return;
    }

    finish(() => resolve({ videoTrack, audioTrack, videoSamples, audioSamples }));
  });
}

function pickAvcCodec(width: number, height: number): string {
  const px = width * height;
  if (px <= 1280 * 720) return "avc1.4d001f"; // Main L3.1
  if (px <= 1920 * 1080) return "avc1.4d0028"; // Main L4.0
  return "avc1.640033"; // High L5.1
}

function estimateVideoBitrate(width: number, height: number, fps: number, origKbps?: number): number {
  if (origKbps && origKbps > 100) return origKbps * 1000;
  const px = width * height;
  const fpsSafe = Math.max(15, Math.min(60, fps || 30));
  const bpp = px <= 1280 * 720 ? 0.12 : px <= 1920 * 1080 ? 0.1 : 0.08;
  return Math.round(px * fpsSafe * bpp);
}

function findSampleIndexAtOrAfter(samples: Mp4Sample[], timeSec: number): number {
  let lo = 0;
  let hi = samples.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (samples[mid].cts / samples[mid].timescale < timeSec) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/**
 * Main pipeline: parse MP4 → (audio already decoded by AudioContext) → decode video frames
 * in per-run batches (keyframe-aware) → re-encode H.264 + AAC → mux to MP4.
 */
export async function processVideoMP4(
  arrayBuffer: ArrayBuffer,
  audioBuffer: AudioBuffer,
  options: VideoOptions,
  onProgress?: (p: number) => void
): Promise<VideoProcessResult> {
  const { keep } = analyzeAudioBuffer(audioBuffer, options);

  console.log("[vsr] options:", JSON.stringify(options), "keep:", JSON.stringify(keep));

  if (isNothingToKeep(audioBuffer.duration, keep)) throw new Error("NOTHING_TO_REMOVE");

  const { videoTrack, videoSamples } = await parseMp4(arrayBuffer);
  console.log("[vsr] parsed:", JSON.stringify({ codec: videoTrack?.codec, w: videoTrack?.width, h: videoTrack?.height, fps: videoTrack?.fps, samples: videoSamples.length, hasDesc: !!videoTrack?.description }));
  if (!videoTrack) throw new Error("NO_VIDEO_TRACK");

  // Build the cut audio buffer (only kept regions, concatenated)
  const cutAudio = buildCutAudioBuffer(audioBuffer, keep);

  const width = videoTrack.width || 640;
  const height = videoTrack.height || 360;
  const fps = videoTrack.fps && videoTrack.fps > 0 ? videoTrack.fps : 30;

  const videoBitrate = estimateVideoBitrate(width, height, fps, videoTrack.bitrateKbps);

  // ---- Adaptive codec plan ----
  // Preferred: H.264 (avc) + AAC → universally playable MP4.
  // If AAC encode is unavailable (e.g. Linux Chrome), fall back to VP9 + Opus in MP4.
  const canAvc = await VideoEncoder.isConfigSupported({
    codec: pickAvcCodec(width, height),
    width,
    height,
    bitrate: videoBitrate,
    framerate: fps,
  })
    .then((r) => r.supported)
    .catch(() => false);
  const canAac = await AudioEncoder.isConfigSupported({
    codec: "mp4a.40.2",
    sampleRate: cutAudio.sampleRate,
    numberOfChannels: cutAudio.numberOfChannels,
    bitrate: 128000,
  })
    .then((r) => r.supported)
    .catch(() => false);

  const plan = canAvc && canAac
    ? { videoCodec: pickAvcCodec(width, height), audioCodec: "mp4a.40.2", muxVideo: "avc" as const, muxAudio: "aac" as const, avcFormat: { format: "avc" } as const }
    : { videoCodec: "vp09.00.10.08", audioCodec: "opus", muxVideo: "vp9" as const, muxAudio: "opus" as const, avcFormat: undefined };
  console.log("[vsr] codec plan:", JSON.stringify(plan));

  // For VP9, Chrome's encoder meta lacks decoderConfig (which mp4-muxer requires for vpcC).
  // Build a synthetic decoder config ourselves.
  const vp9Meta =
    plan.muxVideo === "vp9"
      ? {
          decoderConfig: {
            codec: plan.videoCodec,
            codedWidth: width,
            codedHeight: height,
            colorSpace: {
              primaries: "bt709" as const,
              transfer: "bt709" as const,
              matrix: "bt709" as const,
              fullRange: false,
            },
          },
        }
      : null;

  // ---- Encoders + Muxer ----
  let encoderError: any = null;
  const target = new ArrayBufferTarget();
  const muxer = new Muxer({
    target,
    video: {
      codec: plan.muxVideo,
      width,
      height,
      frameRate: fps,
      ...(vp9Meta ? { decoderConfig: vp9Meta.decoderConfig } : {}),
    } as any,
    audio: {
      codec: plan.muxAudio,
      sampleRate: cutAudio.sampleRate,
      numberOfChannels: cutAudio.numberOfChannels,
    },
    fastStart: "in-memory",
  });

  const videoEncoder = new VideoEncoder({
    output: (chunk, meta) => {
      // BULLETPROOF FIX (Workaround for mp4-muxer 5.2.2 bug):
      // Even with the patch-package applied, explicitly merge decoderConfig
      // into the chunk metadata so mp4-muxer can generate vpcC correctly
      // regardless of whether the constructor patch was applied by the bundler.
      const finalMeta =
        plan.muxVideo === "vp9" && vp9Meta?.decoderConfig
          ? { ...meta, decoderConfig: vp9Meta.decoderConfig }
          : meta;
      muxer.addVideoChunk(chunk as any, finalMeta as any);
    },
    error: (e) => {
      encoderError = e;
    },
  });
  videoEncoder.configure({
    codec: plan.videoCodec,
    width,
    height,
    bitrate: videoBitrate,
    framerate: fps,
    ...(plan.avcFormat ? { avc: plan.avcFormat } : {}),
  });

  // ---- Encode kept audio (AAC/Opus) ----
  let audioChunksEncoded = 0;
  const audioEncoder = new AudioEncoder({
    output: (chunk, meta) => {
      audioChunksEncoded++;
      muxer.addAudioChunk(chunk as any, meta as any);
    },
    error: (e) => {
      encoderError = e;
    },
  });
  audioEncoder.configure({
    codec: plan.audioCodec,
    sampleRate: cutAudio.sampleRate,
    numberOfChannels: cutAudio.numberOfChannels,
    bitrate: plan.audioCodec === "opus" ? 128000 : 128000,
  });
  // ---- Encode kept audio (AAC/Opus) ---
  const sr = cutAudio.sampleRate;
  const nCh = cutAudio.numberOfChannels;
  const totalFrames = cutAudio.length;
  console.log("[vsr] cutAudio: sr:", sr, "ch:", nCh, "frames:", totalFrames, "dur:", (totalFrames / sr).toFixed(2) + "s");
  const CHUNK = 4096;
  for (let off = 0; off < totalFrames; off += CHUNK) {
    const n = Math.min(CHUNK, totalFrames - off);
    const data = new Float32Array(nCh * n);
    for (let c = 0; c < nCh; c++) {
      data.set(cutAudio.getChannelData(c).subarray(off, off + n), c * n);
    }
    const ad = new AudioData({
      format: "f32-planar",
      sampleRate: sr,
      numberOfFrames: n,
      numberOfChannels: nCh,
      timestamp: Math.round((off / sr) * 1e6),
      data,
    });
    audioEncoder.encode(ad);
    ad.close();
  }
  await audioEncoder.flush();
  if (encoderError) throw new Error("AUDIO_ENCODE_FAILED");
  if (audioChunksEncoded === 0) throw new Error("AUDIO_ENCODE_EMPTY");
  console.log("[vsr] audio encoded OK, sr:", sr, "ch:", nCh, "frames:", totalFrames, "chunks:", audioChunksEncoded);

  // ---- Decode + re-encode video frames per keep-run (memory bounded) ----
  let runCursor = 0; // keep regions are ordered; frames arrive in PTS order
  let decodedCount = 0;
  let encodedCount = 0;
  const decoder = new VideoDecoder({
    output: (frame) => {
      try {
        decodedCount++;
        const t = frame.timestamp / 1e6;
        while (runCursor < keep.length && t >= keep[runCursor].end) runCursor++;
        const run = keep[runCursor];
        if (run && t >= run.start && t < run.end) {
          const isRunStart = t - run.start < 0.002;
          try {
            videoEncoder.encode(frame, { keyFrame: isRunStart });
            encodedCount++;
          } catch {
            videoEncoder.encode(frame, {});
            encodedCount++;
          }
        }
      } catch {
        /* encoder pressure — skip */
      } finally {
        frame.close();
      }
    },
    error: (e) => {
      encoderError = e;
    },
  });

  decoder.configure({
    codec: videoTrack.codec,
    codedWidth: width,
    codedHeight: height,
    ...(videoTrack.description ? { description: videoTrack.description } : {}),
  });
  console.log("[vsr] decoder configured:", videoTrack.codec, width + "x" + height, "encode:", plan.videoCodec);

  const totalKeptSec = keep.reduce((a, r) => a + (r.end - r.start), 0) || 1;
  let processedSec = 0;

  for (const run of keep) {
    const startIdx = Math.max(0, findSampleIndexAtOrAfter(videoSamples, run.start));
    // Walk back to the nearest keyframe (decode must start on a sync sample)
    let decIdx = startIdx;
    while (decIdx > 0 && !videoSamples[decIdx].is_sync) decIdx--;
    // End sample: first sample with cts >= run.end + small margin
    const endIdx = Math.min(
      videoSamples.length,
      findSampleIndexAtOrAfter(videoSamples, run.end + 0.1) + 1
    );

    for (let i = decIdx; i < endIdx; i++) {
      const s = videoSamples[i];
      const chunk = new EncodedVideoChunk({
        type: s.is_sync ? "key" : "delta",
        timestamp: Math.round((s.cts / s.timescale) * 1e6),
        duration: Math.max(0, Math.round((s.duration / s.timescale) * 1e6)),
        data: s.data,
      });
      decoder.decode(chunk);
    }
    try {
      await decoder.flush();
    } catch {
      // flush may reject after an encoder error — surfaced below
    }
    if (encoderError) throw new Error("VIDEO_DECODE_FAILED");
    console.log("[vsr] run done:", JSON.stringify(run), "samples:", decIdx + "-" + endIdx, "err:", encoderError?.message || null);

    processedSec += run.end - run.start;
    onProgress?.(Math.min(0.95, 0.3 + 0.65 * (processedSec / totalKeptSec)));
  }
  decoder.close();

  await videoEncoder.flush();
  if (encoderError) throw new Error("VIDEO_ENCODE_FAILED");
  console.log("[vsr] video encode flush OK, decoded:", decodedCount, "encoded:", encodedCount);
  videoEncoder.close();
  audioEncoder.close();

  muxer.finalize();
  const buffer = target.buffer;
  console.log("[vsr] muxed, bytes:", buffer?.byteLength || 0);
  if (!buffer || buffer.byteLength === 0) throw new Error("EMPTY_OUTPUT");

  onProgress?.(1);
  return { blob: new Blob([buffer], { type: "video/mp4" }), ext: "mp4" };
}

/* ===================== Fallback: canvas + MediaRecorder (WebM) ===================== */

/**
 * Real-time fallback: plays the video while skipping silent regions and records
 * canvas (video) + WebAudio destination (audio) into a WebM file.
 * `src` is an object URL (or any playable URL).
 */
export async function processVideoFallback(
  src: string,
  audioBuffer: AudioBuffer,
  options: VideoOptions,
  onProgress?: (p: number) => void
): Promise<VideoProcessResult> {
  const { keep, analysis } = analyzeAudioBuffer(audioBuffer, options);
  if (keep.length === 0) throw new Error("NOTHING_TO_REMOVE");

  const video = document.createElement("video");
  video.src = src;
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  video.crossOrigin = "anonymous";

  await new Promise<void>((resolve, reject) => {
    const onLoaded = () => {
      video.removeEventListener("loadedmetadata", onLoaded);
      resolve();
    };
    video.addEventListener("loadedmetadata", onLoaded, { once: true });
    video.addEventListener("error", () => reject(new Error("VIDEO_LOAD_FAILED")), { once: true });
  });

  const width = video.videoWidth || 640;
  const height = video.videoHeight || 360;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("NO_CANVAS");
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, width, height);

  const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const source = audioCtx.createMediaElementSource(video);
  const dest = audioCtx.createMediaStreamDestination();
  source.connect(dest);

  const canvasStream = canvas.captureStream(30);
  const stream = new MediaStream([
    ...canvasStream.getVideoTracks(),
    ...dest.stream.getAudioTracks(),
  ]);

  const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus")
    ? "video/webm;codecs=vp9,opus"
    : MediaRecorder.isTypeSupported("video/webm;codecs=vp8,opus")
      ? "video/webm;codecs=vp8,opus"
      : "video/webm";

  const chunks: Blob[] = [];
  const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 4_000_000 });
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  return new Promise<VideoProcessResult>((resolve, reject) => {
    const duration = analysis.originalDuration || video.duration || 1;
    let settled = false;

    const cleanup = () => {
      clearInterval(iv);
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
      try {
        video.pause();
      } catch {}
      canvasStream.getTracks().forEach((t) => t.stop());
      dest.stream.getTracks().forEach((t) => t.stop());
      try {
        source.disconnect();
      } catch {}
      void audioCtx.close().catch(() => {});
    };

    recorder.onstop = () => {
      if (settled) return;
      settled = true;
      cleanup();
      const blob = new Blob(chunks, { type: "video/webm" });
      if (blob.size === 0) reject(new Error("EMPTY_OUTPUT"));
      else resolve({ blob, ext: "webm" });
    };

    let raf = 0;
    const draw = () => {
      if (!video.paused && !video.ended && video.readyState >= 2) {
        ctx.drawImage(video, 0, 0, width, height);
      }
      raf = requestAnimationFrame(draw);
    };

    const skipCheck = () => {
      const t = video.currentTime;
      for (const r of keep) {
        if (t >= r.start && t < r.end) return; // inside kept region → keep playing
      }
      // jump to the next kept region
      for (const r of keep) {
        if (r.start > t + 0.01) {
          video.currentTime = r.start + 0.01;
          return;
        }
      }
    };

    video.addEventListener("timeupdate", skipCheck);
    video.addEventListener("ended", () => {
      if (settled) return;
      cancelAnimationFrame(raf);
      if (recorder.state !== "inactive") recorder.stop();
      // recorder.onstop handles settled + cleanup + resolve
    });
    video.onerror = () => {
      if (settled) return;
      cleanup();
      if (recorder.state !== "inactive") recorder.stop();
      // recorder.onstop handles settled + resolve
    };

    recorder.start(500);
    draw();
    const iv = setInterval(() => {
      onProgress?.(Math.min(0.99, video.currentTime / duration));
    }, 300);

    const timeout = setTimeout(() => {
      if (!settled) {
        cancelAnimationFrame(raf);
        try {
          video.pause();
        } catch {}
        if (recorder.state !== "inactive") recorder.stop();
        // recorder.onstop handles settled + cleanup + resolve
      }
    }, duration * 1000 + 20000);

    video.play().catch((e) => {
      if (settled) return;
      settled = true;
      cleanup();
      if (recorder.state !== "inactive") recorder.stop();
      reject(e);
    });
  });
}
