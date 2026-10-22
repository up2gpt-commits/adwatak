#!/usr/bin/env python3
"""Probe ESPN's public soccer catalogue + scoreboard for competitions that have
fixtures in the tool's 3-day UTC window but are NOT polled yet.

Usage:
    python3 scripts/dump_polled.py            # writes /tmp/polled.json from leagues.ts
    python3 scripts/probe_espn_leagues.py /tmp/polled.json

⚠️ Pass the polled-slug file as argv[1]. Without it every slug is probed, including
   ones already covered, which produces a confusing unfiltered list.

⚠️ Retry-and-continue: each date is retried (transient timeouts happen at 6 workers)
   and a failing date does NOT abort the remaining dates. The old version `break`ed
   on the first error, so one timeout marked a live competition as fixture-less.
   A slug is only reported "unreachable" when EVERY date failed.
"""
import json, re, sys, time, urllib.request, urllib.error, concurrent.futures, datetime

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "application/json",
    "Accept-Encoding": "identity",
}

POLLED = set(json.load(open(sys.argv[1]))) if len(sys.argv) > 1 else set()


def get(url, timeout=15, attempts=3):
    last = None
    for i in range(attempts):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return json.loads(r.read().decode("utf-8", "replace")), None
        except urllib.error.HTTPError as e:
            return None, e.code          # 400 == slug genuinely does not exist
        except Exception as e:           # timeout / connreset — worth retrying
            last = type(e).__name__
            time.sleep(1.5 * (i + 1))
    return None, last


# 1. catalogue
cat, err = get("https://sports.core.api.espn.com/v2/sports/soccer/leagues?limit=400")
if cat is None:
    sys.exit(f"catalogue fetch failed: {err}")
slugs = []
for it in cat.get("items", []):
    m = re.search(r"/leagues/([^?]+)", it.get("$ref", ""))
    if m:
        slugs.append(m.group(1))
print(f"catalogue slugs: {len(slugs)}")

# Probe the same 3-day UTC window the live route uses (yesterday / today / tomorrow).
today = datetime.datetime.now(datetime.timezone.utc).date()
dates = [(today + datetime.timedelta(days=d)).strftime("%Y%m%d") for d in (-1, 0, 1)]
print(f"window: {' / '.join(dates)}")

candidates = [s for s in slugs if s not in POLLED]
print(f"unpolled candidates: {len(candidates)}")


def probe(slug):
    total = 0
    errs = []
    for d in dates:
        j, err = get(f"https://site.api.espn.com/apis/site/v2/sports/soccer/{slug}/scoreboard?dates={d}")
        if j is None:
            errs.append(err)
            continue          # ← continue, never break
        total += len(j.get("events", []))
    # unreachable only if every date failed
    dead = errs[0] if len(errs) == len(dates) else None
    return slug, total, dead, errs


results = []
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
    for slug, total, dead, errs in ex.map(probe, candidates):
        results.append((slug, total, dead, errs))

nonzero = sorted([r for r in results if r[1] > 0], key=lambda r: -r[1])
print(f"\n=== UNPOLLED CANDIDATES WITH FIXTURES ({len(nonzero)}) ===")
for slug, total, dead, errs in nonzero:
    flag = f"  (partial: {len(errs)}/3 dates failed)" if errs else ""
    print(f"  {total:>3}  {slug}{flag}")

http400 = [r[0] for r in results if r[2] == 400]
print("\nHTTP400 (slug does not exist):", len(http400))
print(http400)
partial = [r[0] for r in results if r[3] and len(r[3]) < len(dates)]
if partial:
    print("\n⚠️ partial-failure slugs (re-probe before trusting 0):", partial)

json.dump([[s, n] for s, n, _, _ in nonzero], open("/tmp/probe_result.json", "w"))
print("\nwrote /tmp/probe_result.json")
