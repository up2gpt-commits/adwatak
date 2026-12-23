// Single source of truth for the tools hub (/tools, /en/tools).
// Generated from the 95 tool catalog entries + tool-metadata.ts + ToolGrid.tsx
// + the en/ar category pages. Do not hand-edit entries; regenerate instead.

export type ToolCategoryKey =
  | "calculators"
  | "converters"
  | "daily"
  | "dev"
  | "generators"
  | "islamic"
  | "text";

export interface ToolCatalogEntry {
  slug: string;
  category: ToolCategoryKey;
  /** Optional per-locale destination when the card no longer lives at /tools/<slug>. */
  hrefAr?: string;
  hrefEn?: string;
  ar: { title: string; desc: string; icon: string };
  /** Omitted for Arabic-only tools that have no English page yet. */
  en?: { title: string; desc: string; icon: string };
}

export interface ToolCategory {
  key: ToolCategoryKey;
  ar: string;
  en: string;
  icon: string;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    key: "calculators",
    ar: "الحاسبات المالية",
    en: "Financial Calculators",
    icon: "🧮",
  },
  {
    key: "converters",
    ar: "محولات الملفات والوحدات",
    en: "Converters",
    icon: "🔄",
  },
  {
    key: "daily",
    ar: "أدوات يومية مفيدة",
    en: "Daily Tools",
    icon: "🌟",
  },
  {
    key: "dev",
    ar: "أدوات تطوير الويب",
    en: "Developer Tools",
    icon: "💻",
  },
  {
    key: "generators",
    ar: "المولدات",
    en: "Generators",
    icon: "⚡",
  },
  {
    key: "islamic",
    ar: "الأدوات الإسلامية",
    en: "Islamic Tools",
    icon: "🕌",
  },
  {
    key: "text",
    ar: "أدوات النصوص والكتابة",
    en: "Text Tools",
    icon: "📝",
  },
];

export const TOOL_CATALOG: ToolCatalogEntry[] = [
  {
    "slug": "car-installment",
    "category": "calculators",
    "ar": {
      "title": "حاسبة تقسيط السيارة",
      "desc": "احسب أقساط تمويل السيارة",
      "icon": "🚗"
    },
    "en": {
      "title": "Car Installment Calculator",
      "desc": "Calculate car loan installments — with down payment, interest rate, and financing period",
      "icon": "🧮"
    }
  },
  {
    "slug": "compound-interest",
    "category": "calculators",
    "ar": {
      "title": "حاسبة الفائدة المركبة",
      "desc": "احسب عائد استثمارك مع الفائدة المركبة",
      "icon": "📈"
    },
    "en": {
      "title": "Compound Interest",
      "desc": "Investment growth calculator",
      "icon": "📈"
    }
  },
  {
    "slug": "date-duration",
    "category": "calculators",
    "ar": {
      "title": "حاسبة المدة بين تاريخين",
      "desc": "الفرق بين تاريخين باليوم والشهر والسنة",
      "icon": "📆"
    },
    "en": {
      "title": "Date Duration Calculator",
      "desc": "Calculate the difference between two dates in days, months, and years",
      "icon": "🧮"
    }
  },
  {
    "slug": "gold-and-currency-prices",
    "category": "calculators",
    "hrefAr": "/gold-price",
    "ar": {
      "title": "أسعار الذهب اليوم",
      "desc": "سعر الذهب في السعودية ومصر والإمارات مع الجداول والسبائك والنصاب",
      "icon": "🥇"
    },
    "en": {
      "title": "Gold & Currency Prices Today",
      "desc": "Live gold prices in USD, SAR and EGP with a table of Arab and world currency exchange rates, auto-refreshed",
      "icon": "🧮"
    }
  },
  {
    "slug": "gold-calculator",
    "category": "calculators",
    "ar": {
      "title": "حاسبة الذهب",
      "desc": "احسب قيمة الذهب والزكاة والنصاب",
      "icon": "🥇"
    },
    "en": {
      "title": "Gold Calculator",
      "desc": "Calculate gold value in SAR — gold zakat, nisab, and today's per gram price",
      "icon": "🧮"
    }
  },
  {
    "slug": "ideal-weight",
    "category": "daily",
    "ar": {
      "title": "حاسبة الوزن المثالي",
      "desc": "احسب وزنك المثالي بناءً على الطول والعمر",
      "icon": "⚖️"
    },
    "en": {
      "title": "Ideal Weight Calculator",
      "desc": "Calculate your ideal weight based on height, age, and gender",
      "icon": "🧮"
    }
  },
  {
    "slug": "installment-calculator",
    "category": "calculators",
    "ar": {
      "title": "حاسبة التقسيط",
      "desc": "احسب قيمة القسط لأي عملية تقسيط",
      "icon": "📊"
    },
    "en": {
      "title": "Installment Calculator",
      "desc": "Calculate installment payments for any purchase — cars, electronics, shopping",
      "icon": "🧮"
    }
  },
  {
    "slug": "emi-calculator",
    "category": "calculators",
    "ar": {
      "title": "حاسبة EMI",
      "desc": "احسب القسط الشهري الثابت للقروض مع جدول أقساط واضح",
      "icon": "🏦"
    },
    "en": {
      "title": "EMI Calculator",
      "desc": "Calculate the fixed monthly installment for any loan with a clear repayment schedule",
      "icon": "🏦"
    }
  },
  {
    "slug": "best-bank-egypt",
    "category": "calculators",
    "ar": {
      "title": "أي بنك يناسبك في مصر؟",
      "desc": "أداة ترشيح ومقارنة البنوك المصرية حسب احتياجك",
      "icon": "🏦"
    },
    "en": {
      "title": "Best Bank in Egypt",
      "desc": "Compare Egyptian banks and get your top 3 matches based on your needs",
      "icon": "🏦"
    }
  },
  {
    "slug": "loan-calculator",
    "category": "calculators",
    "ar": {
      "title": "حاسبة القرض الشخصي",
      "desc": "احسب أقساط القرض الشخصي",
      "icon": "💰"
    },
    "en": {
      "title": "Loan Calculator",
      "desc": "Personal loan payment calculator",
      "icon": "💰"
    }
  },
  {
    "slug": "mortgage-calculator",
    "category": "calculators",
    "ar": {
      "title": "حاسبة القرض العقاري",
      "desc": "احسب القسط الشهري مع جدول الاستهلاك",
      "icon": "🏠"
    },
    "en": {
      "title": "Mortgage Calculator",
      "desc": "Calculate monthly payments and amortization",
      "icon": "🏠"
    }
  },
  {
    "slug": "percentage-calculator",
    "category": "calculators",
    "ar": {
      "title": "حاسبة النسبة المئوية",
      "desc": "حساب النسبة المئوية بثلاث طرق",
      "icon": "🧮"
    },
    "en": {
      "title": "Percentage Calculator",
      "desc": "Calculate percentages three ways — fast and accurate",
      "icon": "🧮"
    }
  },
  {
    "slug": "profit-margin",
    "category": "calculators",
    "ar": {
      "title": "حاسبة هامش الربح",
      "desc": "احسب هامش الربح والمارك أب",
      "icon": "📈"
    },
    "en": {
      "title": "Profit Margin",
      "desc": "Margin and markup calculator",
      "icon": "📐"
    }
  },
  {
    "slug": "salary-calculator",
    "category": "calculators",
    "ar": {
      "title": "حاسبة الراتب الصافي",
      "desc": "راتبك بعد التأمينات والاستقطاعات",
      "icon": "💵"
    },
    "en": {
      "title": "Salary Calculator",
      "desc": "Gross to net salary",
      "icon": "💵"
    }
  },
  {
    "slug": "saudi-salary-calculator",
    "category": "calculators",
    "ar": {
      "title": "حاسبة الراتب السعودي",
      "desc": "احسب راتبك الصافي مع خصومات GOSI وساند — للسعوديين والمقيمين",
      "icon": "💵"
    },
    "en": {
      "title": "Saudi Salary Calculator",
      "desc": "Net salary after GOSI and Saned deductions",
      "icon": "💵"
    }
  },
  {
    "slug": "uae-salary-calculator",
    "category": "calculators",
    "ar": {
      "title": "حاسبة الراتب الإماراتي",
      "desc": "احسب راتبك الصافي مع خصم التقاعد وتأمين البطالة — الإمارات",
      "icon": "💳"
    },
    "en": {
      "title": "UAE Salary Calculator",
      "desc": "Net salary after pension and UI deductions",
      "icon": "💳"
    }
  },
  {
    "slug": "vat-calculator",
    "category": "calculators",
    "ar": {
      "title": "حاسبة الضريبة المضافة",
      "desc": "احسب VAT — السعودية 15٪ أو الإمارات 5٪",
      "icon": "🏛️"
    },
    "en": {
      "title": "VAT Calculator",
      "desc": "Calculate VAT — Saudi Arabia 15%, UAE 5%, Egypt 14%, Bahrain 10%",
      "icon": "🧮"
    }
  },
  {
    "slug": "color-converter",
    "category": "converters",
    "ar": {
      "title": "تحويل الألوان",
      "desc": "HEX ↔ RGB ↔ HSL مع معاينة",
      "icon": "🎨"
    },
    "en": {
      "title": "Color Converter",
      "desc": "HEX ↔ RGB ↔ HSL with preview",
      "icon": "🎨"
    }
  },
  {
    "slug": "currency-converter",
    "category": "converters",
    "ar": {
      "title": "محوّل العملات",
      "desc": "تحويل بين العملات العربية والعالمية",
      "icon": "💱"
    },
    "en": {
      "title": "Currency Converter",
      "desc": "Convert between Arabic and world currencies — SAR, USD, EUR, GBP, AED with live rates",
      "icon": "🔄"
    }
  },
  {
    "slug": "hijri-converter",
    "category": "converters",
    "ar": {
      "title": "تحويل هجري ↔ ميلادي",
      "desc": "حوّل التاريخ بين الهجري والميلادي",
      "icon": "📅"
    },
    "en": {
      "title": "Hijri ↔ Gregorian Converter",
      "desc": "Convert dates between Hijri and Gregorian — accurate date converter with current Hijri year",
      "icon": "🔄"
    }
  },
  {
    "slug": "pixel-converter",
    "category": "converters",
    "ar": {
      "title": "محول البكسل",
      "desc": "تحويل البكسل إلى سنتيمتر وبوصة",
      "icon": "📏"
    },
    "en": {
      "title": "Pixel Converter",
      "desc": "Convert pixels to centimeters, inches, and points — and reverse",
      "icon": "🔄"
    }
  },
  {
    "slug": "temperature-converter",
    "category": "converters",
    "ar": {
      "title": "محول درجة الحرارة",
      "desc": "تحويل بين مئوية وفهرنهايت وكلفن",
      "icon": "🌡️"
    },
    "en": {
      "title": "Temperature Converter",
      "desc": "Convert temperatures between Celsius, Fahrenheit, and Kelvin",
      "icon": "🔄"
    }
  },
  {
    "slug": "timezone-converter",
    "category": "converters",
    "ar": {
      "title": "محول المنطقة الزمنية",
      "desc": "تحويل الوقت بين المناطق الزمنية",
      "icon": "🕐"
    },
    "en": {
      "title": "Timezone Converter",
      "desc": "Convert time between different timezones — support for 100+ cities",
      "icon": "🔄"
    }
  },
  {
    "slug": "unit-converter",
    "category": "converters",
    "ar": {
      "title": "تحويل الوحدات",
      "desc": "الطول والوزن والحجم والحرارة",
      "icon": "📐"
    },
    "en": {
      "title": "Unit Converter",
      "desc": "Length, weight, volume, temperature",
      "icon": "📐"
    }
  },
  {
    "slug": "age-calculator",
    "category": "daily",
    "ar": {
      "title": "حاسبة العمر",
      "desc": "عمرك بالهجري والميلادي وأبراجك",
      "icon": "🎂"
    },
    "en": {
      "title": "Age Calculator",
      "desc": "Calculate your age in Hijri and Gregorian — years, months, days, and your zodiac sign",
      "icon": "🧰"
    }
  },
  {
    "slug": "background-remover",
    "category": "daily",
    "ar": {
      "title": "إزالة خلفية الصورة",
      "desc": "أزل الخلفية من أي صورة بالذكاء الاصطناعي",
      "icon": "🖼️"
    },
    "en": {
      "title": "Background Remover",
      "desc": "Remove background from any image with AI — free, no signup, no watermark",
      "icon": "🧰"
    }
  },
  {
    "slug": "bmi-calculator",
    "category": "daily",
    "ar": {
      "title": "حاسبة BMI",
      "desc": "مؤشر كتلة الجسم — وزنك المثالي",
      "icon": "⚖️"
    },
    "en": {
      "title": "BMI Calculator",
      "desc": "Body Mass Index — check your ideal weight",
      "icon": "⚖️"
    }
  },
  {
    "slug": "calorie-calculator",
    "category": "daily",
    "ar": {
      "title": "حاسبة السعرات الحرارية",
      "desc": "احسب احتياجك اليومي من السعرات",
      "icon": "🔥"
    },
    "en": {
      "title": "Calorie Calculator",
      "desc": "Daily calorie needs calculator",
      "icon": "🔥"
    }
  },
  {
    "slug": "food-calorie-analyzer",
    "category": "daily",
    "ar": {
      "title": "محلل السعرات بالصور",
      "desc": "صور طعامك واحصل على تفاصيل السعرات بالذكاء الاصطناعي",
      "icon": "📸"
    },
    "en": {
      "title": "Food Calorie Analyzer",
      "desc": "Calorie analysis from food photo",
      "icon": "📸"
    }
  },
  {
    "slug": "image-compressor",
    "category": "daily",
    "ar": {
      "title": "ضغط الصور",
      "desc": "تقليل حجم ملفات الصور بجودة عالية",
      "icon": "📦"
    },
    "en": {
      "title": "Image Compressor",
      "desc": "Reduce image file size — compress JPG and PNG while maintaining quality",
      "icon": "🧰"
    }
  },
  {
    "slug": "image-resizer",
    "category": "daily",
    "ar": {
      "title": "تغيير حجم الصور",
      "desc": "تغيير أبعاد الصور مجاناً",
      "icon": "📐"
    },
    "en": {
      "title": "Image Resizer",
      "desc": "Resize images for free — scale up or down without quality loss",
      "icon": "🧰"
    }
  },
  {
    "slug": "image-to-pdf",
    "category": "converters",
    "ar": {
      "title": "صورة إلى PDF",
      "desc": "حوّل الصور إلى ملف PDF",
      "icon": "🖼️"
    },
    "en": {
      "title": "Image to PDF",
      "desc": "Convert images to PDF — fast conversion with support for multiple images",
      "icon": "🖼️"
    }
  },
  {
    "slug": "image-to-text",
    "category": "daily",
    "ar": {
      "title": "استخراج النص من الصور",
      "desc": "استخرج النصوص من الصور باستخدام OCR",
      "icon": "👁️"
    },
    "en": {
      "title": "Image to Text (OCR)",
      "desc": "Extract text from images using OCR — supports Arabic and English for free",
      "icon": "🧰"
    }
  },
  {
    "slug": "mosquito-repellent",
    "category": "daily",
    "ar": {
      "title": "طارد الناموس بالترددات",
      "desc": "طرد الناموس والبعوض بتردد 15000 هرتز",
      "icon": "🦟"
    },
    "en": {
      "title": "Mosquito Repellent Sound",
      "desc": "15,000 Hz high-frequency mosquito deterrent",
      "icon": "🦟"
    }
  },
  {
    "slug": "ovulation-calculator",
    "category": "daily",
    "ar": {
      "title": "حاسبة الإباضة",
      "desc": "احسب أيام الإباضة ونافذة الخصوبة",
      "icon": "💡"
    },
    "en": {
      "title": "Ovulation Calculator",
      "desc": "Track your fertile window and ovulation days",
      "icon": "💡"
    }
  },
  {
    "slug": "pdf-compressor",
    "category": "converters",
    "ar": {
      "title": "ضغط ملفات PDF",
      "desc": "تقليل حجم ملفات PDF بجودة عالية",
      "icon": "📦"
    },
    "en": {
      "title": "PDF Compressor",
      "desc": "Reduce PDF file size — smart compression while maintaining quality",
      "icon": "🧰"
    }
  },
  {
    "slug": "pdf-merger",
    "category": "converters",
    "ar": {
      "title": "دمج ملفات PDF",
      "desc": "ادمج عدة PDF في ملف واحد",
      "icon": "📎"
    },
    "en": {
      "title": "PDF Merger",
      "desc": "Merge multiple PDF files into one — free and fast with no watermark",
      "icon": "📎"
    }
  },
  {
    "slug": "pdf-splitter",
    "category": "converters",
    "ar": {
      "title": "تقسيم ملفات PDF",
      "desc": "قسّم PDF إلى صفحات منفصلة",
      "icon": "✂️"
    },
    "en": {
      "title": "PDF Splitter",
      "desc": "Split PDF into separate pages — extract specific pages or split every page",
      "icon": "🧰"
    }
  },
  {
    "slug": "pdf-to-jpg",
    "category": "converters",
    "ar": {
      "title": "تحويل PDF إلى صور",
      "desc": "تحويل صفحات PDF إلى صور JPG/PNG",
      "icon": "🖼️"
    },
    "en": {
      "title": "PDF to JPG / PNG",
      "desc": "Convert PDF pages to images — free and private",
      "icon": "🖼️"
    }
  },
  {
    "slug": "pdf-to-word",
    "category": "converters",
    "ar": {
      "title": "PDF إلى Word",
      "desc": "تحويل ملفات PDF إلى نصوص Word قابلة للتعديل",
      "icon": "📄"
    },
    "en": {
      "title": "PDF to Word",
      "desc": "Convert PDF to editable Word text — local processing, no file upload needed",
      "icon": "🧰"
    }
  },
  {
    "slug": "pregnancy-calculator",
    "category": "daily",
    "ar": {
      "title": "حاسبة الحمل",
      "desc": "احسب موعد الولادة وأسبوع الحمل الحالي",
      "icon": "🤰"
    },
    "en": {
      "title": "Pregnancy Calculator",
      "desc": "Calculate due date, week, and trimester",
      "icon": "🤰"
    }
  },
  {
    "slug": "silence-remover",
    "category": "daily",
    "ar": {
      "title": "مزيل الصمت من الصوت",
      "desc": "احذف الصمت من البودكاست والتسجيلات بسهولة",
      "icon": "🔇"
    },
    "en": {
      "title": "Silence Remover",
      "desc": "Remove or shorten silence from podcasts and recordings",
      "icon": "🔇"
    }
  },
  {
    "slug": "stopwatch",
    "category": "daily",
    "ar": {
      "title": "ساعة إيقاف + مؤقت",
      "desc": "ساعة إيقاف مع لفات ومؤقت",
      "icon": "⏱️"
    },
    "en": {
      "title": "Stopwatch + Timer",
      "desc": "Stopwatch with laps and countdown timer",
      "icon": "⏱️"
    }
  },
  {
    "slug": "today-matches",
    "category": "daily",
    "ar": {
      "title": "مباريات اليوم",
      "desc": "مواعيد مباريات اليوم ونتائجها المباشرة لحظة بلحظة",
      "icon": "⚽"
    },
    "en": {
      "title": "Today's Football Matches",
      "desc": "Today's fixtures, kick-off times and live scores",
      "icon": "⚽"
    }
  },
  {
    "slug": "video-silence-remover",
    "category": "daily",
    "ar": {
      "title": "مزيل الصمت من الفيديو",
      "desc": "احذف فترات الصمت من الفيديو وصدّر MP4 بجودة عالية",
      "icon": "🎬"
    },
    "en": {
      "title": "Video Silence Remover",
      "desc": "Remove silent parts from video — high-quality MP4",
      "icon": "🎬"
    }
  },
  {
    "slug": "audio-extractor",
    "category": "converters",
    "ar": {
      "title": "استخراج الصوت من الفيديو",
      "desc": "حوّل الفيديو إلى MP3 أو WAV واستخرج الصوت بجودة عالية داخل المتصفح",
      "icon": "🎵"
    },
    "en": {
      "title": "Audio Extractor",
      "desc": "Extract audio from video and convert MP4 to MP3 or WAV in your browser",
      "icon": "🎵"
    }
  },
  {
    "slug": "word-to-pdf",
    "category": "converters",
    "ar": {
      "title": "تحويل Word إلى PDF",
      "desc": "تحويل ملفات Word .docx إلى PDF مجاناً",
      "icon": "📄"
    },
    "en": {
      "title": "Word to PDF Converter",
      "desc": "Convert .docx to PDF — free and private",
      "icon": "📄"
    }
  },
  {
    "slug": "youtube-thumbnail-downloader",
    "category": "daily",
    "ar": {
      "title": "تحميل ثامبنيل يوتيوب",
      "desc": "صور مصغرة لفيديوهات يوتيوب بجودة عالية",
      "icon": "▶️"
    },
    "en": {
      "title": "YouTube Thumbnail Downloader",
      "desc": "Download YouTube thumbnails in HD and 4K — free, no signup",
      "icon": "🧰"
    }
  },
  {
    "slug": "base64-encoder",
    "category": "dev",
    "ar": {
      "title": "Base64 Encoder",
      "desc": "تشفير وفك تشفير Base64",
      "icon": "🔄"
    },
    "en": {
      "title": "Base64 Encoder",
      "desc": "Encode and decode Base64 for text and images",
      "icon": "🔄"
    }
  },
  {
    "slug": "css-minifier",
    "category": "dev",
    "ar": {
      "title": "تصغير CSS",
      "desc": "Minify و Format أكواد CSS",
      "icon": "🎨"
    },
    "en": {
      "title": "CSS Minifier",
      "desc": "Minify and format CSS code in one click",
      "icon": "🗜️"
    }
  },
  {
    "slug": "encoder",
    "category": "dev",
    "ar": {
      "title": "أداة ترميز URL",
      "desc": "تشفير وفك تشفير الروابط",
      "icon": "🔗"
    },
    "en": {
      "title": "URL Encoder",
      "desc": "Instant URL encode, decode, and escape",
      "icon": "🔗"
    }
  },
  {
    "slug": "encryption-tool",
    "category": "dev",
    "ar": {
      "title": "أداة التشفير",
      "desc": "تشفير وفك تشفير النصوص بأمان",
      "icon": "🔐"
    },
    "en": {
      "title": "Encryption Tool",
      "desc": "Encryption tool to encrypt and decrypt text with symmetric ciphers in your browser. A fast, private free tool for developers and anyone securing text.",
      "icon": "🔐"
    }
  },
  {
    "slug": "hash-generator",
    "category": "dev",
    "ar": {
      "title": "Hash Generator",
      "desc": "MD5, SHA-1, SHA-256, SHA-512",
      "icon": "#️⃣"
    },
    "en": {
      "title": "Hash Generator",
      "desc": "MD5, SHA-1, SHA-256, SHA-512 instant hashes",
      "icon": "#️⃣"
    }
  },
  {
    "slug": "ip-lookup",
    "category": "dev",
    "ar": {
      "title": "البحث عن IP",
      "desc": "الكشف عن معلومات أي عنوان IP",
      "icon": "🌐"
    },
    "en": {
      "title": "IP Lookup",
      "desc": "Look up any IP address geographic info",
      "icon": "🌐"
    }
  },
  {
    "slug": "json-formatter",
    "category": "dev",
    "ar": {
      "title": "JSON Formatter",
      "desc": "تنسيق وتجميل والتحقق من JSON",
      "icon": "📋"
    },
    "en": {
      "title": "JSON Formatter",
      "desc": "Format, beautify, and validate JSON with syntax highlighting",
      "icon": "📋"
    }
  },
  {
    "slug": "keyword-research",
    "category": "dev",
    "ar": {
      "title": "أداة الكلمات المفتاحية",
      "desc": "ابحث عن كلمات مفتاحية مقترحة",
      "icon": "🔎"
    },
    "en": {
      "title": "Keyword Research",
      "desc": "Find suggested keywords for SEO growth",
      "icon": "🎯"
    }
  },
  {
    "slug": "markdown-editor",
    "category": "dev",
    "ar": {
      "title": "محرر ماركداون",
      "desc": "كتابة Markdown مع معاينة مباشرة",
      "icon": "📝"
    },
    "en": {
      "title": "Markdown Editor",
      "desc": "Write Markdown with live preview",
      "icon": "✏️"
    }
  },
  {
    "slug": "seo-audit",
    "category": "dev",
    "ar": {
      "title": "SEO Audit",
      "desc": "تدقيق وتحليل السيو لأي موقع",
      "icon": "🔍"
    },
    "en": {
      "title": "SEO Audit",
      "desc": "Complete SEO analysis and error report",
      "icon": "🔍"
    }
  },
  {
    "slug": "seo-content-generator",
    "category": "dev",
    "ar": {
      "title": "مولد محتوى SEO",
      "desc": "توليد محتوى محسّن لمحركات البحث",
      "icon": "📝"
    },
    "en": {
      "title": "SEO Content Generator",
      "desc": "Generate SEO-optimized content with AI",
      "icon": "✨"
    }
  },
  {
    "slug": "uuid-generator",
    "category": "dev",
    "ar": {
      "title": "مولّد UUID",
      "desc": "توليد المعرفات الفريدة v4/v7",
      "icon": "🆔"
    },
    "en": {
      "title": "UUID Generator",
      "desc": "Unique v4/v7 IDs for databases and APIs",
      "icon": "🔑"
    }
  },
  {
    "slug": "ai-essay-writer",
    "category": "generators",
    "ar": {
      "title": "كاتب المقالات AI",
      "desc": "كتابة مقالات متكاملة بالذكاء الاصطناعي",
      "icon": "✍️"
    },
    "en": {
      "title": "AI Essay Writer",
      "desc": "Write complete articles with AI — choose topic, type, and length",
      "icon": "⚙️"
    }
  },
  {
    "slug": "barcode-generator",
    "category": "generators",
    "ar": {
      "title": "مولد الباركود",
      "desc": "إنشاء باركود احترافي لأي منتج",
      "icon": "📊"
    },
    "en": {
      "title": "Barcode Generator",
      "desc": "Generate barcodes for products",
      "icon": "📊"
    }
  },
  {
    "slug": "invoice-generator",
    "category": "generators",
    "ar": {
      "title": "مولد الفواتير",
      "desc": "فاتورة احترافية",
      "icon": "🧾"
    },
    "en": {
      "title": "Invoice Generator",
      "desc": "Professional invoice creator",
      "icon": "🧾"
    }
  },
  {
    "slug": "name-generator",
    "category": "generators",
    "ar": {
      "title": "مولد أسماء",
      "desc": "أسماء عربية وإنجليزية",
      "icon": "👤"
    },
    "en": {
      "title": "Name Generator",
      "desc": "Arabic and English name generator",
      "icon": "👤"
    }
  },
  {
    "slug": "password-generator",
    "category": "generators",
    "ar": {
      "title": "مولد كلمات السر",
      "desc": "كلمات سر قوية وآمنة",
      "icon": "🔐"
    },
    "en": {
      "title": "Password Generator",
      "desc": "Secure random passwords",
      "icon": "🔐"
    }
  },
  {
    "slug": "qr-generator",
    "category": "generators",
    "ar": {
      "title": "مولد QR Code",
      "desc": "إنشاء QR Code لرابط أو نص",
      "icon": "🔳"
    },
    "en": {
      "title": "QR Code Generator",
      "desc": "Create QR codes for URLs or text",
      "icon": "🔳"
    }
  },
  {
    "slug": "qr-reader",
    "category": "generators",
    "ar": {
      "title": "قارئ QR Code",
      "desc": "اقرأ رموز QR من الصور أو الكاميرا",
      "icon": "📷"
    },
    "en": {
      "title": "QR Code Reader",
      "desc": "Read QR codes from images or camera — fast and accurate reader",
      "icon": "⚙️"
    }
  },
  {
    "slug": "random-number",
    "category": "generators",
    "ar": {
      "title": "مولد أرقام عشوائية",
      "desc": "أرقام عشوائية بين نطاق محدد",
      "icon": "🎲"
    },
    "en": {
      "title": "Random Number Generator",
      "desc": "Random numbers within a range",
      "icon": "🎲"
    }
  },
  {
    "slug": "signature-maker",
    "category": "generators",
    "ar": {
      "title": "صانع التوقيع الإلكتروني",
      "desc": "أنشئ توقيعك بكتابته أو رسمه ونزّله PNG شفاف",
      "icon": "✍️"
    },
    "en": {
      "title": "Signature Maker",
      "desc": "Create a professional digital signature — draw or type your signature and download as transparent PNG free",
      "icon": "⚙️"
    }
  },
  {
    "slug": "whatsapp-link",
    "category": "generators",
    "ar": {
      "title": "رابط واتساب مباشر",
      "desc": "رابط يفتح واتساب مباشرة",
      "icon": "💬"
    },
    "en": {
      "title": "WhatsApp Link",
      "desc": "Direct chat link with pre-filled message",
      "icon": "💬"
    }
  },
  {
    "slug": "whatsapp-audio-stickers",
    "category": "generators",
    "ar": {
      "title": "ملصقات واتساب بالصوت",
      "desc": "حوّل فيديو قصيراً إلى ملصق WebP وصوت WAV، أو تصفّح معرض الستيكرات",
      "icon": "🎙️"
    },
    "en": {
      "title": "WhatsApp Audio Stickers",
      "desc": "Turn short videos into WebP stickers with separate WAV audio",
      "icon": "🎙️"
    }
  },
  {
    "slug": "fidyah-kaffarah",
    "category": "islamic",
    "ar": {
      "title": "حاسبة الفدية والكفارة",
      "desc": "احسب كفارة اليمين والجماع والظهار والفدية",
      "icon": "⚖️"
    },
    "en": {
      "title": "Fidyah & Kaffarah Calculator",
      "desc": "Calculate expiation for oaths and more",
      "icon": "⚖️"
    }
  },
  {
    "slug": "inheritance-calculator",
    "category": "islamic",
    "ar": {
      "title": "حاسبة الميراث الإسلامي",
      "desc": "احسب أنصبة الميراث حسب الشريعة",
      "icon": "📜"
    },
    "en": {
      "title": "Islamic Inheritance Calculator",
      "desc": "Calculate inheritance shares per Islamic law",
      "icon": "📜"
    }
  },
  {
    "slug": "prayer-times",
    "category": "islamic",
    "ar": {
      "title": "مواقيت الصلاة",
      "desc": "مواقيت الصلاة حسب موقعك الجغرافي",
      "icon": "🕐"
    },
    "en": {
      "title": "Prayer Times",
      "desc": "Prayer times based on your location",
      "icon": "🕐"
    }
  },
  {
    "slug": "qibla-camera",
    "category": "islamic",
    "ar": {
      "title": "اتجاه القبلة بالكاميرا",
      "desc": "القبلة بالكاميرا بدون تحميل — AR مباشر",
      "icon": "📸"
    },
    "en": {
      "title": "Qibla Camera",
      "desc": "AR camera — see the Kaaba direction live",
      "icon": "📸"
    }
  },
  {
    "slug": "qibla-direction",
    "category": "islamic",
    "ar": {
      "title": "اتجاه القبلة",
      "desc": "اعرف اتجاه القبلة من موقعك",
      "icon": "🧭"
    },
    "en": {
      "title": "Qibla Direction",
      "desc": "Find Qibla from your location",
      "icon": "🧭"
    }
  },
  {
    "slug": "tasbeeh-counter",
    "category": "islamic",
    "ar": {
      "title": "المسبحة الإلكترونية",
      "desc": "عداد تسبيح وأذكار مع حفظ تلقائي وأهداف",
      "icon": "📿"
    },
    "en": {
      "title": "Tasbeeh Counter",
      "desc": "Digital tasbeeh with auto-save and targets",
      "icon": "📿"
    }
  },
  {
    "slug": "umrah-calculator",
    "category": "islamic",
    "ar": {
      "title": "حاسبة العمرة",
      "desc": "احسب تكاليف العمرة مع جدول المناسك",
      "icon": "🕋"
    },
    "en": {
      "title": "Umrah Calculator",
      "desc": "Umrah costs with rituals schedule",
      "icon": "🕋"
    }
  },
  {
    "slug": "zakat-calculator",
    "category": "islamic",
    "ar": {
      "title": "حاسبة الزكاة",
      "desc": "زكاة المال والذهب والأسهم",
      "icon": "🕌"
    },
    "en": {
      "title": "Zakat Calculator",
      "desc": "Zakat on money, gold, and stocks",
      "icon": "🕌"
    }
  },
  {
    "slug": "ai-content-detector",
    "category": "text",
    "ar": {
      "title": "كاشف المحتوى AI",
      "desc": "اكتشف إذا كان النص من كتابة بشرية أو AI",
      "icon": "🤖"
    },
    "en": {
      "title": "AI Content Detector",
      "desc": "Detect AI vs human-written text",
      "icon": "🤖"
    }
  },
  {
    "slug": "arabic-lorem",
    "category": "text",
    "ar": {
      "title": "مولد النص العربي",
      "desc": "نص عربي للتصميم والمشاريع",
      "icon": "📃"
    },
    "en": {
      "title": "Arabic Lorem Ipsum",
      "desc": "Arabic placeholder text for designs",
      "icon": "📃"
    }
  },
  {
    "slug": "ats-resume-checker",
    "category": "text",
    "ar": {
      "title": "مدقق السيرة الذاتية ATS",
      "desc": "حلل سيرتك الذاتية مقابل أي وصف وظيفي—درجة التوافق والكلمات المفتاحية",
      "icon": "📄"
    },
    "en": {
      "title": "ATS Resume Checker",
      "desc": "Analyze your resume against any job description — keyword matching, match score, and optimization suggestions",
      "icon": "📄"
    }
  },
  {
    "slug": "bio-generator",
    "category": "text",
    "ar": {
      "title": "مولد السيرة الذاتية",
      "desc": "إنشاء سيرة ذاتية جذابة لمواقع السوشيال ميديا",
      "icon": "👤"
    },
    "en": {
      "title": "Bio Generator",
      "desc": "Create an attractive bio — for social media and professional profiles",
      "icon": "📝"
    }
  },
  {
    "slug": "grammar-checker",
    "category": "text",
    "ar": {
      "title": "المدقق النحوي",
      "desc": "تدقيق الأخطاء النحوية والإملائية",
      "icon": "📝"
    },
    "en": {
      "title": "Grammar Checker",
      "desc": "Check spelling and punctuation",
      "icon": "✍️"
    }
  },
  {
    "slug": "lorem-ipsum",
    "category": "text",
    "ar": {
      "title": "مولد Lorem Ipsum (إنجليزي)",
      "desc": "نص لوريم إيبسوم لاتيني للنماذج والتصاميم",
      "icon": "🔤"
    },
    "en": {
      "title": "English Lorem Ipsum Generator",
      "desc": "Generate English Lorem Ipsum placeholder text — random paragraphs for mockups, designs, and prototypes",
      "icon": "📝"
    }
  },
  {
    "slug": "number-to-words",
    "category": "text",
    "ar": {
      "title": "تحويل الأرقام لحروف",
      "desc": "الأرقام إلى كلمات عربية",
      "icon": "🔢"
    },
    "en": {
      "title": "Numbers to Words",
      "desc": "Convert numbers to English words",
      "icon": "🔢"
    }
  },
  {
    "slug": "paraphrasing-tool",
    "category": "text",
    "ar": {
      "title": "إعادة الصياغة",
      "desc": "إعادة كتابة النص بأسلوب جديد",
      "icon": "✏️"
    },
    "en": {
      "title": "Paraphrasing Tool",
      "desc": "Rewrite text in a new style",
      "icon": "✏️"
    }
  },
  {
    "slug": "plagiarism-checker",
    "category": "text",
    "ar": {
      "title": "مدقق الانتحال",
      "desc": "كشف النصوص المنسوخة وتقييم الأصالة",
      "icon": "🚫"
    },
    "en": {
      "title": "Plagiarism Checker",
      "desc": "Check text originality",
      "icon": "🚫"
    }
  },
  {
    "slug": "social-character-counter",
    "category": "text",
    "ar": {
      "title": "عداد حروف السوشيال",
      "desc": "Twitter, Instagram, TikTok والمزيد",
      "icon": "📱"
    },
    "en": {
      "title": "Social Media Character Counter",
      "desc": "Count characters for Twitter, Instagram, TikTok posts — stay within limits",
      "icon": "📱"
    }
  },
  {
    "slug": "text-case",
    "category": "text",
    "ar": {
      "title": "تحويل حالة النص",
      "desc": "أحرف كبيرة أو صغيرة أو عنوان",
      "icon": "🔤"
    },
    "en": {
      "title": "Text Case Converter",
      "desc": "Upper, lower, title, sentence case",
      "icon": "🔤"
    }
  },
  {
    "slug": "text-cleaner",
    "category": "text",
    "ar": {
      "title": "تنظيف النص",
      "desc": "إزالة المسافات والروابط والعلامات",
      "icon": "🧹"
    },
    "en": {
      "title": "Text Cleaner",
      "desc": "Remove spaces, breaks, HTML tags",
      "icon": "🧹"
    }
  },
  {
    "slug": "text-compare",
    "category": "text",
    "ar": {
      "title": "مقارنة النصوص",
      "desc": "قارن بين نصين واكتشف الفروقات",
      "icon": "⚖️"
    },
    "en": {
      "title": "Text Compare",
      "desc": "Compare two texts and find differences",
      "icon": "⚖️"
    }
  },
  {
    "slug": "typing-test",
    "category": "text",
    "ar": {
      "title": "اختبار سرعة الكتابة",
      "desc": "قياس سرعة طباعتك بالعربية والإنجليزية",
      "icon": "⌨️"
    },
    "en": {
      "title": "Typing Speed Test",
      "desc": "Measure your typing speed in Arabic and English — interactive typing test",
      "icon": "📝"
    }
  },
  {
    "slug": "word-counter",
    "category": "text",
    "ar": {
      "title": "عداد الكلمات والحروف",
      "desc": "عداد الكلمات والحروف والجمل للنص",
      "icon": "📝"
    },
    "en": {
      "title": "Word Counter",
      "desc": "Count words, characters, and sentences",
      "icon": "📝"
    }
  },
  {
    "slug": "egyptian-audio-stickers",
    "category": "generators",
    "ar": {
      "title": "ستيكرات واتساب بالصوت المصري",
      "desc": "مكتبة ستيكرات صوتية مصرية جاهزة للتحميل والمعاينة",
      "icon": "🎙️"
    },
    "en": {
      "title": "Egyptian WhatsApp Audio Stickers",
      "desc": "Ready Egyptian audio sticker library with previews and downloads",
      "icon": "🎙️"
    }
  },
  {
    "slug": "menha-eligibility",
    "category": "daily",
    "ar": {
      "title": "فحص أهلية منحة العمالة غير المنتظمة 1500 جنيه",
      "desc": "أداة تفاعلية تفحص استحقاقك لمنحة العمالة غير المنتظمة في 30 ثانية مع الأوراق المطلوبة وموعد الصرف",
      "icon": "🧾"
    }
  }
];
