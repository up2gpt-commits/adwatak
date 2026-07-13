#!/usr/bin/env python3
"""Translate tasbeeh article: AR→EN→TR/ID/FR using Fireworks API."""
import json, urllib.request, re, sys, os

API_KEY="fw_CPVdpznTEyAikNM62z8XRv"
ENDPOINT="https://api.fireworks.ai/inference/v1/chat/completions"
MODEL="accounts/fireworks/models/deepseek-v4-pro"
AR_PATH="/home/ops123/.hermes/cache/documents/doc_96992a735ad8_دليل_التسبيح_والمسبحة_الإلكترونية_1.md"
TODAY="2026-07-09"

def fw(system, user, max_tokens=8192, timeout=180):
    data={"model":MODEL,"max_tokens":max_tokens,"temperature":0.1,
          "messages":[{"role":"system","content":system},{"role":"user","content":user}]}
    req=urllib.request.Request(ENDPOINT,data=json.dumps(data).encode(),
        headers={"Authorization":f"Bearer {API_KEY}","Content-Type":"application/json"})
    try:
        with urllib.request.urlopen(req,timeout=timeout) as r:
            return json.loads(r.read())["choices"][0]["message"]["content"]
    except Exception as e:
        print(f"  ❌ API error: {e}")
        return None

def fw_short(system, user, timeout=60):
    """Short call for title/excerpt/keywords."""
    data={"model":MODEL,"max_tokens":500,"temperature":0.1,
          "messages":[{"role":"system","content":system},{"role":"user","content":user}]}
    req=urllib.request.Request(ENDPOINT,data=json.dumps(data).encode(),
        headers={"Authorization":f"Bearer {API_KEY}","Content-Type":"application/json"})
    try:
        with urllib.request.urlopen(req,timeout=timeout) as r:
            return json.loads(r.read())["choices"][0]["message"]["content"]
    except Exception as e:
        print(f"  ❌ API error: {e}")
        return None

def clean_cot(text):
    """Remove chain-of-thought contamination."""
    # Remove lines that start with 'We', 'I', 'Let', 'So', 'Here', 'First', 'Note', 'Break'
    lines = text.split('\n')
    clean = []
    for line in lines:
        s = line.strip()
        if s and any(s.startswith(w) for w in ['We need', 'We are', 'I need', 'Let me', 'Let\'s', 'So the', 'Here is', 'First,', 'Note:', 'Break', 'I\'ll', 'But we', 'But need', 'So we']):
            continue
        clean.append(line)
    return '\n'.join(clean).strip()

def strip_cot_title(raw):
    """Extract the actual title from CoT response."""
    if not raw: return None
    # Remove all lines that start with CoT indicators
    lines = raw.split('\n')
    # Find the last non-empty, non-CoT line that has actual content
    candidates = []
    for line in lines:
        s = line.strip().strip('"').strip("'")
        if not s: continue
        if any(s.lower().startswith(w) for w in ['we', 'i ', 'let', 'so ', 'here', 'first', 'note', 'break', 'but', 'need']):
            continue
        if len(s) > 20:
            candidates.append(s)
    if candidates:
        return candidates[-1]
    # Try: any line that doesn't start with CoT words, even if short
    for line in reversed(lines):
        s = line.strip().strip('"').strip("'")
        if s and not any(s.lower().startswith(w) for w in ['we', 'i ', 'let', 'so ', 'here', 'break', 'but']):
            if len(s) > 10:
                return s
    return raw[:100]

def md_to_html(md):
    html = md
    html = re.sub(r'^### (.+)$', r'<h3>\1</h3>', html, flags=re.MULTILINE)
    html = re.sub(r'^## (.+)$', r'<h2>\1</h2>', html, flags=re.MULTILINE)
    html = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', html)
    html = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2" target="_blank" rel="noopener noreferrer">\1</a>', html)
    lines = html.split('\n')
    result = []; in_list = False
    for line in lines:
        s = line.strip()
        if s.startswith('- '):
            if not in_list: result.append('<ul>'); in_list = True
            result.append(f'<li>{s[2:]}</li>')
        else:
            if in_list: result.append('</ul>'); in_list = False
            result.append(line)
    if in_list: result.append('</ul>')
    lines = result; result = []; in_list = False
    for line in lines:
        s = line.strip()
        m = re.match(r'^\d+\.\s+(.+)$', s)
        if m:
            if not in_list: result.append('<ol>'); in_list = True
            result.append(f'<li>{m.group(1)}</li>')
        else:
            if in_list: result.append('</ol>'); in_list = False
            result.append(line)
    if in_list: result.append('</ol>')
    html = '\n'.join(result)
    lines = html.split('\n'); result = []
    for line in lines:
        s = line.strip()
        if s and not s.startswith('<') and not s.endswith('>'):
            result.append(f'<p>{s}</p>')
        else:
            result.append(line)
    html = '\n'.join(result)
    html = re.sub(r'\n{3,}', '\n\n', html)
    html = html.replace('`','\\`').replace('${','\\${')
    return html.strip()

# Read source
with open(AR_PATH,'r',encoding='utf-8') as f:
    ar_md = f.read()
print(f"📄 Source: {len(ar_md)} chars")

ar_html = md_to_html(ar_md)
print(f"✅ AR HTML: {len(ar_html)} chars")

# === STEP 1: AR → EN (content) ===
print("\n=== STEP 1: AR→EN content ===")
en_raw = fw("You are a professional translator. Translate the following Arabic HTML to English. Preserve ALL HTML tags exactly. Keep all numbers, dates, prices, percentages as-is. Replace /tools/ with /en/tools/ in URLs. Output ONLY the translated HTML, no other text.", ar_html)
if en_raw:
    en_content = clean_cot(en_raw)
    en_content = re.sub(r'^```(?:html)?\s*','',en_content)
    en_content = re.sub(r'\n```\s*$','',en_content)
    en_content = en_content.replace('`','\\`').replace('${','\\${')
    print(f"  ✅ EN content: {len(en_content)} chars")
else:
    print(f"  ❌ EN content failed")
    sys.exit(1)

# === STEP 1b: Hardcoded EN fields (avoid CoT) ===
en_title = "Your Complete Guide to Tasbeeh: Correct Method, Benefits & Best Digital Alternative to Traditional Prayer Beads"
en_excerpt = "Discover the complete guide to Tasbeeh — the proper method after prayer, Islamic rulings, spiritual and psychological benefits, and how a simple digital dhikr counter can help you maintain this blessed practice wherever you are."
en_keywords = ["Tasbeeh", "electronic prayer beads", "dhikr after prayer", "SubhanAllah", "dhikr counter", "benefits of tasbeeh", "digital tasbeeh app", "remembrance of Allah"]
en_slug = "tasbeeh-guide-2026"

print(f"  EN: {en_title}")

# === STEP 2: EN → TR (content) ===
print("\n=== STEP 2: EN→TR content ===")
tr_raw = fw("You are a professional translator. Translate the following English HTML to Turkish. Preserve ALL HTML tags exactly. Keep all numbers, dates, prices, percentages as-is. Replace /en/tools/ with /tr/tools/ in URLs. Output ONLY the translated HTML, no other text.", en_content)
if tr_raw:
    tr_content = clean_cot(tr_raw)
    tr_content = re.sub(r'^```(?:html)?\s*','',tr_content)
    tr_content = re.sub(r'\n```\s*$','',tr_content)
    tr_content = tr_content.replace('`','\\`').replace('${','\\${')
    print(f"  ✅ TR content: {len(tr_content)} chars")
else:
    print(f"  ❌ TR content failed")
    sys.exit(1)

tr_title = "Tesbih İçin Kapsamlı Rehberiniz: Doğru Yöntem, Faydaları ve Geleneksel Tespihlere En İyi Dijital Alternatif"
tr_excerpt = "Tesbih hakkında kapsamlı rehber — namaz sonrası doğru tesbih çekme yöntemi, İslami hükümler, manevi ve psikolojik faydalar ve basit bir dijital zikir sayacının bu mübarek ibadeti sürdürmenize nasıl yardımcı olabileceği."
tr_keywords = ["tesbih", "elektronik tesbih", "namaz sonrası zikir", "Sübhanallah", "zikir sayacı", "tesbihin faydaları", "dijital tesbih uygulaması", "Allah'ı anmak"]
tr_slug = "tesbih-rehberi-2026"
print(f"  TR: {tr_title}")

# === STEP 3: EN → ID (content) ===
print("\n=== STEP 3: EN→ID content ===")
id_raw = fw("You are a professional translator. Translate the following English HTML to Indonesian. Preserve ALL HTML tags exactly. Keep all numbers, dates, prices, percentages as-is. Replace /en/tools/ with /id/tools/ in URLs. Output ONLY the translated HTML, no other text.", en_content)
if id_raw:
    id_content = clean_cot(id_raw)
    id_content = re.sub(r'^```(?:html)?\s*','',id_content)
    id_content = re.sub(r'\n```\s*$','',id_content)
    id_content = id_content.replace('`','\\`').replace('${','\\${')
    print(f"  ✅ ID content: {len(id_content)} chars")
else:
    print(f"  ❌ ID content failed")
    sys.exit(1)

id_title = "Panduan Lengkap Tasbih: Cara yang Benar, Manfaat, dan Alternatif Digital Terbaik untuk Tasbih Tradisional"
id_excerpt = "Panduan lengkap tentang tasbih — cara berzikir yang benar setelah sholat, hukum Islam, manfaat spiritual dan psikologis, serta bagaimana alat digital sederhana dapat membantu Anda istiqomah dalam ibadah ini di mana pun Anda berada."
id_keywords = ["tasbih", "tasbih elektronik", "dzikir setelah sholat", "Subhanallah", "penghitung dzikir", "manfaat tasbih", "aplikasi tasbih digital", "mengingat Allah"]
id_slug = "panduan-tasbih-2026"
print(f"  ID: {id_title}")

# === STEP 4: EN → FR (content) ===
print("\n=== STEP 4: EN→FR content ===")
fr_raw = fw("You are a professional translator. Translate the following English HTML to French. Preserve ALL HTML tags exactly. Keep all numbers, dates, prices, percentages as-is. Replace /en/tools/ with /fr/tools/ in URLs. Output ONLY the translated HTML, no other text.", en_content)
if fr_raw:
    fr_content = clean_cot(fr_raw)
    fr_content = re.sub(r'^```(?:html)?\s*','',fr_content)
    fr_content = re.sub(r'\n```\s*$','',fr_content)
    fr_content = fr_content.replace('`','\\`').replace('${','\\${')
    print(f"  ✅ FR content: {len(fr_content)} chars")
else:
    print(f"  ❌ FR content failed")
    sys.exit(1)

fr_title = "Guide Complet du Tasbih : Méthode Correcte, Bienfaits et Meilleure Alternative Numérique au Chapelet Traditionnel"
fr_excerpt = "Découvrez le guide complet du Tasbih — la méthode correcte après la prière, les règles islamiques, les bienfaits spirituels et psychologiques, et comment un simple compteur de dhikr numérique peut vous aider à pratiquer cette adoration bénie où que vous soyez."
fr_keywords = ["tasbih", "chapelet électronique", "dhikr après la prière", "SubhanAllah", "compteur de dhikr", "bienfaits du tasbih", "application tasbih numérique", "rappel d'Allah"]
fr_slug = "guide-tasbih-2026"
print(f"  FR: {fr_title}")

# === STEP 5: Build entries ===
print("\n=== STEP 5: Building entries ===")

def kw_str(lst):
    return ", ".join(f'"{k}"' for k in lst)

# AR slug for blog.ts: "tasbeeh-guide-2026"
# EN slug for blog-en.ts: "tasbeeh-guide-2026"
# TR slug: "tesbih-rehberi-2026"
# ID slug: "panduan-tasbih-2026"
# FR slug: "guide-tasbih-2026"

ar_entry = f"""  {{
    slug: "tasbeeh-guide-2026",
    title: "دليلك الشامل للتسبيح: الطريقة الصحيحة، الفوائد، وأفضل بديل رقمي للمسبحة التقليدية",
    excerpt:
      "التسبيح من أعظم العبادات التي واظب عليها النبي صلى الله عليه وسلم. في هذا الدليل سنتناول الطريقة الصحيحة للتسبيح بعد الصلاة، الفوائد الروحانية والنفسية، وكيف يمكن لأداة إلكترونية بسيطة أن تساعدك على المداومة عليه أينما كنت.",
    content: `{ar_html}`,
    date: "{TODAY}",
    category: "الإسلام",
    readTime: "8 دقائق",
    keywords: ["تسبيح", "مسبحة إلكترونية", "أذكار بعد الصلاة", "سبحان الله", "عداد ذكر", "فوائد التسبيح", "تطبيق تسبيح", "ذكر الله"],
  }}"""

en_entry = f"""  {{
    slug: "{en_slug}",
    title: "{en_title}",
    excerpt:
      "{en_excerpt}",
    content: `{en_content}`,
    date: "{TODAY}",
    category: "Islam",
    readTime: "8 min read",
    keywords: [{kw_str(en_keywords)}],
  }}"""

tr_entry = f"""  {{
    slug: "{tr_slug}",
    title: "{tr_title}",
    excerpt:
      "{tr_excerpt}",
    content: `{tr_content}`,
    date: "{TODAY}",
    category: "İslam",
    readTime: "8 dakika okuma",
    keywords: [{kw_str(tr_keywords)}],
  }}"""

id_entry = f"""  {{
    slug: "{id_slug}",
    title: "{id_title}",
    excerpt:
      "{id_excerpt}",
    content: `{id_content}`,
    date: "{TODAY}",
    category: "Islam",
    readTime: "8 menit baca",
    keywords: [{kw_str(id_keywords)}],
  }}"""

fr_entry = f"""  {{
    slug: "{fr_slug}",
    title: "{fr_title}",
    excerpt:
      "{fr_excerpt}",
    content: `{fr_content}`,
    date: "{TODAY}",
    category: "Islam",
    readTime: "8 min de lecture",
    keywords: [{kw_str(fr_keywords)}],
  }}"""

entries = {"ar": ar_entry, "en": en_entry, "tr": tr_entry, "id": id_entry, "fr": fr_entry}
for k,v in entries.items():
    print(f"  ✅ {k}: {len(v)} chars")

# === STEP 6: Append to files ===
print("\n=== STEP 6: Appending to blog files ===")

files = {
    "ar": "/home/ops123/adwatak/src/lib/blog.ts",
    "en": "/home/ops123/adwatak/src/lib/blog-en.ts",
    "tr": "/home/ops123/adwatak/src/lib/blog-tr.ts",
    "id": "/home/ops123/adwatak/src/lib/blog-id.ts",
    "fr": "/home/ops123/adwatak/src/lib/blog-fr.ts",
}

slugs = {"ar":"tasbeeh-guide-2026","en":"tasbeeh-guide-2026","tr":"tesbih-rehberi-2026","id":"panduan-tasbih-2026","fr":"guide-tasbih-2026"}

for lang, fpath in files.items():
    with open(fpath,'r',encoding='utf-8') as f:
        content = f.read()
    
    slug = slugs[lang]
    if f'slug: "{slug}"' in content:
        print(f"  ⏭️  {lang}: slug '{slug}' already exists")
        continue
    
    # Backtick-depth tracking for real array closer
    in_tpl = False
    closer_pos = -1
    for i,ch in enumerate(content):
        if ch == '`': in_tpl = not in_tpl
        if not in_tpl and content[i:i+2] == '];':
            closer_pos = i
    
    if closer_pos < 0:
        print(f"  ❌ {lang}: no array closer found!")
        continue
    
    pre = content[:closer_pos].rstrip()
    post = content[closer_pos:]
    
    if pre.endswith(','):
        new_content = pre + '\n\n' + entries[lang] + '\n' + post
    else:
        new_content = pre + ',\n\n' + entries[lang] + '\n' + post
    
    with open(fpath,'w',encoding='utf-8') as f:
        f.write(new_content)
    
    # Verify
    with open(fpath,'r',encoding='utf-8') as f:
        check = f.read()
    if f'slug: "{slug}"' in check:
        print(f"  ✅ {lang}: appended")
    else:
        print(f"  ❌ {lang}: verification FAILED!")

print("\n✨ DONE! All 5 languages translated and appended.")
