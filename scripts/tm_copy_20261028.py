#!/usr/bin/env python3
"""2026-10-28 today-matches expansion: add arg.copa (Copa Argentina) 87 -> 88.

Closes the South-American leg of the national-cup axis opened on 2026-10-27.
Every replacement asserts its occurrence count, so a silent 0-match or a
double-match aborts the run instead of shipping half-updated copy.
"""
import sys

CLIENT = "src/app/(ar)/tools/today-matches/Client.tsx"
LEAGUES = "src/app/lib/today-matches/leagues.ts"
REGISTRY = "src/app/lib/tool-seo/daily.ts"

fails = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        fails.append(f"ASSERT FAIL [{label}]: {n} != {expect} for {old[:80]!r}")
        return text
    print(f"  ok  {label}: {n}x")
    return text.replace(old, new)


# ---------------------------------------------------------------- 1. leagues.ts
t = open(LEAGUES, encoding="utf-8").read()

new_entry = '''  {
    slug: "arg.copa",
    name: {
      ar: "\u0643\u0623\u0633 \u0627\u0644\u0623\u0631\u062c\u0646\u062a\u064a\u0646",
      en: "Copa Argentina",
      tr: "Arjantin Kupas\u0131 (Copa Argentina)",
      id: "Piala Argentina (Copa Argentina)",
      fr: "Coupe d'Argentine (Copa Argentina)",
    },
  },
];'''

t = rep(t, '''  {
    slug: "mex.copa_mx",
    name: {
      ar: "\u0643\u0623\u0633 \u0627\u0644\u0645\u0643\u0633\u064a\u0643",
      en: "Copa MX",
      tr: "Meksika Kupas\u0131",
      id: "Piala Meksiko (Copa MX)",
      fr: "Coupe du Mexique (Copa MX)",
    },
  },
];''', '''  {
    slug: "mex.copa_mx",
    name: {
      ar: "\u0643\u0623\u0633 \u0627\u0644\u0645\u0643\u0633\u064a\u0643",
      en: "Copa MX",
      tr: "Meksika Kupas\u0131",
      id: "Piala Meksiko (Copa MX)",
      fr: "Coupe du Mexique (Copa MX)",
    },
  },
''' + new_entry, 1, "leagues.ts add arg.copa")

open(LEAGUES, "w", encoding="utf-8").write(t)

# ---------------------------------------------------------------- 2. Client.tsx
t = open(CLIENT, encoding="utf-8").read()

ADD = {
    "en": " This pass adds the Copa Argentina — Argentina's national knockout cup — so national-cup coverage now spans Europe, Mexico, the United States and South America.",
    "ar": " \u0648\u064a\u0636\u064a\u0641 \u0647\u0630\u0627 \u0627\u0644\u062a\u062d\u062f\u064a\u062b \u0623\u064a\u0636\u064b\u0627 \u0643\u0623\u0633 \u0627\u0644\u0623\u0631\u062c\u0646\u062a\u064a\u0646\u060c \u0627\u0644\u0643\u0623\u0633 \u0627\u0644\u0648\u0637\u0646\u064a\u0629 \u0644\u0644\u0623\u0646\u062f\u064a\u0629 \u0627\u0644\u0623\u0631\u062c\u0646\u062a\u064a\u0646\u064a\u0629\u060c \u0644\u062a\u0634\u0645\u0644 \u062a\u063a\u0637\u064a\u0629 \u0627\u0644\u0643\u0624\u0648\u0633 \u0627\u0644\u0648\u0637\u0646\u064a\u0629 \u0627\u0644\u0622\u0646 \u0623\u0648\u0631\u0648\u0628\u0627 \u0648\u0627\u0644\u0645\u0643\u0633\u064a\u0643 \u0648\u0627\u0644\u0648\u0644\u0627\u064a\u0627\u062a \u0627\u0644\u0645\u062a\u062d\u062f\u0629 \u0648\u0623\u0645\u0631\u064a\u0643\u0627 \u0627\u0644\u062c\u0646\u0648\u0628\u064a\u0629.",
    "tr": " Bu g\u00fcncelleme ayr\u0131ca Arjantin'in ulusal kupa turnuvas\u0131 Copa Argentina'y\u0131 ekliyor; b\u00f6ylece ulusal kupa kapsam\u0131 Avrupa, Meksika, ABD ve G\u00fcney Amerika'y\u0131 kaps\u0131yor.",
    "id": " Pembaruan ini juga menambahkan Copa Argentina, piala nasional Argentina, sehingga cakupan piala nasional kini mencakup Eropa, Meksiko, Amerika Serikat, dan Amerika Selatan.",
    "fr": " Cette mise \u00e0 jour ajoute \u00e9galement la Copa Argentina, la coupe nationale argentine, si bien que la couverture des coupes nationales s'\u00e9tend d\u00e9sormais \u00e0 l'Europe, au Mexique, aux \u00c9tats-Unis et \u00e0 l'Am\u00e9rique du Sud.",
}

ANCHOR = {
    "en": "alongside the Coppa Italia, the Coupe de France and Mexico's Copa MX.",
    "ar": "\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0643\u0623\u0633 \u0625\u064a\u0637\u0627\u0644\u064a\u0627 \u0648\u0643\u0623\u0633 \u0641\u0631\u0646\u0633\u0627 \u0648\u0643\u0623\u0633 \u0627\u0644\u0645\u0643\u0633\u064a\u0643.",
    "tr": "\u0130talya Kupas\u0131, Fransa Kupas\u0131 ve Meksika Copa MX.",
    "id": "serta Coppa Italia, Coupe de France, dan Copa MX Meksiko.",
    "fr": "aux c\u00f4t\u00e9s de la Coppa Italia, de la Coupe de France et de la Copa MX mexicaine.",
}

for loc in ("en", "ar", "tr", "id", "fr"):
    a, add = ANCHOR[loc], ADD[loc]
    t = rep(t, a, a + add, 2, f"Client.tsx coverage+SEO [{loc}]")

open(CLIENT, "w", encoding="utf-8").write(t)

# ---------------------------------------------------------------- 3. registry count
t = open(REGISTRY, encoding="utf-8").read()
for old, new, label in [
    ("\u0646\u0633\u062a\u0639\u0644\u0645 \u0639\u0646 87 \u0628\u0637\u0648\u0644\u0629", "\u0646\u0633\u062a\u0639\u0644\u0645 \u0639\u0646 88 \u0628\u0637\u0648\u0644\u0629", "registry AR"),
    ("We poll 87 competitions", "We poll 88 competitions", "registry EN"),
    ("87 turnuvay\u0131 sorgular\u0131z", "88 turnuvay\u0131 sorgular\u0131z", "registry TR"),
    ("Kami menanyakan 87 kompetisi", "Kami menanyakan 88 kompetisi", "registry ID"),
    ("Nous interrogeons 87 comp\u00e9titions", "Nous interrogeons 88 comp\u00e9titions", "registry FR"),
]:
    t = rep(t, old, new, 1, label)
open(REGISTRY, "w", encoding="utf-8").write(t)

if fails:
    print("\n".join(fails))
    sys.exit("ABORTED — nothing beyond the reported step is trustworthy")

print("\nALL ASSERTIONS PASSED")
