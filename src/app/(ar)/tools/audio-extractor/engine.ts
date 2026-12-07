/**
 * Audio-from-video extraction engine — 100% browser-side.
 *
 * Pipeline:
 *   video file -> AudioContext.decodeAudioData -> MPEG-safe normalize
 *   -> MP3 (lamejs) or WAV (PCM 16-bit) -> Blob
 *
 * No file ever leaves the device. Import only from client components.
 */

export type AudioFormat = "mp3" | "wav";

export type ExtractStage = "reading" | "decoding" | "encoding" | "done";

export interface ExtractProgress {
  stage: ExtractStage;
  /** 0..1 */
  ratio: number;
}

export interface ExtractOptions {
  format: AudioFormat;
  /** MP3 bitrate in kbps; ignored for WAV. */
  bitrate: number;
}

export interface ExtractResult {
  blob: Blob;
  ext: AudioFormat;
  mime: string;
  duration: number;
  sampleRate: number;
  channels: number;
  size: number;
}

export type AudioExtractErrorCode =
  | "EMPTY_FILE"
  | "FILE_TOO_LARGE"
  | "UNSUPPORTED_AUDIO"
  | "NO_AUDIO"
  | "TOO_LONG"
  | "OUTPUT_TOO_LARGE"
  | "ENCODE_FAILED"
  | "NO_AUDIO_CONTEXT"
  | "ABORTED";

export class AudioExtractError extends Error {
  code: AudioExtractErrorCode;

  constructor(code: AudioExtractErrorCode, message?: string) {
    super(message ?? code);
    this.name = "AudioExtractError";
    this.code = code;
  }
}

export const MAX_FILE_BYTES = 250 * 1024 * 1024; // 250 MB
export const MAX_DURATION_SECONDS = 30 * 60; // 30 minutes
/** Keep the in-memory WAV blob sane (about 16 stereo minutes at 48kHz). */
export const MAX_WAV_BYTES = 180 * 1024 * 1024;

/** Standard MPEG-1/2/2.5 sample rates supported by lamejs. */
const LAME_SAMPLE_RATES = new Set([
  8000, 11025, 12000, 16000, 22050, 24000, 32000, 44100, 48000,
]);

function checkAborted(signal?: AbortSignal): void {
  if (signal?.aborted) {
    throw new AudioExtractError("ABORTED");
  }
}

function audioContextConstructor(): typeof AudioContext {
  const ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!ctor) throw new AudioExtractError("NO_AUDIO_CONTEXT");
  return ctor;
}

function offlineContextConstructor(): typeof OfflineAudioContext {
  const ctor =
    window.OfflineAudioContext ||
    (
      window as unknown as {
        webkitOfflineAudioContext?: typeof OfflineAudioContext;
      }
    ).webkitOfflineAudioContext;
  if (!ctor) throw new AudioExtractError("NO_AUDIO_CONTEXT");
  return ctor;
}

/** Decode the audio track of a video container through the browser codec stack. */
async function decodeVideoAudio(
  file: File,
  signal?: AbortSignal
): Promise<AudioBuffer> {
  checkAborted(signal);
  const arrayBuffer = await file.arrayBuffer();
  checkAborted(signal);

  const Ctx = audioContextConstructor();
  const ctx = new Ctx();
  try {
    const decoded = await new Promise<AudioBuffer>((resolve, reject) => {
      // Callback form works across both legacy Safari and modern browsers.
      ctx.decodeAudioData(arrayBuffer, resolve, reject);
    });
    return decoded;
  } catch {
    throw new AudioExtractError("UNSUPPORTED_AUDIO");
  } finally {
    void ctx.close().catch(() => {});
  }
}

/**
 * Normalize to at most 2 channels and a valid MPEG sample rate (<= 48 kHz)
 * so lamejs always encodes reliably. Most videos are already 44.1/48 kHz stereo.
 */
async function normalizeBuffer(buffer: AudioBuffer): Promise<AudioBuffer> {
  const targetChannels = Math.min(2, buffer.numberOfChannels);
  const isSupportedRate = LAME_SAMPLE_RATES.has(buffer.sampleRate);
  const targetRate = isSupportedRate
    ? buffer.sampleRate
    : buffer.sampleRate >= 48000
      ? 48000
      : 44100;

  if (
    buffer.numberOfChannels === targetChannels &&
    buffer.sampleRate === targetRate
  ) {
    return buffer;
  }

  const Offline = offlineContextConstructor();
  const length = Math.max(1, Math.ceil(buffer.duration * targetRate));
  const ctx = new Offline(targetChannels, length, targetRate);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.connect(ctx.destination);
  source.start(0);
  return ctx.startRendering();
}

/** 16-bit PCM WAV encoder (caches channel arrays outside the hot loop). */
export function encodeWav(buffer: AudioBuffer): Blob {
  const nCh = buffer.numberOfChannels;
  const sr = buffer.sampleRate;
  const samples = buffer.length;
  const bytesPerSample = 2;
  const dataSize = samples * nCh * bytesPerSample;
  const ab = new ArrayBuffer(44 + dataSize);
  const view = new DataView(ab);

  const writeStr = (offset: number, value: string) => {
    for (let i = 0; i < value.length; i += 1) {
      view.setUint8(offset + i, value.charCodeAt(i));
    }
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, nCh, true);
  view.setUint32(24, sr, true);
  view.setUint32(28, sr * nCh * bytesPerSample, true);
  view.setUint16(32, nCh * bytesPerSample, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, dataSize, true);

  const channelData: Float32Array[] = [];
  for (let ch = 0; ch < nCh; ch += 1) {
    channelData.push(buffer.getChannelData(ch));
  }

  let offset = 44;
  for (let i = 0; i < samples; i += 1) {
    for (let ch = 0; ch < nCh; ch += 1) {
      let sample = channelData[ch][i];
      if (sample > 1) sample = 1;
      else if (sample < -1) sample = -1;
      view.setInt16(
        offset,
        sample < 0 ? Math.round(sample * 0x8000) : Math.round(sample * 0x7fff),
        true
      );
      offset += 2;
    }
  }

  return new Blob([ab], { type: "audio/wav" });
}

/* ===== MP3 export (lamejs is loaded once from /js/lame.all.js) ===== */
interface LameEncoderInstance {
  encodeBuffer: (left: Int16Array, right?: Int16Array) => Int8Array;
  flush: () => Int8Array;
}

interface LameGlobal {
  Mp3Encoder: new (
    channels: number,
    sampleRate: number,
    kbps: number
  ) => LameEncoderInstance;
}

let lameLoadPromise: Promise<LameGlobal> | null = null;

function loadLamejs(): Promise<LameGlobal> {
  const w = window as unknown as { lamejs?: LameGlobal };
  if (w.lamejs?.Mp3Encoder) return Promise.resolve(w.lamejs);
  if (lameLoadPromise) return lameLoadPromise;

  lameLoadPromise = new Promise<LameGlobal>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "/js/lame.all.js";
    script.async = true;
    script.onload = () => {
      if (w.lamejs?.Mp3Encoder) {
        resolve(w.lamejs);
      } else {
        script.remove();
        lameLoadPromise = null;
        reject(
          new AudioExtractError("ENCODE_FAILED", "MP3 encoder unavailable")
        );
      }
    };
    script.onerror = () => {
      script.remove();
      lameLoadPromise = null;
      reject(
        new AudioExtractError("ENCODE_FAILED", "MP3 encoder failed to load")
      );
    };
    document.head.appendChild(script);
  });

  return lameLoadPromise;
}

/** MP3 encoding with cooperative yielding and cancellation support. */
async function encodeMp3WithProgress(
  buffer: AudioBuffer,
  kbps: number,
  onProgress: (ratio: number) => void,
  signal?: AbortSignal
): Promise<Blob> {
  checkAborted(signal);
  const lame = await loadLamejs();
  checkAborted(signal);

  const sr = buffer.sampleRate;
  const nCh = Math.min(2, buffer.numberOfChannels);
  const encoder = new lame.Mp3Encoder(nCh, sr, kbps);

  const blockSize = 1152;
  const left = buffer.getChannelData(0);
  const right = nCh > 1 ? buffer.getChannelData(1) : null;
  const totalBlocks = Math.max(1, Math.ceil(left.length / blockSize));
  const l = new Int16Array(blockSize);
  const r = right ? new Int16Array(blockSize) : null;
  const chunks: Uint8Array[] = [];

  for (let i = 0, block = 0; i < left.length; i += blockSize, block += 1) {
    const len = Math.min(blockSize, left.length - i);
    for (let j = 0; j < len; j += 1) {
      let ls = left[i + j];
      if (ls > 1) ls = 1;
      else if (ls < -1) ls = -1;
      l[j] = ls < 0 ? Math.round(ls * 0x8000) : Math.round(ls * 0x7fff);

      if (right && r) {
        let rs = right[i + j];
        if (rs > 1) rs = 1;
        else if (rs < -1) rs = -1;
        r[j] = rs < 0 ? Math.round(rs * 0x8000) : Math.round(rs * 0x7fff);
      }
    }

    const leftChunk = len === blockSize ? l : l.subarray(0, len);
    const mp3buf =
      nCh === 1 || !r
        ? encoder.encodeBuffer(leftChunk)
        : encoder.encodeBuffer(
            leftChunk,
            len === blockSize ? r : r.subarray(0, len)
          );

    if (mp3buf.length > 0) chunks.push(new Uint8Array(mp3buf));

    if (block % 40 === 0) {
      checkAborted(signal);
      onProgress(block / totalBlocks);
      // Yield to the browser so the progress bar and cancel button stay responsive.
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  checkAborted(signal);
  const end = encoder.flush();
  if (end.length > 0) chunks.push(new Uint8Array(end));
  onProgress(1);

  const total = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }
  return new Blob([out], { type: "audio/mpeg" });
}

/** Extract the audio track from a video file and encode it. */
export async function extractAudioFromVideo(
  file: File,
  options: ExtractOptions,
  onProgress: (progress: ExtractProgress) => void,
  signal?: AbortSignal
): Promise<ExtractResult> {
  if (!file.size) throw new AudioExtractError("EMPTY_FILE");
  if (file.size > MAX_FILE_BYTES) throw new AudioExtractError("FILE_TOO_LARGE");

  checkAborted(signal);
  onProgress({ stage: "reading", ratio: 0.05 });
  const decoded = await decodeVideoAudio(file, signal);
  checkAborted(signal);

  if (!decoded || decoded.length === 0) {
    throw new AudioExtractError("NO_AUDIO");
  }
  if (decoded.duration > MAX_DURATION_SECONDS) {
    throw new AudioExtractError("TOO_LONG");
  }

  onProgress({ stage: "decoding", ratio: 0.2 });
  const buffer = await normalizeBuffer(decoded);
  checkAborted(signal);

  if (options.format === "wav") {
    const estimatedBytes = 44 + buffer.length * buffer.numberOfChannels * 2;
    if (estimatedBytes > MAX_WAV_BYTES) {
      throw new AudioExtractError("OUTPUT_TOO_LARGE");
    }
  }

  onProgress({ stage: "encoding", ratio: 0.3 });
  let blob: Blob;
  if (options.format === "wav") {
    blob = encodeWav(buffer);
    onProgress({ stage: "encoding", ratio: 0.95 });
  } else {
    blob = await encodeMp3WithProgress(
      buffer,
      options.bitrate,
      (ratio) => {
        onProgress({ stage: "encoding", ratio: 0.3 + ratio * 0.65 });
      },
      signal
    );
  }

  checkAborted(signal);
  if (!blob.size) throw new AudioExtractError("ENCODE_FAILED");
  onProgress({ stage: "done", ratio: 1 });

  return {
    blob,
    ext: options.format,
    mime: options.format === "mp3" ? "audio/mpeg" : "audio/wav",
    duration: buffer.duration,
    sampleRate: buffer.sampleRate,
    channels: buffer.numberOfChannels,
    size: blob.size,
  };
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.round(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${m}:${String(s).padStart(2, "0")}`;
}

export function fileBaseName(name: string): string {
  return name.replace(/\.[^.]+$/, "") || "audio";
}
