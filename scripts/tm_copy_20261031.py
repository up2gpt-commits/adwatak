#!/usr/bin/env python3
"""today-matches expansion 2026-10-31 — 93 -> 94 competitions.

Adds: ned.w.1 (Eredivisie Vrouwen, Netherlands women's top flight).
Found by the standard whole-catalogue sweep: 128 unpolled slugs probed, only 8
carried fixtures and 7 were standing policy rejections (usa.ncaa.*, eng.5,
usa.usl.1/.l1, arg.3, sco.tennents). ned.w.1 is the men's/women's-pair gap —
ned.1 and ned.2 were already polled while the women's top flight was not.

Obligation (references/football-data-sources.md):
  * src/app/lib/today-matches/leagues.ts — new LeagueDef + doc note
  * Client.tsx (1 file, byte-identical across 5 locale dirs):
       women's count word (14 -> 15), BOTH slots  — asserts at 2 per locale
       women's parenthetical insert,      BOTH slots — asserts at 2 per locale
  * src/app/lib/tool-seo/daily.ts — 93 -> 94 competition count (1x per locale x 5)

Every replacement is assertion-counted; files are written only if ALL passed.
"""
import sys

CLIENT = "src/app/en/tools/today-matches/Client.tsx"
LEAGUES = "src/app/lib/today-matches/leagues.ts"
REGISTRY = "src/app/lib/tool-seo/daily.ts"
FAILS = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        FAILS.append(f"{label}: count={n} expected={expect} :: {old[:60]!r}")
        return text
    if new in text:
        FAILS.append(f"{label}: replacement already present")
        return text
    return text.replace(old, new)


# ── 1. Client.tsx copy: women's count + parenthetical, both slots, all locales ──
EDITS = [
    ("EN", "fourteen women's competitions", "fifteen women's competitions",
     "the UEFA Women's Europa Cup)", "the UEFA Women's Europa Cup, the Netherlands' Eredivisie Vrouwen)"),
    ("AR", "\u0623\u0631\u0628\u0639 \u0639\u0634\u0631\u0629 \u0628\u0637\u0648\u0644\u0629 \u0646\u0633\u0627\u0626\u064a\u0629",
     "\u062e\u0645\u0633 \u0639\u0634\u0631\u0629 \u0628\u0637\u0648\u0644\u0629 \u0646\u0633\u0627\u0626\u064a\u0629",
     "\u0648\u0643\u0623\u0633 \u0627\u0644\u0627\u062a\u062d\u0627\u062f \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a \u0627\u0644\u0646\u0633\u0627\u0626\u064a)",
     "\u0648\u0643\u0623\u0633 \u0627\u0644\u0627\u062a\u062d\u0627\u062f \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a \u0627\u0644\u0646\u0633\u0627\u0626\u064a\u060c \u0648\u0627\u0644\u062f\u0648\u0631\u064a \u0627\u0644\u0647\u0648\u0644\u0646\u062f\u064a \u0627\u0644\u0646\u0633\u0627\u0626\u064a)"),
    ("TR", "on d\u00f6rt kad\u0131n turnuvas\u0131", "on be\u015f kad\u0131n turnuvas\u0131",
     "FIFA U-17 Kad\u0131nlar D\u00fcnya Kupas\u0131)",
     "FIFA U-17 Kad\u0131nlar D\u00fcnya Kupas\u0131, Hollanda Eredivisie Vrouwen)"),
    ("ID", "empat belas kompetisi wanita", "lima belas kompetisi wanita",
     "Piala Dunia Wanita U-17 FIFA)",
     "Piala Dunia Wanita U-17 FIFA, Eredivisie Vrouwen Belanda)"),
    ("FR", "quatorze comp\u00e9titions f\u00e9minines", "quinze comp\u00e9titions f\u00e9minines",
     "Coupe du Monde f\u00e9minine U-17 de la FIFA)",
     "Coupe du Monde f\u00e9minine U-17 de la FIFA, l'Eredivisie Vrouwen n\u00e9erlandaise)"),
]

with open(CLIENT, encoding="utf-8") as f:
    c = f.read()
for loc, cnt_old, cnt_new, a_old, a_new in EDITS:
    c = rep(c, cnt_old, cnt_new, 2, f"Client {loc} count")
    c = rep(c, a_old, a_new, 2, f"Client {loc} parenthetical")

# ── 2. FAQ registry count 93 -> 94 (5 locales) ─────────────────────────────────
COUNTS = [
    ("\u0646\u062d\u0646 \u0646\u0633\u062a\u0639\u0644\u0645 \u0639\u0646 93 \u0628\u0637\u0648\u0644\u0629",
     "\u0646\u062d\u0646 \u0646\u0633\u062a\u0639\u0644\u0645 \u0639\u0646 94 \u0628\u0637\u0648\u0644\u0629"),
    ("We poll 93 competitions", "We poll 94 competitions"),
    ("dahil 93 turnuvay\u0131 sorgular\u0131z", "dahil 94 turnuvay\u0131 sorgular\u0131z"),
    ("Kami menanyakan 93 kompetisi", "Kami menanyakan 94 kompetisi"),
    ("Nous interrogeons 93 comp\u00e9titions", "Nous interrogeons 94 comp\u00e9titions"),
]
with open(REGISTRY, encoding="utf-8") as f:
    r = f.read()
for i, (old, new) in enumerate(COUNTS):
    r = rep(r, old, new, 1, f"registry count #{i}")

# ── 3. leagues.ts — new LeagueDef after can.w.nsl + doc note ───────────────────
with open(LEAGUES, encoding="utf-8") as f:
    lg = f.read()

ANCHOR = """  {
    slug: "ned.2","""
NEW_ENTRY = """  {
    slug: "ned.w.1",
    name: {
      ar: "\u0627\u0644\u062f\u0648\u0631\u064a \u0627\u0644\u0647\u0648\u0644\u0646\u062f\u064a \u0627\u0644\u0646\u0633\u0627\u0626\u064a",
      en: "Eredivisie Vrouwen (Netherlands Women)",
      tr: "Eredivisie Vrouwen (Hollanda Kad\u0131nlar)",
      id: "Eredivisie Vrouwen (Sepak Bola Wanita Belanda)",
      fr: "Eredivisie Vrouwen (Pays-Bas f\u00e9minine)",
    },
  },
"""
lg = rep(lg, ANCHOR, NEW_ENTRY + ANCHOR, 1, "leagues ned.w.1 insert")

DOC_OLD = """ *
 * \u26a0\ufe0f Lesson: "1 fixture" is not the same as "low value" for a CUP \u2014 cups are intermittent
 * by nature. Judge a competition by what the fixture IS, never by how many there are.
 */"""
DOC_NEW = """ *
 * \u26a0\ufe0f Lesson: "1 fixture" is not the same as "low value" for a CUP \u2014 cups are intermittent
 * by nature. Judge a competition by what the fixture IS, never by how many there are.
 *
 * 2026-10-31: 94 competitions polled (was 93). Whole-catalogue sweep (220 slugs x 3 UTC
 * dates, 128 unpolled) found only EIGHT unpolled competitions carrying fixtures, and
 * seven were standing policy rejections re-confirmed by dumping and reading the fixtures:
 * `usa.ncaa.w.1` (164) / `usa.ncaa.m.1` (102) US college soccer, `eng.5` (12) 5th-tier
 * semi-pro, `usa.usl.1` (8) / `usa.usl.l1` (4) US lower tiers, `arg.3` (6) Buenos Aires
 * regional, `sco.tennents` (4) amateur cup early round (Clyde, Penicuik).
 *
 * \u2705 Added `ned.w.1` \u2014 Eredivisie Vrouwen, the Netherlands women's top flight. This is the
 * men's/women's PAIR gap (same diagnostic that found `aus.1` on 2026-10-22): `ned.1` and
 * `ned.2` were both already polled while the Dutch women's top flight was invisible. Five
 * real fixtures in-window on 2026-11-01 \u2014 Ajax vs Twente, ADO Den Haag vs Feyenoord,
 * PSV vs Heerenveen, AZ vs PEC Zwolle, Utrecht vs De Graafschap \u2014 i.e. the same clubs the
 * men's league is polled for. Women's coverage 14 -> 15.
 *
 * \u26a0\ufe0f The women's-tournament axis is fully idle right now: a 15-day probe of
 * `fifa.w.champions_cup`, `uefa.w.nations`, `caf.w.nations`, `afc.w.asian.cup`,
 * `concacaf.w.champions_cup`, `global.w.finalissima`, `concacaf.w.gold`, `fifa.w.olympics`,
 * `fifa.w.concacaf.olympicsq`, `ned.w.knvb_cup` and `eng.w.promotion.relegation` returned
 * 0 fixtures \u2014 out of season, not dead slugs. Re-probe before adding them.
 * (`fifa.wworld.u20`, `fifa.wworld`, `uefa.europa.w`, `eng.w.championship` \u2192 HTTP 400.)
 *
 * \u26a0\ufe0f Also probed across 10 days and confirmed idle as of today: `uefa.champions_qual`,
 * `uefa.europa_qual`, `concacaf.champions`, `afc.cupq`, `conmebol.america`,
 * `por.taca.portugal`, `fifa.cwc`, `global.gulf_cup`, `caf.nations`,
 * `concacaf.nations.league`, `bra.camp.paulista`, `bra.camp.carioca`, `esp.super_cup` \u2014
 * all 0 fixtures. Near-term candidates for a future pass, not additions for today.
 */"""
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
assert "fourteen women's competitions" not in c
assert "fifteen women's competitions" in c
assert lg.count('slug: "ned.w.1"') == 1
import re
print("LEAGUES slug count:", len(re.findall(r'^\s{4}slug: "', lg, re.M)))
print("OK — all assertions passed, 3 files written")
