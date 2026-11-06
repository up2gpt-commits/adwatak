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
