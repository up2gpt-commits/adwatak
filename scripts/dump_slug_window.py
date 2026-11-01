#!/usr/bin/env python3
"""Dump every fixture for one or more slugs across a wide window so the fixtures can be
READ before a slug is accepted or rejected (the documented rule: judge a competition by
what its fixtures ARE).

Usage: python3 scripts/dump_slug_window.py <days-back> <days-forward> slug [slug ...]
"""
import json, sys, time, datetime, urllib.request, urllib.error

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "application/json",
    "Accept-Encoding": "identity",
}


def get(url, timeout=20, attempts=3):
    for i in range(attempts):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return json.loads(r.read().decode("utf-8", "replace"))
        except urllib.error.HTTPError as e:
            return {"_err": e.code}
        except Exception:
            time.sleep(1.0 * (i + 1))
    return None


back, fwd = int(sys.argv[1]), int(sys.argv[2])
slugs = sys.argv[3:]
base = datetime.datetime.now(datetime.timezone.utc).date()
dates = [(base + datetime.timedelta(days=d)).strftime("%Y%m%d") for d in range(-back, fwd + 1)]

for slug in slugs:
    print(f"\n########## {slug} ##########")
    total = 0
    for d in dates:
        j = get(f"https://site.api.espn.com/apis/site/v2/sports/soccer/{slug}/scoreboard?dates={d}")
        if not j or "_err" in j:
            print(f"  {d}: ERR {j}")
            continue
        evs = j.get("events", [])
        if not evs:
            continue
        for e in evs:
            comp = (e.get("competitions") or [{}])[0]
            cs = comp.get("competitors", [])
            home = next((c for c in cs if c.get("homeAway") == "home"), {})
            away = next((c for c in cs if c.get("homeAway") == "away"), {})
            hn = (home.get("team") or {}).get("displayName", "?")
            an = (away.get("team") or {}).get("displayName", "?")
            st = ((comp.get("status") or {}).get("type") or {}).get("state", "?")
            print(f"  {d}  {st:>4}  {hn}  vs  {an}   ({e.get('date')})")
            total += 1
    print(f"  -- total {total} in {len(dates)} days")
