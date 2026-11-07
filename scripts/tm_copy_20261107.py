#!/usr/bin/env python3
"""2026-11-07 today-matches copy refresh: add the FA Cup (eng.fa).

98 -> 99 competitions. The FA Cup first round proper is in-window with 39 real
fixtures (Leicester City at Oxford City, Sheffield Wednesday at Oldham Athletic,
Wigan at Boreham Wood, Reading at Peterborough).

Edits:
  * Client.tsx  coverageNote + SEO[locale][3]  -> 1 shared-prefix INSERT per locale
    (anchor = the byte-identical SAFF sentence ending, asserts 2x per locale)
  * src/app/lib/tool-seo/daily.ts              -> 98 -> 99 (1x per locale)

Run from the project root:  python3 scripts/tm_copy_20261107.py
"""
import sys

CLIENT = "src/app/en/tools/today-matches/Client.tsx"
DAILY = "src/app/lib/tool-seo/daily.ts"

# anchor (shared by BOTH slots, byte-identical) -> sentence to insert AFTER it
CLIENT_EDITS = {
    "en": (
        "opened by Pakistan vs India. ",
        "This pass adds the FA Cup — England's national knockout cup — whose first round "
        "includes Leicester City at Oxford City and Sheffield Wednesday at Oldham Athletic. ",
    ),
    "ar": (
        "بطولة اتحاد جنوب آسيا التي افتتحتها مواجهة باكستان والهند. ",
        "وتضيف هذه الدفعة كأس الاتحاد الإنجليزي، الكأس الوطنية الإنجليزية، "
        "وفي دورها الأول مواجهات مثل ليستر سيتي ضد أوكسفورد سيتي وشيفيلد ونزدي ضد أولدهام أثلتيك. ",
    ),
    "tr": (
        "Pakistan ile Hindistan maçıyla başlayan SAFF Şampiyonası. ",
        "Bu güncelleme İngiltere'nin ulusal eleme kupası olan FA Cup'ı ekliyor; "
        "ilk turda Leicester City-Oxford City ve Sheffield Wednesday-Oldham Athletic gibi eşleşmeler var. ",
    ),
    "id": (
        "SAFF Championship yang dibuka laga Pakistan vs India. ",
        "Pembaruan ini menambahkan Piala FA Inggris, kompetisi gugur nasional, "
        "dengan laga putaran pertama seperti Leicester City vs Oxford City dan "
        "Sheffield Wednesday vs Oldham Athletic. ",
    ),
    "fr": (
        "ouvert par Pakistan-Inde. ",
        "Cette mise à jour ajoute la FA Cup, la coupe nationale anglaise, avec des matchs "
        "du premier tour comme Leicester City à Oxford City et Sheffield Wednesday à Oldham Athletic. ",
    ),
}

DAILY_EDITS = {
    "ar": ("نحن نستعلم عن 98 بطولة", "نحن نستعلم عن 99 بطولة"),
    "en": ("We poll 98 competitions", "We poll 99 competitions"),
    "tr": ("dahil 98 turnuvayı sorgularız", "dahil 99 turnuvayı sorgularız"),
    "id": ("Kami menanyakan 98 kompetisi", "Kami menanyakan 99 kompetisi"),
    "fr": ("Nous interrogeons 98 compétitions", "Nous interrogeons 99 compétitions"),
}

failures = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        failures.append(f"{label}: expected {expect} occurrence(s), found {n}")
        return text
    return text.replace(old, new)


def main():
    t = open(CLIENT, encoding="utf-8").read()
    for loc, (anchor, sentence) in CLIENT_EDITS.items():
        # INSERT form is mandatory: old + new, never `new` alone.
        t = rep(t, anchor, anchor + sentence, 2, f"Client.tsx {loc}")
    open(CLIENT, "w", encoding="utf-8").write(t)

    d = open(DAILY, encoding="utf-8").read()
    for loc, (old, new) in DAILY_EDITS.items():
        d = rep(d, old, new, 1, f"daily.ts {loc}")
    open(DAILY, "w", encoding="utf-8").write(d)

    # post-checks read the strings back out of the files just written
    t2 = open(CLIENT, encoding="utf-8").read()
    for loc, (anchor, sentence) in CLIENT_EDITS.items():
        if t2.count(anchor + sentence) != 2:
            failures.append(f"post-check Client.tsx {loc}: inserted sentence not 2x")
    d2 = open(DAILY, encoding="utf-8").read()
    for loc, (old, new) in DAILY_EDITS.items():
        if d2.count(new) != 1 or d2.count(old) != 0:
            failures.append(f"post-check daily.ts {loc}: count claim wrong")

    if failures:
        print("FAILURES:")
        for f in failures:
            print("  -", f)
        sys.exit(1)
    print("ALL ASSERTIONS PASSED (10 Client.tsx inserts + 5 registry edits)")


if __name__ == "__main__":
    main()
