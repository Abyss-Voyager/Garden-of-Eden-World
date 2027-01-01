# What did we promise?

**🟡 Two paper exercises** · [繁體中文](../../社區規則/當初答應多少.md) · [Core draft](../core-contract.md) · [Eight endings](balance-check.md)

## The book says 5. The receipt says 5.

Open the [original row](../../research/conditions/eight.csv#L8) for `S4`. Cover the amount due. The receipt says 5 arrived. The book assigns 5 to this job. Is it paid in full?

| What the earlier version says | Due in the copy | Received and assigned | Gap in the copy | Gap against the earlier version |
| ---: | ---: | ---: | ---: | ---: |
| 10 | 10 | 5 | 5 | 5 |
| 10 | 5 | 5 | 0 | 5 |

The last row changes one cell. The receipt still matches the payment. The promise has changed.

[Thirteen earlier shares](../../research/conditions/agreed-shares.csv) come from the eight examples in that saved version. The [comparison](../../research/conditions/receipts.test.ts) checks the original list, including shares omitted from both later sheets. It can also detect when someone changes the payee or the source in both copies. The old table was already a worked example. A copy of its first six columns cannot show that anyone agreed, that money moved, or that a change was authorized.

## The box has 30. Who can claim it?

Start a separate exercise with a pool of 100. Pick one letter. Follow the same order number across the [instructions](examples/orders.csv), [movements](examples/movements.csv) and [status in that case](examples/snapshots.csv). Check the resulting row in the [summary](settlement-examples.csv). Always read the status before treating a movement as received.

| Case | Held | Delivery uncertain | Confirmed for the solver | What else matters? |
| --- | ---: | ---: | ---: | --- |
| B | 30 | 0 | 70 | There is no record of sending the last 30. |
| C | 0 | 30 | 70 | We still need a delivery record. |
| D | 30 | 0 | 70 | The last attempt failed. The 30 is accounted for here again. |
| F | 30 | 0 | 70 | The earlier decision was overturned. The original receipt stands. |

B, D and F have the same totals. Only the [case history](balance-check.md) says which decision changed. Leaving the last movement out of a completed case can also produce the numbers for B.

The [paper check](../../research/outcomes/box.test.ts) covers all eight cases. It compares the terms version, network, asset, source, destination, amount, authority and movement identifier. For refunds it traces 80 and 20 back to their own deposits. In this example the pool alone pays. Another component may read that payment without paying again.

## What is still missing?

Both exercises use fictional records made together. The new table describes possible instructions. It contains no signatures or proof of consent. A real comparison would need the original agreement saved before work, its revisions and approvals, a dated review of the outcome and eligibility, and a separate record of all movements in the same scope. Keep private records out of Git.

❓ If two versions disagree, who can show which one applied on that date? While the answer is missing, what help can the person waiting still use? [Try the commons exercise.](../../trees/economics/access.md)

## 🟡 Two clocks and two stops

**When did the evidence change?** Try placing the same receipt on either side of a review. Each line ends with 100 received.

| Order of events | What the receipt proves | What the review changes |
| --- | --- | --- |
| 70 arrived, then 30, then the result was overturned | 100 arrived | The decision changed later. Keep both dates. |
| 70 arrived, the result was overturned, then 30 arrived | 100 arrived | The last 30 was sent despite the changed decision in this example. Keep that receipt too. |

This assumes the payment and receipt happened at the same step. If only the receipt arrived late, we need the times of authorization and dispatch before reaching the same conclusion. A later challenge cannot tell us what the sender knew earlier.

**Where did the money stop?** A supporter sends 20 to an intermediary. The intermediary sends 20 to the pool. Only the pool arrival adds to the original 80. The pool now has 100. To credit the supporter we also need evidence connecting the two movements. Matching amounts alone cannot provide that link.

| What the pool actually saw | Total received by the pool | What to check |
| --- | ---: | --- |
| No confirmed arrival after the first 80 | 80 | Did the intermediary send it? |
| Two copies of the same confirmed arrival of 20 | 100 | Count the movement once. |
| Two distinct confirmed arrivals of 20 | 120 | Keep both. How much relates to this agreement? |

The [additional checks](../../research/outcomes/box.test.ts) compare fictional review histories, one-use permits and the original 100 limit with the cash records. They flag a proposed payment against an overturned decision and a repeated permit. They compare the two legs of the transfer separately. These exercises assume a single pool, one share and no fees. They cannot verify the origin of a record, show the behavior of a real service, or decide how to treat an extra deposit.
