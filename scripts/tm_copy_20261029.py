#!/usr/bin/env python3
"""2026-10-29 coverage-copy refresh for today-matches: 88 -> 90 competitions.

Adds rsa.1 (South African Premiership) and ind.2 (I-League) to the disclosure copy.

Two slots per locale in Client.tsx:
  slot A = coverageNote (user-facing "what we cover" note)
  slot B = SEO[locale][3] (the Usage Guide paragraph)

The *shared* anchor is the tail of the previous pass's sentence ("... South America."),
which IS byte-identical in both slots -> asserts at 2. The sentences that FOLLOW it
diverge per slot, so we insert BEFORE them and never touch them (1+1 rule avoided
entirely by anchoring on the shared prefix only).

Plus tool-seo/daily.ts holds a hardcoded league count: 88 -> 90, 5 locales, 1x each.

Every replacement asserts its exact occurrence count. Silent 0-match or double-match
on multilingual prose aborts the run instead of half-shipping a lie.
"""
import sys, pathlib

ROOT = pathlib.Path("/home/ops123/adwatak")
CLIENT = ROOT / "src/app/en/tools/today-matches/Client.tsx"
DAILY = ROOT / "src/app/lib/tool-seo/daily.ts"

fails = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        fails.append(f"[{label}] expected {expect} got {n}: {old[:80]!r}")
        return text
    return text.replace(old, new)


# ---------------------------------------------------------------- Client.tsx
t = CLIENT.read_text(encoding="utf-8")

# (shared anchor ending the previous pass's sentence, appended sentence)
SLOTS = [
    (
        "so national-cup coverage now spans Europe, Mexico, the United States and South America. ",
        "This pass adds South Africa's Premiership — the first African domestic league in the "
        "feed — and India's I-League, so domestic coverage now extends to Africa and South Asia. ",
        "EN",
    ),
    (
        "لتشمل تغطية الكؤوس الوطنية الآن أوروبا والمكسيك والولايات المتحدة وأمريكا الجنوبية. ",
        "وتضيف هذه الدفعة الدوري الجنوب أفريقي الممتاز، أول دوري محلي أفريقي في المصدر، "
        "ودوري الدرجة الأولى الهندي (آي ليج)، لتصل التغطية المحلية الآن إلى أفريقيا وجنوب آسيا. ",
        "AR",
    ),
    (
        "böylece ulusal kupa kapsamı Avrupa, Meksika, ABD ve Güney Amerika'yı kapsıyor. ",
        "Bu güncelleme, kaynaktaki ilk Afrika yerel ligi olan Güney Afrika Premier Ligi'ni ve "
        "Hindistan I-League'ini ekliyor; böylece yerel lig kapsamı artık Afrika ve Güney Asya'ya "
        "uzanıyor. ",
        "TR",
    ),
    (
        "sehingga cakupan piala nasional kini mencakup Eropa, Meksiko, Amerika Serikat, dan Amerika Selatan. ",
        "Pembaruan ini menambahkan Liga Premier Afrika Selatan — liga domestik Afrika pertama di "
        "sumber ini — dan I-League India, sehingga cakupan liga domestik kini menjangkau Afrika "
        "dan Asia Selatan. ",
        "ID",
    ),
    (
        "si bien que la couverture des coupes nationales s'étend désormais à l'Europe, au Mexique, "
        "aux États-Unis et à l'Amérique du Sud. ",
        "Cette mise à jour ajoute la Premier League sud-africaine — le premier championnat "
        "domestique africain de la source — et l'I-League indienne, si bien que la couverture des "
        "championnats domestiques s'étend désormais à l'Afrique et à l'Asie du Sud. ",
        "FR",
    ),
]

for old, new, loc in SLOTS:
    # 2 = coverageNote + SEO[locale][3]; the sentence AFTER it differs per slot,
    # so this shared prefix is the only safe anchor.
    t = rep(t, old, old + new, 2, f"Client.tsx {loc}")

if not fails:
    CLIENT.write_text(t, encoding="utf-8")
    print(f"Client.tsx: {len(SLOTS)} locales x 2 slots = {len(SLOTS) * 2} insertions OK")

# ---------------------------------------------------------------- daily.ts (88 -> 90)
d = DAILY.read_text(encoding="utf-8")
COUNT = [
    ("نحن نستعلم عن 88 بطولة", "نحن نستعلم عن 90 بطولة", "AR"),
    ("We poll 88 competitions", "We poll 90 competitions", "EN"),
    ("dahil 88 turnuvayı sorgularız", "dahil 90 turnuvayı sorgularız", "TR"),
    ("Kami menanyakan 88 kompetisi", "Kami menanyakan 90 kompetisi", "ID"),
    ("Nous interrogeons 88 compétitions", "Nous interrogeons 90 compétitions", "FR"),
]
for old, new, loc in COUNT:
    d = rep(d, old, new, 1, f"daily.ts {loc}")

if not fails:
    DAILY.write_text(d, encoding="utf-8")
    print(f"daily.ts: {len(COUNT)} count claims 88 -> 90 OK")

# ---------------------------------------------------------------- verdict
if fails:
    print("\n*** ABORTED — nothing from the failing group was written ***")
    for f in fails:
        print("  " + f)
    sys.exit(1)

# post-conditions
c = CLIENT.read_text(encoding="utf-8")
for needle, label in [
    ("South Africa's Premiership", "EN"),
    ("الدوري الجنوب أفريقي الممتاز", "AR"),
    ("Güney Afrika Premier Ligi", "TR"),
    ("Liga Premier Afrika Selatan", "ID"),
    ("Premier League sud-africaine", "FR"),
]:
    n = c.count(needle)
    print(f"  post-check {label}: {n}x {'OK' if n == 2 else 'FAIL'}")
    if n != 2:
        sys.exit(f"post-check failed for {label}")
print("\nAll assertions passed.")
