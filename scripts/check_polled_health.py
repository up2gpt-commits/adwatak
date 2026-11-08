#!/usr/bin/env python3
"""Data-integrity check: every polled ESPN soccer slug must return HTTP 200.

Catches the esp.copa.del.rey -> esp.copa_del_rey class of silent upstream rename,
which otherwise shows up only as a competition quietly vanishing from the feed.

Usage: python3 scripts/check_polled_health.py [days]
"""
import concurrent.futures
import datetime
import json
import subprocess
import sys
import time
import urllib.request

ROOT = "/home/ops123/adwatak"
DAYS = int(sys.argv[1]) if len(sys.argv) > 1 else 1


def polled_slugs():
    out = subprocess.run(
        ["python3", f"{ROOT}/scripts/dump_polled.py"], capture_output=True, text=True, cwd=ROOT
    ).stdout
    # dump_polled.py prints a header line ("polled slugs: 97") then the slugs.
    lines = [ln.strip() for ln in out.splitlines() if ln.strip()]
    body = " ".join(ln for ln in lines if not ln.startswith("polled"))
    return [s for s in body.split() if "." in s]


def probe(job):
    slug, day = job
    url = (
        "https://site.api.espn.com/apis/site/v2/sports/soccer/"
        f"{slug}/scoreboard?dates={day}"
    )
    last = "unknown"
    for attempt in range(3):
        try:
            req = urllib.request.Request(
                url,
                headers={
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                    "(KHTML, like Gecko) Chrome/124 Safari/537.36",
                    "Accept-Encoding": "gzip, deflate, br",
                },
            )
            with urllib.request.urlopen(req, timeout=20) as r:
                raw = r.read()
                if r.headers.get("Content-Encoding") == "gzip":
                    import gzip

                    raw = gzip.decompress(raw)
                code = r.status
                data = json.loads(raw)
                return (slug, day, code, len(data.get("events", [])))
        except urllib.error.HTTPError as e:
            return (slug, day, e.code, -1)
        except Exception as exc:  # noqa: BLE001
            last = type(exc).__name__
            time.sleep(1 + attempt)
    print(f"  UNREACHABLE {slug} {day} -> {last}")
    return (slug, day, 0, -1)


def main():
    slugs = polled_slugs()
    today = datetime.datetime.now(datetime.timezone.utc).date()
    days = [(today + datetime.timedelta(days=d)).strftime("%Y%m%d") for d in range(-1, DAYS - 1)]
    jobs = [(s, d) for s in slugs for d in days]
    print(f"probing {len(slugs)} slugs x {len(days)} days = {len(jobs)} calls")
    results = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=16) as ex:
        for res in ex.map(probe, jobs):
            results.append(res)
    dead = [r for r in results if r[2] != 200]
    by_slug = {}
    for slug, day, code, n in results:
        by_slug.setdefault(slug, []).append((code, n))
    print(f"calls={len(results)} dead={len(dead)}")
    for slug, day, code, n in dead:
        print(f"  DEAD {slug} {day} -> HTTP {code}")
    bad_len = 0
    for slug, vals in sorted(by_slug.items()):
        if len(vals) != len(days):
            bad_len += 1
            print(f"  PARTIAL {slug}: {len(vals)}/{len(days)} dates answered")
    print(f"partial_slugs={bad_len}")
    total = sum(n for _, _, c, n in results if c == 200)
    print(f"fixtures_in_window={total}")


if __name__ == "__main__":
    main()
