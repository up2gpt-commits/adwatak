"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearch } from "./SearchProvider";

// الأقسام الجديدة المنظمة
const categories = [
  { key: "all", label: "كل الأدوات", icon: "🗂️" },
  { key: "financial", label: "حاسبات مالية", icon: "💰" },
  { key: "text", label: "أدوات نصية", icon: "📝" },
  { key: "image", label: "أدوات الصور", icon: "🖼️" },
  { key: "pdf", label: "أدوات PDF", icon: "📄" },
  { key: "converters", label: "محولات", icon: "🔄" },
  { key: "generators", label: "مولدات", icon: "⚡" },
  { key: "dev", label: "تطوير ويب", icon: "💻" },
  { key: "islamic", label: "أدوات إسلامية", icon: "🕌" },
  { key: "daily", label: "أخرى", icon: "🌟" },
];

const tools = [
  // ===== حاسبات مالية =====
  { title: "حاسبة القرض العقاري", desc: "احسب القسط الشهري مع جدول الاستهلاك", icon: "🏠", href: "/tools/mortgage-calculator", cat: "financial", keywords: ["mortgage", "رهن", "عقار", "قسط"] },
  { title: "حاسبة القرض الشخصي", desc: "احسب أقساط القرض الشخصي", icon: "💰", href: "/tools/loan-calculator", cat: "financial", keywords: ["loan", "قرض", "شخصي"] },
  { title: "حاسبة التقسيط", desc: "احسب قيمة القسط لأي عملية تقسيط", icon: "📊", href: "/tools/installment-calculator", cat: "financial", keywords: ["installment", "تقسيط", "قسط"] },
  { title: "حاسبة EMI", desc: "القسط الشهري الثابت للقروض", icon: "🧮", href: "/tools/emi-calculator", cat: "financial", keywords: ["emi", "قسط"] },
  { title: "حاسبة هامش الربح", desc: "احسب هامش الربح والمارك أب", icon: "📈", href: "/tools/profit-margin", cat: "financial", keywords: ["profit", "ربح", "هامش", "margin"] },
  { title: "حاسبة الضريبة المضافة", desc: "احسب VAT — السعودية 15٪ أو الإمارات 5٪", icon: "🏛️", href: "/tools/vat-calculator", cat: "financial", keywords: ["vat", "ضريبة", "ضريبه"] },
  { title: "حاسبة الراتب الإماراتي", desc: "احسب راتبك الصافي مع خصم التقاعد وتأمين البطالة — الإمارات", icon: "🇦🇪", href: "/tools/uae-salary-calculator", cat: "financial", keywords: ["راتب", "إماراتي", "الراتب الإماراتي", "التقاعد", "تأمين البطالة"] },
  { title: "مدقق السيرة الذاتية ATS", desc: "حلل سيرتك الذاتية مقابل أي وصف وظيفي—درجة التوافق والكلمات المفتاحية", icon: "📄", href: "/tools/ats-resume-checker", cat: "text", keywords: ["ats", "resume", "سيرة", "CV", "سيفي", "وظائف"] },
  { title: "حاسبة الراتب السعودي", desc: "احسب راتبك الصافي مع خصومات GOSI وساند — للسعوديين والمقيمين", icon: "🇸🇦", href: "/tools/saudi-salary-calculator", cat: "financial", keywords: ["راتب", "سعودي", "الراتب السعودي", "gosi", "ساند", "تأمينات"] },
  { title: "حاسبة الراتب الصافي", desc: "راتبك بعد التأمينات والاستقطاعات", icon: "💵", href: "/tools/salary-calculator", cat: "financial", keywords: ["salary", "راتب", "مرتب"] },
  { title: "حاسبة الفائدة المركبة", desc: "احسب عائد استثمارك مع الفائدة المركبة", icon: "📈", href: "/tools/compound-interest", cat: "financial", keywords: ["compound", "فائدة", "استثمار"] },
  { title: "حاسبة الذهب", desc: "احسب قيمة الذهب والزكاة والنصاب", icon: "🥇", href: "/tools/gold-calculator", cat: "financial", keywords: ["gold", "ذهب"] },
  { title: "سعر الذهب والعملات اليوم", desc: "أسعار الذهب والعملات الحية لحظة بلحظة", icon: "📈", href: "/tools/gold-and-currency-prices", cat: "financial", keywords: ["gold price", "سعر الذهب", "أسعار العملات", "سعر الدولار"] },
  { title: "حاسبة تقسيط السيارة", desc: "احسب أقساط تمويل السيارة", icon: "🚗", href: "/tools/car-installment", cat: "financial", keywords: ["car", "سيارة", "تمويل"] },
  { title: "حاسبة النسبة المئوية", desc: "حساب النسبة المئوية بثلاث طرق", icon: "🧮", href: "/tools/percentage-calculator", cat: "financial", keywords: ["نسبة", "percent", "٪"] },
  { title: "حاسبة المدة بين تاريخين", desc: "الفرق بين تاريخين باليوم والشهر والسنة", icon: "📆", href: "/tools/date-duration", cat: "financial", keywords: ["تاريخ", "مدة", "فرق", "days"] },

  // ===== أدوات نصية =====
  { title: "عداد الكلمات والحروف", desc: "عداد الكلمات والحروف والجمل للنص", icon: "📝", href: "/tools/word-counter", cat: "text", keywords: ["word", "words", "كلمات", "حروف", "count"] },
  { title: "تحويل حالة النص", desc: "أحرف كبيرة أو صغيرة أو عنوان", icon: "🔤", href: "/tools/text-case", cat: "text", keywords: ["case", "capital", "حالة", "capitalize"] },
  { title: "تحويل الأرقام لحروف", desc: "الأرقام إلى كلمات عربية", icon: "🔢", href: "/tools/number-to-words", cat: "text", keywords: ["number", "numbers", "ارقام", "num"] },
  { title: "مولد النص العربي", desc: "نص عربي للتصميم والمشاريع", icon: "📃", href: "/tools/arabic-lorem", cat: "text", keywords: ["lorem", "lorem ipsum"] },
  { title: "مولد Lorem Ipsum (إنجليزي)", desc: "نص لوريم إيبسوم لاتيني للنماذج والتصاميم", icon: "🇬🇧", href: "/tools/lorem-ipsum", cat: "text", keywords: ["lorem", "lorem ipsum", "نص بديل", "placeholder"] },
  { title: "تنظيف النص", desc: "إزالة المسافات والروابط والعلامات", icon: "🧹", href: "/tools/text-cleaner", cat: "text", keywords: ["clean", "تنظيف", "مسافات"] },
  { title: "مقارنة النصوص", desc: "قارن بين نصين واكتشف الفروقات", icon: "⚖️", href: "/tools/text-compare", cat: "text", keywords: ["compare", "مقارنة", "diff"] },
  { title: "كاشف المحتوى AI", desc: "اكتشف إذا كان النص من كتابة بشرية أو AI", icon: "🤖", href: "/tools/ai-content-detector", cat: "text", keywords: ["ai", "ai detector", "chatgpt", "gpt"] },
  { title: "مدقق الانتحال", desc: "كشف النصوص المنسوخة وتقييم الأصالة", icon: "🚫", href: "/tools/plagiarism-checker", cat: "text", keywords: ["plagiarism", "انتحال", "plag"] },
  { title: "المدقق النحوي", desc: "تدقيق الأخطاء النحوية والإملائية", icon: "📝", href: "/tools/grammar-checker", cat: "text", keywords: ["grammar", "نحو", "grammer"] },
  { title: "إعادة الصياغة", desc: "إعادة كتابة النص بأسلوب جديد", icon: "✏️", href: "/tools/paraphrasing-tool", cat: "text", keywords: ["paraphrase", "صياغة", "rewrite", "اعادة"] },
  { title: "اختبار سرعة الكتابة", desc: "قياس سرعة طباعتك بالعربية والإنجليزية", icon: "⌨️", href: "/tools/typing-test", cat: "text", keywords: ["typing", "كتابة", "speed", "type"] },
  { title: "عداد حروف السوشيال", desc: "Twitter, Instagram, TikTok والمزيد", icon: "📱", href: "/tools/social-character-counter", cat: "text", keywords: ["social", "سوشيال", "twitter", "tiktok", "instagram"] },
  { title: "مولد السيرة الذاتية", desc: "إنشاء سيرة ذاتية جذابة لمواقع السوشيال ميديا", icon: "👤", href: "/tools/bio-generator", cat: "text", keywords: ["bio", "سيرة", "profile", "pofile"] },

  // ===== أدوات الصور =====
  { title: "استخراج النص من الصور", desc: "استخرج النصوص من الصور باستخدام OCR", icon: "👁️", href: "/tools/image-to-text", cat: "image", keywords: ["ocr", "صور", "نص", "image", "img"] },
  { title: "إزالة خلفية الصورة", desc: "أزل الخلفية من أي صورة بالذكاء الاصطناعي", icon: "🖼️", href: "/tools/background-remover", cat: "image", keywords: ["background", "خلفية", "remove", "bg", "remover"] },
  { title: "تغيير حجم الصور", desc: "تغيير أبعاد الصور مجاناً", icon: "📐", href: "/tools/image-resizer", cat: "image", keywords: ["resize", "حجم", "ابعاد", "resizer"] },
  { title: "ضغط الصور", desc: "تقليل حجم ملفات الصور بجودة عالية", icon: "📦", href: "/tools/image-compressor", cat: "image", keywords: ["compress", "ضغط", "compressor"] },
  { title: "تحميل ثامبنيل يوتيوب", desc: "صور مصغرة لفيديوهات يوتيوب بجودة عالية", icon: "▶️", href: "/tools/youtube-thumbnail-downloader", cat: "image", keywords: ["youtube", "thumbnail", "thumb", "ثامبنيل", "يوتيوب"] },
  { title: "صورة إلى PDF", desc: "حوّل الصور إلى ملف PDF", icon: "🖼️", href: "/tools/image-to-pdf", cat: "image", keywords: ["image to pdf", "img pdf", "صور pdf"] },

  // ===== أدوات PDF =====
  { title: "دمج ملفات PDF", desc: "ادمج عدة PDF في ملف واحد", icon: "📎", href: "/tools/pdf-merger", cat: "pdf", keywords: ["merge", "دمج", "pdf merge"] },
  { title: "تقسيم ملفات PDF", desc: "قسّم PDF إلى صفحات منفصلة", icon: "✂️", href: "/tools/pdf-splitter", cat: "pdf", keywords: ["split", "تقسيم", "pdf split"] },
  { title: "ضغط ملفات PDF", desc: "تقليل حجم ملفات PDF بجودة عالية", icon: "📦", href: "/tools/pdf-compressor", cat: "pdf", keywords: ["compress", "pdf compress", "ضغط pdf"] },
  { title: "PDF إلى Word", desc: "تحويل ملفات PDF إلى نصوص Word قابلة للتعديل", icon: "📄", href: "/tools/pdf-to-word", cat: "pdf", keywords: ["pdf to word", "pdf word", "تحويل pdf"] },
  { title: "تحويل Word إلى PDF", desc: "تحويل ملفات Word .docx إلى PDF مجاناً", icon: "📄", href: "/tools/word-to-pdf", cat: "pdf", keywords: ["word", "pdf", "word to pdf", "وورد"] },
  { title: "تحويل PDF إلى صور", desc: "تحويل صفحات PDF إلى صور JPG/PNG", icon: "🖼️", href: "/tools/pdf-to-jpg", cat: "pdf", keywords: ["pdf to jpg", "pdf to image", "pdf to png", "تحويل pdf"] },

  // ===== محولات =====
  { title: "محوّل العملات", desc: "تحويل بين العملات العربية والعالمية", icon: "💱", href: "/tools/currency-converter", cat: "converters", keywords: ["currency", "عملات", "دولار", "ريال", "cur"] },
  { title: "تحويل الوحدات", desc: "الطول والوزن والحجم والحرارة", icon: "📐", href: "/tools/unit-converter", cat: "converters", keywords: ["unit", "وحدات", "تحويل", "converter"] },
  { title: "تحويل الألوان", desc: "HEX ↔ RGB ↔ HSL مع معاينة", icon: "🎨", href: "/tools/color-converter", cat: "converters", keywords: ["color", "لون", "الوان", "hex", "rgb"] },
  { title: "تحويل هجري ↔ ميلادي", desc: "حوّل التاريخ بين الهجري والميلادي", icon: "📅", href: "/tools/hijri-converter", cat: "converters", keywords: ["hijri", "هجري", "ميلادي", "تاريخ"] },
  { title: "محول درجة الحرارة", desc: "تحويل بين مئوية وفهرنهايت وكلفن", icon: "🌡️", href: "/tools/temperature-converter", cat: "converters", keywords: ["حرارة", "temperature", "celsius"] },
  { title: "محول المنطقة الزمنية", desc: "تحويل الوقت بين المناطق الزمنية", icon: "🕐", href: "/tools/timezone-converter", cat: "converters", keywords: ["timezone", "زمن", "منطقة"] },
  { title: "محول البكسل", desc: "تحويل البكسل إلى سنتيمتر وبوصة", icon: "📏", href: "/tools/pixel-converter", cat: "converters", keywords: ["pixel", "بكسل", "px"] },

  // ===== مولدات =====
  { title: "مولد QR Code", desc: "إنشاء QR Code لرابط أو نص", icon: "🔳", href: "/tools/qr-generator", cat: "generators", keywords: ["qr", "qr code", "qrcode", "باركود"] },
  { title: "قارئ QR Code", desc: "اقرأ رموز QR من الصور أو الكاميرا", icon: "📷", href: "/tools/qr-reader", cat: "generators", keywords: ["qr reader", "قراءة qr", "qr scan", "scan"] },
  { title: "مولد الباركود", desc: "إنشاء باركود احترافي لأي منتج", icon: "📊", href: "/tools/barcode-generator", cat: "generators", keywords: ["barcode", "باركود"] },
  { title: "مولد كلمات السر", desc: "كلمات سر قوية وآمنة", icon: "🔐", href: "/tools/password-generator", cat: "generators", keywords: ["password", "كلمة سر", "pass"] },
  { title: "مولد الفواتير", desc: "فاتورة احترافية", icon: "🧾", href: "/tools/invoice-generator", cat: "generators", keywords: ["invoice", "فاتورة", "فاتوره"] },
  { title: "رابط واتساب مباشر", desc: "رابط يفتح واتساب مباشرة", icon: "💬", href: "/tools/whatsapp-link", cat: "generators", keywords: ["whatsapp", "واتساب", "whats", "wa"] },
  { title: "مولد أرقام عشوائية", desc: "أرقام عشوائية بين نطاق محدد", icon: "🎲", href: "/tools/random-number", cat: "generators", keywords: ["random", "عشوائي", "رقم"] },
  { title: "مولد أسماء", desc: "أسماء عربية وإنجليزية", icon: "👤", href: "/tools/name-generator", cat: "generators", keywords: ["name", "اسم", "names"] },
  { title: "كاتب المقالات AI", desc: "كتابة مقالات متكاملة بالذكاء الاصطناعي", icon: "✍️", href: "/tools/ai-essay-writer", cat: "generators", keywords: ["ai", "مقالات", "essay", "كتابة"] },
  { title: "صانع التوقيع الإلكتروني", desc: "أنشئ توقيعك بكتابته أو رسمه ونزّله PNG شفاف", icon: "✍️", href: "/tools/signature-maker", cat: "generators", keywords: ["توقيع", "signature", "توقيع الكتروني", "توقيع رقمي"] },

  // ===== تطوير ويب =====
  { title: "JSON Formatter", desc: "تنسيق وتجميل والتحقق من JSON", icon: "📋", href: "/tools/json-formatter", cat: "dev", keywords: ["json", "formatter", "format"] },
  { title: "Base64 Encoder", desc: "تشفير وفك تشفير Base64", icon: "🔄", href: "/tools/base64-encoder", cat: "dev", keywords: ["base64", "base 64", "encode", "decode"] },
  { title: "Hash Generator", desc: "MD5, SHA-1, SHA-256, SHA-512", icon: "#️⃣", href: "/tools/hash-generator", cat: "dev", keywords: ["hash", "md5", "sha", "تشفير"] },
  { title: "SEO Audit", desc: "تدقيق وتحليل السيو لأي موقع", icon: "🔍", href: "/tools/seo-audit", cat: "dev", keywords: ["seo", "audit", "سيو"] },
  { title: "تصغير CSS", desc: "Minify و Format أكواد CSS", icon: "🎨", href: "/tools/css-minifier", cat: "dev", keywords: ["css", "minify", "minifier", "تصغير"] },
  { title: "محرر ماركداون", desc: "كتابة Markdown مع معاينة مباشرة", icon: "📝", href: "/tools/markdown-editor", cat: "dev", keywords: ["markdown", "md", "ماركداون"] },
  { title: "البحث عن IP", desc: "الكشف عن معلومات أي عنوان IP", icon: "🌐", href: "/tools/ip-lookup", cat: "dev", keywords: ["ip", "lookup", "ip lookup"] },
  { title: "أداة ترميز URL", desc: "تشفير وفك تشفير الروابط", icon: "🔗", href: "/tools/encoder", cat: "dev", keywords: ["url", "encode", "decode", "ترميز"] },
  { title: "مولد محتوى SEO", desc: "توليد محتوى محسّن لمحركات البحث", icon: "📝", href: "/tools/seo-content-generator", cat: "dev", keywords: ["seo", "سيو", "content", "محتوى"] },
  { title: "مولّد UUID", desc: "توليد المعرفات الفريدة v4/v7", icon: "🆔", href: "/tools/uuid-generator", cat: "dev", keywords: ["uuid", "معرف", "id"] },
  { title: "أداة الكلمات المفتاحية", desc: "ابحث عن كلمات مفتاحية مقترحة", icon: "🔎", href: "/tools/keyword-research", cat: "dev", keywords: ["keyword", "كلمات", "seo"] },
  { title: "أداة التشفير", desc: "تشفير وفك تشفير النصوص بأمان", icon: "🔐", href: "/tools/encryption-tool", cat: "dev", keywords: ["encrypt", "تشفير", "decrypt"] },

  // ===== أدوات إسلامية =====
  { title: "حاسبة الميراث الإسلامي", desc: "احسب أنصبة الميراث حسب الشريعة", icon: "📜", href: "/tools/inheritance-calculator", cat: "islamic", keywords: ["ميراث", "الميراث", "inheritance", "فرائض"] },
  { title: "حاسبة الزكاة", desc: "زكاة المال والذهب والأسهم", icon: "🕌", href: "/tools/zakat-calculator", cat: "islamic", keywords: ["زكاة", "zakat", "زكاه"] },
  { title: "اتجاه القبلة", desc: "اعرف اتجاه القبلة من موقعك", icon: "🧭", href: "/tools/qibla-direction", cat: "islamic", keywords: ["قبلة", "qibla", "قبله"] },
  { title: "اتجاه القبلة بالكاميرا", desc: "القبلة بالكاميرا بدون تحميل — AR مباشر", icon: "📸", href: "/tools/qibla-camera", cat: "islamic", keywords: ["قبلة", "كاميرا", "القبلة بالكاميرا", "اتجاه القبلة بالكاميرا", "AR", "اتجاه", "الكعبة"] },
  { title: "مواقيت الصلاة", desc: "مواقيت الصلاة حسب موقعك الجغرافي", icon: "🕐", href: "/tools/prayer-times", cat: "islamic", keywords: ["صلاة", "prayer", "pray", "اذان", "مواقيت"] },
  { title: "المسبحة الإلكترونية", desc: "مسبحة إلكترونية للتسبيح والذكر", icon: "📿", href: "/tools/tasbeeh-counter", cat: "islamic", keywords: ["تسبيح", "سبح", "مسبحة", "tasbeeh", "ذكر"] },
  { title: "حاسبة العمرة", desc: "احسب تكاليف العمرة مع جدول المناسك", icon: "🕋", href: "/tools/umrah-calculator", cat: "islamic", keywords: ["عمرة", "umrah", "مناسك", "العمرة"] },
  { title: "حاسبة الفدية والكفارة", desc: "احسب كفارة اليمين والجماع والظهار والفدية", icon: "⚖️", href: "/tools/fidyah-kaffarah", cat: "islamic", keywords: ["كفارة", "فدية", "يمين", "kaffarah", "فيده"] },

  // ===== أخرى =====
  { title: "حاسبة الحمل", desc: "احسب موعد الولادة وأسبوع الحمل الحالي", icon: "🤰", href: "/tools/pregnancy-calculator", cat: "daily", keywords: ["حمل", "ولادة", "pregnancy", "due date", "حامل"] },
  { title: "حاسبة الإباضة", desc: "احسب أيام الإباضة ونافذة الخصوبة", icon: "💡", href: "/tools/ovulation-calculator", cat: "daily", keywords: ["إباضة", "خصوبة", "حمل", "ovulation", "fertile"] },
  { title: "محلل السعرات بالصور", desc: "صور طعامك واحصل على تفاصيل السعرات بالذكاء الاصطناعي", icon: "📸", href: "/tools/food-calorie-analyzer", cat: "daily", keywords: ["calorie", "سعرات", "طعام", "اكل", "cal"] },
  { title: "حاسبة العمر", desc: "عمرك بالهجري والميلادي وأبراجك", icon: "🎂", href: "/tools/age-calculator", cat: "daily", keywords: ["age", "عمر", "سن", "عمرك"] },
  { title: "حاسبة BMI", desc: "مؤشر كتلة الجسم — وزنك المثالي", icon: "⚖️", href: "/tools/bmi-calculator", cat: "daily", keywords: ["bmi", "وزن", "كتلة", "body"] },
  { title: "حاسبة السعرات الحرارية", desc: "احسب احتياجك اليومي من السعرات", icon: "🔥", href: "/tools/calorie-calculator", cat: "daily", keywords: ["سعرات", "calorie", "حرق"] },
  { title: "حاسبة الوزن المثالي", desc: "احسب وزنك المثالي بناءً على الطول والعمر", icon: "⚖️", href: "/tools/ideal-weight", cat: "daily", keywords: ["وزن", "ideal", "weight"] },
  { title: "ساعة إيقاف + مؤقت", desc: "ساعة إيقاف مع لفات ومؤقت", icon: "⏱️", href: "/tools/stopwatch", cat: "daily", keywords: ["stopwatch", "ساعة", "stop", "مؤقت"] },
  { title: "طارد الناموس بالترددات", desc: "طرد الناموس والبعوض بتردد 15000 هرتز", icon: "🦟", href: "/tools/mosquito-repellent", cat: "daily", keywords: ["ناموس", "بعوض", "طارد", "mosquito", "ذباب", "حشرات"] },
  { title: "مزيل الصمت من الصوت", desc: "احذف الصمت من البودكاست والتسجيلات بسهولة", icon: "🔇", href: "/tools/silence-remover", cat: "daily", keywords: ["صمت", "silence", "ازالة الصمت", "بودكاست", "podcast", "مونتاج", "قص الصوت"] },
  { title: "مزيل الصمت من الفيديو", desc: "احذف فترات الصمت من الفيديو وصدّر MP4 بجودة عالية", icon: "🎬", href: "/tools/video-silence-remover", cat: "daily", keywords: ["صمت", "silence", "فيديو", "video", "ازالة الصمت", "مونتاج", "قص الفيديو", "podcast"] },
  { title: "مباريات اليوم", desc: "مواعيد مباريات اليوم ونتائجها المباشرة لحظة بلحظة", icon: "⚽", href: "/tools/today-matches", cat: "daily", keywords: ["مباريات اليوم", "مباريات", "بث مباشر", "نتائج مباشرة", "دوري أبطال أوروبا"] },
];

// Normalize text for fuzzy matching
function normalize(s: string): string {
  return s.toLowerCase()
    .replace(/[إأآا]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ئ/g, "ي")
    .replace(/ؤ/g, "و");
}

// Fuzzy match: returns true if the query matches the tool
function fuzzyMatch(tool: typeof tools[0], query: string): boolean {
  if (!query.trim()) return true;
  const q = normalize(query.trim());
  const qWords = q.split(/\s+/).filter(Boolean);
  // Build searchable text: title + desc + keywords
  const searchable = normalize(tool.title + " " + tool.desc + " " + (tool.keywords || []).join(" "));
  // For single-word queries, just check if it's contained
  if (qWords.length === 1) {
    return searchable.includes(qWords[0]);
  }
  // For multi-word queries, ALL words must match somewhere
  return qWords.every((word) => searchable.includes(word));
}

const categoryDescriptions: Record<string, { title: string; content: string }> = {
  financial: {
    title: "حاسبات مالية",
    content: "مجموعة شاملة من الحاسبات المالية: حاسبة القرض العقاري، القرض الشخصي، التقسيط، EMI، هامش الربح، الضريبة المضافة (VAT)، الراتب الصافي، الفائدة المركبة، الذهب، وتقسيط السيارة. كلها محدثة حسب الأنظمة السعودية والإماراتية."
  },
  text: {
    title: "أدوات النصوص والكتابة",
    content: "أدوات متكاملة للكتّاب والطلاب: عداد الكلمات والحروف، تحويل حالة النص، تحويل الأرقام لحروف، مولد النص العربي، تنظيف النص، مقارنة النصوص، كاشف المحتوى AI، مدقق الانتحال، المدقق النحوي، إعادة الصياغة، اختبار سرعة الكتابة، وعداد حروف السوشيال ميديا."
  },
  image: {
    title: "أدوات الصور",
    content: "كل ما تحتاجه للصور: استخراج النص من الصور بالـ OCR (مجاني)، إزالة خلفية الصورة بالذكاء الاصطناعي (مجاني)، تغيير حجم الصور، ضغط الصور، تحميل ثامبنيل يوتيوب، وتحويل الصور إلى PDF. كل الأدوات تعمل في المتصفح بدون رفع ملفات."
  },
  pdf: {
    title: "أدوات PDF",
    content: "أدوات PDF كاملة: دمج عدة ملفات PDF في واحد، تقسيم PDF إلى صفحات، ضغط حجم PDF، وتحويل PDF إلى Word. معالجة محلية بدون رفع ملفات — خصوصية تامة."
  },
  converters: {
    title: "محولات",
    content: "حوّل بين كل شيء: العملات (ريال، دولار، يورو، جنيه)، الوحدات (طول، وزن، حجم، حرارة)، الألوان (HEX ↔ RGB ↔ HSL)، والتاريخ الهجري ↔ الميلادي. كل المحولات دقيقة ومجانية."
  },
  generators: {
    title: "مولدات",
    content: "مولدات سريعة ومفيدة: QR Code (إنشاء وقراءة)، الباركود (8 أنواع)، كلمات سر قوية، فواتير احترافية، رابط واتساب مباشر، أرقام عشوائية، وأسماء."
  },
  dev: {
    title: "أدوات تطوير الويب",
    content: "أدوات أساسية للمطورين: JSON Formatter مع التحقق من الأخطاء، Base64 Encoder/Decoder، Hash Generator (MD5, SHA)، SEO Audit، CSS Minifier، محرر Markdown، والبحث عن IP."
  },
  islamic: {
    title: "الأدوات الإسلامية",
    content: "أدوات إسلامية متكاملة: حاسبة الميراث حسب الشريعة، حاسبة الزكاة للمال والذهب والأسهم، اتجاه القبلة، مواقيت الصلاة حسب موقعك، المسبحة الإلكترونية للتسبيح والذكر، حاسبة العمرة مع جدول المناسك، وحاسبة الفدية والكفارة بأنواعها الأربعة."
  },
  daily: {
    title: "أدوات أخرى مفيدة",
    content: "أدوات يومية متنوعة: حاسبة العمر بالهجري والميلادي، حاسبة BMI (مؤشر كتلة الجسم)، وساعة إيقاف مع مؤقت."
  },
};

export default function ToolGrid() {
  const { search } = useSearch();
  const [filter, setFilter] = useState("all");

  // Read URL hash on mount → activate that category
  const applyHashFilter = () => {
    const hash = window.location.hash.replace("#", "");
    if (hash && categories.some((c) => c.key === hash)) {
      setFilter(hash);
    }
  };

  const scrollToTools = () => {
    const hash = window.location.hash.replace("#", "");
    if (hash && categories.some((c) => c.key === hash)) {
      setTimeout(() => {
        const el = document.querySelector("[data-tools-section]");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  };

  useEffect(() => {
    applyHashFilter();
    // Don't scroll on mount — only on hash changes
    const onHash = () => { applyHashFilter(); scrollToTools(); };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
    };
  }, []);

  // Clear filter if search is active (show results from all categories)
  const displayFilter = search.trim() ? "all" : filter;

  const filtered = tools.filter((t) => {
    const matchCat = displayFilter === "all" || t.cat === displayFilter;
    const matchSearch = search === "" || fuzzyMatch(t, search);
    return matchCat && matchSearch;
  });

  const currentCat = displayFilter !== "all" ? categoryDescriptions[displayFilter] : null;

  return (
    <div data-tools-section id="tools">
      {/* Category descriptions for SEO */}
      {currentCat && (
        <div className="max-w-[800px] mx-auto mb-6 p-6 bg-white rounded-2xl border border-gray-200">
          <h2 className="text-lg font-bold text-gray-900 mb-2">{currentCat.title}</h2>
          <p className="text-sm text-gray-600 leading-relaxed">{currentCat.content}</p>
        </div>
      )}

      {/* Search results header */}
      {search.trim() && (
        <div className="search-results-header">
          <span className="srh-icon">🔍</span>
          <span>نتائج البحث عن: <strong>"{search}"</strong></span>
          <span className="srh-count">{filtered.length} أداة</span>
        </div>
      )}

      {/* Categories — hidden when searching */}
      {!search.trim() && (
        <div className="cats">
          {categories.map((c) => (
            <button key={c.key} id={c.key} onClick={() => { window.location.hash = c.key === "all" ? "" : c.key; }}
              className={`cat-btn ${displayFilter === c.key ? "active" : ""}`}>
              {c.icon} {c.label}
            </button>
          ))}
        </div>
      )}

      {/* Tools Grid */}
      {filtered.length > 0 ? (
        <div className="tools-grid">
          {filtered.map((tool) => (
            <Link key={tool.href} href={tool.href} className="tool-card card-shine">
              <div className="tool-card-inner">
                <span className="tool-icon">{tool.icon}</span>
                <div>
                  <h3 className="tool-title">{tool.title}</h3>
                  <p className="tool-desc">{tool.desc}</p>
                  <span className="tool-open-cue">
                    افتح الأداة
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty">
          <p className="emoji">🔍</p>
          <p>مفيش نتائج</p>
          <p className="text-xs text-gray-400 mt-1">جرّب بحث تاني أو اختار قسم مختلف</p>
          <button onClick={() => { setFilter("all"); }}
            className="mt-4 cat-btn">
            عرض كل الأدوات
          </button>
        </div>
      )}
    </div>
  );
}
