#!/usr/bin/env python3
"""2026-11-10 copy pass — add CAF Africa Cup of Nations qualifiers (caf.nations_qual).

Adds ONE sentence to both enumerating slots (coverageNote + SEO[locale][3]) in the
byte-identical unified Client.tsx, and bumps the polled-competition count 101 -> 102 in
src/app/lib/tool-seo/daily.ts.

Anchor: the Taça de Portugal sentence end, which is byte-identical in BOTH slots, so a
single INSERT (old + new, never replace) asserts at 2 per locale.

⚠️ Failure-before-write: nothing is written unless every assertion passes.
"""
import hashlib, sys

CLIENT = "src/app/en/tools/today-matches/Client.tsx"
DAILY = "src/app/lib/tool-seo/daily.ts"
OTHERS = [
    "src/app/(ar)/tools/today-matches/Client.tsx",
    "src/app/tr/tools/today-matches/Client.tsx",
    "src/app/id/tools/today-matches/Client.tsx",
    "src/app/fr/tools/today-matches/Client.tsx",
]

# locale -> (anchor, new_sentence)
INSERTS = {
    "ar": (
        "وبورتو مع باريديش. ",
        "وتضيف هذه الدفعة تصفيات كأس أمم أفريقيا، التي تحمل نافذة نوفمبر منها 48 مباراة بينها منتخبات مصر والمغرب وتونس والجزائر وليبيا والسودان وموريتانيا. ",
    ),
    "en": (
        "and FC Porto against Paredes. ",
        "This pass adds the Africa Cup of Nations qualifiers, whose November window carries 48 fixtures including Egypt, Morocco, Tunisia, Algeria, Libya, Sudan and Mauritania. ",
    ),
    "tr": (
        "Porto-Paredes eşleşmeleri var. ",
        "Bu güncelleme, Kasım penceresinde Mısır, Fas, Tunus, Cezayir, Libya, Sudan ve Moritanya'nın da yer aldığı 48 maçlık Afrika Uluslar Kupası elemelerini ekliyor. ",
    ),
    "id": (
        "Porto melawan Paredes. ",
        "Pembaruan ini menambahkan kualifikasi Piala Afrika, yang pada jendela November memuat 48 pertandingan termasuk Mesir, Maroko, Tunisia, Aljazair, Libya, Sudan, dan Mauritania. ",
    ),
    "fr": (
        "le FC Porto contre Paredes. ",
        "Cette mise à jour ajoute les éliminatoires de la Coupe d'Afrique des Nations, dont la fenêtre de novembre compte 48 matches, notamment l'Égypte, le Maroc, la Tunisie, l'Algérie, la Libye, le Soudan et la Mauritanie. ",
    ),
}

COUNTS = {
    "ar": ("101 بطولة", "102 بطولة"),
    "en": ("101 competitions", "102 competitions"),
    "tr": ("101 turnuvayı", "102 turnuvayı"),
    "id": ("101 kompetisi", "102 kompetisi"),
    "fr": ("101 compétitions", "102 compétitions"),
}

failures = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        failures.append(f"{label}: expected {expect} of {old!r}, found {n}")
        return text
    return text.replace(old, new)


# ---------- Client.tsx (one shared file, all 5 locales' strings inside) ----------
t = open(CLIENT, encoding="utf-8").read()
for loc, (anchor, sentence) in INSERTS.items():
    t = rep(t, anchor, anchor + sentence, 2, f"Client.tsx {loc} insert")

# ---------- registry count claim ----------
d = open(DAILY, encoding="utf-8").read()
for loc, (old, new) in COUNTS.items():
    d = rep(d, old, new, 1, f"daily.ts {loc} count")

if failures:
    print("ABORTED — no files written:")
    for f in failures:
        print("  ❌", f)
    sys.exit(1)

open(CLIENT, "w", encoding="utf-8").write(t)
for p in OTHERS:
    open(p, "w", encoding="utf-8").write(t)
open(DAILY, "w", encoding="utf-8").write(d)

# ---------- post-checks (read back what was written) ----------
back = open(CLIENT, encoding="utf-8").read()
for loc, (anchor, sentence) in INSERTS.items():
    n = back.count(sentence)
    ok = "OK " if n == 2 else "FAIL"
    print(f"{ok} {loc}: new sentence x{n}")
    if n != 2:
        failures.append(f"post-check {loc}: {n}")

hashes = {p: hashlib.md5(open(p, "rb").read()).hexdigest() for p in [CLIENT] + OTHERS}
uniq = set(hashes.values())
print("md5:", list(uniq))
if len(uniq) != 1:
    failures.append(f"Client.tsx md5 not identical: {hashes}")

dback = open(DAILY, encoding="utf-8").read()
for loc, (old, new) in COUNTS.items():
    n = dback.count(new)
    ok = "OK " if n == 1 else "FAIL"
    print(f"{ok} daily.ts {loc}: {new!r} x{n}")
    if n != 1:
        failures.append(f"post-check daily.ts {loc}: {n}")

print("ALL ASSERTIONS PASSED" if not failures else f"FAILURES: {failures}")
sys.exit(0 if not failures else 1)
