#!/usr/bin/env python3
"""2026-11-14 today-matches copy pass: add `fifa.friendly` + `uefa.euro_u21_qual` (102 -> 104).

Copy obligation:
  - coverageNote + SEO[locale][3] in Client.tsx  (AR and EN; tr/id/fr are retired 301 locales)
  - the hardcoded league count in src/app/lib/tool-seo/daily.ts (all 5 slots, trivial replace)

Anchors are the shared tail of the CAF-qualifier sentence, which is byte-identical in BOTH
slots of the same locale, so each insert legitimately asserts at 2 (insert form: old + new).
"""
import sys

CLIENT = "src/app/en/tools/today-matches/Client.tsx"
DAILY = "src/app/lib/tool-seo/daily.ts"
failures = []


def rep(t, old, new, expect, label):
    n = t.count(old)
    if n != expect:
        failures.append(f"{label}: expected {expect} occurrences of {old!r}, found {n}")
        return t
    return t.replace(old, new)


AR_NEW = (
    "وتضيف هذه الدفعة المباريات الدولية الودية، وهي البطولة الوحيدة التي تجمع ثمانية منتخبات عربية "
    "في جولة واحدة، بينها السعودية ضد كوريا الجنوبية وقطر ضد أستراليا والعراق ضد لبنان والأردن ضد "
    "إندونيسيا وفلسطين ضد إيران والإمارات ضد هندوراس، وتصفيات بطولة أوروبا تحت 21 سنة. "
)
EN_NEW = (
    "This pass adds the international friendlies — the one competition that brings eight Arab "
    "national teams together in a single round, including Saudi Arabia vs South Korea, Qatar vs "
    "Australia, Iraq vs Lebanon, Jordan vs Indonesia, Palestine vs Iran and the UAE vs Honduras — "
    "and the UEFA European Under-21 Championship qualifiers. "
)

t = open(CLIENT, encoding="utf-8").read()

# ---- Client.tsx: insert BEFORE the divergent disclosure tail -------------------
t = rep(t, "وموريتانيا. ", "وموريتانيا. " + AR_NEW, 2, "Client AR")
t = rep(t, "and Mauritania. ", "and Mauritania. " + EN_NEW, 2, "Client EN")

# ---- registry count claim ----------------------------------------------------
d = open(DAILY, encoding="utf-8").read()
d0 = d
d = d.replace("102 بطولة", "104 بطولة", 1)
d = d.replace("We poll 102 competitions", "We poll 104 competitions", 1)
d = d.replace("102 turnuvayı", "104 turnuvayı", 1)
d = d.replace("102 kompetisi", "104 kompetisi", 1)
d = d.replace("102 compétitions", "104 compétitions", 1)
if d == d0:
    failures.append("daily.ts: no count replacement landed")

if failures:
    print("FAILURES — nothing written:")
    for f in failures:
        print("  -", f)
    sys.exit(1)

open(CLIENT, "w", encoding="utf-8").write(t)
open(DAILY, "w", encoding="utf-8").write(d)
print("Client.tsx + daily.ts written")

# ---- post-checks read back out of the files just written ---------------------
t2 = open(CLIENT, encoding="utf-8").read()
d2 = open(DAILY, encoding="utf-8").read()
checks = [
    ("AR sentence", t2.count("المباريات الدولية الودية، وهي البطولة الوحيدة") == 2),
    ("EN sentence", t2.count("the one competition that brings eight Arab") == 2),
    ("AR 104 claim", d2.count("104 بطولة") == 1),
    ("EN 104 claim", d2.count("We poll 104 competitions") == 1),
]
bad = [n for n, ok in checks if not ok]
for n, ok in checks:
    print(("PASS " if ok else "FAIL ") + n)
if bad:
    sys.exit(1)
print("ALL ASSERTIONS PASSED")
