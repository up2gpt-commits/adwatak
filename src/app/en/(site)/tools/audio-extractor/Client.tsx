"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type DragEvent,
} from "react";
import {
  AudioExtractError,
  MAX_DURATION_SECONDS,
  MAX_FILE_BYTES,
  extractAudioFromVideo,
  fileBaseName,
  formatBytes,
  formatDuration,
  type AudioFormat,
  type ExtractProgress,
  type ExtractResult,
} from "@/app/(ar)/tools/audio-extractor/engine";

type Status = "idle" | "working" | "done" | "error";

const STAGE_LABELS: Record<ExtractProgress["stage"], string> = {
  reading: "Reading video file…",
  decoding: "Decoding audio track…",
  encoding: "Encoding audio…",
  done: "Audio ready to download",
};

const ACCEPT =
  "video/mp4,video/webm,video/quicktime,video/x-m4v,video/ogg,.mp4,.webm,.mov,.m4v,.ogv";

function errorMessage(error: unknown): string {
  if (error instanceof AudioExtractError) {
    switch (error.code) {
      case "EMPTY_FILE":
        return "The file is empty. Choose another video.";
      case "FILE_TOO_LARGE":
        return `The video is larger than ${formatBytes(MAX_FILE_BYTES)}. Choose a smaller file.`;
      case "UNSUPPORTED_AUDIO":
        return "The browser could not read the audio track from this video (it may have no audio or use an unsupported codec). Try MP4 or WebM, preferably in Chrome or Edge.";
      case "NO_AUDIO":
        return "This video has no audio track. Try another video.";
      case "TOO_LONG":
        return `The video is longer than ${MAX_DURATION_SECONDS / 60} minutes. Trim it first or use a shorter file.`;
      case "OUTPUT_TOO_LARGE":
        return "The resulting WAV file is too large for browser memory. Choose MP3 or a shorter video.";
      case "ENCODE_FAILED":
        return "Could not encode the audio. Try WAV or a shorter video.";
      case "NO_AUDIO_CONTEXT":
        return "Your browser does not support audio processing. Try a recent version of Chrome, Edge, or Safari.";
      case "ABORTED":
        return "";
      default:
        return "Something went wrong. Try another video.";
    }
  }
  return error instanceof Error ? error.message : "Something went wrong.";
}

function formatSampleRate(sampleRate: number): string {
  const khz = sampleRate / 1000;
  return `${Number.isInteger(khz) ? khz : khz.toFixed(1)} kHz`;
}

function formatChannels(channels: number): string {
  if (channels === 1) return "Mono (1)";
  if (channels === 2) return "Stereo (2)";
  return String(channels);
}

export default function AudioExtractorClient() {
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState<AudioFormat>("mp3");
  const [bitrate, setBitrate] = useState(192);
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState<ExtractProgress>({
    stage: "reading",
    ratio: 0,
  });
  const [result, setResult] = useState<ExtractResult | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const urlRef = useRef<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const revokeUrl = useCallback(() => {
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }
    setResultUrl(null);
  }, []);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const chooseFile = (next: File | null) => {
    if (!next || status === "working") return;
    revokeUrl();
    setResult(null);
    setError(null);
    setStatus("idle");
    setProgress({ stage: "reading", ratio: 0 });
    setFile(next);
  };

  const onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] ?? null;
    event.target.value = "";
    chooseFile(selected);
  };

  const onDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (status !== "working") setDragging(true);
  };

  const onDragLeave = (event: DragEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setDragging(false);
    }
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (status === "working") return;
    chooseFile(event.dataTransfer.files?.[0] ?? null);
  };

  const extract = async () => {
    if (!file || status === "working") return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    revokeUrl();
    setResult(null);
    setError(null);
    setStatus("working");
    setProgress({ stage: "reading", ratio: 0 });

    try {
      const next = await extractAudioFromVideo(
        file,
        { format, bitrate },
        setProgress,
        controller.signal
      );
      if (controller.signal.aborted) return;

      const url = URL.createObjectURL(next.blob);
      urlRef.current = url;
      setResult(next);
      setResultUrl(url);
      setStatus("done");
    } catch (err) {
      if (
        controller.signal.aborted ||
        (err instanceof AudioExtractError && err.code === "ABORTED")
      ) {
        setStatus("idle");
        setProgress({ stage: "reading", ratio: 0 });
        return;
      }
      setError(errorMessage(err));
      setStatus("error");
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  };

  const cancel = () => {
    abortRef.current?.abort();
  };

  const download = () => {
    if (!result || !resultUrl || !file) return;
    const link = document.createElement("a");
    link.href = resultUrl;
    link.download = `${fileBaseName(file.name)}.${result.ext}`;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const reset = () => {
    abortRef.current?.abort();
    revokeUrl();
    setFile(null);
    setResult(null);
    setError(null);
    setStatus("idle");
    setProgress({ stage: "reading", ratio: 0 });
    if (inputRef.current) inputRef.current.value = "";
  };

  const working = status === "working";
  const percent = Math.round(Math.max(0, Math.min(1, progress.ratio)) * 100);

  return (
    <section
      dir="ltr"
      className="mx-auto mt-6 w-full max-w-3xl rounded-3xl border border-[#E3D8C0] bg-[#FBF7EE] p-4 sm:p-6"
      aria-labelledby="audio-extractor-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-black text-[#8A5A12]">
            Free tool · Processed locally in your browser
          </p>
          <h2
            id="audio-extractor-heading"
            className="mt-1 text-xl font-black text-[#083B2E]"
          >
            Extract Audio from Video
          </h2>
        </div>
        {file ? (
          <button
            type="button"
            onClick={reset}
            disabled={working}
            className="min-h-[36px] rounded-full border border-[#D9D0BE] bg-white px-3 text-xs font-bold text-[#5E6B66] transition hover:border-[#C89B3C] disabled:opacity-50"
          >
            Another video
          </button>
        ) : null}
      </div>

      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`mt-4 rounded-2xl border-2 border-dashed p-6 text-center transition ${
          dragging
            ? "border-[#C89B3C] bg-[#F7EFD9]"
            : "border-[#E3D8C0] bg-white"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT}
          onChange={onInputChange}
          className="sr-only"
          aria-label="Choose a video to extract audio from"
        />
        {file ? (
          <div>
            <p className="break-all text-sm font-black text-[#083B2E]">
              {file.name}
            </p>
            <p className="mt-1 text-xs font-semibold text-[#5E6B66]">
              {formatBytes(file.size)}
            </p>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={working}
              className="mt-3 rounded-full border border-[#0C5A46] px-4 py-2 text-xs font-black text-[#0C5A46] transition hover:bg-[#0C5A46] hover:text-white disabled:opacity-50"
            >
              Change video
            </button>
          </div>
        ) : (
          <div>
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#0C5A46]/10 text-2xl">
              🎬
            </div>
            <p className="mt-3 text-base font-black text-[#083B2E]">
              Drag your video here or choose a file from your device
            </p>
            <p className="mt-1 text-xs font-semibold leading-6 text-[#5E6B66]">
              MP4 · WebM · MOV · M4V · OGV — up to {formatBytes(MAX_FILE_BYTES)} /{" "}
              {MAX_DURATION_SECONDS / 60} minutes
            </p>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mt-4 min-h-[42px] rounded-full bg-[#0C5A46] px-5 text-sm font-black text-white transition hover:bg-[#083B2E]"
            >
              Choose video
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <p className="mb-1.5 text-xs font-bold text-[#5E6B66]">
            Audio format
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ["mp3", "MP3"],
                ["wav", "WAV"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setFormat(value)}
                disabled={working}
                aria-pressed={format === value}
                className={`min-h-[40px] rounded-xl border text-sm font-black transition disabled:opacity-50 ${
                  format === value
                    ? "border-[#0C5A46] bg-[#0C5A46] text-white"
                    : "border-[#D9D0BE] bg-white text-[#5E6B66] hover:border-[#C89B3C]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-[10px] font-semibold text-[#5E6B66]">
            MP3 for long videos and sharing; WAV for uncompressed quality and
            editing.
          </p>
        </div>

        <div>
          <label
            htmlFor="audio-bitrate"
            className="mb-1.5 block text-xs font-bold text-[#5E6B66]"
          >
            MP3 quality
          </label>
          <select
            id="audio-bitrate"
            value={bitrate}
            onChange={(event) => setBitrate(Number(event.target.value))}
            disabled={format === "wav" || working}
            className="min-h-[40px] w-full rounded-xl border border-[#D9D0BE] bg-white px-3 text-sm font-bold text-[#083B2E] outline-none focus:border-[#0C5A46] disabled:opacity-50"
          >
            <option value={128}>128 kbps — Smaller file</option>
            <option value={192}>192 kbps — Balanced (recommended)</option>
            <option value={320}>320 kbps — Highest quality</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={extract}
          disabled={!file || working}
          className="min-h-[48px] flex-1 rounded-full bg-[#C89B3C] px-5 text-sm font-black text-[#241A0B] transition hover:bg-[#D8AD4F] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {working ? "Processing video…" : "Extract audio"}
        </button>

        {working ? (
          <button
            type="button"
            onClick={cancel}
            className="min-h-[48px] rounded-full border border-[#D9D0BE] bg-white px-5 text-sm font-black text-[#5E6B66] transition hover:border-rose-300 hover:text-rose-700"
          >
            Cancel
          </button>
        ) : null}
      </div>

      {working ? (
        <div className="mt-4" aria-live="polite">
          <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-[#5E6B66]">
            <span>{STAGE_LABELS[progress.stage]}</span>
            <span className="tabular-nums">{percent}%</span>
          </div>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-label="Audio extraction progress"
            className="h-2 overflow-hidden rounded-full bg-[#E7DECB]"
          >
            <div
              className="h-full rounded-full bg-[#0C5A46] transition-[width] duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="mt-2 text-[10px] font-semibold text-[#5E6B66]">
            Keep this page open until the conversion finishes. Large files may
            take a few seconds.
          </p>
        </div>
      ) : null}

      {error ? (
        <div
          role="alert"
          className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-bold leading-7 text-rose-800"
        >
          {error}
        </div>
      ) : null}

      {status === "done" && result && resultUrl ? (
        <div className="mt-5 rounded-2xl border border-[#C89B3C]/35 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-black text-[#8A5A12]">
                Audio ready · {result.ext.toUpperCase()}
              </p>
              <p className="mt-1 text-lg font-black text-[#083B2E]">
                {formatDuration(result.duration)}
              </p>
            </div>
            <button
              type="button"
              onClick={download}
              className="min-h-[42px] rounded-full bg-[#0C5A46] px-5 text-sm font-black text-white transition hover:bg-[#083B2E]"
            >
              ⬇ Download {result.ext.toUpperCase()}
            </button>
          </div>

          <audio
            controls
            preload="metadata"
            src={resultUrl}
            className="mt-4 w-full"
          >
            Your browser does not support audio playback.
          </audio>

          <dl className="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
            {[
              ["Duration", formatDuration(result.duration)],
              ["Sample rate", formatSampleRate(result.sampleRate)],
              ["Channels", formatChannels(result.channels)],
              ["Size", formatBytes(result.size)],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-[#F7F3EC] p-2.5">
                <dt className="text-[10px] font-bold text-[#5E6B66]">{label}</dt>
                <dd className="mt-0.5 text-sm font-black tabular-nums text-[#083B2E]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      <p className="mt-4 text-center text-[11px] font-semibold leading-6 text-[#5E6B66]">
        🔒 Your video is processed inside your browser and is never uploaded to
        a server. Free, with no signup or download limits.
      </p>
    </section>
  );
}
