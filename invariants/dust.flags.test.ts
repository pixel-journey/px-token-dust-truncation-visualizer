import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { minAmountForNonDustTax, taxBps } from "./dust.ts";
import {
  isAllDustBand,
  isExactOneTax,
  isMinNonDust,
  isNetUnchanged,
  isUnitBps,
} from "./dust.flags.ts";

describe("dust flags", () => {
  it("locks the min non-dust amount at 1 bps", () => {
    assert.equal(isUnitBps(1), true);
    const min = minAmountForNonDustTax(1);
    assert.equal(min, 10_000n);
    assert.equal(taxBps(9_999n, 1).tax, 0n);
    assert.equal(isNetUnchanged(9_999n, 1), true);
    assert.equal(isAllDustBand(1, 9_999n), true);
    assert.equal(isMinNonDust(10_000n, 1), true);
    assert.equal(isExactOneTax(10_000n, 1), true);
  });
});
