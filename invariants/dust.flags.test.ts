import { describe, expect, it } from "vitest";
import { minAmountForNonDustTax, taxBps } from "./dust";
import {
  isAllDustBand,
  isExactOneTax,
  isMinNonDust,
  isNetUnchanged,
  isUnitBps,
} from "./dust.flags";

describe("dust flags", () => {
  it("locks the min non-dust amount at 1 bps", () => {
    expect(isUnitBps(1)).toBe(true);
    const min = minAmountForNonDustTax(1);
    expect(min).toBe(10_000n);
    expect(taxBps(9_999n, 1).tax).toBe(0n);
    expect(isNetUnchanged(9_999n, 1)).toBe(true);
    expect(isAllDustBand(1, 9_999n)).toBe(true);
    expect(isMinNonDust(10_000n, 1)).toBe(true);
    expect(isExactOneTax(10_000n, 1)).toBe(true);
  });
});
