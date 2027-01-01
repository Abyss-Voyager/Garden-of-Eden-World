# 🌳 One card per person, one timestamp per growth ring

[繁體中文](zh-Hant.md) · [🌐 15 languages](#languages) · [🪪 SBT](../soul-ledger/README.md#cost) · [🌱 Compost](../../../README.md)

🟡 **Recording honours on a blockchain** · 2027-01-01 · Proposal awaiting the owner's review. A paper exercise. No cards issued, transactions sent or payments made.

Think of a school yearbook. Give each gardener a page. One timestamp covers the whole book.

![100 verified entries go into one signed register with one timestamp](stamp.png)

| During one growth ring | What happens in the garden |
| --- | --- |
| 👣 Keep the trail | Use GitHub issues, pull requests and comments to record what each person did and what changed. |
| 🌿 Review the work | [The sceptre holder sets the cycle](../settlement-cycle/README.md). At settlement, the algorithm compares outcomes. Gardeners check for omissions. The holder explains the choices and signs the agreed register. |
| 🕰️ Stamp the book | Keep the register and signature together in one file. Send only its fingerprint for timestamping. One stamp covers 100 distinct entries. |
| 🪪 Return years later | A soulbound token (SBT) could act like a library card. Look up several rings under the same ID. Keep the card when a new honour is recorded. |

**Recognition and payment are separate.** Discuss distribution last, after the cycle ends, social impact is visible, productivity is high enough and real gains are confirmed. A merge, a sponsorship or a timestamp never triggers a payout.

## Try one page · Pipe-01

[Finding the leak (A1), fixing the valve (A2) and checking the repair (A3)](../contribution-ledger/pr-ledger.md#actions) all helped achieve one outcome. The field still received 70 tonnes of water with 20 fewer tonnes drawn. Resubmitting the same report 100 times leaves one outcome.

**If the register lists only A2 and A3, can the timestamp still verify?**

<details>
<summary>Reveal the answer. Can the timestamp still verify?</summary>

Yes, the stamp can verify. A1 was missing when the book was signed. The timestamp cannot tell us whose work was omitted.

Now give A1 a line in the original book and remove that line after timestamping. The changed file fails verification against the original proof.

🟡 Compare the original issue with the register. If the omission is confirmed later, add a correction in the next ring linking the original ring, Pipe-01 and the evidence for A1. Keep the earlier book and count the outcome only once.

</details>

<a id="cost"></a>

## What would 100 entries cost the garden?

| Goal | On-chain registration fees paid by the garden |
| --- | --- |
| Send one transaction per entry | 100 transaction fees |
| Let a contract check individual entries later | One transaction fee to [register a batch root](https://github.com/ethereum-attestation-service/eas-docs-site/blob/main/docs/developer-tools/verify-timestamp.md) |
| Let people check the signed book first | **Zero transaction fees for the garden** using the current free [OpenTimestamps](https://opentimestamps.org/) calendars on Bitcoin |

🟡 **Start with the last option on paper.** The free service covers timestamping. Storage, card issuance, deployment, on-chain checks and claims can cost extra. This draft connects no wallet and promises no future fee.

<a id="proof"></a>

<details>
<summary>🔎 Three stages and what to keep for ten years</summary>

1. **Check a whole book.** A sample entry reads “Orchard A · Ring 3 · Pipe-01 · A2 · Demo-01 · Adjusted valve timing · readings and versioned source”. Put the project, dates, edition and evidence of the signer's authority for that ring on the cover. Back up the exact signed file and signature verification material. If the calendar service is used later, the first `.ots` receipt may be pending. [Upgrade and verify](https://github.com/opentimestamps/opentimestamps-client#readme) the Bitcoin proof before marking it complete. It shows that this edition existed by that point. Check the original evidence for who did the work and when.
2. **Check a single entry if needed.** Combine the ring's entries in a Merkle tree. The sceptre holder signs the project, ring, edition, count and root. Rehearse on a test network first. An on-chain verifier needs an authorised issuer and an accepted root for that edition. Keep each entry, its encoding and its [inclusion proof](https://github.com/OpenZeppelin/merkle-tree#readme). A Bitcoin timestamp on the earlier book does not provide this contract interface.
3. **Connect rings if needed.** One card could link proofs across cycles. [ERC-5192](https://eips.ethereum.org/EIPS/eip-5192) can prevent transfers while locked. One card per person is a goal. A person could still hold several accounts. Keep the evidence even without a card. An unresolved lookup leaves card status open.

A signature can be checked against a public key. Check who was authorised to sign in that ring. A valid timestamp cannot establish a fair selection. Use fictitious IDs here. Keep identity mappings, personal details, private receipts and secret keys out of Git and off public chains.

</details>

❓ What evidence could help the first person to report a leak recover missing credit years later? Who could confirm the correction? [Discuss in the World Edition](https://github.com/Abyss-Voyager/Garden-of-Eden-World/issues)

<a id="sources"></a>

### Sources · 設計出處

The owner's question was how to minimise the cost of recording honours on a blockchain. The owner asked to keep the design as a draft. The proposal combines the [soul ledger](../soul-ledger/README.md#cost), [settlement cycle](../settlement-cycle/README.md) and [Pipe-01 readings](../contribution-ledger/pr-ledger.md#results).

園主問「如果要用區塊鏈記榮譽 怎麼做最節省？」並指定存為草稿。🟡 技術選項、簽冊、核對與補登是 AI 提案。各語版共用同一個例子。

- [OpenTimestamps](https://opentimestamps.org/) offers shared calendars that are “free to use”. We borrow its way of sharing the cost of a Bitcoin timestamp. 借用共用時間章，園內另留原冊。
- [Ethereum Attestation Service](https://github.com/ethereum-attestation-service/eas-docs-site/blob/main/docs/developer-tools/verify-timestamp.md) explains how to timestamp multiple attestations “in a single transaction”. We borrow its inclusion proofs for checking individual entries. 借用一批一個根的做法，每筆可單獨核對。
- The garden still needs its own evidence for recognition, omissions and later corrections. 這兩種工具都無法替園丁找出漏記的功勞。

<a id="languages"></a>

### 🌐 15 languages

**English** · [繁體中文](zh-Hant.md) · [简体中文](zh-Hans.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Français](fr.md) · [Deutsch](de.md) · [Português](pt.md) · [Bahasa Indonesia](id.md) · [Tiếng Việt](vi.md) · [ไทย](th.md) · [العربية](ar.md) · [हिन्दी](hi.md) · [Русский](ru.md)
