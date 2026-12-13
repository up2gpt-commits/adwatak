#!/usr/bin/env python3
"""2026-12-13: add esp.super_cup, bra.supercopa_do_brazil, usa.nwsl.cup (125 competitions).

Found by `probe_idle.py 60` — the 2-month window the 12-12 pass queued as the next lever
(the `bra.camp.gaucho` lesson: a competition that starts in January/February is invisible
to every December 3-day sweep). All three carry real fixtures, not placeholder shells:

  esp.super_cup           Barcelona v Atlético Madrid (02-02), Real Sociedad v Real Madrid (02-03)
  bra.supercopa_do_brazil Flamengo v Palmeiras (01-24)
  usa.nwsl.cup            Gotham FC at Kansas City Current (02-07)

Blast radius: 122 -> 125 competitions, 366 -> 375 upstream calls. ceil(375/45) = 9 shards,
so SHARDS/DEFAULT_SHARDS need no change (42 jobs per shard, still under the 45 cap).

All edits are assertion-counted and NOTHING is written unless every assertion passes.
"""
import sys

LEAGUES = "src/app/lib/today-matches/leagues.ts"
CLIENT_EN = "src/app/en/(site)/tools/today-matches/Client.tsx"
CLIENT_AR = "src/app/(ar)/tools/today-matches/Client.tsx"
DAILY = "src/app/lib/tool-seo/daily.ts"
ROUTE = "src/app/api/today-matches/route.ts"

NEW_ENTRIES = '''
  {
    // 2026-12-13: 123 competitions. Found by probe_idle.py 60 (the 2-month window).
    // Spanish Supercopa semifinals: Barcelona v Atlético Madrid (2027-02-02) and
    // Real Sociedad v Real Madrid (2027-02-03). Not reachable by a 3-day sweep in
    // December; ESPN's venue field for these rows is still a placeholder, the teams
    // and dates are real. Same class as esp.super_cup's siblings in Italy/Paraguay:
    // for a cup, judge the fixture, never the in-window count.
    // ⚠️ Renders nothing on ship day — D+51 is far outside the 3-day tab strip.
    slug: "esp.super_cup",
    featured: true,
    name: {
      ar: "كأس السوبر الإسباني",
      en: "Spanish Supercopa",
      tr: "İspanya Süper Kupası",
      id: "Piala Super Spanyol",
      fr: "Supercoupe d'Espagne",
    },
  },
  {
    // 2026-12-13: 124 competitions. probe_idle.py 60 — one real fixture,
    // Flamengo v Palmeiras on 2027-01-24 (Supercopa Rei, Brazil's season opener).
    // Two of Brazil's biggest clubs, i.e. the same audience as bra.1/bra.2 which are
    // already polled. Same precedent as par.1.supercopa and ita.super_cup:
    // a single-match cup is judged by the fixture.
    // ⚠️ Renders nothing on ship day — D+42. Expected.
    slug: "bra.supercopa_do_brazil",
    name: {
      ar: "كأس السوبر البرازيلي",
      en: "Brazilian Supercopa Rei",
      tr: "Brezilya Süper Kupası (Supercopa Rei)",
      id: "Piala Super Brasil (Supercopa Rei)",
      fr: "Supercoupe du Brésil (Supercopa Rei)",
    },
  },
  {
    // 2026-12-13: 125 competitions. probe_idle.py 60 — the NWSL Challenge Cup,
    // Gotham FC at Kansas City Current on 2027-02-07. usa.nwsl (the regular season)
    // is already polled, and the catalogue already carries women's cups
    // (ned.w.knvb_cup, fifa.w.champions_cup, eng.w.league_cup) — this closes the same
    // gap for the US women's pyramid. Real clubs, real date; no placeholders.
    // ⚠️ Renders nothing on ship day — D+56. Expected.
    slug: "usa.nwsl.cup",
    name: {
      ar: "كأس تحدي الدوري الأمريكي للسيدات",
      en: "NWSL Challenge Cup",
      tr: "NWSL Challenge Cup",
      id: "NWSL Challenge Cup",
      fr: "NWSL Challenge Cup",
    },
  },
'''

EN_OLD = "Kuwait vs Oman."
EN_NEW = (
    "Kuwait vs Oman. This pass adds Spain's Supercopa — Barcelona vs Atlético Madrid and "
    "Real Sociedad vs Real Madrid — Brazil's Supercopa Rei, where Flamengo meet Palmeiras, "
    "and the NWSL Challenge Cup, where Gotham FC visit Kansas City Current."
)
AR_OLD = "والكويت مع عُمان."
AR_NEW = (
    "والكويت مع عُمان. وأُضيفت كأس السوبر الإسباني — برشلونة مع أتلتيكو مدريد وريال سوسييداد "
    "مع ريال مدريد — وكأس السوبر البرازيلي، وفيه يلتقي فلامنغو وبالميراس، وكأس تحدي الدوري "
    "الأمريكي للسيدات، وفيه تحل غوثام إف سي ضيفة على كانساس سيتي كارنت."
)

failures = []
plan = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        failures.append(f"{label}: expected {expect} occurrences, found {n}")
        return text
    return text.replace(old, new)


# ── 1. leagues.ts: insert the three entries, then assert the catalogue length ──
t = open(LEAGUES, encoding="utf-8").read()
anchor = "  },\n\n];\n\n/** Fast lookup"
assert t.count(anchor) == 1, "leagues.ts anchor not unique"
t = t.replace(anchor, "  },\n" + NEW_ENTRIES + "\n];\n\n/** Fast lookup")
if t.count('slug: "') != 125:
    failures.append(f"leagues.ts: expected 125 slug entries, found {t.count('slug: \"')}")
plan.append((LEAGUES, t))

# ── 2. Client.tsx ×2: count in all 5 locale slots + new sentence (ar/en only) ──
for path in (CLIENT_EN, CLIENT_AR):
    c = open(path, encoding="utf-8").read()
    c = rep(c, EN_OLD, EN_NEW, 2, f"{path} EN sentence")
    c = rep(c, AR_OLD, AR_NEW, 2, f"{path} AR sentence")
    c = rep(c, "122", "125", 5, f"{path} count 122->125")
    plan.append((path, c))

# ── 3. tool-seo registry: FAQ count in all 5 locale slots ──
d = open(DAILY, encoding="utf-8").read()
d = rep(d, "122", "125", 5, "tool-seo daily.ts count")
plan.append((DAILY, d))

# ── 4. route.ts: the shard-geometry comment ──
r = open(ROUTE, encoding="utf-8").read()
r = rep(
    r,
    "122 competitions × 3 dates split into 9 shards is 41 calls each.",
    "125 competitions × 3 dates split into 9 shards is 42 calls each.",
    1,
    "route.ts shard comment",
)
plan.append((ROUTE, r))

if failures:
    print("ABORTING — no files written:")
    for f in failures:
        print("  FAIL:", f)
    sys.exit(1)

for path, text in plan:
    open(path, "w", encoding="utf-8").write(text)
    print("wrote", path)
print("ALL ASSERTIONS PASSED")
