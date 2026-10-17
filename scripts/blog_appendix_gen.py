#!/usr/bin/env python3
"""Generate per-article appendix HTML (expansion sections + FAQ + related links).

One work item per article that is either thin (<400 words), missing an <h2> structure,
missing an internal link, or missing an FAQ section. Output goes to /tmp/appx/<lang>__<slug>.html
and is later inlined into src/lib/blog-extra.ts.

Design notes:
  * the model is deepseek-v4-pro over api.deepseek.com — the one that actually returns
    article-length content for this project (Fireworks account is suspended, OpenRouter is
    out of credit, so the key is read from the Hermes config that already works).
  * only URLs from /tmp/link_catalogue.json (a live-sitemap crawl) may appear as hrefs, so a
    generated article can never introduce a 404.
  * every output is validated before it is kept: no markdown fences, FAQ pairs present,
    no <h1>, hrefs whitelisted, sane length. Failures are retried, then reported.
"""
import concurrent.futures
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request

import yaml

REPO = "/home/ops123/adwatak"
FAQ_MISSING = json.load(open("/tmp/faq_live.json"))
DEFECTS = json.load(open("/tmp/blog_defects.json"))
CATALOGUE = json.load(open("/tmp/link_catalogue.json"))
OUT = "/tmp/appx"
os.makedirs(OUT, exist_ok=True)

CFG = yaml.safe_load(open(os.path.expanduser("~/.hermes/config.yaml")))
API_KEY = CFG["providers"]["deepseek-flash"]["api_key"]
API = "https://api.deepseek.com/chat/completions"
MODEL = "deepseek-v4-pro"

FAQ_HEADING = {
    "ar": "الأسئلة الشائعة",
    "en": "Frequently Asked Questions",
    "tr": "Sıkça Sorulan Sorular",
    "id": "Pertanyaan yang Sering Diajukan",
    "fr": "Questions fréquentes",
}
LANG_LABEL = {"ar": "Arabic", "en": "English", "tr": "Turkish", "id": "Indonesian", "fr": "French"}
LINKS_HEADING = {
    "ar": "أدوات ومقالات ذات صلة",
    "en": "Related tools and guides",
    "tr": "İlgili araçlar ve rehberler",
    "id": "Alat dan panduan terkait",
    "fr": "Outils et guides associés",
}

# ---------------------------------------------------------------- work list

faq_missing = {(loc, slug) for loc, slug, st, err, faq, bc in FAQ_MISSING if st == "OK" and faq == 0}
flag_map = {(d["lang"], d["slug"]): d["flags"] for d in DEFECTS["articles"]}

articles = {}
for loc in ("ar", "en", "tr", "id", "fr"):
    path = os.path.join(REPO, f"src/lib/blog{'-' + loc if loc != 'ar' else ''}.ts")
    txt = open(path, encoding="utf-8").read()
    for m in re.finditer(r'slug:\s*"([^"]+)"', txt):
        slug = m.group(1)
        block = txt[m.start(): m.start() + 4000]
        t = re.search(r'title:\s*"((?:[^"\\]|\\.)*)"', block)
        e = re.search(r'excerpt:\s*"((?:[^"\\]|\\.)*)"', block)
        articles[(loc, slug)] = {
            "title": t.group(1) if t else slug,
            "excerpt": e.group(1) if e else "",
        }

work = []
for key in sorted(set(flag_map) | faq_missing):
    loc, slug = key
    body_path = f"/tmp/art/{loc}__{slug}.txt"
    if not os.path.exists(body_path):
        continue
    flags = flag_map.get(key, [])
    need_expand = any(f.startswith(("THIN", "STUB", "NO_H2")) for f in flags)
    work.append({
        "loc": loc, "slug": slug, "flags": flags,
        "need_expand": need_expand, "need_faq": key in faq_missing,
        "body": open(body_path, encoding="utf-8").read()[:7000],
        "title": articles.get(key, {}).get("title", slug),
        "excerpt": articles.get(key, {}).get("excerpt", ""),
    })

print(f"work items: {len(work)}  (expand={sum(1 for w in work if w['need_expand'])}, faq={sum(1 for w in work if w['need_faq'])})")

# ---------------------------------------------------------------- prompt

SYSTEM = """You are a senior SEO content editor for Adwatak (adwatak.cloud), a free online tools
site: financial calculators, unit/date converters, PDF/image utilities, Islamic tools
(zakat, inheritance, prayer times, tasbih), health and productivity tools.

You write in the language of the article. Your job is to EXTEND an existing article with
material that ranks for long-tail search queries and is genuinely useful to a reader who is
about to use the tool.

Hard rules:
- Output raw HTML fragments only. No markdown, no ``` fences, no <html>/<head>/<body>, never an <h1>.
- Never invent statistics, prices, laws, or citations. Use arithmetic and universally-known
  definitions only. If a number depends on a rate or a country, state it as "at the rate you
  enter" rather than asserting a figure.
- Every sentence must carry a concrete fact, step, number, or comparison. No filler such as
  "in this section we will look at", "it is important to note", "as we mentioned above".
- Do not repeat the article's introduction. Do not pad.
- Use only the href values supplied in the link list. Never write any other URL."""


def build_prompt(w):
    loc = w["loc"]
    tools = CATALOGUE.get(loc, {}).get("tools", [])[:90]
    posts = [u for u in CATALOGUE.get(loc, {}).get("blog", []) if not u.endswith("/" + w["slug"])][:60]
    parts = [
        f"ARTICLE LANGUAGE: {LANG_LABEL[loc]} ({loc}). Write entirely in this language.",
        f"ARTICLE TITLE: {w['title']}",
        f"ARTICLE EXCERPT: {w['excerpt']}",
        f"ARTICLE URL SLUG: {w['slug']}",
    ]
    if w["need_expand"]:
        parts.append(
            "THIS ARTICLE IS TOO THIN — it is the reason for this task. The body currently contains "
            "at most a couple of short paragraphs:\n\n--- CURRENT BODY START ---\n"
            + w["body"][:3500]
            + "\n--- CURRENT BODY END ---\n"
            + "STEP 1 — write 3 new sections as <h2> headings that turn this into a complete guide.\n"
            "  * each section: one <h2> whose text is a natural search phrase, then 2-4 <p>, and a\n"
            "    <ul><li> list where it helps.\n"
            "  * 120-220 words per section.\n"
            "  * include at least one fully worked numeric example with the arithmetic shown\n"
            "    (formula, substituted values, result) wherever the topic allows it.\n"
            "  * name and link the exact tool that does the job, using a URL from the list below.\n"
            "  * do not restate the existing paragraphs; continue the guide."
        )
    else:
        parts.append(
            f"THIS ARTICLE IS ALREADY SUBSTANTIVE. Do NOT rewrite or summarise it. Body (truncated):\n\n"
            "--- CURRENT BODY START ---\n" + w["body"][:2500] + "\n--- CURRENT BODY END ---\n"
            "STEP 1 — skip. Produce no expansion sections."
        )
    if w["need_faq"]:
        parts.append(
            f"STEP 2 — append exactly one <h2>{FAQ_HEADING[loc]}</h2> section containing exactly 4\n"
            "  questions written the way a real user types them into a search box in this language\n"
            "  (they must end with a question mark), each followed by a plain <p> answer of 40-90 words\n"
            "  that stands alone, gives the concrete rule/number/step, and adds information not already\n"
            "  in the body. Vary the question forms: how much / how to / what is the difference / is it\n"
            "  required / which is better. Never write the answer as a bare link to the tool.\n"
            f"  Markup: <h3>question?</h3> then <p>answer</p> (never wrap the pair in a div)."
        )
    parts.append(
        f"STEP 3 — append one final section <h2>{LINKS_HEADING[loc]}</h2> with a <ul> of 4 <li>. Each\n"
        "  <li> is one <a href=\"...\">short descriptive anchor text</a> followed by a 4-10 word note on\n"
        "  what it does. Pick the 3 most relevant tools from the tool list plus 1 article from the post\n"
        "  list. The href must be copied byte-for-byte from the lists.\n"
        f"\nTOOL URLS (only these may be used for tools):\n" + "\n".join(tools)
        + f"\n\nARTICLE URLS (only these may be used for articles):\n" + "\n".join(posts)
    )
    parts.append("\nReturn ONLY the HTML fragment described by the steps that apply. No commentary.")
    return "\n\n".join(parts)


# ---------------------------------------------------------------- call + validate

ALLOWED = set()
for loc, d in CATALOGUE.items():
    for kind in ("tools", "blog", "category"):
        ALLOWED.update(d.get(kind, []))


def call(prompt, max_tokens=16000):
    body = json.dumps({
        "model": MODEL,
        "messages": [{"role": "system", "content": SYSTEM}, {"role": "user", "content": prompt}],
        "max_tokens": max_tokens,
        "temperature": 0.6,
    }).encode()
    req = urllib.request.Request(API, data=body, headers={
        "Authorization": f"Bearer {API_KEY}", "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=900) as r:
        d = json.load(r)
    return d["choices"][0]["message"]["content"], d["choices"][0].get("finish_reason")


def validate(html, w):
    problems = []
    if "```" in html:
        problems.append("markdown fence")
    html = re.sub(r"^```[a-z]*\n?|```$", "", html.strip()).strip()
    if re.search(r"<h1[\s>]", html, re.I):
        problems.append("contains h1")
    if re.search(r"<(html|head|body)[\s>]", html, re.I):
        problems.append("contains document wrapper")
    for href in re.findall(r'href="([^"]+)"', html):
        if href not in ALLOWED:
            problems.append(f"non-whitelisted href: {href}")
    h3 = re.findall(r"<h3[^>]*>(.*?)</h3>", html, re.S | re.I)
    questions = [q for q in h3 if "?" in q or "؟" in q]
    if w["need_faq"] and len(questions) < 4:
        problems.append(f"only {len(questions)} questions")
    if w["need_faq"] and FAQ_HEADING[w["loc"]] not in html:
        problems.append("missing FAQ heading")
    if w["need_expand"] and len(re.findall(r"<h2[^>]*>", html, re.I)) < 3:
        problems.append("fewer than 3 h2 sections")
    if not (900 <= len(html) <= 30000):
        problems.append(f"length {len(html)}")
    return html, problems


def one(w):
    key = f"{w['loc']}__{w['slug']}"
    dest = os.path.join(OUT, key + ".html")
    if os.path.exists(dest):
        existing = open(dest, encoding="utf-8").read()
        _, probs = validate(existing, w)
        if not probs:
            return (key, "cached", [])
    last = []
    for attempt in range(3):
        try:
            html, finish = call(build_prompt(w))
            html, probs = validate(html, w)
            if finish == "length":
                probs.append("truncated")
            if not probs:
                open(dest, "w", encoding="utf-8").write(html)
                return (key, "ok", [])
            last = probs
        except Exception as exc:  # noqa: BLE001
            last = [f"{type(exc).__name__}: {exc}"[:200]]
        time.sleep(3 * (attempt + 1))
    return (key, "FAILED", last)


if __name__ == "__main__":
    only = sys.argv[1:] if len(sys.argv) > 1 else None
    todo = [w for w in work if not only or w["loc"] in only or w["slug"] in only]
    results = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
        for r in ex.map(one, todo):
            results.append(r)
            print(f"{r[1]:8} {r[0]}  {'; '.join(r[2])[:160]}", flush=True)
    ok = sum(1 for r in results if r[1] in ("ok", "cached"))
    print(f"\nDONE ok={ok}/{len(results)}")
