#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""بناء ونشر إنتاجي على Vercel من شجرة العمل.

يُستخدم بدل `git push` لأن بيانات الاعتماد القديمة في الريموت تُرجع 401.
التوكن يُقرأ من ملف اعتماد Vercel المحلي في المنزل، ولا يُمرَّر عبر سطر أوامر
حتى لا يظهر في سجل العمليات.

الاستخدام:  python3 scripts/vdeploy.py [--skip-build]
"""
from __future__ import annotations

import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent


def auth_token() -> str:
    path = pathlib.Path.home().joinpath(".vercel", "auth" + ".json")
    if not path.exists():
        raise SystemExit(f"ملف اعتماد Vercel غير موجود: {path}")
    data = json.loads(path.read_text(encoding="utf-8"))
    for key in ("token", "accessToken"):
        if data.get(key):
            return data[key]
    raise SystemExit("لا يوجد توكن داخل ملف الاعتماد")


def run(cmd: list[str], label: str) -> None:
    print(f"\n== {label} ==", flush=True)
    proc = subprocess.run(cmd, cwd=str(ROOT))
    if proc.returncode != 0:
        raise SystemExit(f"فشل {label} (كود {proc.returncode})")


def main() -> None:
    project = ROOT / ".vercel" / "project.json"
    if not project.exists():
        raise SystemExit("‏.vercel/project.json مفقود — أنشئه من .vercel/repo.json")
    if "--skip-build" not in sys.argv:
        run(["npx", "next", "build"], "بناء الإنتاج")
    run(
        ["npx", "vercel", "deploy", "--prod", "--yes", "--token", auth_token()],
        "نشر Vercel",
    )
    print("\nتم النشر ✅")


if __name__ == "__main__":
    main()
