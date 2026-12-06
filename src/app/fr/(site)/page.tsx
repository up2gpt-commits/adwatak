"use client";
import { useState, useEffect } from "react";
import { useSearch } from "../../components/SearchProvider";
import { SearchProvider } from "../../components/SearchProvider";
import SearchBar from "../../components/SearchBar";

const categories = [
  { name: "Calculatrices Financières", slug: "calculators", icon: "💰", count: "10", desc: "Hypothèque, prêts, EMI, marge bénéficiaire, TVA, salaire et plus" },
  { name: "Outils Texte", slug: "text", icon: "📝", count: "12", desc: "Compteur de mots, casse de texte, plagiat, grammaire, test de dactylographie" },
  { name: "Outils Image", slug: "image", icon: "🖼️", count: "5", desc: "Suppression d'arrière-plan, redimensionnement, compression, miniatures YouTube" },
  { name: "Outils PDF", slug: "pdf", icon: "📄", count: "3", desc: "Fusionner, compresser, convertir PDF en Word" },
  { name: "Convertisseurs", slug: "converters", icon: "🔄", count: "5", desc: "Convertisseur de devises, unités, couleurs, dates, nombres en lettres" },
  { name: "Générateurs", slug: "generators", icon: "⚡", count: "6", desc: "Codes QR, codes-barres, mots de passe, noms" },
  { name: "Outils Développeur", slug: "dev", icon: "💻", count: "7", desc: "JSON, Base64, hachage, audit SEO, CSS, Markdown, recherche IP" },
  { name: "Outils Islamiques", slug: "islamic", icon: "🕌", count: "7", desc: "Héritage, Zakat, Qibla, Horaires de prière, Tasbih, Omra, Fidyah" },
  { name: "Autres", slug: "daily", icon: "🌟", count: "5", desc: "Âge, IMC, calories, chronomètre, analyseur alimentaire" },
];

const allTools = [
  { title: "Calculateur Hypothécaire", icon: "🏠", href: "/fr/tools/mortgage-calculator", desc: "Paiements mensuels et calendrier d'amortissement", cat: "Calculatrices Financières" },
  { title: "Calculateur de Prêt", icon: "💰", href: "/fr/tools/loan-calculator", desc: "Paiement de prêt personnel et intérêts", cat: "Calculatrices Financières" },
  { title: "Calculateur EMI", icon: "🧮", href: "/fr/tools/installment-calculator", desc: "Calculateur de mensualités équivalentes (EMI)", cat: "Calculatrices Financières" },
  { title: "Intérêts Composés", icon: "📈", href: "/fr/tools/compound-interest", desc: "Croissance de l'investissement avec intérêts composés", cat: "Calculatrices Financières" },
  { title: "Marge Bénéficiaire", icon: "📐", href: "/fr/tools/profit-margin", desc: "Calculer la marge et la majoration", cat: "Calculatrices Financières" },
  { title: "Calculateur de Salaire EAU", icon: "🇦🇪", href: "/fr/tools/uae-salary-calculator", desc: "Salaire net après déductions retraite et assurance chômage", cat: "Calculatrices Financières" },
  { title: "Calculateur de Salaire Saoudien", icon: "🇸🇦", href: "/fr/tools/saudi-salary-calculator", desc: "Salaire net après déductions GOSI et Saned", cat: "Calculatrices Financières" },
  { title: "Calculateur de Salaire", icon: "💵", href: "/fr/tools/salary-calculator", desc: "Salaire brut en net après déductions", cat: "Calculatrices Financières" },
  { title: "Calculateur de TVA", icon: "🏛️", href: "/fr/tools/vat-calculator", desc: "Ajouter ou extraire la TVA à tout taux", cat: "Calculatrices Financières" },
  { title: "Calculateur d'Or", icon: "🥇", href: "/fr/tools/gold-calculator", desc: "Valeur de l'or par carat et poids", cat: "Calculatrices Financières" },
  { title: "Calculateur de Versements", icon: "📊", href: "/fr/tools/installment-calculator", desc: "Calculer les plans de paiement échelonné", cat: "Calculatrices Financières" },
  { title: "Calculateur de Crédit Auto", icon: "🚗", href: "/fr/tools/car-installment", desc: "Paiement de prêt auto avec acompte", cat: "Calculatrices Financières" },
  { title: "Calculateur de Pourcentage", icon: "🧮", href: "/fr/tools/percentage-calculator", desc: "Calculer les pourcentages de trois façons", cat: "Calculatrices Financières" },
  { title: "Calculateur de Durée entre Dates", icon: "📆", href: "/fr/tools/date-duration", desc: "Jours entre deux dates", cat: "Calculatrices Financières" },
  { title: "Calculateur de Calories", icon: "🔥", href: "/fr/tools/calorie-calculator", desc: "Besoins caloriques quotidiens pour objectifs de poids", cat: "Autres" },

  { title: "Compteur de Mots", icon: "📝", href: "/fr/tools/word-counter", desc: "Compter les mots, caractères, phrases", cat: "Outils Texte" },
  { title: "Convertisseur de Casse", icon: "🔤", href: "/fr/tools/text-case", desc: "Majuscules, minuscules, titre, casse de phrase", cat: "Outils Texte" },
  { title: "Nettoyeur de Texte", icon: "🧹", href: "/fr/tools/text-cleaner", desc: "Supprimer les espaces, sauts de ligne, balises HTML", cat: "Outils Texte" },
  { title: "Comparateur de Texte", icon: "⚖️", href: "/fr/tools/text-compare", desc: "Trouver les différences entre deux textes", cat: "Outils Texte" },
  { title: "Détecteur de Contenu IA", icon: "🤖", href: "/fr/tools/ai-content-detector", desc: "Détecter le texte écrit par IA ou humain", cat: "Outils Texte" },
  { title: "Nombre en Lettres", icon: "🔢", href: "/fr/tools/number-to-words", desc: "Convertir les nombres en lettres", cat: "Outils Texte" },
  { title: "Vérificateur de Plagiat", icon: "🚫", href: "/fr/tools/plagiarism-checker", desc: "Vérifier l'originalité du texte", cat: "Outils Texte" },
  { title: "Correcteur Grammatical", icon: "📝", href: "/fr/tools/grammar-checker", desc: "Vérifier l'orthographe et la ponctuation", cat: "Outils Texte" },
  { title: "Outil de Paraphrase", icon: "✏️", href: "/fr/tools/paraphrasing-tool", desc: "Réécrire le texte dans un nouveau style", cat: "Outils Texte" },
  { title: "Test de Vitesse de Frappe", icon: "⌨️", href: "/fr/tools/typing-test", desc: "Mesurer votre vitesse de frappe en MPM", cat: "Outils Texte" },
  { title: "Compteur de Caractères Sociaux", icon: "📱", href: "/fr/tools/social-character-counter", desc: "Compter les caractères pour Twitter, Instagram, etc", cat: "Outils Texte" },
  { title: "Générateur de Lorem Ipsum", icon: "📄", href: "/fr/tools/arabic-lorem", desc: "Générer du texte de remplissage", cat: "Outils Texte" },
  { title: "Générateur de Bio", icon: "👤", href: "/fr/tools/bio-generator", desc: "Créer une bio attrayante pour les réseaux sociaux", cat: "Outils Texte" },

  { title: "Suppression d'Arrière-plan", icon: "🖼️", href: "/fr/tools/background-remover", desc: "Supprimer les arrière-plans avec l'IA", cat: "Outils Image" },
  { title: "Redimensionneur d'Image", icon: "🖼️", href: "/fr/tools/image-resizer", desc: "Modifier les dimensions de l'image en ligne", cat: "Outils Image" },
  { title: "Compresseur d'Image", icon: "📦", href: "/fr/tools/image-compressor", desc: "Réduire la taille du fichier image", cat: "Outils Image" },
  { title: "Téléchargeur de Miniatures YouTube", icon: "▶️", href: "/fr/tools/youtube-thumbnail-downloader", desc: "Télécharger les miniatures de vidéos YouTube", cat: "Outils Image" },
  { title: "Image en PDF", icon: "📄", href: "/fr/tools/image-to-pdf", desc: "Convertir des images en PDF", cat: "Outils Image" },

  { title: "Fusionneur PDF", icon: "📎", href: "/fr/tools/pdf-merger", desc: "Combiner plusieurs PDF en un seul", cat: "Outils PDF" },
  { title: "Séparateur PDF", icon: "✂️", href: "/fr/tools/pdf-splitter", desc: "Diviser un PDF en pages séparées", cat: "Outils PDF" },
  { title: "Compresseur PDF", icon: "📦", href: "/fr/tools/pdf-compressor", desc: "Réduire la taille du fichier PDF", cat: "Outils PDF" },
  { title: "PDF en Word", icon: "📄", href: "/fr/tools/pdf-to-word", desc: "Convertir un PDF en Word modifiable", cat: "Outils PDF" },
  { title: "Convertisseur Word en PDF", icon: "📄", href: "/fr/tools/word-to-pdf", desc: "Convertissez vos .docx en PDF — gratuit et privé", cat: "Outils PDF" },
  { title: "Convertisseur PDF en JPG/PNG", icon: "🖼️", href: "/fr/tools/pdf-to-jpg", desc: "Convertissez vos pages PDF en images — gratuit et privé", cat: "Outils PDF" },

  { title: "Convertisseur de Devises", icon: "💱", href: "/fr/tools/currency-converter", desc: "Convertir entre les devises mondiales", cat: "Convertisseurs" },
  { title: "Convertisseur d'Unités", icon: "📏", href: "/fr/tools/unit-converter", desc: "Longueur, poids, température, volume", cat: "Convertisseurs" },
  { title: "Convertisseur de Couleurs", icon: "🎨", href: "/fr/tools/color-converter", desc: "HEX ↔ RVB ↔ TSL avec aperçu", cat: "Convertisseurs" },
  { title: "Convertisseur de Date Hijri", icon: "📅", href: "/fr/tools/hijri-converter", desc: "Conversion de date hijri en grégorien", cat: "Convertisseurs" },
  { title: "Convertisseur de Température", icon: "🌡️", href: "/fr/tools/temperature-converter", desc: "Conversion Celsius, Fahrenheit, Kelvin", cat: "Convertisseurs" },
  { title: "Convertisseur de Fuseau Horaire", icon: "🕐", href: "/fr/tools/timezone-converter", desc: "Convertir l'heure entre les fuseaux horaires", cat: "Convertisseurs" },
  { title: "Convertisseur de Pixels", icon: "📏", href: "/fr/tools/pixel-converter", desc: "Convertir les pixels en cm, pouces, points", cat: "Convertisseurs" },
  { title: "Calculateur d'Âge", icon: "🎂", href: "/fr/tools/age-calculator", desc: "Calculer l'âge exact et le signe du zodiaque", cat: "Autres" },

  { title: "Générateur de Code QR", icon: "🔳", href: "/fr/tools/qr-generator", desc: "Générer des codes QR à partir d'URL ou de texte", cat: "Générateurs" },
  { title: "Lecteur de Code QR", icon: "📷", href: "/fr/tools/qr-reader", desc: "Lire les codes QR à partir d'images ou de la caméra", cat: "Générateurs" },
  { title: "Générateur de Code-Barres", icon: "📊", href: "/fr/tools/barcode-generator", desc: "Créer des codes-barres pour les produits", cat: "Générateurs" },
  { title: "Générateur de Mot de Passe", icon: "🔐", href: "/fr/tools/password-generator", desc: "Générer des mots de passe aléatoires sécurisés", cat: "Générateurs" },
  { title: "Générateur de Facture", icon: "🧾", href: "/fr/tools/invoice-generator", desc: "Créateur de factures professionnelles", cat: "Générateurs" },
  { title: "Lien WhatsApp", icon: "💬", href: "/fr/tools/whatsapp-link", desc: "Liens de discussion directs avec message pré-rempli", cat: "Générateurs" },
  { title: "Nombre Aléatoire", icon: "🎲", href: "/fr/tools/random-number", desc: "Nombres aléatoires dans n'importe quelle plage", cat: "Générateurs" },
  { title: "Générateur de Noms", icon: "👤", href: "/fr/tools/name-generator", desc: "Générer des noms arabes et anglais", cat: "Générateurs" },
  { title: "Rédacteur d'Essai IA", icon: "✍️", href: "/fr/tools/ai-essay-writer", desc: "Rédiger des articles complets avec l'IA", cat: "Générateurs" },

  { title: "Formateur JSON", icon: "📋", href: "/fr/tools/json-formatter", desc: "Formater, valider et minifier JSON", cat: "Outils Développeur" },
  { title: "Encodeur Base64", icon: "📦", href: "/fr/tools/base64-encoder", desc: "Encoder et décoder des chaînes Base64", cat: "Outils Développeur" },
  { title: "Générateur de Hachage", icon: "🔑", href: "/fr/tools/hash-generator", desc: "MD5, SHA-1, SHA-256, SHA-512", cat: "Outils Développeur" },
  { title: "Audit SEO", icon: "🔍", href: "/fr/tools/seo-audit", desc: "Analyse SEO gratuite de site web", cat: "Outils Développeur" },
  { title: "Minificateur CSS", icon: "🎨", href: "/fr/tools/css-minifier", desc: "Minifier et formater le code CSS", cat: "Outils Développeur" },
  { title: "Éditeur Markdown", icon: "📝", href: "/fr/tools/markdown-editor", desc: "Écrire en Markdown avec aperçu en direct", cat: "Outils Développeur" },
  { title: "Recherche IP", icon: "🌐", href: "/fr/tools/ip-lookup", desc: "Informations sur n'importe quelle adresse IP", cat: "Outils Développeur" },
  { title: "Encodeur/Décodeur d'URL", icon: "🔗", href: "/fr/tools/encoder", desc: "Encoder et décoder les URL", cat: "Outils Développeur" },
  { title: "Outil de Chiffrement", icon: "🔐", href: "/fr/tools/encryption-tool", desc: "Chiffrer et déchiffrer du texte en toute sécurité", cat: "Outils Développeur" },
  { title: "Générateur de Contenu SEO", icon: "📝", href: "/fr/tools/seo-content-generator", desc: "Générer du contenu optimisé pour le SEO", cat: "Outils Développeur" },
  { title: "Générateur UUID", icon: "🆔", href: "/fr/tools/uuid-generator", desc: "Générer des identifiants UUID v4/v7", cat: "Outils Développeur" },
  { title: "Outil de Recherche de Mots-clés", icon: "🔎", href: "/fr/tools/keyword-research", desc: "Rechercher des mots-clés pour le SEO", cat: "Outils Développeur" },

  { title: "Calculateur d'Héritage", icon: "📜", href: "/fr/tools/inheritance-calculator", desc: "Répartition de l'héritage islamique (Faraïd)", cat: "Outils Islamiques" },
  { title: "Calculateur de Zakat", icon: "🕌", href: "/fr/tools/zakat-calculator", desc: "Obligation annuelle de zakat de 2,5%", cat: "Outils Islamiques" },
  { title: "Direction de la Qibla", icon: "🧭", href: "/fr/tools/qibla-direction", desc: "Trouver la direction de la Qibla depuis votre emplacement", cat: "Outils Islamiques" },
  { title: "Horaires de Prière", icon: "🕐", href: "/fr/tools/prayer-times", desc: "Horaires de prière selon votre emplacement", cat: "Outils Islamiques" },
  { title: "Compteur de Tasbih", icon: "📿", href: "/fr/tools/tasbeeh-counter", desc: "Tasbih numérique pour le dhikr quotidien", cat: "Outils Islamiques" },
  { title: "Calculateur d'Omra", icon: "🕋", href: "/fr/tools/umrah-calculator", desc: "Calculer les coûts de l'Omra et guide étape par étape", cat: "Outils Islamiques" },
  { title: "Fidyah et Kaffarah", icon: "⚖️", href: "/fr/tools/fidyah-kaffarah", desc: "Calculer la Fidyah et la Kaffarah pour serment, Ramadan, Zhihar", cat: "Outils Islamiques" },

  { title: "Calculateur d'IMC", icon: "⚖️", href: "/fr/tools/bmi-calculator", desc: "Indice de Masse Corporelle avec système métrique/impérial", cat: "Autres" },
  { title: "Calculateur de Poids Idéal", icon: "⚖️", href: "/fr/tools/ideal-weight", desc: "Calculer le poids idéal en fonction de la taille", cat: "Autres" },
  { title: "Analyseur de Calories Alimentaires", icon: "📸", href: "/fr/tools/food-calorie-analyzer", desc: "Prenez une photo, obtenez une analyse calorique instantanée", cat: "Autres" },
  { title: "Chronomètre et Minuteur", icon: "⏱️", href: "/fr/tools/stopwatch", desc: "Chronomètre avec suivi des tours", cat: "Autres" },
  { title: "Calculateur d'Ovulation", icon: "💡", href: "/fr/tools/ovulation-calculator", desc: "Suivez votre fenêtre de fertilité et vos jours d'ovulation", cat: "Autres" },
  { title: "Suppresseur de Silence", icon: "🔇", href: "/fr/tools/silence-remover", desc: "Supprimez ou raccourcissez le silence des podcasts et enregistrements", cat: "Autres" },
  { title: "Suppresseur de Silence Vidéo", icon: "🎬", href: "/fr/tools/video-silence-remover", desc: "Supprimez les silences des vidéos, export MP4 haute qualité", cat: "Autres" },
  { title: "Calculateur de Grossesse", icon: "🤰", href: "/fr/tools/pregnancy-calculator", desc: "Calculer la date d'accouchement et la semaine", cat: "Autres" },
  { title: "Matchs du Jour", icon: "⚽", href: "/fr/tools/today-matches", desc: "Programme du jour, heures de coup d'envoi et scores en direct", cat: "Autres" },
];

const featuredTools = [
  { title: "Calculateur Hypothécaire", desc: "Paiements mensuels + calendrier d'amortissement", icon: "🏠", href: "/fr/tools/mortgage-calculator" },
  { title: "Calculateur IMC", desc: "Vérification de l'Indice de Masse Corporelle", icon: "⚖️", href: "/fr/tools/bmi-calculator" },
  { title: "Générateur de QR Code", desc: "Créer un QR pour tout lien ou texte", icon: "🔳", href: "/fr/tools/qr-generator" },
  { title: "Convertisseur de Couleurs", desc: "HEX ↔ RGB ↔ HSL", icon: "🎨", href: "/fr/tools/color-converter" },
  { title: "Convertisseur de Devises", desc: "Taux de change en direct", icon: "💱", href: "/fr/tools/currency-converter" },
  { title: "PDF vers Word", desc: "Convertir un PDF en texte modifiable", icon: "📄", href: "/fr/tools/pdf-to-word" },
  { title: "Image vers Texte OCR", icon: "👁️", href: "/fr/tools/image-to-text", desc: "Extraire le texte des images par OCR" },
  { title: "Analyseur de Calories Alimentaires", icon: "📸", href: "/fr/tools/food-calorie-analyzer", desc: "Prenez une photo, obtenez une analyse calorique instantanée" },
  { title: "Rédacteur d'Essais IA", icon: "✍️", href: "/fr/tools/ai-essay-writer", desc: "Rédiger des articles complets avec l'IA", cat: "Outils Texte" },
  { title: "Outil de Recherche de Mots-clés", icon: "🔎", href: "/fr/tools/keyword-research", desc: "Analyser des mots-clés pour le référencement SEO", cat: "Outils Développeur" },
];

function EnHomeInner() {
  const { search } = useSearch();
  const [activeCat, setActiveCat] = useState<string | null>(null);

  // Hash key → category name mapping (matches Header dropdown keys)
  const hashToCat: Record<string, string> = {
    financial: "Calculatrices Financières",
    text: "Outils Texte",
    image: "Outils Image",
    pdf: "Outils PDF",
    converters: "Convertisseurs",
    generators: "Générateurs",
    dev: "Outils Développeur",
    islamic: "Outils Islamiques",
    daily: "Autres",
  };

  // Read URL hash → activate that category
  const applyHashFilter = () => {
    const hash = window.location.hash.replace("#", "");
    if (hash && hashToCat[hash]) {
      setActiveCat(hashToCat[hash]);
    } else if (!hash) {
      setActiveCat(null);
    }
  };

  // Separate scroll function — only called on hash events
  const scrollToTools = () => {
    const hash = window.location.hash.replace("#", "");
    if (hash && hashToCat[hash]) {
      setTimeout(() => {
        const el = document.querySelector("[data-tools-section]");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  };

  useEffect(() => {
    applyHashFilter();
    // Don't scroll on mount — only on hash changes
    const onHash = () => { applyHashFilter(); scrollToTools(); };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
    };
  }, []);

  // Reverse map: category name → hash key
  const catToHash: Record<string, string> = {};
  for (const [k, v] of Object.entries(hashToCat)) { catToHash[v] = k; }

  const filtered = allTools.filter(t => {
    const matchSearch = !search || t.title.toLowerCase().includes(search.toLowerCase()) || t.desc.toLowerCase().includes(search.toLowerCase());
    const matchCat = !activeCat || t.cat === activeCat;
    return matchSearch && matchCat;
  });

  const isSearching = search.trim().length > 0;

  return (
    <>
      {/* Hero */}
      {/* Hero — premium two-column layout */}
      <section className="hero scroll-fade-in">
        <div className="hero-grid"></div>
        <div className="hero-orb-2"></div>
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              <span>#1 Plateforme d'Outils en Ligne Gratuits</span>
            </div>
            <h1><span className="hero-gradient-text">Tous les Outils Dont Vous Avez Besoin.</span><br />Gratuits. Pour Toujours.</h1>
            <p>
              Calculatrices, convertisseurs, générateurs, outils PDF et plus — 100% gratuits, sans inscription, et rien n'est téléchargé.
            </p>
            <div className="hero-cta">
              <a href="#tools" className="btn-hero btn-hero-primary">
                Explorer Tous les Outils
                <svg className="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <a href="/fr/blog" className="btn-hero btn-hero-secondary">
                Lire le Blog
              </a>
            </div>
            <div className="hero-badges">
            <div className="hero-badge-item">
                <span className="b-icon">🔒</span>
                <span>100% Privé</span>
              </div>
            <div className="hero-badge-item">
                <span className="b-icon">🆓</span>
                <span>Sans inscription</span>
              </div>
            <div className="hero-badge-item">
                <span className="b-icon">⚡</span>
                <span>Résultats instantanés</span>
              </div>
            <div className="hero-badge-item">
                <span className="b-icon">🌐</span>
                <span>Fonctionne en ligne</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-icon-grid">
                <div key={0} className="hero-icon-item" style={{"--i": 0} as React.CSSProperties}>
                  <span className="hi-icon">🏠</span>
                  <span className="hi-label">Hypothèque</span>
                </div>
                <div key={1} className="hero-icon-item" style={{"--i": 1} as React.CSSProperties}>
                  <span className="hi-icon">💰</span>
                  <span className="hi-label">Finance</span>
                </div>
                <div key={2} className="hero-icon-item" style={{"--i": 2} as React.CSSProperties}>
                  <span className="hi-icon">🧮</span>
                  <span className="hi-label">EMI</span>
                </div>
                <div key={3} className="hero-icon-item" style={{"--i": 3} as React.CSSProperties}>
                  <span className="hi-icon">🔄</span>
                  <span className="hi-label">Convertir</span>
                </div>
                <div key={4} className="hero-icon-item" style={{"--i": 4} as React.CSSProperties}>
                  <span className="hi-icon">🔳</span>
                  <span className="hi-label">QR Code</span>
                </div>
                <div key={5} className="hero-icon-item" style={{"--i": 5} as React.CSSProperties}>
                  <span className="hi-icon">🕌</span>
                  <span className="hi-label">Islamique</span>
                </div>
            </div>
          </div>
        </div>

        {/* Smart Search — inside hero, full width */}
        <div className="mt-10 mb-2" data-scroll-target>
          <SearchBar lang="fr" />
        </div>
      </section>

      {/* Featured / Popular Tools — hides when searching or category selected */}
      {!isSearching && !activeCat && (
        <section className="featured-section scroll-fade-in" style={{ marginTop: "40px" }}>
          <div className="section-header">
            <h2 className="section-title">
              <span className="s-icon">⭐</span>
              Outils les Plus Populaires
            </h2>
          </div>
          <div className="tools-grid-3">
            {featuredTools.map((tool, i) => (
              <a key={i} href={tool.href} className="featured-card card-shine">
                <span className="f-icon">{tool.icon}</span>
                <div className="f-title">{tool.title}</div>
                <div className="f-desc">{tool.desc}</div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* All Tools header — hides when searching */}
      {!isSearching && (
        <div className="section-header scroll-fade-in" style={{ marginTop: "56px", marginBottom: "4px" }}>
          <h2 className="section-title">
            <span className="s-icon">🗂️</span>
            Tous les Outils
          </h2>
        </div>
      )}

      {/* Search results header */}
      {isSearching && (
        <div className="search-results-header">
          <span className="srh-icon">🔍</span>
          <span>Résultats de recherche pour : <strong>"{search}"</strong></span>
          <span className="srh-count">{filtered.length} outils</span>
        </div>
      )}

      {/* Categories — hidden when searching */}
      {!isSearching && (
        <div className="cats">
          <button onClick={() => { setActiveCat(null); window.location.hash = ""; }} className={`cat-btn ${!activeCat ? "active" : ""}`} id="all">🗂️ Tous</button>
          {categories.map(c => (
            <button key={c.slug} onClick={() => { setActiveCat(c.name); window.location.hash = catToHash[c.name] || ""; }} className={`cat-btn ${activeCat === c.name ? "active" : ""}`} id={c.slug}>{c.icon} {c.name}</button>
          ))}
        </div>
      )}

      <div data-tools-section id="tools">
        {filtered.length > 0 ? (
          <div className="tools-grid">
            {filtered.map((t, i) => (
              <a key={i} href={t.href} className="tool-card card-shine">
                <div className="tool-card-inner">
                  <span className="tool-icon">{t.icon}</span>
                  <div>
                    <h3 className="tool-title">{t.title}</h3>
                    <p className="tool-desc">{t.desc}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="empty">
            <p className="emoji">🔍</p>
            <p>Aucun résultat trouvé</p>
            <p className="text-xs text-gray-400 mt-1">Essayez une autre recherche ou catégorie</p>
            <button onClick={() => { /* The search state is managed by SearchProvider so this resets via the SearchBar clear */ }} className="mt-4 cat-btn">Afficher tous les outils</button>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="stats scroll-fade-in">
        {[
          { num: "80+", label: "Outils Gratuits", icon: "🔧" },
          { num: "100%", label: "Sans Inscription", icon: "🔓" },
          { num: "0$", label: "Gratuit à Vie", icon: "💚" },
          { num: "24/7", label: "Toujours Disponible", icon: "🌐" },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="icon">{s.icon}</div>
            <div className="num">{s.num}</div>
            <div className="lbl">{s.label}</div>
          </div>
        ))}
      </div>

      {/* SEO Content */}
      <div className="mt-16 p-8 scroll-fade-in bg-white rounded-2xl border border-gray-200" style={{ marginTop: "56px" }}>
        <h2 className="text-xl font-extrabold text-gray-900 mb-4">
          🔧 Adwatak — La Plateforme d'Outils en Ligne Gratuits
        </h2>
        <div className="text-sm text-gray-600 leading-8">
          <p className="mb-3">
            Adwatak est une plateforme d'outils en ligne entièrement gratuite avec plus de 80 utilitaires pour un usage quotidien. Nous proposons des calculatrices financières (hypothèque, prêt, EMI, TVA, marge bénéficiaire), des outils islamiques (héritage, zakat, horaires de prière, qibla), des outils de texte (compteur de mots, correcteur grammatical, détecteur de plagiat), des outils PDF (fusionner, compresser, convertir), des générateurs (codes QR, codes-barres, mots de passe, factures) et des outils pour développeurs (JSON, Base64, hachage, audit SEO).
          </p>
          <p className="mb-3">
            Tous les outils fonctionnent directement dans votre navigateur — rien n'est téléchargé sur nos serveurs. Votre vie privée est notre priorité. Pas de compte nécessaire, et aucun suivi de vos fichiers.
          </p>
          <p>
            Vous avez une suggestion d'outil ? <a href="mailto:contact@adwatak.cloud" className="text-blue-600 font-semibold no-underline hover:underline">Contactez-nous</a> et nous l'ajouterons bientôt.
          </p>
        </div>
      </div>

      {/* Blog CTA */}
      <div className="blog-cta scroll-fade-in">
        <h2>📝 Blog</h2>
        <p>Conseils, guides et astuces pour tirer le meilleur parti de nos outils</p>
        <a href="/fr/blog" className="cta-btn">
          Parcourir le Blog →
        </a>
      </div>
    </>
  );
}

export default function EnHome() {
  return (
    <SearchProvider>
      <EnHomeInner />
    </SearchProvider>
  );
}
