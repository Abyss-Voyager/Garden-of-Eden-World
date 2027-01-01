# How could five open-source projects support one bounty?

[繁體中文](../../社區規則/懸賞整合討論.md) · [Bounties and governance tokens](README.md) · [Six-tree governance](../README.md) · [Sample ledger](../developer-rewards/ledger/README.md)

[Core contract](../core-contract.md) · One payout authority per bounty.

**🟡 Integration proposal 0.1** · The links point to reviewed public source files. No service is connected, no wallet has been enabled and no bounty has been paid.

> A requester puts up 80 tokens. A supporter adds 20. At most 100 tokens can be distributed, even if every system records the deposit.

## Give each component one job

| Component | What could it provide? | What must the Garden still handle? |
| --- | --- | --- |
| 🎯 [Drips Wave · Tasks](https://github.com/drips-network/app/blob/db527da06beafca932cae8a245c2c04816332062/src/lib/utils/wave/types/issue.ts#L51-L81) | Repository, issue number, pull request link and completion status | Link related issues to the same outcome. Closing an issue or earning platform points alone earns no Garden credit. |
| 💧 [Drips · Funding and splits](https://github.com/drips-network/contracts/blob/7406d29d08ff1b0560b8fb019aaa27d4fc4c6d70/src/Drips.sol#L464-L560) | Source, asset, amount received and receipt for a contribution | Trace the actual transfer into the bounty pool. Keep promises and funds still in transit separate. |
| 📜 [EAS · Attestations](https://github.com/ethereum-attestation-service/eas-contracts/blob/e6e970286ff18bbdfc5d8eff2742c5ece46040e4/contracts/IEAS.sol#L7-L18) | A signed statement about a particular version, with references to earlier statements | Preserve evidence, conditions and counterexamples. A signature identifies a signer. The result still needs verification. |
| ⚖️ [UMA · Challenges](https://github.com/UMAprotocol/protocol/blob/7e3bf5f39f09148e99a41280e78a6b14938c1a29/packages/core/contracts/optimistic-oracle-v3/interfaces/OptimisticOracleV3Interface.sol#L41-L128) | A precise assertion, a challenge window and a resolution | Decide which claims are suitable for external resolution. Silence during a challenge window cannot establish scientific validity. Keep a community channel for contrary evidence. |
| 🍎 [Allo · Funding pool](https://github.com/allo-protocol/allo-v2/blob/d262e7e16cd73d05c81e5a283e5ebbc4c1ea720b/contracts/core/interfaces/IAllo.sol#L221-L252) | Deposits, recipient registration, allocations and payments | Design escrow, refunds, holds and duplicate payment checks around the [strategy interface](https://github.com/allo-protocol/allo-v2/blob/d262e7e16cd73d05c81e5a283e5ebbc4c1ea720b/contracts/core/interfaces/IStrategy.sol#L148-L161). Only this pool pays solvers in the example. |

[Official Wave programs](https://docs.drips.network/wave/maintainers/participating-in-a-wave/) require an application for a public repository and have their own points and rewards. The [development guide](https://github.com/drips-network/app/blob/db527da06beafca932cae8a245c2c04816332062/docs/WAVE_SERVICE_SETUP.md#L106-L125) also describes a service that requires access. Start private trials with fictional issues. An authorized GitHub reader could provide records later. Connecting the components requires explicit data mappings, permissions and reconciliation.

**Check the asset first.** [Drips excludes tokens](https://github.com/drips-network/contracts/blob/7406d29d08ff1b0560b8fb019aaa27d4fc4c6d70/src/Drips.sol#L457-L464) that restrict holding or transfers, tax transfers or rebase balances. 🟡 Use the soulbound card only to check eligibility. If the governance token also restricts transfers, keep that funding path in simulation and leave Drips out of the transfer.

## 🟡 Walk through a missing payment

1. **Post.** Bounty `B-01` uses terms `v1`. Both test cases total 130. The tool must distinguish correct payments from a case where one person got 30 too much and another is short 30. The 130 belongs to the test data. The bounty is 100 tokens.
2. **Fund.** The pool receives 80 tokens from the requester. Drips reports a contribution of 20. Wait for the same asset to arrive in the pool. Link both receipts and count the 20 once. Assume zero fees.
3. **Submit.** Three issues refer to the same fix. A repeatable test supports one outcome, `O-01`. Record the test version, result and signer in EAS. Changing a title, switching accounts or adding a signature alone creates no additional outcome.
4. **Review.** A reviewer reports a false alarm on correct payments. Preserve the objection, hold the affected share and rerun the original test. Refer only a clearly decidable dispute to UMA if needed. Keep unresolved conflicts pending.
5. **Settle.** Suppose the only approved recipient holds an eligible soulbound card and is due 100 tokens. A confirmed payment of 70 leaves 30 outstanding. Receiving the same receipt for 70 again leaves 30 outstanding. Reconcile an uncertain payment before deciding whether to retry.

🟡 Reconcile issues and outcomes by bounty ID and terms version. Link each person's entitlement to an outcome and a share ID. Attach separate receipts for deposits, payments, returns and redemptions. If a transaction contains multiple transfers, identify both the network and the specific transfer.

## 🟡 Where cryptography can help

| Stage | What could go wrong? | Proposed safeguard |
| --- | --- | --- |
| Identity | An impostor claims the reward | Link an authenticated GitHub account with a [wallet sign-in](https://eips.ethereum.org/EIPS/eip-4361). Check the one-time challenge, domain and validity period. Support [ERC-1271](https://eips.ethereum.org/EIPS/eip-1271) for smart wallets. Control of a wallet alone cannot prove one card per person. |
| Offer | Terms change after work starts | Fix the bounty ID, tests, deadline, asset and committed amount. [Standardize the data format](https://www.rfc-editor.org/rfc/rfc8785), compute a fingerprint and have the funder sign. Preserve the original agreement when publishing a new version. |
| Submission | Forged notices or substituted test data | Verify [GitHub webhook signatures](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries) and process each delivery once. Preserve fingerprints of the revision, inputs, test procedure and outputs so another person can repeat the test. |
| Review and disputes | Forged reviews or missing counterexamples | Have reviewers sign their own findings. Link new evidence, revocations and counterexamples to the original record. Check signer authority, validity and outstanding disputes as well as signatures. |
| Claims | A reused authorization or substituted payee | Use [EIP-712 typed signatures](https://eips.ethereum.org/EIPS/eip-712) to specify the network, contract, bounty, outcome, share ID, recipient, asset, amount and expiry. Separately check a one-time authorization ID and cumulative payments. Record use of the authorization atomically with payment. |
| Redemption | Spending the same token on U and compute | Link each redemption to its reservation, delivery evidence and burn record. Settle once after verifying delivery. Verifying actual compute service still requires checkable usage evidence. |

**Two kinds of duplication require different checks.** An identifier and a ledger can catch the same receipt twice. A renamed solution requires comparing the problems, fixes and effects. Different fingerprints can still describe the same contribution.

Keep personal information, identity mappings, keys and raw receipts out of the repository and off public chains. Consider public disclosure only for authorized data that does not identify people.

## ❓ Before connecting anything

- Who can recognize equivalent outcomes and authorize payments? How should we handle conflicts of interest and lost wallets?
- Which disputes suit UMA? Who pays the bonds and fees? How can a newcomer without tokens submit a counterexample?
- Which networks, assets and permissions work across components? How do we check versions, fees, source licenses, refunds and partial failures?

## 🟡 Four fictional cases to try before connecting services

| Case | Expected result |
| --- | --- |
| Someone changes `v1` to `v2` after work starts | The original signature covers the original terms. The change cannot silently replace the agreement. |
| The same receipt for 70 arrives twice | Count 70 once. The outstanding balance is 30. |
| A counterexample is unresolved at expiry | Hold the disputed amount. Prevent simultaneous payment and refund. |
| Out of 100 tokens, the solver exchanges 30 for 15 U but the compute reserved against 20 never arrives | Burn only 30 tokens. The solver keeps 70. |
