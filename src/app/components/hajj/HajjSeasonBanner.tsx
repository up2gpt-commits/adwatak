import type { HajjLang } from "@/app/lib/hajj";

export default function HajjSeasonBanner({ lang = "ar" }: { lang?: HajjLang }) {
  const ar = lang === "ar";
  return (
    <section className="hajj-banner-wrap" aria-labelledby="hajj-banner-title">
      <div className="hajj-banner">
        <div className="hajj-banner-copy">
          <span className="hajj-banner-badge">🕋 {ar ? "موسم الحج 1448" : "Hajj 2027"}</span>
          <h2 id="hajj-banner-title">
            {ar ? "استعد للحج 2027 من دلوقتي" : "Plan your Hajj 2027 with confidence"}
          </h2>
          <p>
            {ar
              ? "مواعيد الحج المتوقعة، حاسبة تكلفة الحج، وأدوات الحاج في مكان واحد."
              : "Expected dates, a Hajj cost calculator, and practical pilgrim tools in one place."}
          </p>
        </div>
        <div className="hajj-banner-actions">
          <a href={ar ? "/hajj" : "/en/hajj"} className="hajj-banner-primary">
            {ar ? "دليل موسم الحج" : "Hajj season guide"}
          </a>
          <a href={ar ? "/hajj/cost-calculator" : "/en/hajj/cost-calculator"} className="hajj-banner-secondary">
            {ar ? "احسب تكلفتك" : "Calculate your cost"}
          </a>
        </div>
      </div>
    </section>
  );
}
