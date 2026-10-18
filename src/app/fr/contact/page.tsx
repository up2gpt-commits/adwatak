import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contactez-Nous — Soutien et Aide",
  description:
    "Contactez Adwatak — envoyez-nous un message, signalez un problème ou suggérez un nouvel outil. Nous sommes là pour vous aider.",
  alternates: {
    canonical: "https://adwatak.cloud/fr/contact",
    languages: {
      "ar": "https://adwatak.cloud/contact",
      "en": "https://adwatak.cloud/en/contact",
      "tr": "https://adwatak.cloud/tr/contact",
      "id": "https://adwatak.cloud/id/contact",
      "fr": "https://adwatak.cloud/fr/contact",
      "x-default": "https://adwatak.cloud/contact"
    },
  },
};

const faqs = [
  {
    q: "Quel est votre délai de réponse ?",
    a: "Nous répondons généralement sous 24 à 48 heures les jours ouvrés. Les demandes complexes peuvent prendre un peu plus de temps, mais chaque message est lu et traité. Si vous n'avez rien reçu sous trois jours ouvrés, renvoyez votre message en précisant qu'il s'agit d'un rappel.",
  },
  {
    q: "Comment signaler un bug dans un outil ?",
    a: "Indiquez le nom de l'outil, ce que vous tentiez de faire, le résultat obtenu et le résultat attendu. Ajoutez votre navigateur et votre appareil, et si possible une capture d'écran ou l'adresse exacte de la page. Cela nous évite de longues minutes à reproduire le problème.",
  },
  {
    q: "Comment suggérer un nouvel outil ?",
    a: "Décrivez la tâche à accomplir et pourquoi vous en avez besoin, avec un exemple des données saisies et du résultat attendu. Nous privilégions les tâches récurrentes utiles à un grand nombre d'utilisateurs ; nous ne pouvons pas réaliser chaque demande individuelle, mais chacune est lue et enregistrée.",
  },
  {
    q: "Acceptez-vous la publicité et les partenariats ?",
    a: "Vous pouvez nous écrire au sujet de la publicité ou d'un partenariat en choisissant le sujet publicité dans le formulaire. Expliquez la nature de votre activité et le format souhaité, et l'équipe vous répondra avec les possibilités disponibles et les conditions.",
  },
  {
    q: "Puis-je copier vos outils sur mon site ?",
    a: "Nous n'autorisons pas la copie intégrale du site, mais une citation limitée avec mention claire de la source et un lien vers la page de l'outil est la bienvenue. Contactez-nous d'abord si vous souhaitez réutiliser du contenu rédigé, afin que nous convenions du format approprié.",
  },
];

export default function ContactPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://adwatak.cloud/fr" },
      { "@type": "ListItem", "position": 2, "name": "Contactez-nous", "item": "https://adwatak.cloud/fr/contact" },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <div className="max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/fr" className="hover:text-blue-600">Accueil</a>
        <span>›</span>
        <span className="text-gray-700">Contactez-nous</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="bg-white rounded-2xl p-8 border border-gray-100 mb-6 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Contactez-nous</h1>
        <p className="text-gray-400 text-sm mb-6">Nous serions ravis de vous entendre</p>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Nous Contacter</h2>
            <div className="text-gray-600 leading-relaxed space-y-4">
              <p>
                Une question, une suggestion ou une remarque sur l&apos;un des outils ? Nous
                prenons les messages au sérieux et nous voulons savoir ce qui manque au site ou ce
                qui doit être corrigé. Envoyez un message clair, avec tous les détails dont nous
                avons besoin, et l&apos;équipe vous répondra dans les plus brefs délais.
              </p>
              <p>
                Le moyen le plus fiable de nous joindre est l&apos;e-mail ou le formulaire de cette
                page ; les deux arrivent directement à l&apos;équipe. Le compte X (Twitter) convient
                aux remarques rapides, mais ce n&apos;est pas le bon endroit pour signaler un
                problème technique qui demande des détails.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">📧</span>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <a href="mailto:contact@adwatak.cloud" className="text-blue-600 hover:text-blue-700 no-underline">contact@adwatak.cloud</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">🐦</span>
                  <div>
                    <p className="font-semibold text-gray-900">X (Twitter)</p>
                    <a href="https://twitter.com/adawatak" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 no-underline">@adawatak</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">💡</span>
                  <div>
                    <p className="font-semibold text-gray-900">Suggérer un outil</p>
                    <p className="text-sm text-gray-500">Vous avez une idée d&apos;outil ? Nous sommes tout ouïe !</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 mt-6">
                <p className="text-sm text-blue-800"><strong>Délai de réponse :</strong> Nous répondons généralement sous 24 à 48 heures ouvrées.</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Envoyer un Message</h2>
            <form action="mailto:contact@adwatak.cloud" method="post" encType="text/plain" className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">Nom</label>
                <input type="text" id="name" name="nom" required className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors" placeholder="Jean Dupont" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                <input type="email" id="email" name="email" required className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors" placeholder="exemple@email.com" />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-1">Sujet</label>
                <select id="subject" name="sujet" required className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors bg-white">
                  <option value="">Choisissez un sujet...</option>
                  <option value="Question Générale">Question Générale</option>
                  <option value="Signaler un Bug">Signaler un Bug</option>
                  <option value="Suggérer un Outil">Suggérer un Outil</option>
                  <option value="Publicité / AdSense">Publicité / AdSense</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
                <textarea id="message" name="message" required rows={5} className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors resize-vertical" placeholder="Comment pouvons-nous vous aider ?" />
              </div>
              <button type="submit" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-xl border-none text-base cursor-pointer hover:bg-blue-700 transition-colors w-full">Envoyer ✉️</button>
            </form>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Comment nous aider à vous aider</h2>
        <div className="text-gray-600 leading-relaxed space-y-4">
          <h3 className="font-semibold text-gray-900 pt-2">Pour signaler un bug</h3>
          <p>
            Plus le message est clair, plus la correction est rapide. Indiquez le nom de
            l&apos;outil, les étapes suivies dans l&apos;ordre, le résultat obtenu et le résultat
            attendu. Ajoutez le type d&apos;appareil et le navigateur si le problème concerne
            l&apos;affichage ou la saisie. Ces précisions transforment un signalement vague en
            problème réparable directement, sans échange de questions supplémentaires.
          </p>
          <h3 className="font-semibold text-gray-900 pt-2">Pour suggérer un nouvel outil</h3>
          <p>
            Décrivez la tâche elle-même plutôt que son apparence : quelles données vous saisirez,
            quel résultat vous attendez et à quelle fréquence vous en aurez besoin. Nous donnons la
            priorité aux tâches récurrentes qui servent le plus grand nombre d&apos;utilisateurs, et
            nous enregistrons les demandes individuelles pour un examen ultérieur. Nous ne pouvons
            pas réaliser chaque demande immédiatement, mais nous n&apos;ignorons aucune suggestion
            reçue.
          </p>
          <h3 className="font-semibold text-gray-900 pt-2">Publicité et partenariats</h3>
          <p>
            Nous accueillons les demandes de publicité et de partenariat via le sujet « Publicité /
            AdSense » du formulaire. Indiquez la nature de votre activité, le format souhaité et la
            durée envisagée ; nous vous préciserons ce qui est possible et les conditions avant tout
            accord. Nous n&apos;affichons ni contenu trompeur ni publicités qui empêchent
            l&apos;utilisation des outils.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Questions Fréquentes</h2>
        {faqs.map((f, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{f.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{f.a}</div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link href="/fr" className="text-blue-600 hover:text-blue-700 font-semibold no-underline">← Accueil</Link>
      </div>
    </div>
  );
}
