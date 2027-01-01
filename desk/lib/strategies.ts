export type Strategy = {
  id: string;
  name: string;
  family: string;
  timeframe: "5m" | "3m";
  market: string;
  entry: string;
  exit: string;
  stop: string;
  status: "live-desk" | "archived";
  note: string;
};

export const STRATEGIES: Strategy[] = [
  {
    id: "nostop-2",
    name: "Sep 15 nostop-2",
    family: "mfi_ema20",
    timeframe: "5m",
    market: "Crypto futures",
    entry: "Close above EMA20 and EMA200, MFI crosses up through 30 after two bars at or below 30. Short is the mirror at 70.",
    exit: "Take profit at 1.5× ATR. EMA20 flip after 1R.",
    stop: "No hard stop",
    status: "archived",
    note: "Original Hexvi2 playbook from 15 Sep 2026. Best historical month in the operator book.",
  },
  {
    id: "pxl-2to12",
    name: "Ladder 2 to 12",
    family: "mfi_ema20",
    timeframe: "5m",
    market: "Crypto or TradFi futures",
    entry: "Same mfi_ema20 entry as nostop-2. Stack filters stay off.",
    exit: "Price ladder at 2%, 4%, 6%, 8%, 10%, 12%.",
    stop: "No hard stop",
    status: "live-desk",
    note: "Current Hexvi4 and Hexvi5 rule set. Same rules, different markets.",
  },
  {
    id: "trail8to12",
    name: "Trail 8 to 12",
    family: "mfi_ema20",
    timeframe: "5m",
    market: "Crypto futures",
    entry: "mfi_ema20 plus EMA stack, separation, and EMA200 slope filters.",
    exit: "Trail ladder from 8% to 12%.",
    stop: "Close if adverse move reaches 15%",
    status: "live-desk",
    note: "Current Hexvi2 rule set.",
  },
  {
    id: "pxl-v1",
    name: "Ladder 1.5 to 12",
    family: "mfi_ema20",
    timeframe: "5m",
    market: "Crypto futures",
    entry: "mfi_ema20 with stack filters off.",
    exit: "Price ladder from 1.5% to 12%, plus EMA20 exit.",
    stop: "Close if adverse move reaches 12%",
    status: "live-desk",
    note: "Current Hexvi3 rule set.",
  },
  {
    id: "scalp-3step",
    name: "Scalping 3-step",
    family: "scalping_3step",
    timeframe: "3m",
    market: "Crypto futures",
    entry: "Three-step scalp structure on the 3m chart.",
    exit: "Hexvi2-style exits, take-profit off.",
    stop: "No ATR stop",
    status: "archived",
    note: "Last Hexvi main-bot setup. The process is stopped.",
  },
];

export const SYMBOLS = ["BTCUSDT", "ETHUSDT", "SOLUSDT", "BNBUSDT", "XRPUSDT"] as const;
export type SymbolId = (typeof SYMBOLS)[number];

export function isSymbol(value: string): value is SymbolId {
  return (SYMBOLS as readonly string[]).includes(value);
}

export function strategyById(id: string): Strategy | undefined {
  return STRATEGIES.find((item) => item.id === id);
}
