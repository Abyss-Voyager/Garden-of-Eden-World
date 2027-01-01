# Twelve fruits and a name we might lose

**🟡 Paper exercise** · [繁體中文](十二顆果實.md) · [Read the preface](../../translations/en/preface.md) · [Math](../../translations/en/mathematics.md) · [Economy](../../translations/en/economy.md)

🟡 [What if we saw only the full harvest?](evidence.md) Keep untried combinations open.

> Ten years from now we can still point to the repair. Can we find the person who made it?

## Start with the water

Everyone in this first example has a card. Three people plant, pipe water and carry water. Planting is always necessary. The question is what each combination could produce. Use the same 12 fruits for each alternative.

| Water available after planting | Plant | Pipe | Carry |
| --- | ---: | ---: | ---: |
| Only the pipe works | 6 | 6 | 0 |
| Either method can supply the whole orchard | 8 | 2 | 2 |
| Both methods are needed for any fruit | 4 | 4 | 4 |
| The pipe is sufficient. Carrying water alone can support 6 fruits. | 7 | 4 | 1 |

We tried each of the six possible orders of the actions and averaged what each action added. In the last row, carrying water adds 6 in only one order. Plant first, carry second, pipe last. The average for carrying is 1. This [Shapley exercise](../../translations/en/mathematics.md) assumes the alternatives really work. Neither an extra account nor a larger computing bill demonstrates another workable alternative.

❓ The backup gets 2 in the second row. Planting and piping could produce all 12 together. Can that pair also take the whole harvest elsewhere? Producing the fruit and having rights to claim it are separate questions.

## Now use two different plots

On one plot, rain and planting produce 4 fruits. Only planting gets credit there. On the other, planting and piping together produce 8 and split them equally. The carried water all leaks away. These two distinct plots can be added. Across both plots the shares are 8 for planting, 4 for piping and 0 for carrying.

| Which facts can be verified? | Personal shares | Commons | Card status unknown | Attribution unknown |
| --- | ---: | ---: | ---: | ---: |
| Both plots attributed, both eligible | 12 | 0 | 0 | 0 |
| Pipe contributor confirmed without a card | 8 | 4 | 0 | 0 |
| Pipe contributor identified, card status unknown | 8 | 0 | 4 | 0 |
| Only the rain plot can be attributed | 4 | 0 | 0 | 8 |

The planter on the rain plot has a verified card in every row. Each row totals 12. **These are proposed destinations.** If the people received 8 while the 4 for the commons are in transit, the share assigned to the commons is 4, the amount confirmed received is 0 and the transfer awaiting confirmation is 4. Count the fruit once. Compare [three deliveries](fruit-receipts.csv). If the other 4 go to the planter instead, the total is still 12. The planter gets 4 extra and the commons is short by 4. [Follow the receipt](../../governance/bounties/receipt-check.md).

## Ten years later

| What survives? | What can still be shown? |
| --- | --- |
| A dated test and a reference to a particular revision | What the repair did in those conditions. Recheck later use separately. |
| Only the action name and a statement that no card was held | We might find the work. We cannot identify the person from this alone or say they chose anonymity. |
| A later claim of authorship | Record it as a claim. Check what independent evidence exists and what the contributor wants disclosed. |

The Garden treats a confirmed cardless share as a contribution to the commons. This describes the destination of the share. An intention to waive recognition needs separate evidence. A missing account or a lost wallet leaves questions open. A later claim does not automatically take an earlier share back out of the commons.

🟡 Try keeping a public reference to the work and its test, with no personal contact details or private receipts. If attribution cannot be established, say so. If disclosure would identify someone who wanted privacy, leave the link out of the public view. A preserved reference cannot guarantee that the underlying evidence will still be available.

❓ What could let someone return voluntarily in ten years, demonstrate their part and stay off a public leaderboard? Who, if anyone, should keep the necessary evidence?

[Reproduce the arithmetic](harvest.test.ts) · [What counts as an outcome?](README.md)

```sh
bun test ./research/outcomes/harvest.test.ts
```
