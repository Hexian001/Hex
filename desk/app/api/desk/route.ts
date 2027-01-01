import { loadDesk, markPnl, saveDesk, type PaperPosition } from "@/lib/paper";
import { loadCandles } from "@/lib/market";
import { isSymbol, strategyById } from "@/lib/strategies";

export async function GET() {
  const state = await loadDesk();
  return Response.json(state);
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { action?: string; symbol?: string; strategyId?: string; side?: string }
    | null;
  const state = await loadDesk();
  const action = body?.action ?? "";

  if (action === "halt") {
    state.entriesEnabled = false;
    await saveDesk(state);
    return Response.json(state);
  }
  if (action === "resume") {
    state.entriesEnabled = true;
    await saveDesk(state);
    return Response.json(state);
  }

  const symbol = body?.symbol ?? "";
  if (!isSymbol(symbol)) return Response.json({ error: "Choose a listed market." }, { status: 400 });

  if (action === "open") {
    if (!state.entriesEnabled) return Response.json({ error: "New paper entries are halted." }, { status: 409 });
    if (state.positions.length >= 5) return Response.json({ error: "Paper book is at the 5 position cap." }, { status: 409 });
    if (state.positions.some((position) => position.symbol === symbol)) {
      return Response.json({ error: "That market already has a paper position." }, { status: 409 });
    }
    const strategy = strategyById(body?.strategyId ?? "");
    if (!strategy) return Response.json({ error: "Choose a listed strategy." }, { status: 400 });
    const side = body?.side === "short" ? "short" : body?.side === "long" ? "long" : null;
    if (!side) return Response.json({ error: "Paper side must be long or short." }, { status: 400 });
    const candles = await loadCandles(symbol, "5m");
    const price = candles.at(-1)?.close;
    if (!price) return Response.json({ error: "No closed price." }, { status: 502 });
    const notional = Math.min(1000, state.cash);
    if (notional < 50) return Response.json({ error: "Paper cash is too low for a new ticket." }, { status: 409 });
    const position: PaperPosition = {
      symbol,
      side,
      entry: price,
      qty: notional / price,
      openedAt: new Date().toISOString(),
      strategyId: strategy.id,
    };
    state.cash -= notional;
    state.positions.push(position);
    await saveDesk(state);
    return Response.json(state);
  }

  if (action === "close") {
    const index = state.positions.findIndex((position) => position.symbol === symbol);
    if (index < 0) return Response.json({ error: "No paper position on that market." }, { status: 404 });
    const position = state.positions[index];
    const candles = await loadCandles(symbol, "5m");
    const price = candles.at(-1)?.close;
    if (!price) return Response.json({ error: "No closed price." }, { status: 502 });
    const pnl = markPnl(position, price);
    const notional = position.entry * position.qty;
    state.cash += notional + pnl;
    state.positions.splice(index, 1);
    state.fills.unshift({
      symbol,
      side: position.side,
      entry: position.entry,
      exit: price,
      pnl,
      closedAt: new Date().toISOString(),
    });
    state.fills = state.fills.slice(0, 40);
    await saveDesk(state);
    return Response.json(state);
  }

  return Response.json({ error: "Unknown desk action." }, { status: 400 });
}
