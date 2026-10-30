#!/usr/bin/env python3
"""Dump the actual fixtures for named ESPN slugs across the tool's 3-day UTC window.

Usage: python3 scripts/dump_slug_fixtures.py sco.cis arg.3 sco.tennents
Read the fixtures before accepting or rejecting a competition — a count is not a
value signal (see references/football-data-sources.md).
"""
import json, sys, datetime, urllib.request, concurrent.futures

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "application/json",
    "Accept-Encoding": "identity",
}
BASE = "https://site.api.espn.com/apis/site/v2/sports/soccer/{slug}/scoreboard?dates={d}"


def fixtures(slug, date):
    url = BASE.format(slug=slug, d=date)
    try:
        req = urllib.request.Request(url, headers=UA)
        with urllib.request.urlopen(req, timeout=20) as r:
            data = json.loads(r.read().decode("utf-8", "replace"))
    except Exception as e:
        return slug, date, None, f"{type(e).__name__}: {e}"
    out = []
    for ev in data.get("events", []):
        comp = (ev.get("competitions") or [{}])[0]
        teams = []
        for c in comp.get("competitors", []):
            teams.append(
                (c.get("homeAway"), (c.get("team") or {}).get("displayName"), c.get("score"))
            )
        out.append(
            {
                "name": ev.get("name"),
                "date": ev.get("date"),
                "state": ((ev.get("status") or {}).get("type") or {}).get("state"),
                "league": ((ev.get("league") or {}).get("name")),
                "teams": teams,
            }
        )
    return slug, date, out, None


def main():
    slugs = sys.argv[1:]
    dates = [(datetime.datetime.now(datetime.timezone.utc).date() + datetime.timedelta(days=o))
             .strftime("%Y%m%d") for o in (-1, 0, 1)]
    jobs = [(s, d) for s in slugs for d in dates]
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        results = list(ex.map(lambda j: fixtures(*j), jobs))
    for slug, date, out, err in sorted(results):
        print(f"\n--- {slug} {date} ---")
        if err:
            print(f"  ERROR {err}")
            continue
        if not out:
            print("  (no fixtures)")
        for f in out:
            t = " vs ".join(f"{x[1]}({x[2]})" for x in f["teams"] if x[0] == "home")
            t += " | " + " vs ".join(f"{x[1]}({x[2]})" for x in f["teams"] if x[0] == "away")
            print(f"  [{f['state']}] {f['name']}  | league={f['league']} | {f['date']} | {t}")


if __name__ == "__main__":
    main()
