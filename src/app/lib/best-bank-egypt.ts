export type BankLocale = "ar" | "en";
export type LocalizedText = { ar: string; en: string };
export type AnswerKey = "goal" | "profile" | "balance" | "usd" | "pref";
export type Answers = Record<AnswerKey, string>;

export interface Bank {
  id: string;
  name: LocalizedText;
  account: LocalizedText;
  minBalance: LocalizedText;
  fees: LocalizedText;
  yieldInfo: LocalizedText;
  usdSupport: LocalizedText;
  idOnly: LocalizedText;
  highlight: LocalizedText;
  pros: { ar: string[]; en: string[] };
  caution: LocalizedText;
  weights: Record<AnswerKey, Record<string, number>>;
}

export interface RankedBank extends Bank {
  rawScore: number;
  matchPct: number;
}

export interface Question {
  key: AnswerKey;
  label: LocalizedText;
  options: Array<{ value: string; label: LocalizedText }>;
}

export interface Preset {
  key: string;
  label: LocalizedText;
  answers: Answers;
}

export const DEFAULT_ANSWERS: Answers = {
  goal: "youth",
  profile: "student",
  balance: "zero",
  usd: "no",
  pref: "digital",
};

export const QUESTIONS: Question[] = [
  {
    key: "goal",
    label: {
      ar: "ما هو هدفك الأساسي من فتح الحساب البنكي؟",
      en: "What is your main goal for opening a bank account?",
    },
    options: [
      {
        value: "youth",
        label: {
          ar: "حساب شباب / استخدام يومي",
          en: "Youth account / everyday use",
        },
      },
      {
        value: "freelance",
        label: {
          ar: "فريلانس واستقبال دولار",
          en: "Freelance & receiving USD",
        },
      },
      {
        value: "yield",
        label: {
          ar: "ادخار وأعلى عائد شهري أو يومي",
          en: "Saving & the highest monthly or daily yield",
        },
      },
      {
        value: "nofees",
        label: {
          ar: "أقل مصاريف إدارية ممكنة",
          en: "Lowest possible admin fees",
        },
      },
    ],
  },
  {
    key: "profile",
    label: {
      ar: "ما هي فئتك العمرية أو وضعك الوظيفي؟",
      en: "What is your age group or work status?",
    },
    options: [
      {
        value: "student",
        label: {
          ar: "طالب / شباب (15 – 21 سنة)",
          en: "Student / youth (15–21 years)",
        },
      },
      {
        value: "freelancer",
        label: {
          ar: "فريلانسر / عمل حر",
          en: "Freelancer / self-employed",
        },
      },
      {
        value: "employee",
        label: {
          ar: "موظف / دخل ثابت",
          en: "Employee / fixed income",
        },
      },
      {
        value: "saver",
        label: {
          ar: "مدخر (بدون إثبات دخل)",
          en: "Saver (no income proof)",
        },
      },
    ],
  },
  {
    key: "balance",
    label: {
      ar: "كم المبلغ المبدئي لفتح الحساب؟",
      en: "What is your initial deposit?",
    },
    options: [
      {
        value: "zero",
        label: {
          ar: "بدون حد أدنى (0 – 500 ج.م)",
          en: "No minimum (EGP 0–500)",
        },
      },
      {
        value: "mid",
        label: {
          ar: "متوسط (5,000 – 50,000 ج.م)",
          en: "Medium (EGP 5,000–50,000)",
        },
      },
      {
        value: "high",
        label: {
          ar: "مرتفع (أكثر من 100,000 ج.م)",
          en: "High (over EGP 100,000)",
        },
      },
    ],
  },
  {
    key: "usd",
    label: {
      ar: "هل تحتاج لاستقبال دولار أو ربط الحساب بـ PayPal؟",
      en: "Do you need to receive USD or link PayPal?",
    },
    options: [
      {
        value: "no",
        label: {
          ar: "لا، تعاملي بالجنيه المصري فقط",
          en: "No, EGP only",
        },
      },
      {
        value: "iban",
        label: {
          ar: "نعم، حوالات دولارية (IBAN)",
          en: "Yes, USD transfers (IBAN)",
        },
      },
      {
        value: "paypal",
        label: {
          ar: "نعم، أحتاج بطاقة دولارية لـ PayPal",
          en: "Yes, a USD card for PayPal",
        },
      },
    ],
  },
  {
    key: "pref",
    label: {
      ar: "ما الأهم بالنسبة لك في التجربة اليومية؟",
      en: "What matters most in your everyday banking experience?",
    },
    options: [
      {
        value: "digital",
        label: {
          ar: "تطبيق موبايل ممتاز وفتح أونلاين",
          en: "A great mobile app and online opening",
        },
      },
      {
        value: "atm",
        label: {
          ar: "انتشار الفروع وماكينات ATM",
          en: "Branch and ATM network",
        },
      },
      {
        value: "fees",
        label: {
          ar: "توفير المصاريف والرسوم السنوية",
          en: "Saving on fees and annual charges",
        },
      },
    ],
  },
];

export const PRESETS: Preset[] = [
  {
    key: "youth",
    label: {
      ar: "شباب بدون حد أدنى",
      en: "Youth, no minimum",
    },
    answers: {
      goal: "youth",
      profile: "student",
      balance: "zero",
      usd: "no",
      pref: "fees",
    },
  },
  {
    key: "freelance",
    label: {
      ar: "فريلانس واستقبال دولار",
      en: "Freelance & USD",
    },
    answers: {
      goal: "freelance",
      profile: "freelancer",
      balance: "mid",
      usd: "paypal",
      pref: "digital",
    },
  },
  {
    key: "yield",
    label: {
      ar: "أعلى عائد توفير",
      en: "Highest savings yield",
    },
    answers: {
      goal: "yield",
      profile: "saver",
      balance: "mid",
      usd: "no",
      pref: "digital",
    },
  },
  {
    key: "nofees",
    label: {
      ar: "بدون مصاريف إدارية",
      en: "No admin fees",
    },
    answers: {
      goal: "nofees",
      profile: "student",
      balance: "zero",
      usd: "no",
      pref: "fees",
    },
  },
  {
    key: "digital",
    label: {
      ar: "أفضل بنك رقمي",
      en: "Best digital bank",
    },
    answers: {
      goal: "nofees",
      profile: "employee",
      balance: "zero",
      usd: "no",
      pref: "digital",
    },
  },
];

export const BANKS: Bank[] = [
  {
    id: "qnb_bebasata",
    name: { ar: "QNB ببساطة", en: "QNB Bebasata" },
    account: {
      ar: "حساب Bebasata الرقمي",
      en: "Bebasata digital account",
    },
    minBalance: { ar: "بدون حد أدنى", en: "No minimum" },
    fees: { ar: "0 جنيه مدى الحياة", en: "EGP 0 for life" },
    yieldInfo: {
      ar: "عائد تنافسي حسب الشريحة",
      en: "Competitive tiered yield",
    },
    usdSupport: {
      ar: "حوالات + حلول رقمية",
      en: "Transfers + digital solutions",
    },
    idOnly: { ar: "نعم (أونلاين)", en: "Yes (online)" },
    highlight: {
      ar: "فتح أونلاين بدون رسوم خفية أو رسوم تجديد كارت",
      en: "Online opening with no hidden fees or card renewal charges",
    },
    pros: {
      ar: [
        "بدون مصاريف فتح حساب أو مصاريف إدارية مدى الحياة",
        "إصدار وتجديد الكارت مجاناً بدون رسوم خفية",
        "تقديم أونلاين بالكامل وتسليم الكارت عبر زيارة سريعة",
      ],
      en: [
        "No account-opening or monthly admin fees, for life",
        "Free card issuance and renewal with no hidden charges",
        "Apply fully online and receive the card with a quick visit",
      ],
    },
    caution: {
      ar: "يتطلب استلام الكارت وتوقيع العقد عبر زيارة المندوب لتفعيل الحساب بالكامل.",
      en: "Card delivery and contract signing require a short visit with a representative to fully activate the account.",
    },
    weights: {
      goal: { youth: 28, freelance: 22, yield: 16, nofees: 38 },
      profile: { student: 24, freelancer: 25, employee: 24, saver: 20 },
      balance: { zero: 24, mid: 18, high: 14 },
      usd: { no: 14, iban: 16, paypal: 18 },
      pref: { digital: 26, atm: 16, fees: 28 },
    },
  },
  {
    id: "mashreq_neo",
    name: { ar: "بنك المشرق نيو", en: "Mashreq Neo" },
    account: {
      ar: "توفير المشرق نيو / يوم بيوم",
      en: "Mashreq Neo Savings / Day-by-Day",
    },
    minBalance: { ar: "بدون حد أدنى", en: "No minimum" },
    fees: { ar: "فتح مجاني", en: "Free opening" },
    yieldInfo: {
      ar: "حتى 16% شهري / 15% يومي",
      en: "Up to 16% monthly / 15% daily",
    },
    usdSupport: {
      ar: "يتيح حساب جاري بالدولار",
      en: "USD current account available",
    },
    idOnly: { ar: "نعم (من 15 سنة)", en: "Yes (from age 15)" },
    highlight: {
      ar: "عائد شهري حتى 16% أو يومي حتى 15% من 5,000 ج.م",
      en: "Monthly yield up to 16% or daily up to 15% from EGP 5,000",
    },
    pros: {
      ar: [
        "فتح حساب فوري من الموبايل بدون حد أدنى للرصيد ومن سن 15 سنة",
        "عائد توفير شهري يصل إلى 16% أو يومي حتى 15% بدءاً من 5,000 ج.م",
        "إمكانية فتح حساب جاري بالدولار الأمريكي عبر التطبيق",
      ],
      en: [
        "Instant mobile opening with no minimum balance, from age 15",
        "Monthly savings yield up to 16% or daily up to 15% from EGP 5,000",
        "Open a USD current account through the app",
      ],
    },
    caution: {
      ar: "احتساب العائد يبدأ من رصيد 5,000 جنيه مصري وبحد أقصى مليون جنيه للفائدة.",
      en: "Yield starts from an EGP 5,000 balance and is capped at EGP 1 million for interest calculation.",
    },
    weights: {
      goal: { youth: 30, freelance: 24, yield: 38, nofees: 30 },
      profile: { student: 26, freelancer: 24, employee: 24, saver: 28 },
      balance: { zero: 22, mid: 26, high: 22 },
      usd: { no: 16, iban: 20, paypal: 10 },
      pref: { digital: 28, atm: 12, fees: 24 },
    },
  },
  {
    id: "nbe_mostakbal",
    name: {
      ar: "البنك الأهلي المصري",
      en: "National Bank of Egypt (NBE)",
    },
    account: {
      ar: "حساب توفير المستقبل",
      en: "Mostakbal Savings Account",
    },
    minBalance: { ar: "بدون حد أدنى", en: "No minimum" },
    fees: { ar: "مجاناً (شمول مالي)", en: "Free (financial inclusion)" },
    yieldInfo: {
      ar: "حتى 8.75% سنوي (من 3,001 ج.م)",
      en: "Up to 8.75% annually (from EGP 3,001)",
    },
    usdSupport: {
      ar: "حسابات دولارية منفصلة",
      en: "Separate USD accounts",
    },
    idOnly: { ar: "نعم (من 15 سنة)", en: "Yes (from age 15)" },
    highlight: {
      ar: "من سن 15 سنة بالبطاقة فقط + أوسع شبكة ATM",
      en: "Open from age 15 with ID only + the widest ATM network",
    },
    pros: {
      ar: [
        "فتح مجاني بدون حد أدنى ومصاريف إدارية وإصدار بطاقة مجاناً",
        "أوسع شبكة فروع وماكينات صراف آلي ATM في كل محافظات مصر",
        "تأمين مجاني على الحياة للعميل من سن 15 إلى 60 سنة",
      ],
      en: [
        "Free opening with no minimum, no admin fees, and a free debit card",
        "The widest branch and ATM network across Egypt",
        "Free life insurance for customers aged 15–60",
      ],
    },
    caution: {
      ar: "الحد الأقصى لرصيد حساب الشمول المالي مليون جنيه وحد خصم يومي 90 ألف جنيه.",
      en: "The financial-inclusion balance cap is EGP 1 million, with a daily withdrawal limit of EGP 90,000.",
    },
    weights: {
      goal: { youth: 34, freelance: 16, yield: 20, nofees: 34 },
      profile: { student: 30, freelancer: 16, employee: 22, saver: 26 },
      balance: { zero: 26, mid: 20, high: 12 },
      usd: { no: 18, iban: 16, paypal: 6 },
      pref: { digital: 16, atm: 30, fees: 26 },
    },
  },
  {
    id: "banque_misr",
    name: { ar: "بنك مصر", en: "Banque Misr" },
    account: {
      ar: "التوفير / التوفير بالدولار / سوبر كاش",
      en: "Savings / USD Savings / Super Cash",
    },
    minBalance: {
      ar: "3,000 ج.م / 50 دولار",
      en: "EGP 3,000 / USD 50",
    },
    fees: {
      ar: "مخفضة / مجانية للدولاري",
      en: "Reduced / free for USD",
    },
    yieldInfo: {
      ar: "تنافسي (سوبر كاش من 100 ألف)",
      en: "Competitive (Super Cash from EGP 100k)",
    },
    usdSupport: {
      ar: "قوي جداً لحوالات IBAN",
      en: "Very strong for IBAN transfers",
    },
    idOnly: {
      ar: "نعم (للدولاري والشمول)",
      en: "Yes (USD and inclusion)",
    },
    highlight: {
      ar: "فتح حساب دولاري بالبطاقة فقط + سوبر كاش للادخار",
      en: "Open a USD account with ID only + Super Cash for saving",
    },
    pros: {
      ar: [
        "فتح حساب توفير بالدولار بالبطاقة فقط بحد أدنى 50 دولار وبدون مصاريف فتح",
        "انتشار ضخم للفروع والماكينات وتطبيق BM Online متطور",
        "خيارات ادخار مرنة تشمل حساب سوبر كاش بعائد شهري للأرصدة الأعلى",
      ],
      en: [
        "Open a USD savings account with ID only, from USD 50, with no opening fees",
        "A huge branch and ATM network plus the BM Online app",
        "Flexible savings options including Super Cash with monthly yield for higher balances",
      ],
    },
    caution: {
      ar: "حساب سوبر كاش يتطلب حداً أدنى 100,000 جنيه، ولا يدعم السحب المباشر بالدولار من PayPal ببطاقة خصم.",
      en: "Super Cash requires a minimum of EGP 100,000 and does not support direct USD PayPal withdrawals via debit card.",
    },
    weights: {
      goal: { youth: 24, freelance: 34, yield: 30, nofees: 22 },
      profile: { student: 22, freelancer: 30, employee: 24, saver: 26 },
      balance: { zero: 14, mid: 22, high: 28 },
      usd: { no: 14, iban: 30, paypal: 12 },
      pref: { digital: 18, atm: 28, fees: 18 },
    },
  },
  {
    id: "cib_bedaya",
    name: { ar: "بنك CIB", en: "CIB" },
    account: {
      ar: "حساب بداية (Bedaya) / Everyday Savers",
      en: "Bedaya Account / Everyday Savers",
    },
    minBalance: {
      ar: "بدون حد أدنى (بداية)",
      en: "No minimum (Bedaya)",
    },
    fees: {
      ar: "مصاريف شهرية مخفضة",
      en: "Reduced monthly fees",
    },
    yieldInfo: {
      ar: "عائد شهري / يومي حسب الحساب",
      en: "Monthly / daily yield depending on account",
    },
    usdSupport: {
      ar: "حساب بداية جاري بالدولار",
      en: "Bedaya USD current account",
    },
    idOnly: { ar: "نعم (حساب بداية)", en: "Yes (Bedaya)" },
    highlight: {
      ar: "تطبيق موبايل قوي وفتح بالبطاقة الشخصية فقط",
      en: "Strong mobile app and ID-only opening",
    },
    pros: {
      ar: [
        "فتح حساب بداية بالجنيه أو الدولار بالبطاقة الشخصية فقط وبدون حد أدنى",
        "أقوى تجربة تطبيق موبايل وخدمات إنترنت بنكي في مصر",
        "شهادات ادخار وحساب Everyday Savers لأصحاب الأرصدة الأكبر",
      ],
      en: [
        "Open Bedaya in EGP or USD with your national ID and no minimum balance",
        "One of the strongest mobile banking apps in Egypt",
        "Certificates and Everyday Savers for larger balances",
      ],
    },
    caution: {
      ar: "تُطبق رسوم على معاملات السحب والإيداع داخل الفروع لحساب بداية؛ يُفضل استخدام الـ ATM والتطبيق.",
      en: "Bedaya charges fees for in-branch deposits and withdrawals; use ATMs and the app for better value.",
    },
    weights: {
      goal: { youth: 24, freelance: 22, yield: 26, nofees: 18 },
      profile: { student: 20, freelancer: 22, employee: 28, saver: 22 },
      balance: { zero: 20, mid: 22, high: 26 },
      usd: { no: 16, iban: 22, paypal: 10 },
      pref: { digital: 28, atm: 20, fees: 12 },
    },
  },
  {
    id: "bdc_waffar",
    name: { ar: "بنك القاهرة", en: "Banque du Caire" },
    account: {
      ar: "حساب وفر الادخاري / وفر الجاري للفريلانس",
      en: "Waffar Savings / Waffar Current for Freelancers",
    },
    minBalance: { ar: "بدون حد أدنى", en: "No minimum" },
    fees: { ar: "أقل مصاريف إدارية", en: "Lowest admin fees" },
    yieldInfo: {
      ar: "6% للادخاري / 3% للجاري",
      en: "6% savings / 3% current",
    },
    usdSupport: {
      ar: "حسابات دولارية منفصلة",
      en: "Separate USD accounts",
    },
    idOnly: { ar: "نعم (من 15 سنة)", en: "Yes (from age 15)" },
    highlight: {
      ar: "حساب مخصص للمهن الحرة والفريلانس + عائد 6% للادخاري",
      en: "Freelancer-focused account + 6% savings yield",
    },
    pros: {
      ar: [
        "فتح مجاني بدون حد أدنى بالبطاقة فقط وإصدار بطاقة ميزة مجاناً",
        "يوفر حساب وفر الجاري المصمم خصيصاً لأصحاب المهن الحرة والفريلانس (21+ سنة)",
        "احتساب العائد يبدأ من أول 1 جنيه مصري",
      ],
      en: [
        "Free opening with no minimum using your ID, plus a free Meeza card",
        "Waffar Current is designed for freelancers and self-employed professionals (21+)",
        "Interest is calculated from the first EGP 1",
      ],
    },
    caution: {
      ar: "حد أقصى للرصيد مليون جنيه في حسابات الشمول المالي، والبطاقة المجانية من نوع ميزة.",
      en: "Financial-inclusion accounts are capped at EGP 1 million; the free card is a Meeza card.",
    },
    weights: {
      goal: { youth: 28, freelance: 26, yield: 18, nofees: 32 },
      profile: { student: 24, freelancer: 28, employee: 18, saver: 24 },
      balance: { zero: 26, mid: 18, high: 10 },
      usd: { no: 18, iban: 16, paypal: 8 },
      pref: { digital: 16, atm: 22, fees: 26 },
    },
  },
  {
    id: "alexbank_youth",
    name: { ar: "بنك الإسكندرية", en: "AlexBank" },
    account: {
      ar: "حساب توفير الشباب",
      en: "Youth Savings Account",
    },
    minBalance: { ar: "50 جنيه مصري", en: "EGP 50" },
    fees: {
      ar: "فتح مجاني ومصاريف مخفضة",
      en: "Free opening and reduced fees",
    },
    yieldInfo: {
      ar: "عائد شهري من رصيد 250 ج.م",
      en: "Monthly yield from EGP 250",
    },
    usdSupport: {
      ar: "متاح للشباب",
      en: "Available for youth accounts",
    },
    idOnly: { ar: "نعم (للشباب)", en: "Yes (youth)" },
    highlight: {
      ar: "عائد شهري يبدأ من 250 ج.م وخصومات للشباب",
      en: "Monthly yield from EGP 250 + youth discounts",
    },
    pros: {
      ar: [
        "مصاريف فتح الحساب مجانية وبحد أدنى رمزي 50 جنيه فقط",
        "عائد شهري يبدأ من رصيد 250 جنيه مصري",
        "مزايا وخصومات حصرية لبطاقات الشباب وتطبيق موبايل سهل",
      ],
      en: [
        "Free account opening with a symbolic EGP 50 minimum",
        "Monthly yield starting from an EGP 250 balance",
        "Exclusive youth card benefits and an easy mobile app",
      ],
    },
    caution: {
      ar: "مخصص بشكل أساسي لفئة الشباب، وتختلف شرائح العائد حسب الرصيد.",
      en: "Primarily designed for youth; yield tiers vary by balance.",
    },
    weights: {
      goal: { youth: 32, freelance: 14, yield: 20, nofees: 26 },
      profile: { student: 30, freelancer: 14, employee: 16, saver: 18 },
      balance: { zero: 24, mid: 18, high: 12 },
      usd: { no: 16, iban: 14, paypal: 8 },
      pref: { digital: 20, atm: 20, fees: 22 },
    },
  },
  {
    id: "aaib_usd",
    name: {
      ar: "العربي الأفريقي الدولي AAIB",
      en: "Arab African International Bank (AAIB)",
    },
    account: {
      ar: "الحساب الدولاري + بطاقة Visa USD",
      en: "USD Account + Visa USD Card",
    },
    minBalance: {
      ar: "حسب نوع الحساب الدولاري",
      en: "Depends on the USD account type",
    },
    fees: {
      ar: "متوسطة حسب الشريحة",
      en: "Average, depends on tier",
    },
    yieldInfo: {
      ar: "حسابات توفير وعوائد تنافسية",
      en: "Savings accounts and competitive yields",
    },
    usdSupport: {
      ar: "ممتاز للـ IBAN و PayPal",
      en: "Excellent for IBAN and PayPal",
    },
    idOnly: {
      ar: "يتطلب إثبات دخل لبعض الحسابات",
      en: "Income proof required for some accounts",
    },
    highlight: {
      ar: "من أقوى البنوك في البطاقات الدولارية وربط PayPal",
      en: "One of the strongest banks for USD cards and PayPal",
    },
    pros: {
      ar: [
        "من أبرز البنوك المصرية التي تصدر بطاقة خصم دولارية قابلة للربط بـ PayPal",
        "استقبال سلس للحوالات الدولية بالدولار (IBAN) من منصات العمل الحر",
        "خيارات توفير قوية بالجنيه المصري والدولار الأمريكي",
      ],
      en: [
        "One of Egypt's leading banks for USD debit cards that can be linked to PayPal",
        "Smooth receipt of international USD transfers (IBAN) from freelance platforms",
        "Strong savings options in both EGP and USD",
      ],
    },
    caution: {
      ar: "يتطلب عادةً حداً أدنى أعلى لفتح الحساب الدولاري ومستندات إثبات دخل مقارنة بحسابات الشمول المالي.",
      en: "Usually requires a higher minimum balance for USD accounts and income documents compared with financial-inclusion accounts.",
    },
    weights: {
      goal: { youth: 10, freelance: 36, yield: 24, nofees: 10 },
      profile: { student: 8, freelancer: 34, employee: 22, saver: 20 },
      balance: { zero: 8, mid: 22, high: 26 },
      usd: { no: 8, iban: 28, paypal: 36 },
      pref: { digital: 20, atm: 16, fees: 10 },
    },
  },
];

export function scoreBanks(answers: Answers): RankedBank[] {
  const scored = BANKS.map((bank) => {
    const rawScore =
      (bank.weights.goal[answers.goal] || 0) +
      (bank.weights.profile[answers.profile] || 0) +
      (bank.weights.balance[answers.balance] || 0) +
      (bank.weights.usd[answers.usd] || 0) +
      (bank.weights.pref[answers.pref] || 0);
    return { ...bank, rawScore, matchPct: 0 };
  }).sort((a, b) => b.rawScore - a.rawScore);

  const maxPossible = scored[0]?.rawScore || 100;
  return scored.slice(0, 3).map((bank, index) => ({
    ...bank,
    matchPct: Math.max(
      60,
      Math.min(98, Math.round((bank.rawScore / maxPossible) * 96) - index * 3),
    ),
  }));
}
