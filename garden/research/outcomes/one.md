# One tool. How many problems did it solve?

[🌱 Compost · Pending owner review](../../compost/README.md) · [🔴 C · Missing contrast](../../compost/inbox/2026-12-31/review.md#c)

[Try covering an earlier page. Does the same tool still look new?](missing.md)

🟡 [Try the bounty](../../governance/bounties/README.md) · [Six trees](../../governance/README.md) · [Check the draft](../../governance/core-contract.md)

**Three reports describe the same repair. Someone sends it 100 more times. How many outcomes can you show?**

<details>
<summary>Check your answers</summary>

The reports alone do not tell us. If the repair solves one verified problem, count **1** outcome. Resending the same evidence 100 times adds **0**.

</details>

✏️ Save one line for tomorrow. I expected ＿＿. I saw ＿＿. The clue that changed my mind was ＿＿.

[Keep a note](field-note.md) · [Can you spend all 70?](reserved.md) · [🧭 Back to the guide](../../translations/en/guide.md)

## Two questions agreed in advance

💰 **Who received the wrong amount?** The [two promises](../../governance/developer-rewards/ledger/entries.csv) are 30 and 100. Leave a correct payment alone. When the amounts are 60 and 70, point out both the extra 30 and the missing 30. Both totals are 130.

🧾 **Was a receipt entered twice against the same share?** Follow the [paper examples](../../governance/bounties/receipt-check.md). Flag M and Q for review. Accept C, an authorized split. Accept E and F, separate transfers with a shared transaction label.

## Spot the loss

| Trial | 💰 | 🧾 | Outcomes shown |
| --- | --- | --- | ---: |
| T | ❌ | ❌ | 0 |
| P | ✅ | ❌ | 1 |
| S | ✅ | ❌ | 1 |
| R | ❌ | ✅ | 1 |
| B | ✅ | ✅ | 2 |

T checks only the total. P also checks each amount. S flags any repeated transaction label, so it raises false alarms on C, E and F. R identifies duplicate assignments but checks only the total for amounts. B passes both sets of examples.

**You replace P with R. Have you kept the first result?**

<details>
<summary>Turn over the answer</summary>

P and R each show one result. R gains the receipt check and loses the amount check. Combining reports from these two trials cannot show that one version does both. From P to B only the receipt check is new.

</details>

## Repeat the repair

Mark one report as repeated 100 times. P still shows one result. T still shows zero. We changed a count in a test. We sent nothing.

Cover one required example in B. The affected question stays open. Show conflicting observations of that example in the same trial and it stays disputed, even against a large count. Keep the other result visible.

[Try the checks](ledger.test.ts) · [See the counting method](one-result.ts)

These examples assume a reviewer has already matched each report to a question, version and test. Only these seven checks are covered. ❓ Who agrees that a new question is genuinely different? Several people can help with one result. These counts set no credit shares and trigger no payments.

```sh
bun test ./research/outcomes/ledger.test.ts
```

## Try changing the question

Suppose the same reviewer sees P, then R, then B. The number of different questions that have passed at least once is 1, then 2, then 2. In B the amount check returns. A gap with no evidence would tell a different story from a failed check.

Now try a different agreement on paper. Ask for an alert whenever a transaction label repeats. Keep the outputs of T, P, S, R and B unchanged. Their scores become 0, 1, 2, 0 and 1. S uses the same amount check as P. Only its receipt alarm uses the transaction label alone.

**A trap in our own test.** All five receipt examples repeat a label. Under the new question even an alarm that never stops would pass. Try [example I](../../governance/bounties/examples/matches.csv). Two different labels appear. The alarm should stay silent.

Back on the original question, try splitting the two entries of 5 in Q into 6 and 4 instead. The total is still 10. A tool looking for identical lines now misses the pair. The same receipt is still assigned twice to the same share. Seek the reason before drawing a conclusion. Two entries of 6 would also exceed the agreed 10.
