export type HajjLang = "ar" | "en";

export const HAJJ_YEAR = 1448;
export const HAJJ_YEAR_GREGORIAN = 2027;
export const HAJJ_TARGET_ISO = "2027-05-15T00:00:00+03:00";
export const HAJJ_EID_ISO = "2027-05-16T00:00:00+03:00";

export type HajjDate = {
  key: string;
  hijri: string;
  gregorian: string;
  iso: string;
  ar: string;
  en: string;
  detailAr: string;
  detailEn: string;
};

export const HAJJ_DATES: HajjDate[] = [
  {
    key: "tarwiyah",
    hijri: "8 ذو الحجة 1448",
    gregorian: "الجمعة 14 مايو 2027",
    iso: "2027-05-14",
    ar: "يوم التروية",
    en: "Day of Tarwiyah",
    detailAr: "التوجه إلى منى والاستعداد ليوم عرفة.",
    detailEn: "Pilgrims travel to Mina and prepare for Arafah.",
  },
  {
    key: "arafah",
    hijri: "9 ذو الحجة 1448",
    gregorian: "السبت 15 مايو 2027",
    iso: "2027-05-15",
    ar: "يوم عرفة",
    en: "Day of Arafah",
    detailAr: "الوقوف بعرفة، ثم التوجه إلى مزدلفة بعد الغروب.",
    detailEn: "Standing at Arafah, then moving to Muzdalifah after sunset.",
  },
  {
    key: "eid",
    hijri: "10 ذو الحجة 1448",
    gregorian: "الأحد 16 مايو 2027",
    iso: "2027-05-16",
    ar: "عيد الأضحى",
    en: "Eid al-Adha",
    detailAr: "أعمال يوم النحر: رمي جمرة العقبة والهدي والحلق والطواف.",
    detailEn: "Day of sacrifice: Jamarat, Hadi, shaving, and Tawaf.",
  },
  {
    key: "tashreeq1",
    hijri: "11 ذو الحجة 1448",
    gregorian: "الاثنين 17 مايو 2027",
    iso: "2027-05-17",
    ar: "أول أيام التشريق",
    en: "First day of Tashreeq",
    detailAr: "المبيت في منى ورمي الجمرات بعد الزوال.",
    detailEn: "Staying in Mina and throwing the Jamarat after midday.",
  },
  {
    key: "tashreeq2",
    hijri: "12 ذو الحجة 1448",
    gregorian: "الثلاثاء 18 مايو 2027",
    iso: "2027-05-18",
    ar: "ثاني أيام التشريق",
    en: "Second day of Tashreeq",
    detailAr: "رمي الجمرات، ولمن تعجّل الخروج قبل الغروب.",
    detailEn: "Throwing the Jamarat; those leaving early depart before sunset.",
  },
  {
    key: "tashreeq3",
    hijri: "13 ذو الحجة 1448",
    gregorian: "الأربعاء 19 مايو 2027",
    iso: "2027-05-19",
    ar: "ثالث أيام التشريق",
    en: "Third day of Tashreeq",
    detailAr: "آخر أيام رمي الجمرات لمن لم يتعجل.",
    detailEn: "The final day of Jamarat for those who did not leave early.",
  },
];

export type HajjCurrency = {
  code: string;
  ar: string;
  en: string;
};

export const HAJJ_CURRENCIES: HajjCurrency[] = [
  { code: "SAR", ar: "ريال سعودي", en: "Saudi Riyal" },
  { code: "EGP", ar: "جنيه مصري", en: "Egyptian Pound" },
  { code: "USD", ar: "دولار أمريكي", en: "US Dollar" },
  { code: "AED", ar: "درهم إماراتي", en: "UAE Dirham" },
  { code: "KWD", ar: "دينار كويتي", en: "Kuwaiti Dinar" },
  { code: "QAR", ar: "ريال قطري", en: "Qatari Riyal" },
  { code: "BHD", ar: "دينار بحريني", en: "Bahraini Dinar" },
  { code: "OMR", ar: "ريال عماني", en: "Omani Rial" },
  { code: "JOD", ar: "دينار أردني", en: "Jordanian Dinar" },
  { code: "GBP", ar: "جنيه إسترليني", en: "British Pound" },
  { code: "EUR", ar: "يورو", en: "Euro" },
  { code: "TRY", ar: "ليرة تركية", en: "Turkish Lira" },
  { code: "PKR", ar: "روبية باكستانية", en: "Pakistani Rupee" },
  { code: "IDR", ar: "روبية إندونيسية", en: "Indonesian Rupiah" },
];

export type HajjCostField = {
  key: string;
  ar: string;
  en: string;
  hintAr: string;
  hintEn: string;
};

export const HAJJ_COST_FIELDS: HajjCostField[] = [
  {
    key: "visa",
    ar: "التأشيرة والتصاريح",
    en: "Visa & permits",
    hintAr: "رسوم التأشيرة والتصاريح للحاج الواحد",
    hintEn: "Visa and permit fees per pilgrim",
  },
  {
    key: "flight",
    ar: "تذاكر الطيران",
    en: "Flights",
    hintAr: "ذهاب وعودة للحاج الواحد",
    hintEn: "Return flight per pilgrim",
  },
  {
    key: "makkah",
    ar: "سكن مكة",
    en: "Makkah accommodation",
    hintAr: "إجمالي إقامة الحاج في مكة",
    hintEn: "Total Makkah stay per pilgrim",
  },
  {
    key: "madinah",
    ar: "سكن المدينة",
    en: "Madinah accommodation",
    hintAr: "إجمالي إقامة الحاج في المدينة",
    hintEn: "Total Madinah stay per pilgrim",
  },
  {
    key: "mina",
    ar: "مخيمات منى وعرفات",
    en: "Mina & Arafat camps",
    hintAr: "الخدمات والمخيمات في المشاعر",
    hintEn: "Camp and services in the holy sites",
  },
  {
    key: "transport",
    ar: "النقل الداخلي",
    en: "Local transport",
    hintAr: "التنقل بين المشاعر والمطارات",
    hintEn: "Transport between sites and airports",
  },
  {
    key: "food",
    ar: "الطعام",
    en: "Food",
    hintAr: "تقدير مصاريف الطعام للحاج",
    hintEn: "Estimated food cost per pilgrim",
  },
  {
    key: "hadi",
    ar: "الهدي / الأضحية",
    en: "Hadi / sacrifice",
    hintAr: "حسب نوع الهدي أو الأضحية",
    hintEn: "Depends on the type of Hadi or sacrifice",
  },
  {
    key: "other",
    ar: "مصاريف أخرى",
    en: "Other expenses",
    hintAr: "هدايا، احتياجات شخصية، طوارئ",
    hintEn: "Gifts, personal items, and emergencies",
  },
];

export type HajjRitualStep = {
  id: string;
  ar: string;
  en: string;
  detailAr: string;
  detailEn: string;
};

export type HajjRitualDay = {
  day: number;
  hijri: string;
  gregorian: string;
  ar: string;
  en: string;
  steps: HajjRitualStep[];
};

export const HAJJ_RITUALS: HajjRitualDay[] = [
  {
    day: 8,
    hijri: "8 ذو الحجة",
    gregorian: "الجمعة 14 مايو 2027",
    ar: "يوم التروية",
    en: "Day of Tarwiyah",
    steps: [
      {
        id: "day8-ihram",
        ar: "الإحرام والتلبية",
        en: "Ihram and Talbiyah",
        detailAr: "إن لم تكن أحرمت من الميقات، فأحرم ولبِّ بالحج.",
        detailEn: "If you have not entered Ihram at the Miqat, enter it and recite the Talbiyah for Hajj.",
      },
      {
        id: "day8-mina",
        ar: "التوجه إلى منى",
        en: "Travel to Mina",
        detailAr: "توجه إلى منى وصلِّ بها الظهر والعصر والمغرب والعشاء والفجر.",
        detailEn: "Travel to Mina and pray Dhuhr, Asr, Maghrib, Isha, and Fajr there.",
      },
      {
        id: "day8-overnight",
        ar: "المبيت في منى",
        en: "Stay overnight in Mina",
        detailAr: "بت في منى ليلة اليوم التاسع استعدادًا ليوم عرفة.",
        detailEn: "Spend the night in Mina before the Day of Arafah.",
      },
    ],
  },
  {
    day: 9,
    hijri: "9 ذو الحجة",
    gregorian: "السبت 15 مايو 2027",
    ar: "يوم عرفة",
    en: "Day of Arafah",
    steps: [
      {
        id: "day9-fajr",
        ar: "فجر يوم عرفة في منى",
        en: "Fajr in Mina",
        detailAr: "صلِّ الفجر في منى ثم توجه إلى عرفة بعد شروق الشمس.",
        detailEn: "Pray Fajr in Mina, then head to Arafah after sunrise.",
      },
      {
        id: "day9-arafah",
        ar: "الوقوف بعرفة",
        en: "Stand at Arafah",
        detailAr: "قف بعرفة إلى غروب الشمس بالدعاء والذكر، وهذا أهم أركان الحج.",
        detailEn: "Stand at Arafah until sunset in supplication and remembrance; this is the central rite of Hajj.",
      },
      {
        id: "day9-muzdalifah",
        ar: "التوجه إلى مزدلفة بعد الغروب",
        en: "Move to Muzdalifah after sunset",
        detailAr: "بعد غروب الشمس توجه إلى مزدلفة، وصلِّ المغرب والعشاء، وبت فيها.",
        detailEn: "After sunset, move to Muzdalifah, pray Maghrib and Isha, and spend the night there.",
      },
    ],
  },
  {
    day: 10,
    hijri: "10 ذو الحجة",
    gregorian: "الأحد 16 مايو 2027",
    ar: "يوم النحر",
    en: "Day of Sacrifice",
    steps: [
      {
        id: "day10-fajr",
        ar: "فجر يوم النحر في مزدلفة",
        en: "Fajr in Muzdalifah",
        detailAr: "صلِّ الفجر في مزدلفة ثم توجه إلى منى قبل شروق الشمس.",
        detailEn: "Pray Fajr in Muzdalifah, then head to Mina before sunrise.",
      },
      {
        id: "day10-jamarat",
        ar: "رمي جمرة العقبة الكبرى",
        en: "Throw Jamarat al-Aqabah",
        detailAr: "ارمِ جمرة العقبة الكبرى بسبع حصيات بعد طلوع الشمس.",
        detailEn: "Throw the large Jamarah with seven pebbles after sunrise.",
      },
      {
        id: "day10-hadi",
        ar: "الهدي",
        en: "Hadi (sacrifice)",
        detailAr: "للمتمتع والقارن حسب التفصيل الشرعي؛ راجع جهة علمية أو منظم الحملة.",
        detailEn: "For Tamattu and Qiran pilgrims according to the detailed rulings; check with a scholar or your operator.",
      },
      {
        id: "day10-shave",
        ar: "الحلق أو التقصير",
        en: "Shave or trim",
        detailAr: "احلق أو قصّر، وبذلك تتحلل من إحرامك غالبًا.",
        detailEn: "Shave or trim your hair, which generally ends the restrictions of Ihram.",
      },
      {
        id: "day10-tawaf",
        ar: "طواف الإفاضة والسعي",
        en: "Tawaf al-Ifadah and Sa'i",
        detailAr: "طواف الإفاضة، والسعي إن كان مطلوبًا لحالتك.",
        detailEn: "Perform Tawaf al-Ifadah, and Sa'i if required for your case.",
      },
      {
        id: "day10-mina",
        ar: "المبيت في منى",
        en: "Stay overnight in Mina",
        detailAr: "عد إلى منى وبت فيها ليلة الحادي عشر.",
        detailEn: "Return to Mina and spend the night there.",
      },
    ],
  },
  {
    day: 11,
    hijri: "11 ذو الحجة",
    gregorian: "الاثنين 17 مايو 2027",
    ar: "أول أيام التشريق",
    en: "First day of Tashreeq",
    steps: [
      {
        id: "day11-jamarat",
        ar: "رمي الجمرات الثلاث بعد الزوال",
        en: "Throw the three Jamarat after midday",
        detailAr: "ارمِ الصغرى ثم الوسطى ثم الكبرى، كل واحدة بسبع حصيات.",
        detailEn: "Throw the small, middle, then large Jamarah, seven pebbles each.",
      },
      {
        id: "day11-mina",
        ar: "المبيت في منى",
        en: "Stay overnight in Mina",
        detailAr: "بت في منى ليلة الثاني عشر.",
        detailEn: "Spend the night in Mina.",
      },
    ],
  },
  {
    day: 12,
    hijri: "12 ذو الحجة",
    gregorian: "الثلاثاء 18 مايو 2027",
    ar: "ثاني أيام التشريق",
    en: "Second day of Tashreeq",
    steps: [
      {
        id: "day12-jamarat",
        ar: "رمي الجمرات الثلاث بعد الزوال",
        en: "Throw the three Jamarat after midday",
        detailAr: "ارمِ الجمرات الثلاث بعد الزوال.",
        detailEn: "Throw the three Jamarat after midday.",
      },
      {
        id: "day12-leave",
        ar: "التعجل قبل الغروب",
        en: "Leave early before sunset",
        detailAr: "إن أردت التعجل فاخرج من منى قبل غروب الشمس.",
        detailEn: "If you choose to leave early, depart Mina before sunset.",
      },
      {
        id: "day12-mina",
        ar: "المبيت في منى إن لم تتعجل",
        en: "Stay in Mina if you did not leave early",
        detailAr: "من لم يتعجل يبيت في منى ليلة الثالث عشر.",
        detailEn: "Those who do not leave early spend the night in Mina.",
      },
    ],
  },
  {
    day: 13,
    hijri: "13 ذو الحجة",
    gregorian: "الأربعاء 19 مايو 2027",
    ar: "ثالث أيام التشريق",
    en: "Third day of Tashreeq",
    steps: [
      {
        id: "day13-jamarat",
        ar: "رمي الجمرات الثلاث بعد الزوال",
        en: "Throw the three Jamarat after midday",
        detailAr: "لمن بقي في منى، يرمي الجمرات الثلاث بعد الزوال.",
        detailEn: "For those who stayed in Mina, throw the three Jamarat after midday.",
      },
      {
        id: "day13-farewell",
        ar: "طواف الوداع",
        en: "Farewell Tawaf",
        detailAr: "عند مغادرة مكة، حسب ترتيب برنامجك؛ راجع التفصيل الشرعي.",
        detailEn: "When leaving Makkah, according to your itinerary; check the detailed rulings.",
      },
    ],
  },
];

export type HadiAnimal = {
  key: "sheep" | "cow" | "camel";
  shares: number;
  ar: string;
  en: string;
  noteAr: string;
  noteEn: string;
};

export const HADI_ANIMALS: HadiAnimal[] = [
  {
    key: "sheep",
    shares: 1,
    ar: "شاة أو ماعز",
    en: "Sheep or goat",
    noteAr: "حصة واحدة لكل حاج.",
    noteEn: "One share per pilgrim.",
  },
  {
    key: "cow",
    shares: 7,
    ar: "بقرة",
    en: "Cow",
    noteAr: "تُجزئ عن سبعة على المشهور؛ راجع التفصيل الشرعي.",
    noteEn: "Commonly shared by seven; check the detailed rulings.",
  },
  {
    key: "camel",
    shares: 7,
    ar: "بدنة / جمل",
    en: "Camel",
    noteAr: "تُجزئ عن سبعة على المشهور؛ راجع التفصيل الشرعي.",
    noteEn: "Commonly shared by seven; check the detailed rulings.",
  },
];

export type HajjPackingCategory = {
  key: string;
  ar: string;
  en: string;
  icon: string;
  items: { ar: string; en: string }[];
};

export const HAJJ_PACKING: HajjPackingCategory[] = [
  {
    key: "documents",
    ar: "المستندات",
    en: "Documents",
    icon: "🪪",
    items: [
      { ar: "جواز سفر ساري المدة", en: "Valid passport" },
      { ar: "التأشيرة أو تصريح الحج", en: "Hajj visa or permit" },
      { ar: "صور شخصية احتياطية", en: "Spare personal photos" },
      { ar: "تأمين السفر", en: "Travel insurance" },
      { ar: "تذاكر الطيران وحجز الفندق", en: "Flight tickets and hotel booking" },
      { ar: "نسخ رقمية من المستندات", en: "Digital copies of documents" },
      { ar: "بطاقة هوية وأرقام الطوارئ", en: "ID card and emergency numbers" },
    ],
  },
  {
    key: "ihram",
    ar: "الإحرام والملابس",
    en: "Ihram and clothing",
    icon: "🧵",
    items: [
      { ar: "إزار ورداء للإحرام (للرجال)", en: "Ihram garments (men)" },
      { ar: "ملابس محتشمة ومريحة", en: "Modest, comfortable clothes" },
      { ar: "حذاء مريح للمشي", en: "Comfortable walking shoes" },
      { ar: "جوارب إضافية", en: "Extra socks" },
      { ar: "ملابس نوم خفيفة", en: "Light sleepwear" },
      { ar: "حقيبة صغيرة للأغراض الشخصية", en: "Small personal bag" },
    ],
  },
  {
    key: "health",
    ar: "الصحة والنظافة",
    en: "Health and hygiene",
    icon: "🩺",
    items: [
      { ar: "الأدوية الشخصية بوصفة", en: "Personal medicines with prescription" },
      { ar: "مسكن للصداع وآلام العضلات", en: "Pain relief for headaches and muscles" },
      { ar: "ضمادات ومطهر", en: "Bandages and antiseptic" },
      { ar: "واقي شمس ومرطب", en: "Sunscreen and moisturiser" },
      { ar: "كمامات ومناديل ومعقم", en: "Masks, tissues, and sanitiser" },
      { ar: "فرشاة ومعجون وملحقات النظافة", en: "Toothbrush, toothpaste, and toiletries" },
      { ar: "زجاجة ماء قابلة لإعادة الاستخدام", en: "Reusable water bottle" },
    ],
  },
  {
    key: "money",
    ar: "المال والاتصالات",
    en: "Money and communication",
    icon: "💳",
    items: [
      { ar: "نقد احتياطي وبطاقة بنكية", en: "Cash reserve and bank card" },
      { ar: "هاتف وشاحن", en: "Phone and charger" },
      { ar: "باور بانك", en: "Power bank" },
      { ar: "شريحة أو باقة بيانات محلية", en: "Local SIM or data plan" },
      { ar: "أرقام المجموعة والفندق محفوظة", en: "Group and hotel numbers saved" },
    ],
  },
  {
    key: "worship",
    ar: "للعبادة",
    en: "For worship",
    icon: "📖",
    items: [
      { ar: "مصحف صغير أو تطبيق قرآن", en: "Pocket Quran or Quran app" },
      { ar: "كتيب أدعية وأذكار", en: "Supplication booklet" },
      { ar: "مسبحة أو عداد تسبيح", en: "Tasbeeh beads or counter" },
      { ar: "سجادة صلاة خفيفة (اختياري)", en: "Light prayer mat (optional)" },
    ],
  },
  {
    key: "misc",
    ar: "متفرقات",
    en: "Miscellaneous",
    icon: "🎒",
    items: [
      { ar: "حقيبة ظهر صغيرة", en: "Small backpack" },
      { ar: "أكياس بلاستيكية للتنظيم", en: "Plastic bags for organisation" },
      { ar: "مظلة شمسية خفيفة", en: "Light sun umbrella" },
      { ar: "وجبات خفيفة", en: "Light snacks" },
      { ar: "أقفال صغيرة للحقيبة", en: "Small luggage locks" },
      { ar: "ملاحظات طبية أو حساسية", en: "Medical notes or allergies" },
    ],
  },
];

export function formatHajjMoney(
  amount: number,
  currency: string,
  lang: HajjLang
): string {
  try {
    return new Intl.NumberFormat(lang === "ar" ? "ar" : "en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
      numberingSystem: "latn",
    }).format(Number.isFinite(amount) ? amount : 0);
  } catch {
    return `${Number(amount || 0).toLocaleString("en-US")} ${currency}`;
  }
}
