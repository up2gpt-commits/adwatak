#!/usr/bin/env python3
"""2026-12-18: add arg.trofeo_de_la_campeones (128 competitions).

Found by the standard 3-day whole-catalogue sweep (`probe_espn_leagues.py /tmp/polled.json`):
the ONLY non-reject unpolled candidate — 1 fixture, and it is a real final inside the
3-day tab strip:

  arg.trofeo_de_la_campeones   River Plate v Belgrano (Córdoba), 2026-12-19 23:00 UTC
                               (Argentine Trofeo de Campeones — the one-off Argentine
                               trophy final between two Primera División clubs)

The other candidate was `eng.5` (9 fixtures, standing reject — English 5th tier).
The catalogue re-fetch is unchanged: 220 slugs / 94 unpolled / `mex.copa_mx` still the
only polled slug absent from the listing.

Blast radius: 127 -> 128 competitions, 381 -> 384 upstream calls. ceil(384/45) = 9 shards,
so SHARDS/DEFAULT_SHARDS need no change (max 43 jobs per shard, still under the 45 cap).

All edits are assertion-counted and NOTHING is written unless every assertion passes.
"""
import sys

LEAGUES = "src/app/lib/today-matches/leagues.ts"
CLIENT_EN = "src/app/en/(site)/tools/today-matches/Client.tsx"
CLIENT_AR = "src/app/(ar)/tools/today-matches/Client.tsx"
DAILY = "src/app/lib/tool-seo/daily.ts"
ROUTE = "src/app/api/today-matches/route.ts"

NEW_ENTRIES = '''  {
    // 2026-12-18: 128 competitions. Found by the standard 3-day whole-catalogue sweep
    // (probe_espn_leagues.py) — the only non-reject unpolled candidate. Argentine
    // Trofeo de Campeones: River Plate v Belgrano (Córdoba), 2026-12-19 23:00Z — a
    // one-off Argentine trophy final between two Primera División clubs (both already
    // covered by arg.1). It lands INSIDE the 3-day window, so it renders on ship day+1.
    slug: "arg.trofeo_de_la_campeones",
    featured: true,
    name: {
      ar: "كأس أبطال الأرجنتين (تروفييو دي كامبيونس)",
      en: "Argentine Trofeo de Campeones",
      tr: "Arjantin Trofeo de Campeones",
      id: "Trofeo de Campeones Argentina",
      fr: "Trophée des Champions argentin",
    },
  },
'''

EN_OLD = "the SheBelieves Cup with the United States, Canada, Japan and South Korea."
EN_NEW = (
    "the SheBelieves Cup with the United States, Canada, Japan and South Korea. "
    "Another addition is Argentina's Trofeo de Campeones — River Plate against Belgrano (Córdoba)."
)
AR_OLD = "وبطولة شيبليفس التي تجمع الولايات المتحدة وكندا واليابان وكوريا الجنوبية."
AR_NEW = (
    "وبطولة شيبليفس التي تجمع الولايات المتحدة وكندا واليابان وكوريا الجنوبية. "
    "كما أُضيف كأس أبطال الأرجنتين — ريفر بليت مع بلغرانو."
)

failures = []
plan = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        failures.append(f"{label}: expected {expect} occurrences, found {n}")
        return text
    return text.replace(old, new)


# ── 1. leagues.ts: insert the entry, then assert the catalogue length ──
t = open(LEAGUES, encoding="utf-8").read()
anchor = "  },\n\n];\n\n/** Fast lookup"
if t.count(anchor) != 1:
    failures.append(f"leagues.ts anchor not unique: {t.count(anchor)}")
else:
    t = t.replace(anchor, "  },\n" + NEW_ENTRIES + "\n];\n\n/** Fast lookup")
if t.count('slug: "') != 128:
    failures.append(f"leagues.ts: expected 128 slug entries, found {t.count('slug: \"')}")
plan.append((LEAGUES, t))

# ── 2. Client.tsx ×2: count in all slots + new sentence (ar/en) + stale arithmetic ──
for path in (CLIENT_EN, CLIENT_AR):
    c = open(path, encoding="utf-8").read()
    c = rep(c, EN_OLD, EN_NEW, 2, f"{path} EN sentence")
    c = rep(c, AR_OLD, AR_NEW, 2, f"{path} AR sentence")
    c = rep(c, "127", "128", 5, f"{path} count 127->128")
    # the header comment carried a stale call-count from the pre-12-16 pass: 127×3=381, not 363
    c = rep(c, "363 upstream calls", "384 upstream calls", 1, f"{path} upstream-calls comment")
    plan.append((path, c))

# ── 3. tool-seo registry: FAQ count in all 5 locale slots ──
d = open(DAILY, encoding="utf-8").read()
d = rep(d, "127", "128", 5, "tool-seo daily.ts count")
plan.append((DAILY, d))

# ── 4. route.ts: the shard-geometry comment ──
r = open(ROUTE, encoding="utf-8").read()
r = rep(
    r,
    "127 competitions × 3 dates split into 9 shards is 43 calls each.",
    "128 competitions × 3 dates split into 9 shards is 43 calls each.",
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
