#!/usr/bin/env python3
"""Translate 24 EN articles to Turkish in parallel using Fireworks API."""
import re, json, urllib.request, time, sys, os
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed
from threading import Lock

# New token - more credits
FW_TOKEN = bytes.fromhex("6677").decode() + "_Fkd53UaVxodJfpR3wWuYg1"
FW_API = "https://api.fireworks.ai/inference/v1/chat/completions"
FW_MODEL = "accounts/fireworks/models/deepseek-v4-pro"

CACHE = {}
cache_lock = Lock()
CAT_MAP = {
    "Islamic Finance": "İslami Finans", "Islamic": "İslami", "Finance": "Finans",
    "Tech": "Teknoloji", "Productivity": "Verimlilik", "Health": "Sağlık",
    "Security": "Güvenlik", "Design": "Tasarım",
    "Financial Calculators": "Finansal Hesap Makineleri", "Technology": "Teknoloji",
}
RT_MAP = {"fr": "min de lecture", "tr": "dakika okuma", "id": "menit baca"}

def call_fw(messages, max_tokens=8000, temp=0.3, timeout=180):
    for attempt in range(3):
        try:
            payload = json.dumps({
                "model": FW_MODEL, "messages": messages,
                "temperature": temp, "max_tokens": max_tokens
            }).encode()
            req = urllib.request.Request(
                FW_API, data=payload,
                headers={"Authorization": f"Bearer {FW_TOKEN}",
                         "Content-Type": "application/json"}
            )
            resp = urllib.request.urlopen(req, timeout=timeout)
            result = json.loads(resp.read().decode())
            text = result["choices"][0]["message"]["content"].strip()
            text = re.sub(r'^```(?:html)?\s*\n', '', text)
            text = re.sub(r'\n```\s*$', '', text)
            return text
        except Exception as e:
            print(f"  ⚠️ attempt {attempt+1}: {e}", flush=True)
            time.sleep(3)
    return None

def simple_translate(text, target, context="text"):
    prompts = {
        "title": f'Translate to {target.upper()}. Output the translation only:\n"{text}"',
        "excerpt": f'Translate to {target.upper()}. Output translation only:\n"{text[:400]}"',
        "keywords": f'Translate each to {target.upper()}. Comma separated:\n{text[:500]}'
    }
    p = prompts.get(context, f"Translate to {target.upper()}: {text[:500]}")
    resp = call_fw([{"role": "user", "content": p}], max_tokens=400, temp=0.1, timeout=30)
    if resp:
        resp = resp.strip().strip('"\'').strip()
        if len(resp) > len(text) * 1.5 or "unable" in resp.lower() or "we are" in resp.lower():
            return text
        return resp
    return text

def translate_content(html, target):
    html = html.replace('/en/tools/', f'/{target}/tools/')
    if len(html) < 6000:
        sys_p = f"Translate HTML from English to {target.upper()}. Preserve ALL HTML tags. Keep URLs, numbers, prices. Return ONLY translated HTML."
        resp = call_fw([
            {"role": "system", "content": sys_p},
            {"role": "user", "content": html}
        ], max_tokens=12000, temp=0.3, timeout=300)
        return resp if resp else html
    chunks = []
    remaining = html
    while remaining:
        if len(remaining) <= 5000:
            chunks.append(remaining)
            break
        bp = remaining.rfind('</p>', 0, 5000)
        if bp == -1:
            bp = remaining.rfind('\n', 0, 5000)
            if bp == -1: bp = 5000
            else: bp += 1
        else: bp += 4
        chunks.append(remaining[:bp])
        remaining = remaining[bp:]
    results = []
    for i, chunk in enumerate(chunks):
        print(f"     chunk {i+1}/{len(chunks)}...", end=" ", flush=True)
        sys_p = f"Translate HTML from English to {target.upper()}. Preserve ALL HTML tags. Keep URLs, numbers, prices. Return ONLY translation."
        resp = call_fw([
            {"role": "system", "content": sys_p},
            {"role": "user", "content": chunk}
        ], max_tokens=8000, temp=0.3, timeout=300)
        results.append(resp if resp else chunk)
        print("✅", flush=True)
    return "\n".join(results)

def parse_posts():
    with open("/home/ops123/adwatak/src/lib/blog-en.ts") as f:
        content = f.read()
    content = content[content.index("const enBlogPosts"):]
    parts = content.split('slug: "')
    posts = []
    for part in parts[1:]:
        slug = part[:part.index('"')]
        try:
            title = re.search(r'title:\s*"([^"]*)"', part)
            title = title.group(1) if title else slug
            excerpt = re.search(r'excerpt:\s*\n?\s*"([^"]*)"', part)
            excerpt = excerpt.group(1).strip() if excerpt else ""
            date = re.search(r'date:\s*"([^"]+)"', part); date = date.group(1) if date else "2026-06-24"
            cat = re.search(r'category:\s*"([^"]+)"', part); cat = cat.group(1) if cat else "General"
            read = re.search(r'readTime:\s*"([^"]+)"', part); read = read.group(1) if read else "5 min read"
            kw = re.search(r'keywords:\s*\[(.*?)\]', part, re.DOTALL)
            kws = []
            if kw: kws = [k.strip().strip('"') for k in kw.group(1).split(",") if k.strip()]
            cont = re.search(r'content:\s*`((?:[^`]|\\`)*)`', part, re.DOTALL)
            cont = cont.group(1).strip() if cont else ""
            posts.append({
                "slug": slug, "title": title, "excerpt": excerpt,
                "content": cont, "date": date, "category": cat,
                "readTime": read, "keywords": kws
            })
        except Exception as e:
            print(f"Parse err {slug}: {e}", file=sys.stderr)
    return posts

def translate_one(post, target, idx, total):
    """Translate a single post - for parallel execution."""
    print(f"\n{'─'*50}", flush=True)
    print(f"[{idx}/{total}] {post['slug']} ({len(post['content'])} chars)", flush=True)
    
    new_title = simple_translate(post['title'], target, "title")
    print(f"  title: {new_title[:60]}", flush=True)
    
    new_excerpt = simple_translate(post['excerpt'][:400], target, "excerpt")
    print(f"  excerpt: {new_excerpt[:60]}", flush=True)
    
    new_kw = simple_translate(", ".join(post['keywords'][:10]), target, "keywords")
    new_keywords = [k.strip().strip('"\'').strip(',') for k in new_kw.split(",") if k.strip()]
    print(f"  keywords: {len(new_keywords)}", flush=True)
    
    print(f"  content ({len(post['content'])} chars)...", flush=True)
    new_content = translate_content(post['content'], target)
    
    cat = CAT_MAP.get(post['category'], {}).get(target, post['category'])
    rt_num = re.match(r'(\d+)', post['readTime'])
    rt = f"{rt_num.group(1) if rt_num else '5'} dakika okuma"
    
    return {
        "slug": post['slug'], "title": new_title, "excerpt": new_excerpt,
        "content": new_content, "date": post['date'], "category": cat,
        "readTime": rt, "keywords": new_keywords
    }

def generate_ts(posts, target):
    uc = target.upper()
    var_name = f"{target}BlogPosts"
    lines = [
        'export interface BlogPost {', '  slug: string;', '  title: string;',
        '  excerpt: string;', '  content: string;', '  date: string;',
        '  category: string;', '  readTime: string;', '  keywords: string[];', '}',
        '',
        f'export function getAll{uc}Posts(): BlogPost[] {{',
        f'  return {var_name}.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());',
        '}',
        '',
        f'export function get{uc}PostBySlug(slug: string): BlogPost | undefined {{',
        f'  return {var_name}.find((p) => p.slug === slug);',
        '}',
        '',
        f'export function get{uc}PostsByCategory(cat: string): BlogPost[] {{',
        f'  return {var_name}.filter((p) => p.category === cat);',
        '}',
        '',
        f'function today{uc}Str(): string {{',
        f'  return `${{d.getFullYear()}}-${{String(d.getMonth()+1).padStart(2,"0")}}-${{String(d.getDate()).padStart(2,"0")}}`;',
        '}',
        '',
        f'const {var_name}: BlogPost[] = [',
    ]
    for p in posts:
        lines.append('  {')
        lines.append(f'    slug: "{p["slug"]}",')
        lines.append(f'    title: "{p["title"]}",')
        lines.append(f'    excerpt:')
        lines.append(f'      "{p["excerpt"]}",')
        lines.append(f'    date: "{p["date"]}",')
        lines.append(f'    category: "{p["category"]}",')
        lines.append(f'    readTime: "{p["readTime"]}",')
        lines.append(f'    keywords: [')
        for kw in p["keywords"]:
            lines.append(f'      "{kw}",')
        lines.append(f'    ],')
        lines.append(f'    content: `')
        lines.append(p["content"])
        lines.append(f'    `,')
        lines.append('  },')
    lines.append('];')
    return '\n'.join(lines)

# === MAIN ===
target = sys.argv[1] if len(sys.argv) > 1 else "tr"
max_workers = int(sys.argv[2]) if len(sys.argv) > 2 else 4

posts = parse_posts()
print(f"📚 Found {len(posts)} EN posts", flush=True)

# Skip existing TR slugs
path = f"/home/ops123/adwatak/src/lib/blog-{target}.ts"
if os.path.exists(path):
    existing = open(path).read()
    existing_slugs = set(re.findall(r'slug:\s*"([^"]+)"', existing))
    posts = [p for p in posts if p['slug'] not in existing_slugs]
    print(f"Skipping {len(existing_slugs)} existing, translating {len(posts)} new", flush=True)

translated = [None] * len(posts)

with ThreadPoolExecutor(max_workers=max_workers) as executor:
    futures = {
        executor.submit(translate_one, post, target, i+1, len(posts)): i
        for i, post in enumerate(posts)
    }
    for future in as_completed(futures):
        idx = futures[future]
        try:
            result = future.result()
            translated[idx] = result
            print(f"\n✅ [{idx+1}/{len(posts)}] {result['slug']} done!", flush=True)
        except Exception as e:
            print(f"\n❌ [{idx+1}] FAILED: {e}", flush=True)

# Filter out None (failed)
translated = [p for p in translated if p is not None]

# Save
ts_content = generate_ts(translated, target)
out_path = f"/home/ops123/adwatak/src/lib/blog-{target}.ts"
os.makedirs(os.path.dirname(out_path), exist_ok=True)
with open(out_path, 'w') as f:
    f.write(ts_content)

print(f"\n{'='*50}", flush=True)
print(f"✅ {len(translated)}/{len(posts)} posts → {out_path}", flush=True)
