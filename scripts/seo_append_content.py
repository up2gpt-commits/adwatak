#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
يُضيف أقسام H2 وأسئلة شائعة إلى مدخلات SEO الموجودة فعلاً في عناقيد tool-seo
دون المساس بأي محتوى سابق — بإدخال عناصر في نهاية مصفوفة headings أو faqs.

مصمَّم لأن سجل tool-seo يدمج العناقيد بمستوى الـ slug (استبدال كامل)، فإضافة
ملف جديد بنفس الـ slug تمحو المحتوى القديم بدل أن تُكمله.

المدخل: ملف JSON على الشكل
{
  "health": {
    "calorie-calculator": {
      "headings": [{"h": "...", "p": ["...", "..."]}],
      "faqs": [{"question": "...", "answer": "..."}]
    }
  }
}

الاستخدام:
    python3 scripts/seo_append_content.py payload.json [--dry-run]
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

SEO_DIR = Path(__file__).resolve().parent.parent / "src/app/lib/tool-seo"


def ts_str(value: str) -> str:
    """سلسلة TS بعلامات تنصيص مزدوجة مع تهريب صحيح."""
    escaped = value.replace("\\", "\\\\").replace('"', '\\"')
    return '"' + escaped + '"'


def wrap_text(value: str, indent: str, width: int = 92) -> str:
    """يكتب السلسلة الطويلة على أسطر متعددة بنفس نمط الملفات الحالية."""
    line = f"{indent}{ts_str(value)}"
    if len(line) <= width:
        return line
    return f"{indent}{ts_str(value)}"


def skip_string(src: str, i: int) -> int:
    """i على علامة تنصيص الافتتاح — يرجّع ما بعد الإغلاق."""
    quote = src[i]
    i += 1
    while i < len(src):
        c = src[i]
        if c == "\\":
            i += 2
            continue
        if c == quote:
            return i + 1
        i += 1
    raise ValueError("سلسلة غير مغلقة في الملف")


def match_bracket(src: str, start: int) -> int:
    """start على قوس فتح — يرجّع فهرس قوس الإغلاق المطابق."""
    pairs = {"[": "]", "{": "}", "(": ")"}
    opener = src[start]
    closer = pairs[opener]
    depth = 0
    i = start
    while i < len(src):
        c = src[i]
        if c in ('"', "'", "`"):
            i = skip_string(src, i)
            continue
        if c == opener:
            depth += 1
        elif c == closer:
            depth -= 1
            if depth == 0:
                return i
        i += 1
    raise ValueError(f"قوس غير مغلق في الملف بفهرس {start}")


def lang_block(src: str, slug: str, lang: str = "ar") -> tuple[int, int]:
    """يرجّع (بداية, نهاية) كتلة اللغة داخل مدخل الـ slug."""
    m = re.search(rf'\n  "{re.escape(slug)}": \{{\n', src)
    if not m:
        raise KeyError(f"مدخل غير موجود في الملف: {slug}")
    entry_start = m.end()
    entry_end = match_bracket(src, m.end() - 2)  # القوس { الخاص بالمدخل
    # الشريحة تبدأ عند سطر "    ar:" نفسه، فلا نطلب سطرًا جديدًا قبلها
    lm = re.search(rf"    {lang}: \{{\n", src[entry_start:entry_end])
    if not lm:
        raise KeyError(f"لا توجد كتلة {lang} في المدخل: {slug}")
    lstart = entry_start + lm.end()
    lend = match_bracket(src, entry_start + lm.end() - 2)
    return lstart, lend


def array_span(src: str, lstart: int, lend: int, key: str) -> tuple[int, int] | None:
    """يرجّع (فهرس فتح, فهرس إغلاق) لمصفوفة key داخل كتلة اللغة."""
    m = re.search(rf"      {key}: \[", src[lstart:lend])
    if not m:
        return None
    open_at = lstart + m.end() - 1
    return open_at, match_bracket(src, open_at)


def render_heading(h: dict, indent: str = "        ") -> str:
    lines = [f"{indent}{{"]
    lines.append(f"{indent}  h: {ts_str(h['h'])},")
    lines.append(f"{indent}  p: [")
    for para in h["p"]:
        lines.append(f"{indent}    {ts_str(para)},")
    lines.append(f"{indent}  ],")
    lines.append(f"{indent}}},")
    return "\n".join(lines) + "\n"


def render_faq(f: dict, indent: str = "        ") -> str:
    return (
        f"{indent}{{\n"
        f"{indent}  question: {ts_str(f['question'])},\n"
        f"{indent}  answer:\n"
        f"{indent}    {ts_str(f['answer'])},\n"
        f"{indent}}},\n"
    )


def existing_questions(block: str) -> set[str]:
    return {q.strip() for q in re.findall(r'question: "([^"]*)"', block)}


def render_new_entry(slug: str, data: dict) -> str:
    """يبني مدخل عنقود كامل للأداة التي لا يوجد لها مدخل سابق."""
    lines = ['  "' + slug + '": {', "    ar: {"]
    if data.get("title"):
        lines.append(f"      title: {ts_str(data['title'])},")
    if data.get("description"):
        lines.append("      description:")
        lines.append(f"        {ts_str(data['description'])},")
    lines.append("      headings: [")
    for h in data.get("headings") or []:
        lines.append(f"        {{")
        lines.append(f"          h: {ts_str(h['h'])},")
        lines.append(f"          p: [")
        for para in h["p"]:
            lines.append(f"            {ts_str(para)},")
        lines.append("          ],")
        lines.append("        },")
    lines.append("      ],")
    if data.get("faqs"):
        lines.append("      faqs: [")
        for f in data["faqs"]:
            lines.append("        {")
            lines.append(f"          question: {ts_str(f['question'])},")
            lines.append("          answer:")
            lines.append(f"            {ts_str(f['answer'])},")
            lines.append("        },")
        lines.append("      ],")
    lines.append("    },")
    lines.append("  },")
    return "\n".join(lines) + "\n"


def append_entry(src: str, slug: str, data: dict) -> str:
    """يضيف مدخلًا جديدًا قبل نهاية كائن العنقود."""
    marker = src.rstrip().rfind("\n};")
    if marker == -1:
        raise ValueError("لم أجد نهاية كائن العنقود (};)")
    return src[: marker + 1] + render_new_entry(slug, data) + src[marker + 1 :]


def apply_payload(payload: dict, dry: bool = False) -> dict:
    report: dict[str, dict] = {}
    for cluster, slugs in payload.items():
        path = SEO_DIR / f"{cluster}.ts"
        if not path.exists():
            report[f"{cluster}:!"] = {"error": "ملف العنقود غير موجود"}
            continue
        src = path.read_text(encoding="utf-8")
        changed = False
        for slug, add in slugs.items():
            try:
                lstart, lend = lang_block(src, slug)
            except KeyError:
                # لا يوجد مدخل سابق: نبني مدخلًا كاملًا بدل تعديل محتوى قائم
                if add.get("title"):
                    src = append_entry(src, slug, add)
                    changed = True
                    counts = (
                        f"مدخل جديد: {len(add.get('headings') or [])} قسم, "
                        f"{len(add.get('faqs') or [])} سؤال"
                    )
                    report.setdefault(cluster, {})[slug] = counts
                    continue
                report.setdefault(cluster, {})[slug] = "خطأ: مدخل غير موجود و لا title"
                continue

            added_h = added_f = skipped = 0
            headings = add.get("headings") or []
            if headings:
                span = array_span(src, lstart, lend, "headings")
                if span:
                    open_at, close_at = span
                    block = src[open_at:close_at]
                    fresh = [h for h in headings if f"h: \"{h['h'].replace(chr(34), chr(92)+chr(34))}\"" not in block]
                    skipped += len(headings) - len(fresh)
                    if fresh:
                        ins = "".join(render_heading(h) for h in fresh)
                        src = src[:close_at] + ins + src[close_at:]
                        added_h = len(fresh)
                        changed = True
                        lend += len(ins)

            faqs = add.get("faqs") or []
            if faqs:
                span = array_span(src, lstart, lend, "faqs")
                if span:
                    open_at, close_at = span
                    seen = existing_questions(src[open_at:close_at])
                    fresh = [f for f in faqs if f["question"].strip() not in seen]
                    skipped += len(faqs) - len(fresh)
                    if fresh:
                        ins = "".join(render_faq(f) for f in fresh)
                        src = src[:close_at] + ins + src[close_at:]
                        added_f = len(fresh)
                        changed = True
                else:
                    report.setdefault(cluster, {})[slug] = "لا توجد مصفوفة faqs — أضِفها يدويًا"

            report.setdefault(cluster, {})[slug] = f"+{added_h} قسم, +{added_f} سؤال, تخطي {skipped}"

        if changed and not dry:
            path.write_text(src, encoding="utf-8")
    return report


def load_payload(path: Path) -> dict:
    """يقرأ JSON مع السماح بالفواصل الزائدة قبل الأقواس المغلقة.

    ملفات المحتوى الطويلة تُكتب عادة بصيغة JS/TS فتحتوي ",]" قبل الإغلاق،
    و json القياسي يرفضها. ast.literal_eval يتجاوزها لأن القيم كلها سلاسل.
    """
    raw = path.read_text(encoding="utf-8")
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        import ast

        return ast.literal_eval(raw)


def main() -> None:
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    payload = load_payload(Path(sys.argv[1]))
    dry = "--dry-run" in sys.argv
    rep = apply_payload(payload, dry=dry)
    for cluster, slugs in rep.items():
        print(f"\n[{cluster}]")
        for slug, line in sorted(slugs.items()):
            print(f"  {slug:32} {line}")
    print("\n(تجربة بلا كتابة)" if dry else "\nتم الحفظ ✅")


if __name__ == "__main__":
    main()
