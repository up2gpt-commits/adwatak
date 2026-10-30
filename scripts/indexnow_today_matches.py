#!/usr/bin/env python3
"""Submit the today-matches URLs + sitemap to IndexNow (Bing/Yandex/Google).

Reads the key from the explicit key file — NEVER `public/*.txt` (that glob also
picks up ads.txt / robots.txt / a stale key and IndexNow answers 422).
"""
import json, pathlib, urllib.error, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
KEYFILE = ROOT / "public" / "10f18223daeb9d684e5c2a0ef1cb28bb.txt"
key = KEYFILE.read_text().strip()
print(f"keylen={len(key)} (must be 32)")
assert len(key) == 32, "wrong key string — check the explicit path"

urls = [
    "https://adwatak.cloud/tools/today-matches",
    "https://adwatak.cloud/en/tools/today-matches",
    "https://adwatak.cloud/tr/tools/today-matches",
    "https://adwatak.cloud/id/tools/today-matches",
    "https://adwatak.cloud/fr/tools/today-matches",
    "https://adwatak.cloud/sitemap.xml",
]
payload = json.dumps(
    {
        "host": "adwatak.cloud",
        "key": key,
        "keyLocation": f"https://adwatak.cloud/{key}.txt",
        "urlList": urls,
    }
).encode()
req = urllib.request.Request(
    "https://api.indexnow.org/indexnow",
    data=payload,
    headers={"Content-Type": "application/json"},
    method="POST",
)
try:
    with urllib.request.urlopen(req, timeout=60) as r:
        print("IndexNow HTTP", r.status, r.read().decode()[:200])
except urllib.error.HTTPError as e:
    print("IndexNow HTTP", e.code, e.read().decode()[:300])
