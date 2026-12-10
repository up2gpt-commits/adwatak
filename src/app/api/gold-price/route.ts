import { NextRequest, NextResponse } from "next/server";
import { EGYPT_GOLD_FX_PREMIUM } from "@/lib/gold-fx";

const GOLD_WORKER = "https://green-darkness-beba.nutnutnut223344.workers.dev";
const EGP_API = "https://open.er-api.com/v6/latest/USD";

// SAR is pegged: 1 USD = 3.75 SAR
const SAR_PER_USD = 3.75;

export async function GET(req: NextRequest) {
  try {
    // Fetch gold price from Cloudflare Worker
    const goldRes = await fetch(GOLD_WORKER, {
      signal: AbortSignal.timeout(8000),
    });
    if (!goldRes.ok) {
      return NextResponse.json(
        { error: `Gold API returned ${goldRes.status}` },
        { status: 502 }
      );
    }
    const goldData = await goldRes.json();

    // Fetch USD/EGP exchange rate
    let egpRate = 49.5; // fallback
    try {
      const fxRes = await fetch(EGP_API, {
        signal: AbortSignal.timeout(5000),
      });
      if (fxRes.ok) {
        const fxData = await fxRes.json();
        if (fxData?.rates?.EGP) {
          egpRate = fxData.rates.EGP;
        }
      }
    } catch {
      // Use fallback EGP rate
    }

    const priceUsdPerOz = goldData.price || 0;
    // Worker returns pricePerGram24k in SAR, not USD — compute from ounce price instead
    const pricePerGram24kUsd = priceUsdPerOz / 31.1035;

    // Convert to SAR and EGP. Egyptian gold is priced on the local
    // "gold dollar" (bank rate + a small local premium), not the bank rate
    // alone; EGP figures below follow that market estimate.
    const goldEgpRate = egpRate + EGYPT_GOLD_FX_PREMIUM;
    const pricePerGram24kSar = pricePerGram24kUsd * SAR_PER_USD;
    const pricePerGram24kEgp = pricePerGram24kUsd * goldEgpRate;

    // Calculate per gram for all karats
    const karats = [24, 22, 21, 18];
    const perKarat = (karat: number) => (pricePerGram24kUsd * karat) / 24;

    const karatPrices = karats.map((k) => ({
      karat: k,
      usd: perKarat(k),
      sar: perKarat(k) * SAR_PER_USD,
      egp: perKarat(k) * goldEgpRate,
    }));

    return NextResponse.json({
      priceUsdPerOz: priceUsdPerOz,
      pricePerGram24k: {
        usd: pricePerGram24kUsd,
        sar: pricePerGram24kSar,
        egp: pricePerGram24kEgp,
      },
      karatPrices,
      fx: {
        usdToSar: SAR_PER_USD,
        // usdToEgp is the rate actually used for the EGP prices above
        // (the Egyptian gold-market estimate).
        usdToEgp: goldEgpRate,
        bankUsdToEgp: egpRate,
        goldPremiumEgp: EGYPT_GOLD_FX_PREMIUM,
      },
      updatedAt: goldData.updatedAt || new Date().toISOString(),
      timestamp: goldData.timestamp || Date.now(),
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to fetch gold price" },
      { status: 500 }
    );
  }
}
