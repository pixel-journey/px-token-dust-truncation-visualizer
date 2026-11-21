# Sources

| Source | Use |
| --- | --- |
| [eosio.token](https://github.com/eosio/eosio.contracts) | Integer asset amounts |
| [docs.wax.io](https://docs.wax.io/) | Token patterns |
| [docs.eosnetwork.com](https://docs.eosnetwork.com/) | Asset type |

**At 30 bps**, amounts `1..333` pay tax **0**. First non-dust amount is **334**. Dust is a positive input that floors to a zero fee or reward — not amount 0, and not a 100% tax.

**PXJ precision is always 8** in this org; do not "fix" dust by changing precision.

## Related labs

| Lab | Topic |
| --- | --- |
| [transfer tax](https://github.com/pixel-journey/px-token-transfer-tax-burn-treasury) | Wallet tax split |
| [dex tax](https://github.com/pixel-journey/px-token-dex-differentiated-tax) | Exact pool delivery |
| [fee splitter](https://github.com/pixel-journey/px-treasury-incoming-fee-splitter) | Last-leg remainder |
| [masterchef](https://github.com/pixel-journey/px-stake-nft-custodial-masterchef) | Acc-per-share floors |
| `px-contract-examples-vault` (private index; not this public course) | Curriculum + formulas |

## Units, and other chains

`334` is a **minor-unit** amount, not 334 whole tokens. At PXJ precision 8, 334 units are `0.00000334` PXJ. `floor(333 * 30 / 10000)` is 0 and `floor(334 * 30 / 10000)` is 1, so the bound does not depend on precision. The same floor applies to an EOS or Telos token. What changes is `stat` precision and the contract account, not this cutoff.

Do not "fix" a zero fee by switching PXJ to 4 decimals. **PXJ precision is always 8** in this org.

