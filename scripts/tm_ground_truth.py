#!/usr/bin/env python3
"""Replicate the route's fetchLeagueDate for every polled slug over the tool's 3-day
UTC window, and report how many DISTINCT leagues carry real fixtures.

Ground truth for judging whether prod's count=16 is a bug or a genuinely quiet window.
"""
import json, re, urllib.request, urllib.error, datetime, time, concurrent.futures

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "application/json",
    "Accept-Encoding": "identity",
}
ESPN = "https://site.api.espn.com/apis/site/v2/sports/soccer"
POLLED = json.load(open("/tmp/polled.json"))

today = datetime.datetime.now(datetime.timezone.utc).date()
dates = [(today + datetime.timedelta(days=d)).strftime("%Y%m%d") for d in (-1, 0, 1)]


def get(slug, date, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(f"{ESPN}/{slug}/scoreboard?dates={date}", headers=UA)
            with urllib.request.urlopen(req, timeout=20) as r:
                return json.loads(r.read()).get("events", [])
        except urllib.error.HTTPError as e:
            if e.code == 400:
                return []
            time.sleep(1 + 2 * i)
        except Exception:
            time.sleep(1 + 2 * i)
    return None


def norm_ok(ev):
    """Mirror normalise()'s accept conditions."""
    comp = (ev.get("competitions") or [{}])[0]
    if not comp or not ev.get("id") or not ev.get("date"):
        return False
    cs = comp.get("competitors") or []
    home = next((c for c in cs if c.get("homeAway") == "home"), None)
    away = next((c for c in cs if c.get("homeAway") == "away"), None)
    if not home or not away:
        return False
    hn = ((home.get("team") or {}).get("displayName") or "").strip()
    an = ((away.get("team") or {}).get("displayName") or "").strip()
    if not hn or not an:
        return False
    if re.match(r"^TBD\b", hn, re.I) or re.match(r"^TBD\b", an, re.I):
        return False
    return True


jobs = [(s, d) for s in POLLED for d in dates]
per_league = {}
ids = set()
failed = 0
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
    futs = {ex.submit(get, s, d): (s, d) for s, d in jobs}
    for f in concurrent.futures.as_completed(futs):
        s, d = futs[f]
        evs = f.result()
        if evs is None:
            failed += 1
            continue
        for ev in evs:
            if norm_ok(ev):
                if ev["id"] not in ids:
                    ids.add(ev["id"])
                    per_league.setdefault(s, []).append(ev["id"])

print("window:", dates)
print("leagues polled:", len(POLLED), "jobs:", len(jobs), "failed jobs:", failed)
print("distinct valid fixtures:", len(ids))
print("leagues WITH fixtures:", len(per_league))
print("leagues with fixtures:", " ".join(sorted(per_league)))
