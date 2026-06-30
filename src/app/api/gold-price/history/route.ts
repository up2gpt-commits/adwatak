import { NextRequest, NextResponse } from "next/server";

const GOLD_WORKER = "https://green-darkness-beba.nutnutnut223344.workers.dev";

export async function GET(req: NextRequest) {
  try {
    const res = await fetch(`${GOLD_WORKER}/history`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      return NextResponse.json(
        { error: `History API returned ${res.status}` },
        { status: 502 }
      );
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to fetch history" },
      { status: 500 }
    );
  }
}
