import type { Metadata } from "next";
import Breadcrumb from "@/app/components/Breadcrumb";
import FAQSection from "@/app/components/FAQSection";
import RelatedTools from "@/app/components/RelatedTools";
import StructuredData, {
  breadcrumbSchema,
  faqSchema,
  howToSchema,
  toolSchema,
} from "@/app/components/StructuredData";
import MenhaEligibilityClient from "./Client";

const PAGE_URL = "https://adwatak.cloud/tools/menha-eligibility";
const TITLE =
  "فحص أهلية منحة العمالة غير المنتظمة 1500 جنيه (2027) وموعد الصرف | أدواتك";
const DESCRIPTION =
  "اختبر استحقاقك لمنحة العمالة غير المنتظمة 1500 جنيه في 30 ثانية عبر 5 أسئلة تفاعلية، وتعرف على الأوراق المطلوبة، موعد صرف منحة عيد الميلاد المجيد 2027، ورابط وزارة العمل الرسمي بدون إدخال رقمك القومي.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "منحة العمالة غير المنتظمة",
    "منحة 1500 جنيه",
    "شروط منحة العمالة غير المنتظمة",
    "موعد صرف منحة العمالة غير المنتظمة",
    "منحة عيد الميلاد المجيد 2027",
    "الأوراق المطلوبة لمنحة العمالة غير المنتظمة",
    "تسجيل العمالة غير المنتظمة وزارة العمل",
    "الاستعلام عن منحة العمالة غير المنتظمة",
    "منحة العمالة غير المنتظمة 2027",
    "خط ساخن وزارة العمل 19468",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      ar: PAGE_URL,
      "x-default": PAGE_URL,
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
    title: "هل تستحق منحة العمالة غير المنتظمة 1500 جنيه؟ أداة الفحص السريع 2027",
    description:
      "أداة مجانية لفحص شروط منحة الـ 1500 جنيه وتجهيز أوراق الصرف من مكتب البريد مع تنبيه فوري بموعد الصرف الرسمي.",
    url: PAGE_URL,
    type: "website",
    locale: "ar_EG",
    siteName: "أدواتك - Adwatak",
    images: [
      {
        url: "https://adwatak.cloud/og-ar.png",
        width: 1200,
        height: 630,
        alt: "فحص أهلية منحة العمالة غير المنتظمة 1500 جنيه — أدواتك",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "فحص أهلية منحة العمالة غير المنتظمة 1500 جنيه | أدواتك",
    description:
      "اعرف موقفك من استحقاق منحة العمالة غير المنتظمة 2027 وجهّز أوراق الصرف من البريد في أقل من دقيقة.",
    images: ["https://adwatak.cloud/og-ar.png"],
  },
};

const faqs = [
  {
    question: "كم قيمة منحة العمالة غير المنتظمة في 2027؟",
    answer:
      "تبلغ قيمة منحة العمالة غير المنتظمة 1500 جنيه مصري لكل عامل مستحق في كل مناسبة، وذلك بعد زيادتها مرتين خلال عام 2025. وتُصرف المنحة في 6 مناسبات سنوية بإجمالي 9000 جنيه سنوياً للمستفيدين المسجلين بقاعدة بيانات وزارة العمل.",
  },
  {
    question: "ما هو موعد صرف منحة العمالة غير المنتظمة لعيد الميلاد المجيد 2027؟",
    answer:
      "من المتوقع بدء صرف منحة عيد الميلاد المجيد 2027 خلال الأسبوع الأخير من شهر ديسمبر 2026، على أن تستمر عمليات الصرف طوال شهر يناير 2027. ولم تُعلن وزارة العمل المصرية بعد اليوم المحدد لبدء الصرف رسمياً.",
  },
  {
    question: "ما هي شروط الحصول على منحة العمالة غير المنتظمة 1500 جنيه؟",
    answer:
      "يشترط أن يكون المتقدم مصري الجنسية، يتراوح عمره بين 20 و60 عاماً، لا يمتلك سجلاً تجارياً ولا يخضع لتأمين اجتماعي أو دخل ثابت، وأن تكون حرفته مدونة في بطاقة الرقم القومي، وأن يكون اسمه مسجلاً مسبقاً بقاعدة بيانات مديرية العمل.",
  },
  {
    question: "ما هي الأوراق المطلوبة لصرف منحة العمالة غير المنتظمة؟",
    answer:
      "تشمل المستندات الأساسية بطاقة رقم قومي سارية مدون بها الحرفة أو المهنة، وطباعة تأمينية حديثة لم يمر على استخراجها أكثر من 3 أشهر، مع التأكد من تحديث رقم الهاتف المحمول لدى مديرية العمل.",
  },
  {
    question: "كيف يتم التسجيل في قاعدة بيانات العمالة غير المنتظمة؟",
    answer:
      "يتم قيد العمالة غير المنتظمة في قاعدة بيانات وزارة العمل عبر المقاولين أو الشركات المعتمدة، أو من خلال لجان الحصر الميداني التي تنفذها الوزارة ومديريات العمل في مواقع العمل المختلفة، وليس عبر رابط تسجيل مفتوح للجميع.",
  },
  {
    question: "هل يوجد رابط إلكتروني مفتوح لتسجيل أسماء جديدة في المنحة؟",
    answer:
      "لا، الصرف يقتصر على العمالة المسجلة مسبقاً في قاعدة بيانات وزارة العمل. ويتم قيد العمال الجدد عبر المقاولين أو الشركات أو لجان الحصر الميداني التابعة لمديريات العمل في مواقع العمل المختلفة.",
  },
  {
    question: "أين تُصرف منحة العمالة غير المنتظمة 1500 جنيه؟",
    answer:
      "تُصرف المنحة للمستحقين عبر جميع مكاتب الهيئة القومية للبريد المصري، ومنافذ البريد في القرى والمراكز، ووحدات البريد المتنقلة باستخدام بطاقة الرقم القومي السارية.",
  },
  {
    question: "ماذا أفعل إذا لم تصلني رسالة نصية بموعد الصرف؟",
    answer:
      "يمكنك الاتصال بالخط الساخن لوزارة العمل 19468، أو التوجه إلى أقرب مكتب بريد ببطاقة الرقم القومي السارية للاستعلام عن موقفك، أو مراجعة مديرية العمل بمحافظتك لتحديث رقم الهاتف المسجل.",
  },
  {
    question: "ما هو رابط الاستعلام الرسمي والخط الساخن لوزارة العمل؟",
    answer:
      "يمكن الاستعلام الرسمي فقط عبر الموقع الإلكتروني لوزارة العمل المصرية (mom.manpower.gov.eg) أو الاتصال بالخط الساخن 19468 أو التوجه لأقرب مكتب بريد أو مديرية عمل ببطاقة الرقم القومي. يُنصح بعدم إدخال الرقم القومي في أي مواقع غير حكومية.",
  },
];

const howToSteps = [
  {
    name: "التحقق المبدئي من الشروط الخمسة",
    text: "تأكد من توافر الجنسية المصرية، السن بين 20 و60 عاماً، عدم وجود سجل تجاري أو تأمين اجتماعي ثابت، تدوين الحرفة في بطاقة الرقم القومي، والتسجيل المسبق في قاعدة بيانات مديرية العمل.",
  },
  {
    name: "تجهيز المستندات المطلوبة",
    text: "جهّز بطاقة رقم قومي سارية مدون بها المهنة، وطباعة تأمينية حديثة لم يمر على استخراجها أكثر من 3 أشهر.",
  },
  {
    name: "الاستعلام عبر القنوات الرسمية فقط",
    text: "تابع الإعلان الرسمي عبر موقع وزارة العمل المصرية (mom.manpower.gov.eg) أو اتصل بالخط الساخن 19468 للاستفسار باستخدام الرقم القومي.",
  },
  {
    name: "الصرف من مكتب البريد",
    text: "بعد إعلان الموعد الرسمي أو استلام رسالة نصية على رقمك المسجل، توجه إلى أقرب مكتب بريد أو وحدة بريد متنقلة ببطاقة الرقم القومي السارية لصرف مبلغ 1500 جنيه.",
  },
];

const schedule = [
  { title: "منحة عيد الميلاد المجيد", note: "الصرف المتوقع: آخر ديسمبر 2026 وطوال يناير 2027", next: true },
  { title: "منحة شهر رمضان المبارك", note: "تُصرف قبيل ومع مطلع شهر رمضان" },
  { title: "منحة عيد الفطر المبارك", note: "تُصرف بمناسبة عيد الفطر للمسجلين" },
  { title: "منحة عيد العمال", note: "تُصرف في شهر مايو سنوياً" },
  { title: "منحة عيد الأضحى المبارك", note: "تُصرف قبيل عيد الأضحى المبارك" },
  { title: "منحة المولد النبوي الشريف", note: "تُصرف بمناسبة المولد النبوي الشريف" },
];

const related = [
  { title: "أي بنك يناسبك في مصر؟", icon: "🏦", href: "/tools/best-bank-egypt" },
  { title: "أسعار الذهب اليوم في مصر", icon: "🥇", href: "/gold-price/egypt" },
  { title: "ضغط ملفات PDF", icon: "📄", href: "/tools/pdf-compressor" },
];

export default function MenhaEligibilityPage() {
  const schemas = [
    toolSchema(
      "أداة فحص أهلية منحة العمالة غير المنتظمة 1500 جنيه",
      DESCRIPTION,
      PAGE_URL,
      "ar",
      "UtilityApplication",
    ),
    howToSchema(
      "خطوات التحقق من استحقاق وصرف منحة العمالة غير المنتظمة 1500 جنيه",
      "دليل عملي للتأكد من استيفاء شروط منحة وزارة العمل المصرية وتجهيز مستندات الصرف من مكاتب البريد.",
      howToSteps,
      "PT2M",
      "ar",
    ),
    faqSchema(faqs),
    breadcrumbSchema([
      { name: "الرئيسية", url: "https://adwatak.cloud/" },
      { name: "الأدوات", url: "https://adwatak.cloud/tools" },
      { name: "فحص أهلية منحة العمالة غير المنتظمة", url: PAGE_URL },
    ]),
  ];

  return (
    <div className="mx-auto max-w-5xl">
      {schemas.map((schema, index) => (
        <StructuredData key={index} data={schema} />
      ))}

      <Breadcrumb
        category="أدوات يومية"
        categorySlug="daily"
        toolName="فحص أهلية منحة العمالة غير المنتظمة"
        lang="ar"
      />

      <header className="text-center">
        <span className="inline-block rounded-full border border-[#C89B3C]/40 bg-[#FBF7EE] px-3 py-1 text-[11px] font-black text-[#8A5A12]">
          آخر تحديث: 23 ديسمبر 2026 • أداة مجانية من أدواتك
        </span>
        <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-black leading-[1.35] text-[#083B2E] sm:text-4xl">
          فحص أهلية منحة العمالة غير المنتظمة 1500 جنيه وموعد الصرف 2027
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-[#5E6B66] sm:text-base">
          أجب عن 5 أسئلة سريعة لتعرف فوراً هل تنطبق عليك شروط وزارة العمل لصرف منحة عيد الميلاد
          المجيد (المتوقع بدء صرفها آخر ديسمبر وطوال يناير عبر مكاتب البريد)، مع قائمة تفاعلية
          لتجهيز أوراقك.
        </p>
      </header>

      <div className="mt-6 rounded-xl border border-amber-200/90 bg-amber-50 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950 sm:text-sm">
        <strong>تنويه هام:</strong> هذه أداة استرشادية مجانية على موقع أدواتك وغير تابعة لوزارة
        العمل المصرية. <strong>لا تقم بإدخال رقمك القومي هنا</strong>؛ الاستعلام الرسمي يتم فقط
        عبر موقع وزارة العمل أو الخط الساخن <span className="font-bold tabular-nums">19468</span>.
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="rounded-xl border border-[#E3D8C0] bg-white p-3">
          <span className="block text-xs text-[#5E6B66]">قيمة المنحة</span>
          <span className="mt-0.5 block text-lg font-black text-[#0C5A46]">
            <span className="tabular-nums">1,500</span> جنيه
          </span>
        </div>
        <div className="rounded-xl border border-[#E3D8C0] bg-white p-3">
          <span className="block text-xs text-[#5E6B66]">عدد المنح السنوية</span>
          <span className="mt-0.5 block text-lg font-black text-[#083B2E]">
            <span className="tabular-nums">6</span> منح / سنة
          </span>
        </div>
        <div className="rounded-xl border border-[#E3D8C0] bg-white p-3">
          <span className="block text-xs text-[#5E6B66]">جهة الصرف</span>
          <span className="mt-0.5 block text-base font-black text-[#083B2E] sm:text-lg">البريد المصري</span>
        </div>
        <div className="rounded-xl border border-[#E3D8C0] bg-white p-3">
          <span className="block text-xs text-[#5E6B66]">الخط الساخن الرسمي</span>
          <a
            href="tel:19468"
            className="mt-0.5 block text-lg font-black text-[#0C5A46] tabular-nums hover:underline"
          >
            19468
          </a>
        </div>
      </div>

      <div className="mt-6">
        <MenhaEligibilityClient />
      </div>

      <article className="mx-auto mt-12 max-w-3xl space-y-8 text-[#3A3129]">
        <section id="facts" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            ملخص الحقائق الرسمية: منحة العمالة غير المنتظمة 2027
          </h2>
          <p className="text-sm leading-8">
            تُصرف <strong>منحة العمالة غير المنتظمة</strong> بقيمة{" "}
            <strong>1500 جنيه مصري</strong> في 6 مناسبات سنوية للعمال المسجلين رسمياً في قاعدة
            بيانات وزارة العمل المصرية (البالغ عددهم أكثر من <strong>1.16 مليون عامل</strong>،
            وتستهدف الوزارة توسيع القاعدة لتصل إلى 2.5 مليون عامل).
          </p>

          <div className="overflow-x-auto rounded-2xl border border-[#E3D8C0]">
            <table className="w-full border-collapse text-right text-sm">
              <tbody className="divide-y divide-[#EFE6D2]">
                <tr className="bg-[#FBF7EE]">
                  <th scope="row" className="w-2/5 px-4 py-3 font-bold text-[#083B2E]">
                    قيمة المنحة الحالية
                  </th>
                  <td className="px-4 py-3 text-[#3A3129]">
                    <strong>1,500 جنيه</strong> لكل عامل مستحق في كل دفعة (9,000 جنيه سنوياً لـ 6
                    منح).
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-bold text-[#083B2E]">
                    الدفعة القادمة وموعدها
                  </th>
                  <td className="px-4 py-3 text-[#3A3129]">
                    منحة <strong>عيد الميلاد المجيد 2027</strong> — الصرف المتوقع خلال الأسبوع
                    الأخير من ديسمبر 2026 وطوال يناير 2027 (بانتظار إعلان اليوم الرسمي من الوزارة).
                  </td>
                </tr>
                <tr className="bg-[#FBF7EE]">
                  <th scope="row" className="px-4 py-3 font-bold text-[#083B2E]">
                    الفئات المستحقة
                  </th>
                  <td className="px-4 py-3 text-[#3A3129]">
                    عمال البناء والمقاولات، الحرفيون، المزارعون، عمال الصيد، والعمالة الموسمية
                    والمؤقتة بدون دخل ثابت أو تأمين اجتماعي.
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-bold text-[#083B2E]">
                    شروط السن والبيانات
                  </th>
                  <td className="px-4 py-3 text-[#3A3129]">
                    مصري الجنسية، السن من <strong>20 إلى 60 عاماً</strong>، عدم امتلاك سجل تجاري،
                    تدوين الحرفة بالبطاقة، والتسجيل المسبق بمديرية العمل.
                  </td>
                </tr>
                <tr className="bg-[#FBF7EE]">
                  <th scope="row" className="px-4 py-3 font-bold text-[#083B2E]">
                    آلية التسجيل الرسمية
                  </th>
                  <td className="px-4 py-3 text-[#3A3129]">
                    تتم عبر المقاولين أو الشركات أو لجان الحصر الميداني التابعة لوزارة العمل
                    ومديرياتها في مواقع العمل.
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-bold text-[#083B2E]">
                    منافذ الصرف والاستعلام
                  </th>
                  <td className="px-4 py-3 text-[#3A3129]">
                    مكاتب الهيئة القومية للبريد ومنافذ القرى والوحدات المتنقلة — والاستعلام عبر{" "}
                    <a
                      href="https://mom.manpower.gov.eg/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#0C5A46] underline decoration-[#C89B3C] underline-offset-4 hover:text-[#083B2E]"
                    >
                      mom.manpower.gov.eg
                    </a>{" "}
                    أو الخط الساخن <strong>19468</strong>.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="schedule" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            جدول الـ 6 منح السنوية للعمالة غير المنتظمة
          </h2>
          <p className="text-sm leading-8 text-[#5E6B66]">
            إجمالي الدعم السنوي للمسجلين في المنظومة:{" "}
            <strong className="text-[#083B2E]">9,000</strong> جنيه مصري
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {schedule.map((item) => (
              <div
                key={item.title}
                className={
                  item.next
                    ? "relative rounded-xl border-2 border-[#C89B3C] bg-[#FBF7EE] p-4"
                    : "rounded-xl border border-[#E3D8C0] bg-white p-4"
                }
              >
                {item.next ? (
                  <span className="mb-2 inline-block rounded bg-[#0C5A46] px-2 py-0.5 text-[11px] font-bold text-white">
                    الدفعة القادمة
                  </span>
                ) : null}
                <h3 className="font-black text-[#083B2E]">{item.title}</h3>
                <p className="mt-1 text-xs leading-6 text-[#5E6B66]">{item.note}</p>
                <span className="mt-2.5 inline-block text-sm font-black text-[#0C5A46]">
                  1,500 جنيه
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-900">
          <strong>تنويه مهم (إخلاء مسؤولية):</strong> هذه الأداة استرشادية مستقلة على موقع أدواتك
          وغير تابعة لوزارة العمل المصرية ولا لأي جهة حكومية، ولا تجمع أي بيانات شخصية. مواعيد
          الصرف والشروط الرسمية تُعلن عبر موقع وزارة العمل أو الخط الساخن 19468، ويُرجى عدم إدخال
          الرقم القومي في أي مواقع غير حكومية.
        </section>
      </article>

      <FAQSection faqs={faqs} lang="ar" />

      <RelatedTools tools={related} lang="ar" />
    </div>
  );
}
