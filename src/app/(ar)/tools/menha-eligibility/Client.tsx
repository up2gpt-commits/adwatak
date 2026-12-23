"use client";

import { useEffect, useRef, useState } from "react";

const TOOL_URL = "https://adwatak.cloud/tools/menha-eligibility";
const STORAGE_KEY = "adwatak_menha_checklist_v1";

const REMINDER_DATES: Record<"dec" | "jan", { start: string; end: string; label: string; sub: string }> = {
  dec: { start: "20261228T090000", end: "20261228T093000", label: "28 ديسمبر 2026", sub: "بداية نافذة الصرف" },
  jan: { start: "20270103T090000", end: "20270103T093000", label: "3 يناير 2027", sub: "مطلع شهر يناير" },
};

interface QOption {
  value: string;
  label: string;
  sub: string;
}

interface Question {
  id: string;
  category: string;
  title: string;
  hint: string;
  options: QOption[];
}

const QUESTIONS: Question[] = [
  {
    id: "ageNationality",
    category: "الشرط 1 من 5 — الجنسية والسن",
    title: "هل أنت مصري الجنسية وعمرك بين 20 و 60 عاماً؟",
    hint: "تشترط وزارة العمل ألا يقل العمر عن 20 عاماً وألا يتجاوز 60 عاماً.",
    options: [
      { value: "yes", label: "نعم، مصري وعمري بين 20 و 60 عاماً", sub: "مطابق لشرط السن والجنسية" },
      { value: "no", label: "لا (أقل من 20 سنة أو أكثر من 60 سنة أو غير مصري)", sub: "خارج نطاق السن المحدد" },
    ],
  },
  {
    id: "category",
    category: "الشرط 2 من 5 — طبيعة العمل",
    title: "ما هي طبيعة عملك الحالية؟",
    hint: "تستهدف المنحة أصحاب الحرف والعمالة اليومية والموسمية.",
    options: [
      { value: "construction", label: "عمال البناء والتشييد والمقاولات", sub: "ضمن الفئات المستحقة" },
      { value: "craft", label: "حرفي أو صاحب مهنة يدوية (نجار، سباك، كهربائي...)", sub: "ضمن الفئات المستحقة" },
      { value: "agri_fish", label: "مزارع أو عامل زراعة موسمية أو صيد", sub: "ضمن الفئات المستحقة" },
      { value: "seasonal", label: "عمالة يومية أو موسمية غير منتظمة بدون دخل ثابت", sub: "ضمن الفئات المستحقة" },
      { value: "salaried", label: "موظف حكومي / قطاع خاص براتب ثابت أو صاحب نشاط تجاري", sub: "خارج فئات العمالة غير المنتظمة" },
    ],
  },
  {
    id: "noInsuranceOrReg",
    category: "الشرط 3 من 5 — التأمينات والسجل التجاري",
    title: "هل لديك سجل تجاري أو تأمين اجتماعي منتظم بدخل ثابت؟",
    hint: "يشترط عدم امتلاك سجل تجاري وعدم الخضوع لتأمينات الوظائف الثابتة.",
    options: [
      { value: "clean", label: "لا، ليس لدي سجل تجاري ولا تأمين وظيفة ثابتة", sub: "مطابق لضوابط الوزارة" },
      { value: "has_reg", label: "نعم، لدي سجل تجاري أو تأمين اجتماعي لوظيفة ثابتة", sub: "لا ينطبق شرط عدم وجود دخل ثابت" },
    ],
  },
  {
    id: "idProfession",
    category: "الشرط 4 من 5 — بطاقة الرقم القومي",
    title: "هل المهنة أو الحرفة التي تعمل بها مدونة في بطاقة الرقم القومي؟",
    hint: "تُشترط مطابقة الحرفة المدونة في البطاقة السارية عند التسجيل والصرف.",
    options: [
      { value: "yes", label: "نعم، المهنة/الحرفة مكتوبة في بطاقتي السارية", sub: "ممتاز — جاهز لهذا الشرط" },
      { value: "no", label: "لا (مكتوب «بدون عمل» أو مهنة مختلفة أو البطاقة منتهية)", sub: "تحتاج تحديث البطاقة في السجل المدني" },
    ],
  },
  {
    id: "registeredInDb",
    category: "الشرط 5 من 5 — التسجيل في وزارة العمل",
    title: "هل اسمك مسجل مسبقاً في قاعدة بيانات مديرية العمل؟",
    hint: "التسجيل يتم عبر المقاولين أو الشركات أو لجان الحصر الميداني التابعة لوزارة العمل.",
    options: [
      { value: "yes", label: "نعم، مسجل في مديرية العمل (أو صرفت منحاً سابقة)", sub: "مقيد بقاعدة البيانات الرسمية" },
      { value: "unsure", label: "غير متأكد هل تم تسجيلي عبر المقاول/الشركة أم لا", sub: "يمكنك التأكد عبر 19468 أو موقع الوزارة" },
      { value: "no", label: "لا، لم يسبق تسجيلي في مديرية العمل", sub: "الصرف الحالي للمسجلين مسبقاً فقط" },
    ],
  },
];

const CHECKLIST_DATA = [
  {
    id: "id_card",
    title: "بطاقة الرقم القومي سارية (ومدون بها المهنة/الحرفة)",
    desc: "أصل البطاقة ضروري عند الاستعلام والصرف من مكتب البريد.",
  },
  {
    id: "insurance_print",
    title: "طباعة تأمينية حديثة (أقل من 3 أشهر)",
    desc: "تثبت عدم وجود تأمين اجتماعي منتظم، ويشترط ألا يمر عليها أكثر من 3 شهور.",
  },
  {
    id: "phone_updated",
    title: "تحديث رقم الموبايل المسجل بمديرية العمل",
    desc: "لضمان وصول الرسالة النصية الرسمية التي تحدد موعد ومكان الصرف.",
  },
  {
    id: "post_office",
    title: "التأكد من أقرب مكتب بريد أو وحدة بريد متنقلة",
    desc: "الصرف متاح عبر جميع مكاتب الهيئة القومية للبريد ومنافذ القرى والمراكز.",
  },
];

type ResultStatus = "eligible" | "conditional" | "ineligible";

interface EligibilityResult {
  status: ResultStatus;
  title: string;
  subtitle: string;
  items: string[];
}

function evaluateEligibility(answers: Record<string, string>): EligibilityResult {
  const hardFails: string[] = [];
  const actionItems: string[] = [];

  if (answers.ageNationality === "no") {
    hardFails.push("شرط السن أو الجنسية: تشترط الوزارة أن يكون المتقدم مصري الجنسية وعمره بين 20 و 60 عاماً.");
  }
  if (answers.category === "salaried") {
    hardFails.push("طبيعة العمل: المنحة مخصصة للعمالة اليومية والحرفية والموسمية بدون دخل ثابت.");
  }
  if (answers.noInsuranceOrReg === "has_reg") {
    hardFails.push("السجل التجاري أو التأمين الثابت: يشترط عدم امتلاك سجل تجاري أو تأمين اجتماعي منتظم.");
  }
  if (answers.idProfession === "no") {
    actionItems.push("تحديث بطاقة الرقم القومي: يجب إثبات الحرفة أو المهنة في بطاقة سارية.");
  }
  if (answers.registeredInDb === "no") {
    actionItems.push(
      "التسجيل المسبق في قاعدة البيانات: صرف منحة عيد الميلاد يقتصر على المسجلين مسبقاً بمديرية العمل عبر المقاولين أو الشركات أو لجان الحصر الميداني.",
    );
  } else if (answers.registeredInDb === "unsure") {
    actionItems.push(
      "التأكد من القيد في قاعدة البيانات: استعلم بالرقم القومي عبر الخط الساخن 19468 أو موقع وزارة العمل للتأكد من وجود اسمك.",
    );
  }

  if (hardFails.length > 0) {
    return {
      status: "ineligible",
      title: "غير مطابق لضوابط المنحة الحالية",
      subtitle: "وفقاً لإجاباتك، هناك شرط أساسي أو أكثر من ضوابط وزارة العمل لا ينطبق حالياً:",
      items: [...hardFails, ...actionItems],
    };
  }
  if (actionItems.length > 0) {
    return {
      status: "conditional",
      title: "مؤهل مبدئياً — لكن تحتاج استكمال خطوة مهمة",
      subtitle: "تنطبق عليك الفئة والضوابط الأساسية، لكن قبل الصرف تحتاج لمراجعة الآتي:",
      items: actionItems,
    };
  }
  return {
    status: "eligible",
    title: "مؤهل ومطابق لجميع شروط منحة الـ 1500 جنيه",
    subtitle: "إجاباتك تطابق جميع ضوابط وزارة العمل لصرف منحة عيد الميلاد المجيد 2027 عبر مكاتب البريد.",
    items: [
      "تأكد من جاهزية بطاقتك السارية والطباعة التأمينية الحديثة (أقل من 3 أشهر).",
      "استعلم عن موقف الصرف فور إعلان الموعد الرسمي عبر موقع وزارة العمل أو الخط الساخن 19468.",
      "أضف تذكيراً على تقويم جوجل لمتابعة إعلان الموعد الرسمي للصرف بدون شائعات.",
    ],
  };
}

function buildCalendarUrl(key: "dec" | "jan"): string {
  const slot = REMINDER_DATES[key];
  const title = encodeURIComponent("مراجعة موعد صرف منحة العمالة غير المنتظمة (1500 جنيه)");
  const details = encodeURIComponent(
    "راجع موعد صرف منحة عيد الميلاد 2027 والأوراق المطلوبة عبر أداة أدواتك:\n" +
      TOOL_URL +
      "\n\nالاستعلام الرسمي فقط عبر موقع وزارة العمل: https://mom.manpower.gov.eg/ أو الخط الساخن: 19468",
  );
  return (
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    title +
    "&dates=" +
    slot.start +
    "/" +
    slot.end +
    "&ctz=Africa/Cairo&details=" +
    details
  );
}

const STATUS_STYLES: Record<ResultStatus, { banner: string; badge: string; label: string }> = {
  eligible: { banner: "bg-emerald-50 border-emerald-300 text-emerald-950", badge: "bg-[#0C5A46] text-white", label: "مطابق للشروط" },
  conditional: { banner: "bg-amber-50 border-amber-300 text-amber-950", badge: "bg-amber-600 text-white", label: "يحتاج استكمال" },
  ineligible: { banner: "bg-rose-50 border-rose-300 text-rose-950", badge: "bg-rose-600 text-white", label: "غير مطابق حالياً" },
};

export default function MenhaEligibilityClient() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<EligibilityResult | null>(null);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [modalOpen, setModalOpen] = useState(false);
  const [reminderKey, setReminderKey] = useState<"dec" | "jan">("dec");
  const [toast, setToast] = useState("");
  const [copied, setCopied] = useState(false);
  const quizRef = useRef<HTMLDivElement | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setChecked(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2800);
  };

  const copyText = (text: string, okMsg: string) => {
    const done = () => showToast(okMsg);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        showToast("تعذّر النسخ تلقائياً، يمكنك نسخ النص يدوياً.");
      });
    } else {
      showToast("النسخ غير مدعوم في هذا المتصفح.");
    }
  };

  const q = QUESTIONS[step];
  const selected = answers[q.id];

  const choose = (value: string) => {
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setResult(evaluateEligibility(next));
      setCopied(false);
      requestAnimationFrame(() => {
        quizRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    setResult(null);
    setCopied(false);
  };

  const toggleCheck = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const completed = CHECKLIST_DATA.filter((c) => checked[c.id]).length;
  const checkPct = Math.round((completed / CHECKLIST_DATA.length) * 100);

  const summary = result
    ? "نتيجة فحص أهلية منحة العمالة غير المنتظمة (1500 جنيه) على موقع أدواتك:\nالحالة: " +
      result.title +
      "\n" +
      result.items.map((i) => "• " + i).join("\n") +
      "\nافحص أهليتك مجاناً: " +
      TOOL_URL
    : "";

  return (
    <div className="space-y-8">
      {/* ── 5-question eligibility checker ── */}
      <section
        id="checker"
        ref={quizRef}
        className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#E3D8C0] bg-white shadow-[0_18px_40px_-34px_rgba(8,59,46,0.5)]"
      >
        <div className="flex items-center justify-between gap-3 bg-[#083B2E] px-4 py-4 text-white sm:px-6">
          <div>
            <h2 className="text-base font-black sm:text-lg">هل أنت مستحق لمنحة الـ 1500 جنيه؟</h2>
            <p className="mt-0.5 text-[11px] text-[#CFE0D7] sm:text-xs">
              أداة فحص فورية تعمل في متصفحك — بدون تسجيل وبدون رقم قومي
            </p>
          </div>
          <span className="shrink-0 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-black tabular-nums">
            {result ? "النتيجة" : `${step + 1} / ${QUESTIONS.length}`}
          </span>
        </div>

        <div className="h-1.5 w-full bg-[#F1EBDD]">
          <div
            className="h-1.5 bg-[#C89B3C] transition-all duration-300"
            style={{ width: result ? "100%" : `${((step + 1) / QUESTIONS.length) * 100}%` }}
          />
        </div>

        <div className="p-4 sm:p-8">
          {!result ? (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <span className="text-xs font-black text-[#8A5A12]">{q.category}</span>
                <h3 className="text-lg font-black leading-snug text-[#083B2E] sm:text-xl">{q.title}</h3>
                <p className="text-xs text-[#5E6B66] sm:text-sm">{q.hint}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {q.options.map((opt) => {
                  const on = selected === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => choose(opt.value)}
                      aria-pressed={on}
                      className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-right transition-colors ${
                        on
                          ? "border-[#0C5A46] bg-[#0C5A46]/5 ring-2 ring-[#0C5A46]/15"
                          : "border-[#E3D8C0] bg-white hover:border-[#C89B3C] hover:bg-[#FBF7EE]"
                      }`}
                    >
                      <span>
                        <span className="block text-sm font-bold text-[#1F2A26] sm:text-base">{opt.label}</span>
                        <span className="mt-0.5 block text-xs text-[#5E6B66]">{opt.sub}</span>
                      </span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                          on ? "border-[#0C5A46] bg-[#0C5A46]" : "border-[#CFC6B0]"
                        }`}
                        aria-hidden="true"
                      >
                        {on ? <span className="h-2 w-2 rounded-full bg-white" /> : null}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#F0E9D8] pt-3">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="rounded-lg border border-[#D9D0BE] bg-white px-4 py-2 text-sm font-bold text-[#3A4A43] transition hover:border-[#C89B3C] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  السابق
                </button>
                <span className="text-xs text-[#8B8577]">اضغط على الإجابة للانتقال تلقائياً</span>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className={`rounded-xl border p-4 sm:p-5 ${STATUS_STYLES[result.status].banner}`}>
                <span className={`mb-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-black ${STATUS_STYLES[result.status].badge}`}>
                  {STATUS_STYLES[result.status].label}
                </span>
                <h3 className="text-lg font-black sm:text-xl">{result.title}</h3>
                <p className="mt-1 text-xs leading-relaxed opacity-90 sm:text-sm">{result.subtitle}</p>
              </div>

              <div className="space-y-2">
                {result.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-[#E3D8C0] bg-[#FBF7EE] p-3 text-sm text-[#3A3129]"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#0C5A46]" />
                    <p className="leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 rounded-xl border border-[#E3D8C0] bg-white p-4">
                <h4 className="text-sm font-black text-[#083B2E]">خطوتك الرسمية التالية:</h4>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href="https://mom.manpower.gov.eg/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0C5A46] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#083B2E]"
                  >
                    موقع وزارة العمل الرسمي
                  </a>
                  <a
                    href="tel:19468"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#D9D0BE] bg-white px-4 py-2.5 text-sm font-bold text-[#1F2A26] transition hover:border-[#C89B3C]"
                  >
                    الخط الساخن: <span className="tabular-nums">19468</span>
                  </a>
                  <a
                    href="#checklist"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#E3D8C0] bg-[#FBF7EE] px-4 py-2.5 text-sm font-bold text-[#0C5A46] transition hover:border-[#C89B3C]"
                  >
                    راجع أوراق الصرف
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F0E9D8] pt-3">
                <button
                  type="button"
                  onClick={restart}
                  className="text-sm font-bold text-[#5E6B66] transition hover:text-[#0C5A46]"
                >
                  إعادة الفحص من جديد
                </button>
                <button
                  type="button"
                  onClick={() => {
                    copyText(summary, "تم نسخ ملخص النتيجة بنجاح");
                    setCopied(true);
                  }}
                  className="rounded-lg bg-[#F1EBDD] px-3.5 py-2 text-xs font-bold text-[#241A0B] transition hover:bg-[#E7DCC4] sm:text-sm"
                >
                  {copied ? "تم النسخ ✓" : "نسخ ملخص النتيجة"}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Google Calendar reminder CTA ── */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-l from-[#083B2E] to-[#0C5A46] p-5 text-white shadow-md sm:flex-row sm:items-center sm:p-6">
        <div className="space-y-1.5">
          <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-bold">
            تذكير ذكي بدون تسجيل
          </span>
          <h2 className="text-lg font-black sm:text-xl">فكّرني بمراجعة موعد الصرف على تقويم جوجل</h2>
          <p className="max-w-xl text-xs leading-relaxed text-[#CFE0D7] sm:text-sm">
            أضف تذكيراً بضغطة واحدة إلى تقويم موبايلك (آخر ديسمبر أو مطلع يناير) ومعه رابط الصفحة
            والخط الساخن الرسمي، بدون مشاركة رقم هاتفك أو الانضمام لأي جروبات.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C89B3C] px-5 py-3.5 text-sm font-black text-[#241A0B] transition hover:bg-[#D8AD4F] sm:w-auto"
        >
          أضف تذكير لتقويم جوجل
        </button>
      </section>

      {/* ── Document checklist ── */}
      <section
        id="checklist"
        className="scroll-mt-24 space-y-4 rounded-2xl border border-[#E3D8C0] bg-white p-4 shadow-sm sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-black text-[#083B2E] sm:text-xl">
              تجهيز أوراق صرف المنحة من مكتب البريد
            </h2>
            <p className="mt-0.5 text-xs text-[#5E6B66] sm:text-sm">
              علّم على كل بند جاهز عندك لتتأكد من جاهزيتك الكاملة قبل التوجه للبريد
            </p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-black tabular-nums ${
              completed === CHECKLIST_DATA.length
                ? "bg-emerald-100 text-emerald-800"
                : "bg-[#FBF7EE] text-[#5E6B66]"
            }`}
          >
            {completed === CHECKLIST_DATA.length
              ? "مكتمل 4 / 4 — جاهز للصرف!"
              : `${completed} / ${CHECKLIST_DATA.length} جاهز`}
          </span>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-[#F1EBDD]">
          <div className="h-2 bg-[#0C5A46] transition-all duration-300" style={{ width: `${checkPct}%` }} />
        </div>

        <div className="space-y-2.5">
          {CHECKLIST_DATA.map((item) => {
            const on = Boolean(checked[item.id]);
            return (
              <label
                key={item.id}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                  on ? "border-emerald-300 bg-emerald-50/70" : "border-[#E3D8C0] bg-white hover:bg-[#FBF7EE]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => toggleCheck(item.id)}
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#0C5A46]"
                />
                <span>
                  <span
                    className={`block text-sm font-bold ${
                      on ? "text-emerald-900 line-through" : "text-[#1F2A26]"
                    }`}
                  >
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#5E6B66]">{item.desc}</span>
                </span>
              </label>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-[#5E6B66]">
          <span>يتم حفظ علاماتك تلقائياً على جهازك فقط.</span>
          <button
            type="button"
            onClick={() =>
              copyText(
                "الأوراق المطلوبة لصرف منحة العمالة غير المنتظمة (1500 جنيه):\n" +
                  CHECKLIST_DATA.map((c, idx) => `${idx + 1}. ${c.title}`).join("\n") +
                  "\nالخط الساخن لوزارة العمل: 19468\n" +
                  TOOL_URL,
                "تم نسخ قائمة الأوراق المطلوبة",
              )
            }
            className="font-bold text-[#0C5A46] hover:underline"
          >
            نسخ قائمة الأوراق المطلوبة
          </button>
        </div>
      </section>

      {/* ── Reminder modal ── */}
      {modalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="menha-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#083B2E]/60 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md space-y-4 rounded-2xl bg-white p-5 shadow-xl sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 id="menha-modal-title" className="text-base font-black text-[#083B2E]">
                  تذكير بموعد صرف المنحة على تقويم جوجل
                </h3>
                <p className="text-xs text-[#5E6B66]">يعمل تلقائياً على موبايلك بدون تسجيل</p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="إغلاق"
                className="rounded-lg p-1 text-2xl leading-none text-[#8B8577] hover:text-[#083B2E]"
              >
                ×
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-[#3A4A43]">اختر يوم التذكير المناسب لك:</p>
              <div className="grid grid-cols-2 gap-2">
                {(["dec", "jan"] as const).map((key) => {
                  const d = REMINDER_DATES[key];
                  const on = reminderKey === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setReminderKey(key)}
                      className={`rounded-xl border-2 p-3 text-right transition-colors ${
                        on ? "border-[#0C5A46] bg-[#FBF7EE]" : "border-[#E3D8C0] bg-white hover:border-[#C89B3C]"
                      }`}
                    >
                      <span className="block text-sm font-black text-[#083B2E]">{d.label}</span>
                      <span className="mt-0.5 block text-[11px] text-[#5E6B66]">{d.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={buildCalendarUrl(reminderKey)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0C5A46] px-4 py-3 text-sm font-black text-white transition hover:bg-[#083B2E]"
              >
                فتح تقويم جوجل وحفظ التذكير
              </a>
              <button
                type="button"
                onClick={() =>
                  copyText(
                    "افحص استحقاقك لمنحة العمالة غير المنتظمة 1500 جنيه وتعرف على الأوراق المطلوبة وموعد الصرف:\n" +
                      TOOL_URL,
                    "تم نسخ رابط الأداة للمشاركة",
                  )
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F1EBDD] px-4 py-2.5 text-sm font-bold text-[#241A0B] transition hover:bg-[#E7DCC4]"
              >
                نسخ رابط الصفحة لمشاركتها
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {toast ? (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[#083B2E] px-4 py-2.5 text-xs font-bold text-white shadow-lg sm:text-sm"
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}
