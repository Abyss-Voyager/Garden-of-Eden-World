# Resources

[Garden of Eden](../../README.md) · [Six trees](garden.md) · [White paper](preface.md) · [繁體中文](../../六棵樹/資源樹/README.md)

🟡 [Same orchard, one resource swapped](../../research/outcomes/README.md) · [More on this tree](../../trees/resources/README.md)

A pump and electricity can deliver water together. A water meter and a witness can help confirm whether the water arrived. Take one of them away. Which question gets a different answer?

🟡 [Two people each watch half the night. Can they prove there was no water all night?](../../research/outcomes/evidence.md)

![Resources tree. A usable resource is like a pump. The right to use it is like the key that starts the pump. For the outcome, look at where the water ended up.](assets/res.png)

## A field guide to blockchain resources

A resource may be a usable capacity, data, a right or an asset. Check the on-chain record, the actual supply and the final outcome separately. Terms vary from chain to chain. This guide starts with the common kinds and leaves room for the community to add more.

🟡 A fictional exercise. You can borrow a computer for two hours, but it runs for only one. The tool helped three orchards, and each orchard’s own acceptance check still has to be looked at. **Two hours available, how long it was used and what came of it are recorded separately.**

<details>
<summary>🌧️ Computation and space</summary>

- **Computing power**　Processors perform computations. CPUs and GPUs can run tasks off-chain. Machine hours measure input. Different devices may do different amounts of work in the same time.
- **Block space**　A block can hold only so many transactions and so much data. Fees are a cost paid to use the network.
- **Metering**　Ethereum measures computational work in gas, Solana in compute units (CU). TRON measures transaction bytes with bandwidth and contract computation with energy. Voting power is tracked separately.
- **State and storage**　On-chain state holds current data. Large files can be kept off-chain. An IPFS content address identifies data. Someone still has to keep a copy for it to remain available.

**Sources**　[Ethereum gas](https://ethereum.org/en/developers/docs/gas/) · [Off-chain computing](https://docs.iex.ec/protocol/proof-of-contribution) · [Blocks](https://ethereum.org/en/developers/docs/blocks/) · [Solana fees](https://solana.com/docs/core/fees) · [TRON resources](https://developers.tron.network/docs/resource-model) · [File persistence](https://docs.ipfs.tech/concepts/persistence/)

</details>

<details>
<summary>🌐 Networks and verification</summary>

- **Nodes and consensus**　Nodes relay and check data. Networks use mechanisms such as proof of work or proof of stake to agree on a common ledger.
- **Transactions and confirmation**　A transaction requests a state change. Submission, inclusion in a block and finality are separate stages. An included transaction can still fail. Check the execution result.
- **Data availability**　Can a verifier obtain the data needed to check the result? Long-term preservation requires separate arrangements.
- **Scaling and proofs**　Layer 2 networks can batch transactions. Proofs or dispute mechanisms check results according to the protocol.

**Sources**　[Nodes](https://ethereum.org/en/developers/docs/nodes-and-clients/) · [Proof of stake](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/) · [Proof of work](https://ethereum.org/en/developers/docs/consensus-mechanisms/pow/) · [Transaction results](https://solana.com/docs/core/transactions) · [Data availability](https://ethereum.org/en/developers/docs/data-availability/) · [Scaling](https://ethereum.org/en/developers/docs/scaling/)

</details>

<details>
<summary>🔎 Data and connections</summary>

- **Queries and indexing**　Remote procedure calls (RPC) let applications query nodes. Indexes organize the data for easier searches.
- **Names and addresses**　A readable name can point to an address. The name alone cannot establish a real identity.
- **Oracles**　Oracles deliver outside information, such as prices or weather, to on-chain programs. The sources can be wrong.
- **Bridges and messages**　Bridges carry data or representations of assets between networks. Check the trust assumptions. Avoid counting both an original asset and its representation.

**Sources**　[Node queries](https://ethereum.org/en/developers/docs/apis/json-rpc/) · [Data indexing](https://thegraph.com/docs/en/subgraphs/developing/creating/subgraph-manifest/) · [Name service](https://docs.ens.domains/learn/what-is-ens/) · [Oracles](https://ethereum.org/en/developers/docs/oracles/) · [Bridges](https://ethereum.org/en/developers/docs/bridges/)

</details>

<details>
<summary>🗝️ Identity and permissions</summary>

- **Accounts and wallets**　Wallets help manage signing authority. A chain can record assets as account balances or unspent transaction outputs.
- **Smart contracts and permissions**　Contracts run code. Roles, limits and multiple signatures can define who may do what. Check who can change permissions, revoke access or upgrade the code.
- **Attestations and soulbound cards**　Signatures help verify a statement’s origin. Its claims still need checking. A soulbound token (SBT) cannot be transferred, but a card alone cannot prove that each person has only one.
- **Governance**　Different people may hold the rights to propose, vote and execute. Check separately whether a decision was implemented.

**Sources**　[Bitcoin transactions](https://developer.bitcoin.org/devguide/transactions.html) · [Accounts](https://ethereum.org/en/developers/docs/accounts/) · [Access control](https://docs.openzeppelin.com/contracts/5.x/access-control) · [Multiple signatures](https://docs.safe.global/advanced/smart-account-concepts) · [Referencing attestations](https://docs.attest.org/docs/tutorials/referenced-attestations) · [Soulbound standard](https://eips.ethereum.org/EIPS/eip-5484) · [Verifiable credentials](https://www.w3.org/TR/vc-data-model-2.0/) · [Decentralized organizations](https://ethereum.org/en/dao/)

</details>

<details>
<summary>🍎 Assets and public goods</summary>

- **Native coins and tokens**　Native coins can pay network fees. ERC-20 tracks interchangeable units, ERC-721 distinguishes individual items and ERC-1155 manages multiple token types.
- **Stablecoins and liquidity**　Stablecoins aim to track a reference value. Liquidity describes how readily a trade can be made at an acceptable price.
- **Loans and shares**　Collateralized loans carry risks of liquidation and loss. Vault shares represent a claim on pooled assets. Do not count both the shares and the underlying assets in the total.
- **Treasury, sponsorship and public goods**　A treasury can hold assets. Sponsorship may be earmarked. In Eden, a share confirmed to have no card goes to the commons. Even the ruler cannot touch it. This is a community principle. Eden has no on-chain fund management in operation.

**Sources**　[Token standards](https://ethereum.org/en/developers/docs/standards/tokens/) · [Stablecoins](https://ethereum.org/en/stablecoins/) · [Decentralized finance](https://ethereum.org/en/defi/) · [Liquidations](https://aave.com/help/borrowing/liquidations) · [Vault shares](https://eips.ethereum.org/EIPS/eip-4626) · [Open source funding](https://www.drips.network/solutions/dependency-funding)

</details>

## Next leaf

❓ The same computer is lent to two projects at overlapping times. How do we find out how much is really usable?

🟡 Try it with one resource. Record only public information. Leave out personal details and private credentials.

```text
Resource name, network and how it is provided　＿＿＿＿
Quantity, unit and available times　＿＿＿＿
Who can use it, who can revoke access　＿＿＿＿
Actual usage and evidence　＿＿＿＿
Outcome it led to, and how it was accepted　＿＿＿＿
Is it counted twice with another resource　＿＿＿＿
```

[Back to the six trees](garden.md) · [Back to the Garden of Eden](../../README.md)
