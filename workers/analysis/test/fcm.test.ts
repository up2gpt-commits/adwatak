import { describe, expect, it } from "vitest";
import {
  DEFAULT_FCM_TOPIC,
  DEFAULT_FCM_TOPIC_EN,
  FCM_ANDROID_CHANNEL_ID,
  FCM_CLICK_ACTION,
  FCM_SCOPE,
  FCM_TOKEN_URL,
} from "../src/config";
import {
  base64UrlEncode,
  buildReportPushMessage,
  createSignedJwt,
  isFcmConfigured,
  parseServiceAccount,
  sendFcmMessage,
  type ServiceAccount,
} from "../src/lib/fcm";
import type { AnalysisReport, Env } from "../src/types";

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(
      ...bytes.subarray(index, index + chunkSize)
    );
  }
  return btoa(binary);
}

function base64UrlToBytes(value: string): Uint8Array {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function pemFromPkcs8(bytes: Uint8Array): string {
  const base64 = bytesToBase64(bytes);
  const lines = base64.match(/.{1,64}/g)?.join("\n") || base64;
  return `-----BEGIN PRIVATE KEY-----\n${lines}\n-----END PRIVATE KEY-----\n`;
}

async function generateAccount(): Promise<{
  account: ServiceAccount;
  publicKey: CryptoKey;
}> {
  const keyPair = (await crypto.subtle.generateKey(
    {
      name: "RSASSA-PKCS1-v1_5",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["sign", "verify"]
  )) as CryptoKeyPair;
  const pkcs8 = (await crypto.subtle.exportKey(
    "pkcs8",
    keyPair.privateKey
  )) as ArrayBuffer;

  return {
    account: {
      project_id: "gramak-test",
      client_email: "fcm@gramak-test.iam.gserviceaccount.com",
      private_key: pemFromPkcs8(new Uint8Array(pkcs8)),
    },
    publicKey: keyPair.publicKey,
  };
}

const report = (
  overrides: Partial<AnalysisReport> = {}
): AnalysisReport =>
  ({
    date: "2026-12-04",
    lang: "ar",
    isFallback: false,
    headline: "الذهب المصري يرتد فوق نقطة الارتكاز",
    url: "https://adwatak.cloud/analysis/2026-12-04",
    ...overrides,
  }) as AnalysisReport;

const env = {
  SITE_URL: "https://adwatak.cloud",
} as Env;

describe("FCM service account", () => {
  it("parses a complete service account", () => {
    const raw = JSON.stringify({
      type: "service_account",
      project_id: "gramak-test",
      client_email: "fcm@gramak-test.iam.gserviceaccount.com",
      private_key: "-----BEGIN PRIVATE KEY-----\nkey\n-----END PRIVATE KEY-----",
    });

    expect(parseServiceAccount(raw)).toEqual({
      project_id: "gramak-test",
      client_email: "fcm@gramak-test.iam.gserviceaccount.com",
      private_key: "-----BEGIN PRIVATE KEY-----\nkey\n-----END PRIVATE KEY-----",
    });
  });

  it("rejects missing or malformed configuration", () => {
    expect(isFcmConfigured({} as Env)).toBe(false);
    expect(() => parseServiceAccount(undefined)).toThrow();
    expect(() => parseServiceAccount("not-json")).toThrow();
    expect(() =>
      parseServiceAccount(
        JSON.stringify({
          type: "service_account",
          project_id: "only-project",
        })
      )
    ).toThrow();
  });

  it("reports configured only for a complete service account", () => {
    const configured = {
      FCM_SERVICE_ACCOUNT_JSON: JSON.stringify({
        type: "service_account",
        project_id: "gramak-test",
        client_email: "fcm@gramak-test.iam.gserviceaccount.com",
        private_key: "key",
      }),
    } as Env;

    expect(isFcmConfigured(configured)).toBe(true);
  });
});

describe("FCM JWT", () => {
  it("signs a verifiable RS256 assertion with the right claims", async () => {
    const { account, publicKey } = await generateAccount();

    const jwt = await createSignedJwt(account, 1_700_000_000);
    const [header, claims, signature] = jwt.split(".");
    expect(header).toBeTruthy();
    expect(claims).toBeTruthy();
    expect(signature).toBeTruthy();

    const valid = await crypto.subtle.verify(
      { name: "RSASSA-PKCS1-v1_5" },
      publicKey,
      base64UrlToBytes(signature),
      new TextEncoder().encode(`${header}.${claims}`)
    );
    expect(valid).toBe(true);

    const payload = JSON.parse(
      new TextDecoder().decode(base64UrlToBytes(claims))
    );
    expect(payload).toMatchObject({
      iss: "fcm@gramak-test.iam.gserviceaccount.com",
      scope: FCM_SCOPE,
      aud: FCM_TOKEN_URL,
      iat: 1_700_000_000,
      exp: 1_700_003_600,
    });
  });

  it("base64url-encodes without padding", () => {
    expect(base64UrlEncode("hello")).toBe("aGVsbG8");
    expect(base64UrlEncode("a?b/c")).not.toContain("=");
  });

  it("exchanges the assertion and sends one HTTP v1 topic message", async () => {
    const { account } = await generateAccount();
    const calls: Array<{ url: string; init: RequestInit }> = [];
    const originalFetch = globalThis.fetch;

    globalThis.fetch = (async (
      input: RequestInfo | URL,
      init?: RequestInit
    ) => {
      const url = String(input);
      calls.push({ url, init: init || {} });

      if (url === FCM_TOKEN_URL) {
        return new Response(
          JSON.stringify({
            access_token: "test-access-token",
            expires_in: 3600,
          }),
          {
            status: 200,
            headers: { "content-type": "application/json" },
          }
        );
      }

      return new Response(
        JSON.stringify({
          name: "projects/gramak-test/messages/123",
        }),
        {
          status: 200,
          headers: { "content-type": "application/json" },
        }
      );
    }) as typeof fetch;

    const fakeEnv = {
      FCM_SERVICE_ACCOUNT_JSON: JSON.stringify({
        type: "service_account",
        ...account,
      }),
      CACHE: {
        get: async () => null,
        put: async () => undefined,
        delete: async () => undefined,
      },
    } as unknown as Env;

    try {
      const message = buildReportPushMessage(
        fakeEnv,
        report(),
        new Date("2026-12-04T15:30:00Z")
      );
      const result = await sendFcmMessage(fakeEnv, message);

      expect(result.name).toBe("projects/gramak-test/messages/123");
      expect(calls).toHaveLength(2);
      expect(calls[0].url).toBe(FCM_TOKEN_URL);
      expect(calls[1].url).toBe(
        "https://fcm.googleapis.com/v1/projects/gramak-test/messages:send"
      );
      expect(
        (calls[1].init.headers as Record<string, string>).authorization
      ).toBe("Bearer test-access-token");

      const body = JSON.parse(String(calls[1].init.body));
      expect(body.message.topic).toBe(DEFAULT_FCM_TOPIC);
      expect(body.message.data.date).toBe("2026-12-04");
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});

describe("FCM report message", () => {
  const now = new Date("2026-12-04T15:30:00Z");

  it("uses the daily copy for a report published today", () => {
    const message = buildReportPushMessage(env, report(), now);

    expect(message.message.topic).toBe(DEFAULT_FCM_TOPIC);
    expect(message.message.notification.title).toBe("تحليل اليوم نزل");
    expect(message.message.notification.body).toBe(
      "الذهب المصري يرتد فوق نقطة الارتكاز"
    );
    expect(message.message.data).toEqual({
      type: "daily_analysis",
      date: "2026-12-04",
      lang: "ar",
      url: "https://adwatak.cloud/analysis/2026-12-04",
      isFallback: "false",
    });
    expect(message.message.android.notification.channel_id).toBe(
      FCM_ANDROID_CHANNEL_ID
    );
    expect(message.message.android.notification.click_action).toBe(
      FCM_CLICK_ACTION
    );
  });

  it("uses the latest-report copy for an older report", () => {
    const message = buildReportPushMessage(
      env,
      report({ date: "2026-12-03" }),
      now
    );

    expect(message.message.notification.title).toBe(
      "آخر تحليل ذهب متاح"
    );
  });

  it("marks a fallback report in the copy and data", () => {
    const message = buildReportPushMessage(
      env,
      report({ isFallback: true }),
      now
    );

    expect(message.message.notification.title).toBe(
      "تحليل اليوم جاهز — نسخة احتياطية"
    );
    expect(message.message.data.isFallback).toBe("true");
  });

  it("honours a custom topic", () => {
    const message = buildReportPushMessage(
      { ...env, FCM_TOPIC: "custom-topic" } as Env,
      report(),
      now
    );

    expect(message.message.topic).toBe("custom-topic");
  });

  it("uses the English topic, copy and URL for an English report", () => {
    const message = buildReportPushMessage(
      env,
      report({
        lang: "en",
        headline: "XAU/USD rises above resistance",
      }),
      now
    );

    expect(message.message.topic).toBe(DEFAULT_FCM_TOPIC_EN);
    expect(message.message.notification.title).toBe(
      "Today's gold report is out"
    );
    expect(message.message.notification.body).toBe(
      "XAU/USD rises above resistance"
    );
    expect(message.message.data.lang).toBe("en");
    expect(message.message.data.url).toBe(
      "https://adwatak.cloud/en/analysis/2026-12-04"
    );
  });

  it("honours a custom English topic", () => {
    const message = buildReportPushMessage(
      { ...env, FCM_TOPIC_EN: "custom-en-topic" } as Env,
      report({ lang: "en" }),
      now
    );

    expect(message.message.topic).toBe("custom-en-topic");
  });
});
