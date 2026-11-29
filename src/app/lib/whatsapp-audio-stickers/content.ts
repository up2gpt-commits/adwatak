import type { StickerLocale } from "./types";

export const FAQS: Record<
  StickerLocale,
  { question: string; answer: string }[]
> = {
  ar: [
    {
      question: "هل ميزة ملصقات واتساب بالصوت متاحة لكل المستخدمين؟",
      answer:
        "لا، الميزة بدأت في نوفمبر 2026 على أندرويد وتنزل تدريجياً لحسابات محددة، ثم بدأت تظهر في نسخة آيفون التجريبية. الأداة تجهّز ملف MP4 بالمواصفات الصحيحة، لكن زر إضافة الصوت نفسه يظهر فقط عندما يفعّله واتساب لحسابك.",
    },
    {
      question: "هل الأداة ترفع صوري أو تسجيل صوتي إلى أي سيرفر؟",
      answer:
        "لا. اختيار الصورة، تسجيل الصوت، القص، والتصدير كلها تتم داخل المتصفح على جهازك. لا نرفع الصور أو التسجيلات ولا نحتفظ بها، ولا تحتاج إلى تسجيل حساب.",
    },
    {
      question: "إيه مواصفات الملف اللي واتساب بيقبله؟",
      answer:
        "ملف MP4 بفيديو H.264 وصوت AAC، مقاس 512×512 بكسل، ومدة صوت حتى 5 ثوانٍ عند استخدام فيديو. لو استخدمت صورة ثابتة مع ملف صوت منفصل، تصل مدة الصوت إلى 10 ثوانٍ. الأداة تصدّر MP4 جاهزاً بهذه المواصفات.",
    },
    {
      question: "ليه الصوت مش بيشتغل عند اللي استلم الملصق؟",
      answer:
        "ملصقات الصوت لا تعمل تلقائياً؛ المستلم لازم يدوس على أيقونة السماعة داخل الملصق. كذلك لا يعمل الصوت لو الهاتف في الوضع الصامت، ولمدة محدودة يكررها واتساب ثلاث مرات ثم يتوقف. تأكد أيضاً أن المرسل والمستلم على نسخة واتساب تدعم الميزة.",
    },
    {
      question: "هل أقدر أستخدم الأداة على آيفون؟",
      answer:
        "تقدر تنشئ ملف MP4 وتحمّله من Safari على آيفون. أما تحويله إلى ملصق صوتي داخل واتساب فيعتمد على ظهور الميزة في نسختك؛ لو لسه مش ظاهرة، استخدم البديل: نزّل صورة PNG مع ملف الصوت WAV ثم أضفهما من محرر الملصقات عندما تتوفر الميزة.",
    },
  ],
  en: [
    {
      question: "Are WhatsApp audio stickers available to everyone?",
      answer:
        "No. The feature started rolling out in November 2026 on Android to selected accounts, then began appearing in the iOS beta. This tool prepares an MP4 with the right format, but the Add sound button only appears when WhatsApp enables it for your account.",
    },
    {
      question: "Does the tool upload my photo or voice recording?",
      answer:
        "No. Photo selection, voice recording, trimming, and export all happen in your browser on your device. We do not upload or store your images or recordings, and no account is required.",
    },
    {
      question: "What file format does WhatsApp accept?",
      answer:
        "An MP4 with H.264 video and AAC audio, 512×512 pixels, with up to 5 seconds of audio when using a video. If you use a still image with a separate audio file, the audio can be up to 10 seconds. The tool exports a ready MP4 with these specs.",
    },
    {
      question: "Why is the sound not playing for the recipient?",
      answer:
        "Audio stickers do not autoplay; the recipient must tap the speaker icon on the sticker. Sound also stays muted when the phone is in silent mode, and WhatsApp loops it three times before stopping. Make sure both people are on a WhatsApp version that supports the feature.",
    },
    {
      question: "Does it work on iPhone?",
      answer:
        "You can create and download the MP4 from Safari on iPhone. Turning it into an audio sticker inside WhatsApp depends on whether the feature is enabled in your build. If it is not there yet, use the fallback: download a PNG image plus a WAV audio file and add them from the sticker editor when the feature arrives.",
    },
  ],
};

export const HOW_TO_STEPS: Record<StickerLocale, { title: string; text: string }[]> = {
  ar: [
    {
      title: "اختار صورة أو ستيكر جاهز",
      text: "ارفع صورة من جهازك، أو اختار قالباً من المعرض وعدّل النص عليه. تقدر تكبّر الصورة وتحركها لتحصل على أفضل قص.",
    },
    {
      title: "أضف الصوت",
      text: "سجّل صوتك مباشرة لمدة 5 ثوانٍ، أو ارفع ملف صوت، أو استخدم مؤثراً جاهزاً. تقدر تختار مدة الملصق 3 أو 4 أو 5 ثوانٍ.",
    },
    {
      title: "نزّل MP4 واستورده في واتساب",
      text: "اضغط إنشاء الملصق، نزّل ملف MP4، ثم من واتساب: الملصقات ← إنشاء ملصق ← اختر فيديو ← اختر الملف ← أضف الصوت الأصلي.",
    },
  ],
  en: [
    {
      title: "Pick a photo or a ready sticker",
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
    { label: "مقاس الملصق", value: "512 × 512 بكسل" },
    { label: "صيغة الفيديو", value: "MP4 — H.264" },
    { label: "صيغة الصوت", value: "AAC" },
    { label: "أقصى مدة صوت", value: "5 ثوانٍ مع الفيديو" },
    { label: "بديل الصورة", value: "PNG + صوت حتى 10 ثوانٍ" },
    { label: "المعالجة", value: "داخل المتصفح — بدون رفع" },
  ],
  en: [
    { label: "Sticker size", value: "512 × 512 px" },
    { label: "Video format", value: "MP4 — H.264" },
    { label: "Audio format", value: "AAC" },
    { label: "Max audio length", value: "5 seconds with video" },
    { label: "Image fallback", value: "PNG + audio up to 10 seconds" },
    { label: "Processing", value: "In your browser — no upload" },
  ],
};

export const IDEAS: Record<StickerLocale, { emoji: string; title: string; text: string }[]> = {
  ar: [
    {
      emoji: "😂",
      title: "ضحكة صوتية",
      text: "سجّل ضحكتك أو صوت صاحبك، وحطها على ستيكر «ضحكتني» — أقوى من أي رد نصي.",
    },
    {
      emoji: "🌙",
      title: "سلام وجمعة",
      text: "ستيكر «سلام» أو «جمعة مباركة» بصوت هادئ يناسب الجروبات العائلية.",
    },
    {
      emoji: "🎉",
      title: "مناسبات",
      text: "«مبروك» بصوت تصفيق أو زغرودة قصيرة للتهاني والنجاحات.",
    },
    {
      emoji: "🤲",
      title: "دعاء",
      text: "«ربنا يوفقك» أو «الحمد لله» بنبرة دافئة بدل الرسائل الطويلة.",
    },
  ],
  en: [
    {
      emoji: "😂",
      title: "A voice laugh",
      text: "Record your laugh or a friend's, then attach it to the “You cracked me up” sticker.",
    },
    {
      emoji: "🌙",
      title: "Salam and Friday",
      text: "A calm “Peace” or “Jumu'ah Mubarak” sticker for family groups.",
    },
    {
      emoji: "🎉",
      title: "Celebrations",
      text: "“Congrats” with applause or a short cheer for good news.",
    },
    {
      emoji: "🤲",
      title: "A kind dua",
      text: "“Good luck” or “Alhamdulillah” in a warm voice instead of a long message.",
    },
  ],
};
