#!/usr/bin/env python3
"""Sample the live API several times and map returned leagues onto LEAGUE_SLUGS order.
If the union never contains a slug beyond roughly the first 17, the fan-out is being
truncated (Cloudflare Workers subrequest cap), not merely an idle window."""
import json, re, subprocess, time, urllib.request

src = open("src/app/lib/today-matches/leagues.ts", encoding="utf-8").read()
block = src[src.index("export const LEAGUES"):src.index("export const LEAGUE_BY_SLUG")]
order = re.findall(r'\n    slug: "([^"]+)"', block)
print("catalogue size:", len(order))

union = set()
for i in range(6):
    req = urllib.request.Request(
        f"https://adwatak.cloud/api/today-matches?sample={int(time.time())}{i}",
        headers={"User-Agent": "probe"},
    )
    with urllib.request.urlopen(req, timeout=60) as r:
        d = json.loads(r.read())
    ls = d.get("leagues", [])
    union |= set(ls)
    idx = [order.index(s) if s in order else -1 for s in ls]
    print(f"sample {i}: count={d.get('count'):<4} leagues={len(ls):<3} max_index={max(idx) if idx else 'n/a'}")
    time.sleep(4)

print("\nUNION of leagues ever returned:", len(union))
missing_early = [s for s in order[:40] if s not in union]
print("of the first 40 slugs, never seen:", len(missing_early))
print("slugs seen with index >= 20:", [s for s in union if s in order and order.index(s) >= 20])
