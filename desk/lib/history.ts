export type MonthRow = {
  bot: string;
  month: string;
  trades: number;
  net: number;
};

// Operator closed-trade history from the Hexvi books. Not a forecast.
export const MONTHLY_HISTORY: MonthRow[] = [
  { bot: "Hexvi2", month: "2026-09", trades: 324, net: 2033.1 },
  { bot: "Hexvi2", month: "2026-10", trades: 323, net: -719.05 },
  { bot: "Hexvi2", month: "2026-11", trades: 173, net: -267.9 },
  { bot: "Hexvi2", month: "2026-12", trades: 28, net: -58.97 },
  { bot: "Hexvi3", month: "2026-10", trades: 372, net: -20.78 },
  { bot: "Hexvi3", month: "2026-11", trades: 187, net: -256.05 },
  { bot: "Hexvi3", month: "2026-12", trades: 197, net: -41.26 },
  { bot: "Hexvi4", month: "2026-10", trades: 182, net: -32.89 },
  { bot: "Hexvi4", month: "2026-11", trades: 208, net: -154.97 },
  { bot: "Hexvi4", month: "2026-12", trades: 119, net: 3.67 },
  { bot: "Hexvi5", month: "2026-10", trades: 117, net: 7.37 },
  { bot: "Hexvi5", month: "2026-11", trades: 256, net: -271.97 },
  { bot: "Hexvi5", month: "2026-12", trades: 123, net: 27.57 },
];
