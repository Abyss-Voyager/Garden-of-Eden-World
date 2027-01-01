# Bounties and uses for the governance token

**Discussion draft 0.1** · [繁體中文](../../社區規則/懸賞機制與治理代幣草案.md) · [Six-tree governance](../README.md) · [Developer rewards](../developer-rewards/README.md) · [Sample ledger](../developer-rewards/ledger/README.md)

🟡 AI proposal or fictional example · ❓ Open question. This draft issues no tokens, deploys no contracts and authorizes no payments.

[How Drips Wave, Drips, EAS, Allo and UMA could work together](integrations.md) · Includes signature and payment checks.

[Core contract](../core-contract.md) · Try the last payment and the alternative refund.

> **I can put my own governance tokens behind a problem I cannot solve. If you solve it, you can offer those tokens on your next question.**

## 🎯 What counts as solving a problem?

The community first discusses the acceptance criteria, how to measure value and how to allocate rewards in the open. **A hundred pushes that produce one verifiable outcome earn one entry in the contribution record.** Activity alone earns no tokens. Solvers manage their own compute costs. Spending more or less leaves their credit unchanged.

🟡 Take two agreed shares from the [sample ledger](../developer-rewards/ledger/README.md). Change the payments in a copy to test whether a tool can spot a mistake.

| Test | Problem finder due 30 | Map improver due 100 | What should the tool report? |
| --- | ---: | ---: | --- |
| Correct payments | Received 30 | Received 100 | Total 130. Both received their share. |
| Misallocated payments | Received 60 | Received 70 | Total 130 again. One received 30 too much and the other is still owed 30. |

Checking the total misses the second case. The tool should identify both discrepancies and leave the first case unflagged. Three issues describing this same fix still lead to one outcome. A separate claim that the tool can detect a payment recorded twice needs its own test.

## 🟡 How a bounty works

| Stage | What happens to the tokens and evidence? |
| --- | --- |
| 📣 Post | Open a GitHub issue with the problem, acceptance examples, the version of the rules, deadline and reward. The requester locks their own tokens. Others can add to the bounty. Record each deposit separately. |
| 🧩 Try | Anyone can take up the challenge. Submit a before-and-after comparison, reproducible evidence and a record of each person's work. Solvers need not fund the requester's bounty. |
| 🔬 Review | Retest under the terms published when work began. Check the outcome, look for duplicate claims, identify contributors and check shares and eligibility. Anyone can submit a counterexample. Merging code alone releases no tokens. |
| ⚖️ Dispute | Preserve conflicting evidence and hold the affected amount during review. A deadline cannot trigger a refund while a claim is pending. |
| 🍎 Accept | Divide the locked bounty according to contribution. People who solved one problem together share that bounty. Track the amount due, paid and outstanding for each person. Pay only the remaining balance on a follow-up payment. |
| 🔓 Expire | If the deadline passes without an accepted result, pending review or open dispute, return unused deposits to their respective funders. |

**Locked tokens** still exist and await review, release or return. **Burned tokens** leave circulation. Paying the bounty transfers existing tokens from funders to solvers without minting another reward for the same work.

An individual reward requires a soulbound identity card (SBT). A share confirmed to belong to a contributor without a card goes to the [commons](../../trees/economics/public-goods.md). Even the ruler cannot withdraw from the commons. 🟡 Keep unresolved eligibility pending. Track payments, recognition and shared resources separately.

## 🪙 What else could the governance token do?

The idea for the governance token grew out of the commons. Early contributors could earn tokens for verified outcomes before a sponsor arrives. Each person decides whether to keep them. If tokens change hands, the original contributor keeps their record of work. A token may have no buyer. Project revenue does not guarantee an individual payout.

| 🟡 Use | What could we try? |
| --- | --- |
| Bounties | Put tokens behind a problem or join others backing the same question. |
| Scientific review | Commission a replication, a test of a dataset's value or a search for counterexamples. Disproving a claim can resolve a question. Repeating an established result adds evidence to that record. |
| Governance | Propose what the community should support next. Token balances cannot establish the truth of a claim. Newcomers without tokens can challenge it. |
| Link to a soulbound card | Connect reproducible results, their scope and later effects to the contributor. Explore how this could help select reviewers. A token purchase conveys no one else's expertise. |
| Redeem for U or compute | When someone separately commits funds or machine time, holders could keep tokens or exchange some for the resources on offer. |

## 🟡 Try it with 100 tokens

> 🟡 Only a confirmed cancellation frees the unused tokens in these examples. If 15 U arrived and the equipment order is unresolved, 50 tokens are available, 20 reserved and 30 burned. [Check the nine cases.](compute.md)

Suppose a solver with a card receives 100 tokens. A sponsor separately sets aside U (USDT in this example). A provider offers time on a specified GPU model. Both resources come from outside the commons. The numbers below are illustrative. Redemption rates and availability are not guaranteed.

| Choice | Tokens allocated | What the solver receives |
| --- | ---: | --- |
| Keep or post another bounty | 50 | Keep 50 tokens |
| Exchange 10 tokens for 5 U | 30 | Receive 15 U |
| Exchange 10 tokens for 1 GPU hour | 20 | Use 2 GPU hours |

**Keep 50 tokens and burn 50 after delivery.** Each token can be used once. If the solver receives 15 U but no compute, burn only 30 and keep 70. If neither resource arrives, keep all 100. Record tokens, U, hardware specifications and actual usage separately in the ledger.

## ❓ Open questions

- What evidence is sufficient? How should the community credit competing solutions, problem discovery and independent verification? Who can resolve a dispute without reviewing their own work?
- Who can issue tokens and how many? How do governance rights begin, transfer and expire? After a transfer, what role should past contributions, token ownership or other conditions play in future rewards?
- Who will supply U and compute? How should the community set terms, handle partial delivery and check that the same resources have not been promised twice?

[Garden of Eden](../../README.md) · [How to submit a counterexample](../../CONTRIBUTING.md)
