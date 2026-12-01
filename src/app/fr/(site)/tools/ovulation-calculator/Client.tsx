"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import { useState, useMemo } from "react";
import SEOContent from "../../../../components/SEOContent";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

/* ── Ovulation Calculation Logic ── */

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function daysBetween(a: Date, b: Date): number {
  const ms = b.getTime() - a.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

/**
 * Standard ovulation estimation:
 * Ovulation occurs ~14 days BEFORE the next period.
 * For a cycle of N days: ovulation day ≈ cycle_length - 14 (from LMP start)
 * Fertile window = 5 days before ovulation + ovulation day
 */
function calcOvulationDay(lmp: Date, cycleDays: number): Date {
  // Ovulation typically 14 days before next period, so day = cycle_length - 14
  const ovulationOffset = cycleDays - 14;
  return addDays(lmp, ovulationOffset);
}

function calcNextPeriod(lmp: Date, cycleDays: number): Date {
  return addDays(lmp, cycleDays);
}

function getFertileWindow(ovulationDay: Date): { start: Date; end: Date } {
  return {
    start: addDays(ovulationDay, -5),
    end: ovulationDay,
  };
}

function getCurrentCycleDay(lmp: Date, today: Date): number {
  const diff = daysBetween(lmp, today);
  return Math.max(0, diff) + 1; // day 1 = LMP day
}

interface CyclePhase {
  name: string;
  description: string;
  color: string;
}

function getCyclePhase(lmp: Date, ovulationDay: Date, today: Date, cycleDays: number): CyclePhase {
  const daysSinceLmp = daysBetween(lmp, today);
  const daysToOvulation = daysBetween(today, ovulationDay);
  const nextPeriod = calcNextPeriod(lmp, cycleDays);
  const daysToPeriod = daysBetween(today, nextPeriod);

  if (daysSinceLmp < 0) return { name: "Pre-cycle", description: "Before cycle start", color: "gray" };
  if (daysToPeriod <= 0) return { name: "Period", description: "Menstruation phase", color: "red" };

  // Check if in fertile window
  const fertileStart = addDays(ovulationDay, -5);
  const fertileEnd = ovulationDay;
  if (daysSinceLmp >= daysBetween(lmp, fertileStart) && daysSinceLmp <= daysBetween(lmp, fertileEnd)) {
    return daysSinceLmp === daysBetween(lmp, ovulationDay)
      ? { name: "Jour d'Ovulation", description: "Peak fertility — egg released today!", color: "green" }
      : { name: "Fertile Window", description: "High fertility — best time for conception", color: "emerald" };
  }

  if (daysToOvulation > 0) return { name: "Follicular Phase", description: "Preparing for ovulation", color: "blue" };
  if (daysToOvulation < 0) return { name: "Luteal Phase", description: "Post-ovulation — waiting for next period", color: "purple" };

  return { name: "Unknown", description: "", color: "gray" };
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatDateShort(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const seoContent = [
  "Le calculateur d'ovulation est un outil puissant pour toute personne essayant de concevoir (TTC), vous aidant à identifier vos jours les plus fertiles à chaque cycle. En entrant simplement le premier jour de vos dernières règles (LMP) et la durée moyenne de votre cycle, le calculateur estime le moment probable de l'ovulation. Cette connaissance est cruciale car le timing des rapports sexuels pendant la fenêtre de fertilité augmente considérablement les chances de grossesse. Contrairement aux approximations, le calculateur d'ovulation fournit une prédiction personnalisée basée sur les schémas uniques de votre cycle, rendant la planification familiale plus précise et moins stressante.",
  "La fenêtre de fertilité est définie comme les cinq jours précédant l'ovulation plus le jour de l'ovulation lui-même. Les spermatozoïdes peuvent survivre dans l'appareil reproducteur féminin jusqu'à cinq jours, tandis que l'ovule reste viable seulement environ 12 à 24 heures après sa libération. Par conséquent, avoir des rapports sexuels pendant ces six jours maximise les chances de fécondation. Le calculateur d'ovulation fonctionne en soustrayant 14 jours de la durée totale de votre cycle (la phase lutéale) pour estimer le jour de l'ovulation, puis met en évidence la fenêtre de fertilité en conséquence. Par exemple, avec un cycle de 28 jours, l'ovulation se produit généralement autour du 14e jour, faisant des jours 10 à 14 la période de fertilité maximale.",
  "Bien que le calculateur d'ovulation soit un excellent point de départ, le combiner avec d'autres méthodes de suivi améliore la précision. La surveillance de la température basale du corps (TBC) avec un thermomètre spécial peut confirmer l'ovulation après qu'elle se soit produite, car les températures augmentent légèrement après l'ovulation. L'observation des changements de la glaire cervicale – à la recherche d'une consistance claire, extensible, semblable à du blanc d'œuf – signale l'approche de la fertilité. Les kits de prédiction de l'ovulation (OPK) détectent la poussée de l'hormone lutéinisante (LH) qui se produit 24 à 36 heures avant l'ovulation. L'intégration de ces méthodes avec un calculateur vous donne une vue complète de votre cycle, vous permettant d'identifier les schémas et de confirmer les jours fertiles avec une plus grande confiance.",
  "L'utilisation d'un calculateur d'ovulation offre de nombreux avantages pour les couples TTC. Il réduit l'anxiété liée aux opportunités manquées en cartographiant clairement les meilleurs jours pour essayer. Il vous aide également à mieux comprendre votre cycle menstruel, vous permettant de reconnaître les irrégularités et de consulter un médecin si nécessaire. Pour celles qui ont des cycles réguliers, les prédictions sont très fiables, tandis que même les femmes ayant des cycles légèrement irréguliers peuvent utiliser l'outil pour observer les tendances. En fin de compte, le calculateur d'ovulation est une première étape gratuite, accessible et non invasive vers la réalisation d'une grossesse, soutenant votre parcours avec des informations basées sur les données.",
];

const faqs = [
  {
    question: "Qu'est-ce qu'un calculateur d'ovulation et comment fonctionne-t-il ?",
    answer: "Un calculateur d'ovulation est un outil en ligne qui estime vos jours les plus fertiles en fonction des informations de votre cycle menstruel. Vous entrez le premier jour de vos dernières règles et la durée moyenne de votre cycle. Il utilise ensuite la durée typique de la phase lutéale (environ 14 jours) pour prédire quand l'ovulation aura lieu et met en évidence la fenêtre de fertilité, qui comprend les cinq jours précédant l'ovulation et le jour de l'ovulation lui-même.",
  },
  {
    question: "Qu'est-ce que la fenêtre de fertilité et pourquoi est-elle importante ?",
    answer: "La fenêtre de fertilité est la période de six jours où les rapports sexuels sont les plus susceptibles d'entraîner une grossesse : les cinq jours avant l'ovulation et le jour de l'ovulation. Les spermatozoïdes peuvent vivre jusqu'à cinq jours dans l'appareil reproducteur, et l'ovule survit environ 12 à 24 heures. Le timing des rapports sexuels pendant cette fenêtre maximise les chances que le spermatozoïde rencontre l'ovule.",
  },
  {
    question: "Puis-je utiliser un calculateur d'ovulation si mes cycles sont irréguliers ?",
    answer: "Oui, mais les prédictions peuvent être moins précises. Pour les cycles irréguliers, le calculateur fournit toujours une estimation basée sur la durée moyenne du cycle, mais il est préférable de le combiner avec d'autres méthodes de suivi comme la courbe de température basale, l'observation de la glaire cervicale ou les OPK pour déterminer l'ovulation de manière plus fiable.",
  },
  {
    question: "Comment suivre l'ovulation avec la température basale du corps (TBC) ?",
    answer: "Prenez votre température avec un thermomètre basal chaque matin avant de vous lever. Enregistrez les lectures quotidiennement. Une augmentation soutenue de la température d'environ 0,5°F (0,3°C) pendant trois jours indique que l'ovulation a eu lieu. La TBC confirme l'ovulation après coup, elle est donc utile pour identifier les schémas au fil du temps.",
  },
  {
    question: "Quels sont les changements de la glaire cervicale et qu'indiquent-ils ?",
    answer: "La glaire cervicale change tout au long de votre cycle. Autour de l'ovulation, elle devient claire, glissante et extensible, ressemblant à du blanc d'œuf cru. Cette glaire de qualité fertile aide les spermatozoïdes à survivre et à se déplacer. Noter ces changements peut vous aider à identifier vos jours les plus fertiles en complément d'un calculateur d'ovulation.",
  },
  {
    question: "Comment fonctionnent les kits de prédiction de l'ovulation (OPK) ?",
    answer: "Les OPK détectent la poussée de l'hormone lutéinisante (LH) dans votre urine, qui se produit généralement 24 à 36 heures avant l'ovulation. Un test positif indique que l'ovulation est imminente, ce qui en fait un excellent outil complémentaire au calculateur d'ovulation pour le timing des rapports sexuels pendant la fenêtre de fertilité.",
  },
];

const relatedTools = [
  { title: "Calculateur de Grossesse", icon: "🤰", href: "/fr/tools/pregnancy-calculator" },
  { title: "Calculateur IMC", icon: "⚖️", href: "/fr/tools/bmi-calculator" },
  { title: "Calculateur de Calories", icon: "🔥", href: "/fr/tools/calorie-calculator" },
  { title: "Calculateur d'Âge", icon: "🎂", href: "/fr/tools/age-calculator" },
  { title: "Calculateur de Durée", icon: "📆", href: "/fr/tools/date-duration" },
];

export default function OvulationCalculator() {
  const today = new Date();
  const defaultLmp = new Date(today);
  defaultLmp.setDate(today.getDate() - 14); // ~14 days ago = day 14 of a 28-day cycle

  const [lmp, setLmp] = useState(defaultLmp.toISOString().split("T")[0]);
  const [cycle, setCycle] = useState(28);
  const [calculated, setCalculated] = useState(true);

  const result = useMemo(() => {
    if (!lmp) return null;
    const lmpDate = new Date(lmp + "T12:00:00");
    const now = new Date();
    const ovulationDay = calcOvulationDay(lmpDate, cycle);
    const fertileWindow = getFertileWindow(ovulationDay);
    const nextPeriod = calcNextPeriod(lmpDate, cycle);
    const cycleDay = getCurrentCycleDay(lmpDate, now);
    const phase = getCyclePhase(lmpDate, ovulationDay, now, cycle);
    const daysToOvulation = daysBetween(now, ovulationDay);
    const daysToPeriod = daysBetween(now, nextPeriod);

    return {
      ovulationDay,
      fertileStart: fertileWindow.start,
      fertileEnd: fertileWindow.end,
      nextPeriod,
      cycleDay,
      phase,
      daysToOvulation,
      daysToPeriod,
      cycleLength: cycle,
    };
  }, [lmp, cycle, calculated]);

  const handleCalculate = () => setCalculated((p) => !p);

  const isDateValid = (dateString: string) => {
    if (!dateString) return false;
    const d = new Date(dateString + "T12:00:00");
    return !isNaN(d.getTime());
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <StructuredData data={breadcrumbSchema([{"name":"Accueil","url":"https://adwatak.cloud/fr"},{"name":"Autres","url":"https://adwatak.cloud/fr/category/daily"},{"name":"Calculateur d'Ovulation","url":"https://adwatak.cloud/fr/tools/ovulation-calculator"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="Autres" categorySlug="daily" toolName="Calculateur d'Ovulation" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">💡 Calculateur d'Ovulation</h1>
                <p className="text-sm text-gray-500 mb-6">Suivez votre fenêtre de fertilité – connaissez vos jours les plus fertiles</p>

        {/* LMP Date */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Premier jour de vos dernières règles (LMP)
          </label>
          <input
            type="date"
            value={lmp}
            onChange={(e) => { setLmp(e.target.value); setCalculated(true); }}
            className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none focus:border-rose-400"
          />
        </div>

        {/* Cycle Length */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Durée moyenne du cycle: <span className="text-rose-600 font-bold">{cycle} days</span>
          </label>
          <input
            type="range"
            min={21}
            max={45}
            value={cycle}
            onChange={(e) => { setCycle(Number(e.target.value)); setCalculated(true); }}
            className="w-full accent-rose-500"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>21 days</span>
            <span>28 days</span>
            <span>35 days</span>
            <span>45 days</span>
          </div>
        </div>

        <button
          onClick={handleCalculate}
          className="bg-rose-500 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer hover:bg-rose-600 transition-colors"
        >
          Calculer Mes Jours Fertiles
        </button>
      </div>

      {result && (
        <>
          {/* Current Status Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl border border-rose-200 p-6 text-center">
              <p className="text-xs text-rose-600 font-semibold mb-2 uppercase tracking-wide">
                Phase Actuelle du Cycle
              </p>
              <p className="text-lg font-extrabold text-rose-900 mb-1">{result.phase.name}</p>
              <p className="text-xs text-rose-500">{result.phase.description}</p>
              <p className="text-xs text-gray-400 mt-2">Day {result.cycleDay} of {result.cycleLength}</p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200 p-6 text-center">
              <p className="text-xs text-emerald-600 font-semibold mb-2 uppercase tracking-wide">
                Jour d'Ovulation
              </p>
              <p className="text-lg font-extrabold text-emerald-900">{formatDateShort(result.ovulationDay)}</p>
              <p className="text-xs text-emerald-500 mt-1">
                {result.daysToOvulation > 0
                  ? `${result.daysToOvulation} days away`
                  : result.daysToOvulation === 0
                  ? "Today!"
                  : `${Math.abs(result.daysToOvulation)} days ago`}
              </p>
            </div>
          </div>

          {/* Fertile Window */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-4 text-center">
            <p className="text-xs text-amber-600 font-semibold mb-2 uppercase tracking-wide">
              \uD83C\uDF3B Fertile Window
            </p>
            <p className="text-lg font-extrabold text-amber-900">
              {formatDateShort(result.fertileStart)} \u2013 {formatDateShort(result.fertileEnd)}
            </p>
            <p className="text-xs text-amber-600 mt-1">
              5 jours avant l'ovulation + jour d'ovulation (fenêtre de conception maximale)
            </p>
          </div>

          {/* More Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Prochaines Règles</p>
              <p className="text-sm font-bold text-gray-900">{formatDateShort(result.nextPeriod)}</p>
              <p className="text-xs text-gray-400">
                {result.daysToPeriod > 0
                  ? `${result.daysToPeriod} days`
                  : "Expected soon"}
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Jour du Cycle</p>
              <p className="text-lg font-bold text-gray-900">Day {result.cycleDay}</p>
              <p className="text-xs text-gray-400">of {result.cycleLength}-day cycle</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Jours Avant Ovulation</p>
              <p className="text-lg font-bold text-gray-900">
                {result.daysToOvulation > 0 ? result.daysToOvulation : result.daysToOvulation === 0 ? "Today!" : "Passed"}
              </p>
              <p className="text-xs text-gray-400">
                {result.daysToOvulation > 0 ? "days remaining" : ""}
              </p>
            </div>
          </div>
        </>
      )}

      {/* How to use section */}
      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 How to Use This Calculator</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pl-5 space-y-1">
          <li>Entrez votre date LMP — le premier jour de vos dernières règles</li>
          <li><strong>Set your cycle length</strong> — use the slider (21\u201345 days, default 28)</li>
          <li>Cliquez sur Calculer — voyez votre fenêtre de fertilité et jour d'ovulation</li>
          <li>Planifiez — rapports pendant la fenêtre de fertilité pour meilleures chances</li>
          <li>Suivez chaque cycle — recalculez après chaque règles</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="fr" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="fr" />
      <ShareButtons lang="fr" />
    </div>
  );
}
