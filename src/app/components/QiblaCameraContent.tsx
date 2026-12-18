import { calcQiblaBearing } from "@/app/lib/qibla-camera/math";
import {
  CALIBRATION_TIPS,
  HOW_TO_STEPS,
  QIBLA_CITIES,
  QIBLA_FAQS,
  SUN_TEXT,
} from "@/app/lib/qibla-content";

const DIRECTION_LABELS = {
  ar: ["شمال", "شمال شرق", "شرق", "جنوب شرق", "جنوب", "جنوب غرب", "غرب", "شمال غرب"],
  en: ["North", "Northeast", "East", "Southeast", "South", "Southwest", "West", "Northwest"],
};

export default function QiblaCameraContent({ locale }: { locale: string }) {
  const isArabic = locale === "ar";
  const directionHref = isArabic ? "/tools/qibla-direction" : "/en/tools/qibla-direction";
  const blogHref = isArabic
    ? "/blog/qibla-lens-companion-to-serenity"
    : "/en/blog/qibla-lens-companion-to-serenity";
  const cityRows = QIBLA_CITIES.map((city) => ({
    ...city,
    angle: calcQiblaBearing(city.lat, city.lng),
  }));
  const directions = isArabic ? DIRECTION_LABELS.ar : DIRECTION_LABELS.en;
  const steps = isArabic ? HOW_TO_STEPS.ar : HOW_TO_STEPS.en;
  const tips = isArabic ? CALIBRATION_TIPS.ar : CALIBRATION_TIPS.en;
  const sun = isArabic ? SUN_TEXT.ar : SUN_TEXT.en;

  return (
    <div className="mt-6 space-y-5" dir={isArabic ? "rtl" : "ltr"}>
      <section className="rounded-2xl border border-gray-200 bg-white p-6 md:p-7">
        <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
          {isArabic
            ? "كيف تعرف اتجاه القبلة بالكاميرا في 3 خطوات؟"
            : "How to find the Qibla with your camera in 3 steps"}
        </h2>
        <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
          {isArabic
            ? "تعتمد أداة القبلة بالكاميرا على تقنية الواقع المعزز (AR) لدمج صورة الكاميرا الخلفية مع مستشعرات البوصلة وخدمة الموقع (GPS) في هاتفك، لتعرض لك اتجاه الكعبة المشرفة مباشرة أمام عينيك. وإذا كنت تفضّل بوصلة رقمية بدون كاميرا، استخدم "
            : "The camera Qibla tool uses augmented reality (AR) to combine the rear camera feed with your phone's compass and GPS, showing the Kaaba direction directly in front of you. If you prefer a digital compass without the camera, use "}
          <a
            href={directionHref}
            className="font-bold text-blue-600 underline decoration-blue-300 underline-offset-4 hover:text-blue-700"
          >
            {isArabic ? "بوصلة اتجاه القبلة" : "the Qibla compass"}
          </a>
          {isArabic ? "." : "."}
        </p>
        <ol className="mt-4 space-y-3">
          {steps.map((step, index) => (
            <li key={step} className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-900">
                {index + 1}
              </span>
              <p className="pt-1 text-sm leading-8 text-gray-600 md:text-base">{step}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 rounded-xl bg-gray-50 px-4 py-3 text-xs leading-6 text-gray-500">
          {isArabic
            ? "* ملاحظة الخصوصية: تتم معالجة صورة الكاميرا وحساب الاتجاه محلياً داخل متصفحك فقط، ولا يتم رفع أي صور أو بيانات موقع إلى أي خادم خارجي."
            : "* Privacy note: camera processing and bearing calculation happen locally in your browser only; no images or location data are uploaded to any server."}
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 md:p-7">
        <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
          {isArabic
            ? "كيف تضمن أدق قراءة للبوصلة؟ (نصائح المعايرة)"
            : "How to get the most accurate compass reading"}
        </h2>
        <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
          {isArabic
            ? "تعتمد دقة اتجاه القبلة على بوصلة هاتفك الداخلية، والتي قد تتأثر بالمجال المغناطيسي المحيط. للحصول على مؤشر جودة «ممتاز»:"
            : "Qibla accuracy depends on your phone's internal compass, which can be affected by nearby magnetic fields. For an “Excellent” quality badge:"}
        </p>
        <ul className="mt-4 space-y-2.5">
          {tips.map((tip) => (
            <li key={tip} className="flex gap-2.5 text-sm leading-7 text-gray-600 md:text-base">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-700" aria-hidden="true" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 md:p-7">
        <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
          {isArabic
            ? "جدول زوايا اتجاه القبلة لأهم المدن العربية والعالمية"
            : "Qibla angles for major Arab and world cities"}
        </h2>
        <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
          {isArabic
            ? "إذا كنت تستخدم بوصلة يدوية أو أردت التحقق من الزاوية الرقمية (مقاسة باتجاه عقارب الساعة من الشمال الحقيقي)، إليك زوايا القبلة التقريبية لأبرز المدن:"
            : "If you are using a manual compass or want to check the numeric bearing (clockwise from true north), here are the approximate Qibla angles for major cities:"}
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-700">
                <th className="px-4 py-3 text-start font-bold">
                  {isArabic ? "المدينة" : "City"}
                </th>
                <th className="px-4 py-3 text-start font-bold">
                  {isArabic ? "الدولة" : "Country"}
                </th>
                <th className="px-4 py-3 text-start font-bold">
                  {isArabic ? "زاوية القبلة (من الشمال)" : "Qibla angle (from north)"}
                </th>
                <th className="px-4 py-3 text-start font-bold">
                  {isArabic ? "الاتجاه العام" : "General direction"}
                </th>
              </tr>
            </thead>
            <tbody>
              {cityRows.map((city, index) => {
                const directionIndex = Math.round(city.angle / 45) % 8;
                return (
                  <tr
                    key={`${city.en}-${city.lat}`}
                    className={index % 2 === 0 ? "bg-white" : "bg-gray-50/60"}
                  >
                    <td className="px-4 py-2.5 font-semibold text-gray-900">
                      {isArabic ? city.ar : city.en}
                    </td>
                    <td className="px-4 py-2.5 text-gray-600">
                      {isArabic ? city.countryAr : city.countryEn}
                    </td>
                    <td className="px-4 py-2.5 font-bold tabular-nums text-green-900">
                      {city.angle.toFixed(1)}°
                    </td>
                    <td className="px-4 py-2.5 text-gray-600">
                      {directions[directionIndex]}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-6 text-gray-500">
          {isArabic
            ? "الزوايا تقريبية ومحسوبة من مركز المدينة، وقد تختلف قليلاً داخل المدينة الواحدة. للحصول على الزاوية الدقيقة لموقعك الحالي، استخدم الأداة أعلاه أو "
            : "Angles are approximate and calculated from the city center; they may vary slightly within a city. For your exact location, use the tool above or "}
          <a
            href={directionHref}
            className="font-bold text-blue-600 underline underline-offset-4 hover:text-blue-700"
          >
            {isArabic ? "بوصلة اتجاه القبلة" : "the Qibla compass"}
          </a>
          {isArabic ? "." : "."}
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 md:p-7">
        <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
          {isArabic
            ? "تحديد اتجاه القبلة بدون إنترنت أو بوصلة (ظاهرة تعامد الشمس)"
            : "Find the Qibla without internet or a compass (sun alignment)"}
        </h2>
        <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">{sun.intro}</p>

        <div className="mt-4 space-y-3">
          <div className="rounded-xl bg-gray-50 p-4">
            <h3 className="flex items-center gap-2 text-base font-bold text-gray-900">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-900">
                1
              </span>
              {sun.method1Title}
            </h3>
            <p className="mt-2 text-sm leading-8 text-gray-600 md:text-base">{sun.method1}</p>
          </div>
          <div className="rounded-xl bg-gray-50 p-4">
            <h3 className="flex items-center gap-2 text-base font-bold text-gray-900">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-900">
                2
              </span>
              {sun.method2Title}
            </h3>
            <p className="mt-2 text-sm leading-8 text-gray-600 md:text-base">{sun.method2}</p>
          </div>
        </div>
        <p className="mt-3 text-xs leading-6 text-gray-500">{sun.note}</p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 md:p-7">
        <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
          {isArabic
            ? "ماذا تفعل إذا جاء السهم بعيدًا عن المحراب ببضع درجات؟"
            : "What to do when the arrow is a few degrees off the mihrab"}
        </h2>
        <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
          {isArabic
            ? "الزاوية التي تحسبها الأداة هي اتجاه الدائرة العظمى من إحداثياتك إلى الكعبة، وهي دقيقة لأجزاء من الدرجة. أما السهم على الشاشة فدقته بقدر دقة بوصلة الهاتف، وهي قراءة مغناطيسية تتأثر بالحديد والخرسانة وهياكل السيارات والمغانط القريبة. لو قارنت الأداة بمحراب مسجد ولاحظت فرقًا بدرجات قليلة فاتهم المستشعر وما حولك قبل أن تشك في الحساب."
            : "The bearing this tool computes is the great-circle direction from your coordinates to the Kaaba, and it is accurate to a fraction of a degree. The arrow on screen is only as good as the phone's compass, which is a magnetometer reading that steel, concrete, car bodies and nearby magnets bend. If you check the app against the mihrab of a mosque and see a few degrees' difference, suspect the sensor and the surroundings before the calculation."}
        </p>
        <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
          {isArabic
            ? "قف بعيدًا عن الأعمدة المعدنية والمصاعد والجدران الكثيفة الحديد ومكبرات الصوت، واحمل الهاتف مستويًا لا مائلًا، وحركه على شكل 8 لثوانٍ لإجبار النظام على إعادة المعايرة. مؤشر الجودة تحت البوصلة يقول لك ما يرصده المستشعر: «جيد» أو «ممتاز» يستحق الثقة، و«تقريبي» يعني قراءة متذبذبة تُعامل كاتجاه عام فقط."
            : "Stand away from metal columns, lifts, rebar-heavy walls and speaker magnets, hold the phone flat rather than tilted, and move it in a figure-eight for a few seconds to force a recalibration. The quality badge under the compass tells you what the sensor is reporting: Good or Excellent is worth trusting, while Approximate means the reading is still moving and should be treated as a rough bearing only."}
        </p>
        <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
          {isArabic
            ? "لو ظل المستشعر ضعيفًا فارجع إلى الرقم: الصفحة تعرض الزاوية بالدرجات من الشمال الحقيقي، والبوصلة العادية الموجهة إلى هذه الزاوية لا تعتمد على الهاتف إطلاقًا. وفي نصف الكرة الشمالي تعمل أيضًا طريقة الشمس: لحظة مرورها فوق خط زوال الكعبة تكون على جهة القبلة تمامًا."
            : "When the sensor stays poor, fall back to the number: the page shows the bearing in degrees from true north, and a physical compass aimed at that bearing does not depend on the phone at all. In the northern hemisphere the sun method works too — at the moment the sun crosses the meridian of the Kaaba it sits exactly on the Qibla line."}
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 md:p-7">
        <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
          {isArabic
            ? "استخدام القبلة بالكاميرا على اللابتوب أو بدون إنترنت"
            : "Using the camera Qibla on a laptop, or without a signal"}
        </h2>
        <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
          {isArabic
            ? "اللابتوب ومعظم الحاسبات المكتبية لا تحتوي بوصلة ولا مستشعر اتجاه صالحًا لتدوير السهم، لذلك لا يعمل وضع الكاميرا عليها. لكن الصفحة تظل تعرض الزاوية المحسوبة وتتيح اختيار مدينة أو إدخال إحداثيات يدويًا، وهذا الرقم هو ما تستخدمه مع بوصلة عادية أو تفتح به الأداة على هاتفك. أما التابلت المزود بمستشعر فيعمل مثل الهاتف."
            : "A laptop and most desktops have neither a magnetometer nor a usable orientation sensor, so the camera mode has nothing to rotate the arrow with. On those devices the page still shows the calculated bearing and lets you pick a city or enter coordinates by hand; that number is what you would use with a normal compass, or open the tool with on your phone. A tablet with a compass sensor behaves like a phone."}
        </p>
        <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
          {isArabic
            ? "الحساب نفسه لا يحتاج شبكة بعد فتح الصفحة: الزاوية تأتي من خط العرض والطول لديك ومن إحداثيات الكعبة الثابتة، وصورة الكاميرا تُرسم محليًا. الموقع يُستخدم فقط للحصول على الإحداثيات، ولهذا تطلب الصفحة الإذن قبل أن تشير إلى أي جهة، بينما تستمر البوصلة في تدوير السهم متى عُرفت الإحداثيات."
            : "Nothing in the calculation needs a network once the page is open: the bearing comes from your latitude and longitude and the fixed coordinates of the Kaaba, and the camera frame is drawn locally. Location is used only for the coordinates themselves, which is why the page asks for permission before it can point anywhere, while the compass will still turn the arrow once a location is known."}
        </p>
        <p className="mt-3 text-sm leading-8 text-gray-600 md:text-base">
          {isArabic
            ? "إذا رفض المتصفح إذن مستشعر الحركة — وعلى آيفون يُمنح لكل موقع على حدة — فالصفحة تقول ذلك بدل أن تعرض سهمًا متجمدًا. اسمح بالحركة والكاميرا من إعدادات الموقع ثم أعد التحميل؛ ووضع توفير الطاقة أو النافذة المصغرة قد يوقف تحديث المستشعر حتى تعود إلى التبويب."
            : "If the browser refuses the motion-sensor permission — on iPhone it has to be granted per site — the page says so instead of showing a stuck arrow. Allow motion and camera access in the site settings and reload; battery-saver mode or a minimised window can also pause the sensor updates until you return to the tab."}
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 md:p-7">
        <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
          {isArabic ? "الأسئلة الشائعة حول القبلة بالكاميرا" : "Camera Qibla FAQs"}
        </h2>
        <div className="mt-3">
          {QIBLA_FAQS.map((faq) => (
            <details
              key={faq.qAr}
              className="group border-b border-gray-200 py-1 last:border-b-0"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 text-start text-sm font-bold text-gray-900 transition-colors hover:text-green-700 [&::-webkit-details-marker]:hidden">
                <span>{isArabic ? faq.qAr : faq.qEn}</span>
                <span className="shrink-0 text-lg text-green-700 transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pb-4 text-sm leading-8 text-gray-600">
                {isArabic ? faq.aAr : faq.aEn}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-green-200 bg-green-50 p-5 md:p-6">
        <p className="text-base font-bold text-green-900">
          {isArabic
            ? "تطبيق Qibla Lens — نسخة أندرويد تعمل دون متصفح"
            : "Qibla Lens app — an Android version that works outside the browser"}
        </p>
        <p className="mt-1 text-sm leading-7 text-green-900/80">
          {isArabic
            ? "لو عايز تجربة تطبيق أندرويد أسرع للاستخدام اليومي، اقرأ دليل Qibla Lens: القبلة بالكاميرا، مواقيت الصلاة، القرآن والأذكار في تطبيق واحد."
            : "If you want a faster Android experience for daily use, read the Qibla Lens guide: camera Qibla, prayer times, Quran, and adhkar in one app."}
        </p>
        <a
          href={blogHref}
          className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-blue-600 underline decoration-blue-300 underline-offset-4 hover:text-blue-700"
        >
          {isArabic ? "اقرأ دليل Qibla Lens" : "Read the Qibla Lens guide"}{" "}
          <span aria-hidden="true">→</span>
        </a>
      </section>
    </div>
  );
}
