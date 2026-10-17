#!/usr/bin/env python3
"""Build a catalogue of real internal URLs per locale, straight from the live sitemap.

Content generation links to tools and articles. Inventing those URLs would produce 404s
inside live articles, so the generator is handed only URLs that were actually crawled.
"""
import json
import re
import urllib.request

url = "https://adwatak.cloud/sitemap.xml"
xml = urllib.request.urlopen(url, timeout=60).read().decode("utf-8", "replace")
locs = re.findall(r"<loc>(.*?)</loc>", xml)
print("sitemap urls:", len(locs))

cat = {}
for u in locs:
    path = u.replace("https://adwatak.cloud", "")
    parts = [p for p in path.split("/") if p]
    if not parts:
        continue
    lang = parts[0] if parts[0] in ("en", "tr", "id", "fr") else "ar"
    seg = parts[1:] if lang != "ar" else parts
    if not seg:
        continue
    if seg[0] == "tools" and len(seg) == 2:
        cat.setdefault(lang, {}).setdefault("tools", []).append(u)
    elif seg[0] == "blog" and len(seg) == 2:
        cat.setdefault(lang, {}).setdefault("blog", []).append(u)
    elif seg[0] == "category" and len(seg) == 2:
        cat.setdefault(lang, {}).setdefault("category", []).append(u)

for lang in sorted(cat):
    print(lang, {k: len(v) for k, v in cat[lang].items()})
json.dump(cat, open("/tmp/link_catalogue.json", "w"), ensure_ascii=False, indent=1)
print("saved /tmp/link_catalogue.json")
