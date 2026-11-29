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
      question: "هل يتم رفع صوري أو تسجيلاتي الصوتية إلى خوادم موقع أدواتك؟",
      answer:
        "إطلاقاً. تعمل الأداة بتقنية المعالجة المحلية 100% داخل متصفحك، ولا يتم رفع أو تخزين أي صورة أو فيديو أو ملف صوتي على أي خادم خارجي.",
    },
    {
      question: "لماذا يظهر زر «إنشاء ملصق MP4» معطلاً في متصفحي؟",
      answer:
        "تعتمد ميزة تصدير الفيديو المباشر داخل المتصفح على تقنية WebCodecs المدعومة بالكامل في Chrome وEdge. إذا كنت تستخدم Safari أو متصفحاً آخر، يمكنك استخدام خيار «تنزيل الصورة PNG + الصوت WAV» ودمجهما مباشرة داخل محرر واتساب.",
    },
    {
      question: "هل تعمل الملصقات الصوتية على واتساب ويب (WhatsApp Web)؟",
      answer:
        "نعم، تدعم النسخ المحدثة من واتساب ويب تشغيل الملصقات الصوتية الواردة بالنقر على أيقونة الصوت، بينما يتم إنشاء الملصق واستيراده حالياً عبر تطبيق واتساب على الهاتف (أندرويد وآيفون).",
    },
    {
      question: "ما المدة القصوى المسموح بها للصوت في ملصق واتساب؟",
      answer:
        "للملصقات المتحركة المأخوذة من فيديو، المدة المثالية من 3 إلى 5 ثوانٍ. أما عند إنشاء ملصق من صورة ثابتة وإرفاق صوت داخل محرر واتساب، فقد أظهرت الاختبارات إمكانية إضافة صوت يصل إلى 10 ثوانٍ.",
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
      question: "Does Adwatak upload my photos or voice recordings?",
      answer:
        "Not at all. The tool processes everything locally in your browser, and no image, video, or audio file is uploaded or stored on any external server.",
    },
    {
      question: "Why is the Create MP4 sticker button disabled in my browser?",
      answer:
        "Direct video export relies on WebCodecs, fully supported in Chrome and Edge. If you use Safari or another browser, use the PNG image + WAV audio fallback and add them inside WhatsApp's sticker editor.",
    },
    {
      question: "Do audio stickers work on WhatsApp Web?",
      answer:
        "Updated WhatsApp Web versions can play incoming audio stickers when you tap the sound icon, while creating and importing a sticker is currently done through the WhatsApp phone app on Android and iPhone.",
    },
    {
      question: "What is the maximum audio length for a WhatsApp sticker?",
      answer:
        "For animated stickers made from video, 3 to 5 seconds is the practical limit. A still image with a separate audio track inside WhatsApp's editor can support up to 10 seconds in testing.",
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
