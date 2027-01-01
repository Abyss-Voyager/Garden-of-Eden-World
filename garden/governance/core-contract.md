# One core smart contract for the Garden

**🟡 Discussion draft 0.1** · [繁體中文](../社區規則/伊甸園核心智能合約草案.md) · [Bounty](bounties/README.md) · [Six trees](README.md) · [Ledger](developer-rewards/ledger/README.md)

[🟡 What if the first result fails a later test?](bounties/balance-check.md) The shorter formula below assumes no transfers in doubt. The follow-up separates money in transit, unsettled claims and new evidence.

[🟡 Check the prior agreement against the book and the receipts.](bounties/promise.md)

> **Someone has already received 70 of 100 tokens. What can the next payment be?** At most 30. If the balance is disputed, pay nothing more until the dispute is resolved.

Think of a box with a lock and a receipt book. The box can count its contents. Someone still has to check whether the orchard got water. This document describes a possible design. No contract, wallet, token or payment has been activated.

## Who does what?

| Where | Responsibility | What cannot trigger a payout by itself |
| --- | --- | --- |
| GitHub | State the problem, publish acceptance tests and retain the submitted revision. | Opening issues, pushing changes or merging code. |
| Community and AI | The community sets the evidence threshold, the measure of benefit and the allocation method before work begins. AI helps compare results and identify objections across the six trees. | A vote, an AI score, a nod from the ruler or a signature without supporting evidence. |
| Core contract | Check the agreed terms, authorization, available funds, eligibility and unpaid shares. Record actual movements. | A pledge, a second copy of a receipt or a timer reaching zero. |

An [Ethereum contract](https://ethereum.org/en/developers/docs/smart-contracts/) needs a transaction to run. [External data](https://ethereum.org/en/developers/docs/oracles/) must be brought to it. Whoever submits a review brings a claim the contract can check against its rules. The signature identifies its source. Others still need to be able to repeat the test.

**One hundred pushes and one verified, useful outcome earn one outcome entry.** Several people may contribute to that entry. Their computing bills neither add nor subtract credit. A failed attempt can support a separate finding only if it resolves a distinct question under its own test.

🟡 [One repair sent a hundred times. How many outcomes can we show?](../research/outcomes/one.md)

## 🟡 One bounty, two possible endings

A requester deposits 80 tokens and a supporter deposits 20 of the same asset. Assume no fees. The task is to detect a misdirected payment in a [test ledger](bounties/README.md). **130 is test data. The bounty is 100.**

| Step | What changes | Still held |
| --- | --- | ---: |
| Open `B-01` under `v1` | Fix the terms and deadline. Only 80 has arrived. The promised 20 is recorded separately. | 80 |
| Top up | The 20 arrives. Match both transfer records to that one deposit. | 100 |
| Review | Three issues describe one correction. Test both the correct and incorrect payments. Keep objections with the evidence. | 100 |
| A · Accept `O-01` | In this example one eligible solver earns the full share. Record 100 due. | 100 |
| A · Pay part | Confirm 70 received. Repeating that receipt changes nothing. | 30 |
| A · Challenge | Hold the contested 30, even past the deadline. Only after the challenge clears and the claim is still valid may the last 30 be paid. | 30 → 0 |
| B · Instead, no qualifying result | Starting from the review row, the deadline passes with no accepted result, pending review, open challenge or payment in doubt. Refund the original funders 80 and 20. | 100 → 0 |

A and B are alternatives. Once a share is reserved for an accepted outcome, expiry alone cannot turn it into a refund. A confirmed transfer remains in the record if new evidence arrives later.

## 🟡 Eight jobs for the same box

| Job | What to check |
| --- | --- |
| 1 · Lock | Identify the bounty, terms, asset, network and funders. Count actual deposits once. Give each pot one payout authority. |
| 2 · Check eligibility | Personal rewards require a soulbound identity card (SBT). Hold an unknown status. A confirmed cardless share goes to the protected commons. The ruler cannot withdraw it. |
| 3 · Keep accounts | Separate commitments, amounts due, funds in transit and confirmed receipts. Match each transfer to its source and destination. |
| 4 · Allocate | Apply the published method to the accepted contributions. Total shares must fit the pot. A new name or proof cannot create another share for the same work. |
| 5 · Pay | Pay only an authorized, undisputed, outstanding share to its agreed destination. A failed transfer leaves it due. If delivery is uncertain, reserve the amount and reconcile before any retry. |
| 6 · Prevent repeat claims | Check the remaining balance per share and the one-use authorization. Apply the payment and its record together. The right total can still hide a wrong recipient. |
| 7 · Refund | Use the original deposit records. Never pay and refund the same units. Reconcile every return separately. |
| 8 · Retire tokens on optional exchange | Reserve the chosen units separately. Burn only against confirmed delivery under a separately funded offer. A bounty payment simply transfers existing tokens. |

**For each bounty and asset** the amount received equals funds still held plus confirmed personal payouts, transfers into the commons and refunds. Unpaid obligations are part of the held amount until settled. Check each recipient as well as the total. Do not add an obligation to the cash balance.

<details>
<summary>What must the next reviewer be able to reproduce?</summary>

Retain the source revision, tests, inputs, results, counterexamples and links between equivalent submissions. Bind the review to the bounty, terms version and fingerprint, outcome, contribution shares, review authority and dispute status. Check current validity before settlement. A replacement decision points back to the old one.

An authorization identifies the network, contract, bounty, terms, outcome, share, recipient, asset, amount, expiry and unique authorization ID. A receipt identifies the network, transaction and individual transfer. Two transfers in one transaction may be distinct. Two differently named solutions may be equivalent. The latter takes evidence and review outside the contract.

Keep personal identity mappings, secrets and private receipts out of Git and public chain data. Use fictional identifiers here. An ordinary wallet can be used in a future design. Possession of a wallet alone cannot establish unique human identity.

[Five possible integrations](bounties/integrations.md) describe other ways to supply evidence or settle a bounty. If an Allo pool is chosen to pay, the core records its settlement and cannot send the same money again. None of the five is required for this paper exercise.

</details>

## 🟡 What stays separate?

- A ruler can direct unrestricted project funds. The [project ledger](developer-rewards/ledger/README.md) distinguishes a voluntary gift from an amount already owed. The ruler cannot take locked bounties or the commons.
- Issuing governance tokens for verified early work would require a separate decision. No useful result means no issuance for effort alone. A later sponsor does not automatically create a second award.
- After the solver receives 100, a separate [exchange example](bounties/README.md) keeps 50, offers 30 for 15 U and 20 for two hours of GPU use. Here U means USDT. If only the 15 U arrives and the equipment order is confirmed cancelled, burn 30 and keep 70. An unresolved order stays reserved. No fixed price, guaranteed redemption or draw on the commons is implied.

## ❓ Before anyone could build it

Who may certify outcomes and card status, challenge a decision, resolve conflicts or pause a payment? How long can funds stay on hold? What if a wallet is lost or a mistake is discovered after payment? Which chain, assets, fees, rounding, issuance limits, backing and upgrade powers would the community accept?

[Submit a counterexample in your language](../CONTRIBUTING.md)
