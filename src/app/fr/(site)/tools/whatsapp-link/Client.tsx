"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Qu'est-ce qu'un générateur de lien WhatsApp ?",
    "answer": "Crée des liens cliquables qui ouvrent des conversations WhatsApp. Format : https://wa.me/1234567890 (ouvre une discussion avec ce numéro). Ajoutez ?text=Bonjour pour pré-remplir un message. Fonctionne avec WhatsApp et WhatsApp Business."
  },
  {
    "question": "Comment utiliser les liens WhatsApp pour les entreprises ?",
    "answer": "À intégrer sur votre site : boutons « Contactez-nous sur WhatsApp », signatures e-mail, bios de réseaux sociaux, profils Google Business et supports de marketing. Les clients cliquent sur le lien pour démarrer une conversation WhatsApp sans enregistrer votre numéro."
  },
  {
    "question": "Ai-je besoin de WhatsApp Business ?",
    "answer": "Usage personnel : la version standard de WhatsApp convient. Usage professionnel : la WhatsApp Business API prend en charge les messages automatisés, les réponses rapides, les chatbots, les étiquettes, les profils d'entreprise et les analyses. Idéal pour le support client à grande échelle."
  },
  {
    "question": "WhatsApp link format explained",
    "answer": "Format international : indicatif pays + numéro sans le zéro en tête. wa.me/971501234567 = numéro émirati. wa.me/966501234567 = numéro saoudien. wa.me/12025551234 = numéro américain. Utilisez toujours le format international complet avec le signe + dans les appels API."
  },
  {
    "question": "Puis-je ajouter un texte pré-rempli ?",
    "answer": "Oui — utilisez un texte encodé en URL : wa.me/1234567890?text=Hi%20there%21%20I%27m%20interested%20in%20your%20services. Notre générateur prend en charge les messages personnalisés. Gardez les messages courts — un texte prérempli trop long risque d'être tronqué sur mobile."
  },
  {
    "question": "Quels pays utilisent le plus WhatsApp ?",
    "answer": "L'Inde (500 M+ d'utilisateurs), le Brésil (120 M+), l'Indonésie (100 M+), le Mexique (80 M+), la Turquie, l'Arabie saoudite, les EAU, l'Égypte, le Royaume-Uni et les États-Unis (en croissance). WhatsApp est l'application de messagerie n° 1 dans la plupart des pays hors Asie de l'Est."
  },
  {
    "question": "WhatsApp est-il gratuit pour les entreprises ?",
    "answer": "Application WhatsApp Business : gratuite. API WhatsApp Business : payante (par conversation). Les tarifs varient selon le pays — $0.005-0.08 par conversation. L'application WhatsApp Business convient aux petites entreprises. L'API s'adresse aux entreprises effectuant 1000+ conversations/mois."
  },
  {
    "question": "Puis-je suivre les clics sur les liens WhatsApp ?",
    "answer": "Utilisez un raccourcisseur d'URL (bit.ly, tinyurl) avec suivi, ou un service de lien dans la bio (linktree, linkinprofile). WhatsApp ne fournit pas nativement d'analyse de clics. Les paramètres UTM sur les liens de votre site web permettent de suivre le trafic WhatsApp."
  },
  {
    "question": "WhatsApp vs Facebook Messenger?",
    "answer": "WhatsApp : chiffré par défaut, plus international, utilisé dans 180+ pays. Messenger : plus répandu aux États-Unis, intégré à Facebook/Instagram, chatbots plus développés, outils professionnels plus matures. De nombreuses entreprises utilisent les deux."
  },
  {
    "question": "Quelle est la limite de caractères pour les messages WhatsApp ?",
    "answer": "Messages individuels : jusqu'à 65 536 caractères. Texte pré-rempli (via lien) : restez sous 300 caractères pour un affichage fiable sur tous les appareils. Un texte pré-rempli trop long peut être tronqué sur les téléphones anciens."
  },
  {
    "question": "Puis-je utiliser des liens WhatsApp dans les publicités ?",
    "answer": "Yes — Facebook/Instagram ads can include WhatsApp click-to-chat buttons. Google Ads supports click-to-WhatsApp extensions. Very effective: WhatsApp has 70-80% open rates vs email 20-30%. Conversions are 3-5× higher with WhatsApp."
  },
  {
    "question": "Quels sont les outils d'automatisation WhatsApp ?",
    "answer": "WhatsApp Business API partners: Twilio, MessageBird, WATI, Interakt, Yellow.ai. Features: chatbots, auto-replies, broadcast lists, labels, CRM integration, abandoned cart recovery, and appointment reminders."
  }
];const relatedTools = [  { title: "Générateur de QR Code", icon: "📱", href: "/fr/tools/qr-generator" },  { title: "Générateur de Mots de Passe", icon: "🔐", href: "/fr/tools/password-generator" },  { title: "Compteur de Mots", icon: "📝", href: "/fr/tools/word-counter" },  { title: "Nettoyeur de Texte", icon: "🧹", href: "/fr/tools/text-cleaner" },  { title: "Nombre Aléatoire", icon: "🎲", href: "/fr/tools/random-number" },  { title: "Nombre en Toutes Lettres", icon: "🔢", href: "/fr/tools/number-to-words" },];const seoContent = [
  "Notre WhatsApp Link Generator crée des liens cliquables qui ouvrent instantanément des discussions WhatsApp. Saisissez un numéro de téléphone, ajoutez un message facultatif et obtenez votre lien. Idéal pour ajouter des boutons « Discutez avec nous sur WhatsApp » à vos sites web, signatures e-mail et profils sur les réseaux sociaux.",
  "Format: https://wa.me/[international-number]?text=[url-encoded-message]. Example: https://wa.me/971501234567?text=Hi%20there! → Opens WhatsApp with UAE number +971 50 123 4567 with 'Hi there!' pre-filled. Simple, fast, and free.",
  "Avantages pour les entreprises : WhatsApp compte 2,5 milliards d'utilisateurs actifs et un taux d'ouverture des messages de 70-80 %. L'ajout de liens WhatsApp sur votre site web augmente les taux de conversion de 3-5× par rapport aux formulaires de contact. Les clients préfèrent WhatsApp aux appels téléphoniques et aux e-mails.",
  "Cas d'usage : (1) Commerce en ligne — support, suivi des commandes. (2) Immobilier — visites virtuelles, demandes. (3) Éducation — admissions, support étudiants. (4) Santé — prise de rendez-vous. (5) Services — devis, réservations. Toute entreprise peut tirer profit de l'intégration WhatsApp.",
  "En rapport : créez un code QR pour votre lien WhatsApp avec notre QR Generator pour vos supports imprimés. Utilisez notre Password Generator pour sécuriser l'accès à la WhatsApp Business API. Notre Word Counter vous aide à rédiger des messages préremplis concis.",
  "Portée mondiale : WhatsApp est l'application de messagerie #1 dans 100+ pays. 70 % de ses utilisateurs la consultent chaque jour. Ajouter un lien WhatsApp est l'amélioration du service client à l'impact le plus fort que vous puissiez apporter à votre site — gratuite, immédiate et universelle."
];export default function Client() {  const [code, setCode] = useState("971");  const [phone, setPhone] = useState("501234567");  const [message, setMessage] = useState("");  const [link, setLink] = useState("");  const generate = () => {    const cleanPhone = phone.replace(/[^\d]/g, "");    if (!cleanPhone) return;    const base = `https://wa.me/${code}${cleanPhone}`;    setLink(message ? base + "?text=" + encodeURIComponent(message) : base);  };  const schemaName = "Lien WhatsApp";const schemaDesc = `Online WhatsApp Link Generator - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/whatsapp-link";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Générateurs", url: "https://adwatak.cloud/fr/category/generators" },  { name: "Lien WhatsApp", url: "https://adwatak.cloud/fr/tools/whatsapp-link" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Générateurs" categorySlug="outils-sociaux" toolName="Générateur de lien WhatsApp" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">💬 Lien WhatsApp</h1>        <p className="text-sm text-gray-500 mb-6">Générez des liens WhatsApp sans enregistrer le contact</p>        <div className="flex gap-2 mb-4">          <div className="flex-1"><label className="block text-sm font-semibold text-gray-700 mb-1.5">Country Code</label><input type="text" value={code} onChange={(e) => setCode(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="971" /></div>          <div className="flex-[3]"><label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label><input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="501234567" /></div>        </div>        <div className="mb-4"><label className="block text-sm font-semibold text-gray-700 mb-1.5">Pre-filled Message (optional)</label><input type="text" value={message} onChange={(e) => setMessage(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="Hi there! I'm interested..." /></div>        <button onClick={generate} className="bg-green-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Générer le lien</button>      </div>      {link && (        <div className="bg-green-50 rounded-xl p-5 border border-green-200 mb-6">          <p className="text-xs text-green-600 mb-1">Your WhatsApp Link</p>          <p className="text-sm font-mono bg-white p-3 rounded-lg border border-gray-200 break-all">{link}</p>          <button onClick={() => navigator.clipboard.writeText(link)} className="mt-2 bg-green-600 text-white font-semibold px-4 py-1.5 rounded-xl border-none text-sm cursor-pointer">Copy Link</button>          <a href={link} target="_blank" rel="noopener noreferrer" className="mt-2 ml-2 bg-blue-600 text-white font-semibold px-4 py-1.5 rounded-xl text-sm no-underline inline-block">Test on WhatsApp</a>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}