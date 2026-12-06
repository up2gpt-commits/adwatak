import Link from "next/link";

interface RelatedToolsProps {
  tools: Array<{ title: string; icon: string; href: string; desc?: string }>;
  lang?: "ar" | "en" | "tr" | "id" | "fr";
}

export default function RelatedTools({ tools, lang = "en" }: RelatedToolsProps) {
  const title = lang === "ar" ? "🔗 أدوات ذات صلة" : "🔗 Related Tools";

  return (
    <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6">
      <h2 className="mb-4 text-lg font-bold text-gray-900">{title}</h2>
      <div className="flex flex-wrap gap-2">
        {tools.map((tool, i) => (
          <Link
            key={i}
            href={tool.href}
            className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 no-underline transition-colors hover:border-blue-200 hover:text-blue-600"
          >
            <span>{tool.icon}</span>
            <span>{tool.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
