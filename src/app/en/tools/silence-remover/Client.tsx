"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import ToolPageSections from "@/app/components/ToolPageSections";
import {
  processAudio,
  encodeWav,
  encodeMp3,
  formatDuration,
  detectSilence,
  type AnalysisResult,
} from "@/app/lib/silence-remover/engine";

type Locale = "ar" | "en" | "tr" | "id" | "fr";

// ===== Localization =====
const T: Record<Locale, any> = {
  ar: {
    title: "🔇 مزيل الصمت من الصوت",
    subtitle: "احذف الصمت من التسجيلات والبودكاست والمقابلات — بدون تقطيع الكلام",
    uploadLabel: "ارفع ملف صوتي",
    uploadHint: "MP3, WAV, M4A, OGG, FLAC — الملف لا يغادر جهازك أبداً",
    uploadBtn: "اختر ملف الصوت",
    dropHint: "أو اسحب الملف هنا",
    loaded: "تم تحميل الملف",
    duration: "المدة",
    size: "الحجم",
    settings: "⚙️ الإعدادات",
    threshold: "حساسية الصمت (عتبة dB)",
    thresholdDesc: "أي مستوى أقل من هذه العتبة يعتبر صمتاً — عتبة أقل تعني كشف صمت أعمق",
    minSilence: "أقل مدة صمت تُحذف",
    minSilenceDesc: "الصمت الأقصر من هذه المدة يُترك — حتى لا تتقطع السكتات الطبيعية بين الكلمات",
    padding: "هامش الأمان حول الكلام",
    paddingDesc: "كم يبقى قبل وبعد كل مقطع كلام حتى لا يُقص أول أو آخر حرف بالخطأ",
    mode: "الوضع",
    modeRemove: "حذف الصمت بالكامل",
    modeRemoveDesc: "يحذف كل فترات الصمت — التسجيل يصبح متلاصقاً",
    modeShorten: "تقصير الصمت الطويل فقط",
    modeShortenDesc: "الصمت الأطول من حد معين يُقصَّر إلى مدة قصيرة ثابتة — يحافظ على إيقاع طبيعي",
    shortenThreshold: "الصمت الأطول من",
    shortenTo: "يُقصَّر إلى",
    trimOnly: "حذف صمت البداية والنهاية فقط (trim)",
    trimOnlyDesc: "إزالة الصمت من أول وآخر الملف بدون لمس الكلام في المنتصف",
    outputFormat: "صيغة الإخراج",
    fmtOriginal: "نفس صيغة الملف الأصلي",
    fmtMp3: "MP3",
    fmtWav: "WAV",
    analyze: "🔍 معاينة وتحليل",
    analyzing: "جارٍ التحليل…",
    previewTitle: "📊 المعاينة",
    previewHint: "الأجزاء الحمراء سيتم حذفها",
    before: "قبل",
    after: "بعد",
    removed: "سيتم حذف",
    saved: "توفير",
    playOriginal: "▶️ تشغيل الأصلي",
    playResult: "▶️ تشغيل النتيجة",
    stop: "⏹️ إيقاف",
    export: "📥 تصدير الملف",
    exporting: "جارٍ التصدير…",
    exportDone: "تم التصدير!",
    errorNoFile: "من فضلك اختر ملفاً أولاً",
    errorDecode: "تعذّر قراءة الملف الصوتي — تأكد أنه بصيغة مدعومة",
    errorProcess: "حدث خطأ أثناء المعالجة",
    faqs: [],
    related: [],
    seo: [],
  },
  en: {
    title: "🔇 Silence Remover",
    subtitle: "Remove silence from recordings, podcasts and interviews — without clipping words",
    uploadLabel: "Upload an audio file",
    uploadHint: "MP3, WAV, M4A, OGG, FLAC — the file never leaves your device",
    uploadBtn: "Choose audio file",
    dropHint: "or drop the file here",
    loaded: "File loaded",
    duration: "Duration",
    size: "Size",
    settings: "⚙️ Settings",
    threshold: "Silence threshold (dB)",
    thresholdDesc: "Audio below this level is treated as silence — lower means deeper silence detection",
    minSilence: "Minimum silence to remove",
    minSilenceDesc: "Shorter silences are kept — so natural pauses between words are never clipped",
    padding: "Safety padding around speech",
    paddingDesc: "How much to keep before/after each speech segment so first/last letters are never cut",
    mode: "Mode",
    modeRemove: "Remove silence completely",
    modeRemoveDesc: "Removes all silence — the recording becomes tightly packed",
    modeShorten: "Only shorten long silences",
    modeShortenDesc: "Silences longer than a limit are shortened to a fixed short duration — keeps natural rhythm",
    shortenThreshold: "Silence longer than",
    shortenTo: "is shortened to",
    trimOnly: "Trim start/end silence only",
    trimOnlyDesc: "Remove silence from the beginning and end without touching the middle speech",
    outputFormat: "Output format",
    fmtOriginal: "Same as original file",
    fmtMp3: "MP3",
    fmtWav: "WAV",
    analyze: "🔍 Analyze & Preview",
    analyzing: "Analyzing…",
    previewTitle: "📊 Preview",
    previewHint: "Red parts will be removed",
    before: "Before",
    after: "After",
    removed: "Will remove",
    saved: "Saved",
    playOriginal: "▶️ Play original",
    playResult: "▶️ Play result",
    stop: "⏹️ Stop",
    export: "📥 Export file",
    exporting: "Exporting…",
    exportDone: "Exported!",
    errorNoFile: "Please choose a file first",
    errorDecode: "Could not read the audio file — make sure it's a supported format",
    errorProcess: "An error occurred while processing",
    faqs: [],
    related: [],
    seo: [],
  },
  tr: {
    title: "🔇 Sessizlik Giderici",
    subtitle: "Kayıtlardan, podcast'lerden ve röportajlardan sessizliği kaldırın — kelimeleri kesmeden",
    uploadLabel: "Bir ses dosyası yükleyin",
    uploadHint: "MP3, WAV, M4A, OGG, FLAC — dosya cihazınızdan asla çıkmaz",
    uploadBtn: "Ses dosyası seç",
    dropHint: "veya dosyayı buraya bırakın",
    loaded: "Dosya yüklendi",
    duration: "Süre",
    size: "Boyut",
    settings: "⚙️ Ayarlar",
    threshold: "Sessizlik eşiği (dB)",
    thresholdDesc: "Bu seviyenin altı sessizlik sayılır — düşük değer daha derin sessizlik algılar",
    minSilence: "Kaldırılacak en kısa sessizlik",
    minSilenceDesc: "Daha kısa sessizlikler korunur — kelimeler arası doğal duraklar asla kesilmez",
    padding: "Konuşma çevresinde güvenlik payı",
    paddingDesc: "Her konuşma bölümünün öncesi/sonrası ne kadar kalsın — ilk/son harfler asla kesilmez",
    mode: "Mod",
    modeRemove: "Sessizliği tamamen kaldır",
    modeRemoveDesc: "Tüm sessizlikleri kaldırır — kayıt sıkışık hale gelir",
    modeShorten: "Sadece uzun sessizlikleri kısalt",
    modeShortenDesc: "Limitten uzun sessizlikler sabit kısa süreye indirilir — doğal ritim korunur",
    shortenThreshold: "Şundan uzun sessizlik",
    shortenTo: "şuna kısaltılır",
    trimOnly: "Sadece baş/son sessizliği al (trim)",
    trimOnlyDesc: "Ortadaki konuşmaya dokunmadan baştan ve sondan sessizliği kaldırır",
    outputFormat: "Çıktı formatı",
    fmtOriginal: "Orijinal dosya ile aynı",
    fmtMp3: "MP3",
    fmtWav: "WAV",
    analyze: "🔍 Analiz ve Önizleme",
    analyzing: "Analiz ediliyor…",
    previewTitle: "📊 Önizleme",
    previewHint: "Kırmızı kısımlar kaldırılacak",
    before: "Önce",
    after: "Sonra",
    removed: "Kaldırılacak",
    saved: "Kazanç",
    playOriginal: "▶️ Orijinali çal",
    playResult: "▶️ Sonucu çal",
    stop: "⏹️ Durdur",
    export: "📥 Dosyayı dışa aktar",
    exporting: "Dışa aktarılıyor…",
    exportDone: "Dışa aktarıldı!",
    errorNoFile: "Lütfen önce bir dosya seçin",
    errorDecode: "Ses dosyası okunamadı — desteklenen bir format olduğundan emin olun",
    errorProcess: "İşleme sırasında bir hata oluştu",
    faqs: [],
    related: [],
    seo: [],
  },
  id: {
    title: "🔇 Penghapus Keheningan",
    subtitle: "Hapus keheningan dari rekaman, podcast, dan wawancara — tanpa memotong kata",
    uploadLabel: "Unggah file audio",
    uploadHint: "MP3, WAV, M4A, OGG, FLAC — file tidak pernah meninggalkan perangkat Anda",
    uploadBtn: "Pilih file audio",
    dropHint: "atau seret file ke sini",
    loaded: "File dimuat",
    duration: "Durasi",
    size: "Ukuran",
    settings: "⚙️ Pengaturan",
    threshold: "Ambang keheningan (dB)",
    thresholdDesc: "Audio di bawah level ini dianggap hening — lebih rendah berarti deteksi lebih dalam",
    minSilence: "Keheningan minimum yang dihapus",
    minSilenceDesc: "Keheningan lebih pendek dipertahankan — jeda alami antar kata tidak terpotong",
    padding: "Bantalan pengaman di sekitar ucapan",
    paddingDesc: "Berapa yang dipertahankan sebelum/sesudah segmen ucapan agar huruf awal/akhir tidak terpotong",
    mode: "Mode",
    modeRemove: "Hapus keheningan sepenuhnya",
    modeRemoveDesc: "Menghapus semua keheningan — rekaman menjadi rapat",
    modeShorten: "Hanya perpendek keheningan panjang",
    modeShortenDesc: "Keheningan lebih lama dari batas dipersingkat ke durasi tetap — ritme alami terjaga",
    shortenThreshold: "Keheningan lebih lama dari",
    shortenTo: "dipendekkan menjadi",
    trimOnly: "Potong keheningan awal/akhir saja",
    trimOnlyDesc: "Hapus keheningan dari awal dan akhir tanpa menyentuh ucapan di tengah",
    outputFormat: "Format keluaran",
    fmtOriginal: "Sama seperti file asli",
    fmtMp3: "MP3",
    fmtWav: "WAV",
    analyze: "🔍 Analisis & Pratinjau",
    analyzing: "Menganalisis…",
    previewTitle: "📊 Pratinjau",
    previewHint: "Bagian merah akan dihapus",
    before: "Sebelum",
    after: "Sesudah",
    removed: "Akan dihapus",
    saved: "Hemat",
    playOriginal: "▶️ Putar asli",
    playResult: "▶️ Putar hasil",
    stop: "⏹️ Berhenti",
    export: "📥 Ekspor file",
    exporting: "Mengekspor…",
    exportDone: "Diekspor!",
    errorNoFile: "Silakan pilih file terlebih dahulu",
    errorDecode: "Tidak dapat membaca file audio — pastikan formatnya didukung",
    errorProcess: "Terjadi kesalahan saat memproses",
    faqs: [],
    related: [],
    seo: [],
  },
  fr: {
    title: "🔇 Suppresseur de Silence",
    subtitle: "Supprimez le silence des enregistrements, podcasts et interviews — sans couper les mots",
    uploadLabel: "Téléversez un fichier audio",
    uploadHint: "MP3, WAV, M4A, OGG, FLAC — le fichier ne quitte jamais votre appareil",
    uploadBtn: "Choisir un fichier audio",
    dropHint: "ou déposez le fichier ici",
    loaded: "Fichier chargé",
    duration: "Durée",
    size: "Taille",
    settings: "⚙️ Paramètres",
    threshold: "Seuil de silence (dB)",
    thresholdDesc: "L'audio sous ce niveau est considéré comme silence — plus bas = détection plus profonde",
    minSilence: "Silence minimum à supprimer",
    minSilenceDesc: "Les silences plus courts sont conservés — les pauses naturelles entre mots ne sont jamais coupées",
    padding: "Marge de sécurité autour de la parole",
    paddingDesc: "Combien garder avant/après chaque segment de parole pour ne jamais couper les premières/dernières lettres",
    mode: "Mode",
    modeRemove: "Supprimer tout le silence",
    modeRemoveDesc: "Supprime tous les silences — l'enregistrement devient compact",
    modeShorten: "Raccourcir uniquement les longs silences",
    modeShortenDesc: "Les silences plus longs qu'une limite sont raccourcis à une durée fixe — le rythme naturel est préservé",
    shortenThreshold: "Silence plus long que",
    shortenTo: "est raccourci à",
    trimOnly: "Rogner le silence début/fin uniquement",
    trimOnlyDesc: "Supprime le silence au début et à la fin sans toucher la parole au milieu",
    outputFormat: "Format de sortie",
    fmtOriginal: "Identique au fichier original",
    fmtMp3: "MP3",
    fmtWav: "WAV",
    analyze: "🔍 Analyser et Aperçu",
    analyzing: "Analyse en cours…",
    previewTitle: "📊 Aperçu",
    previewHint: "Les parties rouges seront supprimées",
    before: "Avant",
    after: "Après",
    removed: "Supprimera",
    saved: "Gain",
    playOriginal: "▶️ Écouter l'original",
    playResult: "▶️ Écouter le résultat",
    stop: "⏹️ Arrêter",
    export: "📥 Exporter le fichier",
    exporting: "Exportation…",
    exportDone: "Exporté !",
    errorNoFile: "Veuillez d'abord choisir un fichier",
    errorDecode: "Impossible de lire le fichier audio — vérifiez qu'il s'agit d'un format pris en charge",
    errorProcess: "Une erreur s'est produite lors du traitement",
    faqs: [],
    related: [],
    seo: [],
  },
};

export default function SilenceRemoverClient({ locale = "ar" }: { locale?: Locale }) {
  const t = T[locale] || T.ar;
  const isRtl = locale === "ar";

  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(0);
  const [originalBuffer, setOriginalBuffer] = useState<AudioBuffer | null>(null);
  const [originalUrl, setOriginalUrl] = useState("");
  const [resultUrl, setResultUrl] = useState("");
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [resultBuffer, setResultBuffer] = useState<AudioBuffer | null>(null);

  const [thresholdDb, setThresholdDb] = useState(-40);
  const [minSilenceMs, setMinSilenceMs] = useState(500);
  const [paddingMs, setPaddingMs] = useState(150);
  const [mode, setMode] = useState<"remove" | "shorten">("remove");
  const [shortenThresholdMs, setShortenThresholdMs] = useState(3000);
  const [shortenToMs, setShortenToMs] = useState(1000);
  const [trimOnly, setTrimOnly] = useState(false);
  const [outputFormat, setOutputFormat] = useState<"original" | "mp3" | "wav">("original");

  const [analyzing, setAnalyzing] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exported, setExported] = useState(false);
  const [error, setError] = useState("");
  const [playing, setPlaying] = useState<"original" | "result" | null>(null);

  const originalExt = fileName.includes(".")
    ? fileName.split(".").pop()!.toLowerCase()
    : "wav";

  const stopPlayback = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setPlaying(null);
  }, []);

  useEffect(() => () => { stopPlayback(); }, [stopPlayback]);

  const handleFile = useCallback(async (file: File | null) => {
    if (!file) return;
    setError("");
    setExported(false);
    setAnalysis(null);
    setResultBuffer(null);
    setResultUrl("");
    stopPlayback();
    setFileName(file.name);
    setFileSize(file.size);

    const url = URL.createObjectURL(file);
    setOriginalUrl(url);

    try {
      const arrayBuf = await file.arrayBuffer();
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const buffer = await ctx.decodeAudioData(arrayBuf);
      setOriginalBuffer(buffer);
    } catch {
      setError(t.errorDecode);
      setOriginalBuffer(null);
    }
  }, [t.errorDecode, stopPlayback]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0] || null;
    handleFile(file);
  }, [handleFile]);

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

    // Base waveform (emerald)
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

    // Red removal zones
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
      // Small yield so the spinner paints
      await new Promise((r) => setTimeout(r, 50));
      const { result, analysis: a } = processAudio(originalBuffer, {
        thresholdDb,
        minSilenceMs,
        paddingMs,
        mode,
        shortenThresholdMs,
        shortenToMs,
        trimOnly,
      });
      setAnalysis(a);
      setResultBuffer(result);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
      const buf = new ArrayBuffer(result.length * result.numberOfChannels * 2);
      // Create a Blob-backed URL via WAV for preview playback
      const previewBlob = encodeWav(result);
      const url = URL.createObjectURL(previewBlob);
      setResultUrl(url);
      setResultBuffer(result);
      // keep buf unused — encoded via encodeWav above
      void buf;
    } catch {
      setError(t.errorProcess);
    } finally {
      setAnalyzing(false);
    }
  }, [originalBuffer, thresholdDb, minSilenceMs, paddingMs, mode, shortenThresholdMs, shortenToMs, trimOnly, resultUrl, t]);

  const play = useCallback((which: "original" | "result") => {
    stopPlayback();
    if (which === "result" && !resultUrl) return;
    if (which === "original" && !originalUrl) return;
    const audio = new Audio(which === "result" ? resultUrl : originalUrl);
    audioRef.current = audio;
    setPlaying(which);
    audio.onended = () => { setPlaying(null); audioRef.current = null; };
    audio.play().catch(() => setPlaying(null));
  }, [originalUrl, resultUrl, stopPlayback]);

  const exportFile = useCallback(async () => {
    if (!resultBuffer) {
      setError(t.errorNoFile);
      return;
    }
    setError("");
    setExporting(true);
    setExported(false);
    try {
      let blob: Blob;
      let ext: string;
      const fmt = outputFormat === "original" ? originalExt : outputFormat;
      if (fmt === "mp3") {
        blob = await encodeMp3(resultBuffer, 128);
        ext = "mp3";
      } else {
        blob = encodeWav(resultBuffer);
        ext = "wav";
      }
      const base = fileName.replace(/\.[^.]+$/, "");
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${base}_no-silence.${ext}`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      setExported(true);
    } catch (e) {
      console.error("[silence-remover] export error:", e);
      setError(t.errorProcess);
    } finally {
      setExporting(false);
    }
  }, [resultBuffer, outputFormat, originalExt, fileName, t]);

  const faqs = [
    {
      question: locale === "ar" ? "ما هي أداة مزيل الصمت؟" : locale === "tr" ? "Sessizlik Giderici nedir?" : locale === "id" ? "Apa itu Penghapus Keheningan?" : locale === "fr" ? "Qu'est-ce que le Suppresseur de Silence ?" : "What is a Silence Remover?",
      answer: locale === "ar" ? "مزيل الصمت أداة مجانية تكتشف فترات الصمت في ملف صوتي وتحذفها أو تقصّرها تلقائياً — مثالية للبودكاست والمقابلات ومحاضرات الفيديو." : locale === "tr" ? "Sessizlik Giderici, ses dosyasındaki sessiz bölümleri algılayıp otomatik olarak kaldıran veya kısaltan ücretsiz bir araçtır — podcast'ler, röportajlar ve video dersler için idealdir." : locale === "id" ? "Penghapus Keheningan adalah alat gratis yang mendeteksi bagian hening dalam file audio dan menghapus atau mempersingkatnya secara otomatis — ideal untuk podcast, wawancara, dan kuliah video." : locale === "fr" ? "Le Suppresseur de Silence est un outil gratuit qui détecte les périodes de silence dans un fichier audio et les supprime ou les raccourcit automatiquement — idéal pour les podcasts, interviews et cours vidéo." : "A Silence Remover is a free tool that detects silent periods in an audio file and automatically removes or shortens them — ideal for podcasts, interviews, and video lectures.",
    },
    {
      question: locale === "ar" ? "هل ملفاتي الصوتية آمنة؟" : locale === "tr" ? "Ses dosyalarım güvende mi?" : locale === "id" ? "Apakah file audio saya aman?" : locale === "fr" ? "Mes fichiers audio sont-ils sûrs ?" : "Are my audio files safe?",
      answer: locale === "ar" ? "نعم — كل المعالجة تتم داخل متصفحك. ملفك الصوتي لا يُرفع إلى أي سيرفر ولا يغادر جهازك أبداً." : locale === "tr" ? "Evet — tüm işlem tarayıcınızda gerçekleşir. Ses dosyanız hiçbir sunucuya yüklenmez ve cihazınızdan asla çıkmaz." : locale === "id" ? "Ya — semua pemrosesan terjadi di browser Anda. File audio Anda tidak pernah diunggah ke server mana pun." : locale === "fr" ? "Oui — tout le traitement se fait dans votre navigateur. Votre fichier audio n'est jamais téléversé vers un serveur." : "Yes — all processing happens in your browser. Your audio file is never uploaded to any server.",
    },
    {
      question: locale === "ar" ? "ما الفرق بين الحذف الكامل والتقصير؟" : locale === "tr" ? "Tamamen kaldırma ile kısaltma arasındaki fark nedir?" : locale === "id" ? "Apa perbedaan antara penghapusan penuh dan pemendekan?" : locale === "fr" ? "Quelle est la différence entre suppression totale et raccourcissement ?" : "What's the difference between full removal and shortening?",
      answer: locale === "ar" ? "الحذف الكامل يلصق مقاطع الكلام ببعضها مباشرة، بينما التقصير يحوّل الصمت الطويل إلى صمت قصير ثابت — مفيد للبودكاست للحفاظ على إيقاع طبيعي." : locale === "tr" ? "Tamamen kaldırma konuşma bölümlerini birbirine yapıştırır; kısaltma ise uzun sessizliği sabit kısa bir sessizliğe çevirir — doğal ritim için podcast'lerde idealdir." : locale === "id" ? "Penghapusan penuh merekatkan segmen ucapan; pemendekan mengubah keheningan panjang menjadi hening pendek tetap — ideal untuk podcast agar ritme tetap alami." : locale === "fr" ? "La suppression totale colle les segments de parole ; le raccourcissement transforme les longs silences en un court silence fixe — idéal pour les podcasts afin de garder un rythme naturel." : "Full removal glues speech segments together; shortening turns long silences into a fixed short silence — ideal for podcasts to keep a natural rhythm.",
    },
    {
      question: locale === "ar" ? "ما هي حساسية الصمت المناسبة؟" : locale === "tr" ? "Doğru sessizlik eşiği nedir?" : locale === "id" ? "Berapa ambang keheningan yang tepat?" : locale === "fr" ? "Quel seuil de silence choisir ?" : "What silence threshold should I use?",
      answer: locale === "ar" ? "-40dB جيد للتسجيلات النظيفة. إذا كان التسجيل فيه ضوضاء خلفية، ارفع العتبة إلى -35dB أو -30dB. جرّب المعاينة وشاهد المناطق الحمراء قبل التصدير." : locale === "tr" ? "-40dB temiz kayıtlar için iyidir. Arka plan gürültüsü varsa eşiği -35dB veya -30dB'ye yükseltin. Dışa aktarmadan önce önizlemeyi deneyin ve kırmızı bölgeleri izleyin." : locale === "id" ? "-40dB bagus untuk rekaman bersih. Jika ada noise latar, naikkan ambang ke -35dB atau -30dB. Coba pratinjau dan lihat area merah sebelum ekspor." : locale === "fr" ? "-40dB est bon pour les enregistrements propres. S'il y a du bruit de fond, montez le seuil à -35dB ou -30dB. Essayez l'aperçu et regardez les zones rouges avant l'export." : "-40dB is good for clean recordings. If there's background noise, raise the threshold to -35dB or -30dB. Try the preview and watch the red zones before exporting.",
    },
    {
      question: locale === "ar" ? "ما هي الصيغ المدعومة؟" : locale === "tr" ? "Hangi formatlar destekleniyor?" : locale === "id" ? "Format apa yang didukung?" : locale === "fr" ? "Quels formats sont pris en charge ?" : "What formats are supported?",
      answer: locale === "ar" ? "يمكنك رفع MP3 وWAV وM4A وOGG وFLAC. التصدير يدعم WAV وMP3 أو نفس صيغة الملف الأصلي." : locale === "tr" ? "MP3, WAV, M4A, OGG ve FLAC yükleyebilirsiniz. Dışa aktarma WAV ve MP3 veya orijinal formatı destekler." : locale === "id" ? "Anda dapat mengunggah MP3, WAV, M4A, OGG, dan FLAC. Ekspor mendukung WAV dan MP3 atau format asli." : locale === "fr" ? "Vous pouvez téléverser MP3, WAV, M4A, OGG et FLAC. L'export prend en charge WAV, MP3 ou le format original." : "You can upload MP3, WAV, M4A, OGG and FLAC. Export supports WAV and MP3, or the original file format.",
    },
    {
      question: locale === "ar" ? "هل تعمل الأداة على الجوال؟" : locale === "tr" ? "Araç mobilde çalışıyor mu?" : locale === "id" ? "Apakah alat ini berfungsi di ponsel?" : locale === "fr" ? "L'outil fonctionne-t-il sur mobile ?" : "Does the tool work on mobile?",
      answer: locale === "ar" ? "نعم — تعمل على جميع الأجهزة. المعالجة تتم محلياً فلا تحتاج اتصالاً سريعاً أو رفع ملفات." : locale === "tr" ? "Evet — tüm cihazlarda çalışır. İşlem yerel olduğundan hızlı bağlantı veya dosya yükleme gerektirmez." : locale === "id" ? "Ya — berfungsi di semua perangkat. Pemrosesan lokal, tidak butuh koneksi cepat atau unggah." : locale === "fr" ? "Oui — fonctionne sur tous les appareils. Le traitement est local, aucune connexion rapide ou téléversement requis." : "Yes — it works on all devices. Processing is local, so no fast connection or upload needed.",
    },
  ];

  const relatedTools = [
    { title: locale === "ar" ? "تحويل PDF إلى Word" : locale === "tr" ? "PDF'den Word'e" : locale === "id" ? "PDF ke Word" : locale === "fr" ? "PDF vers Word" : "PDF to Word", icon: "📄", href: locale === "ar" ? "/tools/pdf-to-word" : `/${locale}/tools/pdf-to-word` },
    { title: locale === "ar" ? "استخراج النص من الصور" : locale === "tr" ? "Görselden Metin" : locale === "id" ? "Gambar ke Teks" : locale === "fr" ? "Image vers Texte" : "Image to Text", icon: "👁️", href: locale === "ar" ? "/tools/image-to-text" : `/${locale}/tools/image-to-text` },
    { title: locale === "ar" ? "مولد QR Code" : locale === "tr" ? "QR Kod Oluşturucu" : locale === "id" ? "Generator QR Code" : locale === "fr" ? "Générateur de QR Code" : "QR Code Generator", icon: "🔳", href: locale === "ar" ? "/tools/qr-generator" : `/${locale}/tools/qr-generator` },
    { title: locale === "ar" ? "محوّل الألوان" : locale === "tr" ? "Renk Dönüştürücü" : locale === "id" ? "Konverter Warna" : locale === "fr" ? "Convertisseur de Couleurs" : "Color Converter", icon: "🎨", href: locale === "ar" ? "/tools/color-converter" : `/${locale}/tools/color-converter` },
    { title: locale === "ar" ? "حاسبة المدة بين تاريخين" : locale === "tr" ? "Tarih Farkı" : locale === "id" ? "Durasi Tanggal" : locale === "fr" ? "Durée entre Dates" : "Date Duration", icon: "📆", href: locale === "ar" ? "/tools/date-duration" : `/${locale}/tools/date-duration` },
    { title: locale === "ar" ? "ساعة إيقاف + مؤقت" : locale === "tr" ? "Kronometre" : locale === "id" ? "Stopwatch" : locale === "fr" ? "Chronomètre" : "Stopwatch", icon: "⏱️", href: locale === "ar" ? "/tools/stopwatch" : `/${locale}/tools/stopwatch` },
  ];

  const seoContent = [
    locale === "ar"
      ? "أداة مزيل الصمت من الصوت مجانية بالكامل — احذف فترات الصمت من البودكاست والمقابلات والمحاضرات بسهولة. معالجة محلية 100% بدون رفع ملفات."
      : locale === "tr"
        ? "Ücretsiz Sessizlik Giderici — podcast'lerden, röportajlardan ve derslerden sessiz bölümleri kolayca kaldırın. %100 yerel işlem, dosya yükleme yok."
        : locale === "id"
          ? "Penghapus Keheningan gratis — hapus bagian hening dari podcast, wawancara, dan kuliah dengan mudah. Pemrosesan 100% lokal, tanpa unggah."
          : locale === "fr"
            ? "Suppresseur de Silence gratuit — supprimez facilement les silences des podcasts, interviews et cours. Traitement 100% local, aucun téléversement."
            : "Free Silence Remover — easily remove silent parts from podcasts, interviews and lectures. 100% local processing, no uploads.",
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

  const savedPct = analysis && analysis.originalDuration > 0
    ? Math.round((1 - analysis.processedDuration / analysis.originalDuration) * 100)
    : 0;

  return (
    <ToolPageSections slug="silence-remover" seoContent={seoContent} faqs={faqs} relatedTools={relatedTools} lang={locale}>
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
            accept="audio/*"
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
              <div className="text-4xl mb-3">🎧</div>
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
                  <span className="text-2xl">🎧</span>
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-gray-800 truncate">{fileName}</p>
                    <p className="text-xs text-gray-500">{t.duration}: {formatDuration(originalBuffer.duration)} · {t.size}: {(fileSize / (1024 * 1024)).toFixed(2)} MB</p>
                  </div>
                </div>
                <button onClick={() => fileInputRef.current?.click()} className="px-4 py-2 text-xs font-bold rounded-xl border border-gray-300 bg-white text-gray-700 cursor-pointer hover:border-emerald-500 hover:text-emerald-600 transition-colors">
                  {locale === "ar" ? "تغيير الملف" : locale === "tr" ? "Dosyayı değiştir" : locale === "id" ? "Ganti file" : locale === "fr" ? "Changer le fichier" : "Change file"}
                </button>
              </div>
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
              <input type="range" min={-60} max={-20} step={1} value={thresholdDb}
                onChange={(e) => setThresholdDb(Number(e.target.value))}
                className="w-full accent-emerald-600" />
              <p className="text-xs text-gray-400 mt-1">{t.thresholdDesc}</p>
            </div>

            {/* Min silence */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-1">
                <label className="text-sm font-bold text-gray-700">{t.minSilence}</label>
                <span className="text-sm font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">{(minSilenceMs / 1000).toFixed(1)} {locale === "ar" ? "ثانية" : locale === "tr" ? "sn" : locale === "fr" ? "s" : "s"}</span>
              </div>
              <input type="range" min={100} max={3000} step={100} value={minSilenceMs}
                onChange={(e) => setMinSilenceMs(Number(e.target.value))}
                className="w-full accent-emerald-600" />
              <p className="text-xs text-gray-400 mt-1">{t.minSilenceDesc}</p>
            </div>

            {/* Padding */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-1">
                <label className="text-sm font-bold text-gray-700">{t.padding}</label>
                <span className="text-sm font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">{paddingMs} ms</span>
              </div>
              <input type="range" min={0} max={500} step={10} value={paddingMs}
                onChange={(e) => setPaddingMs(Number(e.target.value))}
                className="w-full accent-emerald-600" />
              <p className="text-xs text-gray-400 mt-1">{t.paddingDesc}</p>
            </div>

            {/* Mode */}
            <div className="mb-4">
              <label className="text-sm font-bold text-gray-700 block mb-2">{t.mode}</label>
              <div className="grid sm:grid-cols-2 gap-2">
                <button onClick={() => setMode("remove")}
                  className={`text-xs font-bold rounded-xl border-2 p-3 text-left transition-all cursor-pointer ${mode === "remove" ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-gray-700 border-gray-200 hover:border-emerald-400"}`}>
                  <div className="font-extrabold text-sm mb-0.5">✂️ {t.modeRemove}</div>
                  <div className={`text-[11px] ${mode === "remove" ? "text-emerald-100" : "text-gray-400"}`}>{t.modeRemoveDesc}</div>
                </button>
                <button onClick={() => setMode("shorten")}
                  className={`text-xs font-bold rounded-xl border-2 p-3 text-left transition-all cursor-pointer ${mode === "shorten" ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-gray-700 border-gray-200 hover:border-emerald-400"}`}>
                  <div className="font-extrabold text-sm mb-0.5">⏳ {t.modeShorten}</div>
                  <div className={`text-[11px] ${mode === "shorten" ? "text-emerald-100" : "text-gray-400"}`}>{t.modeShortenDesc}</div>
                </button>
              </div>
              {mode === "shorten" && (
                <div className="flex flex-wrap items-center gap-2 mt-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
                  <span className="text-xs font-bold text-gray-600">{t.shortenThreshold}</span>
                  <select value={shortenThresholdMs} onChange={(e) => setShortenThresholdMs(Number(e.target.value))}
                    className="px-2 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white outline-none">
                    {[2000, 3000, 4000, 5000, 8000, 10000].map((v) => (
                      <option key={v} value={v}>{v / 1000} {locale === "ar" ? "ثوانٍ" : "s"}</option>
                    ))}
                  </select>
                  <span className="text-xs font-bold text-gray-600">{t.shortenTo}</span>
                  <select value={shortenToMs} onChange={(e) => setShortenToMs(Number(e.target.value))}
                    className="px-2 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white outline-none">
                    {[300, 500, 700, 1000, 1500].map((v) => (
                      <option key={v} value={v}>{v / 1000} {locale === "ar" ? "ثانية" : "s"}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Trim only */}
            <label className="flex items-start gap-3 cursor-pointer rounded-xl border border-gray-200 p-3 hover:border-emerald-400 transition-colors">
              <input type="checkbox" checked={trimOnly} onChange={(e) => setTrimOnly(e.target.checked)}
                className="mt-1 w-4 h-4 accent-emerald-600" />
              <span>
                <span className="block text-sm font-bold text-gray-800">🎬 {t.trimOnly}</span>
                <span className="block text-xs text-gray-400">{t.trimOnlyDesc}</span>
              </span>
            </label>

            {/* Output format */}
            <div className="mt-4">
              <label className="text-sm font-bold text-gray-700 block mb-2">{t.outputFormat}</label>
              <div className="flex flex-wrap gap-2">
                {([
                  ["original", t.fmtOriginal],
                  ["mp3", t.fmtMp3],
                  ["wav", t.fmtWav],
                ] as const).map(([val, label]) => (
                  <button key={val} onClick={() => setOutputFormat(val)}
                    className={`px-4 py-2 text-xs font-bold rounded-xl border-2 transition-all cursor-pointer ${outputFormat === val ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-gray-700 border-gray-200 hover:border-emerald-400"}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Analyze */}
          <button onClick={runAnalysis} disabled={analyzing || !originalBuffer}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-extrabold rounded-xl border-none cursor-pointer shadow-md transition-colors">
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
                {t.removed}: {analysis.regions.length} {locale === "ar" ? "مقطع صمت" : locale === "tr" ? "sessizlik bölümü" : locale === "id" ? "segmen hening" : locale === "fr" ? "plages de silence" : "silence regions"}
              </div>

              {/* Playback */}
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                <button onClick={() => play("original")}
                  className={`px-4 py-2 text-xs font-bold rounded-xl border-2 transition-all cursor-pointer ${playing === "original" ? "bg-gray-800 text-white border-gray-800" : "bg-white text-gray-700 border-gray-300 hover:border-gray-500"}`}>
                  {playing === "original" ? t.stop : t.playOriginal}
                </button>
                <button onClick={() => play("result")}
                  className={`px-4 py-2 text-xs font-bold rounded-xl border-2 transition-all cursor-pointer ${playing === "result" ? "bg-emerald-700 text-white border-emerald-700" : "bg-white text-emerald-700 border-emerald-500 hover:bg-emerald-50"}`}>
                  {playing === "result" ? t.stop : t.playResult}
                </button>
              </div>

              {/* Export */}
              <button onClick={exportFile} disabled={exporting || !resultBuffer}
                className="w-full mt-4 py-3.5 bg-gradient-to-l from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white font-extrabold rounded-xl border-none cursor-pointer shadow-md transition-colors disabled:opacity-40">
                {exporting ? t.exporting : exported ? `✅ ${t.exportDone}` : t.export}
              </button>
            </div>
          )}
        </div>
      </div>
    </ToolPageSections>
  );
}
