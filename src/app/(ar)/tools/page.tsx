import type { Metadata } from "next";
import { TOOL_CATALOG, TOOL_CATEGORIES } from "@/lib/tool-catalog";

const baseUrl = "https://adwatak.cloud";
const TOOL_COUNT = TOOL_CATALOG.length;

export const metadata: Metadata = {
  title: `كل الأدوات — ${TOOL_COUNT} أداة مجانية`,
  description:
    `كل أدوات أدواتك: ${TOOL_COUNT} أداة مجانية للحاسبات والتحويلات والنصوص والصور وPDF والمولدات والأدوات الإسلامية. تصفح حسب الفئة وافتح الأداة بدون تسجيل.`,
  alternates: {
    canonical: `${baseUrl}/tools`,
    languages: {
      ar: `${baseUrl}/tools`,
      en: `${baseUrl}/en/tools`,
      "x-default": `${baseUrl}/en/tools`,
    },
  },
};

export default function ToolsHubPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${baseUrl}/` },
      { "@type": "ListItem", position: 2, name: "كل الأدوات", item: `${baseUrl}/tools` },
    ],
  };

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `كل الأدوات — ${TOOL_COUNT} أداة مجانية`,
    url: `${baseUrl}/tools`,
    inLanguage: "ar",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: TOOL_CATALOG.length,
      itemListElement: TOOL_CATALOG.map((tool, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: tool.ar.title,
        url: tool.hrefAr ? `${baseUrl}${tool.hrefAr}` : `${baseUrl}/tools/${tool.slug}`,
      })),
    },
  };

  return (
    <div className="max-w-[1100px] mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/" className="hover:text-blue-600">الرئيسية</a>
        <span>›</span>
        <span className="text-gray-700">كل الأدوات</span>
      </nav>

      <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-8">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">🗂️ كل الأدوات</h1>
        <p className="text-sm text-gray-500 leading-relaxed">
          {TOOL_COUNT} أداة مجانية مرتبة في سبع فئات: الحاسبات المالية، المحولات، الأدوات الإسلامية،
          المولدات، أدوات النصوص، أدوات المطورين، والأدوات اليومية. اختر الفئة ثم افتح الأداة
          مباشرة في المتصفح — بدون تسجيل وبدون تحميل.
        </p>
      </div>

      {TOOL_CATEGORIES.map((cat) => {
        const tools = TOOL_CATALOG.filter((tool) => tool.category === cat.key);
        return (
          <section key={cat.key} id={cat.key} className="mb-10 scroll-mt-24">
            <div className="flex items-baseline justify-between gap-3 mb-4">
              <h2 className="text-xl font-extrabold text-gray-900">
                {cat.icon} {cat.ar}
              </h2>
              <span className="text-xs text-gray-400">{tools.length} أداة</span>
            </div>
            <ul
              className="tools-grid"
              style={{ listStyle: "none", padding: 0, margin: 0 }}
            >
              {tools.map((tool) => (
                <li key={tool.slug}>
                  <a href={tool.hrefAr ?? `/tools/${tool.slug}`} className="tool-card">
                    <div className="tool-card-inner">
                      <span className="tool-icon">{tool.ar.icon}</span>
                      <div>
                        <h3 className="tool-title">{tool.ar.title}</h3>
                        <p className="tool-desc">{tool.ar.desc}</p>
                      </div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
