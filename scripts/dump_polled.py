#!/usr/bin/env python3
"""Extract the polled league slugs from src/app/lib/today-matches/leagues.ts
and write them to /tmp/polled.json for probe_espn_leagues.py."""
import json, re

t = open("src/app/lib/today-matches/leagues.ts").read()
i = t.find("LEAGUES")
if i == -1:
    raise SystemExit("LEAGUES array not found")
seg = t[i:]
slugs = re.findall(r'slug:\s*"([^"]+)"', seg)
if not slugs:
    slugs = re.findall(r'"([a-z0-9._]+)"', seg)
slugs = list(dict.fromkeys(slugs))
json.dump(slugs, open("/tmp/polled.json", "w"))
print(f"polled slugs: {len(slugs)}")
print(" ".join(slugs))
