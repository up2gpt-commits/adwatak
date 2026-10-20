#!/usr/bin/env python3
"""Probe ESPN's public soccer catalogue + scoreboard for competitions that have
fixtures in the tool's 3-day UTC window but are NOT polled yet."""
import json, re, sys, urllib.request, urllib.error, concurrent.futures, collections, datetime

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "application/json",
    "Accept-Encoding": "identity",
}

POLLED = set(json.load(open("/tmp/polled.json"))) if len(sys.argv) > 1 else set()


def get(url, timeout=15):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8", "replace"))


# 1. catalogue
cat = get("https://sports.core.api.espn.com/v2/sports/soccer/leagues?limit=400")
slugs = []
for it in cat.get("items", []):
    m = re.search(r"/leagues/([^?]+)", it.get("$ref", ""))
    if m:
        slugs.append(m.group(1))
print(f"catalogue slugs: {len(slugs)}")

# Probe the same 3-day UTC window the live route uses (yesterday / today / tomorrow).
# ⚠️ Do NOT hardcode this date — a stale window silently probes the wrong days and
#    reports competitions as idle when they actually have fixtures.
today = datetime.datetime.now(datetime.timezone.utc).date()
dates = [(today + datetime.timedelta(days=d)).strftime("%Y%m%d") for d in (-1, 0, 1)]

candidates = [s for s in slugs if s not in POLLED]
print(f"unpolled candidates: {len(candidates)}")


def probe(slug):
    total, err = 0, None
    for d in dates:
        try:
            j = get(f"https://site.api.espn.com/apis/site/v2/sports/soccer/{slug}/scoreboard?dates={d}")
            total += len(j.get("events", []))
        except urllib.error.HTTPError as e:
            err = e.code
            break
        except Exception as e:  # noqa
            err = type(e).__name__
            break
    return slug, total, err


results = []
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
    for slug, total, err in ex.map(probe, candidates):
        results.append((slug, total, err))

nonzero = sorted([r for r in results if r[1] > 0], key=lambda r: -r[1])
print(f"\n=== CANDIDATES WITH FIXTURES ({len(nonzero)}) ===")
for slug, total, err in nonzero:
    print(f"  {total:>3}  {slug}")

bad = sorted({r[2] for r in results if r[2]})
print("\nerror kinds:", bad)
print("HTTP400 slugs:", [r[0] for r in results if r[2] == 400])
json.dump([[s, n] for s, n, _ in nonzero], open("/tmp/probe_result.json", "w"))
