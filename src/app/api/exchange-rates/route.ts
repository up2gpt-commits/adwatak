import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Currencies tracked against 1 USD. Order matters for the UI table.
const TRACKED = [
  "egp", // Egyptian Pound
  "sar", // Saudi Riyal
  "aed", // UAE Dirham
  "kwd", // Kuwaiti Dinar
  "qar", // Qatari Riyal
  "jod", // Jordanian Dinar
  "mad", // Moroccan Dirham
  "dzd", // Algerian Dinar
  "tnd", // Tunisian Dinar
  "iqd", // Iraqi Dinar
  "try", // Turkish Lira
  "eur", // Euro
  "gbp", // British Pound
  "idr", // Indonesian Rupiah
];

export async function GET() {
  try {
    const res = await fetch(
      "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json",
      { next: { revalidate: 1800 } } // 30 min
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: `Currency API returned ${res.status}` },
        { status: 502 }
      );
    }

    const data = await res.json();
    const usd = data?.usd || {};

    const rates = TRACKED.filter((code) => typeof usd[code] === "number").map(
      (code) => ({ code, rate: usd[code] })
    );

    if (rates.length === 0) {
      return NextResponse.json(
        { error: "No tracked rates available" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      base: "USD",
      date: data.date || new Date().toISOString().slice(0, 10),
      rates,
      updatedAt: new Date().toISOString(),
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to fetch exchange rates" },
      { status: 500 }
    );
  }
}
