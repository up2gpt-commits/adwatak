import type { Metadata } from "next";
import Link from "next/link";
import { getAllFRPosts } from "@/lib/blog-fr";
import { buildBreadcrumbSchema } from "@/lib/blog-seo";

export const metadata: Metadata = {
  title: "Blog — Guides et astuces outils en ligne gratuits",
  description:
    "Découvrez nos articles et guides pratiques sur plus de 80 outils gratuits en ligne : calculatrices, convertisseurs, PDF, texte, image, outils islamiques et IA.",
  alternates: {
    canonical: "https://adwatak.cloud/fr/blog",
    languages: {
      "ar": "https://adwatak.cloud/blog",
      "en": "https://adwatak.cloud/en/blog",
      "tr": "https://adwatak.cloud/tr/blog",
      "id": "https://adwatak.cloud/id/blog",
      "fr": "https://adwatak.cloud/fr/blog",
      "x-default": "https://adwatak.cloud/blog"
    },
  },
};

/** Content clusters for topical authority & AI engine recognition */
const EN_CONTENT_CLUSTERS: { label: string; categories: string[]; description: string }[] = [
  {
    label: "🕌 Islamic Finance & Worship",
    categories: ["Islamic", "Islamic Finance", "Zakat", "Inheritance", "Hajj & Umrah", "Islamic Calendar", "Worship"],
    description: "Zakat, inheritance, Islamic finance, Hajj, prayer times, Hijri calendar",
  },
  {
    label: "💰 Financial Calculators",
    categories: ["Finance", "Financial", "Loans", "Investment", "Retirement", "Tax"],
    description: "Mortgage, loans, salary, retirement planning, tax calculations",
  },
  {
    label: "🔧 Digital Tools & Converters",
    categories: ["Tools", "Converter", "Developer", "Text", "PDF", "Productivity"],
    description: "Unit converters, text tools, PDF generators, developer utilities",
  },
];

export default function FrBlogPage() {
  const posts = getAllFRPosts();

  const clustered = EN_CONTENT_CLUSTERS.map((cluster) => ({
    ...cluster,
    posts: posts.filter((p) => cluster.categories.includes(p.category)),
  })).filter((c) => c.posts.length > 0);

  const unclustered = posts.filter(
    (p) => !EN_CONTENT_CLUSTERS.some((c) => c.categories.includes(p.category))
  );

  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "Accueil", url: "https://adwatak.cloud/fr" },
    { name: "Blog", url: "https://adwatak.cloud/fr/blog" },
  ]);

  return (
    <div className="max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/fr" className="hover:text-blue-600">Accueil</Link>
        <span>›</span>
        <span className="text-gray-700">Blog</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">📝 Blog</h1>
        <p className="text-gray-500">
          Guides et articles pour tirer le meilleur parti de nos outils
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">📝</p>
          <p className="text-xl">New articles coming soon</p>
        </div>
      ) : (
        <div className="space-y-10">
          {clustered.map((cluster) => (
            <section key={cluster.label}>
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-900">{cluster.label}</h2>
                <p className="text-sm text-gray-500">{cluster.description}</p>
              </div>
              <div className="space-y-4">
                {cluster.posts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/en/blog/${post.slug}`}
                    className="block bg-white rounded-xl p-5 border border-gray-100 card-hover group"
                  >
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full">{post.category}</span>
                      <span className="text-xs text-gray-400">{post.date}</span>
                      <span className="text-xs text-gray-400">⏱️ {post.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{post.excerpt}</p>
                  </Link>
                ))}
              </div>
            </section>
          ))}

          {unclustered.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">📚 More Articles</h2>
              <div className="space-y-4">
                {unclustered.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/en/blog/${post.slug}`}
                    className="block bg-white rounded-xl p-5 border border-gray-100 card-hover group"
                  >
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full">{post.category}</span>
                      <span className="text-xs text-gray-400">{post.date}</span>
                      <span className="text-xs text-gray-400">⏱️ {post.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{post.excerpt}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* SEO Content */}
      <div className="mt-12 bg-gray-50 rounded-2xl p-6 border">
        <h2 className="font-bold text-lg mb-3">About Adwatak Blog</h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          Adwatak Blog provides educational content and simplified guides for financial
          calculators and digital tools. Our goal is to help you understand and calculate on
          your own — whether it is a mortgage, Zakat, or a currency conversion. All articles
          are regularly updated.
        </p>
      </div>
    </div>
  );
}
