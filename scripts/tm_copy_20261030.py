#!/usr/bin/env python3
"""today-matches copy refresh — 2026-10-30 expansion (90 -> 93 competitions).

Adds: sco.cis (Scottish League Cup), bra.copa_do_brazil (Copa do Brasil),
esp.copa_de_la_reina (Copa de la Reina, Spanish women's cup).

Obligation (see references/football-data-sources.md):
  * Client.tsx (ONE file, byte-identical across all 5 locale dirs):
      - the women's count word  thirteen -> fourteen  (1x per locale x 5)
      - insert Spain's Copa de la Reina into the women's parenthetical (1x x 5)
      - insert the new-cups sentence after the SHARED "Africa and South Asia"
        anchor, which is byte-identical in BOTH slots -> asserts at 2 per locale
  * src/app/lib/tool-seo/daily.ts: 90 -> 93 competition count (1x per locale x 5)

All replacements are assertion-counted and applied in memory; the files are written
only if EVERY assertion passed. A silent 0-match or double-match is the real risk on
multilingual prose, so it is a hard failure here.
"""
import sys

CLIENT = "src/app/en/tools/today-matches/Client.tsx"
REGISTRY = "src/app/lib/tool-seo/daily.ts"

FAILS = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        FAILS.append(f"{label}: count={n} expected={expect} :: {old[:70]!r}")
        return text
    if new in text:
        FAILS.append(f"{label}: replacement already present")
        return text
    return text.replace(old, new)


# ── 1. women's-count parenthetical + the new-cups sentence, per locale ──────────
# (locale, count_old, count_new, spain_old, spain_new, anchor, inserted)
EDITS = [
    (
        "EN",
        "thirteen women's competitions",
        "fourteen women's competitions",
        "Spain's Liga F,",
        "Spain's Liga F and Copa de la Reina,",
        "so domestic coverage now extends to Africa and South Asia. ",
        "This pass adds three more competitions: Scotland's League Cup, the Copa do "
        "Brasil \u2014 Brazil's national knockout cup, with ties including Vasco da Gama "
        "against Palmeiras \u2014 and Spain's Copa de la Reina, the Spanish women's cup, so "
        "national-cup coverage now includes Scotland and Brazil. ",
    ),
    (
        "AR",
        "\u062b\u0644\u0627\u062b \u0639\u0634\u0631\u0629 \u0628\u0637\u0648\u0644\u0629 \u0646\u0633\u0627\u0626\u064a\u0629",
        "\u0623\u0631\u0628\u0639 \u0639\u0634\u0631\u0629 \u0628\u0637\u0648\u0644\u0629 \u0646\u0633\u0627\u0626\u064a\u0629",
        "\u0648\u0627\u0644\u0643\u0646\u062f\u064a \u0627\u0644\u0646\u0633\u0627\u0626\u064a\u060c",
        "\u0648\u0627\u0644\u0643\u0646\u062f\u064a \u0627\u0644\u0646\u0633\u0627\u0626\u064a\u060c \u0648\u0643\u0623\u0633 \u0645\u0644\u0643\u0629 \u0625\u0633\u0628\u0627\u0646\u064a\u0627\u060c",
        "\u0644\u062a\u0635\u0644 \u0627\u0644\u062a\u063a\u0637\u064a\u0629 \u0627\u0644\u0645\u062d\u0644\u064a\u0629 \u0627\u0644\u0622\u0646 \u0625\u0644\u0649 \u0623\u0641\u0631\u064a\u0642\u064a\u0627 \u0648\u062c\u0646\u0648\u0628 \u0622\u0633\u064a\u0627. ",
        "\u0648\u062a\u0636\u064a\u0641 \u0647\u0630\u0647 \u0627\u0644\u062f\u0641\u0639\u0629 \u062b\u0644\u0627\u062b \u0628\u0637\u0648\u0644\u0627\u062a \u0623\u062e\u0631\u0649: \u0643\u0623\u0633 \u0631\u0627\u0628\u0637\u0629 \u0627\u0633\u0643\u062a\u0644\u0646\u062f\u0627\u060c \u0648\u0643\u0623\u0633 \u0627\u0644\u0628\u0631\u0627\u0632\u064a\u0644\u060c \u0627\u0644\u0643\u0623\u0633 \u0627\u0644\u0648\u0637\u0646\u064a\u0629 \u0627\u0644\u0628\u0631\u0627\u0632\u064a\u0644\u064a\u0629 \u0627\u0644\u062a\u064a \u062a\u0636\u0645 \u0645\u0648\u0627\u062c\u0647\u0627\u062a \u0645\u062b\u0644 \u0641\u0627\u0633\u0643\u0648 \u062f\u0627 \u062c\u0627\u0645\u0627 \u0636\u062f \u0628\u0627\u0644\u0645\u064a\u0631\u0627\u0633\u060c \u0648\u0643\u0623\u0633 \u0645\u0644\u0643\u0629 \u0625\u0633\u0628\u0627\u0646\u064a\u0627 \u0627\u0644\u0646\u0633\u0627\u0626\u064a\u060c \u0644\u062a\u0634\u0645\u0644 \u062a\u063a\u0637\u064a\u0629 \u0627\u0644\u0643\u0624\u0648\u0633 \u0627\u0644\u0648\u0637\u0646\u064a\u0629 \u0627\u0644\u0622\u0646 \u0627\u0633\u0643\u062a\u0644\u0646\u062f\u0627 \u0648\u0627\u0644\u0628\u0631\u0627\u0632\u064a\u0644. ",
    ),
    (
        "TR",
        "on \u00fc\u00e7 kad\u0131n turnuvas\u0131",
        "on d\u00f6rt kad\u0131n turnuvas\u0131",
        "\u0130spanya Liga F,",
        "\u0130spanya Liga F ve Copa de la Reina,",
        "b\u00f6ylece yerel lig kapsam\u0131 art\u0131k Afrika ve G\u00fcney Asya'ya uzan\u0131yor. ",
        "Bu g\u00fcncelleme \u00fc\u00e7 turnuva daha ekliyor: \u0130sko\u00e7ya Lig Kupas\u0131, "
        "Brezilya'n\u0131n ulusal kupa turnuvas\u0131 Copa do Brasil \u2014 Vasco da Gama ile "
        "Palmeiras gibi e\u015fle\u015fmeler dahil \u2014 ve \u0130spanya'n\u0131n kad\u0131n kupas\u0131 "
        "Copa de la Reina; b\u00f6ylece ulusal kupa kapsam\u0131 art\u0131k \u0130sko\u00e7ya ve "
        "Brezilya'y\u0131 da i\u00e7eriyor. ",
    ),
    (
        "ID",
        "tiga belas kompetisi wanita",
        "empat belas kompetisi wanita",
        "Liga F Spanyol,",
        "Liga F dan Copa de la Reina Spanyol,",
        "sehingga cakupan liga domestik kini menjangkau Afrika dan Asia Selatan. ",
        "Pembaruan ini menambahkan tiga kompetisi lagi: Piala Liga Skotlandia, Copa do "
        "Brasil \u2014 piala nasional Brasil, dengan laga seperti Vasco da Gama melawan "
        "Palmeiras \u2014 dan Copa de la Reina, piala wanita Spanyol, sehingga cakupan piala "
        "nasional kini mencakup Skotlandia dan Brasil. ",
    ),
    (
        "FR",
        "treize comp\u00e9titions f\u00e9minines",
        "quatorze comp\u00e9titions f\u00e9minines",
        "Liga F espagnole,",
        "Liga F et Copa de la Reina espagnoles,",
        "si bien que la couverture des championnats domestiques s'\u00e9tend d\u00e9sormais "
        "\u00e0 l'Afrique et \u00e0 l'Asie du Sud. ",
        "Cette mise \u00e0 jour ajoute trois comp\u00e9titions suppl\u00e9mentaires : la Coupe de la "
        "Ligue \u00e9cossaise, la Copa do Brasil \u2014 la coupe nationale br\u00e9silienne, avec des "
        "affiches comme Vasco da Gama contre Palmeiras \u2014 et la Copa de la Reina "
        "espagnole, si bien que la couverture des coupes nationales s'\u00e9tend d\u00e9sormais "
        "\u00e0 l'\u00c9cosse et au Br\u00e9sil. ",
    ),
]

with open(CLIENT, encoding="utf-8") as f:
    c = f.read()
for loc, cnt_old, cnt_new, esp_old, esp_new, anchor, ins in EDITS:
    c = rep(c, cnt_old, cnt_new, 2, f"Client {loc} count")          # both slots
    c = rep(c, esp_old, esp_new, 2, f"Client {loc} Spain entry")     # both slots
    c = rep(c, anchor, anchor + ins, 2, f"Client {loc} new-cups sentence")

# ── 2. the hardcoded competition count in the FAQ registry ─────────────────────
COUNTS = [
    ("\u0646\u062d\u0646 \u0646\u0633\u062a\u0639\u0644\u0645 \u0639\u0646 90 \u0628\u0637\u0648\u0644\u0629",
     "\u0646\u062d\u0646 \u0646\u0633\u062a\u0639\u0644\u0645 \u0639\u0646 93 \u0628\u0637\u0648\u0644\u0629"),
    ("We poll 90 competitions", "We poll 93 competitions"),
    ("dahil 90 turnuvay\u0131 sorgular\u0131z", "dahil 93 turnuvay\u0131 sorgular\u0131z"),
    ("Kami menanyakan 90 kompetisi", "Kami menanyakan 93 kompetisi"),
    ("Nous interrogeons 90 comp\u00e9titions", "Nous interrogeons 93 comp\u00e9titions"),
]
with open(REGISTRY, encoding="utf-8") as f:
    r = f.read()
for old, new in COUNTS:
    r = rep(r, old, new, 1, f"registry {old[:24]!r}")

if FAILS:
    print("ABORTED — no files written. Failures:")
    for x in FAILS:
        print("  FAIL", x)
    sys.exit(1)

with open(CLIENT, "w", encoding="utf-8") as f:
    f.write(c)
with open(REGISTRY, "w", encoding="utf-8") as f:
    f.write(r)
print(f"OK — Client.tsx +{len(c)} chars, registry +{len(r)} chars, all assertions passed")
