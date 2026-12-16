export type TasbeehLocale = "ar" | "en";

export type Dhikr = {
  id: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  labelAr: string;
  labelEn: string;
  target: number;
  virtueAr: string;
  virtueEn: string;
  custom?: boolean;
};

export const DHIKR: Dhikr[] = [
  {
    id: "subhan",
    arabic: "سُبْحَانَ اللَّهِ",
    transliteration: "Subhan Allah",
    meaning: "Glory be to Allah",
    labelAr: "سبحان الله",
    labelEn: "Subhan Allah",
    target: 33,
    virtueAr: "من الباقيات الصالحات، ويُسن تكرارها 33 مرة دبر كل صلاة.",
    virtueEn: "One of the enduring good deeds; it is recommended 33 times after each prayer.",
  },
  {
    id: "hamd",
    arabic: "الْحَمْدُ لِلَّهِ",
    transliteration: "Alhamdulillah",
    meaning: "Praise be to Allah",
    labelAr: "الحمد لله",
    labelEn: "Alhamdulillah",
    target: 33,
    virtueAr: "تملأ الميزان، وهي كلمة الشكر والثناء على الله تعالى.",
    virtueEn: "It fills the scale; it is the word of gratitude and praise to Allah.",
  },
  {
    id: "takbir",
    arabic: "اللَّهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    meaning: "Allah is the Greatest",
    labelAr: "الله أكبر",
    labelEn: "Allahu Akbar",
    target: 33,
    virtueAr: "من أحب الكلام إلى الله، ويُسن قولها بعد الصلوات المفروضة.",
    virtueEn: "Among the most beloved words to Allah; it is recommended after the obligatory prayers.",
  },
  {
    id: "tahlil",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration: "La ilaha illallah, wahdahu la sharika lah...",
    meaning: "There is no god but Allah alone, with no partner...",
    labelAr: "التهليل",
    labelEn: "Tahlil",
    target: 100,
    virtueAr:
      "من قالها في يوم مائة مرة كانت له عدل عشر رقاب، وكُتبت له مائة حسنة، ومُحيت عنه مائة سيئة، وكانت له حرزاً من الشيطان.",
    virtueEn:
      "Whoever says it 100 times a day gets the reward of freeing ten slaves, has 100 good deeds recorded, 100 sins erased, and protection from Satan.",
  },
  {
    id: "istighfar",
    arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ",
    transliteration: "Astaghfirullah al-Azeem wa atubu ilayh",
    meaning: "I seek forgiveness from Allah the Magnificent and repent to Him",
    labelAr: "الاستغفار",
    labelEn: "Istighfar",
    target: 100,
    virtueAr:
      "كان النبي ﷺ يستغفر الله ويتوب إليه في اليوم أكثر من سبعين مرة، وفي رواية مائة مرة.",
    virtueEn:
      "The Prophet ﷺ used to seek Allah's forgiveness and repent to Him more than seventy times a day, and in another narration one hundred times.",
  },
  {
    id: "subhan-bihamdih",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
    transliteration: "Subhan Allahi wa bihamdihi, Subhan Allahil-Azeem",
    meaning: "Glory be to Allah and His is the praise; glory be to Allah the Magnificent",
    labelAr: "سبحان الله وبحمده",
    labelEn: "Subhan & Praise",
    target: 100,
    virtueAr:
      "كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن.",
    virtueEn:
      "Two words light on the tongue, heavy on the scale, beloved to the Most Merciful.",
  },
  {
    id: "salawat",
    arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
    transliteration: "Allahumma salli wa sallim 'ala nabiyyina Muhammad",
    meaning: "O Allah, send blessings and peace upon our Prophet Muhammad",
    labelAr: "الصلاة على النبي",
    labelEn: "Salawat",
    target: 100,
    virtueAr: "من صلّى على النبي ﷺ صلاة واحدة صلّى الله عليه بها عشراً.",
    virtueEn:
      "Whoever sends one blessing upon the Prophet ﷺ, Allah sends ten blessings upon him.",
  },
  {
    id: "hawqala",
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration: "La hawla wa la quwwata illa billah",
    meaning: "There is no power nor strength except with Allah",
    labelAr: "لا حول ولا قوة إلا بالله",
    labelEn: "Hawqala",
    target: 100,
    virtueAr: "كنز من كنوز الجنة.",
    virtueEn: "A treasure from the treasures of Paradise.",
  },
  {
    id: "yunus",
    arabic: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    transliteration: "La ilaha illa anta subhanaka inni kuntu minaz-zalimin",
    meaning: "There is no god but You; glory be to You; I have been among the wrongdoers",
    labelAr: "دعاء يونس",
    labelEn: "Yunus",
    target: 100,
    virtueAr:
      "دعوة ذي النون (يونس عليه السلام)، ما دعا بها مسلم في شيء قط إلا استجاب الله له.",
    virtueEn:
      "The supplication of Yunus (peace be upon him); no Muslim supplicates with it for anything but Allah answers him.",
  },
];

export const TARGET_OPTIONS = [33, 99, 100, 1000, 0] as const;

export const SEQUENCE: { id: string; target: number }[] = [
  { id: "subhan", target: 33 },
  { id: "hamd", target: 33 },
  { id: "takbir", target: 33 },
  { id: "tahlil", target: 1 },
];

export type TasbeehFaq = {
  qAr: string;
  qEn: string;
  aAr: string;
  aEn: string;
};

export const FAQS: TasbeehFaq[] = [
  {
    qAr: "هل استخدام المسبحة الإلكترونية جائز شرعاً؟",
    qEn: "Is using a digital tasbeeh permissible?",
    aAr:
      "الأفضل والأكمل اتباعاً للسنة النبوية هو التسبيح بالأنامل (أصابع اليد اليمنى)، لأنها مُستنطَقات وشاهدات يوم القيامة. ومع ذلك، يرى جمهور أهل العلم جواز استخدام المسبحة التقليدية أو الإلكترونية كوسيلة مساعدة لضبط العدد وتجنب النسيان، خاصة في الأعداد الكبيرة كالاستغفار مائة مرة أو أكثر، ما دام القصد هو الإعانة على الذكر والبعد عن الرياء.",
    aEn:
      "The best and most complete way is to count on the fingers of the right hand, as the Prophet ﷺ taught. However, the majority of scholars allow using a traditional or digital tasbeeh as a helper to keep count and avoid forgetfulness, especially with large numbers, as long as the intention is remembrance and not showing off.",
  },
  {
    qAr: "لماذا يُستحب التسبيح 33 مرة بعد كل صلاة؟",
    qEn: "Why is tasbeeh 33 times recommended after each prayer?",
    aAr:
      "جاء تحديد العدد 33 في السنة النبوية الصحيحة كما ورد في صحيح مسلم؛ حيث يُسبّح المسلم 33 مرة، ويحمد الله 33 مرة، ويكبّر 33 مرة، ويختم المائة بقول: «لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير»، ولهذا أجر عظيم في مغفرة الذنوب.",
    aEn:
      "The number 33 comes from the authentic Sunnah in Sahih Muslim: the Muslim says Subhan Allah 33 times, Alhamdulillah 33 times, Allahu Akbar 33 times, then completes the hundred with 'La ilaha illallah wahdahu la sharika lah...'. This carries a great reward and forgiveness of sins.",
  },
  {
    qAr: "هل يُحفظ عدد التسبيحات إذا أغلقت الصفحة أو المتصفح؟",
    qEn: "Is my count saved if I close the page or browser?",
    aAr:
      "نعم، تعتمد المسبحة الإلكترونية على التخزين المحلي في متصفحك (Local Storage)، مما يعني أن أرقامك وإحصائياتك اليومية تبقى محفوظة تلقائياً على جهازك وتعود كما تركتها عند فتح الصفحة مجدداً، مع الحفاظ التام على خصوصيتك دون إرسال أي بيانات لخوادم خارجية. ومسح بيانات المتصفح يعيد العداد للصفر.",
    aEn:
      "Yes. The counter uses your browser's local storage, so your count and daily stats stay on your device and return when you open the page again. Your data is not sent to any server. Clearing browser data resets the count.",
  },
  {
    qAr: "هل يمكنني إضافة ذكر خاص وتغيير الهدف اليومي؟",
    qEn: "Can I add a custom dhikr and change the target?",
    aAr:
      "نعم، يمكنك اختيار الأهداف الجاهزة (33، 99، 100، 1000، أو عدّ لا نهائي) كما يمكنك إضافة أذكارك الخاصة بالعدد الذي يناسب وردك اليومي وتعديلها في أي وقت.",
    aEn:
      "Yes. You can choose ready targets (33, 99, 100, 1000, or an open count) and add your own adhkar with the number that suits your daily routine, then change it at any time.",
  },
  {
    qAr: "هل تعمل السبحة الإلكترونية بدون إنترنت؟",
    qEn: "Does the digital tasbeeh work offline?",
    aAr:
      "بعد فتح الصفحة، يمكنك الاستمرار في التسبيح وحفظ العدد محلياً حتى لو انقطع الاتصال بالإنترنت. أما فتح الصفحة لأول مرة أو إعادة تحميلها فيحتاج اتصالاً بالشبكة.",
    aEn:
      "Once the page is open, you can keep counting and saving locally even if the connection drops. Opening the page for the first time or reloading it needs a network connection.",
  },
  {
    qAr: "هل أحتاج إلى تسجيل حساب أو تحميل تطبيق لاستخدام الأداة؟",
    qEn: "Do I need an account or an app download?",
    aAr:
      "لا، جميع الأدوات في موقع «أدواتك» مجانية ومتاحة للاستخدام الفوري مباشرة عبر المتصفح دون تسجيل أو تحميل.",
    aEn:
      "No. All Adwatak tools are free and available instantly in your browser, with no signup or download.",
  },
  {
    qAr: "لماذا رجع عدّاد التسبيح للصفر لما فتحت الصفحة العربية؟",
    qEn: "Why did my tasbeeh count go back to zero when I switched to the Arabic page?",
    aAr:
      "لأن العدّاد يُحفظ بشكل منفصل لكل لغة: صفحة الإنجليزية وصفحة العربية لكل منهما عددها وأهدافها وسلسلة أيامها المحفوظة، فالتبديل بينهما يبدو كأنه تصفير. اختر لغة واحدة لوردك اليومي، أو اعتبر كل واحدة سجلاً مستقلاً.",
    aEn:
      "Because the counter is stored separately per language. The English page and the Arabic page each have their own saved count, targets and streak, so switching looks like a reset. Use one language for your daily count, or treat each as a separate record.",
  },
  {
    qAr: "هل أستطيع استخدام زر بلوتوث أو دوّاسة قدم للعدّ؟",
    qEn: "Can I count with a Bluetooth clicker or a foot switch?",
    aAr:
      "نعم، إذا كان الجهاز يرسل مفتاح المسافة (Space) وبقيت الصفحة في التركيز. يتجاهل العدّاد المفتاح وهو داخل حقل كتابة أو زر أو رابط. أما الأجهزة التي ترسل أسهم الأسهم أو Page Down فلا تُحتسب.",
    aEn:
      "Yes, if the device sends the Space bar and the page keeps focus. The counter ignores the key while the cursor is inside an input, a button or a link. Clickers that send arrow keys or Page Down will not register.",
  },
  {
    qAr: "كيف تُحسب سلسلة الأيام (streak) في الإحصائيات؟",
    qEn: "How is the daily streak calculated?",
    aAr:
      "تزيد السلسلة يوماً واحداً كل يوم تنقر فيه على الأقل نقرة واحدة، وتعود إلى ١ بعد يوم لم تُسجّل فيه شيئاً. الحساب يعتمد على تاريخ جهازك المحلي، فالسفر بين المناطق الزمنية قد يغيّر موعد بداية اليوم.",
    aEn:
      "The streak grows by one for each day that has at least one tap, and returns to one after a day with no taps. It uses your device's local date, so travelling between time zones can shift where the day boundary falls.",
  },
];

export type ContentBlock =
  | { type: "features"; items: { title: string; text: string }[] }
  | { type: "steps"; items: string[] }
  | { type: "quotes"; items: { text: string; source: string }[] }
  | { type: "paragraph"; text: string };

export type ContentSection = {
  heading: string;
  blocks: ContentBlock[];
};

export const CONTENT: Record<TasbeehLocale, ContentSection[]> = {
  ar: [
    {
      heading: "مميزات المسبحة الإلكترونية في موقع أدواتك",
      blocks: [
        {
          type: "features",
          items: [
            {
              title: "مجانية بالكامل وبدون تحميل",
              text: "تعمل السبحة الإلكترونية مباشرة عبر المتصفح على الهاتف والكمبيوتر دون تسجيل حساب.",
            },
            {
              title: "حفظ تلقائي للتقدم",
              text: "يُحفظ عدد تسبيحاتك وإجمالي أذكارك اليومية وإحصائياتك على جهازك، فلا يضيع عدّك حتى لو أغلقت الصفحة.",
            },
            {
              title: "تخصيص الأذكار والأهداف",
              text: "اختر من أشهر الأذكار المأثورة، أو أضف ذكرك الخاص، وحدّد الهدف: 33 أو 99 أو 100 أو 1000 أو عدّ مفتوح.",
            },
            {
              title: "أذكار بعد الصلاة بضغطة واحدة",
              text: "تسلسل تلقائي: 33 سبحان الله، ثم 33 الحمد لله، ثم 33 الله أكبر، ثم التهليل لإتمام المائة.",
            },
            {
              title: "وضع ليلي ووضع تركيز",
              text: "واجهة مريحة للعين، ووضع تركيز يجعل الشاشة كاملة قابلة للضغط أثناء الذكر.",
            },
            {
              title: "تنبيه لطيف عند إتمام الهدف",
              text: "اهتزاز خفيف أو صوت هادئ اختياري عند كل تسبيحة وعند إكمال الهدف.",
            },
            {
              title: "إحصائيات يومية محفّزة",
              text: "تسبيحات اليوم، والإجمالي الكلي، وسلسلة الأيام المتتالية في مكان واحد.",
            },
            {
              title: "دعم لوحة المفاتيح",
              text: "على الكمبيوتر يمكنك التسبيح بضغطة واحدة على زر المسافة.",
            },
          ],
        },
      ],
    },
    {
      heading: "كيفية استخدام عدّاد التسبيح أونلاين",
      blocks: [
        {
          type: "steps",
          items: [
            "اختر الذكر الذي ترغب في ترديده من القائمة، أو اضغط على «إضافة ذكر خاص» لكتابة وردك المفضل.",
            "حدّد الهدف المطلوب (مثل 33 بعد الصلاة، أو 100 للاستغفار والصلاة على النبي ﷺ، أو اختر العد المفتوح).",
            "اضغط على زر التسبيح الكبير في منتصف الشاشة، أو زر المسافة على الكمبيوتر، مع كل تسبيحة.",
            "عند إتمام الهدف سيتنبه العداد تلقائياً، ويمكنك بدء دورة جديدة أو الانتقال للذكر التالي.",
          ],
        },
      ],
    },
    {
      heading: "فضل التسبيح وذكر الله في السنة النبوية",
      blocks: [
        {
          type: "quotes",
          items: [
            {
              text:
                "مَنْ سَبَّحَ اللَّهَ فِي دُبُرِ كُلِّ صَلَاةٍ ثَلَاثًا وَثَلَاثِينَ، وَحَمِدَ اللَّهَ ثَلَاثًا وَثَلَاثِينَ، وَكَبَّرَ اللَّهَ ثَلَاثًا وَثَلَاثِينَ، فَتِلْكَ تِسْعَةٌ وَتِسْعُونَ، وَقَالَ تَمَامَ الْمِائَةِ: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ؛ غُفِرَتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ.",
              source: "رواه مسلم",
            },
            {
              text:
                "كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ.",
              source: "متفق عليه: رواه البخاري ومسلم",
            },
          ],
        },
      ],
    },
  ],
  en: [
    {
      heading: "Why use Adwatak's digital tasbeeh",
      blocks: [
        {
          type: "features",
          items: [
            {
              title: "Free, no download",
              text: "Works instantly in your browser on phone and desktop, with no account required.",
            },
            {
              title: "Automatic save",
              text: "Your count, daily total, and streak are stored on your device, so progress survives closing the page.",
            },
            {
              title: "Custom adhkar and targets",
              text: "Choose from authentic adhkar or add your own, with targets of 33, 99, 100, 1000, or an open count.",
            },
            {
              title: "Post-prayer sequence",
              text: "One tap starts 33 Subhan Allah, 33 Alhamdulillah, 33 Allahu Akbar, then the tahlil to complete 100.",
            },
            {
              title: "Dark mode and focus mode",
              text: "An eye-friendly interface, plus a full-screen focus mode where anywhere on the screen counts.",
            },
            {
              title: "Gentle completion alert",
              text: "Optional soft sound and vibration on each count and when you reach your target.",
            },
            {
              title: "Daily stats",
              text: "Today's count, all-time total, and your consecutive-day streak in one place.",
            },
            {
              title: "Keyboard support",
              text: "On desktop, press the space bar to count.",
            },
          ],
        },
      ],
    },
    {
      heading: "How to use the online tasbeeh counter",
      blocks: [
        {
          type: "steps",
          items: [
            "Choose a dhikr from the list, or tap “Add custom dhikr” to write your own.",
            "Pick a target (33 after prayer, 100 for istighfar or salawat, or an open count).",
            "Tap the large tasbeeh button in the middle of the screen, or press the space bar on desktop.",
            "When you reach the target, the counter celebrates automatically. Start a new cycle or move to the next dhikr.",
          ],
        },
      ],
    },
    {
      heading: "The virtue of tasbeeh and dhikr in the Sunnah",
      blocks: [
        {
          type: "quotes",
          items: [
            {
              text:
                "Whoever says Subhan Allah 33 times, Alhamdulillah 33 times, and Allahu Akbar 33 times after every prayer — that is 99 — and completes the hundred with 'La ilaha illallah wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa ala kulli shay'in qadir' — his sins will be forgiven even if they are like the foam of the sea.",
              source: "Sahih Muslim",
            },
            {
              text:
                "Two words light on the tongue, heavy on the scale, beloved to the Most Merciful: Subhan Allahi wa bihamdihi, Subhan Allahil-Azeem.",
              source: "Bukhari & Muslim",
            },
          ],
        },
      ],
    },
    {
      heading: "Where your count is stored, and what clears it",
      blocks: [
        {
          type: "paragraph",
          text:
            "Nothing leaves the device. The count, the selected dhikr, your per-dhikr targets, custom dhikr and the statistics (today, total, streak) are written to your browser's local storage after every tap, which is why the number survives a page reload or closing the tab. There is no account and no server copy, so a different phone, a different browser or a private window starts from zero.",
        },
        {
          type: "paragraph",
          text:
            "One detail surprises people: the saved record is keyed by the page language. The Arabic and English pages therefore keep two independent counters, each with its own count and streak, and switching language looks like a reset even though nothing was lost. Pick one language for your daily tally, or treat the two as separate counts.",
        },
        {
          type: "paragraph",
          text:
            "Clearing browsing data, clearing site data for adwatak.cloud, or using a private window that discards itself on close wipes the stored record. The streak counts consecutive days that had at least one tap and returns to one after a skipped day; it is calculated from local dates, so travel can shift the day boundary.",
        },
      ],
    },
    {
      heading: "The 33-33-34 sequence and the Space-bar habit",
      blocks: [
        {
          type: "paragraph",
          text:
            "The built-in sequence walks through the cluster of 100: SubhanAllah 33 times, Alhamdulillah 33 times, Allahu Akbar 33 times, then La ilaha illa Allah once. The counter advances to the next dhikr by itself about a second after each target is reached, so you keep tapping without reaching for the screen. Choose a single dhikr and set its target to 33, 99, 100, 1000 or open count (no ring progress) if you prefer to stay on one phrase.",
        },
        {
          type: "paragraph",
          text:
            "On a laptop or desktop the Space bar does the same thing as the big tap area, as long as the focus is not inside a text field, a button or a link. That makes a cheap Bluetooth presenter or a keyboard foot switch a working physical tally counter: press the key, watch the number. Any clicker that emits another key, such as a page-turn arrow, will not trigger a count.",
        },
        {
          type: "paragraph",
          text:
            "Sound is switched off by default. When you enable it the click is synthesised in the browser with the Web Audio API, so no audio file is downloaded. Haptics uses the phone's vibration motor and only works on devices and browsers that expose it; on a desktop it does nothing. Dark mode follows the same theme switch as the rest of the site.",
        },
      ],
    },

  ],
};

export const T = {
  ar: {
    h1: "المسبحة الإلكترونية أونلاين — عدّاد تسبيح وأذكار يومية",
    intro:
      "تساعدك المسبحة الإلكترونية من «أدواتك» على المحافظة على وردك اليومي من التسبيح والاستغفار والأذكار بسهولة تامة من هاتفك أو حاسوبك، دون الحاجة لتحميل أي تطبيق. اختر الذكر، وحدّد هدفك، وابدأ التسبيح فوراً مع حفظ تلقائي لتقدمك.",
    badge: "مجاني • بدون تحميل • حفظ تلقائي",
    selectDhikr: "اختر الذكر",
    addCustom: "＋ إضافة ذكر خاص",
    target: "الهدف",
    open: "مفتوح",
    customTitle: "إضافة ذكر خاص",
    customLabel: "نص الذكر",
    customPlaceholder: "اكتب الذكر أو الدعاء الذي تريد ترديده…",
    customTarget: "الهدف الافتراضي",
    customSave: "إضافة الذكر",
    customCancel: "إلغاء",
    customDelete: "حذف الذكر المخصص",
    customEmpty: "اكتب نص الذكر أولاً.",
    customVirtue: "ذكر مخصص — حدده بنفسك.",
    tapHint: "اضغط للتسبيح",
    counterAria: "زر التسبيح",
    focus: "وضع التركيز",
    focusExit: "إنهاء وضع التركيز",
    focusHint: "اضغط في أي مكان للتسبيح",
    statsToday: "تسبيحات اليوم",
    statsTotal: "الإجمالي",
    statsStreak: "سلسلة الأيام",
    sequenceStart: "أذكار بعد الصلاة",
    sequenceStop: "إيقاف التسلسل",
    sequenceTitle: "أذكار بعد الصلاة",
    sequenceStep: "الخطوة",
    sequenceDoneTitle: "تمت المائة بحمد الله",
    sequenceDoneText: "تقبل الله منك، ويمكنك بدء تسلسل جديد أو متابعة الذكر.",
    sequenceNext: "الانتقال للذكر التالي…",
    resetCurrent: "تصفير هذا الذكر",
    resetAll: "تصفير كل الإحصائيات",
    resetTitle: "تأكيد التصفير",
    resetCurrentText: "سيتم تصفير عدد هذا الذكر فقط. إحصائيات اليوم والإجمالي لن تتأثر.",
    resetAllText: "سيتم تصفير عدد اليوم والإجمالي وسلسلة الأيام. الأذكار المخصصة ستبقى محفوظة.",
    resetConfirm: "نعم، صفّر",
    cancel: "إلغاء",
    completionTitle: "أحسنت!",
    completionText: "أكملت الهدف.",
    newCycle: "دورة جديدة",
    nextDhikr: "الذكر التالي",
    soundOn: "كتم الصوت",
    soundOff: "تفعيل الصوت",
    hapticsOn: "إيقاف الاهتزاز",
    hapticsOff: "تفعيل الاهتزاز",
    darkMode: "الوضع الليلي",
    lightMode: "الوضع النهاري",
    faqTitle: "الأسئلة الشائعة حول المسبحة الإلكترونية",
    faqSubtitle: "إجابات لأكثر الأسئلة شيوعاً",
    blogCta: "اقرأ دليل التسبيح الإلكتروني الكامل",
    virtueLabel: "فضل الذكر",
    counterLabel: "عداد التسبيح",
    customLabelShort: "ذكر خاص",
  },
  en: {
    h1: "Digital Tasbeeh Counter Online — Dhikr & Tally",
    intro:
      "Adwatak's digital tasbeeh helps you keep your daily dhikr, istighfar, and adhkar easily from your phone or computer — no app download needed. Choose a dhikr, set your target, and start counting with automatic progress saving.",
    badge: "Free • No download • Auto-save",
    selectDhikr: "Choose a dhikr",
    addCustom: "＋ Add custom dhikr",
    target: "Target",
    open: "Open",
    customTitle: "Add a custom dhikr",
    customLabel: "Dhikr text",
    customPlaceholder: "Write the dhikr or supplication you want to repeat…",
    customTarget: "Default target",
    customSave: "Add dhikr",
    customCancel: "Cancel",
    customDelete: "Delete custom dhikr",
    customEmpty: "Write the dhikr first.",
    customVirtue: "Custom dhikr — set by you.",
    tapHint: "Tap to count",
    counterAria: "Tasbeeh button",
    focus: "Focus mode",
    focusExit: "Exit focus mode",
    focusHint: "Tap anywhere to count",
    statsToday: "Today",
    statsTotal: "All-time",
    statsStreak: "Day streak",
    sequenceStart: "Post-prayer adhkar",
    sequenceStop: "Stop sequence",
    sequenceTitle: "Post-prayer adhkar",
    sequenceStep: "Step",
    sequenceDoneTitle: "The hundred is complete",
    sequenceDoneText: "May Allah accept it. Start a new sequence or continue with dhikr.",
    sequenceNext: "Moving to the next dhikr…",
    resetCurrent: "Reset this dhikr",
    resetAll: "Reset all stats",
    resetTitle: "Confirm reset",
    resetCurrentText: "Only this dhikr's count will be reset. Today's and all-time stats are unchanged.",
    resetAllText: "Today's count, all-time total, and streak will be reset. Custom adhkar stay saved.",
    resetConfirm: "Yes, reset",
    cancel: "Cancel",
    completionTitle: "Well done!",
    completionText: "You reached your target.",
    newCycle: "New cycle",
    nextDhikr: "Next dhikr",
    soundOn: "Mute sound",
    soundOff: "Enable sound",
    hapticsOn: "Disable vibration",
    hapticsOff: "Enable vibration",
    darkMode: "Dark mode",
    lightMode: "Light mode",
    faqTitle: "Digital tasbeeh FAQs",
    faqSubtitle: "Answers to the most common questions",
    blogCta: "Read the complete digital tasbeeh guide",
    virtueLabel: "Virtue",
    counterLabel: "Tasbeeh counter",
    customLabelShort: "Custom",
  },
} as const;

export const BLOG_LINK: Record<TasbeehLocale, string> = {
  ar: "/blog/tasbeeh-digital-guide-2026",
  en: "/en/blog/digital-tasbeeh-guide-2026",
};

export const RELATED = {
  ar: [
    { title: "مواقيت الصلاة", icon: "🕌", href: "/tools/prayer-times" },
    { title: "اتجاه القبلة", icon: "🧭", href: "/tools/qibla-direction" },
    { title: "حاسبة الزكاة", icon: "💰", href: "/tools/zakat-calculator" },
    { title: "تحويل هجري", icon: "📅", href: "/tools/hijri-converter" },
    { title: "حاسبة الميراث", icon: "⚖️", href: "/tools/inheritance-calculator" },
    { title: "ساعة إيقاف", icon: "⏱️", href: "/tools/stopwatch" },
    { title: "اتجاه القبلة بالكاميرا", icon: "📸", href: "/tools/qibla-camera" },
    { title: "حاسبة العمرة", icon: "🕋", href: "/tools/umrah-calculator" },
    { title: "حاسبة الفدية والكفارة", icon: "🌲", href: "/tools/fidyah-kaffarah" },
  ],
  en: [
    { title: "Prayer Times", icon: "🕌", href: "/en/tools/prayer-times" },
    { title: "Qibla Direction", icon: "🧭", href: "/en/tools/qibla-direction" },
    { title: "Zakat Calculator", icon: "💰", href: "/en/tools/zakat-calculator" },
    { title: "Hijri Converter", icon: "📅", href: "/en/tools/hijri-converter" },
    { title: "Inheritance Calculator", icon: "⚖️", href: "/en/tools/inheritance-calculator" },
    { title: "Stopwatch", icon: "⏱️", href: "/en/tools/stopwatch" },
    { title: "Qibla Camera (AR)", icon: "📸", href: "/en/tools/qibla-camera" },
    { title: "Umrah Calculator", icon: "🕋", href: "/en/tools/umrah-calculator" },
    { title: "Fidyah & Kaffarah", icon: "🌲", href: "/en/tools/fidyah-kaffarah" },
  ],
};

export const HOW_TO = {
  ar: {
    name: "كيفية استخدام عدّاد التسبيح أونلاين",
    description: "اختر الذكر، وحدّد الهدف، وابدأ التسبيح مع حفظ تلقائي للتقدم.",
    steps: [
      "اختر الذكر من القائمة أو أضف ذكرك الخاص.",
      "حدّد الهدف: 33 أو 99 أو 100 أو 1000 أو عدّ مفتوح.",
      "اضغط زر التسبيح الكبير أو زر المسافة على الكمبيوتر.",
      "عند إتمام الهدف ابدأ دورة جديدة أو انتقل للذكر التالي.",
    ],
  },
  en: {
    name: "How to use the online tasbeeh counter",
    description: "Choose a dhikr, set a target, and start counting with automatic progress saving.",
    steps: [
      "Choose a dhikr from the list or add your own.",
      "Set a target: 33, 99, 100, 1000, or an open count.",
      "Tap the large tasbeeh button or press the space bar on desktop.",
      "When you reach the target, start a new cycle or move to the next dhikr.",
    ],
  },
} as const;
