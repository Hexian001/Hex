import type { Candle } from "./indicators";
import { isSymbol, type SymbolId } from "./strategies";

const OKX_INST: Record<SymbolId, string> = {
  BTCUSDT: "BTC-USDT-SWAP",
  ETHUSDT: "ETH-USDT-SWAP",
  SOLUSDT: "SOL-USDT-SWAP",
  BNBUSDT: "BNB-USDT-SWAP",
  XRPUSDT: "XRP-USDT-SWAP",
};

export async function loadCandles(symbol: SymbolId, interval: "5m" | "3m"): Promise<Candle[]> {
  if (!isSymbol(symbol)) throw new Error("symbol not allowed");
  const url = new URL("https://www.okx.com/api/v5/market/candles");
  url.searchParams.set("instId", OKX_INST[symbol]);
  url.searchParams.set("bar", interval);
  url.searchParams.set("limit", "300");
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`market data ${response.status}`);
  const payload = (await response.json()) as { code?: string; data?: unknown };
  if (payload.code !== "0" || !Array.isArray(payload.data)) throw new Error("market data shape");
  const candles: Candle[] = [];
  for (const row of payload.data) {
    if (!Array.isArray(row) || row.length < 6) continue;
    // OKX confirm flag: 0 means the candle is still forming.
    if (String(row[8] ?? "1") === "0") continue;
    candles.push({
      time: Number(row[0]),
      open: Number(row[1]),
      high: Number(row[2]),
      low: Number(row[3]),
      close: Number(row[4]),
      volume: Number(row[5]),
    });
  }
  candles.sort((a, b) => a.time - b.time);
  return candles;
}
