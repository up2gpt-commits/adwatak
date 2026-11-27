import { BLOG_LINK, CONTENT, T, type TasbeehLocale } from "@/app/lib/tasbeeh";

export default function TasbeehContent({ locale }: { locale: TasbeehLocale }) {
  const strings = T[locale];
  const isArabic = locale === "ar";

  return (
    <div className="mt-6 space-y-5" dir={isArabic ? "rtl" : "ltr"}>
      {CONTENT[locale].map((section) => (
        <section
          key={section.heading}
          className="rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-5 shadow-[var(--shadow-md)] sm:p-7"
        >
          <h2 className="text-xl font-black leading-8 text-[var(--text-main)] sm:text-2xl">
            {section.heading}
          </h2>
          <div className="mt-4 space-y-4">
            {section.blocks.map((block, blockIndex) => {
              if (block.type === "features") {
                return (
                  <ul key={blockIndex} className="grid gap-3 sm:grid-cols-2">
                    {block.items.map((item) => (
                      <li
                        key={item.title}
                        className="flex gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-sub)] p-4"
                      >
                        <span
                          className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--emerald-dark)] text-[11px] font-black text-white"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                        <div>
                          <p className="text-sm font-black text-[var(--text-main)]">{item.title}</p>
                          <p className="mt-1 text-sm leading-7 text-[var(--text-muted-strong)]">{item.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                );
              }

              if (block.type === "steps") {
                return (
                  <ol key={blockIndex} className="space-y-3">
                    {block.items.map((item, index) => (
                      <li key={item} className="flex gap-3">
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/40 bg-[var(--gold-soft)] text-sm font-black text-[var(--gold-ink)]"
                          aria-hidden="true"
                        >
                          {index + 1}
                        </span>
                        <p className="pt-1 text-sm leading-8 text-[var(--text-muted)] sm:text-base">
                          {item}
                        </p>
                      </li>
                    ))}
                  </ol>
                );
              }

              if (block.type === "quotes") {
                return (
                  <div key={blockIndex} className="space-y-4">
                    {block.items.map((item) => (
                      <blockquote
                        key={item.text}
                        className="rounded-2xl border-s-4 border-[var(--gold)] bg-[var(--gold-soft)] p-4 sm:p-5"
                      >
                        <p
                          className="text-base leading-9 text-[var(--text-main)] sm:text-lg"
                          style={{
                            fontFamily: isArabic
                              ? "var(--font-amiri), 'Traditional Arabic', serif"
                              : "Georgia, 'Times New Roman', serif",
                          }}
                        >
                          «{item.text}»
                        </p>
                        <footer className="mt-3 text-xs font-bold text-[var(--text-muted)]">
                          — {item.source}
                        </footer>
                      </blockquote>
                    ))}
                  </div>
                );
              }

              return (
                <p key={blockIndex} className="text-sm leading-8 text-[var(--text-muted)] sm:text-base">
                  {block.text}
                </p>
              );
            })}
          </div>
        </section>
      ))}

      <div className="rounded-3xl border border-[var(--emerald)]/20 bg-[var(--emerald-soft)] p-5 sm:p-6">
        <a
          href={BLOG_LINK[locale]}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-black text-[var(--emerald-ink)] underline decoration-[var(--gold)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--emerald)]"
        >
          {strings.blogCta} <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}
