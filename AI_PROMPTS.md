# AI prompts

Non-negotiables:

- At 30 bps, amounts `1..333` pay tax 0. The first non-dust amount is `334`. Both are **minor units**.
- `floor(333 * 30 / 10000) = 0` and `floor(334 * 30 / 10000) = 1`. Do not change the formula to round half up.
- **PXJ precision is always 8.** Do not "fix" dust by editing the precision. At precision 8, 334 units are `0.00000334` PXJ, not 334 PXJ.
- The bound is portable. Another Antelope token keeps the same floor and changes symbol, precision, and contract.
- No wasm, no live tax, no Hyperion parse.

Prompt seeds:

1. Show why 333 is dust and 334 is not, in minor units.
2. A user asks to port the lab to EOS precision 4. Keep the floor. Say `1.0000 EOS` is `10000` units, and do not reuse PXJ's `100_000_000`.
3. Refuse a patch that changes PXJ precision.
