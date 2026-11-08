#!/usr/bin/env python3
"""2026-11-08 pass: add `fifa.world.u17` (FIFA U-17 World Cup, Qatar 2026) to the copy.

Copy obligation: `coverageNote` + `SEO[locale][3]` in Client.tsx enumerate the
competition list (2 strings x 5 locales = 10 inserts) plus the 99 -> 100 count in
`src/app/lib/tool-seo/daily.ts` (5 edits, 1x each).

All 5 locale Client.tsx are byte-identical and each carries ALL FIVE locales'
strings, so this script edits ONE file (EN) and asserts every locale edit landed.
The `cp` to the other four is done separately afterwards.

Anchors: the FA Cup sentence is the last sentence of each slot before the
"we do not carry the Egyptian league" disclosure, and it is byte-identical in
BOTH slots (coverageNote and SEO[locale][3]) — so each anchor asserts at 2.

Insert form is `old + new`, never `new` (see the 2026-11-01 pitfall).
"""
import sys

CLIENT = "src/app/en/tools/today-matches/Client.tsx"
DAILY = "src/app/lib/tool-seo/daily.ts"

# locale -> (anchor present 2x in BOTH slots, sentence to insert right after it)
CLIENT_EDITS = {
    "en": (
        "Sheffield Wednesday at Oldham Athletic. ",
        "This pass adds the FIFA U-17 World Cup — hosted in Qatar, with eight matches "
        "a day at the Aspire Zone in Doha and 48 teams including Saudi Arabia, Qatar, "
        "Egypt, Morocco and Algeria. ",
    ),
    "ar": (
        "شيفيلد ونزدي ضد أولدهام أثلتيك. ",
        "وتضيف هذه الدفعة كأس العالم لكرة القدم تحت 17 سنة المستضاف في قطر، بثماني مباريات "
        "يوميًا في منطقة أسباير بالدوحة، وبمشاركة 48 منتخبًا بينها السعودية وقطر ومصر والمغرب "
        "والجزائر. ",
    ),
    "tr": (
        "gibi eşleşmeler var. ",
        "Bu güncelleme, Katar'ın ev sahipliği yaptığı FIFA U-17 Dünya Kupası'nı ekliyor: "
        "Doha'daki Aspire Zone'da günde sekiz maç ve Suudi Arabistan, Katar, Mısır, Fas ile "
        "Cezayir'in de aralarında bulunduğu 48 takım. ",
    ),
    "id": (
        "Sheffield Wednesday vs Oldham Athletic. ",
        "Pembaruan ini menambahkan Piala Dunia U-17 FIFA yang digelar di Qatar — delapan "
        "pertandingan sehari di Aspire Zone, Doha, dengan 48 tim termasuk Arab Saudi, Qatar, "
        "Mesir, Maroko, dan Aljazair. ",
    ),
    "fr": (
        "Sheffield Wednesday à Oldham Athletic. ",
        "Cette mise à jour ajoute la Coupe du Monde U-17 de la FIFA, organisée au Qatar — huit "
        "matchs par jour à l'Aspire Zone de Doha et 48 équipes dont l'Arabie saoudite, le Qatar, "
        "l'Égypte, le Maroc et l'Algérie. ",
    ),
}

DAILY_EDITS = {
    "ar": ("عن 99 بطولة", "عن 100 بطولة"),
    "en": ("We poll 99 competitions", "We poll 100 competitions"),
    "tr": ("99 turnuvayı sorgularız", "100 turnuvayı sorgularız"),
    "id": ("menanyakan 99 kompetisi", "menanyakan 100 kompetisi"),
    "fr": ("interrogeons 99 compétitions", "interrogeons 100 compétitions"),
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

# NEVER write a partial edit batch (a failing locale must abort before touching disk)
if failures:
    print("FAILURES (nothing written):")
    for f in failures:
        print("  -", f)
    sys.exit(1)

open(CLIENT, "w", encoding="utf-8").write(t)
open(DAILY, "w", encoding="utf-8").write(d)

# post-check: read the strings back out of the files we just wrote
t2 = open(CLIENT, encoding="utf-8").read()
for loc, (_, new) in CLIENT_EDITS.items():
    c = t2.count(new.strip())
    if c != 2:
        failures.append(f"post-check Client.tsx[{loc}]: inserted sentence found {c}x, expected 2")
d2 = open(DAILY, encoding="utf-8").read()
for loc, (_, new) in DAILY_EDITS.items():
    c = d2.count(new)
    if c != 1:
        failures.append(f"post-check daily.ts[{loc}]: '{new}' found {c}x, expected 1")
if d2.count("99 ") or d2.count(" 99 "):
    # informational only: 99 may legitimately remain in other copy
    pass

if failures:
    print("FAILURES:")
    for f in failures:
        print("  -", f)
    sys.exit(1)

print("ALL ASSERTIONS PASSED (10 Client.tsx inserts + 5 daily.ts count edits)")
