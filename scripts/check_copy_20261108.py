import sys, urllib.request, html

BASE = sys.argv[1] if len(sys.argv) > 1 else "https://adwatak.cloud"
PATHS = {"ar": f"{BASE}/tools/today-matches", "en": f"{BASE}/en/tools/today-matches"}
NEEDLES = {
    "ar": ("كأس العالم لكرة القدم تحت 17 سنة المستضاف في قطر", "100 بطولة"),
    "en": ("FIFA U-17 World Cup — hosted in Qatar", "We poll 100 competitions"),
}
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36"}

ok = True
for loc, url in PATHS.items():
    req = urllib.request.Request(url, headers=UA)
    body = urllib.request.urlopen(req, timeout=45).read().decode("utf-8", "replace")
    body = html.unescape(body)
    sent, count = NEEDLES[loc]
    a, b = body.count(sent), body.count(count)
    status = "PASS" if (a == 2 and b == 1) else "FAIL"
    if status == "FAIL":
        ok = False
    print(f"{loc}: copy={a}x (want 2)  count-claim={b}x (want 1)  {status}")
print("RESULT:", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 1)
