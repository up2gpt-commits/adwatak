#!/usr/bin/env bash
# Live verification for the today-matches 94 -> 97 expansion (2026-11-01).
set -u
BASE="https://adwatak.cloud"

echo "=== 1. locales: status / h1 / h2 / hrefLang / new-copy hits (body only) ==="
for pair in "ar:/tools/today-matches" "en:/en/tools/today-matches" "tr:/tr/tools/today-matches" "id:/id/tools/today-matches" "fr:/fr/tools/today-matches"; do
  loc="${pair%%:*}"; path="${pair#*:}"
  curl -sL "$BASE$path" -o "/tmp/tm_$loc.html" --max-time 25
  code=$(curl -sL -o /dev/null -w '%{http_code}' "$BASE$path" --max-time 25)
  python3 - "$loc" "$code" <<'PY'
import sys, re
loc, code = sys.argv[1], sys.argv[2]
h = open(f"/tmp/tm_{loc}.html", encoding="utf-8").read()
h = re.sub(r"<script.*?</script>", " ", h, flags=re.S)
b = h[h.find("<body"):]
print(f"  {loc:3} http={code} h1={len(re.findall(r'<h1', b))} h2={len(re.findall(r'<h2', b))} "
      f"hrefLang={len(re.findall(r'hrefLang', h))} words={len(re.sub(r'<[^>]+>', ' ', b).split())}")
PY
done

echo
echo "=== 2. new copy present (expect 2 hits for the enumeration + 2 for the pass sentence) ==="
python3 - <<'PY'
checks = {
 "ar": ["دوري الأمم الأوروبية ودوري أمم الكونكاكاف وبطولة اتحاد جنوب آسيا", "باكستان والهند", "97 بطولة"],
 "en": ["UEFA Nations League, the CONCACAF Nations League and the SAFF Championship",
        "Pakistan vs India", "We poll 97 competitions"],
 "tr": ["UEFA Uluslar Ligi, CONCACAF Uluslar Ligi ve SAFF Şampiyonası",
        "Pakistan ile Hindistan", "dahil 97 turnuvayı"],
 "id": ["UEFA Nations League, CONCACAF Nations League, dan SAFF Championship",
        "Pakistan vs India", "97 kompetisi"],
 "fr": ["Ligue des Nations de l'UEFA, la Ligue des Nations de la CONCACAF et le Championnat de la SAFF",
        "Pakistan-Inde", "97 compétitions"],
}
for loc, needles in checks.items():
    h = open(f"/tmp/tm_{loc}.html", encoding="utf-8").read()
    out = []
    for n in needles:
        c = h.count(n)
        if c == 0 and n.replace("'", "&#x27;") in h:
            c = h.count(n.replace("'", "&#x27;"))
        out.append(f"{c}x {n[:42]!r}")
    print(f"  {loc:3} " + " | ".join(out))
PY

echo
echo "=== 3. prod API (cold) ==="
time curl -s --compressed "$BASE/api/today-matches" -o /tmp/api_prod.json --max-time 40
python3 - <<'PY'
import json
from collections import Counter
d = json.load(open("/tmp/api_prod.json"))
ev = d.get("events") or []
c = Counter(e.get("leagueSlug") for e in ev)
print("  window:", d.get("window"), "count:", d.get("count"), "events:", len(ev),
      "competitions with fixtures:", len(c))
for s in ("uefa.nations", "concacaf.nations.league", "afc.saff.championship"):
    print(f"  {s:26} in current 3-day window: {'yes' if s in c else 'no (round at D+4..D+11)'}")
PY

echo
echo "=== 4. sitemap + hreflang sanity ==="
curl -s "$BASE/sitemap.xml" --max-time 25 | grep -c 'today-matches' || true
