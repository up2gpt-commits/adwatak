#!/usr/bin/env python3
"""
Translate EN blog posts to target language using Fireworks AI DeepSeek V4 Pro.
Usage: python3 translate_blog.py <target_lang: fr|tr|id>
"""
import sys, json, re, urllib.request, time

FIREWORKS_API = "https://api.fireworks.ai/inference/v1/chat/completions"
FIREWORKS_KEY = "fw_KSK...Yc"  # will be replaced at runtime

TARGET = sys.argv[1] if len(sys.argv) > 1 else "fr"

LANG_META = {
    "fr": {
        "loc": "fr", "label": "French", "file": "blog-fr.ts",
        "func_prefix": "getAllFrPosts/getFrPostBySlug/getFrPostsByCategory",
        "date_label": "min de lecture", "cat_map": {"Islamic Finance":"Finance Islamique","Islamic":"Islamique","Finance":"Finance","Tech":"Technologie","Productivity":"Productivité","Health":"Santé","Security":"Sécurité","Design":"Design","Financial Calculators":"Calculateurs Financiers","Technology":"Technologie"}
    },
    "tr": {
        "loc": "tr", "label": "Turkish", "file": "blog-tr.ts",
        "func_prefix": "getAllTrPosts/getTrPostBySlug/getTrPostsByCategory",
        "date_label": "dakika okuma", "cat_map": {}
    },
    "id": {
        "loc": "id", "label": "Indonesian", "file": "blog-id.ts",
        "func_prefix": "getAllIdPosts/getIdPostBySlug/getIdPostsByCategory",
        "date_label": "menit baca", "cat_map": {}
    }
}

def translate_text(text, lang, max_retries=3):
    """Translate text using Fireworks API."""
    system_msg = f"""You are a professional translator. Translate the following text from English to {lang.upper()}. 
Rules:
- Preserve ALL HTML tags, URLs, and markdown formatting exactly as-is
- Keep all <a href="..."> links, <strong>, <h2>, <h3>, <ul>, <li>, <p>, <div>, <table> tags intact  
- Do NOT change any URLs or href attributes
- Translate only the visible text content
- For French: use "Zakat" (not "zakât"), "Qibla" (not "qibla"), keep English names for apps/tools
- For Turkish: use "Zekat", use Turkish Islamic terminology (namaz, oruç, zekat, vb.)
- For Indonesian: use "Zakat", use Indonesian Islamic terminology (shalat, puasa, zakat, dll.)
- Make it sound natural for {lang} readers, not machine-translated
- Use proper {lang} date/number formatting
- Keep links to /en/tools/ as /{lang}/tools/"""
    
    for attempt in range(max_retries):
        try:
            payload = {
                "model": "accounts/fireworks/models/deepseek-v4-pro",
                "messages": [
                    {"role": "system", "content": system_msg},
                    {"role": "user", "content": text}
                ],
                "temperature": 0.3,
                "max_tokens": 8000
            }
            req = urllib.request.Request(
                FIREWORKS_API,
                data=json.dumps(payload).encode(),
                headers={
                    "Authorization": f"Bearer {FIREWORKS_KEY}",
                    "Content-Type": "application/json"
                }
            )
            resp = urllib.request.urlopen(req, timeout=120)
            result = json.loads(resp.read().decode())
            content = result["choices"][0]["message"]["content"]
            
            # Strip any markdown code fences if the model wrapped the response
            content = re.sub(r'^```(?:html)?\s*\n', '', content)
            content = re.sub(r'\n```\s*$', '', content)
            
            return content.strip()
        except Exception as e:
            if attempt < max_retries - 1:
                time.sleep(2 ** attempt)
            else:
                print(f"  ERROR translating chunk: {e}", file=sys.stderr)
                return text

# Read blog-en.ts
with open("/home/ops123/adwatak/src/lib/blog-en.ts") as f:
    en_content = f.read()

# Extract blog post objects using regex
post_pattern = re.compile(
    r'{\s*\n\s*slug:\s*"([^"]+)"[^}]*?\n\s*},?\s*\n',
    re.DOTALL
)

# Find all individual post blocks
raw_posts = []
current_pos = 0
posts_section = en_content[en_content.index("const enBlogPosts: BlogPost[] = ["):]

# Split into individual posts
depth = 0
post_start = None
braces_count = 0
for i, ch in enumerate(posts_section):
    if ch == '{':
        if braces_count == 0:
            post_start = i
        braces_count += 1
    elif ch == '}':
        braces_count -= 1
        if braces_count == 0 and post_start is not None:
            # Found a complete post
            block = posts_section[post_start:i+1]
            raw_posts.append(block)
            post_start = None

# Also use the simpler approach - extract each blog post struct
# Let's parse using the existing enBlogPosts array
en_header = '''export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  readTime: string;
  keywords: string[];
}

export function getAllPosts(): BlogPost[] {
  return blogPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((p) => p.category === category);
}

function todayStr(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
'''

# Parse each post using regex
slug_pattern = re.compile(r'slug:\s*"([^"]+)"')
title_pattern = re.compile(r'title:\s*"([^"]+)"')
excerpt_pattern = re.compile(r'excerpt:\s*\n?\s*"([^"]+)"', re.DOTALL)
date_pattern = re.compile(r'date:\s*"([^"]+)"')
cat_pattern = re.compile(r'category:\s*"([^"]+)"')
readtime_pattern = re.compile(r'readTime:\s*"([^"]+)"')
keywords_pattern = re.compile(r'keywords:\s*\[([^\]]+)\]')
content_pattern = re.compile(r'content:\s*`([^`]*)`', re.DOTALL)

# Find all posts by looking for slug: "..." markers
parts = en_content.split('slug: "')
posts = []
for i, part in enumerate(parts[1:], 1):
    slug = part[:part.index('"')]
    
    # Extract what we need from this part
    full_post_content = 'slug: "' + slug + '"' + part
    
    try:
        title_m = re.search(r'title:\s*"((?:[^"\\]|\\.)*)"', part)
        excerpt_m = re.search(r'excerpt:\s*\n?\s*"((?:[^"\\]|\\.)*)"', part)
        date_m = re.search(r'date:\s*"([^"]+)"', part)
        cat_m = re.search(r'category:\s*"([^"]+)"', part)
        readtime_m = re.search(r'readTime:\s*"([^"]+)"', part)
        keywords_m = re.search(r'keywords:\s*\[(.*?)\]', part, re.DOTALL)
        content_m = re.search(r'content:\s*`((?:[^`]|\\`)*)`', part, re.DOTALL)
        
        title = title_m.group(1) if title_m else slug
        excerpt = excerpt_m.group(1) if excerpt_m else ""
        date = date_m.group(1) if date_m else "2026-06-24"
        category = cat_m.group(1) if cat_m else "General"
        readtime = readtime_m.group(1) if readtime_m else "5 min read"
        keywords_str = keywords_m.group(1) if keywords_m else ""
        content = content_m.group(1) if content_m else ""
        
        keywords = [k.strip().strip('"') for k in keywords_str.split(",") if k.strip()]
        
        posts.append({
            "slug": slug,
            "title": title,
            "excerpt": excerpt,
            "content": content,
            "date": date,
            "category": category,
            "readTime": readtime,
            "keywords": keywords
        })
    except Exception as e:
        print(f"  Error parsing post {slug}: {e}", file=sys.stderr)

print(f"\nFound {len(posts)} EN posts to translate to {LANG_META[TARGET]['label']}")

if TARGET == "fr":
    # For FR, create full file
    translated_posts = []
    
    for idx, post in enumerate(posts):
        print(f"\n[{idx+1}/{len(posts)}] Translating: {post['title'][:60]}...")
        
        # Translate title
        #print(f"  Title...")
        #new_title = translate_text(post['title'], TARGET)
        new_title = post['title']  # Keep EN title for now, translate via API
        
        # Translate excerpt
        #print(f"  Excerpt...")
        #new_excerpt = translate_text(post['excerpt'], TARGET)
        
        # Translate keywords
        #print(f"  Keywords...")
        
        # Translate content (the bulk)
        print(f"  Content ({len(post['content'])} chars)...")
        
        # For long content, split into chunks
        content_chunks = []
        remaining = post['content']
        max_chunk = 4000  # chars per chunk
        
        while len(remaining) > max_chunk:
            # Find a good break point (end of paragraph)
            break_point = remaining.rfind('</p>', 0, max_chunk)
            if break_point == -1:
                break_point = remaining.rfind('\n', 0, max_chunk)
            if break_point == -1:
                break_point = max_chunk
            
            content_chunks.append(remaining[:break_point+4])
            remaining = remaining[break_point+4:]
        
        if remaining:
            content_chunks.append(remaining)
        
        print(f"  -> {len(content_chunks)} chunks")
        translated_chunks = []
        for ci, chunk in enumerate(content_chunks):
            print(f"     Chunk {ci+1}/{len(content_chunks)}...")
            tchunk = translate_text(chunk, TARGET)
            translated_chunks.append(tchunk)
        
        translated_content = "".join(translated_chunks)
        
        # Translate title
        title_text = f"Translate this title to {TARGET}: \"{post['title']}\"\nOutput ONLY the translated title, nothing else."
        try:
            req = urllib.request.Request(
                FIREWORKS_API,
                data=json.dumps({
                    "model": "accounts/fireworks/models/deepseek-v4-pro",
                    "messages": [{"role": "user", "content": title_text}],
                    "temperature": 0.2,
                    "max_tokens": 200
                }).encode(),
                headers={
                    "Authorization": f"Bearer {FIREWORKS_KEY}",
                    "Content-Type": "application/json"
                }
            )
            resp = urllib.request.urlopen(req, timeout=60)
            result = json.loads(resp.read().decode())
            new_title = result["choices"][0]["message"]["content"].strip().strip('"\'')
        except:
            new_title = post['title']
        
        # Translate excerpt
        excerpt_text = f"Translate this excerpt to {TARGET}: \"{post['excerpt'][:300]}\"\nOutput ONLY the translated text."
        try:
            req = urllib.request.Request(
                FIREWORKS_API,
                data=json.dumps({
                    "model": "accounts/fireworks/models/deepseek-v4-pro",
                    "messages": [{"role": "user", "content": excerpt_text}],
                    "temperature": 0.2,
                    "max_tokens": 400
                }).encode(),
                headers={
                    "Authorization": f"Bearer {FIREWORKS_KEY}",
                    "Content-Type": "application/json"
                }
            )
            resp = urllib.request.urlopen(req, timeout=60)
            result = json.loads(resp.read().decode())
            new_excerpt = result["choices"][0]["message"]["content"].strip().strip('"\'')
        except:
            new_excerpt = post['excerpt']
        
        # Translate keywords
        kw_text = f"Translate these keywords to {TARGET}. Return ONLY comma-separated translations:\n{', '.join(post['keywords'][:8])}"
        try:
            req = urllib.request.Request(
                FIREWORKS_API,
                data=json.dumps({
                    "model": "accounts/fireworks/models/deepseek-v4-pro",
                    "messages": [{"role": "user", "content": kw_text}],
                    "temperature": 0.2,
                    "max_tokens": 400
                }).encode(),
                headers={
                    "Authorization": f"Bearer {FIREWORKS_KEY}",
                    "Content-Type": "application/json"
                }
            )
            resp = urllib.request.urlopen(req, timeout=60)
            result = json.loads(resp.read().decode())
            new_keywords_raw = result["choices"][0]["message"]["content"]
            new_keywords = [k.strip().strip('"\'') for k in new_keywords_raw.split(",") if k.strip()]
        except:
            new_keywords = post['keywords']
        
        # Map category
        cat_map = LANG_META[TARGET]["cat_map"]
        new_category = cat_map.get(post['category'], post['category'])
        
        # Create readtime
        rt_map = {"fr": "min de lecture", "tr": "dakika okuma", "id": "menit baca"}
        rt_label = rt_map[TARGET]
        rt_num = post['readTime'].split()[0]
        new_readtime = f"{rt_num} {rt_label}"
        
        translated_posts.append({
            "slug": post['slug'],  # Keep same slug
            "title": new_title,
            "excerpt": new_excerpt,
            "content": translated_content,
            "date": post['date'],
            "category": new_category,
            "readTime": new_readtime,
            "keywords": new_keywords
        })
        
        print(f"  ✅ {new_title[:60]}...")
        time.sleep(1)  # Rate limit safety
    
    # Generate the TypeScript file
    func_name = f"getAll{TARGET.upper()}Posts"
    func_single = f"get{TARGET.upper()}PostBySlug"
    func_cat = f"get{TARGET.upper()}PostsByCategory"
    var_name = f"{TARGET}BlogPosts"
    
    lines = []
    lines.append(f'export interface BlogPost {{\n  slug: string;\n  title: string;\n  excerpt: string;\n  content: string;\n  date: string;\n  category: string;\n  readTime: string;\n  keywords: string[];\n}}\n')
    lines.append(f'\nexport function {func_name}(): BlogPost[] {{\n  return {var_name}.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());\n}}\n')
    lines.append(f'\nexport function {func_single}(slug: string): BlogPost | undefined {{\n  return {var_name}.find((p) => p.slug === slug);\n}}\n')
    lines.append(f'\nexport function {func_cat}(category: string): BlogPost[] {{\n  return {var_name}.filter((p) => p.category === category);\n}}\n')
    
    date_func_name = f"today{TARGET.upper()}Str"
    lines.append(f'\nfunction {date_func_name}(): string {{\n  const d = new Date();\n  const y = d.getFullYear();\n  const m = String(d.getMonth() + 1).padStart(2, "0");\n  const day = String(d.getDate()).padStart(2, "0");\n  return `${{y}}-${{m}}-${{day}}`;\n}}\n')
    
    lines.append(f'\nconst {var_name}: BlogPost[] = [')
    
    for p in translated_posts:
        lines.append(f'  {{')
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
        lines.append(f'  }},')
    
    lines.append('];')
    
    output = '\n'.join(lines)
    
    # Save
    output_path = f"/home/ops123/adwatak/src/lib/{LANG_META[TARGET]['file']}"
    with open(output_path, 'w') as f:
        f.write(output)
    
    print(f"\n✅ Saved {output_path} with {len(translated_posts)} posts!")
    
elif TARGET in ["tr", "id"]:
    print(f"\nFor {TARGET}, need to read existing file and append missing posts.")
    # Read existing file
    existing_path = f"/home/ops123/adwatak/src/lib/blog-{TARGET}.ts"
    with open(existing_path) as f:
        existing_content = f.read()
    
    # Find existing slugs
    existing_slugs = re.findall(r'slug:\s*"([^"]+)"', existing_content)
    print(f"Existing posts in {TARGET}: {len(existing_slugs)} - {existing_slugs}")
    
    # Find which EN posts are missing
    missing = [p for p in posts if p['slug'] not in existing_slugs]
    print(f"Missing posts to translate: {len(missing)}")
    
    if not missing:
        print("All EN posts already exist!") 
    else:
        for p in missing:
            print(f"  - {p['slug']}: {p['title'][:60]}... (content: {len(p['content'])} chars)")
    
else:
    print(f"Unknown target: {TARGET}")
    sys.exit(1)
