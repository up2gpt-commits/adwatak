"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type RefObject,
} from "react";
import Breadcrumb from "@/app/components/Breadcrumb";
import StructuredData, {
  breadcrumbSchema,
  faqSchema,
  howToSchema,
} from "@/app/components/StructuredData";
import {
  FAQS,
  HOW_TO_STEPS,
  IDEAS,
  SPECS,
} from "@/app/lib/whatsapp-audio-stickers/content";
import {
  SOUND_LABELS,
  mixToMono,
  renderPresetSound,
  samplesToWav,
  trimOrPad,
} from "@/app/lib/whatsapp-audio-stickers/audio";
import {
  MAX_MP4_SECONDS,
  canvasToPng,
  downloadBlob,
  exportStickerMp4,
  supportsMp4Export,
} from "@/app/lib/whatsapp-audio-stickers/export";
import { exportStickerWebp } from "@/app/lib/whatsapp-audio-stickers/webp";
import { drawSticker } from "@/app/lib/whatsapp-audio-stickers/render";
import ReadyVoiceStickers from "@/app/components/ReadyVoiceStickers";
import WhatsAppStickerStudioV2 from "@/app/components/WhatsAppStickerStudioV2";
import {
  STICKER_CATEGORIES,
  STICKER_TEMPLATES,
  templateById,
} from "@/app/lib/whatsapp-audio-stickers/templates";
import type {
  SoundKind,
  StickerCategory,
  StickerLocale,
  StickerTemplate,
} from "@/app/lib/whatsapp-audio-stickers/types";

const MAX_TEXT = 40;
const MAX_IMAGE_MB = 10;
const MAX_AUDIO_MB = 10;

type CustomAudio = {
  samples: Float32Array;
  name: string;
  duration: number;
};

const UI = {
  ar: {
    badge: "جديد · واتساب 2026",
    title: "صانع ملصقات واتساب بالصوت — أنشئ وحمّل ستيكرات صوتية مجاناً",
    subtitle:
      "حوّل صورك أو مقاطع الفيديو القصيرة إلى ملصقات واتساب صوتية (Sound Stickers) بالمواصفات الرسمية (512×512)، أو اختر من معرض الستيكرات الجاهزة. المعالجة تتم بالكامل داخل متصفحك بخصوصية تامة ودون رفع أي ملفات.",
    compatibility:
      "تنبيه مهم: بدأ واتساب طرح ميزة الملصقات الصوتية تدريجياً منذ نوفمبر 2026 على النسخ التجريبية وبعض الحسابات. هذه الأداة تجهّز لك ملف الملصق بالمواصفات الرسمية (MP4 512×512) ليكون جاهزاً للاستيراد فوراً، كما توفر لك خيار تنزيل الصورة والصوت منفصلين.",
    compatibilityShort: "الميزة قيد الوصول التدريجي — اقرأ خطوات الاستيراد قبل البدء.",
    studioBadge: "استوديو الإنشاء",
    studioTitle: "استوديو إنشاء ملصق واتساب صوتي",
    studioSubtitle: "اختر الشكل، أضف الصوت، ثم نزّل ملفاً جاهزاً.",
    previewLabel: "معاينة حية",
    previewHint: "هكذا يظهر داخل المحادثة",
    listen: "اسمع الصوت",
    stop: "إيقاف",
    stepOne: "1 · اختر الشكل",
    stepTwo: "2 · أضف الصوت",
    stepThree: "3 · نزّل واستورد",
    templateTab: "قالب جاهز",
    imageTab: "صورتك",
    templateLabel: "القالب",
    mainText: "النص الأساسي",
    subText: "النص الصغير",
    imageUpload: "ارفع صورة من جهازك",
    imageHint: "JPG أو PNG أو WebP — حتى 10 ميجا",
    imageChange: "تغيير الصورة",
    imageRemove: "إزالة",
    zoom: "تكبير",
    position: "موضع الصورة",
    soundLabel: "الصوت",
    presetSound: "مؤثر جاهز",
    useTemplateSound: "استخدم صوت القالب",
    record: "سجّل صوتك",
    stopRecord: "إيقاف التسجيل",
    uploadAudio: "ارفع ملف صوت",
    customAudio: "صوتك المخصص",
    recordingHint: "سجّل حتى 5 ثوانٍ — اضغط «إيقاف» عند الانتهاء.",
    duration: "مدة الملصق",
    seconds: "ثوانٍ",
    create: "إنشاء ملصق MP4",
    creating: "جارٍ تجهيز الملصق…",
    resultTitle: "ملصقك جاهز",
    resultHint: "نزّل الملف، ثم استورده من واتساب ← الملصقات ← إنشاء ملصق ← اختر فيديو.",
    download: "تحميل MP4",
    share: "مشاركة",
    again: "تعديل مرة أخرى",
    fallback: "بديل إذا لم تكن الميزة متاحة بعد",
    downloadPng: "تحميل صورة PNG",
    downloadWav: "تحميل الصوت WAV",
    unsupported:
      "هذا المتصفح لا يدعم تصدير MP4. استخدم Chrome أو Edge على أندرويد/الحاسوب، أو نزّل صورة PNG + صوت WAV واستخدمهما في محرر واتساب.",
    galleryBadge: "معرض الستيكرات",
    galleryTitle: "معرض ستيكرات واتساب الصوتية الجاهزة",
    gallerySubtitle:
      "تصفّح مجموعة مختارة من الملصقات الصوتية الجاهزة للاستخدام الفوري. يمكنك تشغيل الصوت للمعاينة، ثم تنزيل الملصق وإضافته عبر محرر واتساب من خيار «إنشاء ملصق» ثم «إضافة صوت».",
    useTemplate: "استخدم القالب",
    downloadShort: "تحميل",
    all: "الكل",
    noImage: "لسه مفيش صورة — ارفع صورة الأول.",
    errorAudio: "مش قدرنا نقرأ الملف الصوتي. جرّب ملف تاني.",
    errorRecord: "مش قدرنا نوصل للميكروفون. اسمح بالوصول من إعدادات المتصفح.",
    errorImage: "مش قدرنا نقرأ الصورة. جرّب صورة تانية.",
    errorExport: "حصلت مشكلة أثناء إنشاء الملف. جرّب Chrome/Edge أو استخدم بديل PNG + WAV.",
    recorded: "تسجيل صوتي",
    uploaded: "ملف صوت",
    templateSound: "صوت القالب",
    noText: "اكتب نص أو اختار قالب.",
    toastDownload: "تم تحميل الملصق ✓",
    toastUse: "تم اختيار القالب — كمّل الصوت والنزيل من الاستوديو.",
    privacy:
      "خصوصيتك: الصور والتسجيلات بتتعالج محلياً في متصفحك، ومفيش أي ملف بيترفع لسيرفر.",
    stepsTitle: "إزاي تستورد الملف في واتساب؟",
    stepList: [
      "نزّل ملف MP4 من الأداة واحفظه في معرض الصور.",
      "افتح واتساب ← أي شات ← أيقونة الملصقات ← إنشاء ملصق.",
      "اختار «فيديو» وحدد الملف، وبعدها اضغط أيقونة الصوت واختار «الصوت الأصلي».",
    ],
    qrNote: "لو الميزة مش ظاهرة، حدّث واتساب من Google Play وجرّب تاني.",
  },
  en: {
    badge: "NEW · WHATSAPP 2026",
    title: "WhatsApp audio stickers",
    subtitle:
      "A gallery of ready sound stickers plus a studio that turns your photo or a template into a sticker with your voice or a sound effect. Everything stays in your browser.",
    compatibility:
      "WhatsApp sound stickers began rolling out on Android in November 2026 and are gradually reaching accounts, with an iOS beta too. This tool prepares the file, but the Add sound button appears only when WhatsApp enables the feature for your account.",
    compatibilityShort: "The feature is still in beta — read the import steps first.",
    studioBadge: "THE STUDIO",
    studioTitle: "Make an audio sticker",
    studioSubtitle: "Pick a look, add sound, and download a ready file.",
    previewLabel: "Live preview",
    previewHint: "This is how it looks in a chat",
    listen: "Play sound",
    stop: "Stop",
    stepOne: "1 · Pick a look",
    stepTwo: "2 · Add sound",
    stepThree: "3 · Download and import",
    templateTab: "Ready template",
    imageTab: "Your photo",
    templateLabel: "Template",
    mainText: "Main text",
    subText: "Small text",
    imageUpload: "Upload a photo from your device",
    imageHint: "JPG, PNG, or WebP — up to 10 MB",
    imageChange: "Change photo",
    imageRemove: "Remove",
    zoom: "Zoom",
    position: "Photo position",
    soundLabel: "Sound",
    presetSound: "Sound effect",
    useTemplateSound: "Use template sound",
    record: "Record your voice",
    stopRecord: "Stop recording",
    uploadAudio: "Upload audio",
    customAudio: "Your audio",
    recordingHint: "Record up to 5 seconds — tap stop when done.",
    duration: "Sticker length",
    seconds: "seconds",
    create: "Create MP4 sticker",
    creating: "Building your sticker…",
    resultTitle: "Your sticker is ready",
    resultHint: "Download the file, then import it in WhatsApp: Stickers → Create sticker → Choose video.",
    download: "Download MP4",
    share: "Share",
    again: "Edit again",
    fallback: "Fallback if the feature is not on your account yet",
    downloadPng: "Download PNG",
    downloadWav: "Download WAV audio",
    unsupported:
      "This browser cannot export MP4. Use Chrome or Edge on Android/desktop, or download a PNG image + WAV audio and use them in WhatsApp's sticker editor.",
    galleryBadge: "STICKER GALLERY",
    galleryTitle: "Ready sound stickers",
    gallerySubtitle:
      "Tap any sticker to hear its sound, or use it as a starting point and edit the text.",
    useTemplate: "Use template",
    downloadShort: "Download",
    all: "All",
    noImage: "No photo yet — upload one first.",
    errorAudio: "Could not read that audio file. Try another one.",
    errorRecord: "Could not reach the microphone. Allow access in your browser settings.",
    errorImage: "Could not read that image. Try another one.",
    errorExport: "Something went wrong while creating the file. Try Chrome/Edge or use the PNG + WAV fallback.",
    recorded: "Voice recording",
    uploaded: "Audio file",
    templateSound: "Template sound",
    noText: "Write some text or pick a template.",
    toastDownload: "Sticker downloaded ✓",
    toastUse: "Template selected — finish the sound and download from the studio.",
    privacy:
      "Privacy: photos and recordings are processed locally in your browser; no file is uploaded to a server.",
    stepsTitle: "How to import the file in WhatsApp",
    stepList: [
      "Download the MP4 from the tool and save it to your gallery.",
      "Open WhatsApp → any chat → sticker icon → Create sticker.",
      "Choose “Video”, select the file, then tap the sound icon and choose “Original sound”.",
    ],
    qrNote: "If the option is missing, update WhatsApp from Google Play and try again.",
  },
} as const;

function labelForSound(kind: SoundKind, locale: StickerLocale): string {
  return SOUND_LABELS[kind][locale];
}

function formatSeconds(value: number): string {
  return value.toFixed(1);
}

function formatTime(value: number): string {
  const safe = Math.max(0, value);
  const minutes = Math.floor(safe / 60);
  const seconds = Math.floor(safe % 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function StickerCanvas({
  template,
  locale,
  text,
  subtitle,
  video,
  image,
  imageZoom,
  imageOffsetY,
  imageShape,
  whiteBorder,
  duration,
  canvasRef,
}: {
  template: StickerTemplate;
  locale: StickerLocale;
  text: string;
  subtitle: string;
  video?: HTMLVideoElement | null;
  image: HTMLImageElement | null;
  imageZoom: number;
  imageOffsetY: number;
  imageShape: "square" | "rounded" | "circle";
  whiteBorder: boolean;
  duration: number;
  canvasRef: RefObject<HTMLCanvasElement | null>;
}) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    let last = 0;
    const started = performance.now();

    const loop = (now: number) => {
      if (now - last >= 33) {
        last = now;
        const time = ((now - started) / 1000) % duration;
        if (video && video.paused) {
          void video.play().catch(() => undefined);
        }
        drawSticker(ctx, {
          template,
          locale,
          text,
          subtitle,
          video,
          image,
          imageZoom,
          imageOffsetY,
          imageShape,
          whiteBorder,
          time,
          duration,
        });
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [
    canvasRef,
    duration,
    image,
    imageOffsetY,
    imageShape,
    imageZoom,
    locale,
    subtitle,
    template,
    text,
    video,
    whiteBorder,
  ]);

  return (
    <canvas
      ref={canvasRef}
      width={512}
      height={512}
      className="aspect-square w-full rounded-[16px] bg-[#0C5A46]"
      aria-label={locale === "ar" ? "معاينة الملصق الصوتي" : "Audio sticker preview"}
    />
  );
}

export default function WhatsAppAudioStickers({
  locale,
}: {
  locale: StickerLocale;
}) {
  const t = UI[locale];
  const isArabic = locale === "ar";
  const [templateId, setTemplateId] = useState(STICKER_TEMPLATES[0].id);
  const template = templateById(templateId);
  const [mode, setMode] = useState<"video" | "template" | "image">("video");
  const [text, setText] = useState(template[locale].title);
  const [subtitle, setSubtitle] = useState(template[locale].subtitle);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [imageName, setImageName] = useState("");
  const [video, setVideo] = useState<HTMLVideoElement | null>(null);
  const [videoName, setVideoName] = useState("");
  const [imageZoom, setImageZoom] = useState(1);
  const [imageOffsetY, setImageOffsetY] = useState(0);
  const [imageShape, setImageShape] = useState<"square" | "rounded" | "circle">("square");
  const [whiteBorder, setWhiteBorder] = useState(false);
  const [duration, setDuration] = useState(5);
  const [presetSound, setPresetSound] = useState<SoundKind>(template.sound);
  const [customAudio, setCustomAudio] = useState<CustomAudio | null>(null);
  const [audioStart, setAudioStart] = useState(0);
  const [recording, setRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [recordLevel, setRecordLevel] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [resultUrl, setResultUrl] = useState("");
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [playing, setPlaying] = useState(false);
  const [playingSoundId, setPlayingSoundId] = useState<string | null>(null);
  const [galleryCategory, setGalleryCategory] = useState<"all" | StickerCategory>("all");
  const [galleryQuery, setGalleryQuery] = useState("");
  const [previewTheme, setPreviewTheme] = useState<"light" | "dark">("light");
  const [exportingTemplateId, setExportingTemplateId] = useState<string | null>(null);
  const [mp4Supported, setMp4Supported] = useState<boolean | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const imageObjectUrlRef = useRef<string>("");
  const imageInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const recorderStreamRef = useRef<MediaStream | null>(null);
  const recordTimerRef = useRef<number | null>(null);
  const recordStopRef = useRef<number | null>(null);
  const recordAudioContextRef = useRef<AudioContext | null>(null);
  const recordAnalyserRef = useRef<AnalyserNode | null>(null);
  const recordLevelTimerRef = useRef<number | null>(null);
  const studioRef = useRef<HTMLDivElement>(null);
  const videoObjectUrlRef = useRef<string | null>(null);

  const faqs = FAQS[locale];
  const steps = HOW_TO_STEPS[locale];

  useEffect(() => {
    let alive = true;
    supportsMp4Export()
      .then((supported) => {
        if (alive) setMp4Supported(supported);
      })
      .catch(() => {
        if (alive) setMp4Supported(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (imageObjectUrlRef.current) URL.revokeObjectURL(imageObjectUrlRef.current);
      if (videoObjectUrlRef.current) URL.revokeObjectURL(videoObjectUrlRef.current);
      if (recordTimerRef.current) window.clearInterval(recordTimerRef.current);
      if (recordStopRef.current) window.clearTimeout(recordStopRef.current);
      if (recordLevelTimerRef.current) window.clearInterval(recordLevelTimerRef.current);
      recordAudioContextRef.current?.close().catch(() => {});
      recorderStreamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  useEffect(() => {
    return () => {
      if (video) {
        video.pause();
        video.remove();
      }
    };
  }, [video]);

  useEffect(() => {
    if (!video) return;
    if (mode === "video") {
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [mode, video]);

  useEffect(() => {
    return () => {
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [resultUrl]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) throw new Error("AUDIO_CONTEXT_UNAVAILABLE");
      audioContextRef.current = new Ctx({ sampleRate: 48000 });
    }
    if (audioContextRef.current.state === "suspended") {
      void audioContextRef.current.resume();
    }
    return audioContextRef.current;
  }, []);

  const stopAudio = useCallback(() => {
    try {
      audioSourceRef.current?.stop();
    } catch {}
    audioSourceRef.current = null;
    setPlaying(false);
    setPlayingSoundId(null);
  }, []);

  const playSamples = useCallback(
    async (samples: Float32Array, soundId: string | null) => {
      try {
        stopAudio();
        const ctx = getAudioContext();
        const buffer = ctx.createBuffer(1, samples.length, 48000);
        const channel = new Float32Array(samples.length);
        channel.set(samples);
        buffer.copyToChannel(channel, 0);
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.onended = () => {
          setPlaying(false);
          setPlayingSoundId(null);
          audioSourceRef.current = null;
        };
        audioSourceRef.current = source;
        source.start();
        setPlaying(true);
        setPlayingSoundId(soundId);
      } catch {
        setError(t.errorAudio);
      }
    },
    [getAudioContext, stopAudio, t.errorAudio],
  );

  const currentSamples = useCallback(() => {
    if (!customAudio) return renderPresetSound(presetSound, duration);
    const start = Math.round(
      Math.max(0, Math.min(audioStart, Math.max(0, customAudio.duration - duration))) *
        48000,
    );
    const end = start + Math.round(duration * 48000);
    return trimOrPad(customAudio.samples.subarray(start, end), duration);
  }, [audioStart, customAudio, duration, presetSound]);

  const playCurrent = useCallback(() => {
    void playSamples(currentSamples(), "studio");
  }, [currentSamples, playSamples]);

  useEffect(() => {
    if (!customAudio) return;
    const maxStart = Math.max(0, customAudio.duration - duration);
    if (audioStart > maxStart) setAudioStart(maxStart);
  }, [audioStart, customAudio, duration]);

  const resetResult = useCallback(() => {
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setResultUrl("");
    setResultBlob(null);
    setProgress(0);
    setError("");
  }, [resultUrl]);

  const selectTemplate = useCallback(
    (next: StickerTemplate, scroll = false) => {
      setTemplateId(next.id);
      setMode("template");
      setText(next[locale].title);
      setSubtitle(next[locale].subtitle);
      if (!customAudio) setPresetSound(next.sound);
      resetResult();
      if (scroll) {
        studioRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [customAudio, locale, resetResult],
  );

  const chooseTemplateMode = useCallback(() => {
    setMode("template");
    if (!text.trim()) setText(template[locale].title);
    resetResult();
  }, [locale, resetResult, template, text]);

  const tryExample = useCallback(() => {
    const example = STICKER_TEMPLATES[0];
    setCustomAudio(null);
    setAudioStart(0);
    setDuration(5);
    setPresetSound(example.sound);
    selectTemplate(example);
  }, [selectTemplate]);

  const chooseVideoMode = useCallback(() => {
    setMode("video");
    resetResult();
  }, [resetResult]);

  const chooseImageMode = useCallback(() => {
    setMode("image");
    if (text === template[locale].title) setText("");
    resetResult();
  }, [locale, resetResult, template, text]);

  const handleVideoFile = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file) return;
      if (file.size > 30 * 1024 * 1024) {
        setError(isArabic ? "حجم الفيديو كبير — الحد 30 ميجابايت." : "Video is too large — 30 MB max.");
        return;
      }
      const url = URL.createObjectURL(file);
      const element = document.createElement("video");
      element.muted = true;
      element.loop = true;
      element.playsInline = true;
      element.preload = "auto";
      element.crossOrigin = "anonymous";
      element.style.position = "fixed";
      element.style.left = "-9999px";
      element.style.top = "0";
      element.style.width = "1px";
      element.style.height = "1px";
      element.style.opacity = "0";
      element.setAttribute("aria-hidden", "true");
      document.body.appendChild(element);
      element.onloadedmetadata = () => {
        const seconds = Math.max(3, Math.min(5, Math.ceil(element.duration || 3)));
        video?.pause();
        video?.remove();
        if (videoObjectUrlRef.current) URL.revokeObjectURL(videoObjectUrlRef.current);
        videoObjectUrlRef.current = url;
        setVideo(element);
        setVideoName(file.name);
        setMode("video");
        setDuration(seconds);
        void element.play().catch(() => undefined);
        resetResult();
        setError("");
        void (async () => {
          try {
            const ctx = getAudioContext();
            const array = await file.arrayBuffer();
            const audio = await ctx.decodeAudioData(array.slice(0));
            const samples = mixToMono(audio, 48000);
            const available = Math.min(audio.duration, 30);
            setCustomAudio({
              samples: samples.slice(0, Math.round(available * 48000)),
              name: file.name,
              duration: available,
            });
            setAudioStart(0);
          } catch {
            // The video may have no audio track; the user can pick a sound below.
          }
        })();
      };
      element.onerror = () => {
        URL.revokeObjectURL(url);
        setError(isArabic ? "الملف مش فيديو مدعوم — جرّب MP4 صغير" : "Unsupported video — try a small MP4");
      };
      element.src = url;
    },
    [getAudioContext, isArabic, resetResult, video],
  );

  const handleImageFile = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file) return;
      if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
        setError(t.errorImage);
        return;
      }
      const url = URL.createObjectURL(file);
      const nextImage = new Image();
      nextImage.onload = () => {
        if (imageObjectUrlRef.current) URL.revokeObjectURL(imageObjectUrlRef.current);
        imageObjectUrlRef.current = url;
        setImage(nextImage);
        setImageName(file.name);
        setMode("image");
        setImageZoom(1);
        setImageOffsetY(0);
        resetResult();
        setError("");
      };
      nextImage.onerror = () => {
        URL.revokeObjectURL(url);
        setError(t.errorImage);
      };
      nextImage.src = url;
    },
    [resetResult, t.errorImage],
  );

  const handleAudioBuffer = useCallback(
    async (blob: Blob, name: string, sourceLabel: string) => {
      try {
        const ctx = getAudioContext();
        const array = await blob.arrayBuffer();
        const buffer = await ctx.decodeAudioData(array.slice(0));
        const samples = mixToMono(buffer, 48000);
        const availableDuration = Math.min(buffer.duration, 30);
        const availableSamples = samples.slice(
          0,
          Math.round(availableDuration * 48000),
        );
        setCustomAudio({
          samples: availableSamples,
          name,
          duration: availableDuration,
        });
        setAudioStart(0);
        setDuration(
          Math.min(5, Math.max(3, Math.ceil(Math.min(buffer.duration, 5)))),
        );
        resetResult();
        setError("");
        setToast(sourceLabel);
      } catch {
        setError(t.errorAudio);
      }
    },
    [getAudioContext, resetResult, t.errorAudio],
  );

  const handleAudioFile = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file) return;
      if (file.size > MAX_AUDIO_MB * 1024 * 1024) {
        setError(t.errorAudio);
        return;
      }
      void handleAudioBuffer(file, file.name, `${t.uploaded}: ${file.name}`);
    },
    [handleAudioBuffer, t.errorAudio, t.uploaded],
  );

  const startRecording = useCallback(async () => {
    if (recording) {
      recorderRef.current?.stop();
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError(t.errorRecord);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recorderStreamRef.current = stream;
      try {
        const RecCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (RecCtx) {
          const recCtx = new RecCtx();
          const analyser = recCtx.createAnalyser();
          analyser.fftSize = 256;
          recCtx.createMediaStreamSource(stream).connect(analyser);
          recordAudioContextRef.current = recCtx;
          recordAnalyserRef.current = analyser;
          const data = new Uint8Array(analyser.fftSize);
          recordLevelTimerRef.current = window.setInterval(() => {
            analyser.getByteTimeDomainData(data);
            let sum = 0;
            for (let i = 0; i < data.length; i++) {
              const normalized = (data[i] - 128) / 128;
              sum += normalized * normalized;
            }
            const rms = Math.sqrt(sum / data.length);
            setRecordLevel(Math.min(1, rms * 3.2));
          }, 100);
        }
      } catch {}
      const mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : MediaRecorder.isTypeSupported("audio/mp4")
          ? "audio/mp4"
          : "";
      const recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      const chunks: Blob[] = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        recorderStreamRef.current = null;
        if (recordTimerRef.current) window.clearInterval(recordTimerRef.current);
        if (recordStopRef.current) window.clearTimeout(recordStopRef.current);
        if (recordLevelTimerRef.current) window.clearInterval(recordLevelTimerRef.current);
        recordTimerRef.current = null;
        recordStopRef.current = null;
        recordLevelTimerRef.current = null;
        recordAudioContextRef.current?.close().catch(() => {});
        recordAudioContextRef.current = null;
        recordAnalyserRef.current = null;
        setRecordLevel(0);
        setRecording(false);
        setRecordSeconds(0);
        if (chunks.length) {
          void handleAudioBuffer(
            new Blob(chunks, { type: recorder.mimeType || "audio/webm" }),
            t.recorded,
            t.recorded,
          );
        }
      };
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
      setRecordSeconds(0);
      setError("");
      let elapsed = 0;
      recordTimerRef.current = window.setInterval(() => {
        elapsed += 0.1;
        setRecordSeconds(Math.min(5, elapsed));
        if (elapsed >= 5) recorder.stop();
      }, 100);
      recordStopRef.current = window.setTimeout(() => {
        if (recorder.state !== "inactive") recorder.stop();
      }, 5100);
    } catch {
      setError(t.errorRecord);
    }
  }, [handleAudioBuffer, recording, t.errorRecord, t.recorded]);

  const handleCreate = useCallback(async () => {
    if (isExporting) return;
    if (mode === "image" && !image) {
      setError(t.noImage);
      return;
    }
    if (mode === "video" && !video) {
      setError(
        isArabic
          ? "ارفع مقطع فيديو صغير الأول (لحد 5 ثواني)."
          : "Upload a short video first (up to 5 seconds).",
      );
      return;
    }
    if (mode === "template" && !text.trim()) {
      setError(t.noText);
      return;
    }
    setIsExporting(true);
    setProgress(0);
    setError("");
    resetResult();
    try {
      const options = {
        template,
        locale,
        text,
        subtitle: mode === "template" ? subtitle : "",
        image: mode === "image" ? image : null,
        video: mode === "video" ? video : null,
        imageZoom,
        imageOffsetY,
        imageShape,
        whiteBorder,
        time: 0,
        duration,
      };
      const samples = currentSamples();
      const blob = await exportStickerMp4(options, samples, setProgress);
      const url = URL.createObjectURL(blob);
      setResultBlob(blob);
      setResultUrl(url);
      setProgress(1);
    } catch {
      setError(t.errorExport);
    } finally {
      setIsExporting(false);
    }
  }, [
    currentSamples,
    duration,
    image,
    imageOffsetY,
    imageShape,
    imageZoom,
    isExporting,
    whiteBorder,
    locale,
    mode,
    video,
    resetResult,
    subtitle,
    t.errorExport,
    t.noImage,
    t.noText,
    template,
    text,
  ]);

  const handleDownloadResult = useCallback(() => {
    if (!resultBlob) return;
    downloadBlob(resultBlob, `adwatak-whatsapp-sticker-${Date.now()}.mp4`);
  }, [resultBlob]);

  const handleShareResult = useCallback(async () => {
    if (!resultBlob) return;
    const file = new File([resultBlob], "adwatak-whatsapp-sticker.mp4", {
      type: "video/mp4",
    });
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: isArabic ? "ملصق واتساب صوتي" : "WhatsApp audio sticker",
          text: isArabic
            ? "ستيكر صوتي معمول في أدواتك"
            : "An audio sticker made with Adwatak",
        });
        return;
      }
    } catch {}
    handleDownloadResult();
  }, [handleDownloadResult, isArabic, resultBlob]);

  const handleDownloadPng = useCallback(async () => {
    try {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const png = await canvasToPng(canvas);
      downloadBlob(png, `adwatak-sticker-${Date.now()}.png`);
    } catch {
      setError(t.errorExport);
    }
  }, [t.errorExport]);

  const handleExportWebp = useCallback(async () => {
    if (isExporting) return;
    setIsExporting(true);
    setProgress(0);
    setError("");
    try {
      // The real WhatsApp sticker: animated WebP (512px, ≤500 KB) + its WAV.
      const options = {
        template,
        locale,
        text,
        subtitle: mode === "template" ? subtitle : "",
        image: mode === "image" ? image : null,
        video: mode === "video" ? video : null,
        imageZoom,
        imageOffsetY,
        imageShape,
        whiteBorder,
        time: 0,
        duration,
      };
      const webp = await exportStickerWebp(options, setProgress);
      const stamp = Date.now();
      downloadBlob(webp, `adwatak-sticker-${stamp}.webp`);
      const wav = samplesToWav(
        trimOrPad(currentSamples(), Math.min(10, duration), 48000),
        48000,
      );
      window.setTimeout(() => downloadBlob(wav, `adwatak-sticker-audio-${stamp}.wav`), 700);
      setProgress(1);
    } catch {
      setError(t.errorExport);
    } finally {
      setIsExporting(false);
    }
  }, [
    currentSamples,
    duration,
    image,
    imageOffsetY,
    imageShape,
    imageZoom,
    isExporting,
    locale,
    mode,
    subtitle,
    t.errorExport,
    template,
    text,
    video,
    whiteBorder,
  ]);

  const handleDownloadWav = useCallback(() => {
    try {
      const wav = samplesToWav(
        trimOrPad(currentSamples(), Math.min(10, duration), 48000),
        48000,
      );
      downloadBlob(wav, `adwatak-sticker-audio-${Date.now()}.wav`);
    } catch {
      setError(t.errorExport);
    }
  }, [currentSamples, duration, t.errorExport]);

  const handleDownloadFallback = useCallback(async () => {
    await handleDownloadPng();
    window.setTimeout(handleDownloadWav, 400);
  }, [handleDownloadPng, handleDownloadWav]);

  const downloadTemplate = useCallback(
    async (next: StickerTemplate) => {
      if (exportingTemplateId) return;
      setExportingTemplateId(next.id);
      setError("");
      try {
        const samples = renderPresetSound(next.sound, 5);
        const blob = await exportStickerMp4(
          {
            template: next,
            locale,
            text: next[locale].title,
            subtitle: next[locale].subtitle,
            image: null,
            time: 0,
            duration: 5,
          },
          samples,
        );
        downloadBlob(blob, `adwatak-${next.id}-${Date.now()}.mp4`);
        setToast(t.toastDownload);
      } catch {
        setError(t.errorExport);
      } finally {
        setExportingTemplateId(null);
      }
    },
    [exportingTemplateId, locale, t.errorExport, t.toastDownload],
  );

  const playTemplate = useCallback(
    (next: StickerTemplate) => {
      if (playingSoundId === next.id) {
        stopAudio();
        return;
      }
      void playSamples(renderPresetSound(next.sound, 5), next.id);
    },
    [playSamples, playingSoundId, stopAudio],
  );

  const filteredTemplates = useMemo(() => {
    const query = galleryQuery.trim().toLowerCase();
    return STICKER_TEMPLATES.filter((item) => {
      const inCategory =
        galleryCategory === "all" || item.category === galleryCategory;
      if (!inCategory) return false;
      if (!query) return true;
      const haystack = [
        item.ar.title,
        item.ar.subtitle,
        item.en.title,
        item.en.subtitle,
        labelForSound(item.sound, "ar"),
        labelForSound(item.sound, "en"),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [galleryCategory, galleryQuery]);

  const waveform = useMemo(() => {
    if (!customAudio) return [] as number[];
    const bars = 72;
    const blockSize = Math.max(
      1,
      Math.floor(customAudio.samples.length / bars),
    );
    return Array.from({ length: bars }, (_, bar) => {
      const start = bar * blockSize;
      const end = Math.min(customAudio.samples.length, start + blockSize);
      let peak = 0;
      for (let i = start; i < end; i++) {
        const value = Math.abs(customAudio.samples[i]);
        if (value > peak) peak = value;
      }
      return Math.max(0.06, Math.min(1, peak));
    });
  }, [customAudio]);
  const maxAudioStart = customAudio
    ? Math.max(0, customAudio.duration - duration)
    : 0;
  const showTrimmer = Boolean(customAudio && customAudio.duration > duration + 0.1);

  const shareToolHref = `https://wa.me/?text=${encodeURIComponent(
    isArabic
      ? "جرّب صانع ملصقات واتساب بالصوت من أدواتك — معرض ستيكرات صوتية جاهزة واستوديو مجاني: https://adwatak.cloud/tools/whatsapp-audio-stickers"
      : "Try the WhatsApp audio sticker maker from Adwatak — ready sound stickers and a free studio: https://adwatak.cloud/en/tools/whatsapp-audio-stickers",
  )}`;

  const webApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: isArabic ? "ملصقات واتساب بالصوت — أدواتك" : "WhatsApp Audio Stickers — Adwatak",
    url: isArabic
      ? "https://adwatak.cloud/tools/whatsapp-audio-stickers"
      : "https://adwatak.cloud/en/tools/whatsapp-audio-stickers",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "All",
    inLanguage: locale,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: isArabic
      ? "صانع ومعرض ملصقات واتساب بالصوت: ارفع صورة أو اختار قالباً، سجّل صوتك، ونزّل MP4 512×512 جاهزاً لميزة الملصقات الصوتية."
      : "Create and browse WhatsApp audio stickers: upload a photo or pick a template, record your voice, and download a 512×512 MP4 ready for sound stickers.",
  };
  const howTo = howToSchema(
    isArabic
      ? "طريقة عمل ملصق صوتي في واتساب أونلاين"
      : "How to make a WhatsApp audio sticker online",
    isArabic
      ? "ارفع صورة أو اختر قالباً، أضف صوتك أو مؤثراً، ثم نزّل MP4 512×512 واستورده في محرر ملصقات واتساب."
      : "Upload a photo or pick a template, add your voice or a sound effect, then download a 512×512 MP4 and import it in WhatsApp's sticker editor.",
    steps.map((step) => ({ name: step.title, text: step.text })),
    "PT3M",
    locale,
  );
  const breadcrumbItems = isArabic
    ? [
        { name: "الرئيسية", url: "https://adwatak.cloud" },
        { name: "المولدات", url: "https://adwatak.cloud/category/generators" },
        {
          name: "ملصقات واتساب بالصوت",
          url: "https://adwatak.cloud/tools/whatsapp-audio-stickers",
        },
      ]
    : [
        { name: "Home", url: "https://adwatak.cloud/en" },
        { name: "Generators", url: "https://adwatak.cloud/en/category/generators" },
        {
          name: "WhatsApp Audio Stickers",
          url: "https://adwatak.cloud/en/tools/whatsapp-audio-stickers",
        },
      ];

  return (
    <div className="mx-auto max-w-[1040px]" dir={isArabic ? "rtl" : "ltr"}>
      <StructuredData data={webApplicationSchema} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={howTo} />
      <StructuredData data={breadcrumbSchema(breadcrumbItems)} />

      <Breadcrumb
        lang={locale}
        category={isArabic ? "المولدات" : "Generators"}
        categorySlug="generators"
        toolName={isArabic ? "ملصقات واتساب بالصوت" : "WhatsApp Audio Stickers"}
      />

      <header className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E6BE63]/45 bg-[#FBF7EE] px-3 py-1 text-[10px] font-black tracking-[0.08em] text-[#8A5A12]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C89B3C]" aria-hidden="true" />
          {t.badge}
        </span>
        <h1 className="mx-auto mt-3 max-w-3xl text-2xl font-black leading-[1.55] text-[#083B2E] sm:text-4xl">
          {t.title}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-[#5E6B66] sm:text-base">
          {t.subtitle}
        </p>
      </header>

      <div className="mt-5 rounded-2xl border border-[#C89B3C]/25 bg-[#FBF7EE] px-4 py-3 text-start text-xs leading-6 text-[#5E4A2A]">
        <span className="font-black text-[#8A5A12]">
          {isArabic ? "تنبيه مهم: " : "Good to know: "}
        </span>
        {t.compatibility}
      </div>

      <div ref={studioRef} className="mt-6 scroll-mt-24">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[10px] font-black tracking-[0.12em] text-[#C89B3C]">
              {t.studioBadge}
            </p>
            <h2 className="mt-1 text-xl font-black text-[#083B2E] sm:text-2xl">
              {t.studioTitle}
            </h2>
            <p className="mt-1 text-sm text-[#5E6B66]">{t.studioSubtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {!isArabic && (
              <button
                type="button"
                onClick={tryExample}
                className="min-h-[38px] rounded-full border border-[#C89B3C]/45 bg-[#FBF7EE] px-3 text-[10px] font-black text-[#8A5A12] transition-colors hover:border-[#C89B3C]"
              >
                ✨ {isArabic ? "جرّب مثالاً جاهزاً" : "Try a ready example"}
              </button>
            )}
            <span className="rounded-full bg-[#0C5A46]/[0.06] px-3 py-1 text-[10px] font-bold text-[#0C5A46]">
              🔒 {isArabic ? "معالجة محلية بالكامل" : "100% local processing"}
            </span>
          </div>
        </div>

        {isArabic ? (
          <WhatsAppStickerStudioV2 />
        ) : (
          <div className="rounded-[30px] border border-[#0C5A46]/12 bg-white p-4 shadow-[0_18px_50px_rgba(8,59,46,0.08)] sm:p-6">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
            <div
              id="studio-preview"
              className="order-2 scroll-mt-24 lg:order-1 lg:sticky lg:top-4 lg:self-start"
            >
              <div
                className={`relative overflow-hidden rounded-[26px] p-4 ${
                  previewTheme === "light" ? "bg-[#E7DFD3]" : "bg-[#0B141A]"
                }`}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.18]"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cg fill='none' stroke='${
                      previewTheme === "light" ? "%230C5A46" : "%23E6BE63"
                    }' stroke-opacity='.55' stroke-width='1'%3E%3Cpath d='M20 60c10-18 30-18 40 0s30 18 40 0M20 36c10-18 30-18 40 0s30 18 40 0M20 84c10-18 30-18 40 0s30 18 40 0'/%3E%3C/g%3E%3C/svg%3E")`,
                    backgroundSize: "120px 120px",
                  }}
                  aria-hidden="true"
                />
                <div className="relative mx-auto max-w-[240px] sm:max-w-[310px]">
                  <div className="mb-2 flex items-center justify-end gap-1">
                    <span
                      className={`me-1 text-[9px] font-bold ${
                        previewTheme === "light" ? "text-[#5E6B66]" : "text-[#A7C7B8]"
                      }`}
                    >
                      {isArabic ? "معاينة المحادثة" : "Chat preview"}
                    </span>
                    {(["light", "dark"] as const).map((theme) => (
                      <button
                        key={theme}
                        type="button"
                        onClick={() => setPreviewTheme(theme)}
                        aria-pressed={previewTheme === theme}
                        aria-label={
                          theme === "light"
                            ? isArabic
                              ? "معاينة فاتحة"
                              : "Light preview"
                            : isArabic
                              ? "معاينة داكنة"
                              : "Dark preview"
                        }
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs transition-colors ${
                          previewTheme === theme
                            ? "border-[#0C5A46] bg-[#0C5A46] text-white"
                            : "border-[#C9BFAE] bg-white/60 text-[#5E6B66] hover:border-[#C89B3C]"
                        }`}
                      >
                        {theme === "light" ? "☀️" : "🌙"}
                      </button>
                    ))}
                  </div>
                  <div
                    className={`relative rounded-[22px] p-2 shadow-[0_14px_34px_rgba(8,59,46,0.2)] ${
                      previewTheme === "light" ? "bg-[#DCF8C6]" : "bg-[#005C4B]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={playing ? stopAudio : playCurrent}
                      aria-label={
                        playing
                          ? isArabic
                            ? "إيقاف صوت الملصق"
                            : "Stop sticker sound"
                          : isArabic
                            ? "تشغيل صوت الملصق"
                            : "Play sticker sound"
                      }
                      className="block w-full rounded-[16px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                      title={
                        isArabic
                          ? "اضغط على الملصق لتشغيل الصوت"
                          : "Tap the sticker to play the sound"
                      }
                    >
                      <StickerCanvas
                        template={template}
                        locale={locale}
                        video={mode === "video" ? video : null}
                        text={text}
                        subtitle={mode === "template" ? subtitle : ""}
                        image={mode === "image" ? image : null}
                        imageZoom={imageZoom}
                        imageOffsetY={imageOffsetY}
                        imageShape={imageShape}
                        whiteBorder={whiteBorder}
                        duration={duration}
                        canvasRef={canvasRef}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={playing ? stopAudio : playCurrent}
                      aria-label={
                        playing
                          ? isArabic
                            ? "إيقاف صوت الملصق"
                            : "Stop sticker sound"
                          : isArabic
                            ? "تشغيل صوت الملصق"
                            : "Play sticker sound"
                      }
                      className={`absolute left-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#0C5A46] text-sm text-white shadow-lg transition-transform active:scale-95 ${
                        playing ? "ring-4 ring-emerald-300/60" : ""
                      }`}
                    >
                      {playing ? "■" : "🔊"}
                      {playing && (
                        <span
                          className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-emerald-300/40"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                    <div
                      className={`mt-1 flex items-center justify-end gap-1 px-1 text-[10px] font-semibold ${
                        previewTheme === "light" ? "text-[#4B6B5D]" : "text-[#A0B3B8]"
                      }`}
                    >
                      <span>{isArabic ? "الآن" : "now"}</span>
                      <span
                        aria-hidden="true"
                        style={{
                          color: previewTheme === "dark" ? "#53BDEB" : "#34B7F1",
                        }}
                      >
                        ✓✓
                      </span>
                      <span aria-hidden="true">🔊</span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={playing ? stopAudio : playCurrent}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0C5A46] px-4 py-2 text-xs font-black text-white shadow-sm transition-colors hover:bg-[#083B2E]"
                    >
                      <span aria-hidden="true">{playing ? "■" : "▶"}</span>
                      {playing ? t.stop : t.listen}
                    </button>
                    <span
                      className={`text-[10px] font-bold ${
                        previewTheme === "light" ? "text-[#5E6B66]" : "text-[#A7C7B8]"
                      }`}
                    >
                      {t.previewHint}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 space-y-5 lg:order-2">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="text-xs font-black text-[#083B2E]">{t.stepOne}</p>
                  <a
                    href="#studio-preview"
                    className="text-[10px] font-bold text-[#0C5A46] underline decoration-[#0C5A46]/30 underline-offset-4 lg:hidden"
                  >
                    👁️ {isArabic ? "معاينة الستيكر" : "Preview sticker"}
                  </a>
                </div>
                <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#F3EEE4] p-1">
                  <button
                    type="button"
                    onClick={chooseVideoMode}
                    className={`min-h-[42px] rounded-lg px-2 text-xs font-black transition-colors ${
                      mode === "video"
                        ? "bg-white text-[#083B2E] shadow-sm"
                        : "text-[#5E6B66] hover:text-[#083B2E]"
                    }`}
                  >
                    {isArabic ? "فيديو" : "Video"}
                  </button>
                  <button
                    type="button"
                    onClick={chooseTemplateMode}
                    className={`min-h-[42px] rounded-lg px-3 text-xs font-black transition-colors ${
                      mode === "template"
                        ? "bg-white text-[#083B2E] shadow-sm"
                        : "text-[#5E6B66] hover:text-[#083B2E]"
                    }`}
                  >
                    {t.templateTab}
                  </button>
                  <button
                    type="button"
                    onClick={chooseImageMode}
                    className={`min-h-[42px] rounded-lg px-3 text-xs font-black transition-colors ${
                      mode === "image"
                        ? "bg-white text-[#083B2E] shadow-sm"
                        : "text-[#5E6B66] hover:text-[#083B2E]"
                    }`}
                  >
                    {t.imageTab}
                  </button>
                </div>

                {mode === "video" ? (
                  <div className="mt-3 space-y-2">
                    <label className="flex min-h-[104px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#C9BFAE] bg-[#FBF7EE] px-3 py-4 text-center transition-colors hover:border-[#C89B3C]">
                      <input
                        type="file"
                        accept="video/*"
                        onChange={handleVideoFile}
                        className="sr-only"
                      />
                      <span className="text-2xl" aria-hidden="true">🎬</span>
                      <span className="mt-1 text-xs font-black text-[#083B2E]">
                        {isArabic ? "ارفع مقطع فيديو صغير" : "Upload a short video"}
                      </span>
                      <span className="mt-0.5 text-[10px] font-bold text-[#6F6049]">
                        {videoName || (isArabic ? "MP4 أو WebM — لحد 5 ثواني" : "MP4 or WebM — up to 5 seconds")}
                      </span>
                    </label>
                    <p className="text-[10px] leading-5 text-[#6F6049]">
                      {isArabic
                        ? "هنحوّل المقطع لستيكر مربّع 512×512، ونستخدم الصوت الأصلي إن وجد — وتقدر تغيّره من قسم الصوت تحت."
                        : "The clip becomes a 512×512 square sticker and uses its original audio when available — you can change it below."}
                    </p>
                  </div>
                ) : mode === "template" ? (
                  <div className="mt-3 space-y-3">
                    <label className="block text-[11px] font-bold text-[#5E6B66]">
                      {t.templateLabel}
                      <select
                        value={templateId}
                        onChange={(event) => selectTemplate(templateById(event.target.value))}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D9D0BE] bg-[#FBF7EE] px-3 text-sm font-bold text-[#083B2E] outline-none focus:border-[#C89B3C]"
                      >
                        {STICKER_TEMPLATES.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.emoji} {item[locale].title}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block text-[11px] font-bold text-[#5E6B66]">
                      {t.mainText}
                      <input
                        value={text}
                        onChange={(event) => {
                          setText(event.target.value.slice(0, MAX_TEXT));
                          resetResult();
                        }}
                        maxLength={MAX_TEXT}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D9D0BE] bg-white px-3 text-sm font-bold text-[#083B2E] outline-none focus:border-[#C89B3C]"
                      />
                    </label>
                    <label className="block text-[11px] font-bold text-[#5E6B66]">
                      {t.subText}
                      <input
                        value={subtitle}
                        onChange={(event) => {
                          setSubtitle(event.target.value.slice(0, MAX_TEXT));
                          resetResult();
                        }}
                        maxLength={MAX_TEXT}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D9D0BE] bg-white px-3 text-sm text-[#083B2E] outline-none focus:border-[#C89B3C]"
                      />
                    </label>
                  </div>
                ) : (
                  <div className="mt-3 space-y-3">
                    <input
                      ref={imageInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageFile}
                      className="hidden"
                    />
                    {image ? (
                      <div className="rounded-2xl border border-[#D9D0BE] bg-[#FBF7EE] p-3">
                        <div className="flex items-center justify-between gap-2">
                          <p className="min-w-0 truncate text-xs font-bold text-[#083B2E]">
                            🖼️ {imageName}
                          </p>
                          <div className="flex shrink-0 gap-2">
                            <button
                              type="button"
                              onClick={() => imageInputRef.current?.click()}
                              className="text-[11px] font-bold text-[#0C5A46] underline underline-offset-4"
                            >
                              {t.imageChange}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setImage(null);
                                setImageName("");
                                if (imageObjectUrlRef.current) {
                                  URL.revokeObjectURL(imageObjectUrlRef.current);
                                  imageObjectUrlRef.current = "";
                                }
                                resetResult();
                              }}
                              className="text-[11px] font-bold text-red-600 underline underline-offset-4"
                            >
                              {t.imageRemove}
                            </button>
                          </div>
                        </div>
                        <label className="mt-3 block text-[10px] font-bold text-[#5E6B66]">
                          {t.zoom}
                          <input
                            type="range"
                            min={1}
                            max={1.8}
                            step={0.02}
                            value={imageZoom}
                            onChange={(event) => {
                              setImageZoom(Number(event.target.value));
                              resetResult();
                            }}
                            className="mt-1 w-full accent-[#0C5A46]"
                          />
                        </label>
                        <label className="mt-2 block text-[10px] font-bold text-[#5E6B66]">
                          {t.position}
                          <input
                            type="range"
                            min={-0.6}
                            max={0.6}
                            step={0.02}
                            value={imageOffsetY}
                            onChange={(event) => {
                              setImageOffsetY(Number(event.target.value));
                              resetResult();
                            }}
                            className="mt-1 w-full accent-[#0C5A46]"
                          />
                        </label>
                        <div className="mt-3">
                          <p className="text-[10px] font-bold text-[#5E6B66]">
                            {isArabic ? "شكل الملصق" : "Sticker shape"}
                          </p>
                          <div className="mt-1 grid grid-cols-3 gap-1">
                            {(
                              [
                                ["square", isArabic ? "مربع" : "Square"],
                                ["rounded", isArabic ? "حواف ناعمة" : "Rounded"],
                                ["circle", isArabic ? "دائري" : "Circle"],
                              ] as const
                            ).map(([value, label]) => (
                              <button
                                key={value}
                                type="button"
                                onClick={() => {
                                  setImageShape(value);
                                  resetResult();
                                }}
                                aria-pressed={imageShape === value}
                                className={`min-h-[34px] rounded-lg border px-1 text-[9px] font-black ${
                                  imageShape === value
                                    ? "border-[#0C5A46] bg-[#0C5A46] text-white"
                                    : "border-[#D9D0BE] bg-white text-[#5E6B66]"
                                }`}
                              >
                                {label}
                              </button>
                            ))}
                          </div>
                          <label className="mt-2 flex min-h-[34px] cursor-pointer items-center gap-2 rounded-lg bg-white px-2 text-[10px] font-bold text-[#5E6B66]">
                            <input
                              type="checkbox"
                              checked={whiteBorder}
                              onChange={(event) => {
                                setWhiteBorder(event.target.checked);
                                resetResult();
                              }}
                              className="h-4 w-4 accent-[#0C5A46]"
                            />
                            {isArabic ? "إضافة حدود بيضاء للستيكر" : "Add a white sticker border"}
                          </label>
                        </div>
                        <label className="mt-2 block text-[10px] font-bold text-[#5E6B66]">
                          {t.mainText}
                          <input
                            value={text}
                            onChange={(event) => {
                              setText(event.target.value.slice(0, MAX_TEXT));
                              resetResult();
                            }}
                            maxLength={MAX_TEXT}
                            className="mt-1 min-h-[40px] w-full rounded-lg border border-[#D9D0BE] bg-white px-3 text-sm font-bold text-[#083B2E] outline-none focus:border-[#C89B3C]"
                          />
                        </label>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => imageInputRef.current?.click()}
                        className="flex min-h-[150px] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#C89B3C]/45 bg-[#FBF7EE] px-4 py-6 text-center transition-colors hover:border-[#C89B3C]"
                      >
                        <span className="text-3xl" aria-hidden="true">
                          🖼️
                        </span>
                        <span className="text-sm font-black text-[#083B2E]">
                          {t.imageUpload}
                        </span>
                        <span className="text-[10px] text-[#5E6B66]">{t.imageHint}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div>
                <p className="mb-2 text-xs font-black text-[#083B2E]">{t.stepTwo}</p>
                <div className="rounded-2xl border border-[#E3DAC8] bg-[#FBF7EE] p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold text-[#7A6850]">{t.soundLabel}</p>
                      <p className="truncate text-sm font-black text-[#083B2E]">
                        {customAudio
                          ? `🎙️ ${customAudio.name}`
                          : `🔊 ${labelForSound(presetSound, locale)}`}
                      </p>
                      {customAudio && (
                        <p className="text-[10px] text-[#5E6B66]">
                          {formatSeconds(customAudio.duration)} {t.seconds}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={playing ? stopAudio : playCurrent}
                        className="min-h-[36px] rounded-lg border border-[#0C5A46]/20 bg-white px-2.5 text-[11px] font-black text-[#0C5A46]"
                      >
                        {playing ? t.stop : t.listen}
                      </button>
                      {customAudio && (
                        <button
                          type="button"
                          onClick={() => {
                            setCustomAudio(null);
                            setAudioStart(0);
                            setPresetSound(template.sound);
                            resetResult();
                          }}
                          className="min-h-[36px] rounded-lg border border-[#D9D0BE] bg-white px-2.5 text-[10px] font-bold text-[#5E6B66]"
                        >
                          {t.useTemplateSound}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <label className="block text-[10px] font-bold text-[#5E6B66]">
                      {t.presetSound}
                      <select
                        value={customAudio ? "" : presetSound}
                        onChange={(event) => {
                          setCustomAudio(null);
                          setAudioStart(0);
                          setPresetSound(event.target.value as SoundKind);
                          resetResult();
                        }}
                        className="mt-1 min-h-[40px] w-full rounded-lg border border-[#D9D0BE] bg-white px-2 text-xs font-bold text-[#083B2E] outline-none focus:border-[#C89B3C]"
                      >
                        {customAudio && <option value="">{t.customAudio}</option>}
                        {(Object.keys(SOUND_LABELS) as SoundKind[]).map((kind) => (
                          <option key={kind} value={kind}>
                            {labelForSound(kind, locale)}
                          </option>
                        ))}
                      </select>
                    </label>
                    <div className="flex items-end gap-2">
                      <button
                        type="button"
                        onClick={startRecording}
                        className={`min-h-[40px] flex-1 rounded-lg border px-2 text-[11px] font-black transition-colors ${
                          recording
                            ? "border-red-300 bg-red-50 text-red-700"
                            : "border-[#0C5A46]/20 bg-white text-[#0C5A46]"
                        }`}
                      >
                        {recording
                          ? `● ${t.stopRecord} ${formatSeconds(recordSeconds)}s`
                          : `🎙️ ${t.record}`}
                      </button>
                      <button
                        type="button"
                        onClick={() => audioInputRef.current?.click()}
                        className="min-h-[40px] flex-1 rounded-lg border border-[#0C5A46]/20 bg-white px-2 text-[11px] font-black text-[#0C5A46]"
                      >
                        🎵 {t.uploadAudio}
                      </button>
                    </div>
                  </div>

                  {recording && (
                    <div className="mt-3 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-3">
                      <div
                        className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full"
                        style={{
                          background: `conic-gradient(#DC2626 ${
                            (Math.min(recordSeconds, 5) / 5) * 360
                          }deg, #FECACA 0)`,
                        }}
                      >
                        <div className="absolute inset-1 flex items-center justify-center rounded-full bg-white text-sm font-black text-red-700">
                          {Math.max(0, Math.ceil(5 - recordSeconds))}
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-black text-red-700">
                          {isArabic ? "جارٍ التسجيل…" : "Recording…"}
                        </p>
                        <div className="mt-1 flex h-5 items-end gap-0.5" aria-hidden="true">
                          {Array.from({ length: 14 }).map((_, index) => (
                            <span
                              key={index}
                              className="w-1 rounded-full bg-red-400 transition-[height] duration-100"
                              style={{
                                height: `${5 + recordLevel * (8 + (index % 5) * 2)}px`,
                              }}
                            />
                          ))}
                        </div>
                        <p className="mt-1 text-[9px] text-red-700/80">
                          {t.recordingHint}
                        </p>
                      </div>
                    </div>
                  )}

                  {showTrimmer && (
                    <div className="mt-3 rounded-xl border border-[#D9D0BE] bg-white p-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[10px] font-black text-[#083B2E]">
                          {isArabic ? "قص الصوت" : "Trim audio"}
                        </p>
                        <p className="text-[9px] font-bold text-[#6F6049]" dir="ltr">
                          {formatTime(audioStart)} — {formatTime(audioStart + duration)}
                        </p>
                      </div>
                      <div className="relative mt-2 flex h-12 items-end gap-[1px] overflow-hidden rounded-lg bg-[#F3EEE4] px-1">
                        {waveform.map((peak, index) => (
                          <span
                            key={index}
                            className="min-w-0 flex-1 rounded-t-sm bg-[#0C5A46]/35"
                            style={{ height: `${Math.max(8, peak * 100)}%` }}
                            aria-hidden="true"
                          />
                        ))}
                        <span
                          className="pointer-events-none absolute inset-y-0 border-x-2 border-[#0C5A46] bg-[#0C5A46]/10"
                          style={{
                            left: `${
                              customAudio && customAudio.duration > 0
                                ? (audioStart / customAudio.duration) * 100
                                : 0
                            }%`,
                            width: `${
                              customAudio && customAudio.duration > 0
                                ? (duration / customAudio.duration) * 100
                                : 100
                            }%`,
                          }}
                          aria-hidden="true"
                        />
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={maxAudioStart}
                        step={0.05}
                        value={Math.min(audioStart, maxAudioStart)}
                        onChange={(event) => {
                          setAudioStart(Number(event.target.value));
                          resetResult();
                        }}
                        aria-label={
                          isArabic
                            ? "اختيار بداية المقطع الصوتي"
                            : "Choose the audio start point"
                        }
                        className="mt-2 w-full accent-[#0C5A46]"
                      />
                      <p className="text-[9px] leading-4 text-[#6F6049]">
                        {isArabic
                          ? `اسحب لاختيار أفضل ${duration} ثوانٍ من المقطع.`
                          : `Drag to choose the best ${duration} seconds of the clip.`}
                      </p>
                    </div>
                  )}

                  <input
                    ref={audioInputRef}
                    type="file"
                    accept="audio/*"
                    onChange={handleAudioFile}
                    className="hidden"
                  />
                  <p className="mt-2 text-[10px] leading-5 text-[#7A6850]">
                    {recording ? t.recordingHint : t.privacy}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-black text-[#083B2E]">{t.stepThree}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold text-[#5E6B66]">{t.duration}</span>
                  {[3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => {
                        setDuration(value);
                        resetResult();
                      }}
                      className={`min-h-[38px] rounded-full border px-3 text-xs font-black ${
                        duration === value
                          ? "border-[#0C5A46] bg-[#0C5A46] text-white"
                          : "border-[#D9D0BE] bg-white text-[#5E6B66]"
                      }`}
                    >
                      {value} {t.seconds}
                    </button>
                  ))}
                  <span className="text-[10px] text-[#6F6049]">≤ {MAX_MP4_SECONDS}s</span>
                </div>

                {mp4Supported === false ? (
                  <button
                    type="button"
                    onClick={handleDownloadFallback}
                    className="mt-4 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-500 px-4 py-3 text-sm font-black text-white shadow-lg shadow-emerald-600/20 transition-all hover:from-emerald-500 hover:to-green-400 active:scale-[0.99]"
                  >
                    ⬇️ {isArabic ? "تنزيل الصورة + الصوت للآيفون" : "Download image + audio for iPhone"}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleCreate}
                    disabled={isExporting}
                    className="mt-4 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0C5A46] to-[#12745B] px-4 py-3 text-sm font-black text-white shadow-lg shadow-[#0C5A46]/20 transition-all hover:from-[#083B2E] hover:to-[#0C5A46] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-55"
                  >
                    {isExporting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                        {t.creating}
                      </>
                    ) : (
                      <>🎬 {t.create}</>
                    )}
                  </button>
                )}
                {isExporting && (
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E7DFD3]">
                    <div
                      className="h-full rounded-full bg-[#C89B3C] transition-[width] duration-200"
                      style={{ width: `${Math.round(progress * 100)}%` }}
                    />
                  </div>
                )}
                {mp4Supported === false && (
                  <p className="mt-2 rounded-xl bg-emerald-50 px-3 py-2 text-[11px] leading-5 text-emerald-900">
                    {isArabic
                      ? "متصفحك لا يدعم تصدير MP4 مباشرة. استخدم الزر الأخضر لتنزيل صورة PNG وصوت WAV، ثم أضفهما من محرر واتساب."
                      : "Your browser cannot export MP4 directly. Use the green button to download a PNG image and WAV audio, then add both in WhatsApp's sticker editor."}
                  </p>
                )}
                {error && (
                  <p className="mt-2 rounded-xl bg-red-50 px-3 py-2 text-[11px] font-bold leading-5 text-red-700" role="alert">
                    {error}
                  </p>
                )}
              </div>

              {resultUrl && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-black text-[#083B2E]">✅ {t.resultTitle}</p>
                      <p className="mt-0.5 text-[10px] leading-5 text-[#5E6B66]">
                        {t.resultHint}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={resetResult}
                      className="text-[10px] font-bold text-[#5E6B66] underline underline-offset-4"
                    >
                      {t.again}
                    </button>
                  </div>
                  <video
                    src={resultUrl}
                    controls
                    playsInline
                    className="mt-3 aspect-square w-full rounded-xl bg-black"
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadResult}
                      className="min-h-[42px] flex-1 rounded-xl bg-[#0C5A46] px-3 text-xs font-black text-white"
                    >
                      ⬇️ {t.download}
                    </button>
                    <button
                      type="button"
                      onClick={handleShareResult}
                      className="min-h-[42px] rounded-xl border border-[#0C5A46]/25 bg-white px-3 text-xs font-black text-[#0C5A46]"
                    >
                      ↗ {t.share}
                    </button>
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-1 text-center text-[9px] font-bold text-[#5E6B66]">
                    <div className="rounded-lg bg-white/70 px-1 py-2">
                      <span className="block text-base" aria-hidden="true">🗂️</span>
                      {isArabic ? "الملصقات" : "Stickers"}
                    </div>
                    <div className="rounded-lg bg-white/70 px-1 py-2">
                      <span className="block text-base" aria-hidden="true">➕</span>
                      {isArabic ? "إنشاء" : "Create"}
                    </div>
                    <div className="rounded-lg bg-white/70 px-1 py-2">
                      <span className="block text-base" aria-hidden="true">🔊</span>
                      {isArabic ? "الصوت الأصلي" : "Original sound"}
                    </div>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        resetResult();
                        setMode("template");
                      }}
                      className="min-h-[38px] rounded-xl border border-[#0C5A46]/25 bg-white px-2 text-[10px] font-black text-[#0C5A46]"
                    >
                      ✨ {isArabic ? "جرّب ملصقاً آخر" : "Make another sticker"}
                    </button>
                    <a
                      href={shareToolHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[38px] items-center justify-center rounded-xl border border-[#0C5A46]/25 bg-[#0C5A46]/[0.05] px-2 text-[10px] font-black text-[#0C5A46]"
                    >
                      💬 {isArabic ? "شارك الأداة على واتساب" : "Share the tool on WhatsApp"}
                    </a>
                  </div>
                </div>
              )}

              <details className="rounded-2xl border border-[#E3DAC8] bg-white px-3 py-2">
                <summary className="cursor-pointer text-[11px] font-black text-[#5E6B66]">
                  {t.fallback}
                </summary>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadPng}
                    className="min-h-[38px] rounded-lg border border-[#D9D0BE] bg-[#FBF7EE] px-3 text-[10px] font-bold text-[#083B2E]"
                  >
                    🖼️ {t.downloadPng}
                  </button>
                  <button
                    type="button"
                    onClick={handleExportWebp}
                    className="min-h-[38px] rounded-lg border border-[#0C5A46] bg-[#0C5A46] px-3 text-[10px] font-bold text-white"
                  >
                    🌐 {isArabic ? "ستيكر WebP لواتساب" : "WhatsApp WebP sticker"}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadWav}
                    className="min-h-[38px] rounded-lg border border-[#D9D0BE] bg-[#FBF7EE] px-3 text-[10px] font-bold text-[#083B2E]"
                  >
                    🎵 {t.downloadWav}
                  </button>
                </div>
              </details>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-[#FBF7EE] px-4 py-3 text-xs leading-6 text-[#5E4A2A]">
            <p className="font-black text-[#8A5A12]">{t.stepsTitle}</p>
            <ol className="mt-1 list-decimal space-y-1 ps-4">
              {t.stepList.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-2 text-[10px] text-[#7A6850]">{t.qrNote}</p>
          </div>
        </div>
        )}

      </div>

      <ReadyVoiceStickers locale={locale} />

      <section className="mt-10 space-y-4">
        <div className="rounded-3xl border border-[#E3DAC8] bg-white p-5 sm:p-7">
          <h2 className="text-xl font-black text-[#083B2E] sm:text-2xl">
            {isArabic
              ? "ما هي ميزة ملصقات واتساب بالصوت (Sound Stickers) وكيف تعمل؟"
              : "What are WhatsApp Sound Stickers and how do they work?"}
          </h2>
          <p className="mt-3 text-sm leading-8 text-[#5E6B66]">
            {isArabic ? (
              <>
                أطلق تطبيق واتساب ميزة الملصقات الصوتية (Sound Stickers) لإضافة بُعد تفاعلي جديد للمحادثات الفردية والجماعية، حيث تجمع بين الملصقات المتحركة والمقاطع الصوتية القصيرة. تتيح الميزة تحويل مقاطع الفيديو إلى ملصقات مع الاحتفاظ بالصوت الأصلي، أو إضافة مؤثرات صوتية جاهزة، أو تسجيل صوتك الشخصي، أو استيراد ملف صوتي من هاتفك.{" "}
                <a
                  href={isArabic ? "/blog/whatsapp-audio-stickers-2026" : "/en/blog/whatsapp-audio-stickers-2026"}
                  className="font-bold text-[#0C5A46] underline decoration-[#0C5A46]/30 underline-offset-4"
                >
                  اقرأ الشرح الكامل لتفعيل الميزة
                </a>
                .
              </>
            ) : (
              <>
                In November 2026 WhatsApp began rolling out sound stickers: a photo or short video with an audio clip that plays when the recipient taps the speaker icon. Instead of a silent emoji or a text message, you can send a “Congrats” sticker with applause, a “You cracked me up” sticker with a real laugh, or a short dua in a warm voice.{" "}
                <a
                  href="/en/blog/whatsapp-audio-stickers-2026"
                  className="font-bold text-[#0C5A46] underline decoration-[#0C5A46]/30 underline-offset-4"
                >
                  Read the full activation guide
                </a>
                .
              </>
            )}
          </p>
          <p className="mt-2 text-sm leading-8 text-[#5E6B66]">
            {isArabic
              ? "وللحفاظ على هدوء المحادثات، تصل الملصقات الصوتية صامتة بشكل افتراضي مع ظهور أيقونة مكبر صوت صغيرة عليها؛ وعندما ينقر المستلم على الأيقونة يعمل الصوت ويتكرر ثلاث مرات ثم يتوقف تلقائياً. وكما هو الحال مع باقي رسائل واتساب، تخضع الملصقات الصوتية بالكامل للتشفير التام بين الطرفين."
              : "To keep conversations calm, audio stickers arrive muted by default with a small speaker icon. When the recipient taps it, the sound plays three times and stops. Like other WhatsApp messages, audio stickers are end-to-end encrypted."}
          </p>
          <p className="mt-2 text-sm leading-8 text-[#5E6B66]">
            {isArabic
              ? "تجمع أداة «أدواتك» بين ميزتين في مكان واحد: معرض ستيكرات صوتية جاهزة يمكنك معاينتها وسماع صوتها وتحميلها أو التعديل على نصها فوراً، واستوديو صنع ملصق صوتي مخصص يتيح لك رفع صورتك أو فيديو قصير أو اختيار قالب جاهز، وتسجيل صوتك مباشرة أو اختيار مؤثر صوتي، ثم تصدير ملف MP4 بمقاس 512×512 بكسل متوافق تماماً مع محرر ملصقات واتساب."
              : "This tool combines two things: a gallery of ready sound stickers you can preview, hear, download, or edit instantly, and a studio that turns your photo or a ready template into a custom 512×512 MP4 compatible with WhatsApp's sticker editor."}
          </p>
        </div>

        <div className="rounded-3xl border border-[#E3DAC8] bg-white p-5 sm:p-7">
          <h2 className="text-xl font-black text-[#083B2E] sm:text-2xl">
            {isArabic
              ? "طريقة استيراد الملصق الصوتي في واتساب (3 خطوات)"
              : "How to import a WhatsApp audio sticker (3 steps)"}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-2xl bg-[#FBF7EE] p-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0C5A46] text-xs font-black text-white">
                  {index + 1}
                </span>
                <h3 className="mt-3 text-sm font-black text-[#083B2E]">{step.title}</h3>
                <p className="mt-1 text-xs leading-6 text-[#5E6B66]">{step.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-6 text-[#6F6049]">
            {isArabic ? (
              <>
                عند ظهور زر الصوت: من محرر الملصق اختر «إضافة صوت» ← «الصوت الأصلي» ← احفظ. الصوت لا يشتغل تلقائياً عند المستلم؛ يجب الضغط على أيقونة السماعة، ويتكرر حتى 3 مرات.{" "}
                <a
                  href="/blog/whatsapp-audio-stickers-2026"
                  className="font-bold text-[#0C5A46] underline decoration-[#0C5A46]/30 underline-offset-4"
                >
                  الشرح المصور خطوة بخطوة
                </a>
                .
              </>
            ) : (
              "In the sticker editor choose “Add sound” → “Original sound” → save. It will not autoplay for the recipient; they must tap the speaker icon, and it loops up to three times."
            )}
          </p>
        </div>

        <div className="rounded-3xl border border-[#E3DAC8] bg-white p-5 sm:p-7">
          <h2 className="text-xl font-black text-[#083B2E] sm:text-2xl">
            {isArabic ? "المواصفات الرسمية لملصقات واتساب الصوتية" : "Official WhatsApp audio sticker specs"}
          </h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <SpecsList locale={locale} />
          </div>
          <p className="mt-3 text-xs leading-6 text-[#6F6049]">
            {isArabic
              ? "الأداة تصدّر MP4 مباشرة من المتصفح. لو المتصفح لا يدعم WebCodecs، استخدم بديل PNG + WAV من الاستوديو. ولتجهيز صورة بمقاس 512×512 استخدم أداة تغيير مقاس الصور، ولو محتاج خلفية شفافة جرّب إزالة خلفية الصورة."
              : "The tool exports MP4 directly from your browser. If your browser does not support WebCodecs, use the PNG + WAV fallback in the studio. To prepare a 512×512 image, use the image resizer; for a transparent background, try the background remover."}
          </p>
        </div>

        <div className="rounded-3xl border border-[#E3DAC8] bg-white p-5 sm:p-7">
          <h2 className="text-xl font-black text-[#083B2E] sm:text-2xl">
            {isArabic ? "أفكار ملصقات صوتية تفاعلية لمحادثاتك اليومية" : "Interactive audio sticker ideas for daily chats"}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {IDEAS[locale].map((idea) => (
              <div key={idea.title} className="flex gap-3 rounded-2xl bg-[#FBF7EE] p-3">
                <span className="text-2xl" aria-hidden="true">{idea.emoji}</span>
                <div>
                  <p className="text-sm font-black text-[#083B2E]">{idea.title}</p>
                  <p className="mt-1 text-xs leading-6 text-[#5E6B66]">{idea.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-[#E3DAC8] bg-white p-5 sm:p-7">
        <h2 className="text-xl font-black text-[#083B2E] sm:text-2xl">
          {isArabic ? "الأسئلة الشائعة حول ملصقات واتساب الصوتية" : "WhatsApp audio stickers FAQs"}
        </h2>
        <div className="mt-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-b border-[#E3DAC8] py-1 last:border-b-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 text-start text-sm font-bold text-[#083B2E] [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <span className="shrink-0 text-lg text-[#C89B3C] transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pb-4 text-sm leading-8 text-[#5E6B66]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {isArabic && (
        <section className="mt-6 overflow-hidden rounded-3xl border border-[#0C5A46]/15 bg-white p-5 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-[560px]">
              <p className="text-[11px] font-black uppercase tracking-wide text-[#C89B3C]">
                دليل مرتبط
              </p>
              <h2 className="mt-1 text-lg font-black text-[#083B2E] sm:text-xl">
                باقة ملصقات صوتية جاهزة للتحميل — دليل 2026
              </h2>
              <p className="mt-2 text-sm leading-7 text-[#5E6B66]">
                شرح مفصّل لمحتويات الباقة ومواصفاتها وخطوات إضافتها على أندرويد وآيفون، مع رابط
                تنزيل مباشر للملصقات الصوتية الجاهزة.
              </p>
            </div>
            <a
              href="https://7chat.blogspot.com/2026/12/whatsapp-audio-stickers-pack.html"
              target="_blank"
              rel="noopener"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#0C5A46] px-5 py-3 text-sm font-black text-white transition hover:bg-[#083B2E]"
            >
              اقرأ الدليل
              <span aria-hidden="true">←</span>
            </a>
          </div>
        </section>
      )}

      <section className="mt-4 rounded-3xl border border-[#0C5A46]/15 bg-[#FBF7EE] p-4 text-xs leading-6 text-[#5E4A2A]">
        <p className="font-black text-[#083B2E]">
          {isArabic ? "أدوات واتساب وميديا مجانية أخرى من أدواتك" : "More free WhatsApp and media tools"}
        </p>
        <p className="mt-1">
          {isArabic ? (
            <>
              هل تحتاج أدوات أخرى لمحادثاتك؟ جرّب{" "}
              <a href="/tools/whatsapp-link" className="font-bold text-[#0C5A46] underline underline-offset-4">
                مولد رابط واتساب المباشر
              </a>{" "}
              لإنشاء روابط دردشة جاهزة، أو عدّل صورتك عبر{" "}
              <a href="/tools/image-resizer" className="font-bold text-[#0C5A46] underline underline-offset-4">
                أداة تغيير مقاس الصور
              </a>{" "}
              أو{" "}
              <a href="/tools/background-remover" className="font-bold text-[#0C5A46] underline underline-offset-4">
                إزالة خلفية الصورة
              </a>
              ، أو نظّف مقطعاً صوتياً من الصمت باستخدام{" "}
              <a href="/tools/silence-remover" className="font-bold text-[#0C5A46] underline underline-offset-4">
                مزيل الصمت من الصوت
              </a>
              .
            </>
          ) : (
            <>
              Need more chat tools? Create ready chat links with the{" "}
              <a href="/en/tools/whatsapp-link" className="font-bold text-[#0C5A46] underline underline-offset-4">
                WhatsApp Link Generator
              </a>
              , resize a photo with the{" "}
              <a href="/en/tools/image-resizer" className="font-bold text-[#0C5A46] underline underline-offset-4">
                Image Resizer
              </a>
              , remove a background with the{" "}
              <a href="/en/tools/background-remover" className="font-bold text-[#0C5A46] underline underline-offset-4">
                Background Remover
              </a>
              , or clean an audio clip with the{" "}
              <a href="/en/tools/silence-remover" className="font-bold text-[#0C5A46] underline underline-offset-4">
                Audio Silence Remover
              </a>
              .
            </>
          )}
        </p>
      </section>

      {toast && (
        <div
          className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-md rounded-xl bg-[#083B2E] px-4 py-3 text-center text-xs font-bold text-white shadow-2xl"
          role="status"
        >
          {toast}
        </div>
      )}

      <a
        href="#studio-preview"
        aria-label={isArabic ? "معاينة الملصق" : "Preview the sticker"}
        className="fixed bottom-4 right-4 z-40 flex h-12 items-center gap-1.5 rounded-full border border-[#C89B3C]/40 bg-[#0C5A46] px-4 text-xs font-black text-white shadow-xl shadow-[#0C5A46]/25 lg:hidden"
      >
        👁️ {isArabic ? "معاينة" : "Preview"}
      </a>

    </div>
  );
}

function SpecsList({ locale }: { locale: StickerLocale }) {
  return (
    <>
      {SPECS[locale].map((spec) => (
        <div
          key={spec.label}
          className="flex items-center justify-between gap-3 rounded-xl bg-[#FBF7EE] px-3 py-2"
        >
          <span className="text-xs font-bold text-[#5E6B66]">{spec.label}</span>
          <span className="text-xs font-black text-[#083B2E]">{spec.value}</span>
        </div>
      ))}
    </>
  );
}
