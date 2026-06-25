#!/usr/bin/env python3
"""Post-process blog-tr.ts after translation: merge old articles, fix titles, add keywords."""
import re
from pathlib import Path

path = "/home/ops123/adwatak/src/lib/blog-tr.ts"
old_path = "/home/ops123/adwatak/src/lib/blog-tr.ts"

# Read current file
content = Path(path).read_text()

# === STEP 1: Read git backup for old articles ===
import subprocess
old_content = subprocess.run(
    ["git", "show", "HEAD~0:src/lib/blog-tr.ts"],
    capture_output=True, text=True, cwd="/home/ops123/adwatak"
).stdout

# === STEP 2: Merge old + new ===
old_match = re.search(r'const trBlogPosts:BlogPost\[\]=\[(.*?)\];', old_content, re.DOTALL)
new_match = re.search(r'const trBlogPosts:BlogPost\[\]=\[(.*?)\];', content, re.DOTALL)

# Try alternate spacing
if not old_match:
    old_match = re.search(r'const trBlogPosts: BlogPost\[\] = \[(.*?)\];', old_content, re.DOTALL)
if not new_match:
    new_match = re.search(r'const trBlogPosts: BlogPost\[\] = \[(.*?)\];', content, re.DOTALL)
if not new_match:
    new_match = re.search(r'const trBlogPosts:BlogPost\[\] = \[(.*?)\];', content, re.DOTALL)
if not new_match:
    new_match = re.search(r'const trBlogPosts:BlogPost\[\]=[\s]*\[(.*?)\];', content, re.DOTALL)

print(f"Old match: {old_match is not None}")
print(f"New match: {new_match is not None}")

if not old_match or not new_match:
    print("ERROR: Could not find arrays")
    # Debug: show what's around const trBlogPosts
    for label, c in [("OLD", old_content), ("NEW", content)]:
        idx = c.find("trBlogPosts")
        if idx >= 0:
            print(f"{label}: {c[idx:idx+60]}")
        else:
            print(f"{label}: 'trBlogPosts' not found!")
    exit(1)

old_array = old_match.group(1).strip()
new_array = new_match.group(1).strip()

# Merge: header from new file
header = content[:new_match.start()]
footer = content[new_match.end():]

# Find actual array start
arr_start = header.rfind('[')
header_clean = header[:arr_start]

merged = header_clean + "[\n" + old_array + ",\n\n" + new_array + "\n]" + footer

slugs = re.findall(r'^\s{4}slug:\s*"([^"]+)"', merged, re.MULTILINE)
print(f"✅ Merged: {len(slugs)} articles")

# === STEP 3: Fix English titles ===
turkish_titles = {
    "bmi-calculator-guide-2026": 'BMI Hesaplayıcı: Vücut Kitle İndeksinizi Nasıl Hesaplar ve Yorumlarsınız (2026 Rehberi)',
    "best-free-online-image-compressor-2026": 'En İyi Ücretsiz Çevrimiçi Görüntü Sıkıştırıcı 2026 — Kaliteyi Kaybetmeden Görüntü Boyutunu Küçültün',
}

for slug, tr_title in turkish_titles.items():
    pattern = re.compile(
        f'(slug: "{re.escape(slug)}".*?title: )"([^"]+)"',
        re.DOTALL
    )
    match = pattern.search(merged)
    if match:
        old_title = match.group(2)
        if not any(k in old_title.lower() for k in ['ı', 'ğ', 'ü', 'ş', 'ç', 'ö']):
            merged = merged.replace(f'title: "{old_title}"', f'title: "{tr_title}"', 1)
            print(f"  ✅ Title fixed: {slug}")

# === STEP 4: Add Turkish keywords ===
turkish_keywords = {
    "zakat-on-real-estate-rental-income-2026": [
        "kira geliri zekatı verilir mi", "kiralık mülk zekatı nasıl hesaplanır 2026",
        "gayrimenkul yatırımı zekat", "oturduğun evden zekat verilir mi",
        "kiralık mülk zekat hükmü", "kira geliri zekat oranı",
        "ticari gayrimenkul zekat konut farkı", "yatırımlık ev zekatı",
        "apartman kira geliri zekatı", "kira nisap miktarı zekat hesaplama",
    ],
    "how-prayer-times-are-calculated-math-explained": [
        "namaz vakitleri nasıl hesaplanır", "imsak vakti hesaplama",
        "namaz uygulamaları vakit hesaplama", "imsak açısı 18 derece 15 derece farkı",
        "ikindi namazı vakti nasıl hesaplanır", "namaz vakti hesaplama yöntemleri",
        "namaz vakitleri neden farklı", "kıble yönü ve namaz vakti hesaplama",
        "namaz vakti hesaplama formülü", "Mekke namaz vakti yerel hesaplama farkı",
    ],
    "zakat-on-stocks-investment-portfolios-2026": [
        "hisse senedi zekatı nasıl hesaplanır", "yatırım portföyü zekatı 2026",
        "hisse senedine zekat düşer mi", "fon ve hisse senedi zekatı",
        "birikim hesabı zekatı emeklilik", "yatırımcılar için zekat hesaplama",
        "hisse senedi zekat hükmü islami finans", "hisse senedi zekatı nasıl verilir",
        "borsa yatırım fonu zekatı", "alım satım hesabı zekat",
    ],
    "zakat-on-cryptocurrency-digital-assets-2026": [
        "kripto para zekatı verilir mi", "bitcoin zekatı nasıl hesaplanır",
        "2026 kripto para zekatı", "dijital varlık zekat hükmü",
        "kripto zekat hesaplama 2026", "ethereum zekatı",
        "kripto para nisap miktarı", "merkeziyetsiz finans zekat",
        "kripto yatırım zekat oranı", "stablecoin zekat hesaplama",
    ],
    "calculate-zakat-on-gold-2026-complete-guide": [
        "2026 altın zekatı nasıl hesaplanır", "2026 altın zekatı nisap miktarı",
        "24 ayar altın zekatı", "22 ayar altın zekat hesaplama",
        "altın zekat oranı 2.5", "altın gram zekat hesaplama 2026",
        "çeyrek altın zekat", "yarım altın zekat",
        "altın bileklik zekat", "ziynet altın zekat",
    ],
    "islamic-inheritance-distribution-guide": [
        "islami miras hukuku", "şeriat miras paylaşımı",
        "miras islam", "feraiz ilmi",
        "islami vasiyet", "islamda miras planlaması",
        "miras hesaplama aracı",
    ],
    "simple-vs-compound-interest": [
        "basit faiz", "bileşik faiz", "faiz hesaplama",
        "yatırım faizi", "kredi faizi", "bileşik faiz formülü",
    ],
    "how-to-calculate-zakat": [
        "zekat nasıl hesaplanır", "zekat hesaplama adımları",
        "zekat şartları", "zekat nisabı", "mal zekatı hesaplama",
    ],
    "how-to-calculate-mortgage": [
        "konut kredisi hesaplama", "mortgage hesaplama",
        "ev kredisi", "aylık ödeme hesaplama", "amortisman tablosu",
    ],
    "best-free-arabic-tools-2026": [
        "ücretsiz çevrimiçi araçlar", "ücretsiz araçlar",
        "çevrimiçi hesap makineleri", "arapça araçlar",
        "ücretsiz online araçlar",
    ],
    "digital-tasbeeh-guide-2026": [
        "dijital tesbih", "tesbih sayacı", "günlük zikirler",
        "islami zikirler", "sabah zikirleri", "akşam zikirleri",
        "tesbih uygulaması", "namaz sonrası zikirler",
        "zikir rehberi", "dijital zikir sayacı",
    ],
    "fidyah-kaffarah-complete-guide-2026": [
        "islamda fidye", "islamda kefaret",
        "fidye ve kefaret farkı", "fidye nasıl hesaplanır",
        "oruç kefareti", "fidye miktarı 2026",
        "tutulmayan oruç kefareti", "hamile kadın fidyesi",
        "yemin kefareti", "yaşlı oruç tutamayan fidye",
    ],
    "compress-pdf-online-free-guide-2026": [
        "pdf sıkıştır", "pdf boyut küçültme",
        "online pdf sıkıştırma", "pdf dosyası küçültme",
        "ücretsiz pdf sıkıştırıcı", "pdf optimize",
    ],
    "bmi-calculator-guide-2026": [
        "VKİ hesaplama", "vücut kitle indeksi",
        "VKİ formülü", "sağlıklı kilo",
        "VKİ kategorileri", "bel çevresi ölçümü",
    ],
    "best-free-online-image-compressor-2026": [
        "resim sıkıştırıcı", "resim boyutu küçültme",
        "jpg sıkıştırıcı", "png optimize",
        "kayıplı kayıpsız sıkıştırma", "görüntü optimizasyonu",
    ],
    "pdf-to-word-converter-free-guide-2026": [
        "pdf word çevir", "pdf dönüştürücü",
        "pdf word dönüştürücü", "pdf düzenleme",
        "pdf docx çevirme", "pdf ocr çevir",
    ],
    "how-to-create-strong-passwords-guide-2026": [
        "şifre oluşturucu", "güçlü şifreler",
        "şifre güvenliği", "şifre oluşturma",
        "güvenli şifre", "şifre yöneticisi",
    ],
    "remove-image-background-online-free-guide": [
        "ücretsiz online resim arka plan kaldırma",
        "yapay zeka arka plan kaldırma 2026",
        "ücretsiz arka plan kaldırma araçları",
        "resim arka plan silme",
        "online arka plan kaldırıcı",
        "fotoğraf arka plan temizleme",
        "arka plan kaldırma programı",
        "resimden arka plan çıkarma",
        "arka plan değiştirme aracı",
        "beyaz arka plan yapma",
    ],
    "two-factor-authentication-guide-2026": [
        "iki faktörlü doğrulama rehberi", "2FA nasıl etkinleştirilir 2026",
        "Google Authenticator kurulumu", "en iyi 2FA uygulamaları 2026",
        "biyometrik doğrulama", "SMS 2FA uygulama farkı",
        "çok faktörlü doğrulama", "2FA nedir",
        "sosyal medya 2FA", "iki adımlı doğrulama",
    ],
    "best-color-palette-generator-web-design": [
        "en iyi ücretsiz renk paleti oluşturucu",
        "web tasarım renk şemaları 2026",
        "tamamlayıcı renkler web tasarım",
        "renk paleti aracı",
        "ücretsiz renk uyumu",
        "site renk seçimi",
        "ui renk paleti",
        "renk tekerleği aracı",
        "hex renk seçici",
        "gradient renk oluşturucu",
    ],
    "protect-your-privacy-online-2026": [
        "çevrimiçi gizlilik nasıl korunur",
    ],
    "best-time-management-techniques-2026": [
        "zaman yönetimi teknikleri",
    ],
    "qr-code-business-use-cases-2026": [
        "qr kod işletme kullanımı 2026",
    ],
    "emi-calculator-guide-2026": [
        "emi hesaplama", "aylık taksit",
        "kredi ödeme hesaplama", "eşit taksit hesaplama",
        "kredi taksit hesaplama", "faiz hesaplama",
        "kredi geri ödeme",
    ],
}

for slug, kws in turkish_keywords.items():
    old_match = re.search(
        f'slug: "{re.escape(slug)}".*?keywords: \\[(.*?)\\]',
        merged, re.DOTALL
    )
    if old_match:
        old_block = "keywords: [" + old_match.group(1) + "]"
        new_block = "keywords: [\n" + "\n".join(f'      "{kw}",' for kw in kws) + "\n    ]"
        merged = merged.replace(old_block, new_block, 1)
        print(f"  ✅ Keywords: {slug}")

# === STEP 5: Verify ===
slugs = re.findall(r'^\s{4}slug:\s*"([^"]+)"', merged, re.MULTILINE)
print(f"\n📊 Total: {len(slugs)} articles")

# Save
Path(path).write_text(merged)
print("\n✅ Saved! ✓")
