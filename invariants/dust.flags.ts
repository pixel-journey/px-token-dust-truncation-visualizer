/**
 * Extra dust flags on top of the floor tax engine.
 * Not a live tax claim.
 */

import {
  isTaxDust,
  minAmountForNonDustTax,
  taxBps,
} from "./dust.ts";

/** True when tax is exactly 1 unit at this amount and bps. */
export function isExactOneTax(amount: bigint, bps: number): boolean {
  return taxBps(amount, bps).tax === 1n;
}

/** True when amount is the smallest that yields any positive tax. */
export function isMinNonDust(amount: bigint, bps: number): boolean {
  const min = minAmountForNonDustTax(bps);
  return min !== null && amount === min && !isTaxDust(amount, bps);
}

/** True when every amount in [1..limit] is still tax dust. */
export function isAllDustBand(bps: number, limit: bigint): boolean {
  if (limit <= 0n) return true;
  for (let a = 1n; a <= limit; a++) {
    if (!isTaxDust(a, bps)) return false;
  }
  return true;
}

/** True when bps is 1 (0.01%) — classic dust-friendly rate for small amounts. */
export function isUnitBps(bps: number): boolean {
  return bps === 1;
}

/** Net after tax equals the input only when tax is zero. */
export function isNetUnchanged(amount: bigint, bps: number): boolean {
  const row = taxBps(amount, bps);
  return row.tax === 0n && row.net === amount;
}
