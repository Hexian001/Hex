import { atr, ema, mfi, type Candle } from "./indicators";
import type { Strategy } from "./strategies";

export type DeskSignal = {
  side: "long" | "short" | "flat";
  price: number;
  mfi: number | null;
  ema20: number | null;
  ema200: number | null;
  atr: number | null;
  reason: string;
  analyst: string;
};

function crossedUp(series: Array<number | null>, level: number, index: number): boolean {
  const prev = series[index - 1];
  const now = series[index];
  if (prev == null || now == null) return false;
  if (!(prev <= level && now > level)) return false;
  return series[index - 1] != null && series[index - 2] != null && series[index - 1]! <= level && series[index - 2]! <= level;
}

function crossedDown(series: Array<number | null>, level: number, index: number): boolean {
  const prev = series[index - 1];
  const now = series[index];
  if (prev == null || now == null) return false;
  if (!(prev >= level && now < level)) return false;
  return series[index - 1]! >= level && series[index - 2]! >= level;
}

export function readSignal(strategy: Strategy, candles: Candle[]): DeskSignal {
  const closes = candles.map((c) => c.close);
  const ema20s = ema(closes, 20);
  const ema200s = ema(closes, 200);
  const mfis = mfi(candles, 14);
  const atrs = atr(candles, 14);
  const i = candles.length - 1;
  const price = candles[i]?.close ?? 0;
  const lastMfi = mfis[i] ?? null;
  const lastEma20 = ema20s[i] ?? null;
  const lastEma200 = ema200s[i] ?? null;
  const lastAtr = atrs[i] ?? null;

  if (strategy.family !== "mfi_ema20" || i < 2 || lastMfi == null || lastEma20 == null || lastEma200 == null) {
    return {
      side: "flat",
      price,
      mfi: lastMfi,
      ema20: lastEma20,
      ema200: lastEma200,
      atr: lastAtr,
      reason: "This playbook is catalogued, and the desk scan runs the mfi_ema20 family.",
      analyst: "No paper order. The selected playbook is shown for review, and the live scan stays on the MFI and EMA rules.",
    };
  }

  const longOk = price > lastEma20 && price > lastEma200 && crossedUp(mfis, 30, i);
  const shortOk = price < lastEma20 && price < lastEma200 && crossedDown(mfis, 70, i);

  if (strategy.id === "trail8to12") {
    const stackLong = lastEma20 > lastEma200;
    const stackShort = lastEma20 < lastEma200;
    if (longOk && !stackLong) {
      return flat(price, lastMfi, lastEma20, lastEma200, lastAtr, "Long cross blocked because EMA20 is not above EMA200.");
    }
    if (shortOk && !stackShort) {
      return flat(price, lastMfi, lastEma20, lastEma200, lastAtr, "Short cross blocked because EMA20 is not below EMA200.");
    }
  }

  if (longOk) {
    return {
      side: "long",
      price,
      mfi: lastMfi,
      ema20: lastEma20,
      ema200: lastEma200,
      atr: lastAtr,
      reason: `MFI crossed up through 30. Close ${price.toFixed(2)} is above EMA20 and EMA200.`,
      analyst: `Paper long. MFI is ${lastMfi.toFixed(1)} after sitting at or below 30. Price is holding above both averages, so the desk treats this as a trend-aligned bounce rather than a raw oversold tick.`,
    };
  }
  if (shortOk) {
    return {
      side: "short",
      price,
      mfi: lastMfi,
      ema20: lastEma20,
      ema200: lastEma200,
      atr: lastAtr,
      reason: `MFI crossed down through 70. Close ${price.toFixed(2)} is below EMA20 and EMA200.`,
      analyst: `Paper short. MFI is ${lastMfi.toFixed(1)} after sitting at or above 70. Price is below both averages, so the desk treats this as a trend-aligned fade.`,
    };
  }

  return flat(
    price,
    lastMfi,
    lastEma20,
    lastEma200,
    lastAtr,
    `No entry. MFI ${lastMfi.toFixed(1)}, close ${price.toFixed(2)}, EMA20 ${lastEma20.toFixed(2)}, EMA200 ${lastEma200.toFixed(2)}.`,
  );
}

function flat(
  price: number,
  lastMfi: number | null,
  lastEma20: number | null,
  lastEma200: number | null,
  lastAtr: number | null,
  reason: string,
): DeskSignal {
  return {
    side: "flat",
    price,
    mfi: lastMfi,
    ema20: lastEma20,
    ema200: lastEma200,
    atr: lastAtr,
    reason,
    analyst: "Stay flat. The entry needs both the MFI cross and the EMA trend filter on the same closed candle.",
  };
}
