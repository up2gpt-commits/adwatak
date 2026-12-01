"use client";import { useState, useRef } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Qu'est-ce qu'un chronomètre ?",
    "answer": "Un chronomètre qui mesure le temps écoulé avec des commandes de démarrage, d'arrêt et de réinitialisation. Notre chronomètre affiche les heures, les minutes, les secondes et les millisecondes. À utiliser pour les séances d'entraînement, la cuisine, la productivité (Pomodoro), le chronométrage d'expériences et d'événements."
  },
  {
    "question": "Quelle est la précision du chronomètre du navigateur ?",
    "answer": "Les minuteries de navigateur sont précises à ~4ms près, mais peuvent dériver sous forte charge CPU. Pour une mesure occasionnelle (cuisine, sport, productivité), c'est excellent. Pour une mesure scientifique (résultats de course, expériences en laboratoire), utilisez un chronomètre dédié."
  },
  {
    "question": "Qu'est-ce que le temps au tour ?",
    "answer": "L'intermédiaire enregistre le temps de chaque segment sans arrêter le chronomètre principal. Suivez l'intermédiaire 1 (0:15.2), l'intermédiaire 2 (0:14.8), l'intermédiaire 3 (0:16.1), etc. Notre Stopwatch prend en charge l'enregistrement des intermédiaires pour l'entraînement par intervalles et le chronométrage des épreuves."
  },
  {
    "question": "Stopwatch vs countdown timer?",
    "answer": "Chronomètre : compte à partir de zéro. Minuterie : compte à rebours depuis une durée prédéfinie. Le chronomètre mesure le temps écoulé. La minuterie vous alerte quand le temps est écoulé. Les deux sont utiles — utilisez le chronomètre pour « combien de temps » et la minuterie pour « quand m'arrêter »."
  },
  {
    "question": "Qu'est-ce que la technique Pomodoro ?",
    "answer": "25 minutes de travail, 5 minutes de pause. À répéter 4×, puis pause de 15-30 min. Utilisez un Stopwatch pour le minutier de travail et le minutier de pause. Méthode de productivité populaire de Francesco Cirillo. Notre Stopwatch suit vos sessions Pomodoro."
  },
  {
    "question": "Puis-je utiliser le chronomètre pour les entraînements ?",
    "answer": "Oui — suivez le repos entre les séries (60-90 sec pour l'hypertrophie, 3-5 min pour la force), mesurez la durée des circuits, enregistrez les intervalles cardio (30 sec de sprint, 90 sec de récupération) et notez le temps total d'entraînement. La fonction intermédiaire suit chaque exercice."
  },
  {
    "question": "Quelle est la durée maximale d'un chronomètre ?",
    "answer": "Notre chronomètre : 99 heures, 59 minutes, 59 secondes (environ 4 jours). Les chronomètres basés sur navigateur peuvent techniquement fonctionner pendant des jours. Pour des durées plus longues, utilisez un calendrier ou une application de minuterie dédiée."
  },
  {
    "question": "Le chronomètre continue-t-il de fonctionner si je ferme l'onglet ?",
    "answer": "Non — les minuteries de navigateur s'arrêtent quand l'onglet est fermé ou que l'appareil passe en veille. La minuterie utilise setInterval de JavaScript, ce qui exige que la page soit active. Pour un chronométrage en arrière-plan, utilisez une application de chronomètre mobile ou une minuterie dédiée."
  },
  {
    "question": "Stopwatch vs interval timer?",
    "answer": "Chronomètre : mesure d'un temps écoulé unique. Minuteur par intervalles : alterne automatiquement entre périodes de travail et de repos. Pour les entraînements HIIT, utilisez une application de minuteur par intervalles. Pour un chronométrage général, notre chronomètre avec fonction tour fonctionne très bien."
  },
  {
    "question": "Comment utiliser le chronomètre pour la productivité ?",
    "answer": "Suivez le temps passé sur les tâches : démarrez au début, arrêtez à la fin. Enregistrez la durée de chaque tâche. Faites le point en fin de journée — découvrez où le temps passe réellement. « Time blocking » : associez le chronomètre à chaque bloc."
  },
  {
    "question": "Qu'est-ce que le chronométrage intermédiaire ?",
    "answer": "Enregistrez le temps à des points intermédiaires pendant que le minuteur principal continue de tourner. Courses et marathons : split à chaque mile. Réunions : split à chaque point à l'ordre du jour. Notre bouton tour enregistre les splits sans réinitialiser le temps total."
  },
  {
    "question": "Puis-je partager mes résultats de chronomètre ?",
    "answer": "Les résultats de notre chronomètre s'affichent à l'écran pour consultation. Vous pouvez faire une capture d'écran ou noter manuellement les temps. Les données du chronomètre sont locales — aucun téléchargement sur serveur. Idéal pour les démonstrations en classe et le chronométrage d'événements en direct."
  }
];const relatedTools = [  { title: "Calculateur d'Âge", icon: "🎂", href: "/fr/tools/age-calculator" },  { title: "Nombre Aléatoire", icon: "🎲", href: "/fr/tools/random-number" },  { title: "Compteur de Mots", icon: "📝", href: "/fr/tools/word-counter" },  { title: "Calculateur de Calories", icon: "🔥", href: "/fr/tools/calorie-calculator" },  { title: "Calculateur d'IMC", icon: "⚖️", href: "/fr/tools/bmi-calculator" },  { title: "Générateur de QR Code", icon: "📱", href: "/fr/tools/qr-generator" },];const seoContent = [
  "Notre Stopwatch en ligne mesure le temps écoulé avec une précision de la milliseconde. Démarrer, stopper, intermédiaire, réinitialiser — le tout avec des commandes épurées et intuitives. Idéal pour les entraînements, la cuisine, le suivi de productivité, le chronométrage en classe et toute activité nécessitant une mesure précise du temps.",
  "Fonctionnalités : (1) Grand affichage au format heures:minutes:secondes.millisecondes. (2) Bouton bascule Démarrer/Stopper. (3) Enregistrement des intermédiaires — suivez les segments sans réinitialiser. (4) Réinitialisation à zéro. (5) Fonctionne sur tout appareil avec un navigateur — aucune installation d'application requise.",
  "Utilisation : Cliquez sur Démarrer pour lancer le chrono. Cliquez sur Tour pour enregistrer un temps intermédiaire (utile pour l'entraînement fractionné, les segments de podcast, les points de l'ordre du jour). Cliquez sur Stop pour mettre en pause. Cliquez sur Réinitialiser pour effacer. Les temps intermédiaires s'accumulent sous l'affichage principal pour consultation.",
  "Astuce de productivité : Utilisez le chronomètre pour le suivi du temps — démarrez au début de chaque tâche, notez la durée et analysez les tendances. Associez-le à la technique Pomodoro : 25 min de concentration → enregistrez le tour → 5 min de pause. Répétez 4×, puis pause plus longue.",
  "À lire également : À associer avec notre Calculateur d'âge pour le suivi des étapes clés. Le Générateur de nombres aléatoires pour la génération d'intervalles aléatoires. Notre Calculateur de calories pour l'estimation des calories dépensées à l'entraînement. Le Calculateur d'IMC pour le suivi de la progression en forme physique.",
  "Simple, rapide et gratuit — sans inscription, sans cookies de suivi. Le chronomètre fonctionne entièrement dans votre navigateur. Cliquez sur Démarrer et c'est parti."
];export default function Client() {  const [time, setTime] = useState(0);  const [running, setRunning] = useState(false);  const [laps, setLaps] = useState<string[]>([]);  const intervalRef = useRef<NodeJS.Timeout | null>(null);  const format = (ms: number) => {    const h = Math.floor(ms / 3600000);    const m = Math.floor((ms % 3600000) / 60000);    const s = Math.floor((ms % 60000) / 1000);    const ml = ms % 1000;    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}.${Math.floor(ml / 10).toString().padStart(2, "0")}`;  };  const start = () => {    if (running) return;    setRunning(true);    const startTime = Date.now() - time;    intervalRef.current = setInterval(() => setTime(Date.now() - startTime), 10);  };  const stop = () => {    if (!running) return;    setRunning(false);    if (intervalRef.current) clearInterval(intervalRef.current);  };  const lap = () => {    if (running) setLaps(prev => [format(time), ...prev]);  };  const reset = () => {    stop();    setTime(0);    setLaps([]);  };  const schemaName = "⏱ Stopwatch";const schemaDesc = `Online ⏱ Stopwatch - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/stopwatch";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Autres", url: "https://adwatak.cloud/fr/category/daily" },  { name: "⏱ Stopwatch", url: "https://adwatak.cloud/fr/tools/stopwatch" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Autres" categorySlug="outils-utilitaires" toolName="Chronomètre" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6 text-center">        <h1 className="text-2xl font-extrabold mb-1">⏱️ Chronomètre</h1>        <p className="text-sm text-gray-500 mb-6">Chronomètre avec tour de chronométrage</p>        <div className="text-5xl font-mono font-bold text-gray-900 mb-8 py-4 bg-gray-50 rounded-xl">{format(time)}</div>        <div className="flex gap-3 justify-center">          <button onClick={running ? stop : start} className={`text-white font-bold px-6 py-3 rounded-xl border-none text-lg cursor-pointer ${running ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"}`}>{running ? "■ Stop" : "▶ Start"}</button>          <button onClick={lap} disabled={!running} className="bg-blue-500 text-white font-bold px-6 py-3 rounded-xl border-none text-lg disabled:opacity-30 cursor-pointer">⏱️ Lap</button>          <button onClick={reset} className="bg-gray-500 text-white font-bold px-6 py-3 rounded-xl border-none text-lg cursor-pointer">↺ Réinitialiser</button>        </div>      </div>      {laps.length > 0 && (        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 mb-6">          <h3 className="font-bold mb-2">Lap Times</h3>          {laps.map((l, i) => (            <div key={i} className="flex justify-between py-1.5 border-b border-gray-100 last:border-0 text-sm">              <span className="text-gray-500">Lap {laps.length - i}</span>              <span className="font-mono">{l}</span>            </div>          ))}        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}