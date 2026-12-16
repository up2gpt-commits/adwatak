#!/usr/bin/env python3
"""2026-12-16: add conmebol.recopa and fifa.shebelieves (127 competitions).

Found by `probe_idle.py 90` — the 3-month window the 12-13 pass queued as the next lever.
Both carry real fixtures (no placeholders), all in February 2027:

  conmebol.recopa   Boca Juniors v Palmeiras (2027-02-17) + return leg (2027-02-24)
  fifa.shebelieves  SheBelieves Cup: USA, Canada, Japan, South Korea (Feb 28 - Mar 6 2027)

Everything else (3-day whole-catalogue sweep, 10-day cup probe, 21-day non-cup probe)
was saturated: the only other in-window hits were standing rejects (eng.5, eng.trophy)
and bol.ply.rel (a two-leg Bolivian promotion/relegation play-off between Mineros
Potosí and ABB — low-value minor, rejected).

Blast radius: 125 -> 127 competitions, 375 -> 381 upstream calls. ceil(381/45) = 9 shards,
so SHARDS/DEFAULT_SHARDS need no change (43 jobs per shard, still under the 45 cap).

All edits are assertion-counted and NOTHING is written unless every assertion passes.
"""
import sys

LEAGUES = "src/app/lib/today-matches/leagues.ts"
CLIENT_EN = "src/app/en/(site)/tools/today-matches/Client.tsx"
CLIENT_AR = "src/app/(ar)/tools/today-matches/Client.tsx"
DAILY = "src/app/lib/tool-seo/daily.ts"
ROUTE = "src/app/api/today-matches/route.ts"

NEW_ENTRIES = '''  {
    // 2026-12-16: 126 competitions. Found by probe_idle.py 90 (the 3-month window).
    // CONMEBOL Recopa Sudamericana (the continental super cup): Boca Juniors v Palmeiras
    // on 2027-02-17 and the return leg on 2027-02-24. Two of South America's biggest
    // clubs — the same audience as conmebol.libertadores / conmebol.sudamericana which
    // are already polled. Judge a two-legged cup by the fixture, not the count.
    // ⚠️ Renders nothing on ship day — D+63 is far outside the 3-day tab strip.
    slug: "conmebol.recopa",
    featured: true,
    name: {
      ar: "ريكوبا سودأمريكانا (كأس السوبر القاري)",
      en: "CONMEBOL Recopa Sudamericana",
      tr: "CONMEBOL Recopa Sudamericana",
      id: "CONMEBOL Recopa Sudamericana",
      fr: "CONMEBOL Recopa Sudamericana",
    },
  },
  {
    // 2026-12-16: 127 competitions. probe_idle.py 90 — the SheBelieves Cup
    // (United States, Canada, Japan, South Korea; 2027-02-28..2027-03-06).
    // A women's national-team tournament with four recognised sides; the women's
    // axis has been the cheapest win on every expansion pass.
    // ⚠️ Renders nothing on ship day — D+74. Expected.
    slug: "fifa.shebelieves",
    name: {
      ar: "بطولة شيبليفس الدولية للسيدات",
      en: "SheBelieves Cup",
      tr: "SheBelieves Kupası",
      id: "Piala SheBelieves",
      fr: "SheBelieves Cup",
    },
  },
'''

EN_OLD = "where Gotham FC visit Kansas City Current."
EN_NEW = (
    "where Gotham FC visit Kansas City Current. This pass also adds the Recopa "
    "Sudamericana — Boca Juniors against Palmeiras — and the SheBelieves Cup with "
    "the United States, Canada, Japan and South Korea."
)
AR_OLD = "وفيه تحل غوثام إف سي ضيفة على كانساس سيتي كارنت."
AR_NEW = (
    "وفيه تحل غوثام إف سي ضيفة على كانساس سيتي كارنت. كما أُضيفت ريكوبا سودأمريكانا — "
    "بوكا جونيورز مع بالميراس — وبطولة شيبليفس التي تجمع الولايات المتحدة وكندا واليابان "
    "وكوريا الجنوبية."
)

failures = []
plan = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        failures.append(f"{label}: expected {expect} occurrences, found {n}")
        return text
    return text.replace(old, new)


# ── 1. leagues.ts: insert the two entries, then assert the catalogue length ──
t = open(LEAGUES, encoding="utf-8").read()
anchor = "  },\n\n];\n\n/** Fast lookup"
if t.count(anchor) != 1:
    failures.append(f"leagues.ts anchor not unique: {t.count(anchor)}")
else:
    t = t.replace(anchor, "  },\n" + NEW_ENTRIES + "\n];\n\n/** Fast lookup")
if t.count('slug: "') != 127:
    failures.append(f"leagues.ts: expected 127 slug entries, found {t.count('slug: \"')}")
plan.append((LEAGUES, t))

# ── 2. Client.tsx ×2: count in all slots + new sentence (ar/en) ──
for path in (CLIENT_EN, CLIENT_AR):
    c = open(path, encoding="utf-8").read()
    c = rep(c, EN_OLD, EN_NEW, 2, f"{path} EN sentence")
    c = rep(c, AR_OLD, AR_NEW, 2, f"{path} AR sentence")
    c = rep(c, "125", "127", 5, f"{path} count 125->127")
    plan.append((path, c))

# ── 3. tool-seo registry: FAQ count in all 5 locale slots ──
d = open(DAILY, encoding="utf-8").read()
d = rep(d, "125", "127", 5, "tool-seo daily.ts count")
plan.append((DAILY, d))

# ── 4. route.ts: the shard-geometry comment ──
r = open(ROUTE, encoding="utf-8").read()
r = rep(
    r,
    "125 competitions × 3 dates split into 9 shards is 42 calls each.",
    "127 competitions × 3 dates split into 9 shards is 43 calls each.",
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
