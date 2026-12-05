#!/usr/bin/env python3
"""today-matches copy update 2026-12-05 — add Brazil's Paulista/Carioca/Mineiro
state championships (116 -> 119 competitions) + repair the broken EN sentence
left by the 12-01 pass ("This pass adds ... play. plus the UEFA ...").

Dry run: python3 scripts/tm_copy_20261205.py --check
Apply:   python3 scripts/tm_copy_20261205.py
"""
import sys, io, os, hashlib

ROOT = "/home/ops123/adwatak"
CLIENT = f"{ROOT}/src/app/en/(site)/tools/today-matches/Client.tsx"
CLIENT_OTHERS = [
    f"{ROOT}/src/app/tr/(site)/tools/today-matches/Client.tsx",
    f"{ROOT}/src/app/id/(site)/tools/today-matches/Client.tsx",
    f"{ROOT}/src/app/fr/(site)/tools/today-matches/Client.tsx",
]
CLIENT_AR = f"{ROOT}/src/app/(ar)/tools/today-matches/Client.tsx"
REGISTRY = f"{ROOT}/src/app/lib/tool-seo/daily.ts"

# --- anchors -----------------------------------------------------------------
# EN: the broken 12-01 sentence, byte-identical in coverageNote AND SEO[en][3].
EN_OLD = (", This pass adds Italy's Supercoppa (Internazionale vs Lazio), the KNVB Cup "
          "for women, the FIFA Intercontinental Cup \u2014 Palmeiras, Toluca, Mamelodi "
          "Sundowns and Paris Saint-Germain \u2014 and the FIFA Women's Champions Cup, "
          "where Morocco's AS FAR play. plus the UEFA Women's World Cup qualifiers. ")
EN_NEW = (". Recent additions include Italy's Supercoppa (Internazionale vs Lazio), the "
          "KNVB Cup for women, the FIFA Intercontinental Cup \u2014 Palmeiras, Toluca, "
          "Mamelodi Sundowns and Paris Saint-Germain \u2014 the FIFA Women's Champions Cup, "
          "where Morocco's AS FAR play, and the UEFA Women's World Cup qualifiers. "
          "This pass adds Brazil's state championships \u2014 the Paulista, Carioca and "
          "Mineiro \u2014 where Flamengo, Palmeiras, Corinthians, S\u00e3o Paulo, "
          "Fluminense, Vasco da Gama, Botafogo, Cruzeiro and Atl\u00e9tico-MG play. ")

AR_OLD = "وتصفيات كأس العالم للسيدات — أوروبا. "
AR_NEW = AR_OLD + ("وأُضيفت بطولات الولايات البرازيلية — باوليستا وكاريوكا ومينيرو — "
                   "التي يلعب فيها فلامنغو وبالميراس وكورينثيانز وساو باولو وفلومينينسي "
                   "وفاسكو دا غاما وبوتافوغو وكروزيرو وأتلتيكو مينيرو. ")

failures = []

def rep(t, old, new, expect, label):
    n = t.count(old)
    if n != expect:
        failures.append(f"{label}: anchor x{n} (expected {expect}) -> {old[:70]!r}")
        return t
    return t.replace(old, new)

def main(check_only):
    global failures
    t = io.open(CLIENT, encoding="utf-8").read()

    t = rep(t, EN_OLD, EN_NEW, 2, "Client EN sentence")
    t = rep(t, "spans 116 competitions", "spans 119 competitions", 1, "Client EN note count")
    t = rep(t, "carries 116 competitions", "carries 119 competitions", 1, "Client EN seo count")
    t = rep(t, AR_OLD, AR_NEW, 2, "Client AR sentence")
    t = rep(t, "وتشمل 116 بطولة", "وتشمل 119 بطولة", 1, "Client AR note count")
    t = rep(t, "يحمل 116 بطولة", "يحمل 119 بطولة", 1, "Client AR seo count")

    r = io.open(REGISTRY, encoding="utf-8").read()
    r_new = r
    for old, label in [
        ("نحن نستعلم عن 116 بطولة", "registry AR"),
        ("We poll 116 competitions", "registry EN"),
        ("116 turnuvayı sorgularız", "registry TR"),
        ("menanyakan 116 kompetisi", "registry ID"),
        ("interrogeons 116 compétitions", "registry FR"),
    ]:
        r_new = rep(r_new, old, old.replace("116", "119"), 1, label)

    # invariant: exactly one occurrence left of each stale form
    for stale in ["This pass adds Italy's", "play. plus the", "وتشمل 116", "carries 116", "spans 116"]:
        if stale in t:
            failures.append(f"stale text still present: {stale!r}")

    if failures:
        print("FAILURES:")
        for f in failures:
            print("  -", f)
        return 1

    if check_only:
        print("DRY RUN OK — all anchors satisfied, nothing written")
        return 0

    io.open(CLIENT, "w", encoding="utf-8").write(t)
    # EN file is byte-identical to tr/id/fr (verified single md5 before edit)
    for p in CLIENT_OTHERS:
        io.open(p, "w", encoding="utf-8").write(t)
    # AR differs only in import depth: ../../../ instead of ../../../
    ar = t.replace("../../../../components/", "../../../components/")
    io.open(CLIENT_AR, "w", encoding="utf-8").write(ar)
    io.open(REGISTRY, "w", encoding="utf-8").write(r_new)

    print("WROTE:", CLIENT, "+3 copies, AR, registry")
    for p in [CLIENT] + CLIENT_OTHERS + [CLIENT_AR]:
        h = hashlib.md5(io.open(p, "rb").read()).hexdigest()
        print(f"  {h}  {p.replace(ROOT+'/', '')}")
    return 0


if __name__ == "__main__":
    sys.exit(main("--check" in sys.argv))
