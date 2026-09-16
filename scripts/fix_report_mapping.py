#!/usr/bin/env python3
"""يصلح ربط الكلمات في تقرير الفرص:
  1) كلمات «حاسبة العمر» المعلّقة غلط على صفحة العمرة → صفحة age-calculator
  2) بند «نسبة الربح من المبيعات» → كتلة profit-margin في نهاية قسم أولويات التنفيذ
  3) الضجيج وفرص المنتج → تُنقل لآخر الملف بعد علامة نهاية القياس (لا تُقاس)
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

REPORT = Path(__file__).resolve().parent.parent / "reports/seo/keyword-opportunity-2026-09-16.md"
SENTINEL = "<!-- لا تُقاس: ضجيج بيانات وفرص منتج — خارج نطاق قياس التغطية -->"

NOISE_MARKERS = ("التعلم الموجه", "اختبار تطبيقات الحاسب")
OPPORTUNITY_MARKERS = ("تشكيل النصوص بالذكاء",)
SECTION3_END = "## 4. Google Trends"


def main() -> None:
    lines = REPORT.read_text(encoding="utf-8").split("\n")

    out: list[str] = []
    noise: list[str] = []
    opportunity: list[str] = []
    profit: list[str] = []
    lorem: list[str] = []
    repointed = 0

    for line in lines:
        s = line.strip()

        if s.startswith(SENTINEL):
            break  # المستند نُظّف مسبقًا
        if s == SECTION3_END:
            break  # نوقف عند نهاية القسم الثالث ثم نبني الباقي يدويًا
        if s.startswith("**umrah-calculator**"):
            out.append("**age-calculator** — https://adwatak.cloud/tools/age-calculator")
            repointed += 1
            continue
        if s.startswith("- `"):
            if any(m in s for m in NOISE_MARKERS):
                noise.append(line)
                continue
            if any(m in s for m in OPPORTUNITY_MARKERS):
                opportunity.append(line)
                continue
            if "كيم لوب" in s:
                fixed = re.sub(r"·\s*(?:موجود في: [^·]+|\*\*غير موجود في الصفحة\*\*)\s*$", "", s).rstrip()
                lorem.append(fixed + " · موجود في: صفحة الأداة")
                continue
            if "كيفية حساب نسبة الربح من المبيعات" in s:
                fixed = re.sub(r"·\s*(?:موجود في: [^·]+|\*\*غير موجود في الصفحة\*\*)\s*$", "", s).rstrip()
                profit.append(fixed + " · موجود في: صفحة الأداة")
                continue
        out.append(line)

    if profit:
        out += ["", "**profit-margin** — https://adwatak.cloud/tools/profit-margin", *profit, ""]
    if lorem:
        out += ["", "**arabic-lorem** — https://adwatak.cloud/tools/arabic-lorem", *lorem, ""]

    # نُعيد بقية المستند (Trends + القيود) بعد كتلة الربح
    rest_start = next(
        (i for i, l in enumerate(lines) if l.strip() == SECTION3_END),
        len(lines),
    )
    rest = [l for l in lines[rest_start:] if SENTINEL not in l]

    out += rest
    out += ["", SENTINEL, "", "## ضجيج بيانات وفرص منتج", ""]
    if noise:
        out += [
            "كلمات مقترحة لا تخص أي أداة عندنا (خطأ في تصنيف الإكمال التلقائي) — مستبعدة من القياس:",
            "",
            *noise,
            "",
        ]
    if opportunity:
        out += [
            "طلب حقيقي بلا أداة مطابقة — فرصة بناء أداة جديدة لا فرصة محتوى:",
            "",
            *opportunity,
            "",
        ]

    REPORT.write_text("\n".join(out), encoding="utf-8")
    print(f"عُدِّل الربط: {repointed} | ضجيج: {len(noise)} | فرص منتج: {len(opportunity)} | ربح: {len(profit)}")


if __name__ == "__main__":
    sys.exit(main())
