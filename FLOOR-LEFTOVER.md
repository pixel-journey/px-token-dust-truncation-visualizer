# Three equal floors do not empty the pool

Pool `100`. Three holders, one share each. Total shares `3`.

Each holder is owed `floor(100 * 1 / 3) = 33`. Paid in total: `99`. Left in the pool: `1`.

`floorRemainder(100n, [1n, 1n, 1n])` returns `{ paid: 99n, leftover: 1n }`. The leftover is not a fourth claim. It is the part integer division refused to pay.

A tax has the same shape. `taxBps(333n, 30)` is tax `0` and net `333`. `taxBps(334n, 30)` is tax `1` and net `333`. In both calls, tax plus net is the amount you started with. Dust is a zero tax, not a missing unit.

`10000 / 30` is `333` with a remainder. The smallest amount that pays any tax at 30 bps is the ceil, `334`. Using the truncated quotient as the threshold is how a transfer that should have been taxed slips through.

This is not a deployed token. A jurisdiction, a contract, and a live balance are different labs.
