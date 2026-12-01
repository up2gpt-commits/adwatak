#!/usr/bin/env python3
"""Copy refresh for today-matches, 2026-12-01: 112 -> 116 competitions.

Adds four competitions: ita.super_cup, ned.w.knvb_cup, fifa.intercontinental_cup,
fifa.w.champions_cup (two of them women's -> the women's count moves 19 -> 21).

Obligation, per football-data-sources.md:
  * coverageNote + SEO[locale][3] in Client.tsx enumerate the competitions
    (2 slots per locale; all 5 Client.tsx files are byte-identical, so edit EN then cp)
  * src/app/lib/tool-seo/daily.ts repeats the league count in its FAQ (1 per locale)

Assertion-counted: every rep() asserts its exact expected occurrence count and the
script exits BEFORE writing anything if any assertion fails (documented pitfall: a
partial batch leaves the five Client.tsx files desynchronised).
"""
import sys

CLIENT = "src/app/en/tools/today-matches/Client.tsx"
DAILY = "src/app/lib/tool-seo/daily.ts"

failures = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        failures.append(f"{label}: expected {expect} occurrences of {old[:60]!r}, found {n}")
        return text
    return text.replace(old, new)


# ── Client.tsx: league count, all 10 slots (2 per locale) ────────────────────────
AR_NEW = "وأُضيفت كأس السوبر الإيطالي وكأس هولندا للسيدات وكأس إنتركونتيننتال للأندية (بالميراس وتولوكا وماميلودي صنداونز وباريس سان جيرمان) وكأس أبطال الأندية للسيدات التي يلعب فيها الجيش الملكي المغربي. "
EN_NEW = (
    "This pass adds Italy's Supercoppa (Internazionale vs Lazio), the KNVB Cup for women, "
    "the FIFA Intercontinental Cup — Palmeiras, Toluca, Mamelodi Sundowns and Paris "
    "Saint-Germain — and the FIFA Women's Champions Cup, where Morocco's AS FAR play. "
)

with open(CLIENT, encoding="utf-8") as f:
    t = f.read()

# league count — ar/en/id/fr assert 2 (byte-identical in both slots), tr splits 1+1
t = rep(t, "112 بطولات", "116 بطولة", 2, "client AR count")
t = rep(t, "112 competitions", "116 competitions", 2, "client EN count")
t = rep(t, "112 turnuvayı", "116 turnuvayı", 1, "client TR count slotA")
t = rep(t, "112 turnuva taşır", "116 turnuva taşır", 1, "client TR count slotB")
t = rep(t, "112 kompetisi", "116 kompetisi", 2, "client ID count")
t = rep(t, "112 compétitions", "116 compétitions", 2, "client FR count")

# women's count — 19 -> 21 (two of the four additions are women's competitions)
t = rep(t, "تسع عشرة بطولة نسائية", "إحدى وعشرين بطولة نسائية", 2, "client AR womens count")
t = rep(t, "nineteen women's competitions", "twenty-one women's competitions", 2,
        "client EN womens count")

# enumeration insert — anchored on the shared sentence tail (identical in BOTH slots),
# inserted BEFORE it so the divergent disclosure tail is never touched.
AR_ANCHOR = "وتصفيات كأس العالم للسيدات — أوروبا. "
EN_ANCHOR = "plus the UEFA Women's World Cup qualifiers. "
t = rep(t, AR_ANCHOR, AR_NEW + AR_ANCHOR, 2, "client AR enum insert")
t = rep(t, EN_ANCHOR, EN_NEW + EN_ANCHOR, 2, "client EN enum insert")

if t.count("112 ") != 0 or t.count("112 بطولات"):
    leftovers = [ln for ln in t.splitlines() if "112" in ln and "116" not in ln]
    if leftovers:
        failures.append(f"client: stale 112 remains on {len(leftovers)} line(s)")

# ── daily.ts: the FAQ count claim, 1 occurrence per locale ───────────────────────
with open(DAILY, encoding="utf-8") as f:
    d = f.read()

d = rep(d, "نحن نستعلم عن 112 بطولة", "نحن نستعلم عن 116 بطولة", 1, "daily AR")
d = rep(d, "We poll 112 competitions", "We poll 116 competitions", 1, "daily EN")
d = rep(d, "112 turnuvayı sorgularız", "116 turnuvayı sorgularız", 1, "daily TR")
d = rep(d, "menanyakan 112 kompetisi", "menanyakan 116 kompetisi", 1, "daily ID")
d = rep(d, "interrogeons 112 compétitions", "interrogeons 116 compétitions", 1, "daily FR")

if failures:
    print("ABORTED — nothing written:")
    for x in failures:
        print("  ✗", x)
    sys.exit(1)

with open(CLIENT, "w", encoding="utf-8") as f:
    f.write(t)
with open(DAILY, "w", encoding="utf-8") as f:
    f.write(d)

print("ALL ASSERTIONS PASSED — written")
print("client: 116 x", t.count("116 "), "| AR new sentence x", t.count(AR_NEW.strip()[:40]),
      "| EN new sentence x", t.count(EN_NEW.strip()[:40]))
print("daily: 116 x", d.count("116"))
