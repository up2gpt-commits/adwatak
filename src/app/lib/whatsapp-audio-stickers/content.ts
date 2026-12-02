import type { StickerLocale } from "./types";

export const FAQS: Record<
  StickerLocale,
  { question: string; answer: string }[]
> = {
  ar: [
    {
      question: "لماذا لا يظهر زر إضافة الصوت داخل محرر الملصقات في واتساب لدي؟",
      answer:
        "يطرح واتساب ميزة الملصقات الصوتية بشكل تدريجي على دفعات، بدءاً من النسخ التجريبية ثم النسخ المستقرة. تأكد من تحديث تطبيق واتساب إلى آخر إصدار من Google Play أو App Store، وإذا لم يظهر الزر بعد فسيصل لحسابك تلقائياً خلال التحديثات القادمة.",
    },
    {
      question: "هل يعمل صوت الملصق تلقائياً بمجرد فتح المحادثة؟",
      answer:
        "لا، حفاظاً على خصوصيتك ومنع الإزعاج تظل الملصقات الصوتية صامتة تلقائياً، ولا يعمل الصوت إلا عند النقر على أيقونة مكبر الصوت الموجودة على الملصق، ثم يتكرر 3 مرات ويتوقف.",
    },
    {
      question: "هل يتم رفع فيديوهاتي أو ملفاتي الصوتية إلى خوادم موقع أدواتك؟",
      answer:
        "إطلاقاً. تعمل الأداة بمعالجة محلية 100% داخل متصفحك، ولا يتم رفع أو تخزين أي فيديو أو ملف صوتي على أي خادم خارجي.",
    },
    {
      question: "كيف أستخدم الأداة على آيفون وما الفرق بين WebP وWAV؟",
      answer:
        "الأداة تصدر ملفين: WebP متحرك 512×512 للاستيكر، وWAV 16-bit للصوت. تعمل على آيفون وسفاري داخل المتصفح، وإذا لم يدعم متصفحك إنشاء WebP استخدم Chrome أو Edge أو Firefox. أضف WebP إلى حزمة الملصقات وأرسل WAV معه في المحادثة.",
    },
    {
      question: "هل تعمل الملصقات الصوتية على واتساب ويب (WhatsApp Web)؟",
      answer:
        "نعم، تدعم النسخ المحدثة من واتساب ويب تشغيل الملصقات الصوتية الواردة بالنقر على أيقونة الصوت، بينما يتم إنشاء الملصق واستيراده حالياً عبر تطبيق واتساب على الهاتف (أندرويد وآيفون).",
    },
    {
      question: "ما أقصى مدة يمكن قصها في الأداة؟",
      answer:
        "حتى 10 ثوانٍ. الأفضل 3–5 ثوانٍ للحركة الخفيفة، ويمكن استخدام 10 ثوانٍ للجمل الطويلة. الأداة تضغط تلقائياً ليبقى ملف WebP أقل من 500 كيلوبايت.",
    },
    {
      question: "ماذا أفعل إذا استلمت ملصقاً صوتياً ولم أسمع صوته؟",
      answer:
        "تأكد أولاً من وجود أيقونة مكبر الصوت على الملصق والنقر عليها، وتحقق من رفع مستوى صوت الوسائط في هاتفك وعدم كتم تبويب المتصفح إذا كنت تستخدم واتساب ويب.",
    },
    {
      question: "هل الأداة مجانية بالكامل وهل تضع علامة مائية على الملصق؟",
      answer:
        "الأداة مجانية 100% ولا تتطلب تسجيل حساب، وتصدر لك الملصق نظيفاً تماماً بدون أي علامة مائية.",
    },
  ],
  en: [
    {
      question: "Why is the Add sound button missing from my WhatsApp sticker editor?",
      answer:
        "WhatsApp is rolling out sound stickers gradually, starting with beta builds and then stable releases. Update WhatsApp from Google Play or the App Store; if the button is still missing, it will reach your account in a future update.",
    },
    {
      question: "Does the sticker sound play automatically when I open the chat?",
      answer:
        "No. To protect privacy and avoid noise, audio stickers stay muted by default. Sound plays only when the recipient taps the speaker icon, loops three times, then stops.",
    },
    {
      question: "Does Adwatak upload my videos or audio files?",
      answer:
        "Not at all. The tool processes everything locally in your browser, and no video or audio file is uploaded or stored on any external server.",
    },
    {
      question: "How do I use the tool on iPhone, and what is the difference between WebP and WAV?",
      answer:
        "The tool exports two files: an animated 512×512 WebP sticker and a 16-bit WAV audio clip. It works in Safari on iPhone; if your browser cannot create WebP, use Chrome, Edge or Firefox. Add the WebP to your WhatsApp sticker pack and send the WAV alongside it in the chat.",
    },
    {
      question: "Do audio stickers work on WhatsApp Web?",
      answer:
        "Updated WhatsApp Web versions can play incoming audio stickers when you tap the sound icon, while creating and importing a sticker is currently done through the WhatsApp phone app on Android and iPhone.",
    },
    {
      question: "What is the maximum clip length in the tool?",
      answer:
        "Up to 10 seconds. 3–5 seconds works best for light motion, while 10 seconds suits longer phrases. The tool compresses automatically to keep the WebP sticker under 500 KB.",
    },
    {
      question: "What should I do if I receive an audio sticker and hear nothing?",
      answer:
        "Make sure you tap the speaker icon on the sticker, raise your phone's media volume, and unmute the browser tab if you are using WhatsApp Web.",
    },
    {
      question: "Is the tool completely free, and does it add a watermark?",
      answer:
        "The tool is 100% free, requires no account, and exports a clean sticker with no watermark.",
    },
  ],
};

export const HOW_TO_STEPS: Record<StickerLocale, { title: string; text: string }[]> = {
  ar: [
    {
      title: "ارفع مقطع الفيديو",
      text: "اختر فيديو MP4 أو WebM أو MOV من جهازك. تقصّه الأداة تلقائياً من المنتصف إلى مربع 512×512 وتعرض لك معاينة حية للقص.",
    },
    {
      title: "حدّد الجزء حتى 10 ثوانٍ",
      text: "استخدم شريط البداية والنهاية أو اختر 3 أو 5 أو 7 أو 10 ثوانٍ، ثم راجع المعاينة المربعة قبل التحويل.",
    },
    {
      title: "نزّل WebP والصوت WAV",
      text: "اضغط «صناعة استيكر واتس (WebP) وفصل الصوت» ليتم إنشاء WebP متحرك أقل من 500 كيلوبايت وفصل صوت WAV لنفس الجزء، ثم أضف WebP إلى ملصقات واتساب وأرسل WAV معه.",
    },
  ],
  en: [
    {
      title: "Upload your video",
      text: "Choose an MP4, WebM or MOV video from your device. The tool automatically center-crops it to a 512×512 square and shows a live crop preview.",
    },
    {
      title: "Choose the part, up to 10 seconds",
      text: "Use the start and end sliders or pick a 3, 5, 7 or 10-second preset, then check the square preview before converting.",
    },
    {
      title: "Download the WebP and WAV audio",
      text: "Tap Create WebP sticker + extract audio to get an animated WebP under 500 KB and a WAV file for the same clip, then add the WebP to your WhatsApp stickers and send the WAV with it.",
    },
  ],
};

export const SPECS: Record<StickerLocale, { label: string; value: string }[]> = {
  ar: [
    { label: "أبعاد الملصق", value: "512 × 512 بكسل (مربع)" },
    { label: "صيغة الملصق", value: "Animated WebP" },
    { label: "الحد الأقصى للحجم", value: "أقل من 500 كيلوبايت (ضغط تلقائي)" },
    { label: "أقصى مدة للقص", value: "10 ثوانٍ" },
    { label: "الصوت", value: "WAV 16-bit منفصل عن الملصق" },
    { label: "الخصوصية والمعالجة", value: "معالجة محلية 100% بدون رفع للخوادم" },
  ],
  en: [
    { label: "Sticker size", value: "512 × 512 px (square)" },
    { label: "Sticker format", value: "Animated WebP" },
    { label: "Max file size", value: "Under 500 KB (auto-compressed)" },
    { label: "Max clip length", value: "10 seconds" },
    { label: "Audio", value: "16-bit WAV, separate from the sticker" },
    { label: "Privacy and processing", value: "100% local processing — no upload" },
  ],
};

export const IDEAS: Record<StickerLocale, { emoji: string; title: string; text: string }[]> = {
  ar: [
    {
      emoji: "😂",
      title: "ردود فعل مضحكة",
      text: "ارفع مقطع فيديو مضحك، واقص الجملة أو الضحكة، ونزّل WebP مع صوت WAV.",
    },
    {
      emoji: "🎉",
      title: "تهاني المناسبات",
      text: "حوّل فيديو احتفال قصير إلى ملصق مع صوت تصفيق أو مؤثر احتفالي.",
    },
    {
      emoji: "🌤️",
      title: "التحيات والصباحيات",
      text: "فيديو تحية قصير بصوت هادئ يناسب المجموعات العائلية.",
    },
    {
      emoji: "🤲",
      title: "الأدعية القصيرة",
      text: "مقطع دعاء قصير بصوت دافئ، مع WebP وWAV جاهزين للمحادثة.",
    },
  ],
  en: [
    {
      emoji: "😂",
      title: "Funny reactions",
      text: "Upload a funny video clip, trim the punchline or the laugh, and download the WebP with its WAV audio.",
    },
    {
      emoji: "🎉",
      title: "Celebrations",
      text: "Turn a short celebration video into a sticker with applause or a celebratory sound.",
    },
    {
      emoji: "🌤️",
      title: "Greetings",
      text: "A short greeting video with calm audio that suits family groups.",
    },
    {
      emoji: "🤲",
      title: "Short duas",
      text: "A short dua clip in a warm voice, with the WebP and WAV ready for the chat.",
    },
  ],
};
