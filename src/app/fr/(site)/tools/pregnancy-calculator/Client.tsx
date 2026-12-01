"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import { useState, useMemo } from "react";
import SEOContent from "../../../../components/SEOContent";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function daysBetween(a: Date, b: Date): number {
  const ms = b.getTime() - a.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

function calcDueDate(lmp: Date, cycleDays: number): Date {
  const adjustment = cycleDays - 28;
  return addDays(lmp, 280 + adjustment);
}

function calcWeeksPregnant(lmp: Date, today: Date): { weeks: number; days: number } {
  const diff = daysBetween(lmp, today);
  const weeks = Math.floor(diff / 7);
  const days = diff % 7;
  return { weeks: Math.max(0, weeks), days: Math.max(0, days) };
}

function getTrimester(weeks: number): { label: string; num: number; range: string } {
  if (weeks < 0) return { label: "Pas enceinte", num: 0, range: "" };
  if (weeks <= 13) return { label: "Premier Trimestre", num: 1, range: "Semaines 1–13" };
  if (weeks <= 26) return { label: "Deuxième Trimestre", num: 2, range: "Semaines 14–26" };
  return { label: "Troisième Trimestre", num: 3, range: "Semaine 27+" };
}

function calcConceptionDate(lmp: Date, cycleDays: number): Date {
  const ovulationDay = cycleDays - 14;
  return addDays(lmp, ovulationDay);
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const seoContent = [
  "Qu'est-ce qu'un Calculateur de Grossesse ? Un calculateur de grossesse (également appelé calculateur de date d'accouchement) estime la date d'accouchement de votre bébé et votre semaine de grossesse actuelle en fonction du premier jour de vos dernières règles (DDR). Il utilise la règle de Naegele — ajout de 280 jours (40 semaines) à partir de la DDR — et s'adapte à la durée de votre cycle. Connaître votre date d'accouchement et votre âge gestationnel vous aide à planifier vos visites prénatales, suivre le développement fœtal et vous préparer à l'accouchement.",
  "Comment Utiliser le Calculateur de Grossesse ? Utiliser notre calculateur de grossesse gratuit est simple : entrez le premier jour de vos dernières règles (DDR) et la durée moyenne de votre cycle (28 jours par défaut). Cliquez sur Calculer pour voir instantanément votre date d'accouchement estimée, votre semaine de grossesse, votre trimestre, la date de conception estimée et les jours restants avant votre accouchement. L'outil met à jour les résultats en temps réel pour suivre votre grossesse semaine après semaine.",
  "Pourquoi Utiliser le Calculateur de Grossesse d'Adwatak ? Le calculateur de grossesse d'Adwatak est 100 % gratuit, fonctionne entièrement dans votre navigateur (aucune donnée téléchargée) et prend en charge les cycles personnalisés de 21 à 35 jours. Alors que la plupart des calculateurs supposent un cycle standard de 28 jours, notre outil s'adapte aux cycles plus longs ou plus courts en utilisant la règle de Naegele modifiée pour des résultats plus précis. Que vous soyez en Arabie Saoudite, en France, ou ailleurs dans le monde, cet outil fonctionne pour tout le monde.",
  "Comprendre les Trimestres de Grossesse La grossesse est divisée en trois trimestres, chacun d'environ 13 semaines. Le Premier Trimestre (semaines 1-13) est la période où les principaux organes du bébé se forment. Le Deuxième Trimestre (semaines 14-26) est la période où les mouvements fœtaux sont ressentis et où le bébé grandit rapidement. Le Troisième Trimestre (semaine 27+) est la période où le bébé prend du poids et se prépare à la naissance. Connaître votre trimestre vous aide à comprendre à quoi vous attendre à chaque étape.",
];

const faqs = [
  {
    question: "Quelle est la précision du calculateur de date d'accouchement ?",
    answer: "Notre calculateur utilise la règle de Naegele, qui estime l'accouchement à 40 semaines (280 jours) à partir de la DDR. C'est précis à 1-2 semaines près pour la plupart des grossesses. Seulement environ 5 % des bébés naissent exactement à leur date prévue. Votre professionnel de santé peut ajuster en fonction des mesures échographiques précoces, les plus précises entre les semaines 8 et 12.",
  },
  {
    question: "Quelle est ma semaine de grossesse actuelle ?",
    answer: "La grossesse est calculée à partir du premier jour de vos dernières règles, et non de la conception. Cela signifie que la semaine 1 commence avant même que vous ne conceviez. Votre âge gestationnel actuel est affiché en semaines + jours (ex. '16 semaines, 3 jours'). L'accouchement à terme est considéré entre 37 semaines 0 jour et 41 semaines 6 jours.",
  },
  {
    question: "Comment la durée du cycle affecte-t-elle ma date d'accouchement ?",
    answer: "Les femmes ayant des cycles plus longs (ex. 35 jours) ovulent plus tard, donc la conception se produit plus tard, repoussant la date d'accouchement. Les femmes ayant des cycles plus courts (21 jours) ovulent plus tôt. Notre calculateur s'adapte en ajoutant ou soustrayant la différence par rapport à 28 jours à la base de 280 jours.",
  },
  {
    question: "Quand pourrai-je connaître le sexe de mon bébé ?",
    answer: "Le moyen le plus précoce de connaître le sexe du bébé est par une prise de sang NIPT vers la semaine 10. L'échographie morphologique (semaines 18-22) est le moment où le sexe est généralement visible si la position du bébé le permet. Les deux méthodes sont très précises lorsqu'elles sont effectuées par des professionnels de santé qualifiés.",
  },
  {
    question: "Le calculateur de grossesse est-il gratuit ?",
    answer: "Oui ! Le calculateur de grossesse d'Adwatak est entièrement gratuit, sans inscription ni téléchargement de données. Tous les calculs se font dans votre navigateur — vos informations ne quittent jamais votre appareil. Vous pouvez l'utiliser autant de fois que nécessaire.",
  },
];

const relatedTools = [
  { title: "Calculateur d'Âge", icon: "🎂", href: "/fr/tools/age-calculator" },
  { title: "Calculateur d'Âge", icon: "🎂", href: "/fr/tools/age-calculator" },
  { title: "Calculateur IMC", icon: "⚖️", href: "/fr/tools/bmi-calculator" },
  { title: "Calculateur de Calories", icon: "🔥", href: "/fr/tools/calorie-calculator" },
  { title: "Calculateur de Durée", icon: "📆", href: "/fr/tools/date-duration" },
  { title: "Poids Idéal", icon: "⚖️", href: "/fr/tools/ideal-weight" },
];

export default function PregnancyCalculator() {
  const today = new Date();
  const defaultLmp = new Date(today);
  defaultLmp.setDate(today.getDate() - 84);

  const [lmp, setLmp] = useState(defaultLmp.toISOString().split("T")[0]);
  const [cycle, setCycle] = useState(28);
  const [calculated, setCalculated] = useState(true);

  const result = useMemo(() => {
    if (!lmp) return null;
    const lmpDate = new Date(lmp + "T12:00:00");
    const now = new Date();
    const due = calcDueDate(lmpDate, cycle);
    const weeksP = calcWeeksPregnant(lmpDate, now);
    const tri = getTrimester(weeksP.weeks);
    const conception = calcConceptionDate(lmpDate, cycle);
    const daysUntil = daysBetween(now, due);
    return { dueDate: due, weeks: weeksP.weeks, days: weeksP.days, trimester: tri, conception, daysUntil };
  }, [lmp, cycle, calculated]);

  const handleCalculate = () => setCalculated((p) => !p);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <StructuredData data={breadcrumbSchema([{"name":"Accueil","url":"https://adwatak.cloud/fr"},{"name":"Autres","url":"https://adwatak.cloud/fr/category/daily"},{"name":"Calculateur de Grossesse","url":"https://adwatak.cloud/fr/tools/pregnancy-calculator"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="Autres" categorySlug="daily" toolName="Calculateur de Grossesse" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">🤰 Calculateur de Grossesse</h1>
        <p className="text-sm text-gray-500 mb-6">Calculez votre date d'accouchement, votre semaine de grossesse et votre trimestre</p>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Premier jour de vos dernières règles (DDR)
          </label>
          <input
            type="date"
            value={lmp}
            onChange={(e) => { setLmp(e.target.value); setCalculated(true); }}
            className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none focus:border-blue-400"
          />
        </div>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Durée moyenne du cycle : <span className="text-blue-600 font-bold">{cycle} jours</span>
          </label>
          <input
            type="range"
            min={21}
            max={35}
            value={cycle}
            onChange={(e) => { setCycle(Number(e.target.value)); setCalculated(true); }}
            className="w-full accent-blue-600"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>21 jours</span>
            <span>28 jours</span>
            <span>35 jours</span>
          </div>
        </div>

        <button
          onClick={handleCalculate}
          className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer hover:bg-blue-700 transition-colors"
        >
          Calculer Ma Date d'Accouchement
        </button>
      </div>

      {result && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl border border-pink-200 p-6 text-center">
              <p className="text-xs text-pink-600 font-semibold mb-2 uppercase tracking-wide">Date d'Accouchement Estimée</p>
              <p className="text-xl font-extrabold text-pink-900">{formatDate(result.dueDate)}</p>
              <p className="text-xs text-pink-500 mt-1">
                {result.daysUntil > 0
                  ? `Encore ${result.daysUntil} jours`
                  : result.daysUntil === 0
                  ? "C'est le grand jour !"
                  : `${Math.abs(result.daysUntil)} jours de dépassement`}
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-6 text-center">
              <p className="text-xs text-blue-600 font-semibold mb-2 uppercase tracking-wide">Vous êtes à</p>
              <p className="text-xl font-extrabold text-blue-900">
                {result.weeks} semaines, {result.days} jours de grossesse
              </p>
              <p className="text-xs text-blue-500 mt-1">Âge gestationnel depuis la DDR</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Trimestre</p>
              <p className="text-lg font-bold text-gray-900">{result.trimester.num > 0 ? `${result.trimester.num}e` : "—"}</p>
              <p className="text-xs text-gray-400">{result.trimester.range}</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Date de Conception (est.)</p>
              <p className="text-lg font-bold text-gray-900">
                {result.conception.toLocaleDateString("fr-FR", { month: "short", day: "numeric", year: "numeric" })}
              </p>
              <p className="text-xs text-gray-400">Basée sur l'ovulation</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Semaines Restantes</p>
              <p className="text-lg font-bold text-gray-900">
                {result.daysUntil > 0 ? Math.ceil(result.daysUntil / 7) : 0}
              </p>
              <p className="text-xs text-gray-400">semaines restantes</p>
            </div>
          </div>
        </>
      )}

      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 Comment Utiliser Ce Calculateur</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pl-5 space-y-1">
          <li>Entrez votre date DDR — le premier jour de vos dernières règles</li>
          <li>Ajustez la durée du cycle — utilisez le curseur si votre cycle diffère de 28 jours</li>
          <li>Cliquez sur Calculer — voyez instantanément votre date d'accouchement, semaine et trimestre</li>
          <li>Partagez avec votre médecin — utilisez les résultats pour planifier vos soins prénatals</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="fr" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="fr" />
      <ShareButtons lang="fr" />
    </div>
  );
}
