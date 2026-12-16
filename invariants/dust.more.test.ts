import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { floorRemainder, taxBps } from "./dust.ts";

describe("the leftover of equal floors", () => {
  it("three holders of one share each leave 1 of a 100 pool", () => {
    const row = floorRemainder(100n, [1n, 1n, 1n]);
    assert.equal(row.paid, 99n);
    assert.equal(row.leftover, 1n);
  });

  it("tax plus net is the amount, including the dust case", () => {
    const dust = taxBps(333n, 30);
    assert.equal(dust.tax + dust.net, 333n);
    const pays = taxBps(334n, 30);
    assert.equal(pays.tax + pays.net, 334n);
  });
});
