#!/usr/bin/env python3
"""Summarise /tmp/audit_baseline.json into the numbers that drive the plan.

Usage: python3 scripts/summarise_audit.py [/tmp/audit.json]
"""
import json
import re
import sys
from collections import Counter, defaultdict

LOCALES = ("", "/en", "/tr", "/id", "/fr")
JSON_ARG = sys.argv[1] if len(sys.argv) > 1 else "/tmp/audit_baseline.json"


def load(path):
    d = json.load(open(path))
    if isinstance(d, dict):
        d = d.get("pages", d)
        if isinstance(d, dict):
            d = list(d.values())
    return d


def kind(url):
    p = url.replace("https://adwatak.cloud", "")
    for loc in ("/en", "/tr", "/id", "/fr"):
        if p.startswith(loc + "/"):
            p = p[len(loc):]
            break
    if p.startswith("/tools/"):
        return "tool"
    if p.startswith("/blog/"):
        return "blog"
    if p.startswith("/category/"):
        return "category"
    if p.startswith("/blog"):
        return "blogindex"
    return "static"


def locale_of(url):
    p = url.replace("https://adwatak.cloud", "")
    for loc in ("en", "tr", "id", "fr"):
        if p.startswith("/" + loc + "/"):
            return loc
    return "ar"


pages = load(JSON_ARG)
print(f"pages crawled: {len(pages)}\n")

by_kind = defaultdict(list)
for p in pages:
    by_kind[kind(p["url"])].append(p)

print("== health ==")
print(f"  non-200            : {sum(1 for p in pages if p.get('status') != 200)}")
print(f"  noindex            : {sum(1 for p in pages if p.get('noindex'))}")
print(f"  canonical not self : {sum(1 for p in pages if not p.get('canonical_ok'))}")
print(f"  JSON-LD errors     : {sum(1 for p in pages if p.get('ld_errors'))}")
print()

print("== by page kind ==")
for k in sorted(by_kind, key=lambda x: -len(by_kind[x])):
    print(f"  {k:10} {len(by_kind[k])}")
print()

print("== titles ==")
long_t = [p for p in pages if (p.get("title_len") or 0) > 60]
short_t = [p for p in pages if (p.get("title_len") or 0) < 30]
titles = Counter((p.get("title") or "").strip() for p in pages)
dupes = {t: c for t, c in titles.items() if c > 1 and t}
print(f"  >60 chars : {len(long_t)}   {dict(Counter(kind(p['url']) for p in long_t))}")
print(f"  <30 chars : {len(short_t)}   {dict(Counter(kind(p['url']) for p in short_t))}")
print(f"  duplicated: {len(dupes)} title(s)  ->  {list(dupes.items())[:6]}")
print()

print("== descriptions ==")
long_d = [p for p in pages if (p.get("desc_len") or 0) > 160]
empty_d = [p for p in pages if not (p.get("desc") or "").strip()]
print(f"  >160 chars : {len(long_d)}   {dict(Counter(kind(p['url']) for p in long_d))}")
print(f"  missing    : {len(empty_d)}")
print()

print("== thin pages (<400 words) ==")
thin = [p for p in pages if (p.get("words") or 0) < 400]
print(f"  total: {len(thin)}")
for k in sorted(set(kind(p["url"]) for p in thin)):
    sub = [p for p in thin if kind(p["url"]) == k]
    print(f"    {k:10} {len(sub):4}   locales: {dict(Counter(locale_of(p['url']) for p in sub))}")
print()

print("== structured data gaps ==")
no_faq = [p for p in pages if not p.get("has_faq_schema")]
no_bc = [p for p in pages if not p.get("has_breadcrumb")]
print(f"  FAQPage missing      : {len(no_faq)}   {dict(Counter(kind(p['url']) for p in no_faq))}")
print(f"  BreadcrumbList missing: {len(no_bc)}   {dict(Counter(kind(p['url']) for p in no_bc))}")
print()

print("== H2 depth ==")
no_h2 = [p for p in pages if (p.get("h2") or 0) == 0]
print(f"  pages with 0 H2: {len(no_h2)}   {dict(Counter(kind(p['url']) for p in no_h2))}")
print(f"  pages with <3 H2: {sum(1 for p in pages if len(p.get('h2') or []) < 3)}")
print()

for k in ("tool", "blog", "category", "static"):
    sub = by_kind.get(k, [])
    if not sub:
        continue
    w = sorted(p.get("words") or 0 for p in sub)
    print(f"{k}: {len(sub)} pages, words min={w[0]} p25={w[len(w)//4]} median={w[len(w)//2]} max={w[-1]}")
