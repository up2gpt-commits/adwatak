export type QiblaFaq = {
  qAr: string;
  qEn: string;
  aAr: string;
  aEn: string;
};

export type QiblaCity = {
  ar: string;
  en: string;
  countryAr: string;
  countryEn: string;
  lat: number;
  lng: number;
};

export const QIBLA_CITIES: QiblaCity[] = [
  {
    ar: "الرياض",
    en: "Riyadh",
    countryAr: "السعودية",
    countryEn: "Saudi Arabia",
    lat: 24.7136,
    lng: 46.6753,
  },
  {
    ar: "جدة",
    en: "Jeddah",
    countryAr: "السعودية",
    countryEn: "Saudi Arabia",
    lat: 21.5433,
    lng: 39.1728,
  },
  {
    ar: "الدمام",
    en: "Dammam",
    countryAr: "السعودية",
    countryEn: "Saudi Arabia",
    lat: 26.4207,
    lng: 50.0888,
  },
  {
    ar: "أبها",
    en: "Abha",
    countryAr: "السعودية",
    countryEn: "Saudi Arabia",
    lat: 18.2465,
    lng: 42.5117,
  },
  {
    ar: "المدينة المنورة",
    en: "Medina",
    countryAr: "السعودية",
    countryEn: "Saudi Arabia",
    lat: 24.5247,
    lng: 39.5692,
  },
  {
    ar: "القاهرة",
    en: "Cairo",
    countryAr: "مصر",
    countryEn: "Egypt",
    lat: 30.0444,
    lng: 31.2357,
  },
  {
    ar: "الإسكندرية",
    en: "Alexandria",
    countryAr: "مصر",
    countryEn: "Egypt",
    lat: 31.2001,
    lng: 29.9187,
  },
  {
    ar: "دبي",
    en: "Dubai",
    countryAr: "الإمارات",
    countryEn: "UAE",
    lat: 25.2048,
    lng: 55.2708,
  },
  {
    ar: "أبوظبي",
    en: "Abu Dhabi",
    countryAr: "الإمارات",
    countryEn: "UAE",
    lat: 24.4539,
    lng: 54.3773,
  },
  {
    ar: "الدوحة",
    en: "Doha",
    countryAr: "قطر",
    countryEn: "Qatar",
    lat: 25.2854,
    lng: 51.531,
  },
  {
    ar: "مدينة الكويت",
    en: "Kuwait City",
    countryAr: "الكويت",
    countryEn: "Kuwait",
    lat: 29.3759,
    lng: 47.9774,
  },
  {
    ar: "المنامة",
    en: "Manama",
    countryAr: "البحرين",
    countryEn: "Bahrain",
    lat: 26.2285,
    lng: 50.586,
  },
  {
    ar: "مسقط",
    en: "Muscat",
    countryAr: "عمان",
    countryEn: "Oman",
    lat: 23.588,
    lng: 58.3829,
  },
  {
    ar: "عمّان",
    en: "Amman",
    countryAr: "الأردن",
    countryEn: "Jordan",
    lat: 31.9454,
    lng: 35.9284,
  },
  {
    ar: "القدس",
    en: "Jerusalem",
    countryAr: "فلسطين",
    countryEn: "Palestine",
    lat: 31.7683,
    lng: 35.2137,
  },
  {
    ar: "بيروت",
    en: "Beirut",
    countryAr: "لبنان",
    countryEn: "Lebanon",
    lat: 33.8938,
    lng: 35.5018,
  },
  {
    ar: "دمشق",
    en: "Damascus",
    countryAr: "سوريا",
    countryEn: "Syria",
    lat: 33.5138,
    lng: 36.2765,
  },
  {
    ar: "بغداد",
    en: "Baghdad",
    countryAr: "العراق",
    countryEn: "Iraq",
    lat: 33.3152,
    lng: 44.3661,
  },
  {
    ar: "الخرطوم",
    en: "Khartoum",
    countryAr: "السودان",
    countryEn: "Sudan",
    lat: 15.5007,
    lng: 32.5599,
  },
  {
    ar: "الرباط",
    en: "Rabat",
    countryAr: "المغرب",
    countryEn: "Morocco",
    lat: 34.0209,
    lng: -6.8416,
  },
  {
    ar: "الدار البيضاء",
    en: "Casablanca",
    countryAr: "المغرب",
    countryEn: "Morocco",
    lat: 33.5731,
    lng: -7.5898,
  },
  {
    ar: "الجزائر",
    en: "Algiers",
    countryAr: "الجزائر",
    countryEn: "Algeria",
    lat: 36.7538,
    lng: 3.0588,
  },
  {
    ar: "تونس",
    en: "Tunis",
    countryAr: "تونس",
    countryEn: "Tunisia",
    lat: 36.8065,
    lng: 10.1815,
  },
  {
    ar: "طرابلس",
    en: "Tripoli",
    countryAr: "ليبيا",
    countryEn: "Libya",
    lat: 32.8872,
    lng: 13.1913,
  },
  {
    ar: "إسطنبول",
    en: "Istanbul",
    countryAr: "تركيا",
    countryEn: "Turkey",
    lat: 41.0082,
    lng: 28.9784,
  },
  {
    ar: "لندن",
    en: "London",
    countryAr: "بريطانيا",
    countryEn: "United Kingdom",
    lat: 51.5074,
    lng: -0.1278,
  },
  {
    ar: "باريس",
    en: "Paris",
    countryAr: "فرنسا",
    countryEn: "France",
    lat: 48.8566,
    lng: 2.3522,
  },
  {
    ar: "نيويورك",
    en: "New York",
    countryAr: "أمريكا",
    countryEn: "USA",
    lat: 40.7128,
    lng: -74.006,
  },
  {
    ar: "جاكرتا",
    en: "Jakarta",
    countryAr: "إندونيسيا",
    countryEn: "Indonesia",
    lat: -6.2088,
    lng: 106.8456,
  },
  {
    ar: "كوالالمبور",
    en: "Kuala Lumpur",
    countryAr: "ماليزيا",
    countryEn: "Malaysia",
    lat: 3.139,
    lng: 101.6869,
  },
  {
    ar: "كراتشي",
    en: "Karachi",
    countryAr: "باكستان",
    countryEn: "Pakistan",
    lat: 24.8607,
    lng: 67.0011,
  },
];

export const QIBLA_FAQS: QiblaFaq[] = [
  {
    qAr: "هل أداة القبلة بالكاميرا دقيقة وموثوقة؟",
    qEn: "Is the camera Qibla tool accurate and reliable?",
    aAr:
      "نعم، تعتمد الأداة على معادلة الدائرة العظمى (Great Circle) لحساب أقصر مسار كروي من موقعك إلى إحداثيات الكعبة المشرفة، وتعرض لك مؤشر جودة فوري (ممتاز / جيد / تقريبي) لتتأكد من ثبات حساس جهازك قبل الصلاة.",
    aEn:
      "Yes. The tool uses the great-circle formula to calculate the shortest path from your location to the Kaaba, and shows an instant quality indicator (Excellent / Good / Approximate) so you can check your device sensor before praying.",
  },
  {
    qAr: "هل تعمل القبلة بالكاميرا على آيفون وأندرويد بدون تحميل تطبيق؟",
    qEn: "Does it work on iPhone and Android without downloading an app?",
    aAr:
      "نعم، تعمل الأداة مباشرة من متصفح Safari على آيفون (iOS 13 فأحدث) ومتصفح Chrome على أندرويد دون الحاجة لتحميل أي تطبيق.",
    aEn:
      "Yes. It works directly in Safari on iPhone (iOS 13 or later) and Chrome on Android, with no app download.",
  },
  {
    qAr: "لماذا تظهر شاشة الكاميرا سوداء أو لا يظهر السهم؟",
    qEn: "Why is the camera screen black or the arrow missing?",
    aAr:
      "يحدث ذلك غالباً بسبب رفض إذن الكاميرا في المتصفح، أو وجود تطبيق آخر يستخدم الكاميرا في الخلفية. افتح إعدادات الموقع في شريط العنوان واسمح بالوصول للكاميرا ومستشعر الحركة ثم أعد تحميل الصفحة.",
    aEn:
      "This usually happens because the browser camera permission was denied or another app is using the camera. Open the site settings from the address bar, allow camera and motion-sensor access, then reload the page.",
  },
  {
    qAr: "ماذا أفعل إذا لم يكن في جهازي حساس بوصلة (جيروسكوب)؟",
    qEn: "What if my device has no compass sensor (gyroscope)?",
    aAr:
      "إذا لم يتوفر مستشعر اتجاه في هاتفك أو كنت تتصفح من جهاز كمبيوتر، ستنتقل الأداة تلقائياً لعرض الزاوية الرقمية الدقيقة للقبلة من موقعك، ويمكنك محاذاتها باستخدام أي بوصلة عادية.",
    aEn:
      "If your phone has no orientation sensor, or you are on a computer, the tool automatically shows the exact numeric Qibla bearing from your location so you can align it with a regular compass.",
  },
  {
    qAr: "هل يتم تصويري أو حفظ موقعي عند استخدام الأداة؟",
    qEn: "Am I being photographed or is my location saved?",
    aAr:
      "لا، الأداة لا تلتقط أو ترفع أي صور من كاميرتك أبداً. يتم تشغيل الكاميرا كخلفية عرض فقط داخل جهازك، ويُحفظ الموقع محلياً في متصفحك لتسريع الاستخدام لاحقاً ويمكنك مسحه في أي وقت.",
    aEn:
      "No. The tool never captures or uploads images from your camera. The camera is only a live background on your device, and the location is stored locally in your browser to speed up future use; you can clear it at any time.",
  },
  {
    qAr: "لماذا يختلف السهم عن محراب مسجدي ببضع درجات؟",
    qEn: "Why does the arrow differ from my mosque's mihrab by a few degrees?",
    aAr:
      "الزاوية نفسها محسوبة بمعادلة الدائرة العظمى فهي دقيقة لأجزاء من الدرجة، لكن السهم يتبع مغناطيسية هاتفك، والحديد والخرسانة والمصاعد والمغانط تحرّفه عدة درجات. أعد المعايرة بحركة الرقم 8 بعيداً عن المعدن، وراقب مؤشر الجودة، وإن بقي المستشعر ضعيفاً فاستخدم الرقم بالدرجات مع بوصلة عادية.",
    aEn:
      "The bearing itself is computed with the great-circle formula and is accurate to a fraction of a degree, but the arrow follows your phone's magnetometer, which steel, concrete, lifts and magnets can deflect by several degrees. Recalibrate with a figure-eight away from metal, check the quality badge, and if the sensor stays poor use the degree number with a physical compass.",
  },
  {
    qAr: "هل تعمل أداة القبلة بالكاميرا على اللابتوب؟",
    qEn: "Can I use the camera Qibla tool on a laptop?",
    aAr:
      "وضع الكاميرا يحتاج إلى مستشعر اتجاه، وهو غير موجود في اللابتوب والحاسوب المكتبي، فلا يدور السهم عليهما. لكن الصفحة تظل تعرض الزاوية المحسوبة وتتيح اختيار مدينة أو إدخال إحداثيات يدوياً، لتستخدم الرقم مع بوصلة عادية أو تفتح الأداة على هاتفك.",
    aEn:
      "The camera mode needs an orientation sensor, which laptops and desktops do not have, so the arrow will not turn there. The page still shows the computed bearing and lets you pick a city or enter coordinates by hand; use that number with a physical compass or open the tool on your phone.",
  },
  {
    qAr: "هل تحتاج الأداة إلى إنترنت؟",
    qEn: "Does the camera Qibla tool need an internet connection?",
    aAr:
      "الإنترنت مطلوب فقط لتحميل الصفحة أول مرة. الزاوية تُحسب من إحداثياتك ومن إحداثيات الكعبة الثابتة، وصورة الكاميرا تُرسم داخل المتصفح، فلا تُرفع أي بيانات وتستمر الأداة في الإشارة بعد فتحها. إذن الموقع هو ما يوفّر الإحداثيات فقط.",
    aEn:
      "Only to load the page. The bearing is computed from your coordinates and the Kaaba's fixed coordinates, and the camera frame is drawn in the browser, so nothing is uploaded and the arrow keeps working once the page is open. Location permission is only what supplies the coordinates.",
  },

];

export const HOW_TO_STEPS = {
  ar: [
    "حدّد موقعك الحالي: اضغط على «تحديد تلقائي عبر GPS» للحصول على أدق زاوية، أو اختر مدينتك من القائمة (أكثر من 150 مدينة عربية وعالمية).",
    "اسمح بالوصول للكاميرا والمستشعر: وافق على إذن الكاميرا، وعلى أجهزة iPhone وافق أيضاً على إذن مستشعر الحركة.",
    "وجّه الهاتف نحو السهم الذهبي: حرّك هاتفك ببطء يميناً أو يساراً مع اتجاه السهم؛ وعندما تتطابق الزاوية سيضيء مؤشر الكعبة باللون الأخضر لتأكيد أنك تواجه القبلة بدقة.",
  ],
  en: [
    "Set your location: tap “Automatic GPS” for the most accurate bearing, or choose your city from the list (150+ Arab and world cities).",
    "Allow camera and sensor access: approve the camera permission; on iPhone, also allow motion-sensor access.",
    "Turn the phone toward the gold arrow: move slowly left or right with the arrow; when the angle matches, the Kaaba indicator turns green to confirm you are facing the Qibla.",
  ],
};

export const CALIBRATION_TIPS = {
  ar: [
    "معايرة البوصلة بحركة الرقم 8: أمسك الهاتف أفقياً وحرّكه في الهواء على شكل رقم 8 لثوانٍ معدودة لإعادة ضبط المستشعر.",
    "ابتعد عن مصادر التداخل المغناطيسي: تجنب الوقوف ملاصقاً للأعمدة الحديدية، المكيفات، السماعات الكبيرة، أو أجهزة الحاسوب.",
    "أزل الغلاف المغناطيسي: بعض أغطية الهواتف وحوامل السيارات تحتوي على مغناطيس يسبب انحراف البوصلة بشكل واضح.",
    "ثبّت الهاتف ببطء: تجنب التدوير السريع المفاجئ، وانتظر ثانيتين حتى تستقر شارة الجودة.",
  ],
  en: [
    "Calibrate with a figure-8: hold the phone flat and move it in a figure-8 for a few seconds to reset the sensor.",
    "Move away from magnetic interference: avoid metal poles, air conditioners, large speakers, and computers.",
    "Remove magnetic cases: some phone cases and car mounts contain magnets that visibly deflect the compass.",
    "Move the phone slowly: avoid sudden spins, and wait two seconds for the quality badge to settle.",
  ],
};

export const SUN_TEXT = {
  ar: {
    intro:
      "في حال كنت في مكان لا يتوفر فيه هاتف ذكي أو مستشعر بوصلة، هناك طريقتان فلكيتان دقيقتان لتحديد القبلة:",
    method1Title: "تعامد الشمس على الكعبة المشرفة",
    method1:
      "تتعامد الشمس مباشرة فوق الكعبة مرتين كل عام: يوم 28 مايو حوالي الساعة 12:18 ظهراً بتوقيت مكة المكرمة، ويوم 16 يوليو حوالي الساعة 12:27 ظهراً. في هذين التوقيتين، يكون اتجاه الشمس المباشر هو اتجاه القبلة الدقيق في كل الدول التي تظهر فيها الشمس آنذاك؛ فظل أي جسم عمودي يشير بعيداً عن القبلة.",
    method2Title: "الاستعانة بالشمس أو نجم الشمال",
    method2:
      "بمعرفة زاوية مدينتك من الجدول أعلاه، يمكنك تحديد الشمال الحقيقي (عبر النجم القطبي ليلاً، أو شروق الشمس شرقاً وغروبها غرباً) ثم تقدير زاوية القبلة. هذه الطريقة للتوجيه العام، والأداة أدق لموقعك الحالي.",
    note:
      "قد تختلف دقيقة التعامد قليلاً حسب السنة؛ استخدم التوقيت كتقدير واتبع الشمس عند ظهورها.",
  },
  en: {
    intro:
      "If you are somewhere without a smartphone or compass sensor, there are two accurate astronomical ways to find the Qibla:",
    method1Title: "The sun passing directly over the Kaaba",
    method1:
      "The sun passes almost directly over the Kaaba twice a year: around 28 May at 12:18 PM Mecca time, and around 16 July at 12:27 PM. At those times, the direct sunlight points toward the Qibla in every country where the sun is visible; the shadow of any vertical object points away from the Qibla.",
    method2Title: "Use the sun or the North Star",
    method2:
      "Using your city's angle from the table above, find true north (with the North Star at night, or sunrise east and sunset west), then estimate the Qibla angle. This is for general orientation; the tool is more accurate for your exact location.",
    note:
      "The exact alignment minute varies slightly by year; treat the time as an estimate and follow the sun when it is visible.",
  },
};
