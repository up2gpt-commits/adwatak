#!/usr/bin/env python3
"""Dump fixtures for candidate slugs with polite retries (ESPN intermittently 403s bursts)."""
import json, sys, time, datetime, subprocess

slugs = sys.argv[1].split(",")
days = int(sys.argv[2]) if len(sys.argv) > 2 else 3
start = datetime.datetime.now(datetime.timezone.utc).date() - datetime.timedelta(days=1)
dates = [(start + datetime.timedelta(days=i)).strftime("%Y%m%d") for i in range(days)]


def fetch(slug, d):
    url = f"https://site.api.espn.com/apis/site/v2/sports/soccer/{slug}/scoreboard?dates={d}"
    for attempt in range(5):
        p = subprocess.run(
            ["curl", "-s", "--compressed", "-m", "25", "-w", "\n%{http_code}", url],
            capture_output=True, text=True)
        body, _, code = p.stdout.rpartition("\n")
        if code.strip() == "200":
            try:
                return json.loads(body), None
            except Exception as e:
                return None, f"json:{type(e).__name__}"
        if code.strip() == "400":
            return None, "400"
        time.sleep(2 + attempt * 2)
    return None, code.strip()


for slug in slugs:
    print(f"\n===== {slug} =====", flush=True)
    total = 0
    for d in dates:
        data, err = fetch(slug, d)
        time.sleep(0.8)
        if data is None:
            print(f"  {d}: ERR {err}")
            continue
        evs = data.get("events") or []
        total += len(evs)
        for ev in evs:
            comp = (ev.get("competitions") or [{}])[0]
            names = [(t.get("team") or {}).get("displayName", "?") for t in (comp.get("competitors") or [])]
            print(f"  {d} {ev.get('date','')[11:16]}Z  {' vs '.join(names)}")
    print(f"  TOTAL {slug}: {total}")
