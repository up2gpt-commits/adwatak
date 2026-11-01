#!/usr/bin/env python3
"""today-matches expansion 2026-11-01 — 94 -> 97 competitions.

Adds three NATIONAL-TEAM competitions found only by widening the probe window:
`uefa.nations` (UEFA Nations League, 44 fixtures D+0..D+15), `concacaf.nations.league`
(23 fixtures) and `afc.saff.championship` (Pakistan vs India et al).

Why the standard 3-day sweep missed them: their rounds sit at D+11 (international
window), so a D-1..D+1 probe sees nothing. The reference's "confirmed idle" note for
`uefa.nations` and `concacaf.nations.league` was a snapshot of a 3/10-day window.

Rejected from the same wide probe after dumping and reading the fixtures:
  sco.challenge (16) — Scottish Challenge Cup: licensed clubs' B teams (Aberdeen B)
                       alongside 3rd/4th-tier sides; same class as eng.trophy (U21).
  club.friendly  (3) — Nordic off-season friendlies (Fredrikstad, Häcken, Ilves).

Obligation (references/football-data-sources.md): coverageNote + SEO[locale][3] in
Client.tsx (1 file, byte-identical across 5 locale dirs) plus the hardcoded count in
src/app/lib/tool-seo/daily.ts. No women's competition was added, so the women's count
phrase is untouched.

Every replacement is assertion-counted; no file is written unless ALL pass.
"""
import re
import sys

CLIENT = "src/app/en/tools/today-matches/Client.tsx"
LEAGUES = "src/app/lib/today-matches/leagues.ts"
REGISTRY = "src/app/lib/tool-seo/daily.ts"
FAILS = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        FAILS.append(f"{label}: count={n} expected={expect} :: {old[:70]!r}")
        return text
    if new in text:
        FAILS.append(f"{label}: replacement already present")
        return text
    return text.replace(old, new)


# ── 1. Client.tsx: add the 3 competitions to BOTH enumerating slots, 5 locales ──
#  (a) before the women's parenthetical — the anchor is byte-identical in both slots
#  (b) a "this pass adds ..." sentence inserted at the divergence point (the two slots
#      diverge immediately after the anchor, which is exactly why it must be anchored
#      there and not on the divergent disclosure wording)
ENUM = [
    ("EN", "fifteen women's competitions (",
     "the UEFA Nations League, the CONCACAF Nations League and the SAFF Championship, fifteen women's competitions ("),
    ("AR", "خمس عشرة بطولة نسائية (",
     "ودوري الأمم الأوروبية ودوري أمم الكونكاكاف وبطولة اتحاد جنوب آسيا (ساف)، وخمس عشرة بطولة نسائية ("),
    ("TR", "on beş kadın turnuvası (",
     "UEFA Uluslar Ligi, CONCACAF Uluslar Ligi ve SAFF Şampiyonası, on beş kadın turnuvası ("),
    ("ID", "lima belas kompetisi wanita (",
     "UEFA Nations League, CONCACAF Nations League, dan SAFF Championship, lima belas kompetisi wanita ("),
    ("FR", "quinze compétitions féminines (",
     "la Ligue des Nations de l'UEFA, la Ligue des Nations de la CONCACAF et le Championnat de la SAFF, quinze compétitions féminines ("),
]

DIVERGE = [
    ("EN",
     "so national-cup coverage now includes Scotland and Brazil. ",
     "This pass adds three national-team competitions: the UEFA Nations League — with fixtures "
     "such as Italy vs France, Spain vs England, Germany vs Netherlands and Türkiye vs Belgium — "
     "the CONCACAF Nations League, and the SAFF Championship, opened by Pakistan vs India. "),
    ("AR",
     "لتشمل تغطية الكؤوس الوطنية الآن اسكتلندا والبرازيل. ",
     "وتضيف هذه الدفعة ثلاث بطولات لمنتخبات وطنية: دوري الأمم الأوروبية، وفيه مواجهات مثل إيطاليا "
     "ضد فرنسا وإسبانيا ضد إنجلترا وألمانيا ضد هولندا وتركيا ضد بلجيكا، ودوري أمم الكونكاكاف، وبطولة "
     "اتحاد جنوب آسيا التي افتتحتها مواجهة باكستان والهند. "),
    ("TR",
     "böylece ulusal kupa kapsamı artık İskoçya ve Brezilya'yı da içeriyor. ",
     "Bu güncelleme üç milli takım turnuvası ekliyor: İtalya-Fransa, İspanya-İngiltere, "
     "Almanya-Hollanda ve Türkiye-Belçika gibi eşleşmelerin yer aldığı UEFA Uluslar Ligi, "
     "CONCACAF Uluslar Ligi ve Pakistan ile Hindistan maçıyla başlayan SAFF Şampiyonası. "),
    ("ID",
     "sehingga cakupan piala nasional kini mencakup Skotlandia dan Brasil. ",
     "Pembaruan ini menambahkan tiga kompetisi antarnegara: UEFA Nations League dengan laga "
     "seperti Italia vs Prancis, Spanyol vs Inggris, Jerman vs Belanda, dan Türkiye vs Belgia, "
     "CONCACAF Nations League, serta SAFF Championship yang dibuka laga Pakistan vs India. "),
    ("FR",
     "si bien que la couverture des coupes nationales s'étend désormais à l'Écosse et au Brésil. ",
     "Cette mise à jour ajoute trois compétitions de sélections nationales : la Ligue des Nations "
     "de l'UEFA — avec des affiches comme Italie-France, Espagne-Angleterre, Allemagne-Pays-Bas et "
     "Türkiye-Belgique — la Ligue des Nations de la CONCACAF et le Championnat de la SAFF, ouvert "
     "par Pakistan-Inde. "),
]

with open(CLIENT, encoding="utf-8") as f:
    c = f.read()
for loc, old, new in ENUM:
    c = rep(c, old, new, 2, f"Client {loc} enumeration")
for loc, old, new in DIVERGE:
    # INSERT the sentence after the shared anchor — never replace it (replacing the
    # anchor silently deletes the previous pass's sentence from both slots).
    c = rep(c, old, old + new, 2, f"Client {loc} divergence insert")

# ── 2. FAQ registry count 94 -> 97 (1x per locale) ─────────────────────────────
COUNTS = [
    ("نحن نستعلم عن 94 بطولة", "نحن نستعلم عن 97 بطولة"),
    ("We poll 94 competitions", "We poll 97 competitions"),
    ("dahil 94 turnuvayı sorgularız", "dahil 97 turnuvayı sorgularız"),
    ("Kami menanyakan 94 kompetisi", "Kami menanyakan 97 kompetisi"),
    ("Nous interrogeons 94 compétitions", "Nous interrogeons 97 compétitions"),
]
with open(REGISTRY, encoding="utf-8") as f:
    r = f.read()
for i, (old, new) in enumerate(COUNTS):
    r = rep(r, old, new, 1, f"registry count #{i}")

# ── 3. leagues.ts — three new LeagueDefs at the end of the array + doc note ────
with open(LEAGUES, encoding="utf-8") as f:
    lg = f.read()

END_ANCHOR = """      fr: "Coupe de la Reine (Copa de la Reina)",
    },
  },
];
"""
NEW_ENTRIES = """      fr: "Coupe de la Reine (Copa de la Reina)",
    },
  },
  {
    slug: "uefa.nations",
    featured: true,
    name: {
      ar: "دوري الأمم الأوروبية",
      en: "UEFA Nations League",
      tr: "UEFA Uluslar Ligi",
      id: "UEFA Nations League",
      fr: "Ligue des Nations de l'UEFA",
    },
  },
  {
    slug: "concacaf.nations.league",
    name: {
      ar: "دوري أمم الكونكاكاف",
      en: "CONCACAF Nations League",
      tr: "CONCACAF Uluslar Ligi",
      id: "CONCACAF Nations League",
      fr: "Ligue des Nations de la CONCACAF",
    },
  },
  {
    slug: "afc.saff.championship",
    name: {
      ar: "بطولة اتحاد جنوب آسيا (ساف)",
      en: "SAFF Championship (South Asia)",
      tr: "SAFF Şampiyonası (Güney Asya)",
      id: "SAFF Championship (Asia Selatan)",
      fr: "Championnat de la SAFF (Asie du Sud)",
    },
  },
];
"""
lg = rep(lg, END_ANCHOR, NEW_ENTRIES, 1, "leagues three entries")

DOC_OLD = """ * `concacaf.nations.league`, `bra.camp.paulista`, `bra.camp.carioca`, `esp.super_cup` —
 * all 0 fixtures. Near-term candidates for a future pass, not additions for today.
 */
"""
DOC_NEW = """ * `concacaf.nations.league`, `bra.camp.paulista`, `bra.camp.carioca`, `esp.super_cup` —
 * all 0 fixtures. Near-term candidates for a future pass, not additions for today.
 *
 * 2026-11-01: 97 competitions polled (was 94). The standard 3-day whole-catalogue sweep was
 * fully saturated again — 127 unpolled slugs, only SEVEN with fixtures, and all seven were
 * standing policy rejections re-confirmed by dumping their fixtures (usa.ncaa.w.1 134 /
 * usa.ncaa.m.1 63 US college, eng.5 11 5th-tier semi-pro, arg.3 11 Buenos Aires regional,
 * sco.tennents 4 amateur cup, usa.usl.1 3 / usa.usl.l1 2 US lower tiers). A 7-day sweep of
 * every unpolled cup-type slug found only `eng.trophy` (U21 academy sides). A 7-day probe of
 * all 34 constructed `X.w.1` women's slugs found NONE that exist (only `usa.w.1`, idle) —
 * the women's axis is genuinely exhausted, so no women's count change this pass.
 *
 * 🔴 THE DIAGNOSTIC: a NATIONAL-TEAM window sits ~11 days out, so a D-1..D+1 probe cannot
 * see it. Widening the standard probe to 16 days (D-1..D+15) surfaced FOUR competitions,
 * one of them the biggest single miss since this tool shipped:
 *
 *   ✅ `uefa.nations` — UEFA Nations League, 44 fixtures over 16 days: Italy vs France,
 *      Spain vs England, England vs Croatia, Germany vs Netherlands, Portugal vs Denmark,
 *      Türkiye vs Belgium. Every one of those national teams was already polled for World
 *      Cup qualifiers — the tournament itself was invisible.
 *   ✅ `concacaf.nations.league` — 23 fixtures incl. Jamaica vs Mexico, Haiti vs USA,
 *      Guatemala vs Canada. Closes the CONCACAF national-team leg (only the Central
 *      American club cup was covered).
 *   ✅ `afc.saff.championship` — Pakistan vs India, India vs Maldives, Bhutan vs Bangladesh.
 *   ❌ `sco.challenge` (16) — Scottish Challenge Cup: licensed clubs' B teams (Aberdeen B,
 *      Queen's Park at Aberdeen B) alongside 3rd/4th-tier sides, the same class as the
 *      `eng.trophy` U21-academy exclusion. Rejected.
 *   ❌ `club.friendly` (3) — Nordic off-season friendlies. Rejected.
 *
 * ⚠️ LESSON: the two previous notes (`uefa.nations`, `concacaf.nations.league` = "confirmed
 * idle") were snapshots of a 3-day and a 10-day window taken between international breaks.
 * A national-team competition is idle for ~6 weeks at a time and then carries 40+ fixtures
 * in one week, so it must be judged on a window that spans an international break. The
 * fixture dump is what settles it — the names alone (Italy vs France) are the value test.
 *
 * Measured: 97 competitions = 291 upstream calls; no CONCURRENCY change (16 still the
 * balance point; +9 calls is inside the noise).
 */
"""
lg = rep(lg, DOC_OLD, DOC_NEW, 1, "leagues doc note")

if FAILS:
    print("ABORTED — no files written:")
    for f in FAILS:
        print("  -", f)
    sys.exit(1)

with open(CLIENT, "w", encoding="utf-8") as f:
    f.write(c)
with open(REGISTRY, "w", encoding="utf-8") as f:
    f.write(r)
with open(LEAGUES, "w", encoding="utf-8") as f:
    f.write(lg)

# ── post-conditions ────────────────────────────────────────────────────────────
assert "the SAFF Championship, fifteen women's competitions (England's WSL" in c
assert "UEFA Nations League, the CONCACAF Nations League and the SAFF Championship, fifteen" in c
assert "so national-cup coverage now includes Scotland and Brazil. This pass adds three national-team" in c
assert lg.count('slug: "uefa.nations"') == 1
assert lg.count('slug: "concacaf.nations.league"') == 1
assert lg.count('slug: "afc.saff.championship"') == 1
assert "We poll 97 competitions" in r
print("LEAGUES slug count:", len(re.findall(r'^\s{4}slug: "', lg, re.M)))
print("OK — all assertions passed, 3 files written")
