# Math

[Garden of Eden](../../README.md) · [Six trees](garden.md) · [White paper](preface.md) · [繁體中文](../../六棵樹/數學樹/README.md)

![Math tree. A fictional calculation with 12 fruits in all. In the order planting, piping and carrying water, the shares are 6, 6 and 0 when only the pipe works, 8, 2 and 2 when either source works, and 4, 4 and 4 when both are needed.](assets/m.png)

🍎 [What if the carried water is enough for only half the orchard?](../../research/outcomes/harvest.md)

🟡 [What if all we know is that the harvest came to 12?](../../research/outcomes/evidence.md) Without a comparison, list the possible range first.

<details>
<summary>Why does “either one works” come out as 8, 2 and 2?</summary>

🟡 A proposed calculation. Suppose that planting, piping water and carrying water are done by three different people, all of them eligible for a reward. All 12 fruits in this batch need both planting and water.

**Count each of the six orders once.** Each row gives 2 fruits to the action that completes the conditions. That step is in bold.

| Step 1 | Step 2 | Step 3 | This row’s 2 fruits |
|---|---|---|---|
| Plant | **Pipe** | Carry | Pipe |
| Plant | **Carry** | Pipe | Carry |
| Pipe | **Plant** | Carry | Plant |
| Pipe | Carry | **Plant** | Plant |
| Carry | **Plant** | Pipe | Plant |
| Carry | Pipe | **Plant** | Plant |

Planting completes the set 4 times. Piping and carrying do it once each. The weights are 4/6, 1/6 and 1/6, which add up to exactly 1.

This is [how the Shapley value is calculated](https://app.crb.gov/document/download/24930#page=8). It compares imagined combinations and has nothing to do with who actually went first. How much computing power went in is only kept on record. A method can be listed as workable only when there is evidence for it.

**This way of counting has a trade-off.** Planting and piping could have produced all 12 between them. Now they take only 10. The substitute gets fruit too, and the original team may not agree.

❓ With a backup available, planting’s share rises from 6 to 8. Should being hard to replace count?

</details>

<details>
<summary>🍃 Take a blank crib sheet and grow the next leaf</summary>

🟡 A template to try. Keep the original leaf and build on results that have been used. Name things by action. Leave out personal details.

```text
Which leaf this builds on　＿＿＿＿
How many fruits there are to share this round　＿＿＿＿
Which actions are enough when put together　＿＿＿＿
A comparison that can show it　＿＿＿＿
Change just one condition　＿＿＿＿
The new result and its total　＿＿＿＿
Something the next person can pick up and use　＿＿＿＿
New questions after trying it　＿＿＿＿
```

</details>

[Back to the six trees](garden.md) · [Back to the Garden of Eden](../../README.md)
