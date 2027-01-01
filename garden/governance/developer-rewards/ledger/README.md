# 🪄 A ruler’s mercy begins with opening the books

[繁體中文](帳本.md) · [Browse the entries](entries.csv) · [Try the workbook in Traditional Chinese](../伊甸園項目帳本.xlsx) · [Developer rewards draft](../README.md)

[Can one receipt settle two promises?](../../bounties/receipt-check.md) · Searching by share ID alone cannot catch a wrong payee.

The ruler holds the wallet and is willing to let everyone see where the money went. The amount the ruler took and the amount a contributor is still waiting for sit on the same page.

**🟡 Worked example · Newcomer map · November 2026** · Fictional units. Opening balance of zero.

| Received | Spent | Wallet balance | Still owed to contributors |
| ---: | ---: | ---: | ---: |
| **1,000** | **400** | **600** | **30** |

## Where did the 1,000 go?

A sponsor sent 600 (L01) and maintenance work brought in 400 (L08). A further pledge of 300 (L02) has yet to arrive.

| Destination | Amount | Entry |
| --- | ---: | --- |
| 🍎 The two people who found the problem and improved the map | 30 + 70 | L11, L12 |
| 🪄 Ruler | 40 | L16 |
| 🌳 Commons | 120 | L14 |
| 🛠️ Tests for the next release | 50 | L13 |
| Testing service and payment fee | 80 + 10 | L07, L09 |
| Still in the wallet | **600** | Profit remains unknown |

## How can the wallet balance while someone is still owed 30?

Open the [entries](entries.csv) and type `A16` into the [search box above the table](https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files#searching-data). Two rows remain. One records the agreement and the other records the payment.

| Contribution | Agreed share | Recorded payment | Outstanding |
| --- | ---: | ---: | ---: |
| Found the problem | 30 (A15) | 30 (L11) | 0 |
| Improved the map | 100 (A16) | 70 (L12) | **30** |

The ledger leaves the reason for the difference open. The 120 sent to the commons cannot cover the missing 30. If the ruler shares money they could have kept, record that gift separately. The example records zero such gifts this month.

**Who benefited from the commons?** L15 shows that a trial team used one set of shared materials. The evidence does not establish that the 120 in L14 paid for those materials.

## 🟡 Where a blockchain could help

Imagine checking the same payment of 70 in L12 from three perspectives.

| Who checks? | What can they verify? |
| --- | --- |
| 📖 A reader | A16 records the agreement to pay 100 for improving the map. L12 records a payment of 70 against it. |
| 🔗 A network observer | For an on-chain payment, use the network and transaction ID to check the [transfer status](https://ethereum.org/developers/docs/data-and-analytics/block-explorers/), asset, amount and receiving address. Identify the specific transfer if the transaction contains several. |
| 🙋 The recipient | Independently confirm that the 70 belongs to this agreement or report a discrepancy. Leave confirmation pending until they respond. |

Count the payment once across all three records. An off-chain payment can be checked against a receipt. A transfer alone cannot establish fairness or reveal all unreported income.

🟡 For a future public view, start with totals and references cleared for disclosure. Keep personal data, raw receipts and identity mappings outside the repository. Append corrections that point back to the original entries.

❓ Which details can everyone see? Which should only the parties check?

This page and the table summarize 19 fictional entries from workbook 0.2. Editing a downloaded copy does not update this page. No wallet is connected, no blockchain records were written and no payments were made.
