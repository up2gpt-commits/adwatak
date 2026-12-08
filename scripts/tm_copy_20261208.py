#!/usr/bin/env python3
"""today-matches copy update 2026-12-08 — add the AFC Asian Cup (120 -> 121 competitions).

`afc.asian.cup` was found by scripts/probe_idle.py 31 — the 3-day catalogue sweep, the
10-day cup probe, the 21-day non-cup probe, the Arab-slug probe (48 slugs, all 400) and the
women's pair probe were all negative/rejects this run. Its group stage starts 2027-01-07 in
Saudi Arabia with six Arab national teams across four fixtures.

Anchors are the 12-07 pass's shared tail, byte-identical in BOTH copy slots
(coverageNote + SEO[locale][3]) — so each insert asserts exactly 2.

Dry run: python3 scripts/tm_copy_20261208.py --check
Apply:   python3 scripts/tm_copy_20261208.py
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
REGISTRY = f"{ROOT}/src/app/lib/tool-seo/daily.ts"

EN_TAIL = ("It also adds Paraguay's Supercopa, where Club Olimpia meet Sol de América — "
           "two clubs from the Paraguayan top flight. ")
EN_NEW = (EN_TAIL + "It also adds the AFC Asian Cup — the 2027 finals in Saudi Arabia, whose "
          "group fixtures the feed already lists, among them Saudi Arabia vs Palestine and "
          "Kuwait vs Oman. ")

AR_TAIL = ("وأُضيفت كذلك كأس السوبر الباراغوياني، وفيها يلتقي أوليمبيا مع سول دي أميريكا — "
           "ناديان من دوري الدرجة الأولى الباراغوياني. ")
AR_NEW = (AR_TAIL + "وأُضيفت كأس آسيا 2027 التي تستضيفها السعودية، ويسرد المصدر مباريات دور "
          "مجموعاتها بالفعل، ومنها السعودية مع فلسطين والكويت مع عُمان. ")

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

        t = rep(t, "spans 120 competitions", "spans 121 competitions", 1, f"{tag} EN note count")
        t = rep(t, "carries 120 competitions", "carries 121 competitions", 1, f"{tag} EN seo count")
        t = rep(t, "وتشمل 120 بطولة", "وتشمل 121 بطولة", 1, f"{tag} AR note count")
        t = rep(t, "يحمل 120 بطولة", "يحمل 121 بطولة", 1, f"{tag} AR seo count")

        t = rep(t, EN_TAIL, EN_NEW, 2, f"{tag} EN insert")
        t = rep(t, AR_TAIL, AR_NEW, 2, f"{tag} AR insert")

        t = rep(t, "The API splits 120 competitions × 3 UTC dates",
                   "The API splits 121 competitions × 3 UTC dates", 1, f"{tag} shard comment")
        t = rep(t, "(360 upstream calls)", "(363 upstream calls)", 1, f"{tag} upstream count")

        # invariants — the stale counting must be gone, the new sentence present twice
        for stale in ["spans 120", "carries 120", "وتشمل 120", "يحمل 120"]:
            if stale in t:
                failures.append(f"{tag}: stale count still present {stale!r}")
        if t.count("AFC Asian Cup — the 2027 finals in Saudi Arabia") != 2:
            failures.append(f"{tag}: EN insert missing")
        if t.count("كأس آسيا 2027 التي تستضيفها السعودية") != 2:
            failures.append(f"{tag}: AR insert missing")

        new_texts[path] = t

    r = io.open(REGISTRY, encoding="utf-8").read()
    r_new = r
    for old, label in [
        ("نحن نستعلم عن 120 بطولة", "registry AR"),
        ("We poll 120 competitions", "registry EN"),
        ("120 turnuvayı sorgularız", "registry TR"),
        ("menanyakan 120 kompetisi", "registry ID"),
        ("interrogeons 120 compétitions", "registry FR"),
    ]:
        r_new = rep(r_new, old, old.replace("120", "121"), 1, label)

    if failures:
        print("FAILURES:")
        for f in failures:
            print("  -", f)
        return 1

    print("all assertions passed")
    for p, t in new_texts.items():
        print("  ", hashlib.md5(t.encode()).hexdigest(), p.split("/src/app/")[1])
    print("  ", hashlib.md5(r_new.encode()).hexdigest(), "lib/tool-seo/daily.ts")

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
