# Two checks you can do on paper

[Try four cards and see how far a single answer gets you.](missing.md)

🟡 Fictional cases · [繁體中文](核對兩張紙.md) · [Leave a note](field-note.md)

## 1. Cover list B

A person earned 4 of the [12 fruits](harvest.md) for bringing water. List A has no card record for that person. Nobody has checked list B. **Can the 4 go to the commons yet?**

<details>
<summary>Uncover list B</summary>

| What B shows for the same day | What the records tell us |
| --- | --- |
| A matching, valid card | A missed the card. |
| No entry | Two lists are empty for this person. Could there be a third? |
| No reply | We still have only A. |

If A and B were complete, current and the only sources, two empty results would settle absence for that day. Without that assurance, keep the 4 pending in this exercise. If absence is confirmed, the draft assigns the 4 to the commons. The records say nothing about wanting anonymity.

❓ Who could confirm coverage and the relevant date without publishing personal details?

</details>

## 2. Swap two names

In the [sample book](../../governance/developer-rewards/ledger/README.md) the two promises are 30 and 100. The two recorded payments are 30 and 70. Imagine swapping only the recipient names on the payments. Leave the cards in place. **Who is still owed money?**

<details>
<summary>Compare the two readings</summary>

| Read by | Found the problem | Improved the map |
| --- | --- | --- |
| Card and share | Exact | Short by 30 |
| Swapped names | Extra 40 | Short by 70 |

Both readings give a net gap of 30. The names and cards disagree. Ask for independent confirmation before deciding which record to trust.

In [workbook 0.2](../../governance/developer-rewards/伊甸園項目帳本.xlsx), compare `F29` and `F31` with `X29` and `X31`. The formulas check that names are filled in and cards match the promised shares. Swapping just the cards fails that check. We read the formulas and simulated the swaps in memory. We did not run Excel or move money.

</details>

[Card cases](harvest.test.ts) · [Workbook checks](workbook.test.ts) · [How to compare receipts](../../governance/bounties/receipt-check.md)

The [W3C primer](https://www.w3.org/TR/owl2-primer/) explains why a missing statement may still be true. Its [credential model](https://www.w3.org/TR/vc-data-model-2.0/) distinguishes checking a credential from checking its claims. The [status list specification](https://www.w3.org/TR/vc-bitstring-status-list/) identifies a failed lookup separately. None of these documents chooses the Garden's eligibility rules.

## Find the work again

Bookmark the link to the original. You can do this without downloading anything.

🔖 Save the [original book](../../governance/developer-rewards/ledger/逐筆帳.csv) dated 2026-12-31 in Taipei. Find `A16`. The [later check](workbook.test.ts#L35-L45) reads the same file and compares all 19 entries. It ran here. The test skips if the tool `unzip` is unavailable.

Now switch the names on both the promises and the payments. The two columns agree again, but a different name now carries the gap of 30. The book alone cannot tell who received money or who made the edit.

A [link to one version](https://docs.github.com/en/repositories/working-with-files/using-files/getting-permanent-links-to-files) can lead you back while you have access. It shows a use of the work here. It cannot prove who you are or guarantee access in ten years.
