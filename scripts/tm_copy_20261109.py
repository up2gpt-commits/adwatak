#!/usr/bin/env python3
"""2026-11-09 pass: add `por.taca.portugal` (Taça de Portugal) to the copy.

Copy obligation: `coverageNote` + `SEO[locale][3]` in Client.tsx enumerate the
competition list (2 strings x 5 locales = 10 inserts) plus the 100 -> 101 count in
`src/app/lib/tool-seo/daily.ts` (5 edits, 1x each).

All 5 locale Client.tsx are byte-identical and each carries ALL FIVE locales'
strings, so this script edits ONE file (EN) and asserts every locale edit landed.
The `cp` to the other four is done separately afterwards.

Anchors: the FIFA U-17 sentence is the last sentence of each slot before the
"we do not carry the Egyptian league" disclosure, and its tail is byte-identical
in BOTH slots (coverageNote and SEO[locale][3]) — so each anchor asserts at 2.

Insert form is `old + new`, never `new` (see the 2026-11-01 pitfall). Nothing is
written unless every assertion passes.
"""
import sys

CLIENT = "src/app/en/tools/today-matches/Client.tsx"
DAILY = "src/app/lib/tool-seo/daily.ts"

CLIENT_EDITS = {
    "en": (
        "Morocco and Algeria. ",
        "This pass adds the Taça de Portugal — Portugal's national knockout cup — whose "
        "fourth round (the round of 32) includes Benfica at Torreense, Sporting CP against "
        "União da Serra, and FC Porto against Paredes. ",
    ),
    "ar": (
        "والمغرب والجزائر. ",
        "وتضيف هذه الدفعة كأس البرتغال، الكأس الوطنية البرتغالية بخروج المغلوب، حيث يشهد "
        "الدور الرابع (دور الـ32) مواجهات بنفيكا مع توريينسي وسبورتنغ لشبونة مع أونياو دا "
        "سيرا وبورتو مع باريديش. ",
    ),
    "tr": (
        "48 takım. ",
        "Bu güncelleme, Portekiz'in ulusal eleme kupası olan Taça de Portugal'ı ekliyor; "
        "dördüncü turda (son 32) Torreense-Benfica, Sporting CP-União da Serra ve "
        "Porto-Paredes eşleşmeleri var. ",
    ),
    "id": (
        "Maroko, dan Aljazair. ",
        "Pembaruan ini menambahkan Taça de Portugal — piala nasional Portugal — dengan "
        "putaran keempat (babak 32 besar) memuat Benfica di Torreense, Sporting CP "
        "melawan União da Serra, dan Porto melawan Paredes. ",
    ),
    "fr": (
        "le Maroc et l'Algérie. ",
        "Cette mise à jour ajoute la Taça de Portugal — la coupe nationale portugaise — "
        "dont le quatrième tour (les seizièmes de finale à 32 équipes) comprend Benfica à "
        "Torreense, le Sporting CP contre União da Serra et le FC Porto contre Paredes. ",
    ),
}

DAILY_EDITS = {
    "ar": ("عن 100 بطولة", "عن 101 بطولة"),
    "en": ("We poll 100 competitions", "We poll 101 competitions"),
    "tr": ("100 turnuvayı sorgularız", "101 turnuvayı sorgularız"),
    "id": ("menanyakan 100 kompetisi", "menanyakan 101 kompetisi"),
    "fr": ("interrogeons 100 compétitions", "interrogeons 101 compétitions"),
}

failures = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        failures.append(f"{label}: expected {expect} occurrence(s), found {n}")
        return text
    return text.replace(old, new)


t = open(CLIENT, encoding="utf-8").read()
for loc, (old, new) in CLIENT_EDITS.items():
    t = rep(t, old, old + new, 2, f"Client.tsx[{loc}] insert")

d = open(DAILY, encoding="utf-8").read()
for loc, (old, new) in DAILY_EDITS.items():
    d = rep(d, old, new, 1, f"daily.ts[{loc}] count")

# post-checks
for loc, (old, new) in CLIENT_EDITS.items():
    if new not in t:
        failures.append(f"Client.tsx[{loc}] post-check: inserted sentence missing")
    if t.count(old) and old not in new:
        pass
if "por.taca.portugal" not in open("src/app/lib/today-matches/leagues.ts", encoding="utf-8").read():
    failures.append("leagues.ts: por.taca.portugal missing")

if failures:
    print("ABORTED — no file written")
    for f in failures:
        print("  FAIL:", f)
    sys.exit(1)

open(CLIENT, "w", encoding="utf-8").write(t)
open(DAILY, "w", encoding="utf-8").write(d)
print("ALL ASSERTIONS PASSED — Client.tsx + daily.ts written")
print("Client.tsx inserts:", len(CLIENT_EDITS), "| daily.ts edits:", len(DAILY_EDITS))
