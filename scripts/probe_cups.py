#!/usr/bin/env python3
"""Sweep UNPOLLED cup-type ESPN slugs across a wide date window.

Cups are intermittent: each round is played on a handful of dates, so a 3-day window
shows 0 fixtures for a perfectly major competition. This probes only slugs that look
like cups (cup/pokal/copa/coupe/coppa/taca/trophy/championship...) across N days so a
major cup is not judged by one quiet window.

Usage:
    python3 scripts/probe_cups.py /tmp/polled.json [days]
"""
import json, re, sys, time, datetime, urllib.request, urllib.error, concurrent.futures

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "application/json",
    "Accept-Encoding": "identity",
}
CUP_RE = re.compile(
    r"cup|pokal|copa|coupe|coppa|taca|trophy|coupe|beker|troph", re.I)
CATALOGUE = "https://sports.core.api.espn.com/v2/sports/soccer/leagues?limit=400"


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


def main():
    polled = set(json.load(open(sys.argv[1])))
    days = int(sys.argv[2]) if len(sys.argv) > 2 else 7
    cat, err = get(CATALOGUE)
    if not cat:
        raise SystemExit(f"catalogue fetch failed: {err}")
    slugs = []
    for it in cat.get("items", []):
        m = re.search(r"/leagues/([^?]+)", it.get("$ref", ""))
        if m:
            slugs.append(m.group(1))
    cands = [s for s in slugs if s not in polled and CUP_RE.search(s)]
    today = datetime.datetime.now(datetime.timezone.utc).date()
    dates = [(today + datetime.timedelta(days=o)).strftime("%Y%m%d")
             for o in range(-1, days)]
    print(f"catalogue={len(slugs)} unpolled-cup-like={len(cands)} dates={len(dates)}")
    print("candidates: " + " ".join(cands))

    def job(slug):
        total, examples, bad = 0, [], 0
        for d in dates:
            url = (f"https://site.api.espn.com/apis/site/v2/sports/soccer/"
                   f"{slug}/scoreboard?dates={d}")
            data, e = get(url)
            if e == 400:
                bad = 400
                break
            if data is None:
                bad += 1
                continue
            for ev in data.get("events", []):
                total += 1
                if len(examples) < 4:
                    examples.append(f"{ev.get('name')} @{d}")
        return slug, total, examples, bad

    results = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        for r in ex.map(job, cands):
            results.append(r)
    print("\n=== UNPOLLED CUP SLUGS WITH FIXTURES ===")
    hits = 0
    for slug, total, examples, bad in sorted(results, key=lambda x: -x[1]):
        if bad == 400:
            print(f"  [HTTP400] {slug}")
            continue
        if total:
            hits += 1
            print(f"  {total:4d}  {slug}")
            for e in examples:
                print(f"          {e}")
        elif bad:
            print(f"  partial {bad}/{len(dates)} dates failed: {slug}")
    print(f"\nslugs with fixtures in window: {hits}/{len(cands)}")


if __name__ == "__main__":
    main()
