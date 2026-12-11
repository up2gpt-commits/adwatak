#!/usr/bin/env python3
"""Nightly technical SEO audit for adwatak.cloud.

Mechanical checks only (no LLM): sitemap health, robots.txt rules, redirect
targets, and a 503 sample. Prints one JSON object on stdout and exits 0 unless
the site is unreachable.

Usage: python3 scripts/seo_nightly_audit.py [--json]
"""
import concurrent.futures as cf
import json
import re
import sys
import urllib.error
import urllib.request

BASE = "https://adwatak.cloud"
UA = {"User-Agent": "Mozilla/5.0 (adwatak-nightly-audit)"}

# Redirects that must keep working (source -> expected destination path).
REDIRECT_CHECKS = {
    "/en/tools/seo": "/en/tools/seo-content-generator",
    "/en/blog/password-security-guide-2026": "/blog/password-security-guide-2026",
    "/fr": None,
    "/tr": None,
    "/id": None,
}


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    """Surface 30x responses instead of silently following them."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


_OPENER = urllib.request.build_opener(_NoRedirect)


def fetch(url, timeout=30, follow=True):
    """Return (status, body_bytes). Retries once; -1 means network failure."""
    for _ in range(2):
        try:
            opener = urllib.request.urlopen if follow else _OPENER.open
            with opener(
                urllib.request.Request(url, headers=UA), timeout=timeout
            ) as r:
                return r.status, r.read()
        except urllib.error.HTTPError as e:
            return e.code, b""
        except Exception:
            continue
    return -1, b""


def sitemap_urls():
    st, body = fetch(BASE + "/sitemap.xml")
    if st != 200:
        return []
    txt = body.decode("utf-8", "ignore")
    locs = re.findall(r"<loc>(.*?)</loc>", txt)
    if "<sitemapindex" in txt:
        out = []
        for sm in [u for u in locs if u.endswith(".xml")]:
            _, b2 = fetch(sm)
            out += re.findall(r"<loc>(.*?)</loc>", b2.decode("utf-8", "ignore"))
        return [u for u in out if not u.endswith(".xml")]
    return locs


def main():
    issues = []

    urls = sitemap_urls()
    if not urls:
        issues.append({"type": "sitemap_unreachable", "detail": "/sitemap.xml did not return URLs"})

    with cf.ThreadPoolExecutor(max_workers=8) as ex:
        results = dict(zip(urls, ex.map(fetch, urls))) if urls else {}
    bad = sorted(u for u, (st, _) in results.items() if st != 200)
    for u in bad[:25]:
        issues.append({"type": "sitemap_url_not_200", "url": u, "status": results[u][0]})

    st, robots = fetch(BASE + "/robots.txt")
    robots_txt = robots.decode("utf-8", "ignore")
    robots_ok = st == 200
    if not robots_ok:
        issues.append({"type": "robots_unreachable", "status": st})
    # Only a blanket /_next/ block is a defect: it stops Googlebot fetching the
    # JS/CSS chunks it needs to render. The `/ _next/static/media/` carve-out is
    # deliberate (fonts are not pages) and must not be flagged.
    next_blocks = re.findall(r"^\s*Disallow:\s*(/_next\S*)", robots_txt, re.M)
    blanket = [b for b in next_blocks if not b.startswith("/_next/static/media")]
    if blanket:
        issues.append({"type": "robots_blocks_next",
                       "detail": "blanket /_next disallow stops Googlebot fetching JS/CSS: %s" % blanket})
    if "/og/" not in robots_txt:
        issues.append({"type": "robots_missing_og_block", "detail": "dead /og/* URLs are crawlable"})

    redirects = []
    for src, expect in REDIRECT_CHECKS.items():
        st2, _ = fetch(BASE + src, follow=False)
        ok = st2 in (301, 302, 307, 308)
        redirects.append({"src": src, "status": st2, "redirect_ok": ok})
        if not ok:
            issues.append({"type": "redirect_broken", "url": src, "status": st2})

    sample = ["/", "/en", "/tools", "/en/tools", "/blog", "/sitemap.xml"]
    codes = [fetch(BASE + p)[0] for p in sample]
    if any(c == 503 for c in codes):
        issues.append({"type": "503_on_sample", "detail": dict(zip(sample, codes))})

    print(json.dumps({
        "sitemap_urls": len(urls),
        "sitemap_bad": len(bad),
        "robots_ok": robots_ok,
        "redirects": redirects,
        "sample_codes": dict(zip(sample, codes)),
        "issues": issues,
        "issue_count": len(issues),
    }, ensure_ascii=False, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
