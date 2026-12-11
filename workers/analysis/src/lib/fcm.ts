import {
  DEFAULT_FCM_TOPIC,
  DEFAULT_FCM_TOPIC_EN,
  FCM_ANDROID_CHANNEL_ID,
  FCM_CLICK_ACTION,
  FCM_SCOPE,
  FCM_TOKEN_URL,
  KV_KEYS,
  siteUrl,
} from "../config";
import type { AnalysisReport, Env } from "../types";
import { nyDateKey } from "./time";

const FCM_SEND_BASE_URL = "https://fcm.googleapis.com/v1/projects";
const FCM_TIMEOUT_MS = 15_000;
const TOKEN_SAFETY_SECONDS = 120;
const JWT_LIFETIME_SECONDS = 3600;
const FCM_RETRY_DELAY_MS = 1_000;
const RETRYABLE_FCM_STATUS = new Set([429, 500, 502, 503, 504]);

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface ServiceAccount {
  project_id: string;
  client_email: string;
  private_key: string;
}

interface AccessTokenResponse {
  access_token?: string;
  expires_in?: number;
  error?: string;
  error_description?: string;
}

interface CachedToken {
  token?: string;
  expiresAt?: number;
}

export interface FcmReportMessage {
  message: {
    topic: string;
    notification: {
      title: string;
      body: string;
    };
    data: Record<string, string>;
    android: {
      priority: "high" | "normal";
      collapse_key: string;
      ttl: string;
      notification: {
        channel_id: string;
        click_action: string;
        icon: string;
        color: string;
        tag: string;
        default_vibrate_timings: boolean;
        notification_priority: "PRIORITY_HIGH";
        visibility: "PUBLIC";
      };
    };
  };
}

export interface FcmSendResult {
  name: string;
}

/**
 * Parse the service-account JSON stored in the Cloudflare secret. Keeping this
 * pure makes configuration mistakes visible in admin responses and tests
 * without ever logging the private key.
 */
export function parseServiceAccount(raw: string | undefined): ServiceAccount {
  if (!raw || raw.trim().length === 0) {
    throw new Error("FCM_SERVICE_ACCOUNT_JSON غير مضبوط.");
  }

  let parsed: Partial<ServiceAccount> & { type?: string };
  try {
    parsed = JSON.parse(raw) as Partial<ServiceAccount> & { type?: string };
  } catch {
    throw new Error("FCM_SERVICE_ACCOUNT_JSON ليس JSON صالحًا.");
  }

  if (
    parsed.type !== "service_account" ||
    !parsed.project_id ||
    !parsed.client_email ||
    !parsed.private_key
  ) {
    throw new Error(
      "FCM_SERVICE_ACCOUNT_JSON ناقص: يجب أن يحتوي project_id و client_email و private_key."
    );
  }

  return {
    project_id: parsed.project_id,
    client_email: parsed.client_email,
    private_key: parsed.private_key,
  };
}

export function isFcmConfigured(env: Env): boolean {
  try {
    parseServiceAccount(env.FCM_SERVICE_ACCOUNT_JSON);
    return true;
  } catch {
    return false;
  }
}

function bytesToBinary(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(
      ...bytes.subarray(index, index + chunkSize)
    );
  }
  return binary;
}

export function base64UrlEncode(
  input: string | Uint8Array | ArrayBuffer
): string {
  const bytes =
    typeof input === "string"
      ? new TextEncoder().encode(input)
      : input instanceof Uint8Array
        ? input
        : new Uint8Array(input);

  return btoa(bytesToBinary(bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function privateKeyBytes(pem: string): Uint8Array {
  const normalized = pem.replace(/\\n/g, "\n");
  const match = normalized.match(
    /-----BEGIN PRIVATE KEY-----([\s\S]*?)-----END PRIVATE KEY-----/
  );
  if (!match) {
    throw new Error(
      "private_key في حساب الخدمة ليس PEM من نوع PKCS#8."
    );
  }

  const base64 = match[1].replace(/\s+/g, "");
  const binary = atob(base64);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function importPrivateKey(pem: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "pkcs8",
    privateKeyBytes(pem),
    {
      name: "RSASSA-PKCS1-v1_5",
      hash: "SHA-256",
    },
    false,
    ["sign"]
  );
}

/**
 * Create the OAuth assertion for the Google service account. The returned JWT
 * is short-lived (one hour) and scoped only to Firebase Cloud Messaging.
 */
export async function createSignedJwt(
  account: ServiceAccount,
  nowSeconds = Math.floor(Date.now() / 1000)
): Promise<string> {
  const header = {
    alg: "RS256",
    typ: "JWT",
  };
  const claims = {
    iss: account.client_email,
    scope: FCM_SCOPE,
    aud: FCM_TOKEN_URL,
    iat: nowSeconds,
    exp: nowSeconds + JWT_LIFETIME_SECONDS,
  };

  const unsigned = `${base64UrlEncode(JSON.stringify(header))}.${base64UrlEncode(
    JSON.stringify(claims)
  )}`;
  const key = await importPrivateKey(account.private_key);
  const signature = await crypto.subtle.sign(
    { name: "RSASSA-PKCS1-v1_5" },
    key,
    new TextEncoder().encode(unsigned)
  );

  return `${unsigned}.${base64UrlEncode(signature)}`;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = FCM_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Exchange the signed assertion for an FCM access token. Tokens are cached in
 * KV until shortly before expiry; a KV failure only costs another token fetch.
 */
export async function getFcmAccessToken(
  env: Env,
  account: ServiceAccount
): Promise<string> {
  const cacheKey = KV_KEYS.fcmToken(account.client_email);

  try {
    const cached = (await env.CACHE.get(cacheKey, "json")) as CachedToken | null;
    if (
      cached?.token &&
      cached.expiresAt &&
      cached.expiresAt > Math.floor(Date.now() / 1000) + 30
    ) {
      return cached.token;
    }
  } catch {
    // KV is only an optimization.
  }

  const assertion = await createSignedJwt(account);
  const body = new URLSearchParams({
    grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
    assertion,
  });

  const response = await fetchWithTimeout(FCM_TOKEN_URL, {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });
  const text = await response.text();

  let parsed: AccessTokenResponse;
  try {
    parsed = JSON.parse(text) as AccessTokenResponse;
  } catch {
    throw new Error(
      `استجابة Google للتوكن ليست JSON (${response.status}): ${text.slice(0, 300)}`
    );
  }

  if (!response.ok || !parsed.access_token) {
    throw new Error(
      `فشل الحصول على FCM access token (${response.status}): ${
        parsed.error_description || parsed.error || text.slice(0, 300)
      }`
    );
  }

  const expiresIn = parsed.expires_in || JWT_LIFETIME_SECONDS;
  const cacheFor = Math.max(60, expiresIn - TOKEN_SAFETY_SECONDS);
  try {
    await env.CACHE.put(
      cacheKey,
      JSON.stringify({
        token: parsed.access_token,
        expiresAt: Math.floor(Date.now() / 1000) + expiresIn,
      }),
      { expirationTtl: cacheFor }
    );
  } catch {
    // The push can proceed without a cached token.
  }

  return parsed.access_token;
}

function reportCopy(
  report: AnalysisReport,
  now: Date
): { title: string; body: string } {
  const isToday = report.date === nyDateKey(now);
  const isEnglish = report.lang === "en";

  if (isEnglish) {
    if (report.isFallback) {
      return {
        title: isToday
          ? "Today's gold report is ready — fallback"
          : "Latest gold report — fallback",
        body: isToday
          ? "Today's fallback report is ready to read."
          : "The latest fallback report is available.",
      };
    }
    return {
      title: isToday
        ? "Today's gold report is out"
        : "Latest gold report available",
      body: report.headline || "Gramak's daily gold report is ready.",
    };
  }

  if (report.isFallback) {
    return {
      title: isToday
        ? "تحليل اليوم جاهز — نسخة احتياطية"
        : "آخر تحليل ذهب — نسخة احتياطية",
      body: isToday
        ? "تقرير اليوم الاحتياطي جاهز للقراءة."
        : "آخر تقرير احتياطي متاح للقراءة.",
    };
  }

  return {
    title: isToday ? "تحليل اليوم نزل" : "آخر تحليل ذهب متاح",
    body: report.headline || "تقرير جرامك اليومي جاهز الآن.",
  };
}

export function buildReportPushMessage(
  env: Env,
  report: AnalysisReport,
  now = new Date()
): FcmReportMessage {
  const copy = reportCopy(report, now);
  const isEnglish = report.lang === "en";
  const topic = isEnglish
    ? env.FCM_TOPIC_EN || DEFAULT_FCM_TOPIC_EN
    : env.FCM_TOPIC || DEFAULT_FCM_TOPIC;
  const reportUrl = isEnglish
    ? `${siteUrl(env)}/en/analysis/${report.date}`
    : `${siteUrl(env)}/analysis/${report.date}`;

  return {
    message: {
      topic,
      notification: {
        title: copy.title,
        body: copy.body,
      },
      data: {
        type: "daily_analysis",
        date: report.date,
        lang: report.lang,
        url: reportUrl,
        isFallback: report.isFallback ? "true" : "false",
      },
      android: {
        priority: "high",
        collapse_key: `daily_analysis_${report.lang}`,
        ttl: "86400s",
        notification: {
          channel_id: FCM_ANDROID_CHANNEL_ID,
          click_action: FCM_CLICK_ACTION,
          icon: "ic_notification",
          color: "#C9A24B",
          tag: `daily_analysis_${report.lang}`,
          default_vibrate_timings: true,
          notification_priority: "PRIORITY_HIGH",
          visibility: "PUBLIC",
        },
      },
    },
  };
}

/**
 * Send one message through FCM HTTP v1. The project ID can come from the
 * explicit secret/var or from the service-account JSON itself.
 */
export async function sendFcmMessage(
  env: Env,
  message: FcmReportMessage
): Promise<FcmSendResult> {
  const account = parseServiceAccount(env.FCM_SERVICE_ACCOUNT_JSON);
  const projectId = env.FCM_PROJECT_ID?.trim() || account.project_id;
  if (!projectId) {
    throw new Error(
      "FCM_PROJECT_ID غير مضبوط، ولم يكن موجودًا في حساب الخدمة."
    );
  }

  const sendWithToken = (token: string): Promise<Response> =>
    fetchWithTimeout(
      `${FCM_SEND_BASE_URL}/${encodeURIComponent(projectId)}/messages:send`,
      {
        method: "POST",
        headers: {
          authorization: `Bearer ${token}`,
          "content-type": "application/json",
        },
        body: JSON.stringify(message),
      }
    );

  let response: Response | null = null;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    response = await sendWithToken(await getFcmAccessToken(env, account));

    // A cached token can be revoked before its advertised expiry. Drop it and
    // retry once with a fresh token instead of failing the whole push.
    if (response.status === 401 && attempt === 0) {
      try {
        await env.CACHE.delete(KV_KEYS.fcmToken(account.client_email));
      } catch {
        // Best effort; a new token request still follows.
      }
      continue;
    }

    if (RETRYABLE_FCM_STATUS.has(response.status) && attempt === 0) {
      await sleep(FCM_RETRY_DELAY_MS);
      continue;
    }

    break;
  }

  if (!response) {
    throw new Error("لم يتم إرسال طلب FCM.");
  }

  const text = await response.text();

  if (!response.ok) {
    throw new Error(
      `فشل إرسال FCM (${response.status}): ${text.slice(0, 500)}`
    );
  }

  let parsed: { name?: string } = {};
  try {
    parsed = JSON.parse(text) as { name?: string };
  } catch {
    throw new Error(
      `استجابة FCM ليست JSON (${response.status}): ${text.slice(0, 300)}`
    );
  }

  return { name: parsed.name || "" };
}
