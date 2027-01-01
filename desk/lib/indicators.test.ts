import assert from "node:assert/strict";
import test from "node:test";
import { ema, mfi, type Candle } from "./indicators";
import { readSignal } from "./signal";
import { strategyById } from "./strategies";

test("ema tracks a rising series", () => {
  const values = ema([1, 2, 3, 4, 5], 3);
  assert.equal(values.length, 5);
  assert.ok(values[4] > values[0]);
});

test("mfi stays inside 0 and 100", () => {
  const candles: Candle[] = Array.from({ length: 40 }, (_, i) => ({
    time: i,
    open: 100 + i,
    high: 101 + i,
    low: 99 + i,
    close: 100.5 + i,
    volume: 10 + i,
  }));
  const values = mfi(candles, 14).filter((value) => value != null);
  assert.ok(values.length > 0);
  assert.ok(values.every((value) => value >= 0 && value <= 100));
});

test("nostop playbook stays flat without a cross", () => {
  const strategy = strategyById("nostop-2");
  assert.ok(strategy);
  const candles: Candle[] = Array.from({ length: 220 }, (_, i) => ({
    time: i,
    open: 100,
    high: 101,
    low: 99,
    close: 100,
    volume: 20,
  }));
  const signal = readSignal(strategy, candles);
  assert.equal(signal.side, "flat");
});
