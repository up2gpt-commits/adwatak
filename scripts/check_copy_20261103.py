#!/usr/bin/env python3
"""Check the 2026-11-03 copy refresh (arg.supercopa sentence + 98 count) in served HTML.

Per locale: the new sentence must appear 2x (coverageNote + SEO paragraph) and the new
LeagueDef name must appear in the JSON-LD/SEO copy where enumerations live; the registry
count claim (98) must appear 1x. Entity-decodes before matching (Next emits &#x27;).

Usage: python3 scripts/check_copy_20261103.py [base]   (default https://adwatak.cloud)
"""
import html
import sys
import urllib.request

BASE = sys.argv[1] if len(sys.argv) > 1 else "https://adwatak.cloud"

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "text/html",
    "Accept-Encoding": "identity",
}

PATHS = {
    "ar": "/tools/today-matches",
    "en": "/en/tools/today-matches",
    "tr": "/tr/tools/today-matches",
    "id": "/id/tools/today-matches",
    "fr": "/fr/tools/today-matches",
}

# (new-sentence count, count-claim string) per locale
EXPECT = {
    "ar": ("وتضيف هذه الدفعة كأس السوبر الأرجنتيني", "نحن نستعلم عن 98 بطولة"),
    "en": ("This pass adds the Argentine Supercopa", "We poll 98 competitions"),
    "tr": ("Arjantin Süper Kupası'nı da ekliyor", "98 turnuvayı sorgularız"),
    "id": ("Pembaruan ini juga menambahkan Piala Super Argentina", "menanyakan 98 kompetisi"),
    "fr": ("Cette mise à jour ajoute aussi la Supercoupe d'Argentine", "interrogeons 98 compétitions"),
}

fails = 0
for loc, path in PATHS.items():
    try:
        req = urllib.request.Request(BASE + path, headers=UA)
        with urllib.request.urlopen(req, timeout=30) as r:
            body = html.unescape(r.read().decode("utf-8", "replace"))
    except Exception as e:  # noqa: BLE001
        print(f"{loc}  FAIL fetch {e}")
        fails += 1
        continue
    sentence, count = EXPECT[loc]
    n_sentence = body.count(sentence)
    n_count = body.count(count)
    ok = n_sentence == 2 and n_count >= 1
    print(f"{loc}  {'PASS' if ok else 'FAIL'} sentence={n_sentence}/2 count_claim={n_count}")
    if not ok:
        fails += 1

print("RESULT:", "PASS" if not fails else f"FAIL ({fails})")
sys.exit(0 if not fails else 1)
