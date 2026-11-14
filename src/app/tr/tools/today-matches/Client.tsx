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
}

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
      "التغطية تعتمد على البث العام لجدول ESPN. البطولات المشمولة تتضمّن دوري روشن السعودي وكأس خادم الحرمين الشريفين، ودوري أبطال أوروبا والدوري الأوروبي ودوري المؤتمر، ودوري أبطال أفريقيا وكأس الكونفدرالية الأفريقية، ودوري أبطال آسيا للنخبة ودوري أبطال آسيا 2، وتصفيات كأس العالم، وودوري الأمم الأوروبية ودوري أمم الكونكاكاف وبطولة اتحاد جنوب آسيا (ساف)، وخمس عشرة بطولة نسائية (الدوري الإنجليزي والإسباني والمكسيكي والفرنسي والأسترالي والكندي النسائي، وكأس ملكة إسبانيا، والدوري الأمريكي NWSL، وكأس الدوري الإنجليزي النسائي، وكأس العالم للسيدات تحت 17 سنة، ودوري USL سوبرليغ الأمريكي النسائي، وكأس الاتحاد الإنجليزي النسائي، والدوري الهولندي النسائي)، وكأس ليبرتادوريس وكأس السود أمريكانا في أمريكا الجنوبية، وكأس الكونكاكاف لأمريكا الوسطى وكؤوس بوليفيا وتشيلي وكولومبيا وكأس الولايات المتحدة المفتوحة، والدرجة الثانية في هولندا وفرنسا والبرازيل، والدوريات الأوروبية والأمريكية الكبرى بما فيها الكولومبي ودوريا الدرجة الثالثة والرابعة في إنجلترا. أضفنا أيضًا الدوري البلجيكي والدوري الأسترالي وجميع الدوريات الأولى في أمريكا الجنوبية العشرة (تشيلي وبيرو وباراغواي وأوروجواي والإكوادور وفنزويلا وبوليفيا) والدوري الكوستاريكي. وأضفنا الدوري الصيني الممتاز، ودوري الدرجة الثانية في اسكتلندا والمكسيك والأرجنتين، والدوريات الأولى في هندوراس والسلفادور وجواتيمالا. ويضيف هذا التحديث تسع بطولات أخرى، على رأسها أربع كؤوس وطنية كبرى: كأس رابطة المحترفين الإنجليزية (كاراباو)، وكأس ألمانيا، وكأس ملك إسبانيا، وكأس هولندا، إضافة إلى كأس إيطاليا وكأس فرنسا وكأس المكسيك. ويضيف هذا التحديث أيضًا كأس الأرجنتين، الكأس الوطنية للأندية الأرجنتينية، لتشمل تغطية الكؤوس الوطنية الآن أوروبا والمكسيك والولايات المتحدة وأمريكا الجنوبية. وتضيف هذه الدفعة الدوري الجنوب أفريقي الممتاز، أول دوري محلي أفريقي في المصدر، ودوري الدرجة الأولى الهندي (آي ليج)، لتصل التغطية المحلية الآن إلى أفريقيا وجنوب آسيا. وتضيف هذه الدفعة ثلاث بطولات أخرى: كأس رابطة اسكتلندا، وكأس البرازيل، الكأس الوطنية البرازيلية التي تضم مواجهات مثل فاسكو دا جاما ضد بالميراس، وكأس ملكة إسبانيا النسائي، لتشمل تغطية الكؤوس الوطنية الآن اسكتلندا والبرازيل. وتضيف هذه الدفعة كأس السوبر الأرجنتيني، المباراة الواحدة الفاصلة بين بطلي الأرجنتين، وفيها يواجه إستوديانتس دي لا بلاتا فريق إنديبندينتي ريفادافيا في هذه الجولة. وتضيف هذه الدفعة ثلاث بطولات لمنتخبات وطنية: دوري الأمم الأوروبية، وفيه مواجهات مثل إيطاليا ضد فرنسا وإسبانيا ضد إنجلترا وألمانيا ضد هولندا وتركيا ضد بلجيكا، ودوري أمم الكونكاكاف، وبطولة اتحاد جنوب آسيا التي افتتحتها مواجهة باكستان والهند. وتضيف هذه الدفعة كأس الاتحاد الإنجليزي، الكأس الوطنية الإنجليزية، وفي دورها الأول مواجهات مثل ليستر سيتي ضد أوكسفورد سيتي وشيفيلد ونزدي ضد أولدهام أثلتيك. وتضيف هذه الدفعة كأس العالم لكرة القدم تحت 17 سنة المستضاف في قطر، بثماني مباريات يوميًا في منطقة أسباير بالدوحة، وبمشاركة 48 منتخبًا بينها السعودية وقطر ومصر والمغرب والجزائر. وتضيف هذه الدفعة كأس البرتغال، الكأس الوطنية البرتغالية بخروج المغلوب، حيث يشهد الدور الرابع (دور الـ32) مواجهات بنفيكا مع توريينسي وسبورتنغ لشبونة مع أونياو دا سيرا وبورتو مع باريديش. وتضيف هذه الدفعة تصفيات كأس أمم أفريقيا، التي تحمل نافذة نوفمبر منها 48 مباراة بينها منتخبات مصر والمغرب وتونس والجزائر وليبيا والسودان وموريتانيا. وتضيف هذه الدفعة المباريات الدولية الودية، وهي البطولة الوحيدة التي تجمع ثمانية منتخبات عربية في جولة واحدة، بينها السعودية ضد كوريا الجنوبية وقطر ضد أستراليا والعراق ضد لبنان والأردن ضد إندونيسيا وفلسطين ضد إيران والإمارات ضد هندوراس، وتصفيات بطولة أوروبا تحت 21 سنة. الدوري المصري المحلي والدوريات العربية الأخرى بخلاف السعودي ليست متاحة في هذا المصدر، لكن الأندية المصرية والعربية تظهر عند مشاركتها في البطولات القارية.",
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
      "Coverage comes from ESPN's public fixtures feed. Included competitions: Saudi Pro League and the Saudi King's Cup, UEFA Champions League, Europa League and Conference League, CAF Champions League and the CAF Confederation Cup, AFC Champions League Elite and AFC Champions League Two, World Cup qualifiers, the UEFA Nations League, the CONCACAF Nations League and the SAFF Championship, fifteen women's competitions (England's WSL, League Cup and FA Cup, Spain's Liga F and Copa de la Reina, Liga MX Femenil, France's Première Ligue, Australia's A-League Women, Canada's Northern Super League, the NWSL, the USL Super League, the FIFA U-17 Women's World Cup, the UEFA Women's Champions League and the UEFA Women's Europa Cup, the Netherlands' Eredivisie Vrouwen), South America's Copa Libertadores and Copa Sudamericana, the CONCACAF Central American Cup, the US Open Cup, the Bolivian, Chilean and Colombian cups, the Dutch, French and Brazilian second tiers, and the major European and American leagues including the Colombian top flight and England's third and fourth tiers. We also added the Belgian Pro League, Australia's A-League Men, the Costa Rican Primera División and complete South American top-flight coverage — Chile, Peru, Paraguay, Uruguay, Ecuador, Venezuela and Bolivia join Brazil, Argentina and Colombia. We also added the Chinese Super League, the Scottish, Mexican and Argentine second tiers, and the Honduran, Salvadoran and Guatemalan top flights. This update adds nine more competitions, headlined by four major national cups — England's EFL Cup (Carabao Cup), Germany's DFB-Pokal, Spain's Copa del Rey and the KNVB Cup — alongside the Coppa Italia, the Coupe de France and Mexico's Copa MX. This pass adds the Copa Argentina — Argentina's national knockout cup — so national-cup coverage now spans Europe, Mexico, the United States and South America. This pass adds South Africa's Premiership — the first African domestic league in the feed — and India's I-League, so domestic coverage now extends to Africa and South Asia. This pass adds three more competitions: Scotland's League Cup, the Copa do Brasil — Brazil's national knockout cup, with ties including Vasco da Gama against Palmeiras — and Spain's Copa de la Reina, the Spanish women's cup, so national-cup coverage now includes Scotland and Brazil. This pass adds the Argentine Supercopa — the single-match final between Argentina's domestic champions — with Estudiantes de La Plata meeting Independiente Rivadavia in the current round. This pass adds three national-team competitions: the UEFA Nations League — with fixtures such as Italy vs France, Spain vs England, Germany vs Netherlands and Türkiye vs Belgium — the CONCACAF Nations League, and the SAFF Championship, opened by Pakistan vs India. This pass adds the FA Cup — England's national knockout cup — whose first round includes Leicester City at Oxford City and Sheffield Wednesday at Oldham Athletic. This pass adds the FIFA U-17 World Cup — hosted in Qatar, with eight matches a day at the Aspire Zone in Doha and 48 teams including Saudi Arabia, Qatar, Egypt, Morocco and Algeria. This pass adds the Taça de Portugal — Portugal's national knockout cup — whose fourth round (the round of 32) includes Benfica at Torreense, Sporting CP against União da Serra, and FC Porto against Paredes. This pass adds the Africa Cup of Nations qualifiers, whose November window carries 48 fixtures including Egypt, Morocco, Tunisia, Algeria, Libya, Sudan and Mauritania. This pass adds the international friendlies — the one competition that brings eight Arab national teams together in a single round, including Saudi Arabia vs South Korea, Qatar vs Australia, Iraq vs Lebanon, Jordan vs Indonesia, Palestine vs Iran and the UAE vs Honduras — and the UEFA European Under-21 Championship qualifiers. The domestic Egyptian Premier League and other Arab leagues beyond Saudi Arabia are not carried by this source, though Egyptian and Arab clubs do appear when they play in continental competitions.",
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
      "Veriler ESPN'in herkese açık fikstür akışından gelir. Kapsanan turnuvalar: Suudi Pro Ligi ve Suudi Kral Kupası, UEFA Şampiyonlar Ligi, Avrupa Ligi ve Konferans Ligi, CAF Şampiyonlar Ligi ve CAF Konfederasyon Kupası, AFC Şampiyonlar Ligi Elite ve AFC Şampiyonlar Ligi Two, dünya kupası elemeleri, UEFA Uluslar Ligi, CONCACAF Uluslar Ligi ve SAFF Şampiyonası, on beş kadın turnuvası (İngiltere WSL, Kadınlar Lig Kupası ve Kadınlar FA Cup, İspanya Liga F ve Copa de la Reina, Liga MX Femenil, Fransa Première Ligue, Avustralya A-League Kadınlar, Kanada Northern Super League, NWSL, USL Super League ve FIFA U-17 Kadınlar Dünya Kupası, Hollanda Eredivisie Vrouwen), Güney Amerika'nın Copa Libertadores ve Copa Sudamericana turnuvaları, CONCACAF Orta Amerika Kupası, ABD Açık Kupası ile Bolivya, Şili ve Kolombiya kupaları, Hollanda, Fransa ve Brezilya ikinci ligleri ve Kolombiya üst ligi ile İngiltere'nin üçüncü ve dördüncü kademeleri dahil büyük Avrupa ve Amerika ligleri. Ayrıca Belçika Pro Ligi, Avustralya A-League Erkekler, Kosta Rika Birinci Ligi ve Şili, Peru, Paraguay, Uruguay, Ekvador, Venezuela ile Bolivya ligleri eklendi; böylece Güney Amerika'nın on üst ligi tamamlandı. Ayrıca Çin Süper Ligi, İskoçya, Meksika ve Arjantin ikinci ligleri ile Honduras, El Salvador ve Guatemala üst ligleri eklendi. Bu güncelleme dokuz turnuva daha ekliyor: dört büyük ulusal kupa — İngiltere EFL Kupası (Carabao Cup), Almanya DFB-Pokal, İspanya Kral Kupası ve Hollanda KNVB Kupası — ile birlikte İtalya Kupası, Fransa Kupası ve Meksika Copa MX. Bu güncelleme ayrıca Arjantin'in ulusal kupa turnuvası Copa Argentina'yı ekliyor; böylece ulusal kupa kapsamı Avrupa, Meksika, ABD ve Güney Amerika'yı kapsıyor. Bu güncelleme, kaynaktaki ilk Afrika yerel ligi olan Güney Afrika Premier Ligi'ni ve Hindistan I-League'ini ekliyor; böylece yerel lig kapsamı artık Afrika ve Güney Asya'ya uzanıyor. Bu güncelleme üç turnuva daha ekliyor: İskoçya Lig Kupası, Brezilya'nın ulusal kupa turnuvası Copa do Brasil — Vasco da Gama ile Palmeiras gibi eşleşmeler dahil — ve İspanya'nın kadın kupası Copa de la Reina; böylece ulusal kupa kapsamı artık İskoçya ve Brezilya'yı da içeriyor. Bu güncelleme, Arjantin'in yerel şampiyonları arasındaki tek maçlık final olan Arjantin Süper Kupası'nı da ekliyor; bu turda Estudiantes de La Plata ile Independiente Rivadavia karşılaşıyor. Bu güncelleme üç milli takım turnuvası ekliyor: İtalya-Fransa, İspanya-İngiltere, Almanya-Hollanda ve Türkiye-Belçika gibi eşleşmelerin yer aldığı UEFA Uluslar Ligi, CONCACAF Uluslar Ligi ve Pakistan ile Hindistan maçıyla başlayan SAFF Şampiyonası. Bu güncelleme İngiltere'nin ulusal eleme kupası olan FA Cup'ı ekliyor; ilk turda Leicester City-Oxford City ve Sheffield Wednesday-Oldham Athletic gibi eşleşmeler var. Bu güncelleme, Katar'ın ev sahipliği yaptığı FIFA U-17 Dünya Kupası'nı ekliyor: Doha'daki Aspire Zone'da günde sekiz maç ve Suudi Arabistan, Katar, Mısır, Fas ile Cezayir'in de aralarında bulunduğu 48 takım. Bu güncelleme, Portekiz'in ulusal eleme kupası olan Taça de Portugal'ı ekliyor; dördüncü turda (son 32) Torreense-Benfica, Sporting CP-União da Serra ve Porto-Paredes eşleşmeleri var. Bu güncelleme, Kasım penceresinde Mısır, Fas, Tunus, Cezayir, Libya, Sudan ve Moritanya'nın da yer aldığı 48 maçlık Afrika Uluslar Kupası elemelerini ekliyor. Mısır yerel Premier Ligi ve Suudi Arabistan dışındaki diğer Arap ligleri bu kaynakta yer almıyor; ancak Mısır ve Arap kulüpleri kıta turnuvalarında oynadıklarında listede görünür.",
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
      "Data berasal dari feed jadwal publik ESPN. Kompetisi yang tercakup: Liga Pro Saudi dan Piala Raja Saudi, Liga Champions UEFA, Liga Europa dan Liga Konferensi, Liga Champions CAF dan Piala Konfederasi CAF, Liga Champions AFC Elite dan Liga Champions AFC Two, kualifikasi Piala Dunia, UEFA Nations League, CONCACAF Nations League, dan SAFF Championship, lima belas kompetisi wanita (WSL, Piala Liga Wanita, dan Piala FA Wanita Inggris, Liga F dan Copa de la Reina Spanyol, Liga MX Femenil, Première Ligue Prancis, A-League Wanita Australia, Northern Super League Kanada, NWSL, USL Super League, dan Piala Dunia Wanita U-17 FIFA, Eredivisie Vrouwen Belanda), Copa Libertadores dan Copa Sudamericana, Piala Amerika Tengah CONCACAF, Piala Terbuka Amerika Serikat serta piala Bolivia, Chile dan Kolombia, kasta kedua Belanda, Prancis dan Brasil, serta liga besar Eropa dan Amerika termasuk liga utama Kolombia dan kasta ketiga serta keempat Inggris. Kami juga menambahkan Liga Pro Belgia, A-League Putra Australia, Primera División Kosta Rika, dan melengkapi seluruh sepuluh liga utama Amerika Selatan dengan Chili, Peru, Paraguay, Uruguay, Ekuador, Venezuela, dan Bolivia. Kami juga menambahkan Liga Super Tiongkok, kasta kedua Skotlandia, Meksiko, dan Argentina, serta liga utama Honduras, El Salvador, dan Guatemala. Pembaruan ini menambahkan sembilan kompetisi lagi, dipimpin empat piala nasional besar — Piala EFL Inggris (Carabao Cup), DFB-Pokal Jerman, Copa del Rey Spanyol, dan Piala KNVB — serta Coppa Italia, Coupe de France, dan Copa MX Meksiko. Pembaruan ini juga menambahkan Copa Argentina, piala nasional Argentina, sehingga cakupan piala nasional kini mencakup Eropa, Meksiko, Amerika Serikat, dan Amerika Selatan. Pembaruan ini menambahkan Liga Premier Afrika Selatan — liga domestik Afrika pertama di sumber ini — dan I-League India, sehingga cakupan liga domestik kini menjangkau Afrika dan Asia Selatan. Pembaruan ini menambahkan tiga kompetisi lagi: Piala Liga Skotlandia, Copa do Brasil — piala nasional Brasil, dengan laga seperti Vasco da Gama melawan Palmeiras — dan Copa de la Reina, piala wanita Spanyol, sehingga cakupan piala nasional kini mencakup Skotlandia dan Brasil. Pembaruan ini juga menambahkan Piala Super Argentina — laga tunggal antara para juara domestik Argentina — dengan Estudiantes de La Plata menghadapi Independiente Rivadavia pada putaran ini. Pembaruan ini menambahkan tiga kompetisi antarnegara: UEFA Nations League dengan laga seperti Italia vs Prancis, Spanyol vs Inggris, Jerman vs Belanda, dan Türkiye vs Belgia, CONCACAF Nations League, serta SAFF Championship yang dibuka laga Pakistan vs India. Pembaruan ini menambahkan Piala FA Inggris, kompetisi gugur nasional, dengan laga putaran pertama seperti Leicester City vs Oxford City dan Sheffield Wednesday vs Oldham Athletic. Pembaruan ini menambahkan Piala Dunia U-17 FIFA yang digelar di Qatar — delapan pertandingan sehari di Aspire Zone, Doha, dengan 48 tim termasuk Arab Saudi, Qatar, Mesir, Maroko, dan Aljazair. Pembaruan ini menambahkan Taça de Portugal — piala nasional Portugal — dengan putaran keempat (babak 32 besar) memuat Benfica di Torreense, Sporting CP melawan União da Serra, dan Porto melawan Paredes. Pembaruan ini menambahkan kualifikasi Piala Afrika, yang pada jendela November memuat 48 pertandingan termasuk Mesir, Maroko, Tunisia, Aljazair, Libya, Sudan, dan Mauritania. Liga Premier Mesir (domestik) dan liga Arab lain di luar Arab Saudi tidak tersedia di sumber ini, tetapi klub Mesir dan Arab tetap muncul saat berlaga di kompetisi kontinental.",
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
      "Les données proviennent du flux public de calendrier d'ESPN. Compétitions couvertes : Saudi Pro League et Coupe du Roi d'Arabie saoudite, Ligue des Champions UEFA, Ligue Europa et Ligue Conférence, Ligue des Champions CAF et Coupe de la Confédération CAF, Ligue des Champions AFC Elite et Ligue des Champions AFC Two, éliminatoires de la Coupe du Monde, la Ligue des Nations de l'UEFA, la Ligue des Nations de la CONCACAF et le Championnat de la SAFF, quinze compétitions féminines (WSL, Coupe de la Ligue et Coupe d'Angleterre anglaises, Liga F et Copa de la Reina espagnoles, Liga MX Femenil, Première Ligue française, A-League féminine australienne, Northern Super League canadienne, NWSL, USL Super League et Coupe du Monde féminine U-17 de la FIFA, l'Eredivisie Vrouwen néerlandaise), la Copa Libertadores et la Copa Sudamericana, la Coupe d'Amérique centrale CONCACAF, l'US Open Cup ainsi que les coupes de Bolivie, du Chili et de Colombie, les deuxièmes divisions néerlandaise, française et brésilienne, et les grands championnats européens et américains, dont le championnat colombien et les troisième et quatrième divisions anglaises. Nous avons aussi ajouté la Pro League belge, l'A-League masculine australienne, la Primera División costaricienne et complété les dix championnats sud-américains de première division avec le Chili, le Pérou, le Paraguay, l'Uruguay, l'Équateur, le Venezuela et la Bolivie. Nous avons également ajouté la Super League chinoise, les deuxièmes divisions écossaise, mexicaine et argentine, ainsi que les championnats hondurien, salvadorien et guatémaltèque. Cette mise à jour ajoute neuf compétitions supplémentaires, menées par quatre grandes coupes nationales — la Coupe de la Ligue anglaise (Carabao Cup), la DFB-Pokal allemande, la Copa del Rey espagnole et la KNVB Cup néerlandaise — aux côtés de la Coppa Italia, de la Coupe de France et de la Copa MX mexicaine. Cette mise à jour ajoute également la Copa Argentina, la coupe nationale argentine, si bien que la couverture des coupes nationales s'étend désormais à l'Europe, au Mexique, aux États-Unis et à l'Amérique du Sud. Cette mise à jour ajoute la Premier League sud-africaine — le premier championnat domestique africain de la source — et l'I-League indienne, si bien que la couverture des championnats domestiques s'étend désormais à l'Afrique et à l'Asie du Sud. Cette mise à jour ajoute trois compétitions supplémentaires : la Coupe de la Ligue écossaise, la Copa do Brasil — la coupe nationale brésilienne, avec des affiches comme Vasco da Gama contre Palmeiras — et la Copa de la Reina espagnole, si bien que la couverture des coupes nationales s'étend désormais à l'Écosse et au Brésil. Cette mise à jour ajoute aussi la Supercoupe d'Argentine — le match unique entre les champions nationaux argentins — avec Estudiantes de La Plata face à Independiente Rivadavia lors de cette manche. Cette mise à jour ajoute trois compétitions de sélections nationales : la Ligue des Nations de l'UEFA — avec des affiches comme Italie-France, Espagne-Angleterre, Allemagne-Pays-Bas et Türkiye-Belgique — la Ligue des Nations de la CONCACAF et le Championnat de la SAFF, ouvert par Pakistan-Inde. Cette mise à jour ajoute la FA Cup, la coupe nationale anglaise, avec des matchs du premier tour comme Leicester City à Oxford City et Sheffield Wednesday à Oldham Athletic. Cette mise à jour ajoute la Coupe du Monde U-17 de la FIFA, organisée au Qatar — huit matchs par jour à l'Aspire Zone de Doha et 48 équipes dont l'Arabie saoudite, le Qatar, l'Égypte, le Maroc et l'Algérie. Cette mise à jour ajoute la Taça de Portugal — la coupe nationale portugaise — dont le quatrième tour (les seizièmes de finale à 32 équipes) comprend Benfica à Torreense, le Sporting CP contre União da Serra et le FC Porto contre Paredes. Cette mise à jour ajoute les éliminatoires de la Coupe d'Afrique des Nations, dont la fenêtre de novembre compte 48 matches, notamment l'Égypte, le Maroc, la Tunisie, l'Algérie, la Libye, le Soudan et la Mauritanie. Le championnat égyptien domestique et les autres ligues arabes hors Arabie Saoudite ne sont pas disponibles dans cette source, mais les clubs égyptiens et arabes apparaissent lorsqu'ils jouent en compétition continentale.",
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
    { title: "سعر الذهب والعملات اليوم", href: "/tools/gold-and-currency-prices", icon: "📈", desc: "أسعار حية محدّثة تلقائيًا" },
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
    "التغطية تشمل دوري روشن السعودي وكأس خادم الحرمين الشريفين، ودوري أبطال أوروبا والدوري الأوروبي ودوري المؤتمر، ودوري أبطال أفريقيا وكأس الكونفدرالية الأفريقية، ودوري أبطال آسيا للنخبة ودوري أبطال آسيا 2، وتصفيات كأس العالم، وودوري الأمم الأوروبية ودوري أمم الكونكاكاف وبطولة اتحاد جنوب آسيا (ساف)، وخمس عشرة بطولة نسائية (الدوري الإنجليزي والإسباني والمكسيكي والفرنسي والأسترالي والكندي النسائي، وكأس ملكة إسبانيا، والدوري الأمريكي NWSL، وكأس الدوري الإنجليزي النسائي، وكأس العالم للسيدات تحت 17 سنة، ودوري USL سوبرليغ الأمريكي النسائي، وكأس الاتحاد الإنجليزي النسائي، والدوري الهولندي النسائي)، وكأس ليبرتادوريس وكأس السود أمريكانا، وكأس الكونكاكاف لأمريكا الوسطى وكؤوس بوليفيا وتشيلي وكولومبيا وكأس الولايات المتحدة المفتوحة، والدرجة الثانية في هولندا وفرنسا والبرازيل، والدوريات الأوروبية والأمريكية الكبرى. وأضفنا الدوري البلجيكي والدوري الأسترالي، وأكملنا الدوريات الأولى في أمريكا الجنوبية العشرة بإضافة التشيلي والبيروفي والباراجواياني والأوروجواياني والإكوادوري والفنزويلي والبوليفي، مع الدوري الكوستاريكي. وأضفنا الدوري الصيني الممتاز، ودوري الدرجة الثانية في اسكتلندا والمكسيك والأرجنتين، والدوريات الأولى في هندوراس والسلفادور وجواتيمالا. ويضيف هذا التحديث تسع بطولات أخرى، على رأسها أربع كؤوس وطنية كبرى: كأس رابطة المحترفين الإنجليزية (كاراباو)، وكأس ألمانيا، وكأس ملك إسبانيا، وكأس هولندا، إضافة إلى كأس إيطاليا وكأس فرنسا وكأس المكسيك. ويضيف هذا التحديث أيضًا كأس الأرجنتين، الكأس الوطنية للأندية الأرجنتينية، لتشمل تغطية الكؤوس الوطنية الآن أوروبا والمكسيك والولايات المتحدة وأمريكا الجنوبية. وتضيف هذه الدفعة الدوري الجنوب أفريقي الممتاز، أول دوري محلي أفريقي في المصدر، ودوري الدرجة الأولى الهندي (آي ليج)، لتصل التغطية المحلية الآن إلى أفريقيا وجنوب آسيا. وتضيف هذه الدفعة ثلاث بطولات أخرى: كأس رابطة اسكتلندا، وكأس البرازيل، الكأس الوطنية البرازيلية التي تضم مواجهات مثل فاسكو دا جاما ضد بالميراس، وكأس ملكة إسبانيا النسائي، لتشمل تغطية الكؤوس الوطنية الآن اسكتلندا والبرازيل. وتضيف هذه الدفعة كأس السوبر الأرجنتيني، المباراة الواحدة الفاصلة بين بطلي الأرجنتين، وفيها يواجه إستوديانتس دي لا بلاتا فريق إنديبندينتي ريفادافيا في هذه الجولة. وتضيف هذه الدفعة ثلاث بطولات لمنتخبات وطنية: دوري الأمم الأوروبية، وفيه مواجهات مثل إيطاليا ضد فرنسا وإسبانيا ضد إنجلترا وألمانيا ضد هولندا وتركيا ضد بلجيكا، ودوري أمم الكونكاكاف، وبطولة اتحاد جنوب آسيا التي افتتحتها مواجهة باكستان والهند. وتضيف هذه الدفعة كأس الاتحاد الإنجليزي، الكأس الوطنية الإنجليزية، وفي دورها الأول مواجهات مثل ليستر سيتي ضد أوكسفورد سيتي وشيفيلد ونزدي ضد أولدهام أثلتيك. وتضيف هذه الدفعة كأس العالم لكرة القدم تحت 17 سنة المستضاف في قطر، بثماني مباريات يوميًا في منطقة أسباير بالدوحة، وبمشاركة 48 منتخبًا بينها السعودية وقطر ومصر والمغرب والجزائر. وتضيف هذه الدفعة كأس البرتغال، الكأس الوطنية البرتغالية بخروج المغلوب، حيث يشهد الدور الرابع (دور الـ32) مواجهات بنفيكا مع توريينسي وسبورتنغ لشبونة مع أونياو دا سيرا وبورتو مع باريديش. وتضيف هذه الدفعة تصفيات كأس أمم أفريقيا، التي تحمل نافذة نوفمبر منها 48 مباراة بينها منتخبات مصر والمغرب وتونس والجزائر وليبيا والسودان وموريتانيا. وتضيف هذه الدفعة المباريات الدولية الودية، وهي البطولة الوحيدة التي تجمع ثمانية منتخبات عربية في جولة واحدة، بينها السعودية ضد كوريا الجنوبية وقطر ضد أستراليا والعراق ضد لبنان والأردن ضد إندونيسيا وفلسطين ضد إيران والإمارات ضد هندوراس، وتصفيات بطولة أوروبا تحت 21 سنة. المصدر لا يشمل الدوري المصري المحلي ولا الدوريات العربية الأخرى بخلاف السعودي، ونوضّح ذلك صراحة بدلًا من ترك فراغ يبدو كخلل في الصفحة؛ لكن الأندية المصرية والعربية تظهر في الجدول عند لعبها في البطولات القارية مثل أبطال أفريقيا والكونفدرالية.",
    "الأداة مجانية بالكامل وتعمل داخل المتصفح على الجوال والكمبيوتر بدون تسجيل وبدون تحميل. اضغط «تحديث» في أي وقت للحصول على أحدث النتائج فورًا، أو اترك الصفحة مفتوحة لتعمل التحديثات التلقائية.",
  ],
  en: [
    "Searching for today's football matches is one of the most repeated daily habits for fans worldwide — you want one line that answers: who is playing, at what time, at which stadium, and what the score is right now. This page puts all of that in one place, grouped by competition and sorted by kick-off time, refreshing itself automatically every two minutes.",
    "Kick-off times are shown in your own device's timezone rather than a foreign one, because timezone mistakes are the single most common reason people miss a match. Matches in progress carry a LIVE badge with the current minute and a live-updating score, finished matches show the final result, and upcoming matches simply show the start time.",
    "Use the Yesterday / Today / Tomorrow tabs to browse the previous and next day's schedule without reloading the page — handy for catching a result you missed or planning around tomorrow's fixtures. The header shows how many matches are on the selected day, how many are live right now, and across how many competitions.",
    "Coverage includes the Saudi Pro League and the Saudi King's Cup, the UEFA Champions League, Europa League and Conference League, the CAF Champions League and the CAF Confederation Cup, the AFC Champions League Elite and AFC Champions League Two, World Cup qualifiers, the UEFA Nations League, the CONCACAF Nations League and the SAFF Championship, fifteen women's competitions (England's WSL, League Cup and FA Cup, Spain's Liga F and Copa de la Reina, Liga MX Femenil, France's Première Ligue, Australia's A-League Women, Canada's Northern Super League, the NWSL, the USL Super League, the FIFA U-17 Women's World Cup, the UEFA Women's Champions League and the UEFA Women's Europa Cup, the Netherlands' Eredivisie Vrouwen), the Copa Libertadores and Copa Sudamericana, the CONCACAF Central American Cup, the US Open Cup, the Bolivian, Chilean and Colombian cups, the Dutch, French and Brazilian second tiers, and the major European and American leagues including the Colombian top flight and England's third and fourth tiers. We also added the Belgian Pro League, Australia's A-League Men and the Costa Rican Primera División, and completed South American top-flight coverage with Chile, Peru, Paraguay, Uruguay, Ecuador, Venezuela and Bolivia — all ten CONMEBOL first divisions. We also added the Chinese Super League, the Scottish, Mexican and Argentine second tiers, and the Honduran, Salvadoran and Guatemalan top flights. This update adds nine more competitions, headlined by four major national cups — England's EFL Cup (Carabao Cup), Germany's DFB-Pokal, Spain's Copa del Rey and the KNVB Cup — alongside the Coppa Italia, the Coupe de France and Mexico's Copa MX. This pass adds the Copa Argentina — Argentina's national knockout cup — so national-cup coverage now spans Europe, Mexico, the United States and South America. This pass adds South Africa's Premiership — the first African domestic league in the feed — and India's I-League, so domestic coverage now extends to Africa and South Asia. This pass adds three more competitions: Scotland's League Cup, the Copa do Brasil — Brazil's national knockout cup, with ties including Vasco da Gama against Palmeiras — and Spain's Copa de la Reina, the Spanish women's cup, so national-cup coverage now includes Scotland and Brazil. This pass adds the Argentine Supercopa — the single-match final between Argentina's domestic champions — with Estudiantes de La Plata meeting Independiente Rivadavia in the current round. This pass adds three national-team competitions: the UEFA Nations League — with fixtures such as Italy vs France, Spain vs England, Germany vs Netherlands and Türkiye vs Belgium — the CONCACAF Nations League, and the SAFF Championship, opened by Pakistan vs India. This pass adds the FA Cup — England's national knockout cup — whose first round includes Leicester City at Oxford City and Sheffield Wednesday at Oldham Athletic. This pass adds the FIFA U-17 World Cup — hosted in Qatar, with eight matches a day at the Aspire Zone in Doha and 48 teams including Saudi Arabia, Qatar, Egypt, Morocco and Algeria. This pass adds the Taça de Portugal — Portugal's national knockout cup — whose fourth round (the round of 32) includes Benfica at Torreense, Sporting CP against União da Serra, and FC Porto against Paredes. This pass adds the Africa Cup of Nations qualifiers, whose November window carries 48 fixtures including Egypt, Morocco, Tunisia, Algeria, Libya, Sudan and Mauritania. This pass adds the international friendlies — the one competition that brings eight Arab national teams together in a single round, including Saudi Arabia vs South Korea, Qatar vs Australia, Iraq vs Lebanon, Jordan vs Indonesia, Palestine vs Iran and the UAE vs Honduras — and the UEFA European Under-21 Championship qualifiers. The feed does not carry the domestic Egyptian Premier League or other Arab leagues beyond Saudi Arabia, and we say so plainly rather than leaving a silent gap that looks like a bug — but Egyptian and Arab clubs do appear whenever they play in continental competition such as the Champions League and Confederation Cup.",
    "The tool is completely free and runs in your browser on mobile and desktop with no sign-up and nothing to download. Press Refresh at any time for the latest scores, or leave the page open and let the automatic updates run.",
  ],
  tr: [
    "Bugünün maçlarını aramak, taraftarlar için en sık tekrarlanan günlük alışkanlıklardan biridir — kim oynuyor, saat kaçta, hangi statta ve skor şu anda ne? Bu sayfa hepsini tek yerde toplar: turnuvaya göre gruplanmış, başlama saatine göre sıralanmış ve her iki dakikada bir otomatik yenilenen bir fikstür.",
    "Başlama saatleri yabancı bir saat dilimi yerine kendi cihazınızın saat diliminde gösterilir; çünkü maç kaçırmanın en yaygın nedeni saat dilimi karışıklığıdır. Devam eden maçlarda güncel dakikayla CANLI etiketi ve canlı güncellenen skor, biten maçlarda final sonucu, başlamamış maçlarda yalnızca başlama saati görünür.",
    "Dün / Bugün / Yarın sekmeleriyle önceki ve sonraki günün programına sayfayı yenilemeden bakabilirsiniz — kaçırdığınız bir sonucu yakalamak veya yarının maçlarını planlamak için pratiktir. Üst kısımda seçili gündeki maç sayısı, şu anda canlı maç sayısı ve turnuva sayısı gösterilir.",
    "Kapsam; Suudi Pro Ligi ve Suudi Kral Kupası, UEFA Şampiyonlar Ligi, Avrupa Ligi ve Konferans Ligi, CAF Şampiyonlar Ligi ve CAF Konfederasyon Kupası, AFC Şampiyonlar Ligi Elite ve AFC Şampiyonlar Ligi Two, dünya kupası elemeleri, UEFA Uluslar Ligi, CONCACAF Uluslar Ligi ve SAFF Şampiyonası, on beş kadın turnuvası (İngiltere WSL, Kadınlar Lig Kupası ve Kadınlar FA Cup, İspanya Liga F ve Copa de la Reina, Liga MX Femenil, Fransa Première Ligue, Avustralya A-League Kadınlar, Kanada Northern Super League, NWSL, USL Super League ve FIFA U-17 Kadınlar Dünya Kupası, Hollanda Eredivisie Vrouwen), Copa Libertadores ile Copa Sudamericana, CONCACAF Orta Amerika Kupası, ABD Açık Kupası ile Bolivya, Şili ve Kolombiya kupaları, Hollanda, Fransa ve Brezilya ikinci ligleri ve Kolombiya üst ligi ile İngiltere'nin üçüncü ve dördüncü kademeleri dahil büyük Avrupa ile Amerika liglerini içerir. Ayrıca Belçika Pro Ligi, Avustralya A-League Erkekler, Kosta Rika Birinci Ligi ve Şili, Peru, Paraguay, Uruguay, Ekvador, Venezuela ile Bolivya ligleri eklendi; böylece Güney Amerika'nın on üst ligi tamamlandı. Ayrıca Çin Süper Ligi, İskoçya, Meksika ve Arjantin ikinci ligleri ile Honduras, El Salvador ve Guatemala üst ligleri eklendi. Bu güncelleme dokuz turnuva daha ekliyor: dört büyük ulusal kupa — İngiltere EFL Kupası (Carabao Cup), Almanya DFB-Pokal, İspanya Kral Kupası ve Hollanda KNVB Kupası — ile birlikte İtalya Kupası, Fransa Kupası ve Meksika Copa MX. Bu güncelleme ayrıca Arjantin'in ulusal kupa turnuvası Copa Argentina'yı ekliyor; böylece ulusal kupa kapsamı Avrupa, Meksika, ABD ve Güney Amerika'yı kapsıyor. Bu güncelleme, kaynaktaki ilk Afrika yerel ligi olan Güney Afrika Premier Ligi'ni ve Hindistan I-League'ini ekliyor; böylece yerel lig kapsamı artık Afrika ve Güney Asya'ya uzanıyor. Bu güncelleme üç turnuva daha ekliyor: İskoçya Lig Kupası, Brezilya'nın ulusal kupa turnuvası Copa do Brasil — Vasco da Gama ile Palmeiras gibi eşleşmeler dahil — ve İspanya'nın kadın kupası Copa de la Reina; böylece ulusal kupa kapsamı artık İskoçya ve Brezilya'yı da içeriyor. Bu güncelleme, Arjantin'in yerel şampiyonları arasındaki tek maçlık final olan Arjantin Süper Kupası'nı da ekliyor; bu turda Estudiantes de La Plata ile Independiente Rivadavia karşılaşıyor. Bu güncelleme üç milli takım turnuvası ekliyor: İtalya-Fransa, İspanya-İngiltere, Almanya-Hollanda ve Türkiye-Belçika gibi eşleşmelerin yer aldığı UEFA Uluslar Ligi, CONCACAF Uluslar Ligi ve Pakistan ile Hindistan maçıyla başlayan SAFF Şampiyonası. Bu güncelleme İngiltere'nin ulusal eleme kupası olan FA Cup'ı ekliyor; ilk turda Leicester City-Oxford City ve Sheffield Wednesday-Oldham Athletic gibi eşleşmeler var. Bu güncelleme, Katar'ın ev sahipliği yaptığı FIFA U-17 Dünya Kupası'nı ekliyor: Doha'daki Aspire Zone'da günde sekiz maç ve Suudi Arabistan, Katar, Mısır, Fas ile Cezayir'in de aralarında bulunduğu 48 takım. Bu güncelleme, Portekiz'in ulusal eleme kupası olan Taça de Portugal'ı ekliyor; dördüncü turda (son 32) Torreense-Benfica, Sporting CP-União da Serra ve Porto-Paredes eşleşmeleri var. Bu güncelleme, Kasım penceresinde Mısır, Fas, Tunus, Cezayir, Libya, Sudan ve Moritanya'nın da yer aldığı 48 maçlık Afrika Uluslar Kupası elemelerini ekliyor. Kaynak, Mısır yerel Premier Ligi'ni ve Suudi Arabistan dışındaki diğer Arap liglerini içermez; bunu hata gibi görünen sessiz bir boşluk bırakmak yerine açıkça belirtiyoruz. Ancak Mısır ve Arap kulüpleri, Şampiyonlar Ligi ve Konfederasyon Kupası gibi kıta turnuvalarında oynadıklarında listede yer alır.",
    "Araç tamamen ücretsizdir ve mobil ile masaüstünde tarayıcıda çalışır; kayıt yok, indirilecek bir şey yok. En güncel skorlar için istediğiniz an Yenile'ye basın veya sayfayı açık bırakıp otomatik güncellemelerin çalışmasına izin verin.",
  ],
  id: [
    "Mencari pertandingan hari ini adalah salah satu kebiasaan harian yang paling sering diulang penggemar — siapa yang bertanding, jam berapa, di stadion mana, dan berapa skornya sekarang. Halaman ini menggabungkan semuanya: jadwal yang dikelompokkan per kompetisi, diurutkan berdasarkan waktu kick-off, dan diperbarui otomatis setiap dua menit.",
    "Waktu kick-off ditampilkan sesuai zona waktu perangkat Anda, bukan zona asing, karena kesalahan zona waktu adalah penyebab paling umum orang melewatkan pertandingan. Pertandingan yang berjalan diberi label LANGSUNG dengan menit berjalan dan skor yang terus diperbarui, pertandingan selesai menampilkan hasil akhir, dan pertandingan mendatang hanya menampilkan waktu mulai.",
    "Gunakan tab Kemarin / Hari ini / Besok untuk menelusuri jadwal hari sebelumnya dan berikutnya tanpa memuat ulang halaman — berguna untuk mengejar hasil yang terlewat atau merencanakan pertandingan besok. Bagian atas menampilkan jumlah pertandingan pada hari terpilih, jumlah yang sedang langsung, dan jumlah kompetisi.",
    "Cakupan meliputi Liga Pro Saudi dan Piala Raja Saudi, Liga Champions UEFA, Liga Europa dan Liga Konferensi, Liga Champions CAF dan Piala Konfederasi CAF, Liga Champions AFC Elite dan Liga Champions AFC Two, kualifikasi Piala Dunia, UEFA Nations League, CONCACAF Nations League, dan SAFF Championship, lima belas kompetisi wanita (WSL, Piala Liga Wanita, dan Piala FA Wanita Inggris, Liga F dan Copa de la Reina Spanyol, Liga MX Femenil, Première Ligue Prancis, A-League Wanita Australia, Northern Super League Kanada, NWSL, USL Super League, dan Piala Dunia Wanita U-17 FIFA, Eredivisie Vrouwen Belanda), Copa Libertadores serta Copa Sudamericana, Piala Amerika Tengah CONCACAF, Piala Terbuka Amerika Serikat serta piala Bolivia, Chile dan Kolombia, kasta kedua Belanda, Prancis dan Brasil, dan liga besar Eropa serta Amerika termasuk liga utama Kolombia dan kasta ketiga serta keempat Inggris. Kami juga menambahkan Liga Pro Belgia, A-League Putra Australia, dan Primera División Kosta Rika, serta melengkapi sepuluh liga utama Amerika Selatan dengan Chili, Peru, Paraguay, Uruguay, Ekuador, Venezuela, dan Bolivia. Kami juga menambahkan Liga Super Tiongkok, kasta kedua Skotlandia, Meksiko, dan Argentina, serta liga utama Honduras, El Salvador, dan Guatemala. Pembaruan ini menambahkan sembilan kompetisi lagi, dipimpin empat piala nasional besar — Piala EFL Inggris (Carabao Cup), DFB-Pokal Jerman, Copa del Rey Spanyol, dan Piala KNVB — serta Coppa Italia, Coupe de France, dan Copa MX Meksiko. Pembaruan ini juga menambahkan Copa Argentina, piala nasional Argentina, sehingga cakupan piala nasional kini mencakup Eropa, Meksiko, Amerika Serikat, dan Amerika Selatan. Pembaruan ini menambahkan Liga Premier Afrika Selatan — liga domestik Afrika pertama di sumber ini — dan I-League India, sehingga cakupan liga domestik kini menjangkau Afrika dan Asia Selatan. Pembaruan ini menambahkan tiga kompetisi lagi: Piala Liga Skotlandia, Copa do Brasil — piala nasional Brasil, dengan laga seperti Vasco da Gama melawan Palmeiras — dan Copa de la Reina, piala wanita Spanyol, sehingga cakupan piala nasional kini mencakup Skotlandia dan Brasil. Pembaruan ini juga menambahkan Piala Super Argentina — laga tunggal antara para juara domestik Argentina — dengan Estudiantes de La Plata menghadapi Independiente Rivadavia pada putaran ini. Pembaruan ini menambahkan tiga kompetisi antarnegara: UEFA Nations League dengan laga seperti Italia vs Prancis, Spanyol vs Inggris, Jerman vs Belanda, dan Türkiye vs Belgia, CONCACAF Nations League, serta SAFF Championship yang dibuka laga Pakistan vs India. Pembaruan ini menambahkan Piala FA Inggris, kompetisi gugur nasional, dengan laga putaran pertama seperti Leicester City vs Oxford City dan Sheffield Wednesday vs Oldham Athletic. Pembaruan ini menambahkan Piala Dunia U-17 FIFA yang digelar di Qatar — delapan pertandingan sehari di Aspire Zone, Doha, dengan 48 tim termasuk Arab Saudi, Qatar, Mesir, Maroko, dan Aljazair. Pembaruan ini menambahkan Taça de Portugal — piala nasional Portugal — dengan putaran keempat (babak 32 besar) memuat Benfica di Torreense, Sporting CP melawan União da Serra, dan Porto melawan Paredes. Pembaruan ini menambahkan kualifikasi Piala Afrika, yang pada jendela November memuat 48 pertandingan termasuk Mesir, Maroko, Tunisia, Aljazair, Libya, Sudan, dan Mauritania. Sumber ini tidak memuat Liga Premier Mesir (domestik) maupun liga Arab lain di luar Arab Saudi, dan kami menyatakannya secara terbuka daripada meninggalkan celah yang tampak seperti kesalahan. Namun klub Mesir dan Arab tetap muncul setiap kali bermain di kompetisi kontinental seperti Liga Champions dan Piala Konfederasi.",
    "Alat ini sepenuhnya gratis dan berjalan di browser pada ponsel maupun desktop, tanpa pendaftaran dan tanpa unduhan. Tekan Perbarui kapan saja untuk skor terbaru, atau biarkan halaman terbuka agar pembaruan otomatis berjalan.",
  ],
  fr: [
    "Rechercher les matchs du jour est l'une des habitudes quotidiennes les plus répétées des supporters : qui joue, à quelle heure, dans quel stade et quel est le score maintenant. Cette page réunit tout cela : un programme groupé par compétition, trié par heure de coup d'envoi et actualisé automatiquement toutes les deux minutes.",
    "Les heures de coup d'envoi sont affichées dans le fuseau horaire de votre appareil et non dans un fuseau étranger, car les erreurs de fuseau horaire sont la première cause de matchs manqués. Les matchs en cours portent un badge EN DIRECT avec la minute actuelle et un score mis à jour en continu, les matchs terminés affichent le résultat final, et les matchs à venir montrent seulement l'heure de début.",
    "Les onglets Hier / Aujourd'hui / Demain permettent de parcourir le programme de la veille et du lendemain sans recharger la page — pratique pour rattraper un résultat manqué ou préparer les matchs du lendemain. L'en-tête indique le nombre de matchs du jour sélectionné, combien sont en direct et sur combien de compétitions.",
    "La couverture comprend la Saudi Pro League et la Coupe du Roi d'Arabie saoudite, la Ligue des Champions UEFA, la Ligue Europa et la Ligue Conférence, la Ligue des Champions CAF et la Coupe de la Confédération CAF, la Ligue des Champions AFC Elite et la Ligue des Champions AFC Two, les éliminatoires de la Coupe du Monde, la Ligue des Nations de l'UEFA, la Ligue des Nations de la CONCACAF et le Championnat de la SAFF, quinze compétitions féminines (WSL, Coupe de la Ligue et Coupe d'Angleterre anglaises, Liga F et Copa de la Reina espagnoles, Liga MX Femenil, Première Ligue française, A-League féminine australienne, Northern Super League canadienne, NWSL, USL Super League et Coupe du Monde féminine U-17 de la FIFA, l'Eredivisie Vrouwen néerlandaise), la Copa Libertadores et la Copa Sudamericana, la Coupe d'Amérique centrale CONCACAF, l'US Open Cup ainsi que les coupes de Bolivie, du Chili et de Colombie, les deuxièmes divisions néerlandaise, française et brésilienne, ainsi que les grands championnats européens et américains, dont le championnat colombien et les troisième et quatrième divisions anglaises. Nous avons aussi ajouté la Pro League belge, l'A-League masculine australienne et la Primera División costaricienne, et complété la couverture des dix championnats sud-américains de première division (Chili, Pérou, Paraguay, Uruguay, Équateur, Venezuela, Bolivie). Nous avons également ajouté la Super League chinoise, les deuxièmes divisions écossaise, mexicaine et argentine, ainsi que les championnats hondurien, salvadorien et guatémaltèque. Cette mise à jour ajoute neuf compétitions supplémentaires, menées par quatre grandes coupes nationales — la Coupe de la Ligue anglaise (Carabao Cup), la DFB-Pokal allemande, la Copa del Rey espagnole et la KNVB Cup néerlandaise — aux côtés de la Coppa Italia, de la Coupe de France et de la Copa MX mexicaine. Cette mise à jour ajoute également la Copa Argentina, la coupe nationale argentine, si bien que la couverture des coupes nationales s'étend désormais à l'Europe, au Mexique, aux États-Unis et à l'Amérique du Sud. Cette mise à jour ajoute la Premier League sud-africaine — le premier championnat domestique africain de la source — et l'I-League indienne, si bien que la couverture des championnats domestiques s'étend désormais à l'Afrique et à l'Asie du Sud. Cette mise à jour ajoute trois compétitions supplémentaires : la Coupe de la Ligue écossaise, la Copa do Brasil — la coupe nationale brésilienne, avec des affiches comme Vasco da Gama contre Palmeiras — et la Copa de la Reina espagnole, si bien que la couverture des coupes nationales s'étend désormais à l'Écosse et au Brésil. Cette mise à jour ajoute aussi la Supercoupe d'Argentine — le match unique entre les champions nationaux argentins — avec Estudiantes de La Plata face à Independiente Rivadavia lors de cette manche. Cette mise à jour ajoute trois compétitions de sélections nationales : la Ligue des Nations de l'UEFA — avec des affiches comme Italie-France, Espagne-Angleterre, Allemagne-Pays-Bas et Türkiye-Belgique — la Ligue des Nations de la CONCACAF et le Championnat de la SAFF, ouvert par Pakistan-Inde. Cette mise à jour ajoute la FA Cup, la coupe nationale anglaise, avec des matchs du premier tour comme Leicester City à Oxford City et Sheffield Wednesday à Oldham Athletic. Cette mise à jour ajoute la Coupe du Monde U-17 de la FIFA, organisée au Qatar — huit matchs par jour à l'Aspire Zone de Doha et 48 équipes dont l'Arabie saoudite, le Qatar, l'Égypte, le Maroc et l'Algérie. Cette mise à jour ajoute la Taça de Portugal — la coupe nationale portugaise — dont le quatrième tour (les seizièmes de finale à 32 équipes) comprend Benfica à Torreense, le Sporting CP contre União da Serra et le FC Porto contre Paredes. Cette mise à jour ajoute les éliminatoires de la Coupe d'Afrique des Nations, dont la fenêtre de novembre compte 48 matches, notamment l'Égypte, le Maroc, la Tunisie, l'Algérie, la Libye, le Soudan et la Mauritanie. La source ne couvre pas le championnat égyptien domestique ni les autres ligues arabes hors Arabie Saoudite, et nous le précisons clairement plutôt que de laisser un vide qui ressemble à un bug. Les clubs égyptiens et arabes apparaissent toutefois dès qu'ils jouent en compétition continentale, comme la Ligue des Champions et la Coupe de la Confédération.",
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

function formatDayLabel(d: Date): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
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
      const res = await fetch("/api/today-matches", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as ApiPayload;
      setData(json);
      setFailed(false);
      if (json.updatedAt) setUpdatedAt(json.updatedAt);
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
