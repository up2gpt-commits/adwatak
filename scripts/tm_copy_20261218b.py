#!/usr/bin/env python3
"""2026-12-18 (b): add uefa.w.nations (129 competitions) — the pairs lever's last find.

`probe_pairs.py 21 3` (the open lever from 12-17) completed: 108 gender pairs probed,
106 × HTTP 400, and the only two that EXIST are `uefa.w.nations` and `usa.w.1` (idle).
A wide-window probe of `uefa.w.nations` (130 days, 0 errors) returned **104 fixtures**
from 2027-03-02 (Romania at Albania, France at England, …) — the UEFA Women's Nations
League, a top-tier women's national-team competition. Added on the 10-28 rule.

Blast radius: 128 -> 129 competitions, 384 -> 387 upstream calls. ceil(387/45) = 9 shards
(43 calls each exactly) → SHARDS/DEFAULT_SHARDS need no change.

All edits are assertion-counted and NOTHING is written unless every assertion passes.
"""
import sys

LEAGUES = "src/app/lib/today-matches/leagues.ts"
CLIENT_EN = "src/app/en/(site)/tools/today-matches/Client.tsx"
CLIENT_AR = "src/app/(ar)/tools/today-matches/Client.tsx"
DAILY = "src/app/lib/tool-seo/daily.ts"
ROUTE = "src/app/api/today-matches/route.ts"

NEW_ENTRY = '''  {
    // 2026-12-18: 129 competitions. The pairs probe (probe_pairs.py 21 3, 108 gender
    // pairs, 0 UNREACHABLE) left only two slugs that exist: usa.w.1 (idle) and this.
    // A 130-day probe returned 104 fixtures from 2027-03-02 (Romania at Albania,
    // France at England, Romania at Belgium …) — the UEFA Women's Nations League.
    // ⚠️ Renders nothing on ship day — the window opens 2027-03-02 (D+74).
    slug: "uefa.w.nations",
    featured: true,
    name: {
      ar: "دوري الأمم الأوروبية للسيدات",
      en: "UEFA Women's Nations League",
      tr: "UEFA Kadınlar Uluslar Ligi",
      id: "UEFA Women's Nations League",
      fr: "Ligue des nations féminine de l'UEFA",
    },
  },
'''

EN_OLD = "Another addition is Argentina's Trofeo de Campeones — River Plate against Belgrano (Córdoba)."
EN_NEW = (
    "Another addition is Argentina's Trofeo de Campeones — River Plate against Belgrano (Córdoba). "
    "The UEFA Women's Nations League is now covered too — 104 fixtures from March 2027."
)
AR_OLD = "كما أُضيف كأس أبطال الأرجنتين — ريفر بليت مع بلغرانو."
AR_NEW = (
    "كما أُضيف كأس أبطال الأرجنتين — ريفر بليت مع بلغرانو. "
    "وأُضيفت كذلك بطولة دوري الأمم الأوروبية للسيدات — 104 مباريات من مارس 2027."
)

failures = []
plan = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        failures.append(f"{label}: expected {expect} occurrences, found {n}")
        return text
    return text.replace(old, new)


t = open(LEAGUES, encoding="utf-8").read()
anchor = "  },\n\n];\n\n/** Fast lookup"
if t.count(anchor) != 1:
    failures.append(f"leagues.ts anchor not unique: {t.count(anchor)}")
else:
    t = t.replace(anchor, "  },\n" + NEW_ENTRY + "\n];\n\n/** Fast lookup")
if t.count('slug: "') != 129:
    failures.append(f"leagues.ts: expected 129 slug entries, found {t.count('slug: \"')}")
plan.append((LEAGUES, t))

for path in (CLIENT_EN, CLIENT_AR):
    c = open(path, encoding="utf-8").read()
    c = rep(c, EN_OLD, EN_NEW, 2, f"{path} EN sentence")
    c = rep(c, AR_OLD, AR_NEW, 2, f"{path} AR sentence")
    c = rep(c, "128", "129", 5, f"{path} count 128->129")
    c = rep(c, "384 upstream calls", "387 upstream calls", 1, f"{path} upstream-calls comment")
    plan.append((path, c))

d = open(DAILY, encoding="utf-8").read()
d = rep(d, "128", "129", 5, "tool-seo daily.ts count")
plan.append((DAILY, d))

r = open(ROUTE, encoding="utf-8").read()
r = rep(
    r,
    "128 competitions × 3 dates split into 9 shards is 43 calls each.",
    "129 competitions × 3 dates split into 9 shards is 43 calls each.",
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
