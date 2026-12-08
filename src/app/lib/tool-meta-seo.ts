import { TOOLS_META } from "./tool-metadata";
import { getToolSeoDescription, getToolSeoTitle } from "./tool-seo";
import { isToolNoindex } from "@/lib/tool-indexing";

/** Strip tags/entities and collapse whitespace. */
function plain(text: string): string {
  return (text || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Cut at a word boundary. `ellipsis=false` is used for <title> text: Google renders the
 * title verbatim, and a stray "…" in the middle of a SERP title looks auto-generated.
 */
function clipWords(text: string, max: number, tidy = false, ellipsis = true): string {
  const t = plain(text);
  if (t.length <= max) return t;
  const cut = t.slice(0, ellipsis ? Math.max(1, max - 1) : max);
  const sp = cut.lastIndexOf(" ");
  let out = sp > max * 0.5 ? cut.slice(0, sp) : cut;
  if (tidy) {
    out = out.replace(/[.,;:،؛—–-]+$/, "");
    // never end a title on a dangling connector ("احسب القسط الشهري و" / "for the")
    const dangling = /\s+(?:و|أو|في|من|إلى|على|عن|مع|ثم|the|a|an|and|or|of|with|for|to|in|on|dan|atau|dan|ve|ile|de|du|des|et|le|la|les)$/i;
    for (let i = 0; i < 2; i++) out = out.replace(dangling, "");
  }
  const trimmed = out.trim();
  return ellipsis ? `${trimmed}…` : trimmed;
}

/**
 * Build the title that the root layout will render as `{title} — {brand}`.
 *
 * Two failure modes are fixed here, both measured on the live site:
 *   - 20 tools rendered titles over 60 chars (cut off in the SERP)
 *   - 210 tools rendered titles under 30 chars ("Tool — Adwatak"), which Google
 *     rewrites by pulling arbitrary page text. Those get enriched with the tool's
 *     real localized description instead.
 */
export function buildToolSerpTitle(core: string, desc: string, brand: string, min = 30, max = 60): string {
  const suffix = ` — ${brand}`;
  const t = plain(core);
  if ((t + suffix).length > max) return clipWords(t, max - suffix.length, true, false);
  if ((t + suffix).length < min && desc) {
    const room = max - suffix.length - t.length - 3;
    let extra = clipWords(desc, room, true, false);

    // Some registry descriptions start with the tool name itself
    // ("Mortgage Calculator: calculate…"). Appending that verbatim produced
    // titles such as "Mortgage Calculator — Mortgage Calculator — Adwatak".
    // Strip the duplicated prefix, and skip fragments that begin with a
    // dangling connector ("to find gold…").
    if (extra.toLowerCase().startsWith(t.toLowerCase())) {
      extra = extra
        .slice(t.length)
        .replace(/^[\s:—–\-|]+/, "")
        .trim();
    }
    if (
      extra.length >= 8 &&
      !/^(?:to|for|with|and|or|the|a|an)\b/i.test(extra)
    ) {
      return `${t} — ${extra}`;
    }
  }
  return t;
}

/**
 * Generate Next.js Metadata for a tool page
 */
export function generateToolMetadata(slug: string, lang: "ar" | "en" | "tr" | "id" | "fr" = "ar") {
  const tool = TOOLS_META[slug];
  if (!tool) return null;

  const name = lang === "ar" ? tool.nameAr : lang === "tr" ? tool.nameTr : lang === "id" ? tool.nameId : lang === "fr" ? tool.nameFr : tool.nameEn;
  const desc = lang === "ar" ? tool.descAr : lang === "tr" ? tool.descTr : lang === "id" ? tool.descId : lang === "fr" ? tool.descFr : tool.descEn;
  // لقب/وصف مُحسَّن SEO من سجل tool-seo، مع الرجوع للاسم والوصف الافتراضيين
  const seoTitle = getToolSeoTitle(slug, lang);
  const seoDesc = getToolSeoDescription(slug, lang);
  const brand = lang === "ar" ? "أدواتك" : "Adwatak";
  // The root layout template appends " — أدواتك" to whatever we return here, so the
  // 30–60 character window is enforced against the final rendered title.
  const title = buildToolSerpTitle(seoTitle ?? name, desc, brand);
  // Meta description: prefer the richer of the registry copy and the localized
  // TOOLS_META description. Both are curated; picking the longer one avoids a
  // regression when only one of the two has been expanded to 145–160 chars.
  const metaDesc = plain(
    [seoDesc, desc]
      .filter((v): v is string => typeof v === "string" && v.trim().length > 0)
      .sort((a, b) => b.length - a.length)[0] ?? ""
  );
  const canonical = lang === "ar"
    ? `https://adwatak.cloud/tools/${slug}`
    : lang === "tr"
    ? `https://adwatak.cloud/tr/tools/${slug}`
    : lang === "id"
    ? `https://adwatak.cloud/id/tools/${slug}`
    : lang === "fr"
    ? `https://adwatak.cloud/fr/tools/${slug}`
    : `https://adwatak.cloud/en/tools/${slug}`;

  return {
    title,
    description: clipWords(metaDesc, 158, true),
    ...(isToolNoindex(slug)
      ? {
          robots: {
            index: false,
            follow: true,
            googleBot: { index: false, follow: true },
          },
        }
      : {}),
    alternates: {
      canonical,
      languages: {
        ar: `https://adwatak.cloud/tools/${slug}`,
        en: `https://adwatak.cloud/en/tools/${slug}`,
        "x-default": `https://adwatak.cloud/en/tools/${slug}`,
      },
    },
    openGraph: {
      title,
      description: clipWords(metaDesc, 200, true),
      url: canonical,
      siteName: lang === "ar" ? "أدواتك" : "Adwatak",
      locale: lang === "ar" ? "ar_SA" : lang === "tr" ? "tr_TR" : lang === "id" ? "id_ID" : lang === "fr" ? "fr_FR" : "en_US",
      type: "website" as const,
      images: [
        {
          url: `https://adwatak.cloud/og-${lang === "tr" ? "tr" : lang === "id" ? "id" : lang === "ar" ? "ar" : "en"}.png`,
          width: 1200,
          height: 630,
          alt: name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description: clipWords(metaDesc, 200, true),
      images: [
        `https://adwatak.cloud/og-${lang === "tr" ? "tr" : lang === "id" ? "id" : lang === "ar" ? "ar" : "en"}.png`,
      ],
    },
  };
}

