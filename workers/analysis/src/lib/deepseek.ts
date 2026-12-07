import {
  ADVISOR_MAX_TOKENS,
  ADVISOR_MODEL,
  ADVISOR_TEMPERATURE,
  ADVISOR_TIMEOUT_MS,
  DEEPSEEK_MAX_TOKENS,
  DEEPSEEK_TEMPERATURE,
  DEEPSEEK_TIMEOUT_MS,
  DEEPSEEK_URL,
  MAX_AI_ATTEMPTS,
  modelName,
} from "../config";
import { aiPayloadSchema, type AiPayloadParsed } from "../schema";
import type { Env } from "../types";

export interface DeepSeekResult {
  payload: AiPayloadParsed | null;
  tokensIn: number;
  tokensOut: number;
  model: string;
  error?: string;
}

interface DeepSeekResponse {
  choices?: Array<{
    message?: {
      content?: string;
      reasoning_content?: string;
    };
  }>;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
  };
}

function extractJson(raw: string): string {
  const cleaned = raw
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start >= 0 && end > start) return cleaned.slice(start, end + 1);
  return cleaned;
}

async function requestOnce(
  apiKey: string,
  prompt: string,
  model: string
): Promise<{ body: string; tokensIn: number; tokensOut: number }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DEEPSEEK_TIMEOUT_MS);
  try {
    const response = await fetch(DEEPSEEK_URL, {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model,
        max_tokens: DEEPSEEK_MAX_TOKENS,
        temperature: DEEPSEEK_TEMPERATURE,
        response_format: { type: "json_object" },
        messages: [{ role: "user", content: prompt }],
      }),
      signal: controller.signal,
    });
    const body = await response.text();
    if (!response.ok) {
      throw new Error(`DeepSeek returned ${response.status}: ${body.slice(0, 500)}`);
    }
    const parsed = JSON.parse(body) as DeepSeekResponse;
    const content =
      parsed.choices?.[0]?.message?.content ||
      parsed.choices?.[0]?.message?.reasoning_content ||
      "";
    if (!content.trim()) throw new Error("DeepSeek returned an empty response");
    return {
      body: content,
      tokensIn: parsed.usage?.prompt_tokens || 0,
      tokensOut: parsed.usage?.completion_tokens || 0,
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function callDeepSeek(
  env: Env,
  prompt: string
): Promise<DeepSeekResult> {
  const model = modelName(env);
  const apiKey = env.DEEPSEEK_API_KEY?.trim();
  if (!apiKey) {
    return {
      payload: null,
      tokensIn: 0,
      tokensOut: 0,
      model,
      error: "DEEPSEEK_API_KEY is not configured",
    };
  }

  let tokensIn = 0;
  let tokensOut = 0;
  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_AI_ATTEMPTS; attempt += 1) {
    try {
      const result = await requestOnce(apiKey, prompt, model);
      tokensIn += result.tokensIn;
      tokensOut += result.tokensOut;
      const parsedJson = JSON.parse(extractJson(result.body)) as unknown;
      const validated = aiPayloadSchema.safeParse(parsedJson);
      if (validated.success) {
        return {
          payload: validated.data,
          tokensIn,
          tokensOut,
          model,
        };
      }
      lastError = validated.error;
      console.warn(
        "DeepSeek JSON validation failed",
        validated.error.issues.map((issue) => issue.message).join("; ")
      );
    } catch (error) {
      lastError = error;
      console.warn("DeepSeek attempt failed", attempt, String(error));
    }

    if (attempt < MAX_AI_ATTEMPTS) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }
  }

  return {
    payload: null,
    tokensIn,
    tokensOut,
    model,
    error: lastError instanceof Error ? lastError.message : String(lastError),
  };
}

/**
 * Free-text completion for the in-app gold advisor. The daily report keeps its
 * strict JSON path; this path only returns a user-facing answer.
 */
export async function callDeepSeekText(
  env: Env,
  prompt: string
): Promise<{ text: string; tokensIn: number; tokensOut: number } | null> {
  const apiKey = env.DEEPSEEK_API_KEY?.trim();
  if (!apiKey) return null;

  const model = env.ADVISOR_MODEL?.trim() || ADVISOR_MODEL;
  let lastError: unknown;

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ADVISOR_TIMEOUT_MS);
    try {
      const response = await fetch(DEEPSEEK_URL, {
        method: "POST",
        headers: {
          authorization: `Bearer ${apiKey}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          model,
          max_tokens: ADVISOR_MAX_TOKENS,
          temperature: ADVISOR_TEMPERATURE,
          messages: [{ role: "user", content: prompt }],
        }),
        signal: controller.signal,
      });
      const body = await response.text();
      if (!response.ok) {
        throw new Error(
          `DeepSeek returned ${response.status}: ${body.slice(0, 300)}`
        );
      }
      const parsed = JSON.parse(body) as DeepSeekResponse;
      const text = parsed.choices?.[0]?.message?.content || "";
      if (text.trim()) {
        return {
          text: text.trim(),
          tokensIn: parsed.usage?.prompt_tokens || 0,
          tokensOut: parsed.usage?.completion_tokens || 0,
        };
      }
      lastError = new Error("DeepSeek returned an empty advisor response");
    } catch (error) {
      lastError = error;
      console.warn("DeepSeek advisor attempt failed", attempt, String(error));
    } finally {
      clearTimeout(timer);
    }

    if (attempt < 2) {
      await new Promise((resolve) => setTimeout(resolve, 800));
    }
  }

  console.warn(
    "DeepSeek advisor failed",
    lastError instanceof Error ? lastError.message : String(lastError)
  );
  return null;
}
