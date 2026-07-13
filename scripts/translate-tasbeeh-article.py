#!/usr/bin/env python3
"""Translate the tasbeeh article from Arabic to EN/TR/ID/FR and add to blog files."""

import json
import urllib.request
import re
import os
import sys

# === CONFIG ===
API_KEY = "fw_CPVdpznTEyAikNM62z8XRv"
ENDPOINT = "https://api.fireworks.ai/inference/v1/chat/completions"
MODEL = "accounts/fireworks/models/deepseek-v4-pro"

AR_SOURCE_PATH = "/home/ops123/.hermes/cache/documents/doc_96992a735ad8_دليل_التسبيح_والمسبحة_الإلكترونية_1.md"

# === READ AR SOURCE ===
with open(AR_SOURCE_PATH, "r", encoding="utf-8") as f:
    ar_markdown = f.read()

print(f"📄 Source AR markdown: {len(ar_markdown)} chars")

# === HELPER: Convert markdown to HTML ===
def md_to_html(md):
    """Convert simple markdown to HTML for blog content."""
    html = md
    
    # Headers: ## → <h2>, ### → <h3>
    html = re.sub(r'^### (.+)$', r'<h3>\1</h3>', html, flags=re.MULTILINE)
    html = re.sub(r'^## (.+)$', r'<h2>\1</h2>', html, flags=re.MULTILINE)
    html = re.sub(r'^# (.+)$', r'<h1>\1</h1>', html, flags=re.MULTILINE)
    
    # Bold: **text** → <strong>text</strong>
    html = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', html)
    
    # Links: [text](url) → <a href="url" target="_blank" rel="noopener noreferrer">text</a>
    html = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2" target="_blank" rel="noopener noreferrer">\1</a>', html)
    
    # Unordered lists: - item → <ul><li>item</li></ul>
    # First handle list items
    lines = html.split('\n')
    result = []
    in_list = False
    for line in lines:
        stripped = line.strip()
        if stripped.startswith('- '):
            if not in_list:
                result.append('<ul>')
                in_list = True
            result.append(f'<li>{stripped[2:]}</li>')
        else:
            if in_list:
                result.append('</ul>')
                in_list = False
            result.append(line)
    if in_list:
        result.append('</ul>')
    
    # Ordered lists: 1. item → <ol><li>item</li></ol>
    lines = result
    result = []
    in_list = False
    for line in lines:
        stripped = line.strip()
        m = re.match(r'^\d+\.\s+(.+)$', stripped)
        if m:
            if not in_list:
                result.append('<ol>')
                in_list = True
            result.append(f'<li>{m.group(1)}</li>')
        else:
            if in_list:
                result.append('</ol>')
                in_list = False
            result.append(line)
    if in_list:
        result.append('</ol>')
    
    html = '\n'.join(result)
    
    # Wrap paragraphs (lines between headers/lists)
    lines = html.split('\n')
    result = []
    for line in lines:
        stripped = line.strip()
        if stripped and not stripped.startswith('<h') and not stripped.startswith('<') and not stripped.endswith('>') and not stripped.startswith('</'):
            result.append(f'<p>{stripped}</p>')
        else:
            result.append(line)
    
    html = '\n'.join(result)
    
    # Clean up: remove empty lines in output
    html = re.sub(r'\n{3,}', '\n\n', html)
    
    # Escape backticks and ${} for JS template literal
    html = html.replace('`', '\\`').replace('${', '\\${')
    
    return html.strip()

# === HELPER: Fireworks API call ===
def call_fireworks(system_prompt, user_content, max_tokens=8192, timeout=120):
    data = {
        "model": MODEL,
        "max_tokens": max_tokens,
        "temperature": 0.2,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_content}
        ]
    }
    req = urllib.request.Request(
        ENDPOINT,
        data=json.dumps(data).encode(),
        headers={
            "Authorization": f"Bearer {API_KEY}",
            "Content-Type": "application/json"
        }
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            body = json.loads(resp.read())
            return body["choices"][0]["message"]["content"]
    except Exception as e:
        print(f"  ❌ API error: {e}")
        return None

# === HELPER: Translate content ===
def translate_content(ar_html, lang_name, lang_code):
    """Translate Arabic HTML content to target language."""
    print(f"\n🌐 Translating to {lang_name} ({lang_code})...")
    
    # First try content translation
    system = f"You are a professional translator. Translate the following Arabic HTML content to {lang_name}. Preserve ALL HTML tags exactly as-is. Keep all numbers, prices ($), percentages, dates as-is. Replace any Arabic tool URLs (/tools/) with /{lang_code}/tools/. Output ONLY the translated HTML. No explanations, no meta-commentary."
    
    translated = call_fireworks(system, ar_html, max_tokens=8192, timeout=180)
    
    if not translated:
        print(f"  ❌ Content translation failed")
        return None
    
    # Remove any markdown code fences the model might add
    translated = re.sub(r'^```(?:html)?\s*\n', '', translated)
    translated = re.sub(r'\n```\s*$', '', translated)
    
    # Escape for template literal
    translated = translated.replace('`', '\\`').replace('${', '\\${')
    
    print(f"  ✅ Translated ({len(translated)} chars)")
    return translated

# === HELPER: Build entry fields ===
translations = {
    "ar": {"title": "دليلك الشامل للتسبيح: الطريقة الصحيحة، الفوائد، وأفضل بديل رقمي للمسبحة التقليدية", "slug": "tasbeeh-guide-2026"},
}

# === STEP 1: Convert AR markdown to HTML ===
print("\n" + "="*60)
print("STEP 1: Converting AR markdown to HTML...")
print("="*60)

ar_html = md_to_html(ar_markdown)
print(f"  ✅ AR HTML: {len(ar_html)} chars")

# Save AR HTML to a file for reference
with open("/tmp/tasbeeh-ar-html.txt", "w", encoding="utf-8") as f:
    f.write(ar_html)

# === STEP 2: Translate to EN ===
print("\n" + "="*60)
print("STEP 2: Translating to EN...")
print("="*60)

en_content = translate_content(ar_html, "English", "en")

# Also translate title/excerpt/keywords for EN
if en_content:
    # Title
    sys_prompt = "You are a translator. Translate to English ONLY. No explanations."
    en_title = call_fireworks(sys_prompt, f"Translate this Arabic blog title to English:\n\n{translations['ar']['title']}", max_tokens=200, timeout=60)
    if en_title:
        en_title = en_title.strip().strip('"').strip("'")
        # Remove any CoT
        if ':' in en_title[:20]:
            parts = en_title.split('\n')
            en_title = [p for p in parts if p.strip() and 'translate' not in p.lower()][-1].strip()
    else:
        en_title = "Your Complete Guide to Tasbeeh: Proper Method, Benefits & Best Digital Alternative to Traditional Prayer Beads"
    
    print(f"  EN Title: {en_title}")
    
    # Excerpt
    en_excerpt = call_fireworks(sys_prompt, f"Translate this Arabic blog excerpt to English (1-2 sentences, 150-200 chars max):\n\nالتسبيح من أعظم العبادات التي واظب عليها النبي صلى الله عليه وسلم. في هذا الدليل سنتناول الطريقة الصحيحة للتسبيح بعد الصلاة، وكيف يمكن لأداة إلكترونية بسيطة أن تساعدك على المداومة عليه.", max_tokens=300, timeout=60)
    if en_excerpt:
        en_excerpt = en_excerpt.strip().strip('"').strip("'")
    else:
        en_excerpt = "Discover the complete guide to Tasbeeh — the proper method after prayer, rulings, spiritual benefits, and how a simple digital tool can help you maintain this blessed practice daily."
    
    print(f"  EN Excerpt: {en_excerpt[:80]}...")
    
    # Keywords
    en_kw = call_fireworks(sys_prompt, "Translate these Arabic keywords to English, output ONLY a comma-separated list, no other text:\n\nتسبيح, مسبحة إلكترونية, أذكار بعد الصلاة, سبحان الله, عداد ذكر, فوائد التسبيح, تطبيق تسبيح, ذكر الله", max_tokens=300, timeout=60)
    if en_kw:
        en_kw = en_kw.strip()
        # Parse as comma-separated
        kw_list = [k.strip().strip('"').strip("'") for k in en_kw.split(',')]
    else:
        kw_list = ["tasbeeh", "electronic prayer beads", "dhikr after prayer", "SubhanAllah", "dhikr counter", "benefits of tasbeeh", "tasbeeh app", "remembrance of Allah"]
    print(f"  EN Keywords: {kw_list}")
    
    translations["en"] = {
        "title": en_title,
        "excerpt": en_excerpt,
        "keywords": kw_list,
        "content": en_content,
        "slug": "tasbeeh-guide-2026",
        "readTime": "8 min read"
    }

# === STEP 3: Translate to TR ===
print("\n" + "="*60)
print("STEP 3: Translating to TR...")
print("="*60)

tr_content = translate_content(ar_html, "Turkish", "tr")

if tr_content:
    sys_prompt = "You are a translator. Translate to Turkish ONLY. No explanations."
    
    tr_title = call_fireworks(sys_prompt, f"Translate this Arabic blog title to Turkish:\n\n{translations['ar']['title']}", max_tokens=200, timeout=60)
    if tr_title:
        tr_title = tr_title.strip().strip('"').strip("'")
    else:
        tr_title = "Tesbih İçin Kapsamlı Rehberiniz: Doğru Yöntem, Faydalar ve Geleneksel Tespihlere En İyi Dijital Alternatif"
    print(f"  TR Title: {tr_title}")
    
    tr_excerpt = call_fireworks(sys_prompt, f"Translate this Arabic blog excerpt to Turkish (1-2 sentences, 150-200 chars max):\n\nالتسبيح من أعظم العبادات التي واظب عليها النبي صلى الله عليه وسلم. في هذا الدليل سنتناول الطريقة الصحيحة للتسبيح بعد الصلاة، وكيف يمكن لأداة إلكترونية بسيطة أن تساعدك على المداومة عليه.", max_tokens=300, timeout=60)
    if tr_excerpt:
        tr_excerpt = tr_excerpt.strip().strip('"').strip("'")
    else:
        tr_excerpt = "Tesbih hakkında kapsamlı rehber — namaz sonrası doğru tesbih çekme yöntemi, faydaları ve dijital bir zikir sayacının günlük ibadetinizi nasıl kolaylaştırabileceği."
    print(f"  TR Excerpt: {tr_excerpt[:80]}...")
    
    tr_kw = call_fireworks(sys_prompt, "Translate these Arabic keywords to Turkish, output ONLY a comma-separated list, no other text:\n\nتسبيح, مسبحة إلكترونية, أذكار بعد الصلاة, سبحان الله, عداد ذكر, فوائد التسبيح, تطبيق تسبيح, ذكر الله", max_tokens=300, timeout=60)
    if tr_kw:
        kw_list = [k.strip().strip('"').strip("'") for k in tr_kw.strip().split(',')]
    else:
        kw_list = ["tesbih", "elektronik tesbih", "namaz sonrası zikir", "Sübhanallah", "zikir sayacı", "tesbih faydaları", "tesbih uygulaması", "Allah'ı anmak"]
    
    translations["tr"] = {
        "title": tr_title,
        "excerpt": tr_excerpt,
        "keywords": kw_list,
        "content": tr_content,
        "slug": "tesbih-rehberi-2026",
        "readTime": "8 dakika okuma"
    }

# === STEP 4: Translate to ID ===
print("\n" + "="*60)
print("STEP 4: Translating to ID...")
print("="*60)

id_content = translate_content(ar_html, "Indonesian", "id")

if id_content:
    sys_prompt = "You are a translator. Translate to Indonesian ONLY. No explanations."
    
    id_title = call_fireworks(sys_prompt, f"Translate this Arabic blog title to Indonesian:\n\n{translations['ar']['title']}", max_tokens=200, timeout=60)
    if id_title:
        id_title = id_title.strip().strip('"').strip("'")
    else:
        id_title = "Panduan Lengkap Tasbih: Cara yang Benar, Manfaat, dan Alternatif Digital Terbaik untuk Tasbih Tradisional"
    print(f"  ID Title: {id_title}")
    
    id_excerpt = call_fireworks(sys_prompt, f"Translate this Arabic blog excerpt to Indonesian (1-2 sentences, 150-200 chars max):\n\nالتسبيح من أعظم العبادات التي واظب عليها النبي صلى الله عليه وسلم. في هذا الدليل سنتناول الطريقة الصحيحة للتسبيح بعد الصلاة، وكيف يمكن لأداة إلكترونية بسيطة أن تساعدك على المداومة عليه.", max_tokens=300, timeout=60)
    if id_excerpt:
        id_excerpt = id_excerpt.strip().strip('"').strip("'")
    else:
        id_excerpt = "Panduan lengkap tentang tasbih — cara berzikir yang benar setelah sholat, manfaat spiritual dan psikologis, serta bagaimana alat digital sederhana dapat membantu Anda istiqomah."
    print(f"  ID Excerpt: {id_excerpt[:80]}...")
    
    id_kw = call_fireworks(sys_prompt, "Translate these Arabic keywords to Indonesian, output ONLY a comma-separated list, no other text:\n\nتسبيح, مسبحة إلكترونية, أذكار بعد الصلاة, سبحان الله, عداد ذكر, فوائد التسبيح, تطبيق تسبيح, ذكر الله", max_tokens=300, timeout=60)
    if id_kw:
        kw_list = [k.strip().strip('"').strip("'") for k in id_kw.strip().split(',')]
    else:
        kw_list = ["tasbih", "tasbih elektronik", "dzikir setelah sholat", "Subhanallah", "penghitung dzikir", "manfaat tasbih", "aplikasi tasbih", "mengingat Allah"]
    
    translations["id"] = {
        "title": id_title,
        "excerpt": id_excerpt,
        "keywords": kw_list,
        "content": id_content,
        "slug": "panduan-tasbih-2026",
        "readTime": "8 menit baca"
    }

# === STEP 5: Translate to FR ===
print("\n" + "="*60)
print("STEP 5: Translating to FR...")
print("="*60)

fr_content = translate_content(ar_html, "French", "fr")

if fr_content:
    sys_prompt = "You are a translator. Translate to French ONLY. No explanations."
    
    fr_title = call_fireworks(sys_prompt, f"Translate this Arabic blog title to French:\n\n{translations['ar']['title']}", max_tokens=200, timeout=60)
    if fr_title:
        fr_title = fr_title.strip().strip('"').strip("'")
    else:
        fr_title = "Guide Complet du Tasbih : Méthode Correcte, Bienfaits et Meilleure Alternative Numérique au Chapelet Traditionnel"
    print(f"  FR Title: {fr_title}")
    
    fr_excerpt = call_fireworks(sys_prompt, f"Translate this Arabic blog excerpt to French (1-2 sentences, 150-200 chars max):\n\nالتسبيح من أعظم العبادات التي واظب عليها النبي صلى الله عليه وسلم. في هذا الدليل سنتناول الطريقة الصحيحة للتسبيح بعد الصلاة، وكيف يمكن لأداة إلكترونية بسيطة أن تساعدك على المداومة عليه.", max_tokens=300, timeout=60)
    if fr_excerpt:
        fr_excerpt = fr_excerpt.strip().strip('"').strip("'")
    else:
        fr_excerpt = "Découvrez le guide complet du Tasbih — la méthode correcte après la prière, les bienfaits spirituels et comment un outil numérique simple peut vous aider à pratiquer quotidiennement."
    print(f"  FR Excerpt: {fr_excerpt[:80]}...")
    
    fr_kw = call_fireworks(sys_prompt, "Translate these Arabic keywords to French, output ONLY a comma-separated list, no other text:\n\nتسبيح, مسبحة إلكترونية, أذكار بعد الصلاة, سبحان الله, عداد ذكر, فوائد التسبيح, تطبيق تسبيح, ذكر الله", max_tokens=300, timeout=60)
    if fr_kw:
        kw_list = [k.strip().strip('"').strip("'") for k in fr_kw.strip().split(',')]
    else:
        kw_list = ["tasbih", "chapelet électronique", "dhikr après la prière", "SubhanAllah", "compteur de dhikr", "bienfaits du tasbih", "application tasbih", "rappel d'Allah"]
    
    translations["fr"] = {
        "title": fr_title,
        "excerpt": fr_excerpt,
        "keywords": kw_list,
        "slug": "guide-tasbih-2026",
        "readTime": "8 min de lecture"
    }

# === STEP 6: Build entry strings ===
print("\n" + "="*60)
print("STEP 6: Building entry strings...")
print("="*60)

today_str = "2026-07-09"
entries = {}

# AR entry
ar_entry = f"""  {{
    slug: "tasbeeh-guide-2026",
    title: "{translations['ar']['title']}",
    excerpt:
      "التسبيح من أعظم العبادات التي واظب عليها النبي صلى الله عليه وسلم. في هذا الدليل سنتناول الطريقة الصحيحة للتسبيح بعد الصلاة، الفوائد الروحانية والنفسية، وكيف يمكن لأداة إلكترونية بسيطة أن تساعدك على المداومة عليه أينما كنت.",
    content: `{ar_html}`,
    date: "{today_str}",
    category: "الإسلام",
    readTime: "8 دقائق",
    keywords: ["تسبيح", "مسبحة إلكترونية", "أذكار بعد الصلاة", "سبحان الله", "عداد ذكر", "فوائد التسبيح", "تطبيق تسبيح", "ذكر الله"],
  }}"""
entries["ar"] = ar_entry

# EN entry
en_kw_str = ", ".join(f'"{k}"' for k in translations["en"]["keywords"])
en_entry = f"""  {{
    slug: "tasbeeh-guide-2026",
    title: "{translations['en']['title']}",
    excerpt:
      "{translations['en']['excerpt']}",
    content: `{translations['en']['content']}`,
    date: "{today_str}",
    category: "Islam",
    readTime: "{translations['en']['readTime']}",
    keywords: [{en_kw_str}],
  }}"""
entries["en"] = en_entry

# TR entry
tr_kw_str = ", ".join(f'"{k}"' for k in translations["tr"]["keywords"])
tr_entry = f"""  {{
    slug: "tesbih-rehberi-2026",
    title: "{translations['tr']['title']}",
    excerpt:
      "{translations['tr']['excerpt']}",
    content: `{translations['tr']['content']}`,
    date: "{today_str}",
    category: "İslam",
    readTime: "{translations['tr']['readTime']}",
    keywords: [{tr_kw_str}],
  }}"""
entries["tr"] = tr_entry

# ID entry
id_kw_str = ", ".join(f'"{k}"' for k in translations["id"]["keywords"])
id_entry = f"""  {{
    slug: "panduan-tasbih-2026",
    title: "{translations['id']['title']}",
    excerpt:
      "{translations['id']['excerpt']}",
    content: `{translations['id']['content']}`,
    date: "{today_str}",
    category: "Islam",
    readTime: "{translations['id']['readTime']}",
    keywords: [{id_kw_str}],
  }}"""
entries["id"] = id_entry

# FR entry
fr_kw_str = ", ".join(f'"{k}"' for k in translations["fr"]["keywords"])
fr_entry = f"""  {{
    slug: "guide-tasbih-2026",
    title: "{translations['fr']['title']}",
    excerpt:
      "{translations['fr']['excerpt']}",
    content: `{translations['fr']['content']}`,
    date: "{today_str}",
    category: "Islam",
    readTime: "{translations['fr']['readTime']}",
    keywords: [{fr_kw_str}],
  }}"""
entries["fr"] = fr_entry

for lang, entry in entries.items():
    print(f"  ✅ {lang}: entry built ({len(entry)} chars)")

# === STEP 7: Append to blog files ===
print("\n" + "="*60)
print("STEP 7: Appending to blog files...")
print("="*60)

file_map = {
    "ar": "/home/ops123/adwatak/src/lib/blog.ts",
    "en": "/home/ops123/adwatak/src/lib/blog-en.ts",
    "tr": "/home/ops123/adwatak/src/lib/blog-tr.ts",
    "id": "/home/ops123/adwatak/src/lib/blog-id.ts",
    "fr": "/home/ops123/adwatak/src/lib/blog-fr.ts",
}

inserted = {}
for lang, filepath in file_map.items():
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()
    
    # Check if slug already exists
    slug = translations.get(lang, {}).get("slug", "tasbeeh-guide-2026")
    if lang == "ar":
        slug = "tasbeeh-guide-2026"
    
    if f'slug: "{slug}"' in content:
        print(f"  ⏭️  {lang}: slug '{slug}' already exists, skipping")
        inserted[lang] = False
        continue
    
    # Find the real array closer using backtick-depth tracking
    lines = content.split('\n')
    in_template = False
    last_close_line = -1
    for i, line in enumerate(lines):
        for ch in line:
            if ch == '`':
                in_template = not in_template
        if not in_template and line.rstrip() == '];':
            last_close_line = i
    
    if last_close_line < 0:
        print(f"  ❌ {lang}: Could not find array closer '];'")
        inserted[lang] = False
        continue
    
    # Insert before the ];
    pre_lines = lines[:last_close_line]
    post_lines = lines[last_close_line:]
    
    # Check if last pre line ends with comma
    last_line = pre_lines[-1].rstrip() if pre_lines else ""
    if last_line.endswith(",") or last_line.endswith("},"):
        new_content = '\n'.join(pre_lines) + '\n\n' + entries[lang] + '\n' + '\n'.join(post_lines)
    else:
        new_content = '\n'.join(pre_lines) + ',\n\n' + entries[lang] + '\n' + '\n'.join(post_lines)
    
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(new_content)
    
    # Verify
    with open(filepath, "r", encoding="utf-8") as f:
        verify = f.read()
    
    if f'slug: "{slug}"' in verify:
        print(f"  ✅ {lang}: Entry appended successfully to {filepath}")
        inserted[lang] = True
    else:
        print(f"  ❌ {lang}: Verification failed — slug not found after append!")
        inserted[lang] = False

# === SUMMARY ===
print("\n" + "="*60)
print("SUMMARY")
print("="*60)
for lang, ok in inserted.items():
    status = "✅" if ok else "❌"
    print(f"  {status} {lang}: {translations.get(lang, {}).get('title', 'N/A')[:60]}...")

print("\n✨ Done!")
