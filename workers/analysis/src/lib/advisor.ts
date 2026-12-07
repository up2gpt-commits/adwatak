import {
  ADVISOR_DAILY_LIMIT,
  ADVISOR_MAX_QUESTION_LENGTH,
  KV_KEYS,
} from "../config";
import type { Env } from "../types";
import { callDeepSeekText } from "./deepseek";

export interface AdvisorInput {
  question: string;
  lang: "ar" | "en";
  current21: number;
  ounce: number;
}

export type AdvisorParseResult =
  | { ok: true; value: AdvisorInput }
  | { ok: false; error: string };

export interface AdvisorAnswer {
  answer: string;
  source: "ai" | "fallback";
}

export function parseAdvisorInput(body: unknown): AdvisorParseResult {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "بيانات السؤال غير صالحة." };
  }

  const record = body as Record<string, unknown>;
  const question =
    typeof record.question === "string" ? record.question.trim() : "";
  if (question.length < 3) {
    return { ok: false, error: "اكتب سؤالًا أطول قليلًا." };
  }
  if (question.length > ADVISOR_MAX_QUESTION_LENGTH) {
    return {
      ok: false,
      error: `السؤال أطول من ${ADVISOR_MAX_QUESTION_LENGTH} حرف.`,
    };
  }

  const lang = record.lang === "en" ? "en" : "ar";
  const current21 = Number(record.current21);
  const ounce = Number(record.ounce);

  return {
    ok: true,
    value: {
      question,
      lang,
      current21:
        Number.isFinite(current21) && current21 > 0 ? current21 : 0,
      ounce: Number.isFinite(ounce) && ounce > 0 ? ounce : 0,
    },
  };
}

export function advisorDayKey(now: Date): string {
  return now.toISOString().slice(0, 10);
}

/**
 * Best-effort daily quota. KV is not atomic, so two simultaneous asks can
 * slightly exceed the limit; this is intentional to keep the advisor usable
 * without adding a D1 write on every question.
 */
export async function checkAdvisorRateLimit(
  env: Env,
  ip: string,
  now = new Date()
): Promise<{ allowed: boolean; remaining: number }> {
  const key = KV_KEYS.advisorRate(ip || "unknown", advisorDayKey(now));

  try {
    const raw = await env.CACHE.get(key);
    const count = Number.parseInt(raw || "0", 10) || 0;
    if (count >= ADVISOR_DAILY_LIMIT) {
      return { allowed: false, remaining: 0 };
    }

    const next = count + 1;
    await env.CACHE.put(key, String(next), { expirationTtl: 86_400 });
    return {
      allowed: true,
      remaining: Math.max(0, ADVISOR_DAILY_LIMIT - next),
    };
  } catch {
    // A KV outage must not take the advisor down.
    return { allowed: true, remaining: ADVISOR_DAILY_LIMIT };
  }
}

export function buildAdvisorPrompt(input: AdvisorInput): string {
  const prices = [
    input.current21 > 0
      ? `- جرام الذهب عيار 21: ${input.current21.toFixed(2)} جنيه مصري`
      : "",
    input.ounce > 0
      ? `- أوقية الذهب العالمية: ${input.ounce.toFixed(2)} دولار`
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  if (input.lang === "en") {
    return `
You are the AI gold advisor inside the Gramak app for Egyptian gold prices.
Current reference prices:
${prices || "- Live prices are not available right now."}

Answer the user's question concisely and accurately in English. Start with the
final answer immediately; do not describe your reasoning or planning. Use sound
long-term gold guidance: prefer certified bars/coins to avoid losing making
charges, avoid spending all cash at once, and avoid short-term speculation.
Do not promise returns or give a definitive buy/sell instruction.

User question: "${input.question}"

Formatting: do not use ** or *** or #. Use short paragraphs and • bullets.
End with one line: "This is general information, not investment advice."
`.trim();
  }

  return `
أنت المستشار الذكي لأسعار الذهب داخل تطبيق "جرامك" لمتابعة السوق المصري.
الأسعار المرجعية الحالية:
${prices || "- الأسعار اللحظية غير متاحة حاليًا."}

أجب على سؤال المستخدم بإيجاز ودقة وباللغة العربية. ابدأ بالإجابة النهائية
مباشرة، ولا تشرح خطوات تفكيرك أو تخطيطك. استخدم نصائح الشراء المتحفظة:
السبائك والجنيهات المغلفة أفضل للادخار لتقليل ضياع المصنعية، وعدم شراء كل
السيولة دفعة واحدة، وتجنب المضاربة السريعة. لا تعد بعائد مؤكد ولا تعطِ
أمر شراء أو بيع قاطع.

سؤال المستخدم: "${input.question}"

التنسيق: لا تستخدم ** أو *** أو #. استخدم فقرات قصيرة ونقاط •.
اختم بسطر: "هذه معلومات عامة وليست توصية استثمارية."
`.trim();
}

export function fallbackAdvisorAnswer(input: AdvisorInput): string {
  if (input.lang === "en") {
    return [
      "The AI advisor is temporarily unavailable. Here is a quick general guide:",
      "• For saving, certified 24K bars and 21K gold pounds usually preserve value better than jewellery because making charges are lower.",
      "• Avoid spending all your cash at one price; split purchases over time.",
      "• Keep the original invoice and sealed packaging if you may resell.",
      "• Gold prices can move against you in the short term; this is not a trading recommendation.",
      "This is general information, not investment advice.",
    ].join("\n");
  }

  return [
    "مستشار الذكاء الاصطناعي غير متاح مؤقتًا. إليك إرشاد عام سريع:",
    "• للادخار، السبائك عيار 24 والجنيهات الذهبية عيار 21 أفضل من المشغولات لأن المصنعية أقل.",
    "• لا تشترِ بكل السيولة مرة واحدة؛ وزّع الشراء على أكثر من مرة.",
    "• احتفظ بالفاتورة والغلاف الأصلي إذا كنت تنوي إعادة البيع.",
    "• أسعار الذهب قد تتحرك ضدك على المدى القصير؛ هذه ليست توصية مضاربة.",
    "هذه معلومات عامة وليست توصية استثمارية.",
  ].join("\n");
}

export async function askGoldAdvisor(
  env: Env,
  input: AdvisorInput
): Promise<AdvisorAnswer> {
  const result = await callDeepSeekText(env, buildAdvisorPrompt(input));
  if (!result) {
    return { answer: fallbackAdvisorAnswer(input), source: "fallback" };
  }
  return { answer: result.text, source: "ai" };
}
