/**
 * League catalogue for the "today's matches" tool.
 *
 * Source: ESPN's public (keyless) soccer scoreboard API.
 *   https://site.api.espn.com/apis/site/v2/sports/soccer/{slug}/scoreboard?dates=YYYYMMDD
 *
 * Every slug below was validated against ESPN's league catalogue
 * (https://sports.core.api.espn.com/v2/sports/soccer/leagues?limit=400 — 220 leagues).
 *
 * 2026-10-19: 46 competitions polled (was 37). Added CONMEBOL's two continental
 * cups, the Colombian league, the English 3rd/4th tiers, and the four biggest
 * women's leagues. Re-probe with scripts/probe_espn_leagues.py before extending:
 * it sweeps the whole catalogue for competitions that carry fixtures but are
 * not polled yet.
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
  // ── Added 2026-10-18: top flights + major second divisions that the first
  //    ship did not poll. Every slug below was re-validated against ESPN's
  //    scoreboard for 20261018 before being added (all returned real fixtures);
  //    slugs that 400'd (pol.1, ukr.1, srb.1, cro.1, hun.1, bul.1, kor.1 and all
  //    Arab domestic leagues) are deliberately absent.
  {
    slug: "sco.1",
    name: {
      ar: "الدوري الاسكتلندي الممتاز",
      en: "Scottish Premiership",
      tr: "İskoçya Premiership",
      id: "Liga Utama Skotlandia",
      fr: "Scottish Premiership",
    },
  },
  {
    slug: "rus.1",
    name: {
      ar: "الدوري الروسي الممتاز",
      en: "Russian Premier League",
      tr: "Rusya Premier Ligi",
      id: "Liga Utama Rusia",
      fr: "Championnat de Russie",
    },
  },
  {
    slug: "ger.2",
    name: {
      ar: "الدوري الألماني الدرجة الثانية",
      en: "2. Bundesliga",
      tr: "2. Bundesliga",
      id: "2. Bundesliga",
      fr: "2. Bundesliga",
    },
  },
  {
    slug: "ita.2",
    name: {
      ar: "الدوري الإيطالي الدرجة الثانية",
      en: "Serie B",
      tr: "Serie B",
      id: "Serie B",
      fr: "Serie B",
    },
  },
  {
    slug: "esp.2",
    name: {
      ar: "الدوري الإسباني الدرجة الثانية",
      en: "LaLiga Hypermotion",
      tr: "LaLiga Hypermotion",
      id: "LaLiga Hypermotion",
      fr: "LaLiga Hypermotion",
    },
  },
  {
    slug: "jpn.1",
    name: {
      ar: "الدوري الياباني",
      en: "J1 League",
      tr: "J1 Ligi",
      id: "Liga J1",
      fr: "J1 League",
    },
  },
  {
    slug: "ind.1",
    name: {
      ar: "الدوري الهندي الممتاز",
      en: "Indian Super League",
      tr: "Hindistan Süper Ligi",
      id: "Liga Super India",
      fr: "Indian Super League",
    },
  },
  {
    slug: "gre.1",
    name: {
      ar: "الدوري اليوناني",
      en: "Greek Super League",
      tr: "Yunanistan Süper Ligi",
      id: "Liga Super Yunani",
      fr: "Super League grecque",
    },
  },
  {
    slug: "aut.1",
    name: {
      ar: "الدوري النمساوي",
      en: "Austrian Bundesliga",
      tr: "Avusturya Bundesliga",
      id: "Bundesliga Austria",
      fr: "Bundesliga autrichienne",
    },
  },
  {
    slug: "den.1",
    name: {
      ar: "الدوري الدنماركي",
      en: "Danish Superliga",
      tr: "Danimarka Süperligi",
      id: "Superliga Denmark",
      fr: "Superliga danoise",
    },
  },
  {
    slug: "swe.1",
    name: {
      ar: "الدوري السويدي",
      en: "Allsvenskan",
      tr: "Allsvenskan",
      id: "Allsvenskan",
      fr: "Allsvenskan",
    },
  },
  {
    slug: "nor.1",
    name: {
      ar: "الدوري النرويجي",
      en: "Eliteserien",
      tr: "Eliteserien",
      id: "Eliteserien",
      fr: "Eliteserien",
    },
  },

  /* ---- 2026-10-19 expansion: CONMEBOL cups + women's top leagues ----
   * Each slug was re-probed against ESPN's scoreboard for real fixtures
   * before being added (see scripts/probe_espn_leagues.py). The women's
   * competitions close a structural gap: the tool previously carried no
   * women's football at all. conmebol.libertadores is idle between phases
   * (HTTP 200, 0 events) — a valid slug, kept for the knockout rounds.  */
  {
    slug: "conmebol.libertadores",
    name: {
      ar: "كأس ليبرتادوريس",
      en: "Copa Libertadores",
      tr: "Copa Libertadores",
      id: "Copa Libertadores",
      fr: "Copa Libertadores",
    },
  },
  {
    slug: "conmebol.sudamericana",
    name: {
      ar: "كأس السود أمريكانا",
      en: "Copa Sudamericana",
      tr: "Copa Sudamericana",
      id: "Copa Sudamericana",
      fr: "Copa Sudamericana",
    },
  },
  {
    slug: "col.1",
    name: {
      ar: "الدوري الكولومبي",
      en: "Colombian Primera A",
      tr: "Kolombiya Primera A",
      id: "Primera A Kolombia",
      fr: "Primera A colombienne",
    },
  },
  {
    slug: "eng.3",
    name: {
      ar: "الدوري الإنجليزي الدرجة الثالثة",
      en: "EFL League One",
      tr: "EFL League One",
      id: "EFL League One",
      fr: "EFL League One",
    },
  },
  {
    slug: "eng.4",
    name: {
      ar: "الدوري الإنجليزي الدرجة الرابعة",
      en: "EFL League Two",
      tr: "EFL League Two",
      id: "EFL League Two",
      fr: "EFL League Two",
    },
  },
  {
    slug: "eng.w.1",
    name: {
      ar: "الدوري الإنجليزي النسائي",
      en: "Women's Super League",
      tr: "İngiltere Kadınlar Süper Ligi",
      id: "Women's Super League",
      fr: "Women's Super League",
    },
  },
  {
    slug: "esp.w.1",
    name: {
      ar: "الدوري الإسباني النسائي",
      en: "Liga F (Spain Women)",
      tr: "Liga F (İspanya Kadınlar)",
      id: "Liga F (Sepak Bola Wanita Spanyol)",
      fr: "Liga F (Espagne féminine)",
    },
  },
  {
    slug: "mex.w.1",
    name: {
      ar: "الدوري المكسيكي النسائي",
      en: "Liga MX Femenil",
      tr: "Liga MX Femenil",
      id: "Liga MX Femenil",
      fr: "Liga MX Femenil",
    },
  },
  {
    slug: "usa.nwsl",
    name: {
      ar: "الدوري الأمريكي النسائي",
      en: "NWSL (USA Women)",
      tr: "NWSL (ABD Kadınlar)",
      id: "NWSL (Sepak Bola Wanita AS)",
      fr: "NWSL (États-Unis féminin)",
    },
  },
];

/** Fast lookup: ESPN slug → LeagueDef */
export const LEAGUE_BY_SLUG: Record<string, LeagueDef> = Object.fromEntries(
  LEAGUES.map((l) => [l.slug, l])
);

/** All ESPN slugs we poll, in priority order. */
export const LEAGUE_SLUGS: string[] = LEAGUES.map((l) => l.slug);
