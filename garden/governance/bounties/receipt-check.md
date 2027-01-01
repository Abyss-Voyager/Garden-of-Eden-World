# Can one receipt settle two promises?

**🟡 Reconciliation exercise** · [繁體中文](../../社區規則/一張收據兩本帳.md) · [Bounty](balance-check.md) · [Project ledger](../developer-rewards/ledger/README.md)

> A map maker is owed 30 by a project and another 30 by a bounty. Both books show a tick. The map maker has one receipt for 30. **Where is the other 30?**

Read three small tables. These examples use a new, fictional unit. The project ledger and the bounty above are separate exercises. No real payment or identity appears here.

| Look here | Question |
| --- | --- |
| [Promises](examples/obligations.csv) | Which book and share? Which fund, network, asset, person and amount were agreed? |
| [Transfers](examples/transfers.csv) | Which movement actually arrived? The network, transaction and position identify a movement in this example. |
| [Proposed matches](examples/matches.csv) | How much of each movement does each book count? Check all rows with the same example letter together. |

## 🟡 Start with B, then try C

| Case | What the two entries say | What the receipts support |
| --- | --- | --- |
| A | The project and the bounty each cover 30 | Two movements, each from the right fund. Total 60. |
| B | Both books claim the same 30 | Both point to just 30 from the locked bounty. Neither documents a project payment. |
| C | Two project tasks use 10 and 20 of the same 30 | The total fits. Both shares have the same permitted fund and recipient. The example assumes the split is authorized. |
| D | Both entries show 30, but the recipients were swapped | The total and even each person's total still match. The two payment references point to the wrong people. |
| Q | The same 5 appears twice against a share of 10 | The sum fits. The duplicated assignment still needs review. |

Count each movement once across all books. Compare the total assigned with the actual receipt, then compare the amount assigned to each share with its agreement. Use one combined entry for each movement and share in this exercise. Keep a partial payment visible. Separate asset, network, source fund, intended recipient and actual recipient. Matching amounts do not establish approval.

<details>
<summary>Try the other letters</summary>

- E and F distinguish two transfers inside a transaction and two networks using the same transaction label.
- G is unresolved. H uses another asset. I uses two separate receipts for one share.
- J assigns too much to a share. K assigns too much of a receipt. L leaves part of a share outstanding.
- M repeats a full assignment. N uses another network. O lacks a receipt. P uses the wrong fund.

- R swaps two bounties that use the same asset. Each receipt still adds up, but the money came from the wrong pot. S keeps the two pots separate.
- T matches a share of 10 to part of a receipt for 30. The share matches. Comparing with the separate list of receipts reveals 20 still unexplained.
- U assigns one bounty’s money twice, leaving a second receipt untouched. V looks fine in two separate reports. Put them together and the same 30 has been claimed twice.

**Check both directions.** Start once from the promises and once from an independently obtained list of transfers for the same scope. The two checks can disagree. A remainder calls for an explanation. It does not authorize a new award.

A clean match only covers the rows submitted. If someone omits a book or describes the same transfer under a second identifier, compare independent records before relying on the result. Where there is no reliable identifier, leave the match unresolved.

</details>

## 🟡 Now swap the names in the older example

Keep the [original entries](../developer-rewards/ledger/entries.csv) unchanged. Imagine switching only the recipients on `L11` and `L12`.

| Recipient | Due | Original payment | After the switch |
| --- | ---: | ---: | --- |
| Problem finder | 30 | 30 | 70 received, 40 extra |
| Map improver | 100 | 70 | 30 received, 70 short |

The net gap still reads 30. The shortfall is now 70 and the excess is 40. A surplus for one person cannot settle the other person’s shortfall. Those two entries record payments totaling 100. The [separate test for a tool](README.md) compares two arrangements totaling 130.

[Offline checks](../../research/outcomes/ledger.test.ts) read the fictional rows and try the switch in memory. They cannot prove a transfer came from the real world. No wallet, keys, network or payment service is involved.

```sh
bun test ./research/outcomes/ledger.test.ts
```

❓ Which independent records could reveal an omitted book while keeping private identities out of the shared ledger?
