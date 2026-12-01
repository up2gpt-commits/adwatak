import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { blogAlternates } from "@/lib/blog-alternates";
import ArticleToolCta from "@/app/components/ArticleToolCta";
import WhatsAppStickerAdTags from "@/app/components/WhatsAppStickerAdTags";

import { extractFaqFromHtml, buildFaqSchema, buildBreadcrumbSchema, fitSerpTitle, fitMetaDescription } from "@/lib/blog-seo";
import { withBlogExtra } from "@/lib/blog-extra";
export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}



export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "المقال غير موجود" };
  const baseUrl = "https://adwatak.cloud";
  const image =
    slug === "whatsapp-audio-stickers-2026"
      ? `${baseUrl}/og/whatsapp-audio-stickers.jpg`
      : slug === "youtube-thumbnail-downloader-guide"
        ? `${baseUrl}/images/blog/youtube-thumbnail-downloader-guide/ar.jpg`
        : `${baseUrl}/og-ar.png`;
  return {
    title: { absolute: fitSerpTitle(post.title, "أدواتك") },
    description: fitMetaDescription(post.excerpt),
    alternates: { canonical: `${baseUrl}/blog/${slug}`, languages: blogAlternates(slug) },
    openGraph: {
      title: post.title,
      description: fitMetaDescription(post.excerpt),
      url: `${baseUrl}/blog/${slug}`,
      type: "article",
      siteName: "أدواتك",
      locale: "ar_SA",
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: fitMetaDescription(post.excerpt),
      images: [image],
    },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const allPosts = getAllPosts();
  const relatedPosts = allPosts.filter((p) => p.category === post.category && p.slug !== post.slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: fitMetaDescription(post.excerpt),
    url: `https://adwatak.cloud/blog/${slug}`,
    mainEntityOfPage: `https://adwatak.cloud/blog/${slug}`,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "ar",
    articleSection: post.category,
    keywords: post.keywords.join(", "),
    author: { "@type": "Organization", name: "أدواتك" },
    publisher: {
      "@type": "Organization",
      name: "أدواتك",
      url: "https://adwatak.cloud",
    },
    image:
      slug === "whatsapp-audio-stickers-2026"
        ? "https://adwatak.cloud/og/whatsapp-audio-stickers.jpg"
        : slug === "youtube-thumbnail-downloader-guide"
          ? "https://adwatak.cloud/images/blog/youtube-thumbnail-downloader-guide/ar.jpg"
          : "https://adwatak.cloud/og-ar.png",
  };
  const howToJsonLd =
    slug === "whatsapp-audio-stickers-2026"
      ? {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "طريقة عمل ملصق صوتي في واتساب",
          description:
            "جهّز صورة أو فيديو، أضف صوتاً، ثم استورد ملف MP4 في محرر ملصقات واتساب.",
          inLanguage: "ar",
          totalTime: "PT3M",
          step: [
            {
              "@type": "HowToStep",
              position: 1,
              name: "اختر الشكل",
              text: "ارفع مقطع فيديو أو صورة أو اختر قالباً جاهزاً من استوديو أدواتك.",
            },
            {
              "@type": "HowToStep",
              position: 2,
              name: "أضف الصوت",
              text: "اختر مؤثراً صوتياً أو سجّل صوتك أو ارفع ملفاً صوتياً، ثم حدد مدة الملصق.",
            },
            {
              "@type": "HowToStep",
              position: 3,
              name: "نزّل واستورد",
              text: "نزّل ملف MP4 واستورده من واتساب عبر الملصقات ← إنشاء ملصق ← فيديو ← الصوت الأصلي.",
            },
          ],
        }
      : null;

  // Extract FAQ from article content (article body + its own FAQ block)
  const bodyHtml = withBlogExtra(post.content, slug, "ar");
  const faqs = extractFaqFromHtml(bodyHtml);
  const faqSchema = faqs.length >= 3 ? buildFaqSchema(faqs) : null;

  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "الرئيسية", url: "https://adwatak.cloud" },
    { name: "المدونة", url: "https://adwatak.cloud/blog" },
    { name: post.category, url: "https://adwatak.cloud/blog" },
    { name: post.title, url: `https://adwatak.cloud/blog/${slug}` },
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
      {howToJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-600">الرئيسية</Link>
        <span>›</span>
        <Link href="/blog" className="hover:text-blue-600">المدونة</Link>
        <span>›</span>
        <span className="text-gray-500">{post.category}</span>
        <span>›</span>
        <span className="text-gray-700">{post.title}</span>
      </div>

      {/* Article */}
      <article className="bg-white rounded-2xl shadow-sm border p-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">{post.category}</span>
          <span className="text-sm text-gray-400">{post.date}</span>
          <span className="text-sm text-gray-400">⏱️ {post.readTime}</span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-6 leading-relaxed">{post.title}</h1>

        {/* Featured image */}
        {slug === "youtube-thumbnail-downloader-guide" && (
          <img
            src="/images/blog/youtube-thumbnail-downloader-guide/ar.jpg"
            alt={post.title}
            className="w-full rounded-xl mb-6"
            style={{"aspectRatio": "1200/630"}}
          />
        )}

        <div className="article-content prose prose-lg max-w-none text-gray-700 leading-loose" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      </article>

      {slug === "whatsapp-audio-stickers-2026" && <ArticleToolCta />}
      {slug === "whatsapp-audio-stickers-2026" && <WhatsAppStickerAdTags />}

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">مقالات ذات صلة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedPosts.map((rp) => (
              <Link key={rp.slug} href={`/blog/${rp.slug}`} className="bg-white rounded-xl p-5 border border-gray-100 card-hover">
                <h3 className="font-bold text-gray-900 hover:text-blue-600 mb-1">{rp.title}</h3>
                <p className="text-sm text-gray-500">{rp.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Back to blog */}
      <div className="mt-8 text-center">
        <Link href="/blog" className="btn-secondary inline-block">← العودة للمدونة</Link>
      </div>
    </div>
  );
}
