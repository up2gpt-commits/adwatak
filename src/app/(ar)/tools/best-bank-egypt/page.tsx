import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import BestBankEgyptClient from "@/app/components/BestBankEgyptClient";
import BestBankStaticTable from "@/app/components/BestBankStaticTable";
import FAQSection from "@/app/components/FAQSection";
import RelatedTools from "@/app/components/RelatedTools";
import StructuredData, {
  breadcrumbSchema,
  faqSchema,
  toolSchema,
} from "@/app/components/StructuredData";

const PAGE_URL = "https://adwatak.cloud/tools/best-bank-egypt";
const TITLE =
  "أفضل بنك لفتح حساب في مصر 2026 | أداة ترشيح ومقارنة البنوك — أدواتك";
const DESCRIPTION =
  "محتار تفتح حساب في أي بنك؟ أجب على 5 أسئلة سريعة لترشيح أنسب 3 بنوك في مصر للشباب، الفريلانس والدولار، أعلى عائد توفير، أو أقل مصاريف إدارية مع مقارنة فورية.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "أفضل بنك لفتح حساب في مصر 2026",
    "فتح حساب بنكي بالبطاقة فقط",
    "أفضل حساب شباب بدون حد أدنى",
    "أفضل بنك للفريلانس واستقبال الدولار في مصر",
    "أعلى فائدة حساب توفير في مصر",
    "مقارنة البنوك المصرية",
    "QNB ببساطة",
    "المشرق نيو",
    "حساب بداية CIB",
    "توفير المستقبل البنك الأهلي",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      ar: PAGE_URL,
      en: "https://adwatak.cloud/en/tools/best-bank-egypt",
      "x-default": "https://adwatak.cloud/en/tools/best-bank-egypt",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: "أدواتك",
    title: "أي بنك يناسبك في مصر 2026؟ أداة ترشيح ومقارنة أنسب 3 بنوك",
    description:
      "أداة مجانية ترشح لك أفضل 3 بنوك في مصر حسب احتياجك: شباب بدون حد أدنى، فريلانس ودولار، أعلى عائد، أو أقل مصاريف إدارية.",
    url: PAGE_URL,
    images: [
      {
        url: "https://adwatak.cloud/og-ar.png",
        width: 1200,
        height: 630,
        alt: "أي بنك يناسبك في مصر؟ أداة ترشيح ومقارنة البنوك — أدواتك",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "أي بنك يناسبك في مصر 2026؟ | أدواتك",
    description:
      "جاوب على 5 أسئلة سريعة واعرف أنسب 3 بنوك مصرية ليك مع مقارنة فورية للمصاريف والحد الأدنى والفوائد.",
    images: ["https://adwatak.cloud/og-ar.png"],
  },
};

const faqs = [
  {
    question:
      "ما هو أفضل بنك لفتح حساب بدون حد أدنى وبالبطاقة فقط في مصر؟",
    answer:
      "من أبرز الخيارات لفتح حساب بالبطاقة الشخصية فقط وبدون حد أدنى للرصيد في مصر: حساب QNB ببساطة (بدون مصاريف إدارية مدى الحياة)، وحساب المشرق نيو، وحساب توفير المستقبل من البنك الأهلي المصري، وحساب وفر من بنك القاهرة، وحساب بداية من بنك CIB. الشروط النهائية تختلف حسب الفرع والمستندات، لذا راجع البنك قبل الفتح.",
  },
  {
    question: "ما هو أفضل حساب بنكي للفريلانس واستقبال الدولار في مصر؟",
    answer:
      "لاستقبال التحويلات الدولية بالدولار (IBAN) بسهولة يُفضل كثير من المستقلين بنك مصر (حساب توفير بالدولار بحد أدنى 50 دولار بالبطاقة فقط) أو البنك الأهلي أو المشرق نيو. أما لربط بطاقة خصم دولارية مباشرة بـ PayPal فيُعد QNB والبنك العربي الأفريقي الدولي (AAIB) من أبرز الخيارات، مع مراجعة شروط إثبات الدخل في الفرع.",
  },
  {
    question: "هل يمكن فتح حساب بنكي في مصر من سن 15 سنة بدون ولي أمر؟",
    answer:
      "نعم، بموجب مبادرة الشمول المالي للبنك المركزي المصري، تتيح معظم البنوك فتح حسابات للشباب من سن 15 سنة ببطاقة الرقم القومي فقط، مثل توفير المستقبل بالبنك الأهلي، وحساب المشرق نيو، وحساب وفر ببنك القاهرة، وحسابات الشباب في بنك مصر وبنك الإسكندرية. قد تختلف المستندات المطلوبة من بنك لآخر.",
  },
  {
    question: "ما هو أفضل حساب توفير بأعلى عائد في البنوك المصرية 2026؟",
    answer:
      "تختلف أعلى فائدة حسب شريحة الرصيد؛ للمبالغ الصغيرة والمتوسطة يقدم المشرق نيو عوائد تنافسية تصل إلى 16% شهرياً (أو 15% يومياً في حساب يوم بيوم) بدءاً من 5,000 جنيه، بينما تناسب حسابات مثل سوبر كاش من بنك مصر أو Everyday Savers من CIB أصحاب الأرصدة الأكبر. العوائد تتغير بقرارات البنك المركزي والبنوك.",
  },
  {
    question: "هل أداة ترشيح البنوك مجانية؟",
    answer:
      "نعم، الأداة مجانية بالكامل وبدون تسجيل. كل ما تفعله هو اختيار إجاباتك ثم عرض أفضل 3 بنوك مرشحة، ويمكنك إعادة الاختيار أو تجربة سيناريوهات مختلفة في أي وقت.",
  },
  {
    question: "هل أسعار الفائدة والمصاريف المذكورة مضمونة؟",
    answer:
      "لا. البيانات والأسعار والمصاريف استرشادية ومحدثة وفق المعلن من البنوك المصرية خلال 2026، وتخضع للتغيير الدوري بقرارات البنك المركزي المصري وتعريفة كل بنك. الأداة لا تقدم نصيحة مالية ولا تضمن القبول؛ راجع الموقع الرسمي للبنك أو خدمة العملاء قبل فتح الحساب.",
  },
];

const related = [
  { title: "حاسبة القرض الشخصي", icon: "💰", href: "/tools/loan-calculator" },
  { title: "حاسبة التقسيط", icon: "🧾", href: "/tools/installment-calculator" },
  { title: "حاسبة EMI", icon: "🏦", href: "/tools/emi-calculator" },
  { title: "حاسبة الراتب الصافي", icon: "💵", href: "/tools/salary-calculator" },
  { title: "حاسبة الذهب", icon: "🥇", href: "/tools/gold-calculator" },
];

export default function BestBankEgyptPage() {
  const schemas = [
    toolSchema(
      "أي بنك يناسبك في مصر؟ — مرشح البنوك الذكي",
      DESCRIPTION,
      PAGE_URL,
      "ar",
      "FinanceApplication",
    ),
    faqSchema(faqs),
    breadcrumbSchema([
      { name: "الرئيسية", url: "https://adwatak.cloud" },
      { name: "الأدوات", url: "https://adwatak.cloud/tools" },
      { name: "أي بنك يناسبك في مصر؟", url: PAGE_URL },
    ]),
  ];

  return (
    <div className="mx-auto max-w-5xl">
      {schemas.map((schema, index) => (
        <StructuredData key={index} data={schema} />
      ))}

      <Breadcrumb
        category="الحاسبات المالية"
        categorySlug="calculators"
        toolName="أي بنك يناسبك في مصر؟"
        lang="ar"
      />

      <header className="text-center">
        <span className="inline-block rounded-full border border-[#C89B3C]/40 bg-[#FBF7EE] px-3 py-1 text-[11px] font-black text-[#8A5A12]">
          محدث 2026 • أداة مجانية من أدواتك
        </span>
        <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-black leading-[1.35] text-[#083B2E] sm:text-4xl">
          أي بنك يناسبك في مصر؟ أداة ترشيح ومقارنة أفضل البنوك (2026)
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-[#5E6B66] sm:text-base">
          أجب على 5 أسئلة سريعة أو اختر هدفك مباشرة، وسنرشح لك أنسب 3 بنوك مصرية
          مع مقارنة واضحة للحد الأدنى، المصاريف الإدارية، استقبال الدولار،
          وسعر العائد.
        </p>
      </header>

      <BestBankEgyptClient lang="ar" />

      <article className="mx-auto mt-12 max-w-3xl space-y-8 text-[#3A3129]">
        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            مقارنة شاملة لأشهر الحسابات البنكية في مصر 2026
          </h2>
          <p className="text-sm leading-8">
            يوضح الجدول التالي ملخصاً لأهم شروط فتح الحساب في أشهر البنوك
            المصرية لعام 2026 لمساعدتك في المقارنة قبل التوجه للفرع أو التقديم
            أونلاين. الأرقام استرشادية وقد تتغير حسب شريحة الرصيد والفرع.
          </p>
          <BestBankStaticTable lang="ar" />
          <p className="rounded-2xl border border-[#E3D8C0] bg-[#FBF7EE] p-4 text-sm leading-8">
            قبل زيارة الفرع، راجع{" "}
            <Link
              href="/blog/bank-account-documents-egypt-2026"
              className="font-bold text-[#0C5A46] underline decoration-[#C89B3C] underline-offset-4 hover:text-[#083B2E]"
            >
              دليل الأوراق المطلوبة لفتح حساب بنكي في مصر 2026
            </Link>{" "}
            لتعرف المستندات المطلوبة لكل فئة وخطوات تجنب تجميد الحساب.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            كيف تختار أفضل بنك لفتح حساب في مصر حسب احتياجك؟
          </h2>

          <h3 className="text-base font-black text-[#0C5A46]">
            1. أفضل بنك للشباب والطلاب بدون حد أدنى (بالبطاقة فقط)
          </h3>
          <p className="text-sm leading-8">
            إذا كان عمرك بين 15 و21 عاماً وتبحث عن فتح حساب بنكي بالبطاقة
            الشخصية فقط بدون إثبات دخل، فإن حسابات الشمول المالي هي الخيار
            الأنسب. يتصدرها حساب توفير المستقبل من البنك الأهلي المصري، وحساب
            المشرق نيو، وحساب وفر من بنك القاهرة، وحساب توفير الشباب من بنك
            الإسكندرية، حيث تتيح معظمها بطاقة خصم مباشر وربطاً فورياً بتطبيق
            إنستا باي (InstaPay).
          </p>

          <h3 className="text-base font-black text-[#0C5A46]">
            2. أفضل حساب بنكي للفريلانس واستقبال الدولار وباي بال
          </h3>
          <p className="text-sm leading-8">
            يحتاج الفريلانسر في مصر إلى التفرقة بين نوعين من الاستخدام: إذا كنت
            تستقبل تحويلات دولية مباشرة عبر رقم IBAN، فإن حساب التوفير بالدولار
            من بنك مصر (بحد أدنى 50 دولار بالبطاقة فقط) أو الحساب الجاري
            بالدولار من المشرق نيو أو البنك الأهلي خيارات عملية وسريعة. أما إذا
            كنت تحتاج بطاقة خصم دولارية لربطها مباشرة بحساب PayPal وسحب الأرباح
            بالدولار، فيبرز بنك QNB والبنك العربي الأفريقي الدولي (AAIB) مع
            ضرورة مراجعة شروط إثبات الدخل في الفرع.
          </p>

          <h3 className="text-base font-black text-[#0C5A46]">
            3. أفضل حساب توفير بأعلى عائد شهري أو يومي في مصر
          </h3>
          <p className="text-sm leading-8">
            لتحقيق أعلى فائدة على مدخراتك مع حرية السحب والإيداع، يقدم بنك
            المشرق نيو حساب توفير بعائد شهري تنافسي وحساب «يوم بيوم» بعائد
            يومي يبدأ احتسابه من 5,000 جنيه مصري. أما لأصحاب الأرصدة المرتفعة
            (100 ألف جنيه فأكثر)، فتقدم حسابات مثل «سوبر كاش توفير» من بنك مصر
            و«Everyday Savers» من CIB شرائح عائد مرتفعة ومرونة في الصرف.
          </p>

          <h3 className="text-base font-black text-[#0C5A46]">
            4. أفضل بنك رقمي بدون مصاريف إدارية وأونلاين بالكامل
          </h3>
          <p className="text-sm leading-8">
            إذا كنت تكره زحمة الفروع والمصاريف الإدارية الربع سنوية، فإن تجربة
            البنوك الرقمية في مصر مثل QNB ببساطة والمشرق نيو تمنحك فتح حساب من
            الموبايل في دقائق، مع إعفاء كامل من رسوم فتح الحساب والمصاريف
            الإدارية في QNB ببساطة.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            مقارنات سريعة يبحث عنها المستخدمون في مصر
          </h2>

          <h3 className="text-base font-black text-[#0C5A46]">
            الفرق بين QNB ببساطة والمشرق نيو (أفضل بنك رقمي)
          </h3>
          <p className="text-sm leading-8">
            يتفوق QNB ببساطة في الإعفاء الكامل من المصاريف الإدارية ومصاريف
            تجديد الكارت مدى الحياة مع الاستفادة من شبكة ماكينات QNB، بينما
            يتفوق المشرق نيو في معدلات الفائدة المرتفعة على حسابات التوفير
            اليومية والشهرية وسهولة فتح الحساب من سن 15 سنة.
          </p>

          <h3 className="text-base font-black text-[#0C5A46]">
            البنك الأهلي المصري أم بنك مصر؟ أيهما أنسب لك؟
          </h3>
          <p className="text-sm leading-8">
            كلاهما يمتلك أوسع شبكة فروع وماكينات صراف آلي في جميع محافظات مصر.
            يتميز البنك الأهلي بحساب توفير المستقبل المجاني تماماً للشباب بحد
            أقصى مليون جنيه، بينما يتميز بنك مصر بمرونة ممتازة في فتح حساب
            التوفير بالدولار بالبطاقة فقط بحد أدنى 50 دولار، بالإضافة إلى حساب
            سوبر كاش للشرائح الأعلى.
          </p>

          <h3 className="text-base font-black text-[#0C5A46]">
            حساب بداية CIB أم توفير المستقبل من البنك الأهلي؟
          </h3>
          <p className="text-sm leading-8">
            كلا الحسابين يُفتح بالبطاقة الشخصية فقط وبدون حد أدنى للرصيد. يمتاز
            حساب بداية CIB بتطبيق موبايل من الأفضل في السوق المصري، لكن انتبه
            لوجود رسوم على معاملات السحب والإيداع داخل الفروع (المعاملات الأفضل
            تكون عبر الـ ATM والتطبيق). بينما يمنحك توفير المستقبل من البنك
            الأهلي مصاريف إدارية مجانية وانتشاراً أوسع لماكينات الـ ATM.
          </p>
        </section>

        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-900">
          <strong>تنويه مهم (إخلاء مسؤولية):</strong> البيانات وأسعار الفائدة
          والمصاريف الواردة في هذه الأداة استرشادية ومحدثة وفق المعلن من البنوك
          المصرية خلال عام 2026، وتخضع للتغيير الدوري بقرارات البنك المركزي
          المصري وتعريفة كل بنك. الأداة لا تقدم نصيحة مالية ولا تضمن القبول.
          يُنصح دائماً بمراجعة أحدث الشروط عبر الموقع الرسمي للبنك أو خدمة
          العملاء قبل فتح الحساب.
        </section>
      </article>

      <FAQSection faqs={faqs} lang="ar" />

      <RelatedTools tools={related} lang="ar" />
    </div>
  );
}
