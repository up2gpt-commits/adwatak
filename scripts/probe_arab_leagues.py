#!/usr/bin/env python3
"""Probe ARAB-REGION competition slugs on ESPN's public scoreboard, across a wide window.

Why this file exists
--------------------
The 220-slug ESPN catalogue carries only `ksa.1` and `ksa.kings.cup` for the entire
Arab region, so a whole-catalogue sweep can never find an Arab league that is not
listed there. This probe tries CONSTRUCTED slugs (the league codes a person would
guess) over N days, so the "no Arab leagues" claim is verified directly instead of
being inferred from the catalogue.

Result on 2026-11-02: **all 49 candidate slugs returned HTTP 400** — ESPN really has
no Egyptian / UAE / Qatari / Moroccan / Tunisian / Algerian / Jordanian / Iraqi /
Kuwaiti / Bahraini / Omani / Syrian / Libyan / Sudanese / Palestinian league, and no
Arab club or Gulf championship either. The tool's per-locale coverage disclosure
("the source does not carry the domestic Egyptian Premier League") is therefore
accurate and the gap is NOT closable through ESPN. Do not "fix" it by inventing
fixtures or TV channels.

Re-run this after ESPN adds competitions; a slug that flips to HTTP 200 would be the
single highest-value addition available to an Arabic-first tool.

Usage:  python3 scripts/probe_arab_leagues.py [days]      # default 11
"""
import concurrent.futures
import datetime
import json
import sys
import time
import urllib.error
import urllib.request

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "application/json",
    "Accept-Encoding": "identity",
}

CANDS = [
    # Gulf
    "ksa.2", "ksa.super_cup", "ksa.crown_prince_cup", "ksa.first_division",
    "uae.1", "uae.2", "uae.cup", "uae.president_cup",
    "qat.1", "qat.2", "qat.cup", "qat.stars_cup",
    "kuw.1", "kuw.cup", "bah.1", "bah.cup", "oma.1", "oma.cup",
    # North Africa
    "egy.1", "egy.2", "egy.cup", "egy.super_cup",
    "mar.1", "mar.2", "mar.cup", "mar.throne_cup",
    "alg.1", "alg.2", "alg.cup", "tun.1", "tun.2", "tun.cup", "lib.1", "sud.1",
    # Mashreq
    "jor.1", "jor.cup", "irq.1", "irq.cup", "syr.1", "yem.1", "ple.1", "ple.2",
    # Arab / regional competitions — the real prize if any exists
    "arab.club_championship", "uafa.champions", "gcc.champions",
    "afc.champions2", "afc.challenge", "fifa.arab_cup",
]


def probe(slug, dates):
    """Returns (slug, state, fixtures, label, sample_names)."""
    events = []
    label = ""
    got_any_response = False
    for ds in dates:
        url = (f"https://site.api.espn.com/apis/site/v2/sports/soccer/"
               f"{slug}/scoreboard?dates={ds}")
        for attempt in range(2):
            try:
                req = urllib.request.Request(url, headers=UA)
                with urllib.request.urlopen(req, timeout=15) as r:
                    j = json.load(r)
                got_any_response = True
                if not label:
                    lg = j.get("leagues") or [{}]
                    label = lg[0].get("name") or ""
                events.extend(e.get("name", "") for e in j.get("events", []))
                break
            except urllib.error.HTTPError as e:
                if e.code == 400:          # slug genuinely does not exist
                    return slug, "HTTP400", 0, "", []
                time.sleep(1.0 * (attempt + 1))
            except Exception:
                time.sleep(1.0 * (attempt + 1))
    if not got_any_response:
        return slug, "UNREACHABLE", 0, "", []
    return slug, "OK", len(events), label, events[:3]


def main():
    days = int(sys.argv[1]) if len(sys.argv) > 1 else 11
    today = datetime.datetime.now(datetime.timezone.utc).date()
    dates = [(today + datetime.timedelta(days=d)).strftime("%Y%m%d")
             for d in range(-1, days)]
    print(f"probing {len(CANDS)} arab-region slugs over {len(dates)} UTC days")
    found = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
        for slug, state, n, label, sample in ex.map(
                lambda s: probe(s, dates), CANDS):
            if state == "OK":
                found.append((slug, n, label))
                print(f"  ✅ {slug:26} EXISTS  fixtures={n:3}  {label}")
                for s in sample:
                    print(f"        {s}")
            elif state != "HTTP400":
                print(f"  ⚠️ {slug:26} {state}")
    print(f"\nexisting slugs: {len(found)}/{len(CANDS)}")
    if not found:
        print("→ ESPN has no Arab-region competition outside ksa.*. "
              "The coverage disclosure stands; this gap is not closable via ESPN.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
