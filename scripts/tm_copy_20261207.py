#!/usr/bin/env python3
"""today-matches copy update 2026-12-07 — add Paraguay's Supercopa (119 -> 120 competitions).

`par.1.supercopa` was found by scripts/probe_cups.py: one real fixture in a 25-day window
(Sol de América vs Club Olimpia, 2026-12-11 23:00Z) — two Paraguayan Primera División clubs.
Same precedent as `arg.supercopa` (2026-11-03): a single-match super cup of a league the tool
already polls is judged by what its fixture IS, never by its count.

Anchors are the 12-05 pass's shared tail, which is byte-identical in BOTH copy slots
(coverageNote + SEO[locale][3]) — so each insert asserts exactly 2.

Dry run: python3 scripts/tm_copy_20261207.py --check
Apply:   python3 scripts/tm_copy_20261207.py
"""
import sys, io, hashlib

ROOT = "/home/ops123/adwatak"
CLIENTS = [
    f"{ROOT}/src/app/en/(site)/tools/today-matches/Client.tsx",
    f"{ROOT}/src/app/(ar)/tools/today-matches/Client.tsx",
    f"{ROOT}/src/app/tr/(site)/tools/today-matches/Client.tsx",
    f"{ROOT}/src/app/id/(site)/tools/today-matches/Client.tsx",
    f"{ROOT}/src/app/fr/(site)/tools/today-matches/Client.tsx",
]
# EN + (ar) carry the live ar/en copy; tr/id/fr are retired but ship the same strings, so
# they get the identical replacement batch and stay byte-identical to EN.
REGISTRY = f"{ROOT}/src/app/lib/tool-seo/daily.ts"

EN_TAIL = ("This pass adds Brazil's state championships — the Paulista, Carioca and Mineiro — "
           "where Flamengo, Palmeiras, Corinthians, São Paulo, Fluminense, Vasco da Gama, "
           "Botafogo, Cruzeiro and Atlético-MG play. ")
EN_NEW = (EN_TAIL + "It also adds Paraguay's Supercopa, where Club Olimpia meet Sol de América — "
          "two clubs from the Paraguayan top flight. ")

AR_TAIL = "أتلتيكو مينيرو. "
AR_NEW = (AR_TAIL + "وأُضيفت كذلك كأس السوبر الباراغوياني، وفيها يلتقي أوليمبيا مع سول دي أميريكا — "
          "ناديان من دوري الدرجة الأولى الباراغوياني. ")

failures = []


def rep(t, old, new, expect, label):
    n = t.count(old)
    if n != expect:
        failures.append(f"{label}: anchor x{n} (expected {expect}) -> {old[:70]!r}")
        return t
    return t.replace(old, new)


def main(check_only):
    global failures
    new_texts = {}
    for path in CLIENTS:
        t = io.open(path, encoding="utf-8").read()
        tag = path.split("/src/app/")[1][:24]

        t = rep(t, "spans 119 competitions", "spans 120 competitions", 1, f"{tag} EN note count")
        t = rep(t, "carries 119 competitions", "carries 120 competitions", 1, f"{tag} EN seo count")
        t = rep(t, "وتشمل 119 بطولة", "وتشمل 120 بطولة", 1, f"{tag} AR note count")
        t = rep(t, "يحمل 119 بطولة", "يحمل 120 بطولة", 1, f"{tag} AR seo count")

        t = rep(t, EN_TAIL, EN_NEW, 2, f"{tag} EN insert")
        t = rep(t, AR_TAIL, AR_NEW, 2, f"{tag} AR insert")

        t = rep(t, "The API splits 119 competitions × 3 UTC dates", 
                   "The API splits 120 competitions × 3 UTC dates", 1, f"{tag} shard comment")
        t = rep(t, "(348 upstream calls)", "(360 upstream calls)", 1, f"{tag} upstream count")

        # invariants — the stale counting must be gone, the new sentence present twice
        for stale in ["spans 119", "carries 119", "وتشمل 119", "يحمل 119"]:
            if stale in t:
                failures.append(f"{tag}: stale count still present {stale!r}")
        if t.count("Club Olimpia meet Sol de América") != 2:
            failures.append(f"{tag}: EN insert missing")
        if t.count("كأس السوبر الباراغوياني") < 2:
            failures.append(f"{tag}: AR insert missing")

        new_texts[path] = t

    r = io.open(REGISTRY, encoding="utf-8").read()
    r_new = r
    for old, label in [
        ("نحن نستعلم عن 119 بطولة", "registry AR"),
        ("We poll 119 competitions", "registry EN"),
        ("119 turnuvayı sorgularız", "registry TR"),
        ("menanyakan 119 kompetisi", "registry ID"),
        ("interrogeons 119 compétitions", "registry FR"),
    ]:
        r_new = rep(r_new, old, old.replace("119", "120"), 1, label)

    if failures:
        print("FAILURES:")
        for f in failures:
            print("  -", f)
        return 1

    print("all assertions passed")
    for p, t in new_texts.items():
        print("  ", hashlib.md5(t.encode()).hexdigest(), p.split("/src/app/")[1])

    if check_only:
        print("(dry run — nothing written)")
        return 0

    for p, t in new_texts.items():
        io.open(p, "w", encoding="utf-8").write(t)
    io.open(REGISTRY, "w", encoding="utf-8").write(r_new)
    print("written")
    return 0


if __name__ == "__main__":
    sys.exit(main("--check" in sys.argv))
