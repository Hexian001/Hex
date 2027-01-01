"use client";

import { useEffect, useState } from "react";
import { STRATEGIES, SYMBOLS } from "@/lib/strategies";

type Signal = {
  side: "long" | "short" | "flat";
  price: number;
  mfi: number | null;
  reason: string;
  analyst: string;
};

type DeskState = {
  cash: number;
  entriesEnabled: boolean;
  positions: Array<{ symbol: string; side: string; entry: number; qty: number; strategyId: string }>;
  fills: Array<{ symbol: string; side: string; pnl: number; exit: number }>;
};

export function DeskClient() {
  const [symbol, setSymbol] = useState<(typeof SYMBOLS)[number]>("BTCUSDT");
  const [strategyId, setStrategyId] = useState("pxl-2to12");
  const [signal, setSignal] = useState<Signal | null>(null);
  const [desk, setDesk] = useState<DeskState | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function refresh() {
    const response = await fetch("/api/desk");
    setDesk(await response.json());
  }

  useEffect(() => {
    refresh().catch(() => setError("Could not load the paper book."));
  }, []);

  async function scan() {
    setBusy(true);
    setError("");
    const response = await fetch("/api/scan", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ symbol, strategyId }),
    });
    const data = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(data.error ?? "Scan failed.");
      return;
    }
    setSignal(data.signal);
  }

  async function act(action: string, extra: Record<string, string> = {}) {
    setBusy(true);
    setError("");
    const response = await fetch("/api/desk", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action, symbol, strategyId, ...extra }),
    });
    const data = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(data.error ?? "Desk action failed.");
      return;
    }
    setDesk(data);
  }

  return (
    <div className="panel">
      <section className="card">
        <div className="tag">Signal scan</div>
        <label htmlFor="symbol">Market</label>
        <select id="symbol" value={symbol} onChange={(event) => setSymbol(event.target.value as typeof symbol)}>
          {SYMBOLS.map((item) => <option key={item}>{item}</option>)}
        </select>
        <label htmlFor="strategy">Strategy</label>
        <select id="strategy" value={strategyId} onChange={(event) => setStrategyId(event.target.value)}>
          {STRATEGIES.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <div className="row">
          <button className="btn" type="button" onClick={scan} disabled={busy}>Scan closed candle</button>
          {signal && signal.side !== "flat" ? (
            <button className="btn ghost" type="button" disabled={busy} onClick={() => act("open", { side: signal.side })}>
              Take paper {signal.side}
            </button>
          ) : null}
        </div>
        {signal ? (
          <>
            <p><strong>{signal.side.toUpperCase()}</strong> · {signal.price.toFixed(2)}</p>
            <p>{signal.reason}</p>
            <p>{signal.analyst}</p>
          </>
        ) : <p className="note">Scan a closed candle. Prices come from OKX public swap data.</p>}
        {error ? <p className="loss">{error}</p> : null}
      </section>
      <section className="card">
        <div className="tag">Paper book</div>
        <p>Cash ${desk ? desk.cash.toFixed(2) : "—"}</p>
        <p>{desk?.entriesEnabled ? "New paper entries are on." : "New paper entries are halted."}</p>
        <div className="row">
          <button className="btn ghost" type="button" disabled={busy} onClick={() => act(desk?.entriesEnabled ? "halt" : "resume")}>
            {desk?.entriesEnabled ? "Halt new entries" : "Resume entries"}
          </button>
        </div>
        <h2>Open</h2>
        {desk?.positions.length ? desk.positions.map((position) => (
          <p key={position.symbol}>
            {position.symbol} {position.side} @ {position.entry.toFixed(2)}{" "}
            <button className="btn ghost" type="button" onClick={() => act("close", { symbol: position.symbol })}>Close</button>
          </p>
        )) : <p className="note">No open paper positions.</p>}
        <h2>Closed</h2>
        {desk?.fills.length ? desk.fills.slice(0, 6).map((fill, index) => (
          <p key={`${fill.symbol}-${index}`} className={fill.pnl >= 0 ? "gain" : "loss"}>
            {fill.symbol} {fill.side} {fill.pnl >= 0 ? "+" : ""}{fill.pnl.toFixed(2)}
          </p>
        )) : <p className="note">No closed paper fills yet.</p>}
      </section>
    </div>
  );
}
