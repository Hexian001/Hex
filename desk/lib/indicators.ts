export type Candle = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

export function ema(values: number[], period: number): number[] {
  if (values.length === 0) return [];
  const k = 2 / (period + 1);
  const out: number[] = [];
  let prev = values[0];
  for (const value of values) {
    prev = value * k + prev * (1 - k);
    out.push(prev);
  }
  return out;
}

export function mfi(candles: Candle[], period = 14): Array<number | null> {
  const typical = candles.map((c) => (c.high + c.low + c.close) / 3);
  const flow = typical.map((price, i) => price * candles[i].volume);
  const out: Array<number | null> = candles.map(() => null);
  for (let i = period; i < candles.length; i += 1) {
    let pos = 0;
    let neg = 0;
    for (let j = i - period + 1; j <= i; j += 1) {
      if (typical[j] > typical[j - 1]) pos += flow[j];
      else if (typical[j] < typical[j - 1]) neg += flow[j];
    }
    if (neg === 0) out[i] = 100;
    else out[i] = 100 - 100 / (1 + pos / neg);
  }
  return out;
}

export function atr(candles: Candle[], period = 14): Array<number | null> {
  const out: Array<number | null> = candles.map(() => null);
  if (candles.length < 2) return out;
  const ranges: number[] = [candles[0].high - candles[0].low];
  for (let i = 1; i < candles.length; i += 1) {
    const prev = candles[i - 1].close;
    ranges.push(
      Math.max(
        candles[i].high - candles[i].low,
        Math.abs(candles[i].high - prev),
        Math.abs(candles[i].low - prev),
      ),
    );
  }
  let sum = 0;
  for (let i = 0; i < ranges.length; i += 1) {
    sum += ranges[i];
    if (i === period - 1) out[i] = sum / period;
    if (i >= period) {
      const prev = out[i - 1] ?? 0;
      out[i] = (prev * (period - 1) + ranges[i]) / period;
    }
  }
  return out;
}
