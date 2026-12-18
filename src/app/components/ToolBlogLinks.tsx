"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RETIRED_AR_BLOG_SLUGS, RETIRED_EN_BLOG_SLUGS } from "@/lib/blog-retired";

type Lang = "ar" | "en";
type BlogLink = { slug: string; title: string };

const LINKS: Record<string, Record<Lang, BlogLink[]>> = {
  "whatsapp-audio-stickers": {
    ar: [
      { slug: "whatsapp-audio-stickers-2026", title: "دليل الملصقات الصوتية في واتساب 2026" },
      { slug: "best-free-arabic-tools-2026", title: "أفضل الأدوات العربية المجانية 2026" },
    ],
    en: [
      { slug: "whatsapp-audio-stickers-2026", title: "WhatsApp Audio Stickers in 2026" },
      { slug: "best-free-arabic-tools-2026", title: "Best Free Arabic Tools 2026" },
    ],
  },
  "qibla-camera": {
    ar: [
      { slug: "qibla-lens-companion-to-serenity", title: "عدسة القبلة: رفيقك للصلاة والقبلة" },
      { slug: "qibla-direction-complete-guide-2026", title: "دليل اتجاه القبلة الكامل 2026" },
      { slug: "islamic-digital-tools-master-guide-2026", title: "الدليل الشامل للأدوات الإسلامية الرقمية" },
    ],
    en: [
      { slug: "qibla-lens-companion-to-serenity", title: "Qibla Lens: A Companion to Serenity" },
      { slug: "qibla-direction-complete-guide-2026", title: "Qibla Direction: Complete Guide 2026" },
      { slug: "islamic-digital-tools-master-guide-2026", title: "The Master Guide to Islamic Digital Tools" },
    ],
  },
  "egyptian-audio-stickers": {
    ar: [
      { slug: "whatsapp-audio-stickers-2026", title: "دليل الملصقات الصوتية في واتساب 2026" },
      { slug: "best-free-arabic-tools-2026", title: "أفضل الأدوات العربية المجانية 2026" },
    ],
    en: [
      { slug: "whatsapp-audio-stickers-2026", title: "WhatsApp Audio Stickers in 2026" },
      { slug: "best-free-arabic-tools-2026", title: "Best Free Arabic Tools 2026" },
    ],
  },
  "tasbeeh-counter": {
    ar: [
      { slug: "tasbeeh-guide-2026", title: "دليل التسبيح الرقمي 2026" },
      { slug: "tasbeeh-digital-guide-2026", title: "كيف تستخدم المسبحة الرقمية" },
      { slug: "islamic-digital-tools-master-guide-2026", title: "الدليل الشامل للأدوات الإسلامية الرقمية" },
    ],
    en: [
      { slug: "digital-tasbeeh-guide-2026", title: "Digital Tasbeeh Guide 2026" },
      { slug: "islamic-digital-tools-master-guide-2026", title: "The Master Guide to Islamic Digital Tools" },
    ],
  },
  "random-number": {
    ar: [
      { slug: "password-security-guide-2026", title: "دليل أمان كلمات المرور 2026" },
      { slug: "two-factor-authentication-guide-2026", title: "دليل التحقق بخطوتين 2026" },
    ],
    en: [
      { slug: "how-to-create-strong-passwords-guide-2026", title: "How to Create Strong Passwords" },
      { slug: "two-factor-authentication-guide-2026", title: "Two-Factor Authentication Guide 2026" },
    ],
  },
  "arabic-lorem": {
    ar: [
      { slug: "arabic-lorem-ipsum-generator-guide-2026", title: "دليل مولد النص العربي Lorem Ipsum" },
      { slug: "best-free-arabic-tools-2026", title: "أفضل الأدوات العربية المجانية 2026" },
    ],
    en: [
      { slug: "arabic-lorem-ipsum-generator-guide-2026", title: "Arabic Lorem Ipsum Generator Guide" },
      { slug: "best-free-arabic-tools-2026", title: "Best Free Arabic Tools 2026" },
    ],
  },
  "qibla-direction": {
    ar: [
      { slug: "qibla-direction-complete-guide-2026", title: "دليل اتجاه القبلة الكامل 2026" },
      { slug: "qibla-lens-companion-to-serenity", title: "عدسة القبلة: رفيقك للصلاة والقبلة" },
      { slug: "islamic-digital-tools-master-guide-2026", title: "الدليل الشامل للأدوات الإسلامية الرقمية" },
    ],
    en: [
      { slug: "qibla-direction-complete-guide-2026", title: "Qibla Direction: Complete Guide 2026" },
      { slug: "qibla-lens-companion-to-serenity", title: "Qibla Lens: A Companion to Serenity" },
      { slug: "islamic-digital-tools-master-guide-2026", title: "The Master Guide to Islamic Digital Tools" },
    ],
  },
  "zakat-calculator": {
    ar: [
      { slug: "how-to-calculate-zakat", title: "كيف تحسب الزكاة خطوة بخطوة" },
      { slug: "zakat-money-calculator-2026", title: "حاسبة زكاة المال 2026" },
    ],
    en: [
      { slug: "how-to-calculate-zakat", title: "How to Calculate Zakat Step by Step" },
      { slug: "zakat-money-calculator-2026", title: "Zakat on Money Calculator 2026" },
    ],
  },
  "prayer-times": {
    ar: [
      { slug: "prayer-times-guide-2026", title: "دليل مواقيت الصلاة 2026" },
      { slug: "islamic-digital-tools-master-guide-2026", title: "الدليل الشامل للأدوات الإسلامية الرقمية" },
    ],
    en: [
      { slug: "how-prayer-times-are-calculated-math-explained", title: "How Prayer Times Are Calculated" },
      { slug: "islamic-digital-tools-master-guide-2026", title: "The Master Guide to Islamic Digital Tools" },
    ],
  },
  "pdf-merger": {
    ar: [
      { slug: "word-to-pdf-guide-2026", title: "دليل تحويل Word إلى PDF" },
      { slug: "pdf-to-jpg-guide-2026", title: "دليل تحويل PDF إلى JPG" },
    ],
    en: [
      { slug: "word-to-pdf-guide-2026", title: "Word to PDF Guide 2026" },
      { slug: "pdf-to-jpg-guide-2026", title: "PDF to JPG Guide 2026" },
    ],
  },
};

export default function ToolBlogLinks({ lang }: { lang: Lang }) {
  const pathname = usePathname() || "";
  const match = pathname.match(/\/tools\/([^/?#]+)/);
  const slug = match?.[1];
  if (!slug) return null;
  const links = (LINKS[slug]?.[lang] ?? []).filter((l) =>
    lang === "ar"
      ? !RETIRED_AR_BLOG_SLUGS.has(l.slug)
      : !RETIRED_EN_BLOG_SLUGS.has(l.slug),
  );
  if (links.length < 2) return null;

  return (
    <section
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#E3D8C0] bg-[#FBF7EE] p-5 sm:p-6"
      aria-labelledby="tool-blog-links-heading"
    >
      <h2
        id="tool-blog-links-heading"
        className="text-lg font-black text-[#083B2E]"
      >
        {lang === "ar" ? "مقالات ذات صلة" : "Related articles"}
      </h2>
      <p className="mt-1 text-xs leading-6 text-[#5E6B66]">
        {lang === "ar"
          ? "اقرأ دليلاً أعمق قبل استخدام الأداة."
          : "Go deeper before you use the tool."}
      </p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.slug}>
            <Link
              href={`${lang === "ar" ? "/blog" : "/en/blog"}/${link.slug}`}
              className="block rounded-xl border border-[#E3D8C0] bg-white px-3.5 py-3 text-xs font-bold leading-6 text-[#0C5A46] no-underline transition hover:border-[#C89B3C] hover:text-[#083B2E]"
            >
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
