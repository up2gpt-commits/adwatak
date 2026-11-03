#!/usr/bin/env python3
"""Copy refresh for the 2026-11-03 today-matches pass (97 -> 98 competitions).

Adds `arg.supercopa` (Argentine Supercopa) to the coverage disclosure.

Anchor technique (established 2026-10-29): anchor on the SHARED sentence ending that is
byte-identical in BOTH Client.tsx slots (coverageNote + SEO[locale][3]) and INSERT the new
sentence right after it — before the point where the two slots diverge. One asserted
rep(expect=2) per locale covers both slots, and the divergent disclosure tail is never touched.

Run from /home/ops123/adwatak:
    python3 scripts/tm_copy_20261103.py
"""
import io
import os
import re
import subprocess
import sys

ROOT = "/home/ops123/adwatak"
CLIENT_DIRS = ["(ar)", "en", "tr", "id", "fr"]
CLIENT_REL = "src/app/{loc}/tools/today-matches/Client.tsx"
DAILY = "src/app/lib/tool-seo/daily.ts"

failures = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        failures.append(f"ASSERT FAIL [{label}]: found {n}, expected {expect} for {old[:80]!r}")
        return text
    return text.replace(old, new)


# ── 1. Client.tsx — one shared-prefix INSERT per locale (asserts 2 each) ──
# The tails diverge between the coverageNote and the SEO paragraph in every locale, so the
# insertion point MUST be the shared sentence that closes the previous pass's sentence.
CLIENT_EDITS = {
    "en": (
        "so national-cup coverage now includes Scotland and Brazil. ",
        "This pass adds the Argentine Supercopa — the single-match final between Argentina's "
        "domestic champions — with Estudiantes de La Plata meeting Independiente Rivadavia in "
        "the current round. ",
    ),
    "ar": (
        "لتشمل تغطية الكؤوس الوطنية الآن اسكتلندا والبرازيل. ",
        "وتضيف هذه الدفعة كأس السوبر الأرجنتيني، المباراة الواحدة الفاصلة بين بطلي الأرجنتين، "
        "وفيها يواجه إستوديانتس دي لا بلاتا فريق إنديبندينتي ريفادافيا في هذه الجولة. ",
    ),
    "tr": (
        "böylece ulusal kupa kapsamı artık İskoçya ve Brezilya'yı da içeriyor. ",
        "Bu güncelleme, Arjantin'in yerel şampiyonları arasındaki tek maçlık final olan Arjantin "
        "Süper Kupası'nı da ekliyor; bu turda Estudiantes de La Plata ile Independiente "
        "Rivadavia karşılaşıyor. ",
    ),
    "id": (
        "sehingga cakupan piala nasional kini mencakup Skotlandia dan Brasil. ",
        "Pembaruan ini juga menambahkan Piala Super Argentina — laga tunggal antara para juara "
        "domestik Argentina — dengan Estudiantes de La Plata menghadapi Independiente "
        "Rivadavia pada putaran ini. ",
    ),
    "fr": (
        "si bien que la couverture des coupes nationales s'étend désormais à l'Écosse et au Brésil. ",
        "Cette mise à jour ajoute aussi la Supercoupe d'Argentine — le match unique entre les "
        "champions nationaux argentins — avec Estudiantes de La Plata face à Independiente "
        "Rivadavia lors de cette manche. ",
    ),
}

written = []
for loc in CLIENT_DIRS:
    path = os.path.join(ROOT, CLIENT_REL.format(loc=loc))
    with io.open(path, encoding="utf-8") as f:
        t = f.read()
    # Each Client.tsx is the UNIFIED multilingual file: it carries all five locales'
    # strings, so EVERY file must receive ALL FIVE edits (then the five stay byte-identical).
    for key, (old, new) in CLIENT_EDITS.items():
        t = rep(t, old, old + new, 2, f"Client.tsx {loc} [{key}]")
    with io.open(path, "w", encoding="utf-8") as f:
        f.write(t)
    written.append(path)

# ── 2. Registry count claim: 97 -> 98, one occurrence per locale ──
COUNTS = {
    "ar": ("نحن نستعلم عن 97 بطولة", "نحن نستعلم عن 98 بطولة"),
    "en": ("We poll 97 competitions", "We poll 98 competitions"),
    "tr": ("dahil 97 turnuvayı sorgularız", "dahil 98 turnuvayı sorgularız"),
    "id": ("Kami menanyakan 97 kompetisi", "Kami menanyakan 98 kompetisi"),
    "fr": ("Nous interrogeons 97 compétitions", "Nous interrogeons 98 compétitions"),
}

dpath = os.path.join(ROOT, DAILY)
with io.open(dpath, encoding="utf-8") as f:
    d = f.read()
for loc, (old, new) in COUNTS.items():
    d = rep(d, old, new, 1, f"daily.ts {loc} count")
with io.open(dpath, "w", encoding="utf-8") as f:
    f.write(d)

# ── 3. Post-checks ──
checks = []


def need(cond, msg):
    checks.append(("OK  " if cond else "FAIL") + "  " + msg)


for loc in CLIENT_DIRS:
    path = os.path.join(ROOT, CLIENT_REL.format(loc=loc))
    body = io.open(path, encoding="utf-8").read()
    for key, (old, new) in CLIENT_EDITS.items():
        n = body.count(new.strip())
        need(n == 2, f"{loc}: {key} sentence present 2x (found {n})")

d = io.open(dpath, encoding="utf-8").read()
for loc, (old, new) in COUNTS.items():
    need(d.count(new) == 1 and old not in d, f"daily.ts {loc}: count now 98, old 97 gone")

# all five Client.tsx must stay byte-identical
md5 = subprocess.run(
    ["md5sum"] + written, capture_output=True, text=True
).stdout
hashes = {line.split()[0] for line in md5.strip().splitlines()}
if len(hashes) != 1:
    failures.append(f"all 5 Client.tsx must be byte-identical — distinct md5 = {len(hashes)}")

print("\n".join(checks))
if failures:
    print("\n".join(failures))
    sys.exit(1)
print("\nALL ASSERTIONS PASSED")
print(md5)
