#!/usr/bin/env python3
"""Submit the today-matches locale URLs to IndexNow (Bing/Yandex + others).

Only the two ACTIVE locales are submitted (ar + en). The retired /tr, /id and
/fr trees are 301s to /en since 2026-11 — submitting them burns crawl budget
on redirects, so they were dropped from URLS.
"""
import json, urllib.request, urllib.error

KEY = "10f18223daeb9d684e5c2a0ef1cb28bb"
HOST = "adwatak.cloud"
URLS = [
    "https://adwatak.cloud/tools/today-matches",
    "https://adwatak.cloud/en/tools/today-matches",
]
# Cloudflare 403s urllib's default UA on static assets; use a browser UA.
UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36"
}

# 1. confirm the key file is live
kf = f"https://{HOST}/{KEY}.txt"
try:
    with urllib.request.urlopen(urllib.request.Request(kf, headers=UA), timeout=20) as r:
        body = r.read().decode().strip()
    print(f"key file {kf} -> HTTP {r.status}, content matches: {body == KEY}")
except Exception as e:
    print(f"key file unreachable: {e}")

# 2. submit
payload = {
    "host": HOST,
    "key": KEY,
    "keyLocation": kf,
    "urlList": URLS,
}
req = urllib.request.Request(
    "https://api.indexnow.org/indexnow",
    data=json.dumps(payload).encode(),
    headers={"Content-Type": "application/json; charset=utf-8"},
    method="POST",
)
try:
    with urllib.request.urlopen(req, timeout=40) as r:
        print(f"IndexNow -> HTTP {r.status} {r.reason}")
        print("submitted", len(URLS), "urls")
        for u in URLS:
            print("   ", u)
except urllib.error.HTTPError as e:
    print(f"IndexNow -> HTTP {e.code} {e.reason}")
    print(e.read().decode()[:400])
except Exception as e:
    print(f"IndexNow failed: {type(e).__name__}: {e}")
