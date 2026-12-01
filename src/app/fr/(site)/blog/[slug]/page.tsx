import Link from "next/link";
import { notFound } from "next/navigation";
import { getFRPostBySlug, getAllFRPosts } from "@/lib/blog-fr";
import { blogAlternates } from "@/lib/blog-alternates";

import { extractFaqFromHtml, buildFaqSchema, buildBreadcrumbSchema, fitSerpTitle, fitMetaDescription } from "@/lib/blog-seo";
import { withBlogExtra } from "@/lib/blog-extra";
export async function generateStaticParams() {
  const posts = getAllFRPosts();
  return posts.map((post) => ({ slug: post.slug }));
}



export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getFRPostBySlug(slug);
  if (!post) return { title: "Article introuvable" };
  const baseUrl = "https://adwatak.cloud";
  return {
    title: { absolute: fitSerpTitle(post.title, "Adwatak") },
    description: fitMetaDescription(post.excerpt),
    alternates: { canonical: `${baseUrl}/fr/blog/${slug}`, languages: blogAlternates(slug) },
    openGraph: {
      title: post.title,
      description: fitMetaDescription(post.excerpt),
      url: `${baseUrl}/fr/blog/${slug}`,
      type: "article",
      siteName: "Adwatak",
      locale: "fr_FR",
      images: [{ url: slug === "youtube-thumbnail-downloader-guide" ? `${baseUrl}/images/blog/youtube-thumbnail-downloader-guide/fr.jpg` : `${baseUrl}/og-fr.png`, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: fitMetaDescription(post.excerpt),
      images: [slug === "youtube-thumbnail-downloader-guide" ? `${baseUrl}/images/blog/youtube-thumbnail-downloader-guide/fr.jpg` : `${baseUrl}/og-fr.png`],
    },
  };
}

export default async function FrBlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getFRPostBySlug(slug);

  if (!post) notFound();

  const allPosts = getAllFRPosts();
  const relatedPosts = allPosts.filter(
    (p) => p.category === post.category && p.slug !== post.slug
  );

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: fitMetaDescription(post.excerpt),
    url: `https://adwatak.cloud/fr/blog/${slug}`,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "fr",
    author: { "@type": "Organization", name: "Adwatak" },
    image: slug === "youtube-thumbnail-downloader-guide" ? "https://adwatak.cloud/images/blog/youtube-thumbnail-downloader-guide/fr.jpg" : "https://adwatak.cloud/og-fr.png",
  };

  const bodyHtml = withBlogExtra(post.content, slug, "fr");
  const faqs = extractFaqFromHtml(bodyHtml);
  const faqSchema = faqs.length >= 3 ? buildFaqSchema(faqs) : null;

  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "Accueil", url: "https://adwatak.cloud/fr" },
    { name: "Blog", url: "https://adwatak.cloud/fr/blog" },
    { name: post.title, url: `https://adwatak.cloud/fr/blog/${slug}` },
  ]);
  return (
    <div className="max-w-3xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/fr" className="hover:text-blue-600">
          Accueil
        </Link>
        <span>›</span>
        <Link href="/fr/blog" className="hover:text-blue-600">
          Blog
        </Link>
        <span>›</span>
        <span className="text-gray-700">{post.title}</span>
      </div>

      {/* Article */}
      <article className="bg-white rounded-2xl shadow-sm border p-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
            {post.category}
          </span>
          <span className="text-sm text-gray-400">{post.date}</span>
          <span className="text-sm text-gray-400">⏱️ {post.readTime}</span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-6">{post.title}</h1>

        {/* Featured image */}
        {slug === "youtube-thumbnail-downloader-guide" && (
          <img
            src="/images/blog/youtube-thumbnail-downloader-guide/fr.jpg"
            alt={post.title}
            className="w-full rounded-xl mb-6"
            style={{"aspectRatio": "1200/630"}}
          />
        )}

        <div
          className="prose prose-lg max-w-none text-gray-700 leading-loose"
          dangerouslySetInnerHTML={{ __html: bodyHtml }}
        />
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">Articles connexes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedPosts.map((rp) => (
              <Link
                key={rp.slug}
                href={`/fr/blog/${rp.slug}`}
                className="bg-white rounded-xl p-5 border border-gray-100 card-hover"
              >
                <h3 className="font-bold text-gray-900 hover:text-blue-600 mb-1">
                  {rp.title}
                </h3>
                <p className="text-sm text-gray-500">{rp.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Back to blog */}
      <div className="mt-8 text-center">
        <Link href="/fr/blog" className="btn-secondary inline-block">
          ← Retour au Blog
        </Link>
      </div>
    </div>
  );
}
