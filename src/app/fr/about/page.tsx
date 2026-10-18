import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "À Propos — Plateforme d'Outils en Ligne Gratuite",
  description:
    "Adwatak est une plateforme gratuite d'outils en ligne proposant plus de 80 outils interactifs en arabe, anglais, turc, indonésien et français — calculatrices, outils islamiques, générateurs et convertisseurs. Sans inscription.",
  alternates: {
    canonical: "https://adwatak.cloud/fr/about",
    languages: {
      "ar": "https://adwatak.cloud/about",
      "en": "https://adwatak.cloud/en/about",
      "tr": "https://adwatak.cloud/tr/about",
      "id": "https://adwatak.cloud/id/about",
      "fr": "https://adwatak.cloud/fr/about",
      "x-default": "https://adwatak.cloud/about"
    },
  },
};

const faqs = [
  {
    q: "Tous les outils sont-ils vraiment gratuits ?",
    a: "Oui. Chaque outil d'Adwatak est entièrement gratuit, sans formule payante et sans limite d'utilisation quotidienne. Aucune fonction n'est cachée derrière une inscription ou un abonnement, et notre objectif est de garder les calculatrices, convertisseurs et outils de texte accessibles à tous, à tout moment.",
  },
  {
    q: "Faut-il un compte pour utiliser les outils ?",
    a: "Non. Vous pouvez ouvrir n'importe quel outil et l'utiliser immédiatement, sans adresse e-mail ni mot de passe. Nous ne demandons aucune donnée d'identité et nous ne conservons aucun compte à votre nom : il n'y a donc rien à supprimer ni à gérer plus tard.",
  },
  {
    q: "Mes données et mes fichiers sont-ils en sécurité ?",
    a: "La plupart des outils travaillent directement dans votre navigateur : les textes, images et fichiers PDF que vous traitez ne sont jamais envoyés à nos serveurs. Les outils qui ont besoin de données variables, comme les taux de change ou les horaires de prière, n'envoient que la requête nécessaire à une source publique, sans aucune information personnelle vous concernant.",
  },
  {
    q: "Les outils fonctionnent-ils sur téléphone ?",
    a: "Oui. Le site est conçu pour fonctionner de la même manière sur téléphone, tablette et ordinateur. L'interface s'adapte à la taille de l'écran et chaque outil s'utilise en un seul geste, sans installer d'application séparée.",
  },
];

export default function AboutPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://adwatak.cloud/fr" },
      { "@type": "ListItem", "position": 2, "name": "À propos d'Adwatak", "item": "https://adwatak.cloud/fr/about" },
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
        <span className="text-gray-700">À propos d&apos;Adwatak</span>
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">À propos d&apos;Adwatak</h1>
        <div className="w-16 h-1 bg-blue-600 rounded-full mb-6" />

        <div className="text-gray-600 leading-relaxed space-y-4">
          <p>
            <strong>Adwatak</strong> (أدواتك — « vos outils ») est une plateforme gratuite qui
            réunit plus de quatre-vingts outils interactifs au même endroit : calculatrices
            financières, convertisseurs, outils de texte, générateurs, outils islamiques et
            utilitaires pour développeurs. Elle repose sur une idée simple : un utilisateur
            arabophone ou francophone doit pouvoir trouver des outils rapides et exacts dans sa
            langue, sans créer de compte, sans payer, et sans passer par dix sites différents pour
            une tâche qui devrait prendre une minute.
          </p>
          <p>
            La plateforme s'adresse à toute personne qui a besoin d'un outil rapide à un moment
            précis : un étudiant qui calcule sa moyenne ou compresse un fichier avant de l'envoyer,
            un salarié qui estime une mensualité ou un salaire net, un commerçant qui prépare une
            facture ou un code QR, un voyageur qui vérifie les horaires de prière et la direction
            de la Qibla, ou un développeur qui met en forme du JSON et décode du Base64. Aucun de
            ces outils n'exige de compétence technique, et tous se comportent de la même manière
            sur téléphone et sur ordinateur.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Pourquoi Adwatak a été créé</h2>
          <p>
            Nous avons constaté que beaucoup d'outils disponibles en arabe ou en français sont soit
            des traductions automatiques approximatives au vocabulaire inexact, soit des outils
            conçus d'abord pour l'anglais où l'utilisateur arabophone est traité comme un
            utilisateur secondaire. Beaucoup exigent aussi une inscription avant usage, inondent la
            page de publicités qui empêchent la lecture, ou stockent les fichiers de l'utilisateur
            sur leurs serveurs sans expliquer pourquoi. Nous voulions une alternative claire, qui
            comprend la langue, respecte la vie privée et termine le travail en un minimum
            d'étapes.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Ce que vous trouverez ici</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Calculatrices :</strong> prêt immobilier, prêt personnel, échéances, marge
              bénéficiaire, TVA, salaire net, intérêts composés, prix de l&apos;or et EMI.
            </li>
            <li>
              <strong>Convertisseurs :</strong> dates hégiriennes et grégoriennes, devises, unités,
              couleurs, fusion de PDF et conversion d&apos;images en PDF.
            </li>
            <li>
              <strong>Outils quotidiens :</strong> calculateur d&apos;IMC, chronomètre et minuteur,
              ainsi que des utilitaires d&apos;images simples qui s&apos;exécutent directement dans
              le navigateur.
            </li>
            <li>
              <strong>Outils islamiques :</strong> calculateur d&apos;héritage, calculateur de
              Zakat, horaires de prière, direction de la Qibla, convertisseur hégirien et calcul de
              l&apos;âge selon les deux calendriers.
            </li>
            <li>
              <strong>Outils de texte :</strong> compteur de mots et de caractères, convertisseur
              de casse, nombres en lettres, nettoyeur de texte, comparaison de textes et générateur
              de texte en arabe.
            </li>
            <li>
              <strong>Générateurs :</strong> codes QR et codes-barres, lien WhatsApp direct,
              générateur de mots de passe, générateur de factures, et générateurs de nombres
              aléatoires et de noms.
            </li>
            <li>
              <strong>Outils pour développeurs :</strong> formateur JSON, encodeur Base64,
              générateur de hachage et utilitaires d&apos;encodage et d&apos;inspection de texte.
            </li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Comment fonctionnent les outils et comment nous protégeons votre vie privée</h2>
          <p>
            Le site est développé avec <strong>Next.js</strong> et servi sous forme de pages
            rapides à charger, qui restent agréables même sur une connexion lente. La plupart des
            outils effectuent leur travail directement dans votre navigateur : lorsque vous calculez
            une échéance, comptez les mots d&apos;un texte, compressez une image ou fusionnez des
            PDF, le contenu n&apos;est pas envoyé à nos serveurs. Les outils qui ont besoin de
            données variables — taux de change, prix de l&apos;or ou horaires de prière — envoient
            uniquement la requête nécessaire à une source publique et renvoient le résultat, sans y
            joindre la moindre information personnelle.
          </p>
          <p>
            Nous ne demandons pas d&apos;adresse e-mail, nous ne créons pas de comptes et nous ne
            vendons aucune donnée à qui que ce soit. Les seuls éléments conservés dans votre
            navigateur sont votre réglage de langue et votre préférence de thème clair ou sombre,
            tous deux locaux et supprimables à tout moment en effaçant les données du navigateur.
            Pour une explication plus complète des cookies, consultez la page de confidentialité du
            site.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Signaler un bug et proposer un nouvel outil</h2>
          <p>
            Nous apprécions chaque remarque qui améliore le site. Si vous remarquez un chiffre
            inexact, un outil qui cesse de fonctionner ou une traduction à corriger, signalez-le
            via la page <strong>Contact</strong> en indiquant le nom de l&apos;outil, une
            description du problème, ainsi que votre navigateur et votre appareil. Si vous avez une
            idée de nouvel outil, décrivez la tâche à accomplir plutôt que le seul design, et nous
            envisagerons de l&apos;ajouter selon son utilité pour les autres utilisateurs.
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
        <Link
          href="/fr"
          className="text-blue-600 hover:text-blue-700 font-semibold no-underline"
        >
          ← Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}
