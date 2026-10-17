/**
 * League catalogue for the "today's matches" tool.
 *
 * Source: ESPN's public (keyless) soccer scoreboard API.
 *   https://site.api.espn.com/apis/site/v2/sports/soccer/{slug}/scoreboard?dates=YYYYMMDD
 *
 * Every slug below was validated against ESPN's league catalogue
 * (https://sports.core.api.espn.com/v2/sports/soccer/leagues?limit=400 — 219 leagues).
 *
 * ⚠️ COVERAGE NOTE: ESPN carries `ksa.1` (Saudi Pro League) but has NO Egyptian /
 * UAE / Qatari / Moroccan league slug. The Egyptian Premier League in particular is
 * absent from ESPN entirely (`egy.1` → HTTP 400). Do not add slugs here without
 * validating them first against the catalogue endpoint above.
 */

export type Locale = "ar" | "en" | "tr" | "id" | "fr";

export interface LeagueDef {
  /** ESPN league slug */
  slug: string;
  /** Display name per locale */
  name: Record<Locale, string>;
  /** Show a "top competition" highlight in the UI */
  featured?: boolean;
}

export const LEAGUES: LeagueDef[] = [
  {
    slug: "ksa.1",
    featured: true,
    name: {
      ar: "دوري روشن السعودي",
      en: "Saudi Pro League",
      tr: "Suudi Pro Ligi",
      id: "Liga Pro Saudi",
      fr: "Saudi Pro League",
    },
  },
  {
    slug: "ksa.kings.cup",
    name: {
      ar: "كأس خادم الحرمين الشريفين",
      en: "Saudi King's Cup",
      tr: "Suudi Kral Kupası",
      id: "Piala Raja Saudi",
      fr: "Coupe du Roi d'Arabie saoudite",
    },
  },
  {
    slug: "uefa.champions",
    featured: true,
    name: {
      ar: "دوري أبطال أوروبا",
      en: "UEFA Champions League",
      tr: "UEFA Şampiyonlar Ligi",
      id: "Liga Champions UEFA",
      fr: "Ligue des Champions UEFA",
    },
  },
  {
    slug: "uefa.europa",
    featured: true,
    name: {
      ar: "الدوري الأوروبي",
      en: "UEFA Europa League",
      tr: "UEFA Avrupa Ligi",
      id: "Liga Europa UEFA",
      fr: "Ligue Europa UEFA",
    },
  },
  {
    slug: "uefa.europa.conf",
    name: {
      ar: "دوري المؤتمر الأوروبي",
      en: "UEFA Conference League",
      tr: "UEFA Konferans Ligi",
      id: "Liga Konferensi UEFA",
      fr: "Ligue Conférence UEFA",
    },
  },
  {
    slug: "eng.1",
    featured: true,
    name: {
      ar: "الدوري الإنجليزي الممتاز",
      en: "English Premier League",
      tr: "İngiltere Premier Ligi",
      id: "Liga Primer Inggris",
      fr: "Premier League anglaise",
    },
  },
  {
    slug: "esp.1",
    featured: true,
    name: {
      ar: "الدوري الإسباني",
      en: "Spanish LaLiga",
      tr: "İspanya LaLiga",
      id: "LaLiga Spanyol",
      fr: "Liga espagnole",
    },
  },
  {
    slug: "ita.1",
    featured: true,
    name: {
      ar: "الدوري الإيطالي",
      en: "Italian Serie A",
      tr: "İtalya Serie A",
      id: "Serie A Italia",
      fr: "Serie A italienne",
    },
  },
  {
    slug: "ger.1",
    featured: true,
    name: {
      ar: "الدوري الألماني",
      en: "German Bundesliga",
      tr: "Almanya Bundesliga",
      id: "Bundesliga Jerman",
      fr: "Bundesliga allemande",
    },
  },
  {
    slug: "fra.1",
    name: {
      ar: "الدوري الفرنسي",
      en: "French Ligue 1",
      tr: "Fransa Ligue 1",
      id: "Ligue 1 Prancis",
      fr: "Ligue 1 française",
    },
  },
  {
    slug: "por.1",
    name: {
      ar: "الدوري البرتغالي",
      en: "Portuguese Primeira Liga",
      tr: "Portekiz Primeira Liga",
      id: "Primeira Liga Portugal",
      fr: "Primeira Liga portugaise",
    },
  },
  {
    slug: "ned.1",
    name: {
      ar: "الدوري الهولندي",
      en: "Dutch Eredivisie",
      tr: "Hollanda Eredivisie",
      id: "Eredivisie Belanda",
      fr: "Eredivisie néerlandaise",
    },
  },
  {
    slug: "tur.1",
    name: {
      ar: "الدوري التركي",
      en: "Turkish Süper Lig",
      tr: "Süper Lig",
      id: "Süper Lig Turki",
      fr: "Süper Lig turque",
    },
  },
  {
    slug: "eng.2",
    name: {
      ar: "دوري البطولة الإنجليزي",
      en: "English Championship",
      tr: "İngiltere Championship",
      id: "Championship Inggris",
      fr: "Championship anglais",
    },
  },
  {
    slug: "caf.champions",
    featured: true,
    name: {
      ar: "دوري أبطال أفريقيا",
      en: "CAF Champions League",
      tr: "CAF Şampiyonlar Ligi",
      id: "Liga Champions CAF",
      fr: "Ligue des Champions CAF",
    },
  },
  {
    slug: "caf.confed",
    featured: true,
    name: {
      ar: "كأس الكونفدرالية الأفريقية",
      en: "CAF Confederation Cup",
      tr: "CAF Konfederasyon Kupası",
      id: "Piala Konfederasi CAF",
      fr: "Coupe de la Confédération CAF",
    },
  },
  {
    slug: "afc.champions",
    featured: true,
    name: {
      ar: "دوري أبطال آسيا للنخبة",
      en: "AFC Champions League Elite",
      tr: "AFC Şampiyonlar Ligi Elite",
      id: "Liga Champions AFC Elite",
      fr: "Ligue des Champions AFC Elite",
    },
  },
  {
    slug: "afc.cup",
    name: {
      ar: "دوري أبطال آسيا 2",
      en: "AFC Champions League Two",
      tr: "AFC Şampiyonlar Ligi Two",
      id: "Liga Champions AFC Two",
      fr: "Ligue des Champions AFC Two",
    },
  },
  {
    slug: "fifa.worldq.uefa",
    name: {
      ar: "تصفيات كأس العالم — أوروبا",
      en: "World Cup Qualifiers — UEFA",
      tr: "Dünya Kupası Elemeleri — UEFA",
      id: "Kualifikasi Piala Dunia — UEFA",
      fr: "Éliminatoires Coupe du Monde — UEFA",
    },
  },
  {
    slug: "fifa.worldq.caf",
    name: {
      ar: "تصفيات كأس العالم — أفريقيا",
      en: "World Cup Qualifiers — CAF",
      tr: "Dünya Kupası Elemeleri — CAF",
      id: "Kualifikasi Piala Dunia — CAF",
      fr: "Éliminatoires Coupe du Monde — CAF",
    },
  },
  {
    slug: "fifa.worldq.afc",
    name: {
      ar: "تصفيات كأس العالم — آسيا",
      en: "World Cup Qualifiers — AFC",
      tr: "Dünya Kupası Elemeleri — AFC",
      id: "Kualifikasi Piala Dunia — AFC",
      fr: "Éliminatoires Coupe du Monde — AFC",
    },
  },
  {
    slug: "bra.1",
    name: {
      ar: "الدوري البرازيلي",
      en: "Brazilian Série A",
      tr: "Brezilya Série A",
      id: "Brasileirão Série A",
      fr: "Championnat du Brésil",
    },
  },
  {
    slug: "arg.1",
    name: {
      ar: "الدوري الأرجنتيني",
      en: "Argentine Liga Profesional",
      tr: "Arjantin Liga Profesional",
      id: "Liga Profesional Argentina",
      fr: "Liga Profesional argentine",
    },
  },
  {
    slug: "mex.1",
    name: {
      ar: "الدوري المكسيكي",
      en: "Mexican Liga MX",
      tr: "Meksika Liga MX",
      id: "Liga MX Meksiko",
      fr: "Liga MX mexicaine",
    },
  },
  {
    slug: "usa.1",
    name: {
      ar: "الدوري الأمريكي",
      en: "MLS",
      tr: "MLS",
      id: "MLS",
      fr: "MLS",
    },
  },
];

/** Fast lookup: ESPN slug → LeagueDef */
export const LEAGUE_BY_SLUG: Record<string, LeagueDef> = Object.fromEntries(
  LEAGUES.map((l) => [l.slug, l])
);

/** All ESPN slugs we poll, in priority order. */
export const LEAGUE_SLUGS: string[] = LEAGUES.map((l) => l.slug);
