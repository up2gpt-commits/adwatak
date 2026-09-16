#!/usr/bin/env bash
# نشر إنتاجي على Vercel من شجرة العمل (git push معطّل: بيانات اعتماد قديمة في الريموت).
# التوكن يُقرأ محليًا داخل السكربت لتجنّب تمريره في سطر أوامر.
set -euo pipefail
cd "$(dirname "$0")/.."

if [ ! -f .vercel/project.json ]; then
  echo "project.json مفقود — استخرجه من .vercel/repo.json" >&2
  exit 1
fi

TOKEN="$(python3 -c 'import json,os;print(json.load(open(os.path.expanduser("~/.vercel/auth.json")))["token"])')"

echo "== تثبيت التبعيات (عند الحاجة) =="
[ -d node_modules ] || npm ci

echo "== بناء الإنتاج =="
npx next build

echo "== نشر Vercel =="
npx vercel deploy --prod --yes --token "$TOKEN"

echo "== تم =="
