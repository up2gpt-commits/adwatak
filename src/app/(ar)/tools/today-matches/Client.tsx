"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import StructuredData, {
  faqSchema,
  breadcrumbSchema,
} from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";
import { LEAGUE_BY_SLUG, type Locale } from "@/app/lib/today-matches/leagues";

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

interface TeamInfo {
  name: string;
  short: string;
  logo: string | null;
  score: string | null;
}

interface MatchRow {
  id: string;
  leagueSlug: string;
  kickoff: string;
  state: "pre" | "in" | "post";
  statusDetail: string;
  clock: string | null;
  home: TeamInfo;
  away: TeamInfo;
  venue: string | null;
  broadcast: string | null;
}

interface ApiPayload {
  ok: boolean;
  updatedAt?: string;
  count?: number;
  events?: MatchRow[];
  /** Shard geometry echoed by the API; `shards > SHARDS` means the catalogue grew. */
  shards?: number;
  shard?: number;
}

/**
 * Shards requested per refresh. The API splits 129 competitions × 3 UTC dates
 * (387 upstream calls) into slices small enough to fit Cloudflare Workers'
 * subrequest cap; the components below merge them back into one feed.
 * 363 jobs ÷ 45-per-invocation ceiling = 9 slices, so ask for 9 up front —
 * at 8 the route silently raises the count and the browser has to make a
 * second round-trip for the remainder. Raise this whenever the catalogue
 * crosses another 45-job boundary (405 → 10).
 */
const SHARDS = 9;

interface Dict {
  h1: string;
  subtitle: string;
  dayOffsetMinus: string;
  dayOffsetZero: string;
  dayOffsetPlus: string;
  live: string;
  finished: string;
  notStarted: string;
  refresh: string;
  refreshing: string;
  updated: string;
  loading: string;
  noMatches: string;
  noMatchesHint: string;
  errorTitle: string;
  errorHint: string;
  retry: string;
  matchesCount: (n: number) => string;
  liveCount: (n: number) => string;
  leaguesCount: (n: number) => string;
  venue: string;
  broadcast: string;
  source: string;
  coverageHeading: string;
  coverageNote: string;
  category: string;
  categorySlug: string;
  breadcrumbHome: string;
  shareTitle: string;
}

/* ------------------------------------------------------------------ */
/* Localised strings                                                  */
/* ------------------------------------------------------------------ */

const T: Record<Locale, Dict> = {
  ar: {
    h1: "مباريات اليوم",
    subtitle:
      "مواعيد مباريات اليوم والقنوات الناقلة والنتائج المباشرة — دوري روشن السعودي ودوري أبطال أوروبا والدوري الأوروبي وأبطال أفريقيا وآسيا والدوريات الأوروبية والأمريكية والنسائية الكبرى، بتحديث تلقائي بدون تحميل.",
    dayOffsetMinus: "أمس",
    dayOffsetZero: "اليوم",
    dayOffsetPlus: "غدًا",
    live: "مباشر",
    finished: "انتهت",
    notStarted: "لم تبدأ",
    refresh: "تحديث",
    refreshing: "جارٍ التحديث…",
    updated: "آخر تحديث",
    loading: "جارٍ تحميل المباريات…",
    noMatches: "لا توجد مباريات في هذا اليوم",
    noMatchesHint: "جرّب يومًا آخر — الجدول يتغيّر حسب المنافسات.",
    errorTitle: "تعذّر تحميل المباريات",
    errorHint: "تحقق من الاتصال ثم أعد المحاولة.",
    retry: "إعادة المحاولة",
    matchesCount: (n) => `${n} مباراة`,
    liveCount: (n) => `${n} مباشر الآن`,
    leaguesCount: (n) => `${n} بطولة`,
    venue: "الملعب",
    broadcast: "النقل",
    source: "المصدر",
    coverageHeading: "ما هي البطولات المشمولة؟",
    coverageNote:
      "التغطية تعتمد على البث العام لجدول ESPN وتشمل 129 بطولة. أوروبا: الدوريات الخمسة الكبرى إضافة إلى البرتغال وهولندا وبلجيكا وتركيا واسكتلندا واليونان والنمسا والدنمارك والسويد والنرويج وروسيا، ودوري أبطال أوروبا والدوري الأوروبي ودوري المؤتمر ودوري الأمم الأوروبية وتصفيات كأس العالم، والكؤوس الوطنية الكبرى مثل كأس الاتحاد الإنجليزي وكأس الرابطة الإنجليزية وكأس ألمانيا وكأس ملك إسبانيا وكأس إيطاليا وكأس فرنسا وكأس هولندا وكأس البرتغال. الشرق الأوسط وآسيا: دوري روشن السعودي وكأس خادم الحرمين الشريفين، ودوري أبطال آسيا للنخبة ودوري أبطال آسيا 2، ودوريات اليابان والصين والهند ودوري الدرجة الأولى الهندي، وبطولة اتحاد جنوب آسيا. أفريقيا: دوري أبطال أفريقيا وكأس الكونفدرالية وتصفيات كأس أمم أفريقيا والدوري الجنوب أفريقي الممتاز. الأمريكتان: كأس ليبرتادوريس وكأس السود أمريكانا والدوريات الأولى العشر في أمريكا الجنوبية، والدوري المكسيكي والدوري الأمريكي MLS ودوري USL الأمريكي وكأس الولايات المتحدة المفتوحة وكأس الكونكاكاف لأمريكا الوسطى ودوري أمم الكونكاكاف. وتُضاف إليها عشرين بطولة نسائية — بينها الدوري الإنجليزي والإسباني والفرنسي والهولندي والأمريكي وكأس أبطال أوروبا للسيدات وكأس العالم للسيدات تحت 17 سنة — والمباريات الدولية الودية ومباريات الأندية الودية وملاحق الصعود والهبوط، وكذلك الوديات النسائية الدولية وتصفيات كأس العالم للسيدات وكأس الكونكاكاف للسيدات، وأُضيفت كأس السوبر الإيطالي وكأس هولندا للسيدات وكأس إنتركونتيننتال للأندية (بالميراس وتولوكا وماميلودي صنداونز وباريس سان جيرمان) وكأس أبطال الأندية للسيدات التي يلعب فيها الجيش الملكي المغربي. وتصفيات كأس العالم للسيدات — أوروبا. وأُضيفت بطولات الولايات البرازيلية — باوليستا وكاريوكا ومينيرو وغاوتشو — التي يلعب فيها فلامنغو وبالميراس وكورينثيانز وساو باولو وفلومينينسي وفاسكو دا غاما وبوتافوغو وكروزيرو وأتلتيكو مينيرو وغريميو وإنترناسيونال. وأُضيفت كذلك كأس السوبر الباراغوياني، وفيها يلتقي أوليمبيا مع سول دي أميريكا — ناديان من دوري الدرجة الأولى الباراغوياني. وأُضيفت كأس آسيا 2027 التي تستضيفها السعودية، ويسرد المصدر مباريات دور مجموعاتها بالفعل، ومنها السعودية مع فلسطين والكويت مع عُمان. وأُضيفت كأس السوبر الإسباني — برشلونة مع أتلتيكو مدريد وريال سوسييداد مع ريال مدريد — وكأس السوبر البرازيلي، وفيه يلتقي فلامنغو وبالميراس، وكأس تحدي الدوري الأمريكي للسيدات، وفيه تحل غوثام إف سي ضيفة على كانساس سيتي كارنت. كما أُضيفت ريكوبا سودأمريكانا — بوكا جونيورز مع بالميراس — وبطولة شيبليفس التي تجمع الولايات المتحدة وكندا واليابان وكوريا الجنوبية. كما أُضيف كأس أبطال الأرجنتين — ريفر بليت مع بلغرانو. وأُضيفت كذلك بطولة دوري الأمم الأوروبية للسيدات — 104 مباريات من مارس 2027. الدوري المصري المحلي ومعظم الدوريات العربية الأخرى ليست متاحة في هذا المصدر، لكن الأندية المصرية والعربية تظهر عند مشاركتها في البطولات القارية.",
    category: "أدوات يومية مفيدة",
    categorySlug: "daily",
    breadcrumbHome: "الرئيسية",
    shareTitle: "مباريات اليوم — المواعيد والنتائج",
  },
  en: {
    h1: "Today's Football Matches",
    subtitle:
      "Today's fixtures, kick-off times, venues and live scores — Saudi Pro League, UEFA Champions League, Europa League, CAF and AFC Champions League, World Cup qualifiers and the major European, American and women's leagues. Auto-refreshed, no download.",
    dayOffsetMinus: "Yesterday",
    dayOffsetZero: "Today",
    dayOffsetPlus: "Tomorrow",
    live: "LIVE",
    finished: "Full time",
    notStarted: "Not started",
    refresh: "Refresh",
    refreshing: "Refreshing…",
    updated: "Last updated",
    loading: "Loading fixtures…",
    noMatches: "No matches on this day",
    noMatchesHint: "Try another day — the schedule changes with each competition.",
    errorTitle: "Could not load fixtures",
    errorHint: "Check your connection and try again.",
    retry: "Try again",
    matchesCount: (n) => `${n} matches`,
    liveCount: (n) => `${n} live now`,
    leaguesCount: (n) => `${n} competitions`,
    venue: "Venue",
    broadcast: "Broadcast",
    source: "Source",
    coverageHeading: "Which competitions are covered?",
    coverageNote:
      "Coverage comes from ESPN's public fixtures feed and spans 129 competitions. Europe: the five biggest leagues plus Portugal, the Netherlands, Belgium, Turkey, Scotland, Greece, Austria, Denmark, Sweden, Norway and Russia; the Champions League, Europa League, Conference League, Nations League and World Cup qualifiers; and the major national cups such as the FA Cup, EFL Cup, DFB-Pokal, Copa del Rey, Coppa Italia, Coupe de France, KNVB Cup and Taca de Portugal. Middle East and Asia: the Saudi Pro League and Saudi King's Cup, AFC Champions League Elite and AFC Champions League Two, the Japanese, Chinese and Indian leagues plus India's I-League, and the SAFF Championship. Africa: the CAF Champions League, CAF Confederation Cup, AFCON qualifiers and South Africa's Premiership. The Americas: Copa Libertadores, Copa Sudamericana, all ten South American top flights, Liga MX, MLS, the USL Championship, the US Open Cup, the Central American Cup and the CONCACAF Nations League. Add twenty women's competitions — England's WSL, Spain's Liga F, France's Premiere Ligue, the Dutch Eredivisie Vrouwen, the NWSL, the UEFA Women's Champions League and the FIFA U-17 Women's World Cup among them — plus international friendlies, club friendlies and promotion/relegation play-offs, along with women's international friendlies, the Women's World Cup qualifying play-offs and the CONCACAF W Championship. Recent additions include Italy's Supercoppa (Internazionale vs Lazio), the KNVB Cup for women, the FIFA Intercontinental Cup — Palmeiras, Toluca, Mamelodi Sundowns and Paris Saint-Germain — the FIFA Women's Champions Cup, where Morocco's AS FAR play, and the UEFA Women's World Cup qualifiers. This pass adds Brazil's state championships — the Paulista, Carioca, Mineiro and Gaúcho — where Flamengo, Palmeiras, Corinthians, São Paulo, Fluminense, Vasco da Gama, Botafogo, Cruzeiro, Atlético-MG, Grêmio and Internacional play. It also adds Paraguay's Supercopa, where Club Olimpia meet Sol de América — two clubs from the Paraguayan top flight. It also adds the AFC Asian Cup — the 2027 finals in Saudi Arabia, whose group fixtures the feed already lists, among them Saudi Arabia vs Palestine and Kuwait vs Oman. This pass adds Spain's Supercopa — Barcelona vs Atlético Madrid and Real Sociedad vs Real Madrid — Brazil's Supercopa Rei, where Flamengo meet Palmeiras, and the NWSL Challenge Cup, where Gotham FC visit Kansas City Current. This pass also adds the Recopa Sudamericana — Boca Juniors against Palmeiras — and the SheBelieves Cup with the United States, Canada, Japan and South Korea. Another addition is Argentina's Trofeo de Campeones — River Plate against Belgrano (Córdoba). The UEFA Women's Nations League is now covered too — 104 fixtures from March 2027. The domestic Egyptian Premier League and most other Arab leagues are not carried by this feed, but Egyptian and Arab clubs appear whenever they play in a continental competition.",
    category: "Daily Tools",
    categorySlug: "daily",
    breadcrumbHome: "Home",
    shareTitle: "Today's Football Matches — Fixtures & Scores",
  },
  tr: {
    h1: "Bugünün Maçları",
    subtitle:
      "Bugünün fikstürü, başlama saatleri, statlar ve canlı skorlar — Suudi Pro Ligi, UEFA Şampiyonlar Ligi, Avrupa Ligi, CAF ve AFC Şampiyonlar Ligi, dünya kupası elemeleri ve büyük Avrupa, Amerika ile kadın ligleri. Otomatik yenilenir, indirme gerekmez.",
    dayOffsetMinus: "Dün",
    dayOffsetZero: "Bugün",
    dayOffsetPlus: "Yarın",
    live: "CANLI",
    finished: "Bitti",
    notStarted: "Başlamadı",
    refresh: "Yenile",
    refreshing: "Yenileniyor…",
    updated: "Son güncelleme",
    loading: "Maçlar yükleniyor…",
    noMatches: "Bu günde maç yok",
    noMatchesHint: "Başka bir gün deneyin — fikstür turnuvaya göre değişir.",
    errorTitle: "Maçlar yüklenemedi",
    errorHint: "Bağlantınızı kontrol edip tekrar deneyin.",
    retry: "Tekrar dene",
    matchesCount: (n) => `${n} maç`,
    liveCount: (n) => `${n} canlı`,
    leaguesCount: (n) => `${n} turnuva`,
    venue: "Stat",
    broadcast: "Yayın",
    source: "Kaynak",
    coverageHeading: "Hangi turnuvalar kapsanıyor?",
    coverageNote:
      "Veriler ESPN'in herkese açık fikstür akışından gelir ve 116 turnuvayı kapsar. Avrupa: en büyük beş lig ile Portekiz, Hollanda, Belçika, Türkiye, İskoçya, Yunanistan, Avusturya, Danimarka, İsveç, Norveç ve Rusya ligleri; Şampiyonlar Ligi, Avrupa Ligi, Konferans Ligi, Uluslar Ligi ve dünya kupası elemeleri; FA Cup, EFL Cup, DFB-Pokal, Copa del Rey, Coppa Italia, Coupe de France, KNVB Kupası ve Taça de Portugal gibi büyük ulusal kupalar. Orta Doğu ve Asya: Suudi Pro Ligi ve Kral Kupası, AFC Şampiyonlar Ligi Elite ve Two, Japonya, Çin ve Hindistan ligleri ile Hindistan I-League ve SAFF Şampiyonası. Afrika: CAF Şampiyonlar Ligi, CAF Konfederasyon Kupası, AFCON elemeleri ve Güney Afrika Premiership. Amerika: Copa Libertadores, Copa Sudamericana, on Güney Amerika birinci ligi, Liga MX, MLS, USL Championship, US Open Cup, Orta Amerika Kupası ve CONCACAF Uluslar Ligi. Bunlara on beş kadın turnuvası eklenir — İngiltere WSL, İspanya Liga F, Fransa Première Ligue, Hollanda Eredivisie Vrouwen, NWSL, UEFA Kadınlar Şampiyonlar Ligi ve FIFA U-17 Kadınlar Dünya Kupası dahil — ayrıca ulusal ve kulüp hazırlık maçları ile yükselme/düşme play-off'ları. Mısır yerel Premier Ligi ve Suudi ligi dışındaki çoğu Arap ligi bu kaynakta yok; ancak Mısır ve Arap kulüpleri kıta turnuvalarında oynadıklarında görünür.",
    category: "Günlük Araçlar",
    categorySlug: "daily",
    breadcrumbHome: "Ana Sayfa",
    shareTitle: "Bugünün Maçları — Fikstür ve Skorlar",
  },
  id: {
    h1: "Pertandingan Hari Ini",
    subtitle:
      "Jadwal pertandingan hari ini, waktu kick-off, stadion, dan skor langsung — Liga Pro Saudi, Liga Champions UEFA, Liga Europa, Liga Champions CAF dan AFC, kualifikasi Piala Dunia, serta liga-liga besar Eropa, Amerika, dan wanita. Diperbarui otomatis, tanpa download.",
    dayOffsetMinus: "Kemarin",
    dayOffsetZero: "Hari ini",
    dayOffsetPlus: "Besok",
    live: "LANGSUNG",
    finished: "Selesai",
    notStarted: "Belum mulai",
    refresh: "Perbarui",
    refreshing: "Memperbarui…",
    updated: "Terakhir diperbarui",
    loading: "Memuat pertandingan…",
    noMatches: "Tidak ada pertandingan pada hari ini",
    noMatchesHint: "Coba hari lain — jadwal berubah sesuai kompetisi.",
    errorTitle: "Gagal memuat pertandingan",
    errorHint: "Periksa koneksi Anda lalu coba lagi.",
    retry: "Coba lagi",
    matchesCount: (n) => `${n} pertandingan`,
    liveCount: (n) => `${n} langsung`,
    leaguesCount: (n) => `${n} kompetisi`,
    venue: "Stadion",
    broadcast: "Siaran",
    source: "Sumber",
    coverageHeading: "Kompetisi apa saja yang tercakup?",
    coverageNote:
      "Data berasal dari feed jadwal publik ESPN dan mencakup 116 kompetisi. Eropa: lima liga terbesar plus Portugal, Belanda, Belgia, Turki, Skotlandia, Yunani, Austria, Denmark, Swedia, Norwegia dan Rusia; Liga Champions, Liga Europa, Liga Konferensi, UEFA Nations League dan kualifikasi Piala Dunia; serta piala nasional utama seperti FA Cup, EFL Cup, DFB-Pokal, Copa del Rey, Coppa Italia, Coupe de France, Piala KNVB dan Taca de Portugal. Timur Tengah dan Asia: Liga Pro Saudi dan Piala Raja Saudi, AFC Champions League Elite dan AFC Champions League Two, liga Jepang, Cina dan India plus I-League India, serta SAFF Championship. Afrika: CAF Champions League, Piala Konfederasi CAF, kualifikasi AFCON dan Premiership Afrika Selatan. Amerika: Copa Libertadores, Copa Sudamericana, sepuluh liga utama Amerika Selatan, Liga MX, MLS, USL Championship, US Open Cup, Piala Amerika Tengah dan CONCACAF Nations League. Ditambah lima belas kompetisi putri — termasuk WSL Inggris, Liga F Spanyol, Premiere Ligue Prancis, Eredivisie Vrouwen Belanda, NWSL, UEFA Women's Champions League dan Piala Dunia Putri U-17 FIFA — serta laga uji coba internasional, uji coba klub dan play-off promosi/degradasi. Liga Premier Mesir domestik dan sebagian besar liga Arab lain tidak tersedia di sumber ini, tetapi klub Mesir dan Arab tetap muncul saat bermain di kompetisi kontinental.",
    category: "Alat Harian",
    categorySlug: "daily",
    breadcrumbHome: "Beranda",
    shareTitle: "Pertandingan Hari Ini — Jadwal dan Skor",
  },
  fr: {
    h1: "Matchs du Jour",
    subtitle:
      "Programme du jour, heures de coup d'envoi, stades et scores en direct — Saudi Pro League, Ligue des Champions UEFA, Ligue Europa, Ligues des Champions CAF et AFC, éliminatoires de la Coupe du Monde et grands championnats européens, américains et féminins. Actualisation automatique, sans téléchargement.",
    dayOffsetMinus: "Hier",
    dayOffsetZero: "Aujourd'hui",
    dayOffsetPlus: "Demain",
    live: "EN DIRECT",
    finished: "Terminé",
    notStarted: "Pas commencé",
    refresh: "Actualiser",
    refreshing: "Actualisation…",
    updated: "Dernière mise à jour",
    loading: "Chargement des matchs…",
    noMatches: "Aucun match ce jour",
    noMatchesHint: "Essayez un autre jour — le calendrier varie selon les compétitions.",
    errorTitle: "Impossible de charger les matchs",
    errorHint: "Vérifiez votre connexion puis réessayez.",
    retry: "Réessayer",
    matchesCount: (n) => `${n} matchs`,
    liveCount: (n) => `${n} en direct`,
    leaguesCount: (n) => `${n} compétitions`,
    venue: "Stade",
    broadcast: "Diffusion",
    source: "Source",
    coverageHeading: "Quelles compétitions sont couvertes ?",
    coverageNote:
      "Les données proviennent du flux public de calendrier d'ESPN et couvrent 116 compétitions. Europe : les cinq grands championnats plus le Portugal, les Pays-Bas, la Belgique, la Turquie, l'Écosse, la Grèce, l'Autriche, le Danemark, la Suède, la Norvège et la Russie ; la Ligue des Champions, la Ligue Europa, la Ligue Conférence, la Ligue des Nations et les éliminatoires de la Coupe du Monde ; et les grandes coupes nationales comme la FA Cup, l'EFL Cup, la DFB-Pokal, la Copa del Rey, la Coppa Italia, la Coupe de France, la Coupe KNVB et la Taça de Portugal. Moyen-Orient et Asie : la Saudi Pro League et la Coupe du Roi, l'AFC Champions League Elite et Two, les championnats japonais, chinois et indien ainsi que l'I-League indienne, et le Championnat de la SAFF. Afrique : la CAF Champions League, la Coupe de la Confédération, les éliminatoires de la CAN et le Premiership sud-africain. Amériques : la Copa Libertadores, la Copa Sudamericana, les dix premières divisions sud-américaines, la Liga MX, la MLS, l'USL Championship, l'US Open Cup, la Coupe d'Amérique centrale et la Ligue des Nations de la CONCACAF. S'y ajoutent quinze compétitions féminines — dont la WSL anglaise, la Liga F espagnole, la Première Ligue française, l'Eredivisie Vrouwen néerlandaise, la NWSL, l'UEFA Women's Champions League et la Coupe du Monde féminine U-17 de la FIFA — ainsi que les matchs amicaux internationaux et de clubs et les barrages de promotion/relégation. Le championnat égyptien domestique et la plupart des autres championnats arabes ne figurent pas dans ce flux, mais les clubs égyptiens et arabes apparaissent dès qu'ils jouent une compétition continentale.",
    category: "Outils Quotidiens",
    categorySlug: "daily",
    breadcrumbHome: "Accueil",
    shareTitle: "Matchs du Jour — Programme et Scores",
  },
};

/* ------------------------------------------------------------------ */
/* Related tools (per locale prefix)                                  */
/* ------------------------------------------------------------------ */

const RELATED: Record<Locale, Array<{ title: string; href: string; icon: string; desc: string }>> = {
  ar: [
    { title: "محوّل المناطق الزمنية", href: "/tools/timezone-converter", icon: "🌐", desc: "حوّل موعد المباراة لمنطقتك" },
    { title: "الفترة بين تاريخين", href: "/tools/date-duration", icon: "📆", desc: "الفرق بين تاريخين باليوم" },
    { title: "ساعة الإيقاف والمؤقت", href: "/tools/stopwatch", icon: "⏱️", desc: "ساعة إيقاف ومؤقت بعدّادات" },
    { title: "سعر الذهب اليوم", href: "/gold-price", icon: "🥇", desc: "سعر الذهب في السعودية ومصر والإمارات" },
    { title: "محوّل العملات", href: "/tools/currency-converter", icon: "💱", desc: "حوّل بين أي عملتين" },
    { title: "محوّل الوحدات", href: "/tools/unit-converter", icon: "📏", desc: "طول ووزن ومساحة وحرارة" },
  ],
  en: [
    { title: "Timezone Converter", href: "/en/tools/timezone-converter", icon: "🌐", desc: "Convert kick-off time to your zone" },
    { title: "Date Duration", href: "/en/tools/date-duration", icon: "📆", desc: "Days between two dates" },
    { title: "Stopwatch & Timer", href: "/en/tools/stopwatch", icon: "⏱️", desc: "Stopwatch with laps and countdown" },
    { title: "Gold & Currency Prices", href: "/en/tools/gold-and-currency-prices", icon: "📈", desc: "Live prices, auto-refreshed" },
    { title: "Currency Converter", href: "/en/tools/currency-converter", icon: "💱", desc: "Convert between any two currencies" },
    { title: "Unit Converter", href: "/en/tools/unit-converter", icon: "📏", desc: "Length, weight, area, temperature" },
  ],
  tr: [
    { title: "Saat Dilimi Çevirici", href: "/tr/tools/timezone-converter", icon: "🌐", desc: "Maç saatini kendi bölgenize çevirin" },
    { title: "Tarih Aralığı", href: "/tr/tools/date-duration", icon: "📆", desc: "İki tarih arasındaki gün sayısı" },
    { title: "Kronometre ve Zamanlayıcı", href: "/tr/tools/stopwatch", icon: "⏱️", desc: "Turlu kronometre ve geri sayım" },
    { title: "Altın ve Döviz Fiyatları", href: "/tr/tools/gold-and-currency-prices", icon: "📈", desc: "Canlı fiyatlar, otomatik yenilenir" },
    { title: "Döviz Çevirici", href: "/tr/tools/currency-converter", icon: "💱", desc: "İki para birimi arasında çevirin" },
    { title: "Birim Çevirici", href: "/tr/tools/unit-converter", icon: "📏", desc: "Uzunluk, ağırlık, alan, sıcaklık" },
  ],
  id: [
    { title: "Konverter Zona Waktu", href: "/id/tools/timezone-converter", icon: "🌐", desc: "Ubah waktu kick-off ke zona Anda" },
    { title: "Durasi Tanggal", href: "/id/tools/date-duration", icon: "📆", desc: "Selisih hari antara dua tanggal" },
    { title: "Stopwatch & Timer", href: "/id/tools/stopwatch", icon: "⏱️", desc: "Stopwatch dengan lap dan hitung mundur" },
    { title: "Harga Emas & Mata Uang", href: "/id/tools/gold-and-currency-prices", icon: "📈", desc: "Harga langsung, diperbarui otomatis" },
    { title: "Konverter Mata Uang", href: "/id/tools/currency-converter", icon: "💱", desc: "Konversi antar dua mata uang" },
    { title: "Konverter Satuan", href: "/id/tools/unit-converter", icon: "📏", desc: "Panjang, berat, luas, suhu" },
  ],
  fr: [
    { title: "Convertisseur de Fuseaux", href: "/fr/tools/timezone-converter", icon: "🌐", desc: "Convertir l'heure du match dans votre zone" },
    { title: "Durée entre Dates", href: "/fr/tools/date-duration", icon: "📆", desc: "Nombre de jours entre deux dates" },
    { title: "Chronomètre et Minuteur", href: "/fr/tools/stopwatch", icon: "⏱️", desc: "Chronomètre avec tours et compte à rebours" },
    { title: "Prix de l'Or et Devises", href: "/fr/tools/gold-and-currency-prices", icon: "📈", desc: "Prix en direct, actualisés" },
    { title: "Convertisseur de Devises", href: "/fr/tools/currency-converter", icon: "💱", desc: "Convertir entre deux devises" },
    { title: "Convertisseur d'Unités", href: "/fr/tools/unit-converter", icon: "📏", desc: "Longueur, poids, surface, température" },
  ],
};

/* ------------------------------------------------------------------ */
/* FAQ + SEO copy (per locale)                                        */
/* ------------------------------------------------------------------ */

const FAQS: Record<Locale, Array<{ question: string; answer: string }>> = {
  ar: [
    {
      question: "هل مواعيد المباريات محدّثة اليوم؟",
      answer:
        "نعم. الصفحة تسحب الجدول من مصدر عام للمواعيد وتُحدّث البيانات تلقائيًا كل دقيقتين، مع زرّ تحديث يدوي في الأعلى. المواعيد تُعرض بتوقيت جهازك.",
    },
    {
      question: "هل الصفحة تعرض القنوات الناقلة؟",
      answer:
        "نعرض حقل النقل فقط عند توفّره في مصدر البيانات. القنوات المفتوحة المحلية وحقوق البث العربية ليست متاحة في المصدر العام، ولذلك لا نعرضها حتى لا نعطيك معلومة غير دقيقة.",
    },
    {
      question: "هل الأداة مجانية وبدون تحميل؟",
      answer:
        "نعم، مجانية بالكامل وتعمل داخل المتصفح على الجوال والكمبيوتر بدون تسجيل أو تحميل تطبيق.",
    },
    {
      question: "لماذا لا أرى مباريات الدوري المصري؟",
      answer:
        "المصدر العام الذي نستخدمه لا يشمل الدوري المصري ولا الدوريات العربية عدا دوري روشن السعودي. نعرض ما هو متاح فعليًا بدلًا من إظهار بيانات ناقصة.",
    },
    {
      question: "كيف أتابع النتائج المباشرة؟",
      answer:
        "المباريات الجارية تظهر بشارة «مباشر» مع الدقيقة الحالية، والنتيجة تتحدّث تلقائيًا. اضغط «تحديث» أو انتظر التحديث التلقائي كل دقيقتين.",
    },
  ],
  en: [
    {
      question: "Are the kick-off times up to date?",
      answer:
        "Yes. The page pulls the schedule from a public fixtures feed and refreshes automatically every two minutes, with a manual refresh button at the top. Times are shown in your device's timezone.",
    },
    {
      question: "Does the page show TV channels?",
      answer:
        "We only show the broadcast field when the data source provides one. Local free-to-air and regional broadcasting rights are not part of the public feed, so we leave them out rather than show you inaccurate information.",
    },
    {
      question: "Is the tool free and download-free?",
      answer:
        "Completely free. It runs in your browser on mobile and desktop with no sign-up and no app to download.",
    },
    {
      question: "Why can't I see Egyptian Premier League matches?",
      answer:
        "The public feed we use does not carry the Egyptian Premier League, nor Arab leagues other than the Saudi Pro League. We show what is genuinely available instead of displaying incomplete data.",
    },
    {
      question: "How do I follow live scores?",
      answer:
        "In-progress matches carry a LIVE badge with the current minute, and the score updates automatically. Press Refresh, or wait for the automatic two-minute update.",
    },
  ],
  tr: [
    {
      question: "Başlama saatleri güncel mi?",
      answer:
        "Evet. Sayfa fikstürü herkese açık bir kaynaktan çeker ve iki dakikada bir otomatik yenilenir; üstte manuel yenileme düğmesi de vardır. Saatler cihazınızın saat diliminde gösterilir.",
    },
    {
      question: "Sayfa yayıncı kanalları gösteriyor mu?",
      answer:
        "Yayın bilgisini yalnızca veri kaynağı sağladığında gösteriyoruz. Yerel ve bölgesel yayın hakları herkese açık akışta yer almaz; bu yüzden yanlış bilgi vermemek için göstermiyoruz.",
    },
    {
      question: "Araç ücretsiz mi ve indirme gerekiyor mu?",
      answer:
        "Tamamen ücretsizdir. Mobil ve masaüstünde tarayıcıda çalışır; kayıt yok, uygulama indirmek yok.",
    },
    {
      question: "Neden Mısır Premier Ligi maçlarını göremiyorum?",
      answer:
        "Kullandığımız herkese açık kaynak Mısır Premier Ligi'ni ve Suudi Pro Ligi dışındaki Arap liglerini içermiyor. Eksik veri göstermek yerine gerçekten mevcut olanı gösteriyoruz.",
    },
    {
      question: "Canlı skorları nasıl takip ederim?",
      answer:
        "Devam eden maçlarda güncel dakikayla birlikte CANLI etiketi görünür ve skor otomatik güncellenir. Yenile'ye basın veya iki dakikalık otomatik güncellemeyi bekleyin.",
    },
  ],
  id: [
    {
      question: "Apakah waktu kick-off sudah terbaru?",
      answer:
        "Ya. Halaman ini mengambil jadwal dari sumber publik dan memperbaruinya otomatis setiap dua menit, dengan tombol perbarui manual di bagian atas. Waktu ditampilkan sesuai zona waktu perangkat Anda.",
    },
    {
      question: "Apakah halaman ini menampilkan saluran TV?",
      answer:
        "Kami hanya menampilkan informasi siaran jika sumber data menyediakannya. Hak siar lokal dan regional tidak tersedia pada feed publik, jadi kami tidak menampilkannya agar tidak memberi informasi yang keliru.",
    },
    {
      question: "Apakah alat ini gratis dan tanpa download?",
      answer:
        "Sepenuhnya gratis. Berjalan di browser pada ponsel dan desktop, tanpa pendaftaran dan tanpa mengunduh aplikasi.",
    },
    {
      question: "Mengapa pertandingan Liga Premier Mesir tidak muncul?",
      answer:
        "Sumber publik yang kami gunakan tidak memuat Liga Premier Mesir maupun liga Arab selain Liga Pro Saudi. Kami menampilkan data yang benar-benar tersedia daripada menampilkan data yang tidak lengkap.",
    },
    {
      question: "Bagaimana cara mengikuti skor langsung?",
      answer:
        "Pertandingan yang sedang berjalan diberi label LANGSUNG beserta menit berjalan, dan skornya diperbarui otomatis. Tekan Perbarui atau tunggu pembaruan otomatis tiap dua menit.",
    },
  ],
  fr: [
    {
      question: "Les heures de coup d'envoi sont-elles à jour ?",
      answer:
        "Oui. La page récupère le calendrier depuis une source publique et l'actualise automatiquement toutes les deux minutes, avec un bouton d'actualisation manuelle en haut. Les heures sont affichées dans le fuseau horaire de votre appareil.",
    },
    {
      question: "La page indique-t-elle les chaînes de télévision ?",
      answer:
        "Nous n'affichons la diffusion que lorsque la source de données la fournit. Les droits de diffusion locaux et régionaux ne font pas partie du flux public : nous les omettons plutôt que de vous donner une information inexacte.",
    },
    {
      question: "L'outil est-il gratuit et sans téléchargement ?",
      answer:
        "Entièrement gratuit. Il fonctionne dans votre navigateur, sur mobile comme sur ordinateur, sans inscription et sans application à télécharger.",
    },
    {
      question: "Pourquoi les matchs du championnat égyptien n'apparaissent-ils pas ?",
      answer:
        "Le flux public que nous utilisons ne couvre pas le championnat égyptien, ni les ligues arabes autres que la Saudi Pro League. Nous affichons ce qui existe réellement plutôt que des données incomplètes.",
    },
    {
      question: "Comment suivre les scores en direct ?",
      answer:
        "Les matchs en cours portent un badge EN DIRECT avec la minute actuelle, et le score s'actualise automatiquement. Appuyez sur Actualiser ou attendez la mise à jour automatique toutes les deux minutes.",
    },
  ],
};

const SEO: Record<Locale, string[]> = {
  ar: [
    "البحث عن «مباريات اليوم» من أكثر عمليات البحث اليومية تكرارًا في العالم العربي — يريد المشاهد أن يعرف في سطر واحد: من يلعب، وفي أي ساعة، وعلى أي ملعب، وما هي النتيجة الآن. هذه الصفحة تجمع ذلك في مكان واحد بجدول منظّم حسب البطولة، مرتّب حسب موعد انطلاق المباراة، ومحدّث تلقائيًا كل دقيقتين.",
    "المواعيد تُعرض بتوقيت جهازك مباشرة، وليس بتوقيت دولة أخرى، لأن الخطأ في فرق التوقيت هو أكثر ما يسبب تفويت المباريات. للمباريات الجارية تظهر شارة «مباشر» مع الدقيقة الحالية والنتيجة المحدّثة، وللمباريات المنتهية تظهر النتيجة النهائية، وللمباريات القادمة يظهر موعد الانطلاق فقط.",
    "استخدم أزرار «أمس / اليوم / غدًا» لتصفح جدول اليوم السابق والقادم بدون إعادة تحميل الصفحة، وهو مفيد لمتابعة نتيجة فاتتك أو للتحضير لمباريات الغد. يظهر أعلى الصفحة عدد المباريات وعدد المباريات الجارية الآن وعدد البطولات في اليوم المختار.",
    "التغطية واسعة عن قصد، لكنها صريحة في حدودها. المصدر يحمل 129 بطولة على ست قارات: أكبر خمسة دوريات أوروبية وكؤوسها الوطنية، ودوري روشن السعودي وكأس خادم الحرمين الشريفين، وبطولات أوروبا وأفريقيا وآسيا القارية، والدوريات الأولى العشر في أمريكا الجنوبية، والدوري المكسيكي والدوري الأمريكي ودوري USL، وعشرين بطولة نسائية، وتصفيات كأس العالم وأمم أفريقيا، والمباريات الودية الدولية والودية بين الأندية، وكذلك الوديات النسائية الدولية وتصفيات كأس العالم للسيدات وكأس الكونكاكاف للسيدات، وأُضيفت كأس السوبر الإيطالي وكأس هولندا للسيدات وكأس إنتركونتيننتال للأندية (بالميراس وتولوكا وماميلودي صنداونز وباريس سان جيرمان) وكأس أبطال الأندية للسيدات التي يلعب فيها الجيش الملكي المغربي. وتصفيات كأس العالم للسيدات — أوروبا. وأُضيفت بطولات الولايات البرازيلية — باوليستا وكاريوكا ومينيرو وغاوتشو — التي يلعب فيها فلامنغو وبالميراس وكورينثيانز وساو باولو وفلومينينسي وفاسكو دا غاما وبوتافوغو وكروزيرو وأتلتيكو مينيرو وغريميو وإنترناسيونال. وأُضيفت كذلك كأس السوبر الباراغوياني، وفيها يلتقي أوليمبيا مع سول دي أميريكا — ناديان من دوري الدرجة الأولى الباراغوياني. وأُضيفت كأس آسيا 2027 التي تستضيفها السعودية، ويسرد المصدر مباريات دور مجموعاتها بالفعل، ومنها السعودية مع فلسطين والكويت مع عُمان. وأُضيفت كأس السوبر الإسباني — برشلونة مع أتلتيكو مدريد وريال سوسييداد مع ريال مدريد — وكأس السوبر البرازيلي، وفيه يلتقي فلامنغو وبالميراس، وكأس تحدي الدوري الأمريكي للسيدات، وفيه تحل غوثام إف سي ضيفة على كانساس سيتي كارنت. كما أُضيفت ريكوبا سودأمريكانا — بوكا جونيورز مع بالميراس — وبطولة شيبليفس التي تجمع الولايات المتحدة وكندا واليابان وكوريا الجنوبية. كما أُضيف كأس أبطال الأرجنتين — ريفر بليت مع بلغرانو. وأُضيفت كذلك بطولة دوري الأمم الأوروبية للسيدات — 104 مباريات من مارس 2027. هذا الاتساع مهم لأن من يبحث عن مباريات اليوم نادرا ما يريد دوريا واحدا، بل يريد أن يعرف إن كان هناك ما يستحق المشاهدة؛ وتطبيق دوري واحد لا يجيب عن هذا السؤال. وما لا يغطيه المصدر يقال صراحة ولا يخفى: الدوري المصري المحلي ومعظم الدوريات العربية الأخرى ليست في فهرس ESPN، لذا تظهر الأندية المصرية والعربية هنا عبر البطولات القارية مثل دوري أبطال أفريقيا ودوري أبطال آسيا للنخبة.",
    "الأداة مجانية بالكامل وتعمل داخل المتصفح على الجوال والكمبيوتر بدون تسجيل وبدون تحميل. اضغط «تحديث» في أي وقت للحصول على أحدث النتائج فورًا، أو اترك الصفحة مفتوحة لتعمل التحديثات التلقائية.",
  ],
  en: [
    "Searching for today's football matches is one of the most repeated daily habits for fans worldwide — you want one line that answers: who is playing, at what time, at which stadium, and what the score is right now. This page puts all of that in one place, grouped by competition and sorted by kick-off time, refreshing itself automatically every two minutes.",
    "Kick-off times are shown in your own device's timezone rather than a foreign one, because timezone mistakes are the single most common reason people miss a match. Matches in progress carry a LIVE badge with the current minute and a live-updating score, finished matches show the final result, and upcoming matches simply show the start time.",
    "Use the Yesterday / Today / Tomorrow tabs to browse the previous and next day's schedule without reloading the page — handy for catching a result you missed or planning around tomorrow's fixtures. The header shows how many matches are on the selected day, how many are live right now, and across how many competitions.",
    "Coverage is deliberately broad but honest about its edges. The feed carries 129 competitions across six continents: the five biggest European leagues and their national cups, the Saudi Pro League and the Saudi King's Cup, the UEFA, CAF and AFC continental tournaments, all ten South American top flights, Liga MX, MLS and the USL Championship, twenty women's competitions, World Cup and AFCON qualifiers, and international as well as club friendlies, plus women's international friendlies, the Women's World Cup qualifying play-offs and the CONCACAF W Championship. Recent additions include Italy's Supercoppa (Internazionale vs Lazio), the KNVB Cup for women, the FIFA Intercontinental Cup — Palmeiras, Toluca, Mamelodi Sundowns and Paris Saint-Germain — the FIFA Women's Champions Cup, where Morocco's AS FAR play, and the UEFA Women's World Cup qualifiers. This pass adds Brazil's state championships — the Paulista, Carioca, Mineiro and Gaúcho — where Flamengo, Palmeiras, Corinthians, São Paulo, Fluminense, Vasco da Gama, Botafogo, Cruzeiro, Atlético-MG, Grêmio and Internacional play. It also adds Paraguay's Supercopa, where Club Olimpia meet Sol de América — two clubs from the Paraguayan top flight. It also adds the AFC Asian Cup — the 2027 finals in Saudi Arabia, whose group fixtures the feed already lists, among them Saudi Arabia vs Palestine and Kuwait vs Oman. This pass adds Spain's Supercopa — Barcelona vs Atlético Madrid and Real Sociedad vs Real Madrid — Brazil's Supercopa Rei, where Flamengo meet Palmeiras, and the NWSL Challenge Cup, where Gotham FC visit Kansas City Current. This pass also adds the Recopa Sudamericana — Boca Juniors against Palmeiras — and the SheBelieves Cup with the United States, Canada, Japan and South Korea. Another addition is Argentina's Trofeo de Campeones — River Plate against Belgrano (Córdoba). The UEFA Women's Nations League is now covered too — 104 fixtures from March 2027. That range matters because someone checking today's matches rarely wants a single league — they want to know whether anything worth watching is on at all today, and a one-league app cannot answer that. What the feed does not carry is stated plainly instead of hidden: the domestic Egyptian Premier League and most other Arab leagues are missing from ESPN's catalogue, so the Egyptian and Arab clubs you see here appear through continental competitions such as the CAF Champions League or the AFC Champions League Elite.",
    "The tool is completely free and runs in your browser on mobile and desktop with no sign-up and nothing to download. Press Refresh at any time for the latest scores, or leave the page open and let the automatic updates run.",
  ],
  tr: [
    "Bugünün maçlarını aramak, taraftarlar için en sık tekrarlanan günlük alışkanlıklardan biridir — kim oynuyor, saat kaçta, hangi statta ve skor şu anda ne? Bu sayfa hepsini tek yerde toplar: turnuvaya göre gruplanmış, başlama saatine göre sıralanmış ve her iki dakikada bir otomatik yenilenen bir fikstür.",
    "Başlama saatleri yabancı bir saat dilimi yerine kendi cihazınızın saat diliminde gösterilir; çünkü maç kaçırmanın en yaygın nedeni saat dilimi karışıklığıdır. Devam eden maçlarda güncel dakikayla CANLI etiketi ve canlı güncellenen skor, biten maçlarda final sonucu, başlamamış maçlarda yalnızca başlama saati görünür.",
    "Dün / Bugün / Yarın sekmeleriyle önceki ve sonraki günün programına sayfayı yenilemeden bakabilirsiniz — kaçırdığınız bir sonucu yakalamak veya yarının maçlarını planlamak için pratiktir. Üst kısımda seçili gündeki maç sayısı, şu anda canlı maç sayısı ve turnuva sayısı gösterilir.",
    "Kapsam bilinçli olarak geniştir ama sınırları konusunda dürüsttür. Kaynak altı kıtada 116 turnuva taşır: en büyük beş Avrupa ligi ve ulusal kupaları, Suudi Pro Ligi ve Kral Kupası, UEFA, CAF ve AFC kıta turnuvaları, on Güney Amerika birinci ligi, Liga MX, MLS ve USL Championship, on beş kadın turnuvası, dünya kupası ve AFCON elemeleri, ulusal ve kulüp hazırlık maçları. Bu genişlik önemli çünkü bugünün maçlarına bakan biri nadiren tek bir lig ister; bugün izlemeye değer bir şey var mı bilmek ister ve tek ligli bir uygulama bu soruyu yanıtlayamaz. Kaynağın taşımadığı şey gizlenmez, açıkça yazılır: Mısır yerel Premier Ligi ve diğer Arap liglerinin çoğu ESPN kataloğunda yok, bu yüzden burada gördüğünüz Mısır ve Arap kulüpleri CAF Şampiyonlar Ligi ya da AFC Şampiyonlar Ligi Elite gibi kıta turnuvaları üzerinden görünür.",
    "Araç tamamen ücretsizdir ve mobil ile masaüstünde tarayıcıda çalışır; kayıt yok, indirilecek bir şey yok. En güncel skorlar için istediğiniz an Yenile'ye basın veya sayfayı açık bırakıp otomatik güncellemelerin çalışmasına izin verin.",
  ],
  id: [
    "Mencari pertandingan hari ini adalah salah satu kebiasaan harian yang paling sering diulang penggemar — siapa yang bertanding, jam berapa, di stadion mana, dan berapa skornya sekarang. Halaman ini menggabungkan semuanya: jadwal yang dikelompokkan per kompetisi, diurutkan berdasarkan waktu kick-off, dan diperbarui otomatis setiap dua menit.",
    "Waktu kick-off ditampilkan sesuai zona waktu perangkat Anda, bukan zona asing, karena kesalahan zona waktu adalah penyebab paling umum orang melewatkan pertandingan. Pertandingan yang berjalan diberi label LANGSUNG dengan menit berjalan dan skor yang terus diperbarui, pertandingan selesai menampilkan hasil akhir, dan pertandingan mendatang hanya menampilkan waktu mulai.",
    "Gunakan tab Kemarin / Hari ini / Besok untuk menelusuri jadwal hari sebelumnya dan berikutnya tanpa memuat ulang halaman — berguna untuk mengejar hasil yang terlewat atau merencanakan pertandingan besok. Bagian atas menampilkan jumlah pertandingan pada hari terpilih, jumlah yang sedang langsung, dan jumlah kompetisi.",
    "Cakupan sengaja luas tetapi jujur soal batasnya. Sumber ini memuat 116 kompetisi di enam benua: lima liga terbesar Eropa dan piala nasionalnya, Liga Pro Saudi dan Piala Raja Saudi, turnamen kontinental UEFA, CAF dan AFC, sepuluh liga utama Amerika Selatan, Liga MX, MLS dan USL Championship, lima belas kompetisi putri, kualifikasi Piala Dunia dan AFCON, serta laga uji coba internasional dan klub. Rentang itu penting karena orang yang mengecek pertandingan hari ini jarang menginginkan satu liga saja; mereka ingin tahu apakah ada yang layak ditonton hari ini, dan aplikasi satu liga tidak bisa menjawabnya. Apa yang tidak dimuat sumber ini dinyatakan terbuka, bukan disembunyikan: Liga Premier Mesir domestik dan sebagian besar liga Arab lain tidak ada di katalog ESPN, jadi klub Mesir dan Arab yang Anda lihat di sini muncul lewat kompetisi kontinental seperti CAF Champions League atau AFC Champions League Elite.",
    "Alat ini sepenuhnya gratis dan berjalan di browser pada ponsel maupun desktop, tanpa pendaftaran dan tanpa unduhan. Tekan Perbarui kapan saja untuk skor terbaru, atau biarkan halaman terbuka agar pembaruan otomatis berjalan.",
  ],
  fr: [
    "Rechercher les matchs du jour est l'une des habitudes quotidiennes les plus répétées des supporters : qui joue, à quelle heure, dans quel stade et quel est le score maintenant. Cette page réunit tout cela : un programme groupé par compétition, trié par heure de coup d'envoi et actualisé automatiquement toutes les deux minutes.",
    "Les heures de coup d'envoi sont affichées dans le fuseau horaire de votre appareil et non dans un fuseau étranger, car les erreurs de fuseau horaire sont la première cause de matchs manqués. Les matchs en cours portent un badge EN DIRECT avec la minute actuelle et un score mis à jour en continu, les matchs terminés affichent le résultat final, et les matchs à venir montrent seulement l'heure de début.",
    "Les onglets Hier / Aujourd'hui / Demain permettent de parcourir le programme de la veille et du lendemain sans recharger la page — pratique pour rattraper un résultat manqué ou préparer les matchs du lendemain. L'en-tête indique le nombre de matchs du jour sélectionné, combien sont en direct et sur combien de compétitions.",
    "La couverture est volontairement large mais honnête sur ses limites. Le flux transporte 116 compétitions sur six continents : les cinq grands championnats européens et leurs coupes nationales, la Saudi Pro League et la Coupe du Roi, les tournois continentaux de l'UEFA, de la CAF et de l'AFC, les dix premières divisions sud-américaines, la Liga MX, la MLS et l'USL Championship, quinze compétitions féminines, les éliminatoires de la Coupe du Monde et de la CAN, ainsi que les matchs amicaux internationaux et de clubs. Cette étendue compte parce que celui qui consulte les matchs du jour veut rarement un seul championnat : il veut savoir s'il y a quelque chose qui vaut la peine d'être regardé aujourd'hui, et une application mono-championnat ne peut pas répondre. Ce que le flux ne transporte pas est dit clairement au lieu d'être caché : le championnat égyptien domestique et la plupart des autres championnats arabes sont absents du catalogue d'ESPN, donc les clubs égyptiens et arabes visibles ici apparaissent via les compétitions continentales telles que la CAF Champions League ou l'AFC Champions League Elite.",
    "L'outil est entièrement gratuit et fonctionne dans votre navigateur, sur mobile comme sur ordinateur, sans inscription et sans rien à télécharger. Appuyez sur Actualiser à tout moment pour les derniers scores, ou laissez la page ouverte pour profiter des mises à jour automatiques.",
  ],
};

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/** YYYY-MM-DD in the *viewer's own* timezone. */
function localDateKey(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

/**
 * 24-hour HH:mm with Western digits for every locale.
 * Deliberately NOT using an Arabic locale tag here — `ar-SA` renders
 * Arabic-Indic digits which break alignment in RTL tables.
 */
function formatTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date(iso));
  } catch {
    return "--:--";
  }
}

/**
 * Day-tab label ("15 Dec" / "15 ديسمبر").
 *
 * The AR page used to inherit the EN "en-GB" formatter, so the Arabic UI showed
 * "15 Dec". Arabic month names need an Arabic tag, but a plain `ar` tag renders
 * Arabic-Indic digits (١٥) which break the RTL tab rail — `ar-u-nu-latn` gives
 * Arabic month names with Western digits, matching the HH:mm clock elsewhere on
 * the page.
 */
function formatDayLabel(d: Date): string {
  try {
    return new Intl.DateTimeFormat("ar-u-nu-latn", {
      day: "2-digit",
      month: "short",
    }).format(d);
  } catch {
    return "";
  }
}

/* ------------------------------------------------------------------ */
/* Component                                                          */
/* ------------------------------------------------------------------ */

export default function Client({ locale = "ar" }: { locale?: Locale }) {
  const t = T[locale];
  const isRtl = locale === "ar";

  const [data, setData] = useState<ApiPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [failed, setFailed] = useState<boolean>(false);
  const [dayOffset, setDayOffset] = useState<number>(0);
  const [updatedAt, setUpdatedAt] = useState<string>("");
  const bootstrapped = useRef<boolean>(false);

  const load = useCallback(async (silent: boolean) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);
    try {
      // The API is sharded: one invocation cannot fan out to 119 competitions ×
      // 3 dates inside Cloudflare Workers' subrequest cap, so it serves a slice
      // per shard. Fetch them in parallel and merge — the union is the full feed.
      const fetchShard = async (i: number, shards: number): Promise<ApiPayload | null> => {
        try {
          const res = await fetch(`/api/today-matches?shard=${i}&shards=${shards}`, {
            cache: "no-store",
          });
          if (!res.ok) return null;
          return (await res.json()) as ApiPayload;
        } catch {
          return null;
        }
      };

      const first = await Promise.all(
        Array.from({ length: SHARDS }, (_, i) => fetchShard(i, SHARDS))
      );

      // If the catalogue has outgrown SHARDS, the route reports a larger count —
      // top up with the remaining shards in a second parallel round.
      const reported = Math.max(0, ...first.map((p) => p?.shards ?? 0));
      const extra =
        reported > SHARDS
          ? await Promise.all(
              Array.from({ length: reported - SHARDS }, (_, k) =>
                fetchShard(SHARDS + k, reported)
              )
            )
          : [];
      const parts = [...first, ...extra];

      const good = parts.filter((p): p is ApiPayload => !!p && p.ok !== false);
      if (!good.length) throw new Error("all shards failed");

      const seen = new Map<string, MatchRow>();
      for (const part of good) {
        for (const ev of part.events ?? []) if (!seen.has(ev.id)) seen.set(ev.id, ev);
      }
      const events = Array.from(seen.values()).sort((a, b) =>
        a.kickoff.localeCompare(b.kickoff)
      );

      const merged: ApiPayload = {
        ok: true,
        updatedAt: good
          .map((p) => p.updatedAt ?? "")
          .filter(Boolean)
          .sort()
          .pop(),
        count: events.length,
        events,
      };

      setData(merged);
      setFailed(false);
      if (merged.updatedAt) setUpdatedAt(merged.updatedAt);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Initial load + 2-minute auto-refresh
  useEffect(() => {
    if (!bootstrapped.current) {
      bootstrapped.current = true;
      void load(false);
    }
    const id = window.setInterval(() => {
      void load(true);
    }, 120_000);
    return () => window.clearInterval(id);
  }, [load]);

  // The three day tabs, anchored on the viewer's own today
  const dayTabs = useMemo(() => {
    const base = new Date();
    return [-1, 0, 1].map((offset) => {
      const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + offset, 12, 0, 0);
      const label =
        offset === -1 ? t.dayOffsetMinus : offset === 0 ? t.dayOffsetZero : t.dayOffsetPlus;
      return { offset, label, key: localDateKey(d), pretty: formatDayLabel(d) };
    });
  }, [t]);

  const selectedKey = dayTabs.find((d) => d.offset === dayOffset)?.key ?? "";

  // Filter to the viewer's selected local day
  const dayMatches = useMemo(() => {
    const all = data?.events ?? [];
    return all.filter((m) => {
      const d = new Date(m.kickoff);
      return !Number.isNaN(d.getTime()) && localDateKey(d) === selectedKey;
    });
  }, [data, selectedKey]);

  const liveCount = dayMatches.filter((m) => m.state === "in").length;

  const grouped = useMemo(() => {
    const map = new Map<string, MatchRow[]>();
    for (const m of dayMatches) {
      const arr = map.get(m.leagueSlug) ?? [];
      arr.push(m);
      map.set(m.leagueSlug, arr);
    }
    // League order: featured competitions first, then by earliest kick-off
    return Array.from(map.entries())
      .map(([slug, matches]) => ({
        slug,
        matches: matches.slice().sort((a, b) => a.kickoff.localeCompare(b.kickoff)),
        featured: LEAGUE_BY_SLUG[slug]?.featured === true,
      }))
      .sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return a.matches[0].kickoff.localeCompare(b.matches[0].kickoff);
      });
  }, [dayMatches]);

  const leagueName = useCallback(
    (slug: string): string => LEAGUE_BY_SLUG[slug]?.name[locale] ?? slug,
    [locale]
  );

  const updatedLabel = updatedAt ? formatTime(updatedAt) : "";

  return (
    <div className="max-w-4xl mx-auto px-4 py-6" dir={isRtl ? "rtl" : "ltr"}>
      {/* ---- Structured data ---- */}
      <StructuredData data={faqSchema(FAQS[locale])} />
      <StructuredData
        data={breadcrumbSchema([
          { name: t.breadcrumbHome, url: "https://adwatak.cloud" + (locale === "ar" ? "" : `/${locale}`) },
          { name: t.category, url: `https://adwatak.cloud${locale === "ar" ? "" : `/${locale}`}/category/daily` },
          {
            name: t.h1,
            url: `https://adwatak.cloud${locale === "ar" ? "" : `/${locale}`}/tools/today-matches`,
          },
        ])}
      />

      <Breadcrumb
        category={t.category}
        categorySlug={t.categorySlug}
        toolName={t.h1}
        lang={locale}
      />

      {/* ---- Header ---- */}
      <header className="mb-5">
        <h1 className="text-2xl font-extrabold mb-1">⚽ {t.h1}</h1>
        <p className="text-sm text-[#8B7355] leading-relaxed">{t.subtitle}</p>
      </header>

      {/* ---- Stats strip ---- */}
      {!loading && !failed && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
          <div className="bg-white rounded-2xl border border-[#E8DCC7] p-3 text-center">
            <div className="text-lg font-extrabold text-[#0C5A46]" dir="ltr">
              {dayMatches.length}
            </div>
            <div className="text-xs text-[#8B7355]">{t.matchesCount(dayMatches.length)}</div>
          </div>
          <div className="bg-white rounded-2xl border border-[#E8DCC7] p-3 text-center">
            <div className="text-lg font-extrabold text-[#C0392B]" dir="ltr">
              {liveCount}
            </div>
            <div className="text-xs text-[#8B7355]">{t.liveCount(liveCount)}</div>
          </div>
          <div className="bg-white rounded-2xl border border-[#E8DCC7] p-3 text-center">
            <div className="text-lg font-extrabold text-[#0C5A46]" dir="ltr">
              {grouped.length}
            </div>
            <div className="text-xs text-[#8B7355]">{t.leaguesCount(grouped.length)}</div>
          </div>
        </div>
      )}

      {/* ---- Controls: day tabs + refresh ---- */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <div className="flex gap-1 bg-[#F1E9DA] rounded-xl p-1">
          {dayTabs.map((tab) => (
            <button
              key={tab.offset}
              type="button"
              onClick={() => setDayOffset(tab.offset)}
              aria-pressed={dayOffset === tab.offset}
              className={`px-3 py-1.5 rounded-lg text-sm font-bold transition ${
                dayOffset === tab.offset
                  ? "bg-[#0C5A46] text-white"
                  : "text-[#0C5A46] hover:bg-white"
              }`}
            >
              {tab.label}
              <span className="block text-[10px] font-normal opacity-80" dir="ltr">
                {tab.pretty}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => void load(true)}
          disabled={refreshing}
          className="px-4 py-2 rounded-xl text-sm font-bold bg-[#E6BE63] text-[#0C5A46] hover:brightness-95 disabled:opacity-60"
        >
          {refreshing ? `⟳ ${t.refreshing}` : `⟳ ${t.refresh}`}
        </button>

        {updatedLabel && (
          <span className="text-xs text-[#8B7355]">
            {t.updated}: <span dir="ltr">{updatedLabel}</span>
          </span>
        )}
      </div>

      {/* ---- Body states ---- */}
      {loading && (
        <div className="bg-white rounded-2xl border border-[#E8DCC7] p-8 text-center text-[#8B7355]">
          <div className="animate-pulse text-sm">{t.loading}</div>
        </div>
      )}

      {!loading && failed && (
        <div className="bg-white rounded-2xl border border-[#E8DCC7] p-8 text-center">
          <p className="font-bold text-[#C0392B] mb-1">⚠️ {t.errorTitle}</p>
          <p className="text-sm text-[#8B7355] mb-4">{t.errorHint}</p>
          <button
            type="button"
            onClick={() => void load(false)}
            className="px-4 py-2 rounded-xl text-sm font-bold bg-[#0C5A46] text-white"
          >
            {t.retry}
          </button>
        </div>
      )}

      {!loading && !failed && grouped.length === 0 && (
        <div className="bg-white rounded-2xl border border-[#E8DCC7] p-8 text-center">
          <p className="font-bold text-[#0C5A46] mb-1">📅 {t.noMatches}</p>
          <p className="text-sm text-[#8B7355]">{t.noMatchesHint}</p>
        </div>
      )}

      {/* ---- Fixtures grouped by competition ---- */}
      {!loading &&
        !failed &&
        grouped.map((group) => (
          <section key={group.slug} className="mb-5">
            <h2 className="text-base sm:text-lg font-bold text-[#0C5A46] mb-2 flex items-center gap-2">
              {group.featured && <span aria-hidden="true">🏆</span>}
              {leagueName(group.slug)}
              <span className="text-xs font-normal text-[#8B7355]" dir="ltr">
                ({group.matches.length})
              </span>
            </h2>

            <div className="space-y-2">
              {group.matches.map((m) => {
                const isLive = m.state === "in";
                const isDone = m.state === "post";
                return (
                  <div
                    key={m.id}
                    className={`bg-white rounded-2xl border p-3 sm:p-4 ${
                      isLive ? "border-[#C0392B] shadow-sm" : "border-[#E8DCC7]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Kick-off / status */}
                      <div className="shrink-0 w-14 text-center">
                        {isLive ? (
                          <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-[#C0392B] text-white animate-pulse">
                            {t.live}
                          </span>
                        ) : (
                          <span className="block text-sm font-bold text-[#0C5A46]" dir="ltr">
                            {formatTime(m.kickoff)}
                          </span>
                        )}
                        <span className="block text-[10px] text-[#8B7355]">
                          {isDone ? t.finished : isLive ? m.clock ?? "" : t.notStarted}
                        </span>
                      </div>

                      {/* Teams + score */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold truncate">{m.home.name}</span>
                          {m.home.score !== null && (
                            <span className="text-sm font-extrabold shrink-0" dir="ltr">
                              {m.home.score}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between gap-2 mt-0.5">
                          <span className="text-sm font-semibold truncate">{m.away.name}</span>
                          {m.away.score !== null && (
                            <span className="text-sm font-extrabold shrink-0" dir="ltr">
                              {m.away.score}
                            </span>
                          )}
                        </div>

                        {(m.venue || m.broadcast) && (
                          <div className="mt-1.5 text-[11px] text-[#8B7355] flex flex-wrap gap-x-3">
                            {m.venue && (
                              <span>
                                🏟️ {t.venue}: {m.venue}
                              </span>
                            )}
                            {m.broadcast && (
                              <span>
                                📺 {t.broadcast}: <span dir="ltr">{m.broadcast}</span>
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}

      {/* ---- Coverage disclosure (honest scoping) ---- */}
      <section className="mt-6 bg-[#F8F4EC] rounded-2xl border border-[#E8DCC7] p-4 sm:p-5">
        <h2 className="text-sm font-bold text-[#0C5A46] mb-1.5">ℹ️ {t.coverageHeading}</h2>
        <p className="text-xs text-[#8B7355] leading-relaxed">{t.coverageNote}</p>
        <p className="text-xs text-[#8B7355] mt-2">
          {t.source}:{" "}
          <a
            href="https://www.espn.com/soccer/"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="underline"
          >
            ESPN
          </a>
        </p>
      </section>

      <ShareButtons
        url={`https://adwatak.cloud${locale === "ar" ? "" : `/${locale}`}/tools/today-matches`}
        title={t.shareTitle}
        lang={locale}
      />

      <FAQSection faqs={FAQS[locale]} lang={locale} />

      <SEOContent lang={locale} content={SEO[locale]} slug="today-matches" />

      <RelatedTools tools={RELATED[locale]} lang={locale} />
    </div>
  );
}
