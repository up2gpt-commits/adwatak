#!/usr/bin/env python3
"""Probe the unpolled-slug residue that NO wide-window probe covers.

Why this exists: probe_espn_leagues (3-day, whole catalogue), probe_cups (10-day,
cup-like), probe_noncup (21-day, a hardcoded list), probe_idle (120-day, a hardcoded
list) and probe_womens (constructed X.w.1) do not cover every unpolled slug over a
wide window. On 2026-12-17 the uncovered residue was 14 slugs:

    caf.w.nations concacaf.w.gold eng.charity fifa.concacaf.olympicsq
    fifa.conmebol.olympicsq fifa.friendly_u21 fifa.olympics fifa.w.concacaf.olympicsq
    fifa.w.olympics fifa.wcq.ply nonfifa uefa.euro.u19 uefa.euroq bol.ply.rel

Result over 91 UTC days: 0 fixtures for every slug except bol.ply.rel (2 — Bolivian
promotion/relegation play-off, standing reject). caf.w.nations + concacaf.w.gold hit an
ESPN 403 burst in the concurrent run — a 403 is NOT "idle", so re-probe a throttled
slug slowly (concurrency 1) before believing a zero: both then returned 0 with no errors.

Usage: python3 scripts/probe_uncovered.py [days]
"""
import json, sys, time, datetime, urllib.request, urllib.error, concurrent.futures

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "application/json",
    "Accept-Encoding": "identity",
}
SLUGS = ['caf.w.nations', 'concacaf.w.gold', 'eng.charity', 'fifa.concacaf.olympicsq',
         'fifa.conmebol.olympicsq', 'fifa.friendly_u21', 'fifa.olympics',
         'fifa.w.concacaf.olympicsq', 'fifa.w.olympics', 'fifa.wcq.ply', 'nonfifa',
         'uefa.euro.u19', 'uefa.euroq', 'bol.ply.rel']
days = int(sys.argv[1]) if len(sys.argv) > 1 else 90
start = datetime.datetime.now(datetime.timezone.utc).date() - datetime.timedelta(days=1)
dates = [(start + datetime.timedelta(days=i)).strftime("%Y%m%d") for i in range(days + 1)]


def get(url, attempts=4):
    last = None
    for i in range(attempts):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=20) as r:
                return json.loads(r.read().decode("utf-8", "replace")), None
        except urllib.error.HTTPError as e:
            if e.code == 400:
                return None, 400
            last = e.code
            time.sleep(2.0 * (i + 1))
        except Exception as e:
            last = type(e).__name__
            time.sleep(2.0 * (i + 1))
    return None, last


def probe(job):
    slug, d = job
    data, err = get(f"https://site.api.espn.com/apis/site/v2/sports/soccer/{slug}/scoreboard?dates={d}")
    if data is None:
        return slug, 0, err, []
    evs = data.get("events") or []
    return slug, len(evs), None, [(e.get("date", "")[:10], e.get("name", "")) for e in evs]


jobs = [(s, d) for s in SLUGS for d in dates]
print(f"slugs={len(SLUGS)} dates={len(dates)} calls={len(jobs)}", flush=True)
res, errs, samples = {}, {}, {}
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
    for slug, n, err, ev in ex.map(probe, jobs):
        if err:
            errs.setdefault(slug, set()).add(err)
        res[slug] = res.get(slug, 0) + n
        if ev:
            samples.setdefault(slug, []).extend(ev)
for s in SLUGS:
    e = errs.get(s, set())
    flag = ""
    if e == {400}:
        flag = " HTTP400"
    elif e:
        flag = f" ERRORS={sorted(map(str, e))}"
    print(f"{res.get(s,0):5d}  {s}{flag}")
    for d, n in samples.get(s, [])[:8]:
        print(f"        {d}  {n}")
json.dump({"counts": res, "samples": samples}, open("/tmp/uncovered_result.json", "w"))
