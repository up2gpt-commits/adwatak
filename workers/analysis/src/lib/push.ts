import type { AnalysisReport, Env } from "../types";
import {
  buildReportPushMessage,
  sendFcmMessage,
} from "./fcm";
import {
  getPushState,
  markPushFailed,
  markPushSent,
} from "./repository";

export interface PushOutcome {
  status: "sent" | "skipped" | "failed";
  reason?: string;
  messageId?: string;
  error?: string;
}

export interface PushOptions {
  force?: boolean;
}

/**
 * Publish-time push with a D1 idempotency guard.
 *
 * - No credentials: skip silently; generation still succeeds.
 * - Already sent for this report: skip (unless an admin explicitly forces it).
 * - FCM failure: record push_error, keep push_sent_at NULL so a retry can work.
 * - Never throw into the report generator: a push outage must not turn a
 *   successfully published report into a failed generation run.
 */
export async function sendReportPush(
  env: Env,
  report: AnalysisReport,
  options: PushOptions = {}
): Promise<PushOutcome> {
  if (!env.FCM_SERVICE_ACCOUNT_JSON) {
    return { status: "skipped", reason: "fcm-not-configured" };
  }

  try {
    const state = await getPushState(env, report.date, report.lang);
    if (state.sentAt && !options.force) {
      return { status: "skipped", reason: "already-sent" };
    }

    const result = await sendFcmMessage(
      env,
      buildReportPushMessage(env, report)
    );
    await markPushSent(
      env,
      report.date,
      report.lang,
      new Date().toISOString()
    );

    return { status: "sent", messageId: result.name };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    try {
      await markPushFailed(env, report.date, report.lang, message);
    } catch (dbError) {
      console.warn(
        "Failed to record FCM push error",
        String(dbError)
      );
    }
    return { status: "failed", error: message };
  }
}
