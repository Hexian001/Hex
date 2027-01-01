import { sql } from "./db";

export type PaperPosition = {
  symbol: string;
  side: "long" | "short";
  entry: number;
  qty: number;
  openedAt: string;
  strategyId: string;
};

export type PaperFill = {
  symbol: string;
  side: "long" | "short";
  entry: number;
  exit: number;
  pnl: number;
  closedAt: string;
};

export type DeskState = {
  cash: number;
  entriesEnabled: boolean;
  positions: PaperPosition[];
  fills: PaperFill[];
};

const START: DeskState = {
  cash: 10000,
  entriesEnabled: true,
  positions: [],
  fills: [],
};

export async function loadDesk(): Promise<DeskState> {
  const rows = await sql<{ payload: DeskState }>("select payload from desk_state where id = 1");
  if (rows[0]?.payload) return rows[0].payload;
  await sql("insert into desk_state (id, payload) values (1, $1::jsonb) on conflict (id) do nothing", [
    JSON.stringify(START),
  ]);
  return START;
}

export async function saveDesk(state: DeskState): Promise<void> {
  await sql(
    `insert into desk_state (id, payload, updated_at) values (1, $1::jsonb, now())
     on conflict (id) do update set payload = excluded.payload, updated_at = now()`,
    [JSON.stringify(state)],
  );
}

export function markPnl(position: PaperPosition, price: number): number {
  const move = position.side === "long" ? price - position.entry : position.entry - price;
  return move * position.qty;
}
