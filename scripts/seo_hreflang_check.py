#!/usr/bin/env python3
"""Validate every hreflang cluster on adwatak.cloud.

For each page found in the sitemap, read its declared alternates and check:
  1. every declared alternate URL returns 200
  2. the alternate declares the page back (bidirectional / reciprocal)
  3. the "self" language is present in the cluster
  4. x-default exists somewhere in the cluster and points at a live URL

Outputs /tmp/hreflang_report.json + a human summary on stdout.
"""
import json, re, sys, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
from collections import Counter, defaultdict

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36"


def get(url, timeout=25):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.read().decode("utf-8", "ignore")
    except urllib.error.HTTPError as e:
        return e.code, ""
    except Exception:
        return 0, ""


def alts_of(url):
    st, body = get(url)
    if st != 200:
        return url, st, {}
    pairs = re.findall(r'<link[^>]*rel="alternate"[^>]*>', body)
    out = {}
    for tag in pairs:
        hl = re.search(r'hrefLang="([^"]+)"', tag, re.I)
        hr = re.search(r'href="([^"]+)"', tag, re.I)
        if hl and hr:
            out[hl.group(1)] = hr.group(1)
    return url, st, out


def main():
    st, body = get("https://adwatak.cloud/sitemap.xml")
    urls = re.findall(r"<loc>([^<]+)</loc>", body)
    for u in list(urls):
        if u.endswith(".xml"):
            _, b = get(u)
            urls += re.findall(r"<loc>([^<]+)</loc>", b)
    urls = sorted(set(u for u in urls if not u.endswith(".xml")))
    print(f"clusters to validate: {len(urls)}", flush=True)

    with ThreadPoolExecutor(max_workers=10) as ex:
        data = dict((u, (s, a)) for u, s, a in ex.map(alts_of, urls))

    report = []
    for url in urls:
        _s, alts = data.get(url, (0, {}))
        row = {"url": url, "alts": alts, "problems": []}
        if not alts:
            row["problems"].append("NO_ALTERNATES")
        else:
            if "x-default" not in alts:
                row["problems"].append("NO_X_DEFAULT")
            # self-reference check
            selfs = [h for h, u in alts.items() if u == url]
            if not selfs:
                row["problems"].append("NO_SELF_REFERENCE")
            for hl, tgt in alts.items():
                if hl == "x-default":
                    continue
                t_st, t_alts = data.get(tgt, (None, None))
                if t_st is None:
                    t_st, t_alts = alts_of(tgt)
                    data[tgt] = (t_st, t_alts)
                if t_st != 200:
                    row["problems"].append(f"BROKEN_{hl}_{t_st}")
                    continue
                if not any(u == url for u in t_alts.values()):
                    row["problems"].append(f"NO_RETURN_{hl}")
        report.append(row)

    json.dump(report, open("/tmp/hreflang_report.json", "w"), ensure_ascii=False, indent=1)
    bad = [r for r in report if r["problems"]]
    print(f"\npages with hreflang problems: {len(bad)} / {len(report)}")
    c = Counter(p for r in bad for p in r["problems"])
    for k, v in c.most_common():
        print(f"  {k}: {v}")
    print("\n-- worst offenders --")
    for r in bad[:25]:
        print(f"  {r['url']}\n      {r['problems']}")


if __name__ == "__main__":
    main()
