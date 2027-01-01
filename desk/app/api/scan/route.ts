import { loadCandles } from "@/lib/market";
import { readSignal } from "@/lib/signal";
import { isSymbol, strategyById } from "@/lib/strategies";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { symbol?: string; strategyId?: string } | null;
  const symbol = body?.symbol ?? "";
  const strategyId = body?.strategyId ?? "";
  if (!isSymbol(symbol)) return Response.json({ error: "Choose a listed market." }, { status: 400 });
  const strategy = strategyById(strategyId);
  if (!strategy) return Response.json({ error: "Choose a listed strategy." }, { status: 400 });
  try {
    const candles = await loadCandles(symbol, strategy.timeframe === "3m" ? "3m" : "5m");
    const signal = readSignal(strategy, candles);
    return Response.json({
      symbol,
      strategyId,
      candles: candles.length,
      lastTime: candles.at(-1)?.time ?? null,
      signal,
      source: "OKX USDT swap public candles",
    });
  } catch {
    return Response.json({ error: "Market data is unavailable right now." }, { status: 502 });
  }
}
