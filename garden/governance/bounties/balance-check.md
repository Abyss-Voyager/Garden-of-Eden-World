# If the first result fails a later test

**🟡 Paper exercise · 0.2** · [繁體中文](../../社區規則/尾款反例試算.md) · [Original draft](../core-contract.md) · [Six checks](../README.md)

[Try matching the receipts](receipt-check.md) · The totals below cannot detect a change of payee or a receipt used in another book.

> **The box has 30 left. A better answer arrives. Can we promise another 100?** There is a gap of 70. Finding a better answer puts no money back in the box.

This page limits two statements in 0.1. The simple balance assumes every transfer is resolved. The refund example assumes no previous payout. Neither example decides what to do after a successful challenge. No funds move here.

## 🟡 Follow the money

Each row is one snapshot of the **same 100**, in one asset, for one bounty. No fees or recoveries. Start from the row with 70 paid. Try each alternative separately. Never add the rows together.

| Case | Held here | Transfer unresolved | Received by people | Received by the commons | Returned to funders |
| --- | ---: | ---: | ---: | ---: | ---: |
| A · 80 and 20 arrive | 100 | 0 | 0 | 0 | 0 |
| B · 70 received | 30 | 0 | 70 | 0 | 0 |
| C · Last 30 sent, status unclear | 0 | 30 | 70 | 0 | 0 |
| D · Failure confirmed, 30 accounted for here again | 30 | 0 | 70 | 0 | 0 |
| E · Last 30 confirmed received | 0 | 0 | 100 | 0 | 0 |
| F · Earlier result overturned after B | 30 | 0 | 70 | 0 | 0 |
| G · From A, nobody qualifies before closure and nothing is pending | 0 | 0 | 0 | 0 | 100 |
| H · From A, the accepted share belongs to a confirmed cardless contributor and the commons received it | 0 | 0 | 0 | 100 | 0 |

Add the five columns. Each unit goes in exactly one column. In C, the zero means there is no **other** money to allocate. It says nothing about what the wallet screen currently displays. Wait for evidence before retrying or refunding. A missing receipt alone proves neither failure nor success. D and E are alternative resolutions of C.

Reconcile separately for each bounty, network and asset. Even another bounty with 70 waiting in the same wallet cannot fill this gap. Match both the amount and the destination of each transfer. Keep a later recovery as a separate verified inflow linked to the original payment.

## 🟡 Same numbers, different rights

| What changed after B? | What can we conclude? | What stays open? |
| --- | --- | --- |
| The solver still qualifies and the result stands | 30 remains due. Check for any unsettled transfer before authorizing payment. | Who can release it? |
| The evidence for the first result fails | The 70 was received. Keep the correction linked to the original finding. Hold the remaining 30 for review. | Who, if anyone, is entitled to the 30? |
| A different solution passes | A new claim for 100 would exceed the 30 held by 70. Record the proposed claim separately from any funded award. | Earlier terms, possible recovery, losses and any new funding need a decision. |
| A wallet was lost | Loss of access alone cannot prove the person has no card. Keep an uncertain share pending. | Which date controls eligibility? How could access be restored? |

**Cash, claims and authority are separate.** The 70 stays recorded even if the first solution loses credit. A claim can be real even when funding is short. This exercise does not cancel a claim, authorize a second payment, compel repayment or split the remaining 30 between funders. The protected commons stay untouched.

## 🟡 Does every objection affect this payment?

Imagine another task with the same unpaid 30. The test promises water **with power** by dawn. Anyone, including a newcomer without tokens, can offer evidence.

| Evidence | Effect on this test | Amount newly put on hold by this report |
| --- | --- | ---: |
| No water all night despite power, under the agreed conditions | Reopen the delivery test. Keep the unpaid part under review. | 30 |
| No water during a power cut outside the agreed conditions | Record a resilience question. It does not contradict the narrower promise. | 0 |
| Another copy of an already answered report, no new evidence | Link it to the previous decision. Recheck if a condition or observation changed. | 0 |

Zero new hold does not release funds. Prior holds remain. If relevance itself is uncertain, identify the contested claim and request review. Record who waits, since when, the missing evidence and when the case will next be examined. A waiting period alone cannot settle the evidence.

❓ Who decides relevance, who can challenge that decision and when must someone respond? How can a person without resources participate during the wait? Which risks belong to the sponsor, the solver or another willing party? These choices are open.

[Check the numbers](settlement-examples.csv) · [Contribute another case](../../CONTRIBUTING.md)
