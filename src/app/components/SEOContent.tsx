"use client";

import { usePathname } from "next/navigation";
import { getToolSeoHeadings } from "../lib/tool-seo";

interface SEOContentProps {
  content: string[];
  lang?: "ar" | "en" | "tr" | "id" | "fr";
  slug?: string;
}

function langFromPath(pathname: string): "ar" | "en" | "tr" | "id" | "fr" {
  const m = pathname.match(/^\/(en|tr|id|fr)(\/|$)/);
  return (m ? m[1] : "ar") as "ar" | "en" | "tr" | "id" | "fr";
}

function slugFromPath(pathname: string): string {
  const m = pathname.match(/\/tools\/([^/?#]+)/);
  return m ? decodeURIComponent(m[1]) : "";
}

export default function SEOContent({ content, lang, slug }: SEOContentProps) {
  const pathname = usePathname() || "/";
  const activeLang = lang ?? langFromPath(pathname);
  const activeSlug = slug ?? slugFromPath(pathname);
  const deepSections = getToolSeoHeadings(activeSlug, activeLang);

  const title =
    activeLang === "ar"
      ? "📖 دليل الاستخدام"
      : activeLang === "tr"
      ? "📖 Kullanım Rehberi"
      : activeLang === "id"
      ? "📖 Panduan Penggunaan"
      : activeLang === "fr"
      ? "📖 Guide d'Utilisation"
      : "📖 Usage Guide";

  return (
    <>
      {deepSections.map((section) => (
        <section key={section.h} className="mt-6 p-7 bg-white rounded-2xl border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{section.h}</h2>
          <div className="text-base text-gray-600 leading-8">
            {section.p.map((paragraph, i) => (
              <p key={i} className="mb-3.5 last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      ))}

      <div className="mt-6 p-7 bg-white rounded-2xl border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">{title}</h2>
        <div className="text-base text-gray-600 leading-8">
          {content.map((paragraph, i) => (
            <p key={i} className="mb-3.5 last:mb-0">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </>
  );
}
