#!/usr/bin/env python3
"""Probe the remaining unpolled NON-cup catalogue slugs (national-team tournaments,
state championships, promotion play-offs) across a wide window, because a 3-day window
cannot see a competition whose next round is beyond it.

Usage: python3 scripts/probe_noncup.py [days]
"""
import json, sys, time, datetime, urllib.request, urllib.error, concurrent.futures

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "application/json",
    "Accept-Encoding": "identity",
}

CANDIDATES = [
    "fifa.world.u17", "fifa.world.u20", "fifa.cwc", "fifa.wwc",
    "aff.championship", "caf.nations", "caf.championship", "caf.cosafa",
    "uefa.nations", "uefa.euro", "uefa.weuro", "uefa.euro_u21", "uefa.w.nations",
    "concacaf.nations.league", "concacaf.champions", "concacaf.gold",
    "conmebol.america", "conmebol.america.femenina",
    "fifa.worldq.concacaf", "fifa.worldq.conmebol", "fifa.worldq.ofc",
    "bra.camp.paulista", "bra.camp.carioca", "bra.camp.gaucho", "bra.camp.mineiro",
    "mex.campeon", "sco.challenge", "jpn.world_challenge", "esp.joan_gamper",
    "global.club_challenge", "uran.2", "uru.2", "concacaf.u23",
    "afc.saff.championship", "club.friendly", "ger.playoff.relegation",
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


days = int(sys.argv[1]) if len(sys.argv) > 1 else 14
base = datetime.datetime.now(datetime.timezone.utc).date()
dates = [(base + datetime.timedelta(days=d)).strftime("%Y%m%d") for d in range(-1, days)]
print(f"window: {dates[0]} .. {dates[-1]} ({len(dates)} days)")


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

print("\n=== SLUGS THAT EXIST (HTTP 200) ===")
for slug, total, dead, errs, fx in sorted([r for r in results if r[2] != 400], key=lambda r: -r[1]):
    flag = f"  (partial: {len(errs)}/{len(dates)} failed)" if errs else ""
    print(f"  {total:>3}  {slug}{flag}")
    for f in fx[:8]:
        print(f"        {f}")

print("\nHTTP400 (does not exist):", [r[0] for r in results if r[2] == 400])
json.dump([[s, n] for s, n, _, _, _ in results if n > 0], open("/tmp/noncups_result.json", "w"), indent=1)
print("\nwrote /tmp/noncups_result.json")
