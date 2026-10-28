#!/usr/bin/env python3
"""Dump the ACTUAL fixtures for candidate ESPN slugs, so accept/reject decisions
are based on real content rather than a fixture count.

WHY THIS EXISTS
---------------
football-data-sources.md: "A FIXTURE COUNT IS NOT A VALUE SIGNAL - DUMP THE FIXTURES."
The single biggest unpolled candidate on 2026-10-23 was `sco.tennents` with 20 fixtures -
and every one was amateur/junior (Penicuik, Bonnyton Thistle, Lochee United...). Adding it
would have injected 20 semi-pro fixtures into an Arabic-first feed for the sake of a number.
Past sessions hand-wrote this probe each time; this is the reusable form.

USAGE
-----
    python3 scripts/dump_candidate_fixtures.py esp.copa_del_rey ger.dfb_pokal eng.5
    python3 scripts/dump_candidate_fixtures.py --window 3 --workers 6 <slug> [<slug> ...]

Output is one block per slug with the real fixture names, dates, states and venue, so you
can judge relevance by eye before touching leagues.ts.

Exit code is 0 always - this is an inspection tool, not a gate.
"""
import argparse
import concurrent.futures
import datetime
import json
import urllib.error
import urllib.request

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "application/json",
    # Without this you get raw gzip bytes and json.loads dies on 0x8b.
    "Accept-Encoding": "identity",
}

BASE = "https://site.api.espn.com/apis/site/v2/sports/soccer"


def get(url, timeout=20):
    """Return (json, None) or (None, error-string). 400 means the slug does not exist."""
    try:
        req = urllib.request.Request(url, headers=UA)
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.loads(r.read().decode("utf-8", "replace")), None
    except urllib.error.HTTPError as e:
        return None, f"HTTP{e.code}"
    except Exception as e:
        return None, type(e).__name__


def probe(slug, dates, retries=2):
    """Probe one slug across the date window. Retries transient failures."""
    rows, statuses = [], []
    for d in dates:
        j = err = None
        for _ in range(retries + 1):
            j, err = get(f"{BASE}/{slug}/scoreboard?dates={d}")
            if j is not None:
                break
        if j is None:
            statuses.append(f"{d}:{err}")
            continue
        statuses.append(f"{d}:ok{len(j.get('events', []))}")
        for e in j.get("events", []):
            comp = (e.get("competitions") or [{}])[0]
            teams = []
            for c in comp.get("competitors", []):
                t = c.get("team", {})
                teams.append(t.get("displayName") or t.get("shortDisplayName") or "?")
            rows.append(
                {
                    "date": d,
                    "kickoff": e.get("date"),
                    "state": e.get("status", {}).get("type", {}).get("state"),
                    "name": e.get("name") or " vs ".join(teams),
                    "venue": (comp.get("venue") or {}).get("fullName"),
                }
            )
    return slug, rows, statuses


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slugs", nargs="+", help="ESPN league slugs to inspect")
    ap.add_argument("--window", type=int, default=3,
                    help="days total, centred on today (default 3 = yesterday/today/tomorrow)")
    ap.add_argument("--workers", type=int, default=6)
    args = ap.parse_args()

    today = datetime.datetime.now(datetime.timezone.utc).date()
    if args.window <= 1:
        offsets = [0]
    else:
        half = args.window // 2
        offsets = list(range(-half, args.window - half))
    dates = [(today + datetime.timedelta(days=o)).strftime("%Y%m%d") for o in offsets]

    print(f"UTC window: {' / '.join(dates)}   slugs: {len(args.slugs)}")
    print("(requesting Accept-Encoding: identity so JSON parses cleanly)\n")

    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as ex:
        results = list(ex.map(lambda s: probe(s, dates), args.slugs))

    for slug, rows, statuses in results:
        print(f"=== {slug}  ({len(rows)} fixture rows) ===")
        print(f"    per-date: {', '.join(statuses)}")
        if any(s.endswith("HTTP400") for s in statuses):
            print("    ⚠️ HTTP 400 -> slug does not exist in ESPN's catalogue.")
        seen = set()
        for r in rows:
            if r["name"] in seen:
                continue
            seen.add(r["name"])
            venue = f"  @ {r['venue']}" if r["venue"] else ""
            print(f"      {r['date']}  {r['kickoff']}  {str(r['state']):5}  {r['name']}{venue}")
        if not rows:
            print("      (0 fixtures — valid-but-idle is NOT the same as dead; "
                  "only HTTP 400 means dead)")
        print()

    print("REMINDER: judge each slug on the CONTENT above, then add accepted slugs to")
    print("src/app/lib/today-matches/leagues.ts AND refresh the 3 copy locations")
    print("(coverageNote, SEO[locale][3], tool-seo registry counts) in all 5 locales.")


if __name__ == "__main__":
    main()
