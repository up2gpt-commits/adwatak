#!/usr/bin/env python3
"""Update today-matches coverage copy for the 2026-10-23 league expansion.

9 competitions added (69 -> 78):
  chn.1, sco.2, mex.2, arg.2, usa.w.usl.1, eng.w.fa, hon.1, slv.1, gua.1

Two copy obligations per locale (reference: 'Copy obligation' note):
  coverageNote  and  SEO[locale][3]
Both enumerate the competition list. The women's-count phrase is byte-identical
in both slots, so it is replaced twice per locale.
"""
import sys

F = "src/app/en/tools/today-matches/Client.tsx"
t = open(F, encoding="utf-8").read()
orig = t

# ---- 1. women's count + new women's competitions (2 occurrences per locale) ----
WOMEN = [
    # AR
    ("وتسع بطولات نسائية (الدوري الإنجليزي والإسباني والمكسيكي والفرنسي والأسترالي والكندي النسائي، والدوري الأمريكي NWSL، وكأس الدوري الإنجليزي النسائي، وكأس العالم للسيدات تحت 17 سنة)",
     "وإحدى عشرة بطولة نسائية (الدوري الإنجليزي والإسباني والمكسيكي والفرنسي والأسترالي والكندي النسائي، والدوري الأمريكي NWSL، وكأس الدوري الإنجليزي النسائي، وكأس العالم للسيدات تحت 17 سنة، ودوري USL سوبرليغ الأمريكي النسائي، وكأس الاتحاد الإنجليزي النسائي)"),
    # EN
    ("nine women's competitions (England's WSL and League Cup, Spain's Liga F, Liga MX Femenil, France's Première Ligue, Australia's A-League Women, Canada's Northern Super League, the NWSL and the FIFA U-17 Women's World Cup)",
     "eleven women's competitions (England's WSL, League Cup and FA Cup, Spain's Liga F, Liga MX Femenil, France's Première Ligue, Australia's A-League Women, Canada's Northern Super League, the NWSL, the USL Super League and the FIFA U-17 Women's World Cup)"),
    # TR
    ("dokuz kadın turnuvası (İngiltere WSL ve Kadınlar Lig Kupası, İspanya Liga F, Liga MX Femenil, Fransa Première Ligue, Avustralya A-League Kadınlar, Kanada Northern Super League, NWSL ve FIFA U-17 Kadınlar Dünya Kupası)",
     "on bir kadın turnuvası (İngiltere WSL, Kadınlar Lig Kupası ve Kadınlar FA Cup, İspanya Liga F, Liga MX Femenil, Fransa Première Ligue, Avustralya A-League Kadınlar, Kanada Northern Super League, NWSL, USL Super League ve FIFA U-17 Kadınlar Dünya Kupası)"),
    # ID
    ("sembilan kompetisi wanita (WSL dan Piala Liga Wanita Inggris, Liga F Spanyol, Liga MX Femenil, Première Ligue Prancis, A-League Wanita Australia, Northern Super League Kanada, NWSL, dan Piala Dunia Wanita U-17 FIFA)",
     "sebelas kompetisi wanita (WSL, Piala Liga Wanita, dan Piala FA Wanita Inggris, Liga F Spanyol, Liga MX Femenil, Première Ligue Prancis, A-League Wanita Australia, Northern Super League Kanada, NWSL, USL Super League, dan Piala Dunia Wanita U-17 FIFA)"),
    # FR
    ("neuf compétitions féminines (WSL et Coupe de la Ligue anglaises, Liga F espagnole, Liga MX Femenil, Première Ligue française, A-League féminine australienne, Northern Super League canadienne, NWSL et Coupe du Monde féminine U-17 de la FIFA)",
     "onze compétitions féminines (WSL, Coupe de la Ligue et Coupe d'Angleterre anglaises, Liga F espagnole, Liga MX Femenil, Première Ligue française, A-League féminine australienne, Northern Super League canadienne, NWSL, USL Super League et Coupe du Monde féminine U-17 de la FIFA)"),
]

for old, new in WOMEN:
    n = t.count(old)
    if n != 2:
        sys.exit(f"FATAL: women phrase expected 2 occurrences, found {n}: {old[:60]!r}")
    t = t.replace(old, new)
    print(f"  women phrase replaced x{n}: {old[:44]}...")

# ---- 2. new men's/2nd-tier sentence inserted before each locale's caveat ----
SENT = {
    "ar": "وأضفنا الدوري الصيني الممتاز، ودوري الدرجة الثانية في اسكتلندا والمكسيك والأرجنتين، والدوريات الأولى في هندوراس والسلفادور وجواتيمالا. ",
    "en": "We also added the Chinese Super League, the Scottish, Mexican and Argentine second tiers, and the Honduran, Salvadoran and Guatemalan top flights. ",
    "tr": "Ayrıca Çin Süper Ligi, İskoçya, Meksika ve Arjantin ikinci ligleri ile Honduras, El Salvador ve Guatemala üst ligleri eklendi. ",
    "id": "Kami juga menambahkan Liga Super Tiongkok, kasta kedua Skotlandia, Meksiko, dan Argentina, serta liga utama Honduras, El Salvador, dan Guatemala. ",
    "fr": "Nous avons également ajouté la Super League chinoise, les deuxièmes divisions écossaise, mexicaine et argentine, ainsi que les championnats hondurien, salvadorien et guatémaltèque. ",
}
CAVEATS = {
    "ar": ["الدوري المصري المحلي والدوريات العربية الأخرى بخلاف السعودي ليست متاحة",
           "المصدر لا يشمل الدوري المصري المحلي"],
    "en": ["The domestic Egyptian Premier League and other Arab leagues beyond Saudi Arabia are not carried",
           "The feed does not carry the domestic Egyptian Premier League"],
    "tr": ["Mısır yerel Premier Ligi ve Suudi Arabistan dışındaki diğer Arap ligleri bu kaynakta yer almıyor",
           "Kaynak, Mısır yerel Premier Ligi'ni ve Suudi Arabistan dışındaki diğer Arap liglerini içermez"],
    "id": ["Liga Premier Mesir (domestik) dan liga Arab lain di luar Arab Saudi tidak tersedia",
           "Sumber ini tidak memuat Liga Premier Mesir (domestik)"],
    "fr": ["Le championnat égyptien domestique et les autres ligues arabes hors Arabie Saoudite ne sont pas disponibles",
           "La source ne couvre pas le championnat égyptien domestique"],
}

for loc, anchors in CAVEATS.items():
    for a in anchors:
        n = t.count(a)
        if n != 1:
            sys.exit(f"FATAL: {loc} caveat expected 1 occurrence, found {n}: {a[:60]!r}")
        t = t.replace(a, SENT[loc] + a)
        print(f"  {loc} sentence inserted before caveat: {a[:40]}...")

open(F, "w", encoding="utf-8").write(t)
print(f"\nwritten. size {len(orig)} -> {len(t)} (+{len(t)-len(orig)} chars)")
