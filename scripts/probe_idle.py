#!/usr/bin/env python3
"""Probe the near-term / "idle but valid" candidate list across a WIDE window.

The 3-day sweep only sees what is in-window today; a cup or national-team round that sits
11-30 days out is invisible to it. This is the probe that found por.taca.portugal (11-09)
and uefa.nations (11-01).

Usage: python3 scripts/probe_idle.py [days]
"""
import json, sys, time, datetime, urllib.request, urllib.error, concurrent.futures

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "application/json",
    "Accept-Encoding": "identity",
}

CANDIDATES = [
    # near-term idle top flights
    "sui.1", "rou.1", "isr.1", "cze.1",
    # national-team / continental tournaments
    "caf.nations", "caf.nations_qual", "uefa.euro", "uefa.champions_qual",
    "uefa.europa_qual", "uefa.europa.conf_qual", "afc.cupq", "afc.champions_qual",
    "afc.w.asian.cup", "afc.asian.cup", "concacaf.champions", "concacaf.champions_cup",
    "concacaf.w.champions_cup", "fifa.w.champions_cup", "conmebol.recopa",
    "fifa.cwc", "fifa.world", "fifa.wwc", "fifa.intercontinental_cup",
    "global.u20.intercontinental_cup", "global.gulf_cup", "fifa.shebelieves",
    # super cups
    "esp.super_cup", "ita.super_cup", "ger.super_cup", "fra.super_cup",
    "uefa.super_cup", "ned.supercup", "arg.copa_de_la_superliga",
    "arg.supercopa.internacional", "par.1.supercopa", "bra.supercopa_do_brazil",
    "chi.super_cup", "usa.nwsl.cup", "ned.w.knvb_cup", "usa.usl.l1.cup",
    "concacaf.leagues.cup", "campeones.cup", "global.pinatar_cup",
    "friendly.emirates_cup", "global.arnold.clark_cup",
    # state championships
    "bra.camp.paulista", "bra.camp.carioca", "bra.camp.gaucho", "bra.camp.mineiro",
]

days = int(sys.argv[1]) if len(sys.argv) > 1 else 31
start = datetime.datetime.now(datetime.timezone.utc).date() - datetime.timedelta(days=1)
dates = [(start + datetime.timedelta(days=i)).strftime("%Y%m%d") for i in range(days + 1)]


def get(url, timeout=20, attempts=4):
    """Fetch one scoreboard date.

    ⚠️ Retry everything except HTTP 400. ESPN answers 403 in BURSTS when we hammer it
    (~2000 calls / 10 min), and the first version of this function returned on ANY
    HTTPError — so a 403 burst read as "0 fixtures" and an idle competition looked
    identical to a rate-limited one. 400 is the only answer that means "slug does not
    exist"; everything else must be retried and, if it still fails, reported.
    """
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
            time.sleep(2.0 * (i + 1))
        except Exception as e:
            last = type(e).__name__
            time.sleep(2.0 * (i + 1))
    return None, last


def probe(job):
    slug, d = job
    url = f"https://site.api.espn.com/apis/site/v2/sports/soccer/{slug}/scoreboard?dates={d}"
    data, err = get(url)
    if data is None:
        return slug, d, 0, err
    ev = data.get("events") or []
    return slug, d, len(ev), None


jobs = [(s, d) for s in CANDIDATES for d in dates]
print(f"candidates={len(CANDIDATES)} dates={len(dates)} calls={len(jobs)}", flush=True)
res = {}
errs = {}
with concurrent.futures.ThreadPoolExecutor(max_workers=12) as ex:
    for slug, d, n, err in ex.map(probe, jobs):
        if err:
            errs.setdefault(slug, set()).add(err)
        res[slug] = res.get(slug, 0) + n

bad = sorted(s for s, e in errs.items() if e == {400})
# A slug is only "0 fixtures" if EVERY date was answered. A 403/timeout mix puts it here.
unreachable = sorted((s, sorted(errs[s], key=str)) for s in errs if s not in bad
                     and any(e != 400 for e in errs[s]))
ok = sorted(((s, res[s]) for s in res if s not in bad), key=lambda x: -x[1])
print("\n=== FIXTURES IN WINDOW (includes already-polled slugs) ===")
for s, n in ok:
    print(f"{n:5d}  {s}" + (f"   ⚠️ partial: {errs[s]}" if s in dict(unreachable) else ""))
print("\nHTTP400 (does not exist):", bad)
print("UNREACHABLE (403/timeout — 0 is NOT evidence, re-probe):", unreachable)
json.dump(dict(ok), open("/tmp/idle_result.json", "w"))
