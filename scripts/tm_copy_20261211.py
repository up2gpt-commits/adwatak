#!/usr/bin/env python3
"""2026-12-11: add bra.camp.gaucho (122 competitions). Copy obligation edits.

Both Client.tsx carry all five locales' copy. Retired locales (tr/id/fr) are dead copy,
so only ar + en sentences are extended; the numeric count is fixed in all 5 slots
(trivial replace, no translation risk) and in the tool-seo registry.

All edits are assertion-counted and NOTHING is written unless every assertion passes.
"""
import sys

CLIENT_EN = "src/app/en/(site)/tools/today-matches/Client.tsx"
CLIENT_AR = "src/app/(ar)/tools/today-matches/Client.tsx"
DAILY = "src/app/lib/tool-seo/daily.ts"

EN_OLD = ("This pass adds Brazil's state championships — the Paulista, Carioca and Mineiro — "
          "where Flamengo, Palmeiras, Corinthians, São Paulo, Fluminense, Vasco da Gama, "
          "Botafogo, Cruzeiro and Atlético-MG play.")
EN_NEW = ("This pass adds Brazil's state championships — the Paulista, Carioca, Mineiro and "
          "Gaúcho — where Flamengo, Palmeiras, Corinthians, São Paulo, Fluminense, Vasco da Gama, "
          "Botafogo, Cruzeiro, Atlético-MG, Grêmio and Internacional play.")

AR_OLD = ("وأُضيفت بطولات الولايات البرازيلية — باوليستا وكاريوكا ومينيرو — التي يلعب فيها "
          "فلامنغو وبالميراس وكورينثيانز وساو باولو وفلومينينسي وفاسكو دا غاما وبوتافوغو "
          "وكروزيرو وأتلتيكو مينيرو.")
AR_NEW = ("وأُضيفت بطولات الولايات البرازيلية — باوليستا وكاريوكا ومينيرو وغاوتشو — التي يلعب فيها "
          "فلامنغو وبالميراس وكورينثيانز وساو باولو وفلومينينسي وفاسكو دا غاما وبوتافوغو "
          "وكروزيرو وأتلتيكو مينيرو وغريميو وإنترناسيونال.")

failures = []
plan = []


def rep(text, old, new, expect, label):
    n = text.count(old)
    if n != expect:
        failures.append(f"{label}: expected {expect} occurrences, found {n}")
        return text
    return text.replace(old, new)


def add_sentence_edit(label, path, separate_count_file=None):
    t = open(path, encoding="utf-8").read()
    t = rep(t, EN_OLD, EN_NEW, 2, f"{label} EN sentence")
    t = rep(t, AR_OLD, AR_NEW, 2, f"{label} AR sentence")
    t = rep(t, "121", "122", 5, f"{label} count 121->122 (5 locale slots)")
    plan.append((path, t))


def add_count_edit(label, path):
    t = open(path, encoding="utf-8").read()
    t = rep(t, "121", "122", 5, f"{label} count")
    plan.append((path, t))


add_sentence_edit("Client.tsx EN", CLIENT_EN)
add_sentence_edit("Client.tsx AR", CLIENT_AR)
add_count_edit("tool-seo daily.ts", DAILY)

if failures:
    print("ABORTING — no files written:")
    for f in failures:
        print("  FAIL:", f)
    sys.exit(1)

for path, text in plan:
    open(path, "w", encoding="utf-8").write(text)
    print("wrote", path)
print("ALL ASSERTIONS PASSED")
