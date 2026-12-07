import { errorResponse, jsonResponse } from "../http";
import {
  askGoldAdvisor,
  checkAdvisorRateLimit,
  parseAdvisorInput,
} from "../lib/advisor";
import type { Env } from "../types";

export async function handleAdvisorRequest(
  request: Request,
  env: Env
): Promise<Response> {
  if (request.method !== "POST") {
    return errorResponse(
      "METHOD_NOT_ALLOWED",
      "استخدم POST لإرسال سؤال المستشار.",
      405
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse(
      "INVALID_REQUEST",
      "صيغة الطلب غير صالحة.",
      400
    );
  }

  const parsed = parseAdvisorInput(body);
  if (!parsed.ok) {
    return errorResponse("INVALID_REQUEST", parsed.error, 400);
  }

  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  const rate = await checkAdvisorRateLimit(env, ip);
  if (!rate.allowed) {
    return errorResponse(
      "RATE_LIMITED",
      "وصلت للحد اليومي لأسئلة المستشار. جرّب تاني بكرة.",
      429
    );
  }

  const result = await askGoldAdvisor(env, parsed.value);

  return jsonResponse(
    {
      schemaVersion: 1,
      answer: result.answer,
      source: result.source,
      remaining: rate.remaining,
      disclaimer:
        "هذه معلومات عامة وليست توصية استثمارية.",
    },
    200,
    { "cache-control": "no-store" }
  );
}
