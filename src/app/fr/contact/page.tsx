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
    mainEntity: [
      {
        "@type": "Question",
        name: "Quel est votre délai de réponse ?",
        acceptedAnswer: { "@type": "Answer", text: "Nous répondons généralement sous 24 à 48 heures les jours ouvrés. Les demandes complexes peuvent prendre un peu plus de temps, mais chaque message est lu et traité par notre équipe." },
      },
      {
        "@type": "Question",
        name: "Comment signaler un bug ?",
        acceptedAnswer: { "@type": "Answer", text: "Utilisez le formulaire de contact en indiquant le nom de l'outil, une description du problème et des captures d'écran si possible. Précisez votre navigateur et votre appareil pour nous aider." },
      },
      {
        "@type": "Question",
        name: "Comment suggérer un nouvel outil ou faire de la publicité ?",
        acceptedAnswer: { "@type": "Answer", text: "Envoyez-nous un message via le formulaire de contact en choisissant le sujet suggestion ou publicité. Décrivez brièvement votre idée ou vos besoins, et notre équipe vous répondra." },
      },
    ],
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
                Une question, un bug trouvé, ou une suggestion d&apos;outil ? Nous sommes là pour vous aider. Envoyez-nous un message et nous vous répondrons dans les plus brefs délais.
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
                    <a href="https://twitter.com/adawatak" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 no-underline">@adwatak</a>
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

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Questions Fréquentes</h2>
        {[
          { q: "Quel est votre délai de réponse ?", a: "Nous répondons généralement sous 24 à 48 heures les jours ouvrés. Les demandes complexes peuvent prendre un peu plus de temps, mais chaque message est lu et traité par notre équipe." },
          { q: "Comment signaler un bug ?", a: "Utilisez le formulaire de contact en indiquant le nom de l'outil, une description du problème et des captures d'écran si possible. Précisez votre navigateur et votre appareil pour nous aider." },
          { q: "Comment suggérer un nouvel outil ou faire de la publicité ?", a: "Envoyez-nous un message via le formulaire de contact en choisissant le sujet suggestion ou publicité. Décrivez brièvement votre idée ou vos besoins, et notre équipe vous répondra." },
        ].map((f, i) => (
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
