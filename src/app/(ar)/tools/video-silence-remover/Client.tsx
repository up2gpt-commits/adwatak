"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import ToolPageSections from "@/app/components/ToolPageSections";
import {
  processVideoMP4,
  processVideoFallback,
  analyzeAudioBuffer,
  supportsWebCodecs,
  formatDuration,
  type VideoOptions,
} from "@/app/lib/video-silence-remover/engine";

type Locale = "ar" | "en" | "tr" | "id" | "fr";

// ===== Localization =====
const T: Record<Locale, any> = {
  ar: {
    title: "🎬 مزيل الصمت من الفيديو",
    subtitle: "احذف فترات الصمت من الفيديو — مثالي للمقاطع والحلقات والمحاضرات المسجلة، بدون تقطيع الكلام",
    uploadLabel: "ارفع ملف فيديو",
    uploadHint: "MP4, MOV, WebM, MKV — الملف لا يغادر جهازك أبداً",
    uploadBtn: "اختر ملف الفيديو",
    dropHint: "أو اسحب الملف هنا",
    loaded: "تم تحميل الملف",
    duration: "المدة",
    size: "الحجم",
    resolution: "الدقة",
    settings: "⚙️ الإعدادات",
    threshold: "حساسية الصمت (عتبة dB)",
    thresholdDesc: "أي مستوى أقل من هذه العتبة يعتبر صمتاً — عتبة أقل تعني كشف صمت أعمق",
    minSilence: "أقل مدة صمت تُحذف",
    minSilenceDesc: "الصمت الأقصر من هذه المدة يُترك — حتى لا تتقطع السكتات الطبيعية بين الكلمات",
    padding: "هامش الأمان حول الكلام",
    paddingDesc: "كم يبقى قبل وبعد كل مقطع كلام حتى لا يُقص أول أو آخر حرف بالخطأ",
    mode: "الوضع",
    modeRemove: "حذف الصمت بالكامل",
    modeRemoveDesc: "يحذف كل فترات الصمت — الفيديو يصبح متلاصقاً",
    modeShorten: "تقصير الصمت الطويل فقط",
    modeShortenDesc: "الصمت الأطول من حد معين يُقصَّر إلى مدة قصيرة ثابتة — يحافظ على إيقاع طبيعي",
    shortenThreshold: "الصمت الأطول من",
    shortenTo: "يُقصَّر إلى",
    trimOnly: "حذف صمت البداية والنهاية فقط (trim)",
    trimOnlyDesc: "إزالة الصمت من أول وآخر الفيديو بدون لمس الكلام في المنتصف",
    analyze: "🔍 معاينة وتحليل",
    analyzing: "جارٍ التحليل…",
    previewTitle: "📊 المعاينة",
    previewHint: "الأجزاء الحمراء سيتم حذفها",
    before: "قبل",
    after: "بعد",
    removed: "سيتم حذف",
    saved: "توفير",
    export: "📥 معالجة وتحميل الفيديو",
    exporting: "جارٍ المعالجة…",
    exportDone: "تم التحميل!",
    progressLabel: "جارٍ المعالجة",
    webcodecsNote: "ملاحظة: متصفحك لا يدعم التصدير بصيغة MP4 — سيتم التصدير بصيغة WebM.",
    errorNoFile: "من فضلك اختر فيديو أولاً",
    errorDecode: "تعذّرت قراءة الصوت من الفيديو — تأكد أن الملف سليم ويحتوي على صوت",
    errorProcess: "حدث خطأ أثناء المعالجة — جرّب ملفاً أصغر أو متصفح Chrome/Edge",
    errorNoSilence: "لم يتم العثور على صمت — جرّب رفع الحساسية أو تقليل أقل مدة صمت",
    errorNoVideoTrack: "الملف لا يحتوي على مقطع فيديو",
    noAudio: "هذا الفيديو لا يحتوي على مسار صوتي — لا يوجد صمت ليُحذف",
    previewPlay: "▶️ تشغيل المعاينة",
    previewPause: "⏸️ إيقاف",
    faqs: [] as any[],
  },
  en: {
    title: "🎬 Video Silence Remover",
    subtitle: "Remove silent parts from video — perfect for clips, podcasts and recorded lectures, without clipping words",
    uploadLabel: "Upload a video file",
    uploadHint: "MP4, MOV, WebM, MKV — the file never leaves your device",
    uploadBtn: "Choose video file",
    dropHint: "or drop the file here",
    loaded: "File loaded",
    duration: "Duration",
    size: "Size",
    resolution: "Resolution",
    settings: "⚙️ Settings",
    threshold: "Silence threshold (dB)",
    thresholdDesc: "Audio below this level is treated as silence — lower means deeper silence detection",
    minSilence: "Minimum silence to remove",
    minSilenceDesc: "Shorter silences are kept — so natural pauses between words are never clipped",
    padding: "Safety padding around speech",
    paddingDesc: "How much to keep before/after each speech segment so first/last letters are never cut",
    mode: "Mode",
    modeRemove: "Remove silence completely",
    modeRemoveDesc: "Removes all silence — the video becomes tightly packed",
    modeShorten: "Only shorten long silences",
    modeShortenDesc: "Silences longer than a limit are shortened to a fixed short duration — keeps natural rhythm",
    shortenThreshold: "Silence longer than",
    shortenTo: "is shortened to",
    trimOnly: "Trim start/end silence only",
    trimOnlyDesc: "Remove silence from the beginning and end without touching the middle speech",
    analyze: "🔍 Analyze & Preview",
    analyzing: "Analyzing…",
    previewTitle: "📊 Preview",
    previewHint: "Red parts will be removed",
    before: "Before",
    after: "After",
    removed: "Will remove",
    saved: "Saved",
    export: "📥 Process & Download video",
    exporting: "Processing…",
    exportDone: "Downloaded!",
    progressLabel: "Processing",
    webcodecsNote: "Note: your browser doesn't support MP4 export — the result will be WebM.",
    errorNoFile: "Please choose a video first",
    errorDecode: "Could not read audio from the video — make sure the file is valid and has sound",
    errorProcess: "An error occurred while processing — try a smaller file or Chrome/Edge",
    errorNoSilence: "No silence found — try raising the threshold or lowering the minimum silence",
    errorNoVideoTrack: "The file doesn't contain a video track",
    noAudio: "This video has no audio track — there is no silence to remove",
    previewPlay: "▶️ Play preview",
    previewPause: "⏸️ Pause",
    faqs: [] as any[],
  },
  tr: {
    title: "🎬 Video Sessizlik Giderici",
    subtitle: "Videodan sessiz kısımları kaldırın — klipler, podcast'ler ve kayıtlı dersler için ideal, kelimeleri kesmeden",
    uploadLabel: "Bir video dosyası yükleyin",
    uploadHint: "MP4, MOV, WebM, MKV — dosya cihazınızdan asla çıkmaz",
    uploadBtn: "Video dosyası seç",
    dropHint: "veya dosyayı buraya bırakın",
    loaded: "Dosya yüklendi",
    duration: "Süre",
    size: "Boyut",
    resolution: "Çözünürlük",
    settings: "⚙️ Ayarlar",
    threshold: "Sessizlik eşiği (dB)",
    thresholdDesc: "Bu seviyenin altı sessizlik sayılır — düşük değer daha derin sessizlik algılar",
    minSilence: "Kaldırılacak en kısa sessizlik",
    minSilenceDesc: "Daha kısa sessizlikler korunur — kelimeler arası doğal duraklar asla kesilmez",
    padding: "Konuşma çevresinde güvenlik payı",
    paddingDesc: "Her konuşma bölümünün öncesi/sonrası ne kadar kalsın — ilk/son harfler asla kesilmez",
    mode: "Mod",
    modeRemove: "Sessizliği tamamen kaldır",
    modeRemoveDesc: "Tüm sessizlikleri kaldırır — video sıkışık hale gelir",
    modeShorten: "Sadece uzun sessizlikleri kısalt",
    modeShortenDesc: "Limitten uzun sessizlikler sabit kısa süreye indirilir — doğal ritim korunur",
    shortenThreshold: "Şundan uzun sessizlik",
    shortenTo: "şuna kısaltılır",
    trimOnly: "Sadece baş/son sessizliği al (trim)",
    trimOnlyDesc: "Ortadaki konuşmaya dokunmadan baştan ve sondan sessizliği kaldırır",
    analyze: "🔍 Analiz ve Önizleme",
    analyzing: "Analiz ediliyor…",
    previewTitle: "📊 Önizleme",
    previewHint: "Kırmızı kısımlar kaldırılacak",
    before: "Önce",
    after: "Sonra",
    removed: "Kaldırılacak",
    saved: "Kazanç",
    export: "📥 İşle ve Videoyu İndir",
    exporting: "İşleniyor…",
    exportDone: "İndirildi!",
    progressLabel: "İşleniyor",
    webcodecsNote: "Not: tarayıcınız MP4 dışa aktarmayı desteklemiyor — sonuç WebM olacak.",
    errorNoFile: "Lütfen önce bir video seçin",
    errorDecode: "Videodan ses okunamadı — dosyanın geçerli ve sesli olduğundan emin olun",
    errorProcess: "İşleme sırasında bir hata oluştu — daha küçük bir dosya veya Chrome/Edge deneyin",
    errorNoSilence: "Sessizlik bulunamadı — eşiği yükseltmeyi veya minimum sessizliği düşürmeyi deneyin",
    errorNoVideoTrack: "Dosyada video parçası yok",
    noAudio: "Bu videoda ses parçası yok — kaldırılacak sessizlik yok",
    previewPlay: "▶️ Önizlemeyi oynat",
    previewPause: "⏸️ Durdur",
    faqs: [] as any[],
  },
  id: {
    title: "🎬 Penghapus Keheningan Video",
    subtitle: "Hapus bagian hening dari video — ideal untuk klip, podcast, dan rekaman kuliah, tanpa memotong kata",
    uploadLabel: "Unggah file video",
    uploadHint: "MP4, MOV, WebM, MKV — file tidak pernah meninggalkan perangkat Anda",
    uploadBtn: "Pilih file video",
    dropHint: "atau seret file ke sini",
    loaded: "File dimuat",
    duration: "Durasi",
    size: "Ukuran",
    resolution: "Resolusi",
    settings: "⚙️ Pengaturan",
    threshold: "Ambang keheningan (dB)",
    thresholdDesc: "Audio di bawah level ini dianggap hening — lebih rendah berarti deteksi lebih dalam",
    minSilence: "Keheningan minimum yang dihapus",
    minSilenceDesc: "Keheningan lebih pendek dipertahankan — jeda alami antar kata tidak terpotong",
    padding: "Bantalan pengaman di sekitar ucapan",
    paddingDesc: "Berapa yang dipertahankan sebelum/sesudah segmen ucapan agar huruf awal/akhir tidak terpotong",
    mode: "Mode",
    modeRemove: "Hapus keheningan sepenuhnya",
    modeRemoveDesc: "Menghapus semua keheningan — video menjadi rapat",
    modeShorten: "Hanya perpendek keheningan panjang",
    modeShortenDesc: "Keheningan lebih lama dari batas dipersingkat ke durasi tetap — ritme alami terjaga",
    shortenThreshold: "Keheningan lebih lama dari",
    shortenTo: "dipendekkan menjadi",
    trimOnly: "Potong keheningan awal/akhir saja",
    trimOnlyDesc: "Hapus keheningan dari awal dan akhir tanpa menyentuh ucapan di tengah",
    analyze: "🔍 Analisis & Pratinjau",
    analyzing: "Menganalisis…",
    previewTitle: "📊 Pratinjau",
    previewHint: "Bagian merah akan dihapus",
    before: "Sebelum",
    after: "Sesudah",
    removed: "Akan dihapus",
    saved: "Hemat",
    export: "📥 Proses & Unduh video",
    exporting: "Memproses…",
    exportDone: "Diunduh!",
    progressLabel: "Memproses",
    webcodecsNote: "Catatan: browser Anda tidak mendukung ekspor MP4 — hasilnya akan berupa WebM.",
    errorNoFile: "Silakan pilih video terlebih dahulu",
    errorDecode: "Tidak dapat membaca audio dari video — pastikan file valid dan memiliki suara",
    errorProcess: "Terjadi kesalahan saat memproses — coba file lebih kecil atau Chrome/Edge",
    errorNoSilence: "Tidak ditemukan keheningan — coba naikkan ambang atau turunkan keheningan minimum",
    errorNoVideoTrack: "File tidak memiliki trek video",
    noAudio: "Video ini tidak memiliki trek audio — tidak ada keheningan untuk dihapus",
    previewPlay: "▶️ Putar pratinjau",
    previewPause: "⏸️ Jeda",
    faqs: [] as any[],
  },
  fr: {
    title: "🎬 Suppresseur de Silence Vidéo",
    subtitle: "Supprimez les silences de vos vidéos — idéal pour les clips, podcasts et cours enregistrés, sans couper les mots",
    uploadLabel: "Téléversez un fichier vidéo",
    uploadHint: "MP4, MOV, WebM, MKV — le fichier ne quitte jamais votre appareil",
    uploadBtn: "Choisir un fichier vidéo",
    dropHint: "ou déposez le fichier ici",
    loaded: "Fichier chargé",
    duration: "Durée",
    size: "Taille",
    resolution: "Résolution",
    settings: "⚙️ Paramètres",
    threshold: "Seuil de silence (dB)",
    thresholdDesc: "L'audio sous ce niveau est considéré comme silence — plus bas = détection plus profonde",
    minSilence: "Silence minimum à supprimer",
    minSilenceDesc: "Les silences plus courts sont conservés — les pauses naturelles entre mots ne sont jamais coupées",
    padding: "Marge de sécurité autour de la parole",
    paddingDesc: "Combien garder avant/après chaque segment de parole pour ne jamais couper les premières/dernières lettres",
    mode: "Mode",
    modeRemove: "Supprimer tout le silence",
    modeRemoveDesc: "Supprime tous les silences — la vidéo devient compacte",
    modeShorten: "Raccourcir uniquement les longs silences",
    modeShortenDesc: "Les silences plus longs qu'une limite sont raccourcis à une durée fixe — le rythme naturel est préservé",
    shortenThreshold: "Silence plus long que",
    shortenTo: "est raccourci à",
    trimOnly: "Rogner le silence début/fin uniquement",
    trimOnlyDesc: "Supprime le silence au début et à la fin sans toucher la parole au milieu",
    analyze: "🔍 Analyser et Aperçu",
    analyzing: "Analyse en cours…",
    previewTitle: "📊 Aperçu",
    previewHint: "Les parties rouges seront supprimées",
    before: "Avant",
    after: "Après",
    removed: "Supprimera",
    saved: "Gain",
    export: "📥 Traiter et Télécharger la vidéo",
    exporting: "Traitement…",
    exportDone: "Téléchargé !",
    progressLabel: "Traitement",
    webcodecsNote: "Remarque : votre navigateur ne prend pas en charge l'export MP4 — le résultat sera en WebM.",
    errorNoFile: "Veuillez d'abord choisir une vidéo",
    errorDecode: "Impossible de lire l'audio de la vidéo — vérifiez que le fichier est valide et contient du son",
    errorProcess: "Une erreur s'est produite lors du traitement — essayez un fichier plus petit ou Chrome/Edge",
    errorNoSilence: "Aucun silence trouvé — essayez d'augmenter le seuil ou de réduire le silence minimum",
    errorNoVideoTrack: "Le fichier ne contient pas de piste vidéo",
    noAudio: "Cette vidéo n'a pas de piste audio — il n'y a aucun silence à supprimer",
    previewPlay: "▶️ Lire l'aperçu",
    previewPause: "⏸️ Pause",
    faqs: [] as any[],
  },
};

export default function VideoSilenceRemoverClient({ locale = "ar" }: { locale?: Locale }) {
  const t = T[locale] || T.ar;
  const isRtl = locale === "ar";

  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(0);
  const [originalBuffer, setOriginalBuffer] = useState<AudioBuffer | null>(null);
  const [originalUrl, setOriginalUrl] = useState("");
  const [fileArrayBuf, setFileArrayBuf] = useState<ArrayBuffer | null>(null);
  const [videoMeta, setVideoMeta] = useState<{ width: number; height: number } | null>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [keepRegions, setKeepRegions] = useState<Array<{ start: number; end: number }>>([]);
  const [resultBuffer, setResultBuffer] = useState<AudioBuffer | null>(null);
  const [useWebCodecs] = useState(() => supportsWebCodecs());

  const [thresholdDb, setThresholdDb] = useState(-40);
  const [minSilenceMs, setMinSilenceMs] = useState(500);
  const [paddingMs, setPaddingMs] = useState(150);
  const [mode, setMode] = useState<"remove" | "shorten">("remove");
  const [shortenThresholdMs, setShortenThresholdMs] = useState(3000);
  const [shortenToMs, setShortenToMs] = useState(1000);
  const [trimOnly, setTrimOnly] = useState(false);

  const [analyzing, setAnalyzing] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exported, setExported] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [previewPlaying, setPreviewPlaying] = useState(false);

  const ext = fileName.includes(".") ? fileName.split(".").pop()!.toLowerCase() : "";

  const stopPreview = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setPreviewPlaying(false);
  }, []);

  const handleFile = useCallback(
    async (file: File | null) => {
      if (!file) return;
      setError("");
      setExported(false);
      setAnalysis(null);
      setKeepRegions([]);
      setResultBuffer(null);
      setProgress(0);
      stopPreview();
      setFileName(file.name);
      setFileSize(file.size);

      const url = URL.createObjectURL(file);
      setOriginalUrl(url);

      // Load video metadata
      const probe = document.createElement("video");
      probe.preload = "metadata";
      probe.src = url;
      probe.onloadedmetadata = () => {
        setVideoMeta({ width: probe.videoWidth, height: probe.videoHeight });
        probe.removeAttribute("src");
        probe.load();
      };

      try {
        const arrayBuf = await file.arrayBuffer();
        setFileArrayBuf(arrayBuf);
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        // IMPORTANT: decodeAudioData DETACHES the ArrayBuffer it receives.
        // Pass a copy so the original stays intact for the mp4box/WebCodecs pipeline.
        const buffer = await ctx.decodeAudioData(arrayBuf.slice(0));
        setOriginalBuffer(buffer);
      } catch {
        setError(t.noAudio);
        setOriginalBuffer(null);
      }
    },
    [t.noAudio, stopPreview]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files?.[0] || null;
      handleFile(file);
    },
    [handleFile]
  );

  // Draw waveform with red removal zones
  const drawWaveform = useCallback(() => {
    const canvas = canvasRef.current;
    const buffer = originalBuffer;
    if (!canvas || !buffer || !analysis) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const data = buffer.getChannelData(0);
    const duration = buffer.duration;
    const mid = h / 2;
    const peaks = 200;
    const step = Math.max(1, Math.floor(data.length / peaks));

    ctx.fillStyle = "rgba(12,90,70,0.55)";
    for (let x = 0; x < peaks; x++) {
      const start = x * step;
      const end = Math.min(start + step, data.length);
      let max = 0;
      for (let i = start; i < end; i++) {
        const v = Math.abs(data[i]);
        if (v > max) max = v;
      }
      const barH = Math.max(2, max * h * 0.9);
      ctx.fillRect(x * (w / peaks), mid - barH / 2, Math.max(1, w / peaks - 1), barH);
    }

    ctx.fillStyle = "rgba(220,38,38,0.45)";
    for (const r of analysis.regions) {
      const x1 = (r.start / duration) * w;
      const x2 = (r.end / duration) * w;
      ctx.fillRect(x1, 0, Math.max(2, x2 - x1), h);
    }
  }, [originalBuffer, analysis]);

  useEffect(() => {
    if (originalBuffer && analysis) drawWaveform();
  }, [originalBuffer, analysis, drawWaveform, thresholdDb, minSilenceMs, paddingMs, mode, shortenThresholdMs, shortenToMs, trimOnly]);

  const runAnalysis = useCallback(async () => {
    if (!originalBuffer) {
      setError(t.errorNoFile);
      return;
    }
    setError("");
    setAnalyzing(true);
    setExported(false);
    try {
      await new Promise((r) => setTimeout(r, 50));
      const { analysis: a, keep, resultBuffer: rb } = analyzeAudioBuffer(originalBuffer, {
        thresholdDb,
        minSilenceMs,
        paddingMs,
        mode,
        shortenThresholdMs,
        shortenToMs,
        trimOnly,
      } as VideoOptions);
      setAnalysis(a);
      setKeepRegions(keep);
      setResultBuffer(rb);
    } catch {
      setError(t.errorProcess);
    } finally {
      setAnalyzing(false);
    }
  }, [originalBuffer, thresholdDb, minSilenceMs, paddingMs, mode, shortenThresholdMs, shortenToMs, trimOnly, t]);

  const exportFile = useCallback(async () => {
    if (!originalBuffer || !analysis) {
      setError(t.errorNoFile);
      return;
    }
    setError("");
    setExporting(true);
    setExported(false);
    setProgress(0);
    const base = fileName.replace(/\.[^.]+$/, "");
    try {
      const options: VideoOptions = {
        thresholdDb,
        minSilenceMs,
        paddingMs,
        mode,
        shortenThresholdMs,
        shortenToMs,
        trimOnly,
      };
      const isMp4Like = ["mp4", "mov", "m4v"].includes(ext);
      let result: { blob: Blob; ext: string };

      if (useWebCodecs && isMp4Like && fileArrayBuf) {
        try {
          // slice(0) = defense in depth: guarantee a live buffer even if
          // something else detached the stored one.
          result = await processVideoMP4(fileArrayBuf.slice(0), originalBuffer, options, setProgress);
        } catch (e: any) {
          const code = e?.message || "";
          console.error("[vsr] processVideoMP4 failed:", code, e, e?.stack?.split("\n").slice(0, 4).join(" | "));
          if (code === "NOTHING_TO_REMOVE") {
            setError(t.errorNoSilence);
            setExporting(false);
            return;
          }
          if (code === "NO_VIDEO_TRACK") {
            setError(t.errorNoVideoTrack);
            setExporting(false);
            return;
          }
          if (code === "AUDIO_ENCODE_EMPTY") {
            console.warn("[vsr] audio encode produced 0 chunks — falling back to MediaRecorder");
          }
          // Fallback to MediaRecorder path (e.g. unsupported codec, empty audio encode)
          result = await processVideoFallback(originalUrl, originalBuffer, options, setProgress);
        }
      } else {
        result = await processVideoFallback(originalUrl, originalBuffer, options, setProgress);
      }

      const link = document.createElement("a");
      link.href = URL.createObjectURL(result.blob);
      link.download = `${base}_no-silence.${result.ext}`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      setProgress(1);
      setExported(true);
    } catch (e: any) {
      console.error("[video-silence-remover] export error:", e);
      const code = e?.message || "";
      if (code === "NOTHING_TO_REMOVE") setError(t.errorNoSilence);
      else if (code === "NO_VIDEO_TRACK") setError(t.errorNoVideoTrack);
      else setError(t.errorProcess);
    } finally {
      setExporting(false);
    }
  }, [originalBuffer, analysis, fileName, ext, useWebCodecs, fileArrayBuf, originalUrl, thresholdDb, minSilenceMs, paddingMs, mode, shortenThresholdMs, shortenToMs, trimOnly, t]);

  const togglePreview = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPreviewPlaying(true);
    } else {
      v.pause();
      setPreviewPlaying(false);
    }
  }, []);

  const faqs = [
    {
      question:
        locale === "ar"
          ? "ما هي أداة مزيل الصمت من الفيديو؟"
          : locale === "tr"
            ? "Video Sessizlik Giderici nedir?"
            : locale === "id"
              ? "Apa itu Penghapus Keheningan Video?"
              : locale === "fr"
                ? "Qu'est-ce que le Suppresseur de Silence Vidéo ?"
                : "What is a Video Silence Remover?",
      answer:
        locale === "ar"
          ? "أداة مجانية تكتشف فترات الصمت في الفيديو وتحذفها أو تقصّرها تلقائياً — مثالية للمقاطع والحلقات والمحاضرات المسجلة. المعالجة تتم بالكامل في متصفحك بدون رفع أي ملف."
          : locale === "tr"
            ? "Videodaki sessiz bölümleri algılayıp otomatik olarak kaldıran veya kısaltan ücretsiz bir araçtır — klipler ve kayıtlı dersler için idealdir. Tüm işlem tarayıcınızda gerçekleşir, dosya yüklenmez."
            : locale === "id"
              ? "Alat gratis yang mendeteksi bagian hening dalam video dan menghapus atau mempersingkatnya secara otomatis — ideal untuk klip dan kuliah rekaman. Semua pemrosesan terjadi di browser Anda, tanpa unggah."
              : locale === "fr"
                ? "Un outil gratuit qui détecte les silences dans une vidéo et les supprime ou les raccourcit automatiquement — idéal pour les clips et cours enregistrés. Tout le traitement se fait dans votre navigateur, sans téléversement."
                : "A free tool that detects silent periods in a video and automatically removes or shortens them — ideal for clips and recorded lectures. All processing happens in your browser, nothing is uploaded.",
    },
    {
      question:
        locale === "ar"
          ? "هل فيديوهاتي آمنة؟"
          : locale === "tr"
            ? "Videolarım güvende mi?"
            : locale === "id"
              ? "Apakah video saya aman?"
              : locale === "fr"
                ? "Mes vidéos sont-elles sûres ?"
                : "Are my videos safe?",
      answer:
        locale === "ar"
          ? "نعم — كل المعالجة تتم داخل متصفحك. الفيديو لا يُرفع إلى أي سيرفر ولا يغادر جهازك أبداً."
          : locale === "tr"
            ? "Evet — tüm işlem tarayıcınızda gerçekleşir. Video hiçbir sunucuya yüklenmez ve cihazınızdan asla çıkmaz."
            : locale === "id"
              ? "Ya — semua pemrosesan terjadi di browser Anda. Video tidak pernah diunggah ke server mana pun."
              : locale === "fr"
                ? "Oui — tout le traitement se fait dans votre navigateur. La vidéo n'est jamais téléversée vers un serveur."
                : "Yes — all processing happens in your browser. The video is never uploaded to any server.",
    },
    {
      question:
        locale === "ar"
          ? "ما الفرق بين الحذف الكامل والتقصير؟"
          : locale === "tr"
            ? "Tamamen kaldırma ile kısaltma arasındaki fark nedir?"
            : locale === "id"
              ? "Apa perbedaan antara penghapusan penuh dan pemendekan?"
              : locale === "fr"
                ? "Quelle est la différence entre suppression totale et raccourcissement ?"
                : "What's the difference between full removal and shortening?",
      answer:
        locale === "ar"
          ? "الحذف الكامل يلصق مقاطع الكلام ببعضها مباشرة، بينما التقصير يحوّل الصمت الطويل إلى صمت قصير ثابت — مفيد للحلقات للحفاظ على إيقاع طبيعي."
          : locale === "tr"
            ? "Tamamen kaldırma konuşma bölümlerini birbirine yapıştırır; kısaltma ise uzun sessizliği sabit kısa bir sessizliğe çevirir — doğal ritim için podcast'lerde idealdir."
            : locale === "id"
              ? "Penghapusan penuh merekatkan segmen ucapan; pemendekan mengubah keheningan panjang menjadi hening pendek tetap — ideal agar ritme tetap alami."
              : locale === "fr"
                ? "La suppression totale colle les segments de parole ; le raccourcissement transforme les longs silences en un court silence fixe — idéal pour garder un rythme naturel."
                : "Full removal glues speech segments together; shortening turns long silences into a fixed short silence — ideal to keep a natural rhythm.",
    },
    {
      question:
        locale === "ar"
          ? "ما هي الصيغ المدعومة؟"
          : locale === "tr"
            ? "Hangi formatlar destekleniyor?"
            : locale === "id"
              ? "Format apa yang didukung?"
              : locale === "fr"
                ? "Quels formats sont pris en charge ?"
                : "What formats are supported?",
      answer:
        locale === "ar"
          ? "يمكنك رفع MP4 وMOV وWebM وMKV. التصدير يتم بصيغة MP4 بجودة عالية (أو WebM إذا كان المتصفح لا يدعم MP4)."
          : locale === "tr"
            ? "MP4, MOV, WebM ve MKV yükleyebilirsiniz. Dışa aktarma yüksek kalitede MP4 olarak yapılır (tarayıcı MP4 desteklemiyorsa WebM)."
            : locale === "id"
              ? "Anda dapat mengunggah MP4, MOV, WebM, dan MKV. Ekspor dilakukan sebagai MP4 berkualitas tinggi (atau WebM jika browser tidak mendukung MP4)."
              : locale === "fr"
                ? "Vous pouvez téléverser MP4, MOV, WebM et MKV. L'export se fait en MP4 haute qualité (ou WebM si le navigateur ne prend pas en charge MP4)."
                : "You can upload MP4, MOV, WebM and MKV. Export is done as high-quality MP4 (or WebM if the browser doesn't support MP4).",
    },
    {
      question:
        locale === "ar"
          ? "هل تعمل الأداة على الجوال؟"
          : locale === "tr"
            ? "Araç mobilde çalışıyor mu?"
            : locale === "id"
              ? "Apakah alat ini berfungsi di ponsel?"
              : locale === "fr"
                ? "L'outil fonctionne-t-il sur mobile ?"
                : "Does the tool work on mobile?",
      answer:
        locale === "ar"
          ? "نعم — تعمل على جميع الأجهزة، لكن المعالجة المتقدمة (MP4) تتطلب متصفح Chrome أو Edge أو Safari حديث. المعالجة محلية بالكامل."
          : locale === "tr"
            ? "Evet — tüm cihazlarda çalışır, ancak gelişmiş işleme (MP4) güncel Chrome, Edge veya Safari gerektirir. İşlem tamamen yereldir."
            : locale === "id"
              ? "Ya — berfungsi di semua perangkat, tetapi pemrosesan lanjutan (MP4) memerlukan Chrome, Edge, atau Safari terbaru. Pemrosesan sepenuhnya lokal."
              : locale === "fr"
                ? "Oui — fonctionne sur tous les appareils, mais le traitement avancé (MP4) nécessite un navigateur Chrome, Edge ou Safari récent. Le traitement est entièrement local."
                : "Yes — it works on all devices, but advanced processing (MP4) requires a modern Chrome, Edge or Safari browser. Processing is fully local.",
    },
  ];

  const relatedTools = [
    ...(locale === "ar"
      ? [{ title: "استخراج الصوت من الفيديو", icon: "🎵", href: "/tools/audio-extractor" }]
      : []),
    { title: locale === "ar" ? "مزيل الصمت من الصوت" : locale === "tr" ? "Sessizlik Giderici" : locale === "id" ? "Penghapus Keheningan" : locale === "fr" ? "Suppresseur de Silence" : "Silence Remover", icon: "🔇", href: locale === "ar" ? "/tools/silence-remover" : `/${locale}/tools/silence-remover` },
    { title: locale === "ar" ? "تحويل PDF إلى Word" : locale === "tr" ? "PDF'den Word'e" : locale === "id" ? "PDF ke Word" : locale === "fr" ? "PDF vers Word" : "PDF to Word", icon: "📄", href: locale === "ar" ? "/tools/pdf-to-word" : `/${locale}/tools/pdf-to-word` },
    { title: locale === "ar" ? "استخراج النص من الصور" : locale === "tr" ? "Görselden Metin" : locale === "id" ? "Gambar ke Teks" : locale === "fr" ? "Image vers Texte" : "Image to Text", icon: "👁️", href: locale === "ar" ? "/tools/image-to-text" : `/${locale}/tools/image-to-text` },
    { title: locale === "ar" ? "مولد QR Code" : locale === "tr" ? "QR Kod Oluşturucu" : locale === "id" ? "Generator QR Code" : locale === "fr" ? "Générateur de QR Code" : "QR Code Generator", icon: "🔳", href: locale === "ar" ? "/tools/qr-generator" : `/${locale}/tools/qr-generator` },
    { title: locale === "ar" ? "تحميل ثامبنيل يوتيوب" : locale === "tr" ? "YouTube Küçük Resim" : locale === "id" ? "Thumbnail YouTube" : locale === "fr" ? "Miniature YouTube" : "YouTube Thumbnail Downloader", icon: "▶️", href: locale === "ar" ? "/tools/youtube-thumbnail-downloader" : `/${locale}/tools/youtube-thumbnail-downloader` },
    { title: locale === "ar" ? "محرر ماركداون" : locale === "tr" ? "Markdown Editörü" : locale === "id" ? "Editor Markdown" : locale === "fr" ? "Éditeur Markdown" : "Markdown Editor", icon: "📝", href: locale === "ar" ? "/tools/markdown-editor" : `/${locale}/tools/markdown-editor` },
  ];

  const seoContent = [
    locale === "ar"
      ? "أداة مزيل الصمت من الفيديو مجانية بالكامل — احذف فترات الصمت من الفيديوهات والحلقات والمحاضرات بسهولة. معالجة محلية 100% بدون رفع ملفات، ونتيجة MP4 بجودة عالية."
      : locale === "tr"
        ? "Ücretsiz Video Sessizlik Giderici — videolardan, bölümlerden ve derslerden sessiz bölümleri kolayca kaldırın. %100 yerel işlem, dosya yükleme yok, yüksek kaliteli MP4 çıktısı."
        : locale === "id"
          ? "Penghapus Keheningan Video gratis — hapus bagian hening dari video, episode, dan kuliah dengan mudah. Pemrosesan 100% lokal, tanpa unggah, output MP4 berkualitas tinggi."
          : locale === "fr"
            ? "Suppresseur de Silence Vidéo gratuit — supprimez facilement les silences des vidéos, épisodes et cours. Traitement 100% local, aucun téléversement, sortie MP4 de haute qualité."
            : "Free Video Silence Remover — easily remove silent parts from videos, episodes and lectures. 100% local processing, no uploads, high-quality MP4 output.",
    locale === "ar"
      ? "ضبط دقيق: حساسية الصمت بالديسيبل، أقل مدة للصمت، هامش أمان حول الكلام، وضعان للحذف الكامل أو تقصير الصمت الطويل، ومعاينة موجة صوتية بالأجزاء المحذوفة قبل التصدير."
      : locale === "tr"
        ? "Hassas ayar: desibel cinsinden sessizlik eşiği, minimum sessizlik süresi, konuşma çevresinde güvenlik payı, tam kaldırma veya uzun sessizliği kısaltma modları ve dışa aktarmadan önce silinecek kısımları gösteren dalga biçimi önizlemesi."
        : locale === "id"
          ? "Pengaturan presisi: ambang keheningan dalam dB, durasi hening minimum, bantalan di sekitar ucapan, mode hapus penuh atau perpendek keheningan panjang, dan pratinjau gelombang dengan bagian yang akan dihapus sebelum ekspor."
          : locale === "fr"
            ? "Réglage précis : seuil de silence en dB, durée minimale de silence, marge autour de la parole, modes de suppression totale ou de raccourcissement des longs silences, et aperçu de la forme d'onde avec les parties à supprimer avant l'export."
            : "Precise controls: silence threshold in dB, minimum silence duration, padding around speech, full-removal or shorten modes, and a waveform preview showing what will be removed before you export.",
  ];

  const savedPct =
    analysis && analysis.originalDuration > 0
      ? Math.round((1 - analysis.processedDuration / analysis.originalDuration) * 100)
      : 0;

  return (
    <ToolPageSections slug="video-silence-remover" seoContent={seoContent} faqs={faqs} relatedTools={relatedTools} lang={locale}>
      <div className="max-w-[760px] mx-auto" dir={isRtl ? "rtl" : "ltr"}>
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
          <div className="text-center mb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold mb-1">{t.title}</h1>
            <p className="text-sm text-gray-500">{t.subtitle}</p>
          </div>

          {/* Upload */}
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0] || null)}
          />
          {!originalBuffer ? (
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center cursor-pointer hover:border-emerald-500 hover:bg-emerald-50/40 transition-all"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="text-4xl mb-3">🎬</div>
              <p className="font-bold text-gray-800 mb-1">{t.uploadLabel}</p>
              <p className="text-xs text-gray-400 mb-4">{t.uploadHint}</p>
              <button type="button" className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl border-none cursor-pointer shadow-sm transition-colors">
                {t.uploadBtn}
              </button>
              <p className="text-xs text-gray-400 mt-3">{t.dropHint}</p>
            </div>
          ) : (
            <div className="mb-5">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-gray-50 rounded-xl p-4 border border-gray-200">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-2xl">🎬</span>
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-gray-800 truncate">{fileName}</p>
                    <p className="text-xs text-gray-500">
                      {t.duration}: {formatDuration(originalBuffer.duration)} · {t.size}: {(fileSize / (1024 * 1024)).toFixed(2)} MB
                      {videoMeta ? ` · ${t.resolution}: ${videoMeta.width}×${videoMeta.height}` : ""}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 text-xs font-bold rounded-xl border border-gray-300 bg-white text-gray-700 cursor-pointer hover:border-emerald-500 hover:text-emerald-600 transition-colors"
                >
                  {locale === "ar" ? "تغيير الملف" : locale === "tr" ? "Dosyayı değiştir" : locale === "id" ? "Ganti file" : locale === "fr" ? "Changer le fichier" : "Change file"}
                </button>
              </div>

              {/* Video preview */}
              <div className="mt-3 rounded-xl overflow-hidden border border-gray-200 bg-black">
                <video ref={videoRef} src={originalUrl} controls playsInline className="w-full max-h-[320px] bg-black" />
              </div>
              <button
                onClick={togglePreview}
                className="mt-2 px-4 py-2 text-xs font-bold rounded-xl border border-gray-300 bg-white text-gray-700 cursor-pointer hover:border-emerald-500 hover:text-emerald-600 transition-colors"
              >
                {previewPlaying ? t.previewPause : t.previewPlay}
              </button>

              {!useWebCodecs && (
                <p className="mt-2 text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-3 font-bold">⚠️ {t.webcodecsNote}</p>
              )}
            </div>
          )}

          {/* Settings */}
          <div className="rounded-2xl border border-gray-200 p-5 mb-5">
            <h2 className="font-extrabold text-gray-900 mb-4 text-base">{t.settings}</h2>

            {/* Threshold */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-1">
                <label className="text-sm font-bold text-gray-700">{t.threshold}</label>
                <span className="text-sm font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">{thresholdDb} dB</span>
              </div>
              <input type="range" min={-60} max={-20} step={1} value={thresholdDb} onChange={(e) => setThresholdDb(Number(e.target.value))} className="w-full accent-emerald-600" />
              <p className="text-xs text-gray-400 mt-1">{t.thresholdDesc}</p>
            </div>

            {/* Min silence */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-1">
                <label className="text-sm font-bold text-gray-700">{t.minSilence}</label>
                <span className="text-sm font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  {(minSilenceMs / 1000).toFixed(1)} {locale === "ar" ? "ثانية" : locale === "tr" ? "sn" : "s"}
                </span>
              </div>
              <input type="range" min={100} max={3000} step={100} value={minSilenceMs} onChange={(e) => setMinSilenceMs(Number(e.target.value))} className="w-full accent-emerald-600" />
              <p className="text-xs text-gray-400 mt-1">{t.minSilenceDesc}</p>
            </div>

            {/* Padding */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-1">
                <label className="text-sm font-bold text-gray-700">{t.padding}</label>
                <span className="text-sm font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">{paddingMs} ms</span>
              </div>
              <input type="range" min={0} max={500} step={10} value={paddingMs} onChange={(e) => setPaddingMs(Number(e.target.value))} className="w-full accent-emerald-600" />
              <p className="text-xs text-gray-400 mt-1">{t.paddingDesc}</p>
            </div>

            {/* Mode */}
            <div className="mb-4">
              <label className="text-sm font-bold text-gray-700 block mb-2">{t.mode}</label>
              <div className="grid sm:grid-cols-2 gap-2">
                <button
                  onClick={() => setMode("remove")}
                  className={`text-xs font-bold rounded-xl border-2 p-3 text-left transition-all cursor-pointer ${mode === "remove" ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-gray-700 border-gray-200 hover:border-emerald-400"}`}
                >
                  <div className="font-extrabold text-sm mb-0.5">✂️ {t.modeRemove}</div>
                  <div className={`text-[11px] ${mode === "remove" ? "text-emerald-100" : "text-gray-400"}`}>{t.modeRemoveDesc}</div>
                </button>
                <button
                  onClick={() => setMode("shorten")}
                  className={`text-xs font-bold rounded-xl border-2 p-3 text-left transition-all cursor-pointer ${mode === "shorten" ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-gray-700 border-gray-200 hover:border-emerald-400"}`}
                >
                  <div className="font-extrabold text-sm mb-0.5">⏳ {t.modeShorten}</div>
                  <div className={`text-[11px] ${mode === "shorten" ? "text-emerald-100" : "text-gray-400"}`}>{t.modeShortenDesc}</div>
                </button>
              </div>
              {mode === "shorten" && (
                <div className="flex flex-wrap items-center gap-2 mt-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
                  <span className="text-xs font-bold text-gray-600">{t.shortenThreshold}</span>
                  <select value={shortenThresholdMs} onChange={(e) => setShortenThresholdMs(Number(e.target.value))} className="px-2 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white outline-none">
                    {[2000, 3000, 4000, 5000, 8000, 10000].map((v) => (
                      <option key={v} value={v}>{v / 1000} {locale === "ar" ? "ثوانٍ" : "s"}</option>
                    ))}
                  </select>
                  <span className="text-xs font-bold text-gray-600">{t.shortenTo}</span>
                  <select value={shortenToMs} onChange={(e) => setShortenToMs(Number(e.target.value))} className="px-2 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white outline-none">
                    {[300, 500, 700, 1000, 1500].map((v) => (
                      <option key={v} value={v}>{v / 1000} {locale === "ar" ? "ثانية" : "s"}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Trim only */}
            <label className="flex items-start gap-3 cursor-pointer rounded-xl border border-gray-200 p-3 hover:border-emerald-400 transition-colors">
              <input type="checkbox" checked={trimOnly} onChange={(e) => setTrimOnly(e.target.checked)} className="mt-1 w-4 h-4 accent-emerald-600" />
              <span>
                <span className="block text-sm font-bold text-gray-800">🎬 {t.trimOnly}</span>
                <span className="block text-xs text-gray-400">{t.trimOnlyDesc}</span>
              </span>
            </label>
          </div>

          {/* Analyze */}
          <button
            onClick={runAnalysis}
            disabled={analyzing || !originalBuffer}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-extrabold rounded-xl border-none cursor-pointer shadow-md transition-colors"
          >
            {analyzing ? t.analyzing : t.analyze}
          </button>

          {error && <p className="text-xs text-red-600 mt-3 text-center font-bold">{error}</p>}

          {/* Preview */}
          {analysis && originalBuffer && (
            <div className="mt-5">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-extrabold text-gray-900 text-base">📊 {t.previewTitle}</h2>
                <span className="text-[11px] text-red-500 font-bold bg-red-50 px-2.5 py-1 rounded-full">● {t.previewHint}</span>
              </div>
              <div className="rounded-xl border border-gray-200 p-3 bg-gray-50">
                <canvas ref={canvasRef} className="w-full h-28 block" />
              </div>

              {/* Before / After stats */}
              <div className="grid grid-cols-3 gap-2 mt-3">
                <div className="bg-gray-50 rounded-xl p-3 text-center border border-gray-200">
                  <div className="text-[11px] text-gray-500 font-bold">{t.before}</div>
                  <div className="text-base font-extrabold text-gray-900">{formatDuration(analysis.originalDuration)}</div>
                </div>
                <div className="bg-emerald-50 rounded-xl p-3 text-center border border-emerald-200">
                  <div className="text-[11px] text-emerald-700 font-bold">{t.after}</div>
                  <div className="text-base font-extrabold text-emerald-700">{formatDuration(analysis.processedDuration)}</div>
                </div>
                <div className="bg-gold-50 rounded-xl p-3 text-center border border-amber-200" style={{ background: "#FBF3DF", borderColor: "#E6BE63" }}>
                  <div className="text-[11px] text-amber-700 font-bold">{t.saved}</div>
                  <div className="text-base font-extrabold text-amber-700">-{savedPct}%</div>
                </div>
              </div>

              <div className="text-center text-xs text-gray-400 mt-2">
                {t.removed}: {analysis.regions.length}{" "}
                {locale === "ar" ? "مقطع صمت" : locale === "tr" ? "sessizlik bölümü" : locale === "id" ? "segmen hening" : locale === "fr" ? "plages de silence" : "silence regions"}
              </div>

              {/* Export */}
              <button
                onClick={exportFile}
                disabled={exporting || !analysis}
                className="w-full mt-4 py-3.5 bg-gradient-to-l from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white font-extrabold rounded-xl border-none cursor-pointer shadow-md transition-colors disabled:opacity-40"
              >
                {exporting ? t.exporting : exported ? `✅ ${t.exportDone}` : t.export}
              </button>

              {exporting && (
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs font-bold text-gray-600 mb-1">
                    <span>{t.progressLabel}…</span>
                    <span dir="ltr">{Math.round(progress * 100)}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-l from-amber-400 to-emerald-600 transition-all duration-200"
                      style={{ width: `${Math.max(3, Math.round(progress * 100))}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </ToolPageSections>
  );
}
