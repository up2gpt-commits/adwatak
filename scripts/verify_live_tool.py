#!/usr/bin/env python3
"""Live verifier for a client-rendered adwatak tool (default: today-matches).

Checks, per locale: HTTP status, <h1> count, <h2> count, hrefLang count, and that
the SSR shell carries the SEO copy. Then checks the tool's JSON API for payload
shape and (optionally) that named leagues are present.

Usage:
    python3 scripts/verify_live_tool.py today-matches --base https://adwatak.cloud --api \
        --league uefa.nations --league ksa.1
    python3 scripts/verify_live_tool.py today-matches --base http://localhost:3231 --api

Notes / gotchas baked in:
  * Next emits `hrefLang` (capital L) — grepping `hreflang` finds nothing.
  * `application/ld+json` greps as 0 on the served HTML of a CSR tool: JSON-LD is
    injected client-side, so 0 is NOT a failure here and is not checked.
  * Fixtures never appear in the HTML (they arrive from the API) — only the SEO
    copy is server-rendered, which is what `--needle` verifies.
"""
import json
import re
import sys
import urllib.request

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept": "text/html,application/json",
    "Accept-Encoding": "identity",
}

LOCALES = [("ar", "/tools/{slug}"), ("en", "/en/tools/{slug}"),
           ("tr", "/tr/tools/{slug}"), ("id", "/id/tools/{slug}"),
           ("fr", "/fr/tools/{slug}")]


def get(url, timeout=30):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.status, r.read().decode("utf-8", "replace")


def body_only(html):
    """Strip <script> blocks and slice to <body> before counting tags."""
    html = re.sub(r"<script\b.*?</script>", " ", html, flags=re.S | re.I)
    m = re.search(r"<body\b.*</body>", html, flags=re.S | re.I)
    return m.group(0) if m else html


def main():
    args = sys.argv[1:]
    slug = args[0] if args and not args[0].startswith("-") else "today-matches"
    base = "https://adwatak.cloud"
    if "--base" in args:
        base = args[args.index("--base") + 1]
    leagues = [args[i + 1] for i, a in enumerate(args) if a == "--league"]
    needles = [args[i + 1] for i, a in enumerate(args) if a == "--needle"]
    do_api = "--api" in args

    failures = []
    for loc, tpl in LOCALES:
        url = base + tpl.format(slug=slug)
        try:
            status, html = get(url)
        except Exception as e:
            failures.append(f"{loc}: request failed {type(e).__name__}")
            print(f"{loc:3} FAIL {type(e).__name__}")
            continue
        body = body_only(html)
        h1 = len(re.findall(r"<h1\b", body, flags=re.I))
        h2 = len(re.findall(r"<h2\b", body, flags=re.I))
        hl = len(re.findall(r"hrefLang=", html))
        ok = status == 200 and h1 == 1 and h2 >= 3 and hl >= 5
        for n in needles:
            if n not in html:
                ok = False
                failures.append(f"{loc}: needle missing: {n[:40]}")
        print(f"{loc:3} {'PASS' if ok else 'FAIL'} {status} h1={h1} h2={h2} hrefLang={hl}")
        if not ok:
            failures.append(f"{loc}: status={status} h1={h1} h2={h2} hrefLang={hl}")

    if do_api:
        try:
            _, raw = get(base + "/api/today-matches", timeout=60)
            d = json.loads(raw)
            evs = d.get("events", [])
            comps = {e.get("leagueSlug") for e in evs}
            print(f"api PASS count={d.get('count')} events={len(evs)} "
                  f"competitions_with_fixtures={len(comps)} "
                  f"leagues={len(d.get('leagues') or [])} window={d.get('window')}")
            if not evs:
                failures.append("api: zero events")
            for lg in leagues:
                hit = lg in comps
                fx = [e for e in evs if e.get("leagueSlug") == lg]
                print(f"   league {lg}: {'present' if hit else 'absent'} ({len(fx)} events)")
                if not hit:
                    print(f"   note: absent may be legitimate — intermittent competition "
                          f"or fixture outside the 3-day tab window; check the 16-day probe")
        except Exception as e:
            failures.append(f"api: {type(e).__name__}: {e}")
            print(f"api FAIL {type(e).__name__}: {e}")

    print("\nRESULT:", "PASS" if not failures else "FAIL")
    for f in failures:
        print("  -", f)
    return 0 if not failures else 1


if __name__ == "__main__":
    sys.exit(main())
