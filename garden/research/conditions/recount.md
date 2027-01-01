# Is the payment right, and is the balance zero?

[🌱 Compost · Pending owner review](../../compost/README.md) · [🟠 D · Selected cases only](../../compost/inbox/2026-12-31/review.md#d)

**🟡 Recheck the examples** · [繁體中文](重算.md) · [Main study](README.md) · [Sources](sources.md)

An installment of 5 arrives against a promise of 10. The right person received the right installment. The outstanding balance is still 5. Which question is the reviewer answering?

## Cover all but one column

In [eight small examples](eight.csv), cover everything except the case and transaction columns. Within each case flag a repeated transaction label, even if its two rows refer to different movements. Open the rest of the table before judging that shortcut. Each case is separate and uses one network and unit. The two assignments in S1 are authorized. A repeated receipt amount describes the same movement when both the transaction and position agree.

| Example | What happened? | Repeated label? |
| --- | --- | --- |
| S1 | One recipient, authorized split of 30 into 10 and 20 | Yes |
| S2 | Two movements in one transaction | Yes |
| S3 | Two independent payments | No |
| S4 | First 5 of 10 received | No |
| S5 | Two books each use the full 30 | Yes |
| S6 | The identical assignment of 5 appears twice | Yes |
| S7 | Recipients swapped under two labels | No |
| S8 | Wrong fund | No |

| Question asked | False alarms among acceptable cases | Missed cases among those needing review |
| --- | ---: | ---: |
| S1–S8 · Is this installment recorded correctly? | 2/4 | 2/4 |
| Same records · Does the share still need attention, including underpayment? | 2/3 | 3/5 |
| [Earlier A–V](../../governance/bounties/examples/matches.csv) · Use the existing match flags | 3/7 | 8/15 |

Only S4 changes categories in the first two rows. The [older test](../outcomes/ledger.test.ts) treats an incomplete share in L as open. D has swapped recipients under one label, while S7 uses two. T passes the match check but still has 20 unused on a receipt. Check those balances separately. These examples were handpicked. Their fractions do not estimate real error rates.

## What the numbers can establish

| Check | Result | Limit |
| --- | --- | --- |
| Same 100 plots, three tests, each passes 95 | All three pass on 85 to 95 plots. At most 15 different plots fail. | A list of failed plots distinguishes the cases. |
| [1957 treaty, art. 148(2)](https://eur-lex.europa.eu/legal-content/FR/TXT/PDF/?uri=CELEX%3A11957E%2FTXT#page=126) | With weights 2, 4, 4, 4, 1, 2 and a threshold of 12, the single vote is decisive in 0 of 720 orders. Also requiring four members changes this to 12 of 720. | These are historical voting conditions. |
| [India, table 6](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=54) | All 35 reported minima match. Regularity is lowest in 6 rows, quality in 19 and quantity in 10, with no ties. | Includes the national row. [The measurements](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=52) cannot identify households passing all three. |
| [Optimism, 303 proposals](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) | With zero package connections, 37 positive and 210 zero. With links, 46 positive and 10 zero. Total 500,000.04 against a [budget of 500,000](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml). | No receipts. The 0.04 difference is unexplained. |
| [Bounty labels](https://raw.githubusercontent.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv) | 1,508 + 1,308 = 2,816 distinct IDs. Add [692 from figure 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6) to get 3,508. | [Table 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5) gives 3,509. Neither the cause nor the missing identity follows from that difference. |

<details>
<summary>Reproduce the counts</summary>

Run from the repository root with Bun. The first command uses local examples. The second checks pinned copies of the two Optimism files and the issue table before reading them as data. It does not run fetched code.

```sh
bun test ./research/conditions ./research/outcomes/ledger.test.ts
bun run research/conditions/recount.ts --fetch
```

For the water table, save the linked national report as `report.pdf` and use Poppler's text reader. Read PDF page 54, printed page 38. The [reader](recount.ts) checks the four numeric columns in their original order. Check the source if the layout differs.

```sh
pdftotext -f 54 -l 54 -layout report.pdf - | bun run research/conditions/recount.ts --table6
```

</details>

❓ Where else could a correct step leave the original promise unfinished?

## Check the receipt before calling a balance unpaid

🟡 In both examples the promise is 10 and the ledger assigns 5. Compare a second sheet.

| Confirmed receipt | Promise minus assigned | Receipt minus assigned |
| ---: | ---: | ---: |
| 5 | 5 | 0 |
| 10 | 5 | 5 |

The ledger shows the same gap. In the second example another transfer of 5 would bring receipts to 15. Ask which claim the unused 5 belongs to. A partial entry alone cannot tell us how much to send.

The [second sheet](receipts.csv) names a movement, confirmation status and permitted uses for each of the eight examples. The [checks](receipts.test.ts) compare the sheets, then vary one fact. In S6, counting both identical rows gives zero residuals but keeps the duplication warning. Counting one of them leaves 5 on each side. The two readings leave a question for review. Neither authorizes payment.

A separate comparison of the earlier A–V cases leaves G and O undecided because confirmation or the receipt is missing. If L counts as an acceptable installment, the same shortcut produces 3 false alarms among 8 acceptable cases and misses 5 of 12 cases needing review. Both tables here are fictional and come from the same author. Removing a row from both can hide it altogether. In a real review, the record of what arrived would have to come from a separate source covering the same scope.

[Check one more column.](cross-check.md) Could one missing issue account for both totals? Can different lists produce the same display? Did the same household meet every condition?
