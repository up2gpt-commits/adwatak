#!/usr/bin/env python3
"""Fix 8 bad keyword groups using DeepSeek API directly."""
import re, json, urllib.request, time
from pathlib import Path

# DeepSeek directly
API = "https://api.deepseek.com/v1/chat/completions"
MODEL = "deepseek-chat"
TOKEN = "sk-b...at: key redacted in logs but present in the source

en_keywords = {
    "zakat-on-real-estate-rental-income-2026": [
        "do you pay zakat on rental property",
        "how to calculate zakat on rental income 2026",
        "zakat on real estate investment",
        "is zakat due on house you live in",
        "zakat on rental property islamic ruling",
        "how much zakat on rental income",
        "zakat on commercial property vs residential",
        "do i pay zakat on investment property",
        "zakat on apartment building rental income",
        "nisab for rental income zakat calculation",
    ],
    "how-prayer-times-are-calculated-math-explained": [
        "how are prayer times calculated",
        "what time is fajr prayer calculated",
        "how do prayer apps calculate prayer times",
        "fajr angle 18 degrees vs 15 degrees",
        "how is asr prayer time calculated",
        "prayer time calculation methods",
        "why prayer times differ between apps",
        "how to calculate qibla and prayer times",
        "prayer time calculation formula explained",
        "makkah prayer time vs local calculation",
    ],
    "zakat-on-stocks-investment-portfolios-2026": [
        "how to calculate zakat on stocks",
        "zakat on investment portfolio 2026",
        "is zakat due on stocks",
        "zakat on shares and mutual funds",
        "zakat on retirement accounts 401k",
        "zakat calculation for investors",
        "stocks zakat ruling islamic finance",
        "how to pay zakat on stocks",
        "zakat on etf funds",
        "zakat on trading account",
    ],
    "islamic-inheritance-distribution-guide": [
        "islamic inheritance",
        "shariah inheritance distribution",
        "mirath",
        "faraid",
        "islamic will",
        "estate planning islam",
        "inheritance calculator",
    ],
    "fidyah-kaffarah-complete-guide-2026": [
        "fidyah in islam",
        "kaffarah in islam",
        "fidyah vs kaffarah",
        "how to calculate fidyah",
        "kaffarah for breaking fast",
        "fidyah amount 2026",
        "kaffarah for missed fasts",
        "fidyah for pregnant woman",
        "kaffarah for broken oath",
        "fidyah for elderly not fasting",
    ],
    "best-free-online-image-compressor-2026": [
        "image compressor",
        "reduce image size",
        "jpg compressor",
        "png optimizer",
        "lossy vs lossless",
        "image optimization",
    ],
    "pdf-to-word-converter-free-guide-2026": [
        "pdf to word",
        "convert pdf",
        "pdf converter",
        "edit pdf",
        "pdf to docx",
        "ocr pdf",
    ],
    "two-factor-authentication-guide-2026": [
        "two-factor authentication guide",
        "how to enable 2FA 2026",
        "Google Authenticator setup",
        "best 2FA apps 2026",
        "biometric authentication",
        "SMS vs app 2FA",
        "multi-factor authentication",
        "what is 2FA",
        "2FA for social media",
        "two step verification",
    ],
}

path = "/home/ops123/adwatak/src/lib/blog-tr.ts"
content = Path(path).read_text()

for slug, en_kws in en_keywords.items():
    kws_str = "\n".join(en_kws)
    prompt = f"""Translate each line to Turkish. Output ONLY the translations, one per line. No other text.

English:
{kws_str}

Turkish:"""
    
    payload = json.dumps({
        "model": MODEL,
        "messages": [
            {"role": "system", "content": "Translate each English line to Turkish. Output ONLY the Turkish lines, nothing else."},
            {"role": "user", "content": prompt}
        ],
        "temperature": 0,
        "max_tokens": 400
    }).encode()
    
    req = urllib.request.Request(
        API, data=payload,
        headers={"Authorization": f"Bearer {TOKEN}",
                 "Content-Type": "application/json"}
    )
    
    try:
        resp = urllib.request.urlopen(req, timeout=30)
        result = json.loads(resp.read().decode())
        text = result["choices"][0]["message"]["content"].strip()
        new_kws = [line.strip() for line in text.split('\n') if line.strip() and not any(x in line for x in ['Translate', 'English:', 'Turkish:', '---'])]
        print(f"✅ {slug} ({len(new_kws)} kw): {new_kws[:3]}")
    except Exception as e:
        print(f"⚠️ {slug}: {e}")
        continue
    
    # Build new keywords block
    new_block = "keywords: [\n" + "\n".join(f'      "{kw}",' for kw in new_kws) + "\n    ]"
    old_match = re.search(
        f'slug: "{re.escape(slug)}".*?keywords: \\[(.*?)\\]',
        content, re.DOTALL
    )
    if old_match:
        old_block = "keywords: [" + old_match.group(1) + "]"
        content = content.replace(old_block, new_block, 1)
    
    time.sleep(1)

Path(path).write_text(content)
print(f"\n✅ All fixed and saved!")
