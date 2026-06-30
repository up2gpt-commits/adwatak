"use client";

import { useState } from "react";
import StructuredData, { toolSchema, faqSchema, breadcrumbSchema } from "@/app/components/StructuredData";
import FAQSection from "@/app/components/FAQSection";
import RelatedTools from "@/app/components/RelatedTools";
import SEOContent from "@/app/components/SEOContent";
import Breadcrumb from "@/app/components/Breadcrumb";
import ShareButtons from "@/app/components/ShareButtons";
import { getToolInfo } from "@/app/lib/tool-metadata";

/**
 * Shared tool page sections — client component
 * Renders the common UI parts: breadcrumb, SEO content, FAQ, related tools, share buttons
 * Individual tools import this and compose their own interactive form
 */
export function useToolSchema(slug: string, desc: string, lang: "ar" | "en" = "ar") {
  const info = getToolInfo(slug, lang);
  if (!info) return null;

  const url = lang === "ar"
    ? `https://adwatak.cloud/tools/${slug}`
    : `https://adwatak.cloud/en/tools/${slug}`;

  return {
    name: info.name,
    description: desc || info.description,
    url,
    schemaCategory: info.schemaCategory,
    category: info.category,
    categorySlug: info.categorySlug,
  };
}

interface ToolPageSectionsProps {
  slug: string;
  seoContent?: string[];
  faqs?: Array<{ question: string; answer: string }>;
  relatedTools?: Array<{ title: string; icon: string; href: string }>;
  lang?: "ar" | "en" | "tr" | "id" | "fr";
  children: React.ReactNode; // The tool's interactive form
}

export default function ToolPageSections({
  slug,
  seoContent,
  faqs,
  relatedTools,
  lang = "ar",
  children,
}: ToolPageSectionsProps) {
  const info = getToolInfo(slug, lang as any);
  if (!info) return <>{children}</>;

  const url = lang === "ar"
    ? `https://adwatak.cloud/tools/${slug}`
    : `https://adwatak.cloud/${lang}/tools/${slug}`;

  const breadcrumbItems = [
    { name: lang === "ar" ? "الرئيسية" : lang === "tr" ? "Ana Sayfa" : lang === "id" ? "Beranda" : lang === "fr" ? "Accueil" : "Home", url: lang === "ar" ? "https://adwatak.cloud" : `https://adwatak.cloud/${lang}` },
    { name: info.category, url: lang === "ar" ? `https://adwatak.cloud/category/${info.categorySlug}` : `https://adwatak.cloud/${lang}/category/${info.categorySlug}` },
    { name: info.name, url },
  ];

  // Auto-generate SEO content if none provided
  const defaultSeoContent = [
    `${info.name} — ${info.description}.`,
    lang === "ar"
      ? `استخدم أداة ${info.name} المجانية من أدواتك. لا تحتاج إلى تسجيل أو تحميل — فقط افتح الأداة وابدأ الاستخدام فوراً.`
      : lang === "tr"
        ? `Ücretsiz ${info.name} aracımızı kullanın. Kayıt veya indirme gerektirmez — sadece aracı açın ve hemen kullanmaya başlayın.`
        : lang === "id"
          ? `Gunakan alat ${info.name} gratis kami. Tidak perlu mendaftar atau mengunduh — cukup buka alat dan mulai gunakan.`
          : lang === "fr"
            ? `Utilisez notre outil ${info.name} gratuit. Aucune inscription ou téléchargement requis — ouvrez simplement l'outil et commencez à l'utiliser immédiatement.`
            : `Use our free ${info.name} tool. No signup or download needed — just open and start using it right away.`,
    lang === "ar"
      ? `${info.name} تدعم جميع الأجهزة — الجوال، التابلت، والكمبيوتر. النتائج دقيقة ومجانية بالكامل.`
      : `The ${info.name} works on all devices — mobile, tablet, and desktop. Results are accurate and completely free.`,
  ];
  const resolvedSeo = seoContent || defaultSeoContent;

  // Auto-generate FAQs if none provided
  const defaultFaqs = [
    {
      question: lang === "ar" ? `ما هي أداة ${info.name}؟` : lang === "tr" ? `${info.name} nedir?` : lang === "id" ? `Apa itu ${info.name}?` : lang === "fr" ? `Qu'est-ce que ${info.name} ?` : `What is the ${info.name}?`,
      answer: lang === "ar" ? `${info.name} هي ${info.description}. الأداة مجانية بالكامل وسهلة الاستخدام.` : `${info.name} — ${info.description}. The tool is completely free and easy to use.`,
    },
    {
      question: lang === "ar" ? "هل الأداة مجانية؟" : lang === "tr" ? "Araç ücretsiz mi?" : lang === "id" ? "Apakah alat ini gratis?" : lang === "fr" ? "L'outil est-il gratuit ?" : "Is the tool free?",
      answer: lang === "ar" ? "نعم، ${info.name} مجانية بالكامل. لا تحتاج إلى تسجيل أو دفع أي رسوم." : lang === "tr" ? `Evet, ${info.name} tamamen ücretsizdir. Kayıt veya ödeme gerekmez.` : lang === "id" ? `Ya, ${info.name} sepenuhnya gratis. Tidak perlu mendaftar atau membayar.` : lang === "fr" ? `Oui, ${info.name} est entièrement gratuit. Aucune inscription ou paiement requis.` : `Yes, the ${info.name} is completely free. No signup or payment required.`,
    },
    {
      question: lang === "ar" ? "كيف أستخدم ${info.name}؟" : lang === "tr" ? `${info.name} nasıl kullanılır?` : lang === "id" ? `Bagaimana cara menggunakan ${info.name}?` : lang === "fr" ? `Comment utiliser ${info.name} ?` : `How to use the ${info.name}?`,
      answer: lang === "ar" ? "استخدام الأداة سهل جداً: افتح الصفحة، أدخل القيم المطلوبة، وستظهر النتيجة فوراً." : `Using the ${info.name} is simple: open the page, enter the required values, and the result appears instantly.`,
    },
  ];
  const resolvedFaqs = faqs || defaultFaqs;

  // Auto-generate related tools if none provided (same category)
  const defaultRelated: Array<{ title: string; icon: string; href: string }> = [];
  const resolvedRelated = relatedTools || defaultRelated;

  return (
    <>
      <StructuredData data={toolSchema(info.name, info.description, url, lang, info.schemaCategory)} />
      <StructuredData data={faqSchema(resolvedFaqs!)} />
      <StructuredData data={breadcrumbSchema(breadcrumbItems)} />
      <Breadcrumb lang={lang} category={info.category} categorySlug={info.categorySlug} toolName={info.name} />
      {children}
      <SEOContent content={resolvedSeo!} lang={lang} />
      <FAQSection faqs={resolvedFaqs!} lang={lang} />
      <RelatedTools tools={resolvedRelated} lang={lang} />
      <ShareButtons lang={lang} />
    </>
  );
}
