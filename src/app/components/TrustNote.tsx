type TrustSource = { label: string; href: string };

export default function TrustNote({
  lang = "ar",
  sources,
  updated = "ديسمبر 2026",
}: {
  lang?: "ar" | "en";
  sources: TrustSource[];
  updated?: string;
}) {
  const isAr = lang === "ar";
  return (
    <aside
      dir={isAr ? "rtl" : "ltr"}
      className="mt-6 rounded-2xl border border-[#E3D8C0] bg-[#FBF7EE] px-4 py-3 text-[11px] leading-6 text-[#5E6B66]"
    >
      <p>
        <strong className="text-[#083B2E]">
          {isAr ? "آخر تحديث:" : "Last updated:"}
        </strong>{" "}
        {updated}
        {" · "}
        <strong className="text-[#083B2E]">
          {isAr ? "إعداد ومراجعة:" : "Prepared & reviewed by:"}
        </strong>{" "}
        {isAr ? "فريق أدواتك" : "the Adwatak team"}
      </p>
      {sources.length > 0 && (
        <p className="mt-1">
          <strong className="text-[#083B2E]">
            {isAr ? "المصادر:" : "Sources:"}
          </strong>{" "}
          {sources.map((source, index) => (
            <span key={source.href}>
              {index > 0 ? " · " : ""}
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0C5A46] underline decoration-[#0C5A46]/30 underline-offset-2"
              >
                {source.label}
              </a>
            </span>
          ))}
        </p>
      )}
      <p className="mt-1">
        {isAr
          ? "المحتوى تعليمي ولا يُعد فتوى شرعية أو توصية مالية؛ راجع جهة مختصة قبل القرار."
          : "Educational content only — not a religious ruling or financial advice. Consult a qualified professional before deciding."}
      </p>
    </aside>
  );
}
