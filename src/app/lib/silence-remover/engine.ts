// Silence Remover — audio processing engine (pure browser-side)
// Detect silence by per-frame RMS, remove/shorten regions, export WAV/MP3.

export interface SilenceRegion {
  start: number; // seconds
  end: number;   // seconds
}

export interface RemoveOptions {
  thresholdDb: number;     // e.g. -40 (amplitude = 10^(db/20))
  minSilenceMs: number;    // ignore silences shorter than this
  paddingMs: number;       // keep this much before/after each speech segment
  mode: "remove" | "shorten";
  shortenThresholdMs: number; // in shorten mode: silences longer than this...
  shortenToMs: number;        // ...become this fixed duration
  trimOnly: boolean;          // only remove leading/trailing silence
}

export interface AnalysisResult {
  regions: SilenceRegion[];   // regions that WILL be removed/shortened
  originalDuration: number;
  processedDuration: number;
  isTrimOnly: boolean;
}

const FRAME_MS = 10; // analysis frame = 10ms

function frameRms(data: Float32Array, sampleRate: number, channels: number): number[] {
  const frameSize = Math.floor((sampleRate * FRAME_MS) / 1000);
  const nFrames = Math.ceil(data.length / frameSize);
  const rms: number[] = new Array(nFrames);
  for (let f = 0; f < nFrames; f++) {
    const start = f * frameSize;
    const end = Math.min(start + frameSize, data.length);
    let sum = 0;
    for (let i = start; i < end; i++) {
      sum += data[i] * data[i];
    }
    rms[f] = Math.sqrt(sum / (end - start));
  }
  return rms;
}

function dbToAmplitude(db: number): number {
  return Math.pow(10, db / 20);
}

/** Detect silent regions (seconds) above min duration. */
export function detectSilence(
  buffer: AudioBuffer,
  options: Pick<RemoveOptions, "thresholdDb" | "minSilenceMs">
): SilenceRegion[] {
  const { thresholdDb, minSilenceMs } = options;
  const sr = buffer.sampleRate;
  const nCh = buffer.numberOfChannels;
  // Downmix to mono for analysis
  const monoLen = buffer.length;
  const mono = new Float32Array(monoLen);
  for (let ch = 0; ch < nCh; ch++) {
    const chData = buffer.getChannelData(ch);
    for (let i = 0; i < monoLen; i++) mono[i] += chData[i];
  }
  if (nCh > 1) {
    for (let i = 0; i < monoLen; i++) mono[i] /= nCh;
  }

  const rms = frameRms(mono, sr, nCh);
  const frameSize = Math.floor((sr * FRAME_MS) / 1000);
  const amp = dbToAmplitude(thresholdDb);
  const minFrames = Math.max(1, Math.round(minSilenceMs / FRAME_MS));

  const regions: SilenceRegion[] = [];
  let runStart = -1;
  for (let f = 0; f <= rms.length; f++) {
    const isSilent = f < rms.length && rms[f] < amp;
    if (isSilent && runStart === -1) {
      runStart = f;
    } else if (!isSilent && runStart !== -1) {
      const runFrames = f - runStart;
      if (runFrames >= minFrames) {
        regions.push({
          start: (runStart * frameSize) / sr,
          end: (f * frameSize) / sr,
        });
      }
      runStart = -1;
    }
  }
  return regions;
}

/** Compute keep-regions given raw silence regions + padding (seconds). */
function buildKeepRegions(
  duration: number,
  rawRegions: SilenceRegion[],
  paddingSec: number,
  trimOnly: boolean
): { keep: Array<[number, number]>; cut: SilenceRegion[] } {
  const cut: SilenceRegion[] = [];

  if (trimOnly) {
    // Only leading + trailing silence
    const lead = rawRegions.find((r) => r.start <= 0.001);
    const trail = rawRegions.find((r) => r.end >= duration - 0.001);
    if (lead && lead.end > 0) cut.push({ start: 0, end: lead.end });
    if (trail && trail.start < duration) cut.push({ start: trail.start, end: duration });
  } else {
    for (const r of rawRegions) {
      // Apply padding: shrink the silence by paddingSec on each side
      const cutStart = r.start + paddingSec;
      const cutEnd = r.end - paddingSec;
      if (cutEnd - cutStart >= 0.002) {
        cut.push({ start: cutStart, end: cutEnd });
      }
    }
  }

  // Merge overlapping cut regions
  cut.sort((a, b) => a.start - b.start);
  const merged: SilenceRegion[] = [];
  for (const r of cut) {
    const last = merged[merged.length - 1];
    if (last && r.start <= last.end + 0.002) {
      last.end = Math.max(last.end, r.end);
    } else {
      merged.push({ ...r });
    }
  }

  // Keep = complement
  const keep: Array<[number, number]> = [];
  let cursor = 0;
  for (const r of merged) {
    if (r.start > cursor + 0.001) keep.push([cursor, r.start]);
    cursor = Math.max(cursor, r.end);
  }
  if (cursor < duration - 0.001) keep.push([cursor, duration]);

  return { keep, cut: merged };
}

/**
 * Compute keep/cut regions (seconds) from raw silence regions + options.
 * Exported so the video silence remover shares the exact same cutting logic.
 */
export function computeKeepRegions(
  duration: number,
  rawRegions: SilenceRegion[],
  options: Pick<RemoveOptions, "paddingMs" | "mode" | "shortenThresholdMs" | "shortenToMs" | "trimOnly">
): { keep: Array<[number, number]>; cut: SilenceRegion[] } {
  let keep: Array<[number, number]> = [];
  let cut: SilenceRegion[] = [];
  const paddingSec = options.paddingMs / 1000;
  if (options.trimOnly) {
    ({ keep, cut } = buildKeepRegions(duration, rawRegions, paddingSec, true));
  } else if (options.mode === "remove") {
    ({ keep, cut } = buildKeepRegions(duration, rawRegions, paddingSec, false));
  } else {
    // shorten mode: silences longer than threshold -> fixed short silence
    const shortenToSec = options.shortenToMs / 1000;
    const thresholdSec = options.shortenThresholdMs / 1000;
    const keep2: Array<[number, number]> = [];
    const cut2: SilenceRegion[] = [];
    let cursor = 0;
    for (const r of rawRegions) {
      // region is silent; keep speech up to it
      const speechEnd = Math.max(cursor, r.start - paddingSec);
      if (speechEnd > cursor + 0.001) keep2.push([cursor, speechEnd]);
      if (r.end - r.start >= thresholdSec) {
        // shorten: emit a short silence of shortenToSec
        keep2.push([speechEnd, speechEnd + shortenToSec]);
        cut2.push({ start: r.start, end: r.end });
      } else {
        // keep the natural (short) silence
        keep2.push([speechEnd, Math.max(speechEnd, r.end + paddingSec)]);
      }
      cursor = Math.max(cursor, r.end + paddingSec);
    }
    if (cursor < duration - 0.001) keep2.push([cursor, duration]);
    keep = keep2;
    cut = cut2;
  }
  return { keep, cut };
}

/** Build the processed buffer. */
export function processAudio(
  buffer: AudioBuffer,
  options: RemoveOptions
): { result: AudioBuffer; analysis: AnalysisResult; cut: SilenceRegion[] } {
  const sr = buffer.sampleRate;
  const duration = buffer.duration;
  const nCh = buffer.numberOfChannels;
  const rawRegions = detectSilence(buffer, options);

  const { keep, cut } = computeKeepRegions(duration, rawRegions, options);

  // Build result buffer
  const totalSamples = keep.reduce((acc, [a, b]) => acc + Math.round((b - a) * sr), 0);
  const result = new AudioBuffer({ length: totalSamples, sampleRate: sr, numberOfChannels: nCh });

  for (let ch = 0; ch < nCh; ch++) {
    const src = buffer.getChannelData(ch);
    const dst = result.getChannelData(ch);
    let write = 0;
    for (const [a, b] of keep) {
      const start = Math.round(a * sr);
      const end = Math.round(b * sr);
      for (let i = start; i < end && write < totalSamples; i++) {
        dst[write++] = src[i];
      }
    }
  }

  const processedDuration = totalSamples / sr;
  const analysis: AnalysisResult = {
    regions: cut,
    originalDuration: duration,
    processedDuration,
    isTrimOnly: options.trimOnly,
  };
  return { result, analysis, cut };
}

/* ===== WAV export ===== */
export function encodeWav(buffer: AudioBuffer): Blob {
  const nCh = buffer.numberOfChannels;
  const sr = buffer.sampleRate;
  const samples = buffer.length;
  const bytesPerSample = 2; // 16-bit PCM
  const dataSize = samples * nCh * bytesPerSample;
  const ab = new ArrayBuffer(44 + dataSize);
  const view = new DataView(ab);

  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, nCh, true);
  view.setUint32(24, sr, true);
  view.setUint32(28, sr * nCh * bytesPerSample, true);
  view.setUint16(32, nCh * bytesPerSample, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < samples; i++) {
    for (let ch = 0; ch < nCh; ch++) {
      let s = buffer.getChannelData(ch)[i];
      s = Math.max(-1, Math.min(1, s));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }
  }
  return new Blob([ab], { type: "audio/wav" });
}

/* ===== MP3 export (lamejs, loaded from public/js to avoid bundler CJS bugs) ===== */
async function loadLamejs(): Promise<any> {
  const w = window as any;
  if (w.lamejs?.Mp3Encoder) return w.lamejs;
  await new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "/js/lame.all.js";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("MP3 encoder failed to load"));
    document.head.appendChild(s);
  });
  if (!w.lamejs?.Mp3Encoder) throw new Error("MP3 encoder unavailable");
  return w.lamejs;
}

export async function encodeMp3(buffer: AudioBuffer, kbps = 128): Promise<Blob> {
  const lame = await loadLamejs();
  const Mp3Encoder = lame.Mp3Encoder;

  const sr = buffer.sampleRate;
  const nCh = buffer.numberOfChannels;
  const encoder = new Mp3Encoder(nCh, sr, kbps);

  const blockSize = 1152;
  const left = buffer.getChannelData(0);
  const right = nCh > 1 ? buffer.getChannelData(1) : left;

  const to16 = (f: Float32Array, out: Int16Array, start: number, len: number) => {
    for (let i = 0; i < len; i++) {
      let s = f[start + i];
      s = Math.max(-1, Math.min(1, s));
      out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
  };

  const chunks: Uint8Array[] = [];
  for (let i = 0; i < left.length; i += blockSize) {
    const len = Math.min(blockSize, left.length - i);
    const l = new Int16Array(blockSize);
    const r = new Int16Array(blockSize);
    to16(left, l, i, len);
    to16(right, r, i, len);
    const mp3buf = encoder.encodeBuffer(l, r);
    if (mp3buf.length > 0) chunks.push(new Uint8Array(mp3buf));
  }
  const end = encoder.flush();
  if (end.length > 0) chunks.push(new Uint8Array(end));

  const total = chunks.reduce((acc, c) => acc + c.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) {
    out.set(c, off);
    off += c.length;
  }
  return new Blob([out], { type: "audio/mpeg" });
}

/** Format seconds as m:ss or h:mm:ss */
export function formatDuration(sec: number): string {
  if (!isFinite(sec) || sec < 0) return "0:00";
  const total = Math.round(sec);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const ss = s < 10 ? `0${s}` : `${s}`;
  return h > 0 ? `${h}:${m < 10 ? "0" + m : m}:${ss}` : `${m}:${ss}`;
}
