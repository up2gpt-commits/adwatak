import type { Metadata } from "next";
import { TOOL_CATALOG, TOOL_CATEGORIES } from "@/lib/tool-catalog";

const baseUrl = "https://adwatak.cloud";
/** Arabic-only tools have no English page yet, so they stay out of this hub. */
const EN_TOOLS = TOOL_CATALOG.filter((tool) => tool.en);
const TOOL_COUNT = EN_TOOLS.length;

export const metadata: Metadata = {
  title: `All Tools — ${TOOL_COUNT} Free Online Tools`,
  description:
    `All ${TOOL_COUNT} Adwatak tools in one place: calculators, converters, text and image tools, PDF utilities, generators and Islamic tools. Browse by category, no signup.`,
  alternates: {
    canonical: `${baseUrl}/en/tools`,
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
      { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/en` },
      { "@type": "ListItem", position: 2, name: "All Tools", item: `${baseUrl}/en/tools` },
    ],
  };

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `All Tools — ${TOOL_COUNT} Free Online Tools`,
    url: `${baseUrl}/en/tools`,
    inLanguage: "en",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: EN_TOOLS.length,
      itemListElement: EN_TOOLS.map((tool, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: tool.en!.title,
        url: `${baseUrl}/en/tools/${tool.slug}`,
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
        <a href="/en" className="hover:text-blue-600">Home</a>
        <span>›</span>
        <span className="text-gray-700">All Tools</span>
      </nav>

      <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-8">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">🗂️ All Tools</h1>
        <p className="text-sm text-gray-500 leading-relaxed">
          {TOOL_COUNT} free tools in seven categories: financial calculators, converters, Islamic tools,
          generators, text tools, developer tools and everyday utilities. Pick a category and open
          any tool directly in your browser — no signup, no download.
        </p>
      </div>

      {TOOL_CATEGORIES.map((cat) => {
        const tools = EN_TOOLS.filter((tool) => tool.category === cat.key);
        return (
          <section key={cat.key} id={cat.key} className="mb-10 scroll-mt-24">
            <div className="flex items-baseline justify-between gap-3 mb-4">
              <h2 className="text-xl font-extrabold text-gray-900">
                {cat.icon} {cat.en}
              </h2>
              <span className="text-xs text-gray-400">{tools.length} tools</span>
            </div>
            <ul
              className="tools-grid"
              style={{ listStyle: "none", padding: 0, margin: 0 }}
            >
              {tools.map((tool) => (
                <li key={tool.slug}>
                  <a href={`/en/tools/${tool.slug}`} className="tool-card">
                    <div className="tool-card-inner">
                      <span className="tool-icon">{tool.en!.icon}</span>
                      <div>
                        <h3 className="tool-title">{tool.en!.title}</h3>
                        <p className="tool-desc">{tool.en!.desc}</p>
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
