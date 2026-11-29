import type { StickerLocale } from "./types";

export const FAQS: Record<
  StickerLocale,
  { question: string; answer: string }[]
> = {
  ar: [
    {
      question: "هل ميزة ملصقات واتساب الصوتية متاحة لجميع المستخدمين الآن؟",
      answer:
        "بدأت الميزة بالوصول تدريجياً منذ نوفمبر 2026 على هواتف أندرويد ونسخ آيفون التجريبية. تتيح لك أداتنا تجهيز ملف MP4 بالمواصفات الرسمية مسبقاً، وعندما يتوفر تحديث واتساب لحسابك سيظهر لك زر «إضافة صوت» داخل محرر الملصقات. تأكد دائماً من تحديث تطبيق واتساب إلى آخر إصدار من Google Play أو App Store.",
    },
    {
      question: "هل يتم رفع صوري أو تسجيلاتي الصوتية إلى أي خادم خارجي؟",
      answer:
        "لا، جميع عمليات قص الصور، تسجيل الصوت، الدمج، وتصدير ملف MP4 تتم محلياً داخل متصفحك على جهازك فقط. لا نقوم برفع أو تخزين أي صورة أو مقطع صوتي، ولا نطلب إنشاء حساب.",
    },
    {
      question: "لماذا لا يعمل الصوت عند استلام الملصق في واتساب؟",
      answer:
        "يعود ذلك لأحد الأسباب التالية: الصوت لا يشتغل تلقائياً ويجب على المستلم الضغط على أيقونة السماعة فوق الملصق، أو أن هاتف المستلم في الوضع الصامت أو مستوى صوت الوسائط منخفض، أو أن أحد الطرفين يستخدم إصداراً قديماً من واتساب لا يدعم الملصقات الصوتية بعد.",
    },
    {
      question: "هل تعمل أداة صنع الملصق الصوتي على هواتف آيفون (iPhone)؟",
      answer:
        "نعم، يمكنك إنشاء وتحميل ملف MP4 أو تحميل الصورة (PNG) والصوت (WAV) مباشرة عبر متصفح Safari على آيفون. وإذا لم يدعم متصفحك تصدير الفيديو المباشر، يمكنك استخدام خيار «تحميل صورة PNG + تحميل الصوت WAV» كبديل جاهز.",
    },
    {
      question: "ما الفرق بين تحميل MP4 وتحميل PNG + WAV في الاستوديو؟",
      answer:
        "ملف MP4 يجمع الصورة والصوت في ملف واحد جاهز للاستيراد السريع عبر خيار «فيديو» في محرر ملصقات واتساب (بمدة تصل إلى 5 ثوانٍ). أما خيار PNG + WAV فيفصل الصورة عن الصوت، وهو مثالي كبديل في حال لم يدعم متصفحك تصدير MP4 أو إذا رغبت في استخدام صوت منفصل.",
    },
  ],
  en: [
    {
      question: "Are WhatsApp audio stickers available to everyone?",
      answer:
        "No. The feature started rolling out in November 2026 on Android and in iOS beta builds. This tool prepares an MP4 with the required format in advance; the Add sound button appears inside WhatsApp's sticker editor once the feature is enabled for your account. Keep WhatsApp updated from Google Play or the App Store.",
    },
    {
      question: "Does the tool upload my photo or voice recording?",
      answer:
        "No. Photo cropping, voice recording, merging, and MP4 export all happen locally in your browser on your device. We do not upload or store your images or recordings, and no account is required.",
    },
    {
      question: "Why is the sound not playing for the recipient?",
      answer:
        "Audio stickers do not autoplay; the recipient must tap the speaker icon on the sticker. Sound also stays muted when the phone is in silent mode or media volume is low, and both people need a WhatsApp version that supports the feature.",
    },
    {
      question: "Does it work on iPhone?",
      answer:
        "Yes, you can create and download the MP4 or download a PNG image plus WAV audio from Safari on iPhone. If your browser does not support direct MP4 export, use the PNG + WAV fallback.",
    },
    {
      question: "What is the difference between MP4 and PNG + WAV?",
      answer:
        "An MP4 combines the image and sound in one file ready for WhatsApp's sticker editor via the Video option, up to 5 seconds. PNG + WAV keeps them separate and is ideal when your browser cannot export MP4 or when you want to use a separate audio track.",
    },
  ],
};

export const HOW_TO_STEPS: Record<StickerLocale, { title: string; text: string }[]> = {
  ar: [
    {
      title: "اختر صورة أو قالباً جاهزاً",
      text: "ارفع صورة من هاتفك أو جهازك، أو اختر قالباً من المعرض الجاهز وعدّل النص الأساسي والفرعي عليه بحرية. يمكنك تكبير الصورة وتحريكها لضبط القص المثالي داخل إطار الملصق.",
    },
    {
      title: "أضف الصوت أو سجّل بصوتك",
      text: "سجّل مقطعاً صوتياً مباشراً عبر الميكروفون، أو ارفع ملف صوت جاهز من جهازك، أو اختر من بين المؤثرات الصوتية المدمجة (ضحكة، تصفيق، احتفال، جرس، نبض، وغيرها)، ثم حدّد مدة الملصق (3 أو 4 أو 5 ثوانٍ).",
    },
    {
      title: "حمّل ملف MP4 وأضفه إلى واتساب",
      text: "اضغط على «إنشاء ملصق MP4» لحفظ الملف في معرض الصور على هاتفك، ثم افتح أي محادثة في واتساب واضغط على أيقونة الملصقات، واختر «إنشاء ملصق» ثم «فيديو» وحدّد الملف، واضغط أيقونة الصوت واختر «الصوت الأصلي»، ثم احفظ الملصق وأرسله.",
    },
  ],
  en: [
    {
      title: "Pick a photo or a ready template",
      text: "Upload a photo from your device, or choose a template from the gallery and edit its text. Zoom and reposition the image for the best crop.",
    },
    {
      title: "Add the sound",
      text: "Record your voice for up to 5 seconds, upload an audio file, or use a ready sound effect. Choose a 3, 4, or 5-second sticker.",
    },
    {
      title: "Download the MP4 and import it in WhatsApp",
      text: "Tap Create sticker, download the MP4, then in WhatsApp: Stickers → Create sticker → Choose video → select the file → Add original sound.",
    },
  ],
};

export const SPECS: Record<StickerLocale, { label: string; value: string }[]> = {
  ar: [
    { label: "أبعاد الملصق", value: "512 × 512 بكسل (مربع)" },
    { label: "صيغة الفيديو", value: "MP4 بترميز H.264" },
    { label: "صيغة الصوت", value: "AAC عالية الوضوح" },
    { label: "أقصى مدة مع فيديو", value: "5 ثوانٍ" },
    { label: "بديل الصورة الثابتة", value: "PNG + صوت WAV حتى 10 ثوانٍ" },
    { label: "الخصوصية والمعالجة", value: "معالجة محلية 100% بدون رفع للخوادم" },
  ],
  en: [
    { label: "Sticker size", value: "512 × 512 px (square)" },
    { label: "Video format", value: "MP4 — H.264" },
    { label: "Audio format", value: "AAC" },
    { label: "Max audio with video", value: "5 seconds" },
    { label: "Still image fallback", value: "PNG + WAV audio up to 10 seconds" },
    { label: "Privacy and processing", value: "100% local processing — no upload" },
  ],
};

export const IDEAS: Record<StickerLocale, { emoji: string; title: string; text: string }[]> = {
  ar: [
    {
      emoji: "😂",
      title: "ردود فعل مضحكة",
      text: "سجّل ضحكتك أو عبارة شهيرة بين أصدقائك وأضفها على ستيكر «ضحكتني» أو «معلش».",
    },
    {
      emoji: "🎉",
      title: "تهاني المناسبات",
      text: "اصنع ستيكر «مبروك» أو «عيد مبارك» مع صوت تصفيق أو مؤثر احتفالي قصير.",
    },
    {
      emoji: "🌤️",
      title: "التحيات والصباحيات",
      text: "ملصق «صباح الخير» أو «السلام عليكم» بصوت هادئ يناسب المجموعات العائلية.",
    },
    {
      emoji: "🤲",
      title: "الأدعية القصيرة",
      text: "ستيكر «الحمد لله» أو «ربنا يوفقك» بصوت دافئ يترك أثراً جميلاً في المحادثة.",
    },
  ],
  en: [
    {
      emoji: "😂",
      title: "Funny reactions",
      text: "Record your laugh or an inside joke and attach it to the “You cracked me up” or “It’s okay” sticker.",
    },
    {
      emoji: "🎉",
      title: "Celebrations",
      text: "Make a “Congrats” or “Eid Mubarak” sticker with applause or a short celebratory sound.",
    },
    {
      emoji: "🌤️",
      title: "Greetings",
      text: "A calm “Good morning” or “Peace be upon you” sticker for family groups.",
    },
    {
      emoji: "🤲",
      title: "Short duas",
      text: "“Alhamdulillah” or “Good luck” in a warm voice leaves a kind impression.",
    },
  ],
};
