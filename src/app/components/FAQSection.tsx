"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { getToolSeoFaqs } from "../lib/tool-seo";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs: FAQ[];
  lang?: "ar" | "en" | "tr" | "id" | "fr";
  slug?: string;
}

type Lang = "ar" | "en" | "tr" | "id" | "fr";

function langFromPath(pathname: string): Lang {
  const m = pathname.match(/^\/(en|tr|id|fr)(\/|$)/);
  return (m ? m[1] : "ar") as Lang;
}

function slugFromPath(pathname: string): string {
  const m = pathname.match(/\/tools\/([^/?#]+)/);
  return m ? decodeURIComponent(m[1]) : "";
}

export default function FAQSection({ faqs, lang, slug }: FAQSectionProps) {
  const [open, setOpen] = useState<number | null>(null);
  const pathname = usePathname() || "/";
  const activeLang = lang ?? langFromPath(pathname);
  const activeSlug = slug ?? slugFromPath(pathname);

  // دمج الأسئلة الأصلية مع أسئلة بصيغة البحث الفعلية من سجل tool-seo
  const allFaqs = useMemo(() => {
    const seen = new Set(faqs.map((f) => f.question.trim()));
    const extra = getToolSeoFaqs(activeSlug, activeLang).filter((f) => !seen.has(f.question.trim()));
    return [...faqs, ...extra];
  }, [faqs, activeSlug, activeLang]);

  const title =
    activeLang === "ar"
      ? "❓ الأسئلة الشائعة"
      : activeLang === "tr"
      ? "❓ Sıkça Sorulan Sorular"
      : activeLang === "id"
      ? "❓ Pertanyaan yang Sering Diajukan"
      : activeLang === "fr"
      ? "❓ Questions Fréquentes"
      : "❓ Frequently Asked Questions";
  const subtitle =
    activeLang === "ar"
      ? "إجابات لأكثر الأسئلة شيوعاً"
      : activeLang === "tr"
      ? "En yaygın soruların cevapları"
      : activeLang === "id"
      ? "Jawaban atas pertanyaan yang paling umum"
      : activeLang === "fr"
      ? "Réponses aux questions les plus courantes"
      : "Answers to the most common questions";

  return (
    <div className="mt-6 p-6 bg-white rounded-2xl border border-gray-200">
      <h2 className="text-xl font-bold text-gray-900 mb-1">{title}</h2>
      <p className="text-sm text-gray-500 mb-5">{subtitle}</p>
      <div className="flex flex-col gap-2">
        {allFaqs.map((faq, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden">
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
                className={`w-full text-start p-3.5 border-none font-semibold text-base text-gray-700 cursor-pointer flex justify-between items-center font-inherit ${
                  open === i ? "bg-blue-50" : "bg-gray-50"
                }`}
              >
                <span>{faq.question}</span>
                <span className={`text-lg shrink-0 ${open === i ? "text-blue-600" : "text-gray-400"}`}>
                  {open === i ? "−" : "+"}
                </span>
              </button>
            </h3>
            {/* الإجابة موجودة دائمًا في HTML (مخفية بصريًا عند الإغلاق) حتى يقرأها محرك البحث */}
            <div
              className={`p-3.5 text-base text-gray-600 leading-relaxed bg-white ${
                open === i ? "block" : "hidden"
              }`}
            >
              {faq.answer}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
