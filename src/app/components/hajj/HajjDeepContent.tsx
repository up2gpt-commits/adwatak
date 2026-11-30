import type { HajjLang } from "@/app/lib/hajj";

type Section = { h: string; p: string[] };
type Content = { sections: Section[] };

const CONTENT: Record<string, Record<"ar" | "en", Content>> = {
  talbiyah: {
    ar: {
      sections: [
        {
          h: "متى تبدأ التلبية ومتى تنقطع",
          p: [
            "يبدأ المحرم في التلبية بعد الإحرام ودخوله في النسك، ويستمر في رفع صوته بها في الطريق إلى مكة. في الحج يستمر إلى أن يرمي جمرة العقبة يوم النحر، وفي العمرة إلى أن يبدأ الطواف.",
            "التلبية سُنّة مؤكدة في الحج والعمرة وشعار هذا النسك، وليست شرطًا لصحته عند جمهور أهل العلم. من نسيها أو انشغل عنها فلا إثم عليه، لكن من أتى بها حصل على أجر السنة وظهر شعور الاستجابة.",
            "من ناحية التنظيم: العدد ليس مطلوبًا شرعًا ولا حدًّا مطلوبًا للوصول إليه، والعداد هنا لمساعدتك على المداومة وتذكّر التلبية إذا انشغلت، لا لتقييم عبادتك بعدد.",
          ],
        },
        {
          h: "معنى التلبية وأثرها",
          p: [
            "معنى «لبيك» إجابة بعد إجابة، وإقبال على الله بعد إقبال. فالمحرم يعلن أنه استجاب للنداء الذي أذّن به إبراهيم عليه السلام بالحج، وأنه حاضر بقلبه وبدنه لا مجرد مسافر.",
            "تكرار التلبية بصوت مرتفع في الطريق يجعل الحاج يتذكر غاية رحلته بين زحام السفر وإجراءات المطار والحافلات. لهذا ينصح كثير من المرشدين بالعودة إليها كلما انشغل الحاج بتفاصيل الرحلة.",
          ],
        },
        {
          h: "أخطاء شائعة عند التلبية",
          p: [
            "من الأخطاء رفع الصوت فوق المعتاد في الأماكن التي يختلط فيها الرجال بالنساء أو في المسجد الحرام بما يشوّش على المصلين، والصواب أن يرفع صوته في الطريق قدر ما يسمع نفسه ومن حوله دون أذى.",
            "خطأ آخر هو الاعتقاد بأن ترك التلبية يُفسد النسك، أو أن عددًا معينًا من التلبيات مطلوب. والأصل أن التلبية ذكر مفتوح، والأفضل أن تُقال بخشوع وتدبّر لا بسرعة ولهج.",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          h: "When the talbiyah begins and ends",
          p: [
            "A pilgrim starts the talbiyah after entering ihram and beginning the rite, and continues reciting it aloud on the road to Makkah. During Hajj it continues until the stoning of Jamrat al-Aqabah on the day of sacrifice; during Umrah it continues until the tawaf begins.",
            "The talbiyah is a strongly recommended sunnah and the motto of this rite, but it is not a condition for the rite's validity according to the majority of scholars. If you forget it, nothing is invalidated — you simply miss the reward of the sunnah.",
            "For planning: no specific number of repetitions is required. The counter on this page exists to help you keep going and to remind you of the words when you get distracted, not to score your worship.",
          ],
        },
        {
          h: "What the words mean",
          p: [
            "\"Labbayk\" means answering after answering — coming forward after coming forward. The pilgrim declares that he has answered the call that Ibrahim, peace be upon him, proclaimed for Hajj, and that he is present in heart and body, not merely travelling.",
            "Repeating the talbiyah aloud on the road reminds the pilgrim of the purpose of the journey amid airport queues and buses. Many group guides advise returning to it every time the details of travel take over.",
          ],
        },
        {
          h: "Common mistakes",
          p: [
            "One mistake is raising the voice beyond what is appropriate where men and women mix, or inside the Sacred Mosque in a way that disturbs those praying. Raise your voice on the road enough for yourself and those nearby to hear, without harming others.",
            "Another is believing that skipping the talbiyah invalidates the rite, or that a specific number of repetitions is required. The talbiyah is open remembrance; better to say it calmly and attentively than quickly and mechanically.",
          ],
        },
      ],
    },
  },
  "prayer-times": {
    ar: {
      sections: [
        {
          h: "كيف تُحسب مواقيت الصلاة في مكة والمدينة",
          p: [
            "تُحسب المواقيت من موقع الشمس في السماء بالنسبة لخط عرض المكان وخط طوله. الفجر يبدأ عند ظهور ضوء الصباح المنتشر، والظهر عند زوال الشمس عن كبد السماء، والعصر عند مصير ظل الشيء مثله أو مثليه حسب المذهب، والمغرب عند غروب قرص الشمس، والعشاء بانتهاء الشفق الأحمر.",
            "الاختلاف بين التطبيقات لا يعني خطأ أحدها بالضرورة؛ فبعضها يستخدم زوايا فلكية مختلفة للفجر والعشاء، وبعضها يطبّق احتياطًا دقائق قبل الأذان، وبعضها يعتمد تقويم هيئة محلية بعينها.",
            "لذلك الأفضل في الحج: اعتمد على أذان الحرم أو المسجد القريب منك في المناسك الحساسة مثل الإفطار والإمساك، واستخدم التطبيق للتنظيم والتخطيط لا للفصل في الدقائق الحرجة.",
          ],
        },
        {
          h: "الطرق الحسابية الشائعة",
          p: [
            "أشهر الطرق: رابطة العالم الإسلامي (زاوية 18 درجة للفجر و17 للعشاء)، والهيئة المصرية العامة للمساحة (19.5 و17.5)، وجامعة أم القرى في مكة (18.5 و90 دقيقة بعد المغرب)، وطريقة كراتشي (18 و18).",
            "الفرق بين الطريقتين الأولى والثانية قد يصل إلى 3-5 دقائق في الفجر، وهو فرق عملي مهم لمن يصوم أو يصلي في أول الوقت. اختر طريقة الجهة التي تتبعها واثبت عليها حتى لا تتشتت.",
            "في خطوط العرض العالية تتغير الأحكام لتغيّر زوايا الشمس، ولهذا تستخدم بعض الجهات قواعد «الثلث» أو «السبع» ليلةً بديلة عند فقدان العلامات. مكة والمدينة لا تعاني هذه المشكلة.",
          ],
        },
        {
          h: "التوقيت المحلي وتغيّر المناطق",
          p: [
            "السعودية تعمل بتوقيت واحد (UTC+3) في كل مناطقها، فلا حاجة لتعديل الساعة عند الانتقال بين مكة والمدينة أو منى وعرفات. أما المسافر من بلد آخر فيجب أن يتأكد أن هاتفه تحوّل تلقائيًا إلى توقيت السعودية، وإلا ستكون المواقيت المعروضة غير مطابقة.",
            "إذا كنت تستخدم وضع الطيران في الحرم لتوفير البطارية، ضع الهاتف على توقيت يدوي صحيح. بعض الهواتف تحتفظ بآخر توقيت قبل الطيران، وبعضها يرجع إلى توقيت البلد الأصلي.",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          h: "How prayer times are computed in Makkah and Madinah",
          p: [
            "Times are derived from the sun's position relative to the latitude and longitude of the place. Fajr begins with the spreading dawn light, Dhuhr at the sun's zenith, Asr when an object's shadow equals its length (or twice that, depending on the school), Maghrib at sunset, and Isha when the red twilight ends.",
            "Differences between apps are not necessarily errors: some use different astronomical angles for Fajr and Isha, some add a safety margin of a few minutes, and some follow a specific local authority's calendar.",
            "During Hajj, follow the adhan of the Sacred Mosque or the nearest mosque for critical acts such as ending the fast or starting it, and use the app for planning rather than for settling the last minute.",
          ],
        },
        {
          h: "Common calculation methods",
          p: [
            "The best known are the Muslim World League (18° for Fajr, 17° for Isha), the Egyptian General Authority of Survey (19.5° and 17.5°), Umm al-Qura in Makkah (18.5° and 90 minutes after Maghrib), and the University of Islamic Sciences, Karachi (18° and 18°).",
            "The gap between the first two can reach 3-5 minutes at Fajr, which matters in practice when you begin a fast or pray at the start of the time. Pick the method used by the authority you follow and stay consistent.",
            "At high latitudes the rule changes because the sun's angles behave differently, which is why some bodies use the \"one-third\" or \"one-seventh\" rules for a substitute night when the signs are absent. Makkah and Madinah do not face this problem.",
          ],
        },
        {
          h: "Local time and changing zones",
          p: [
            "Saudi Arabia keeps a single time zone (UTC+3) across the country, so you do not adjust your clock when moving between Makkah and Madinah, or Mina and Arafat. Travellers arriving from abroad must confirm that the phone switched to Saudi time, otherwise the displayed times will not match.",
            "If you use airplane mode inside the Haram to save battery, set the time manually and correctly. Some phones keep the last known time, while others revert to the home country's zone.",
          ],
        },
      ],
    },
  },
  "pilgrim-card": {
    ar: {
      sections: [
        {
          h: "ماذا يكتب في كارت الحاج",
          p: [
            "كارت الحاج صفحة واحدة تحمل البيانات التي يحتاجها من يجده إذا ضاع أو تعرّض لمشكلة صحية: الاسم، الجنسية، رقم جواز السفر أو الإقامة، فصيلة الدم، الأمراض المزمنة والحساسية، أدوية يتناولها بانتظام، ورقم مرشد الحملة أو مرافق موثوق.",
            "الفكرة أن يحمل الحاج هذه المعلومات في جيبه وليس في هاتفه فقط؛ فالهاتف قد يفقد شحنه أو ينكسر في الزحام، والورقة المطبوعة تبقى. ويمكن أيضًا وضع نسخة في حافظة الجواز.",
            "لا تكتب في الكارت ما لا تحتاجه: رقم بطاقة بنكية، كلمة مرور، أو بيانات شخص آخر دون موافقته. الحد الأدنى الكافي هو ما يساعد في التعريف والتواصل والإسعاف.",
          ],
        },
        {
          h: "بيانات الطوارئ والمعلومات الطبية",
          p: [
            "أهم سطر في الكارت هو المعلومات الطبية: الحساسية من الأدوية، مرض السكري، أمراض القلب، أو أدوية سيولة الدم. المسعف يحتاج هذه المعلومة في ثوانٍ، وقد تغيّر القرار العلاجي.",
            "اكتب اسم الدواء بجرعته لا اسمًا تجاريًا فقط، لأن الاسم التجاري يختلف بين البلدان. ويفضّل كتابة جهة اتصال واحدة واضحة بترميز دولي، وخط عريض يسهل قراءته.",
          ],
        },
        {
          h: "كيف تستخدم الكارت في الحملة",
          p: [
            "اطبع نسختين: واحدة في محفظة الحج، وأخرى مع المرشد أو في حقيبة اليد. وأخبر مرافقك بمكانها. عند التجمع في منى أو عرفات يضيع الناس بسهولة، والكارت يقصّر وقت العثور على المعلومة.",
            "نموذج الكارت على هذه الصفحة يُملأ في المتصفح ويُطبع محليًا؛ لا تُرسل بياناتك إلى أي خادم. احتفظ بنسخة PDF على هاتفك أيضًا للاحتياط.",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          h: "What belongs on a pilgrim card",
          p: [
            "A pilgrim card is one page carrying the details someone needs if you are lost or have a medical problem: name, nationality, passport or residence number, blood type, chronic conditions and allergies, regular medication, and the phone number of your group guide or a trusted companion.",
            "The point is to carry this on paper, not only on a phone. A phone can lose charge or break in a crowd; a printed card survives. Keep a second copy in your passport holder.",
            "Do not write what you do not need: bank card numbers, passwords, or another person's data without their consent. The minimum useful set is what helps identify you, contact someone, and treat you.",
          ],
        },
        {
          h: "Emergency and medical details",
          p: [
            "The most important line is medical: drug allergies, diabetes, heart conditions, or blood thinners. A paramedic needs that in seconds and it can change the treatment decision.",
            "Write medication by generic name with the dose, not only the brand, because brands differ between countries. Use one clearly marked contact number in international format and a large, readable font.",
          ],
        },
        {
          h: "Using the card during Hajj",
          p: [
            "Print two copies: one in your wallet, one with your guide or in your hand luggage. Tell your companion where it is. Crowds in Mina and Arafat separate people easily, and the card shortens the time to find the right information.",
            "The card on this page is filled in your browser and printed locally; your data is never sent to a server. Keep a PDF copy on your phone as a backup.",
          ],
        },
      ],
    },
  },
  "packing-list": {
    ar: {
      sections: [
        {
          h: "ما تحزمه فعلاً للحج",
          p: [
            "القاعدة العملية: ملابس أقل مما تظن، وأدوية أكثر مما تظن. الحاج يغيّر ملابس الإحرام بسرعة، ويحتاج في المقابل عددًا كافيًا من الملابس القطنية الخفيفة، وشرابات مريحة، وشبشبًا يتحمل المشي الطويل.",
            "احمل حقيبة يد صغيرة تحتوي: جواز السفر، كارت الحاج، الأدوية، بطارية متنقلة، ماء، ومظلة شمسية صغيرة. هذه الحقيبة لا تُترك في الحافلة أبدًا.",
            "الحقيبة الكبيرة للحاج تكفي أسبوعًا من الملابس مع إمكانية الغسيل، وتُترك في المخيم أو الفندق. لا تحمل أكثر من طاقتك في يوم عرفة؛ فالانتقالات طويلة والزحام شديد.",
          ],
        },
        {
          h: "أدوية أساسية",
          p: [
            "الأدوية المزمنة بكمية تكفي الرحلة كلها مع زيادة أسبوع، ونسخة من الروشتة، ومسكن بسيط، وأدوية للجهاز الهضمي، وكريم واقٍ من الشمس، ومطهر للجروح، وأملاح تعويض الجفاف.",
            "ضع الأدوية في حقيبة اليد لا في الحقيبة المسجلة، لأن الأخيرة قد تتأخر. واحتفظ بقائمة مكتوبة بأسمائها وجرعاتها داخل الحقيبة للطوارئ الجمركية.",
          ],
        },
        {
          h: "أغراض ممنوعة أو غير عملية",
          p: [
            "من الأغراض غير العملية: ملابس كثيرة ثقيلة، أحذية جديدة غير معتاد عليها، أجهزة إلكترونية غالية لا تحتاجها، وحقائب ضخمة يصعب حملها في الحافلات.",
            "ومن المهم معرفة الممنوعات الجمركية لبلدك قبل السفر، وكذلك قواعد حمل الأدوية المخدرة أو المحظورة، فبعضها يحتاج تصريحًا طبيًا مسبقًا.",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          h: "What you actually pack for Hajj",
          p: [
            "The practical rule: fewer clothes than you think, more medicine than you think. A pilgrim changes ihram quickly and needs enough light cotton clothing, comfortable socks, and sandals that survive long walks.",
            "Carry a small day bag with your passport, pilgrim card, medication, power bank, water, and a compact sun umbrella. This bag never stays on the bus.",
            "The large suitcase covers about a week of clothes with the option to wash, and stays in the camp or hotel. Do not carry more than you can handle on the day of Arafat; transfers are long and crowds are dense.",
          ],
        },
        {
          h: "Essential medication",
          p: [
            "Chronic medication for the whole trip plus one extra week, a copy of the prescription, a simple painkiller, digestive remedies, sunscreen, antiseptic, and oral rehydration salts.",
            "Put medication in your hand luggage rather than the checked bag, which may be delayed. Keep a written list of names and doses inside the bag for customs emergencies.",
          ],
        },
        {
          h: "Items that are banned or impractical",
          p: [
            "Impractical items include heavy excess clothing, brand-new shoes you are not used to, expensive electronics you do not need, and oversized bags that are hard to move on buses.",
            "Learn your country's customs restrictions before travelling, along with the rules for carrying controlled or narcotic medication — some require prior medical approval.",
          ],
        },
      ],
    },
  },
};

export default function HajjDeepContent({ page, lang }: { page: keyof typeof CONTENT; lang: HajjLang }) {
  const ar = lang === "ar";
  const data = CONTENT[page]?.[ar ? "ar" : "en"];
  if (!data) return null;

  return (
    <section className="hajj-section" aria-label={ar ? "دليل تفصيلي" : "Detailed guide"}>
      <h2>{ar ? "دليل تفصيلي" : "Detailed guide"}</h2>
      <div className="hajj-prose">
        {data.sections.map((section) => (
          <div key={section.h}>
            <h3>{section.h}</h3>
            {section.p.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
