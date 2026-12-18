#!/usr/bin/env python3
"""Diff every polled slug against its gender pair (X.1 <-> X.w.1) and probe the missing side.

This is the cheapest high-yield check in the tool: it found ned.w.1 (10-31), aus.1 (10-22)
and fifa.world.u17 (11-08). Run it BEFORE the whole-catalogue sweep.

Usage: python3 scripts/probe_pairs.py [days]
"""
import json, sys, time, datetime, urllib.request, urllib.error, concurrent.futures

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "application/json",
    "Accept-Encoding": "identity",
}

polled = set(open("/tmp/polled.txt").read().split())

cands = set()
for s in polled:
    if ".w." in s:
        cands.add(s.replace(".w.", "."))
    else:
        parts = s.split(".")
        # insert .w before the last segment: eng.1 -> eng.w.1 ; fifa.world.u17 -> fifa.world.w.u17
        if len(parts) >= 2:
            cands.add(".".join(parts[:-1] + ["w", parts[-1]]))
cands -= polled
cands = sorted(c for c in cands if c)

days = int(sys.argv[1]) if len(sys.argv) > 1 else 10
# ⚠️ Second arg = workers. Default is deliberately LOW (3): at the old hardcoded 10 the
# run trips ESPN's 403 burst limit, every call sleeps in retry backoff, and a 2376-call
# probe that should take ~4 min is still running at 20 min with nothing printed.
# Probe runs must be serial-ish — one probe at a time, never two concurrently.
workers = int(sys.argv[2]) if len(sys.argv) > 2 else 3
start = datetime.datetime.now(datetime.timezone.utc).date() - datetime.timedelta(days=1)
dates = [(start + datetime.timedelta(days=i)).strftime("%Y%m%d") for i in range(days + 1)]


def get(url, timeout=20, attempts=4):
    """⚠️ Retry everything except HTTP 400. ESPN answers 403 in BURSTS; the original
    version returned on ANY HTTPError, so a burst made 30 women's slugs look like valid
    competitions with 0 fixtures (and one run reported a phantom HTTP400 list). Only 400
    means "slug does not exist"."""
    last = None
    for i in range(attempts):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return json.loads(r.read().decode("utf-8", "replace")), None
        except urllib.error.HTTPError as e:
            if e.code == 400:
                return None, 400
            last = e.code
            # 403 = ESPN burst limit → back off much harder than a plain timeout
            time.sleep((6.0 if e.code == 403 else 2.0) * (i + 1))
        except Exception as e:
            last = type(e).__name__
            time.sleep(2.0 * (i + 1))
    return None, last


def probe(job):
    slug, d = job
    time.sleep(0.25)  # pace: stay under ESPN's burst limit
    url = f"https://site.api.espn.com/apis/site/v2/sports/soccer/{slug}/scoreboard?dates={d}"
    data, err = get(url)
    if data is None:
        return slug, 0, err
    return slug, len(data.get("events") or []), None


jobs = [(s, d) for s in cands for d in dates]
print(f"pair candidates={len(cands)} dates={len(dates)} calls={len(jobs)} workers={workers}", flush=True)
res, errs = {}, {}
done = 0
with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as ex:
    for slug, n, err in ex.map(probe, jobs):
        done += 1
        if done % 200 == 0:
            print(f"  … {done}/{len(jobs)}", flush=True)
        if err:
            errs.setdefault(slug, set()).add(err)
        res[slug] = res.get(slug, 0) + n

bad = sorted(s for s, e in errs.items() if e == {400})
# A mix of errors is a 403 burst, NOT "exists with 0 fixtures" — never report it as ok.
unreachable = sorted((s, sorted(errs[s], key=str)) for s in errs
                     if s not in bad and any(e != 400 for e in errs[s]))
ok = sorted(((s, res[s]) for s in res if s not in bad and s not in dict(unreachable)),
            key=lambda x: -x[1])
print("\n=== EXISTS, FIXTURES IN WINDOW ===")
for s, n in ok:
    print(f"{n:5d}  {s}")
print("\nHTTP400 (does not exist):", bad)
print("UNREACHABLE (403/timeout — 0 is NOT evidence, re-probe):", unreachable)
json.dump(dict(ok), open("/tmp/pairs_result.json", "w"))
