#!/usr/bin/env python3
"""Full live SEO audit of adwatak.cloud — crawls the sitemap and checks per page:
status, title/desc, canonical self-ref, hreflang completeness, html lang,
H1/H2 structure, JSON-LD validity, word count, robots noindex.

Usage: python3 seo_audit_full.py [--limit N] [--out /tmp/audit_full.json]
"""
import json, re, sys, urllib.request, urllib.error, html as HT
from concurrent.futures import ThreadPoolExecutor
from collections import Counter, defaultdict

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36"
LOCALES = ["", "/en", "/tr", "/id", "/fr"]


def get(url, timeout=30, tries=2):
    last = None
    for _ in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "ar,en;q=0.8"})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.status, r.read().decode("utf-8", "ignore"), r.geturl()
        except urllib.error.HTTPError as e:
            return e.code, "", url
        except Exception as e:
            last = e
    return 0, "", str(last)


def sitemap_urls():
    st, body, _ = get("https://adwatak.cloud/sitemap.xml")
    urls = re.findall(r"<loc>([^<]+)</loc>", body)
    for u in list(urls):
        if u.endswith(".xml"):
            st2, b2, _ = get(u)
            urls += re.findall(r"<loc>([^<]+)</loc>", b2)
    return sorted(set(u for u in urls if not u.endswith(".xml")))


def locale_of(u):
    p = u.replace("https://adwatak.cloud", "").split("/")
    return "/" + p[1] if len(p) > 1 and ("/" + p[1]) in LOCALES[1:] else ""


def audit(url):
    rec = {"url": url, "locale": locale_of(url)}
    st, body, _ = get(url)
    rec["status"] = st
    if st != 200 or not body:
        return rec
    body_nb = re.sub(r"<script[^>]*>.*?</script>", " ", body, flags=re.S)
    title = re.search(r"<title[^>]*>(.*?)</title>", body, re.S)
    rec["title"] = HT.unescape(title.group(1).strip()) if title else None
    rec["title_len"] = len(rec["title"]) if rec["title"] else 0
    md = re.search(r'<meta name="description" content="([^"]*)"', body)
    rec["desc"] = HT.unescape(md.group(1)) if md else None
    rec["desc_len"] = len(rec["desc"]) if rec["desc"] else 0
    can = re.search(r'<link rel="canonical" href="([^"]+)"', body)
    rec["canonical"] = can.group(1) if can else None
    rec["canonical_ok"] = (rec["canonical"] == url)
    rec["hreflang"] = sorted(set(re.findall(r'hrefLang="([^"]+)"', body, re.I)))
    hl = re.search(r"<html[^>]*\blang=\"([^\"]+)\"", body)
    rec["html_lang"] = hl.group(1) if hl else None
    rec["h1"] = [re.sub(r"<[^>]+>", "", x).strip()[:120] for x in re.findall(r"<h1[^>]*>(.*?)</h1>", body_nb, re.S)]
    rec["h2"] = [re.sub(r"<[^>]+>", "", x).strip()[:160] for x in re.findall(r"<h2[^>]*>(.*?)</h2>", body_nb, re.S)]
    rec["h3_count"] = len(re.findall(r"<h3[ >]", body_nb))
    txt = re.sub(r"<[^>]+>", " ", body_nb)
    txt = HT.unescape(re.sub(r"\s+", " ", txt)).strip()
    rec["words"] = len(txt.split())
    rec["noindex"] = bool(re.search(r'<meta name="robots" content="[^"]*noindex', body))
    # JSON-LD
    types, agg_bad, faq_pairs, ld_err = [], [], 0, 0
    for m in re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', body, re.S):
        try:
            data = json.loads(m)
        except Exception:
            ld_err += 1
            continue
        for node in (data if isinstance(data, list) else [data]):
            if not isinstance(node, dict):
                continue
            t = node.get("@type")
            types.append(t)
            if "@graph" in node:
                for g in node["@graph"]:
                    gt = g.get("@type")
                    types.append(gt)
                    if gt == "FAQPage":
                        faq_pairs += len(g.get("mainEntity", []) or [])
            ar = node.get("aggregateRating")
            if isinstance(ar, dict):
                vals = [ar.get("ratingValue"), ar.get("ratingCount")]
                ratio = str(ar.get("ratingCount", ""))
                if any(isinstance(v, str) for v in vals) or ratio in ("0", "1"):
                    agg_bad.append(ar)
            if t == "FAQPage":
                faq_pairs += len(node.get("mainEntity", []) or [])
    rec["ld_types"] = [t for t in types if t]
    rec["ld_errors"] = ld_err
    rec["has_webapp"] = any(x in ("WebApplication", "SoftwareApplication") for x in rec["ld_types"])
    rec["has_faq_schema"] = "FAQPage" in rec["ld_types"]
    rec["faq_schema_q"] = faq_pairs
    rec["aggregate_rating_bad"] = len(agg_bad)
    rec["has_breadcrumb"] = "BreadcrumbList" in rec["ld_types"]
    rec["og"] = bool(re.search(r'property="og:title"', body))
    rec["og_image"] = (re.search(r'property="og:image" content="([^"]+)"', body) or [None, None])[1]
    return rec


def main():
    limit = None
    out = "/tmp/audit_full.json"
    args = sys.argv[1:]
    for i, a in enumerate(args):
        if a == "--limit":
            limit = int(args[i + 1])
        if a == "--out":
            out = args[i + 1]
    urls = sitemap_urls()
    if limit:
        urls = urls[:limit]
    print(f"sitemap urls: {len(urls)}", flush=True)
    res = []
    with ThreadPoolExecutor(max_workers=10) as ex:
        for i, r in enumerate(ex.map(audit, urls), 1):
            res.append(r)
            if i % 50 == 0:
                print(f"  ... {i}/{len(urls)}", flush=True)
    json.dump(res, open(out, "w"), ensure_ascii=False, indent=1)
    print(f"wrote {out}")


if __name__ == "__main__":
    main()
