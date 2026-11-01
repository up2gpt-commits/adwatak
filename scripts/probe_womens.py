#!/usr/bin/env python3
"""Probe constructed women's top-flight slugs (X.w.1) across a multi-day window.

ESPN's catalogue listing does not enumerate every `X.w.1` league (eng.w.1 / esp.w.1 /
mex.w.1 / ned.w.1 are polled but absent from the catalogue `items` scan), so the only
reliable test is to probe the constructed slug directly.

Usage: python3 scripts/probe_womens.py [days]
"""
import json, sys, time, datetime, urllib.request, urllib.error, concurrent.futures

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "application/json",
    "Accept-Encoding": "identity",
}

CANDIDATES = [
    "ita.w.1", "ger.w.1", "fra.w.2", "por.w.1", "jpn.w.1", "kor.w.1", "swe.w.1",
    "den.w.1", "nor.w.1", "bra.w.1", "arg.w.1", "col.w.1", "chi.w.1", "per.w.1",
    "rus.w.1", "sco.w.1", "bel.w.1", "aut.w.1", "sui.w.1", "chn.w.1", "ind.w.1",
    "tur.w.1", "gre.w.1", "pol.w.1", "cze.w.1", "ukr.w.1", "isr.w.1", "rou.w.1",
    "ksa.w.1", "mex.w.2", "usa.w.1", "usa.w.nwsl", "eng.w.2", "esp.w.2", "ned.w.2",
]


def get(url, timeout=20, attempts=3):
    last = None
    for i in range(attempts):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return json.loads(r.read().decode("utf-8", "replace")), None
        except urllib.error.HTTPError as e:
            return None, e.code
        except Exception as e:
            last = type(e).__name__
            time.sleep(1.0 * (i + 1))
    return None, last


days = int(sys.argv[1]) if len(sys.argv) > 1 else 7
base = datetime.datetime.now(datetime.timezone.utc).date()
dates = [(base + datetime.timedelta(days=d)).strftime("%Y%m%d") for d in range(1, days + 1)]
print(f"window: {' '.join(dates)}")


def probe(slug):
    total, errs, fixtures = 0, [], []
    for d in dates:
        j, err = get(f"https://site.api.espn.com/apis/site/v2/sports/soccer/{slug}/scoreboard?dates={d}")
        if j is None:
            errs.append(err)
            continue
        evs = j.get("events", [])
        total += len(evs)
        for e in evs:
            fixtures.append(f"{e.get('name')} @{d}")
    dead = errs[0] if len(errs) == len(dates) else None
    return slug, total, dead, errs, fixtures


results = []
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
    for r in ex.map(probe, CANDIDATES):
        results.append(r)

alive = [r for r in results if r[2] != 400]
print(f"\n=== SLUGS THAT EXIST (HTTP 200) ({len(alive)}) ===")
for slug, total, dead, errs, fx in sorted(alive, key=lambda r: -r[1]):
    flag = f"  (partial: {len(errs)}/{len(dates)} dates failed)" if errs else ""
    print(f"  {total:>3}  {slug}{flag}")
    for f in fx[:6]:
        print(f"        {f}")

print("\nHTTP400 (slug does not exist):", [r[0] for r in results if r[2] == 400])
json.dump([[s, n] for s, n, _, _, _ in alive if n > 0], open("/tmp/womens_result.json", "w"))
print("\nwrote /tmp/womens_result.json")
