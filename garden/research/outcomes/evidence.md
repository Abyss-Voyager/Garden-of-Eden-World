# What is missing from a harvest of 12?

**🟡 Paper exercise** · [繁體中文](還少什麼證據.md) · [Twelve fruits](harvest.md) · [Water model](../../trees/resources/README.md)

> We planted, ran a pipe and carried water. We picked 12 fruits. How many would we have picked without the pipe?

**We did not try.** Try answering with only the record above. Even the person who grew the fruit may be unable to tell. A simulator can explore possibilities. To check a claim about a specific orchard, look for comparable records, a safe test plot or a stored example that can be replayed. If none exists, leave the comparison open.

## What would help?

| Observation | Question that stays open |
| --- | --- |
| All three actions together produced 12 | How much could either water route support with planting alone? |
| Planting with the pipe alone also produced 12 | Would carrying support a second route? |
| A comparison with carrying alone produced 6 | Would both routes still work if the valve they share failed? |

<details>
<summary>What does the arithmetic permit?</summary>

🟡 Assume no harvest without planting, no fruit from planting alone and a maximum of 12. Give each route with planting an unknown whole-number yield between 0 and 12. Average the added harvest over the six joining orders.

| Known trials | Possible yield pairs | Plant | Pipe | Carry |
| --- | ---: | ---: | ---: | ---: |
| Only the full team | 169 | 4–8 | 0–6 | 0–6 |
| Full team and pipe with planting each yield 12 | 13 | 6–8 | 2–6 | 0–2 |
| Also, carrying with planting yields 6 | 1 | 7 | 4 | 1 |

The columns show separate ranges. The upper ends cannot all be claimed together. Every single split totals 12. These ranges come from the specified assumptions. Change the assumptions and the ranges may change. There is no instruction here to use the midpoint, the minimum or the most generous case.

</details>

## Put the times back

🟡 [How much can a vague time change?](cycle.md) Compare two readings of the same evidence.

A different question asks whether water arrived at least once. Here one night has six time units. Each interval includes its start and excludes its end. Use comparable, reliable reports about the same outlet, night and clock.

| Records | What can be said? |
| --- | --- |
| Dry from 0 to 3 and from 4 to 6 | Time 3 to 4 is missing. Arrival unknown. |
| Dry from 0 to 3 and from 3 to 6 | The whole night is covered. No arrival. |
| Those two complete halves plus a sighting between 2 and 4 | The records conflict. Preserve all three. |
| Dry from 1 to 3, a sighting between 2 and 3, another between 3 and 4 | Dispute the first sighting. The later sighting still supports arrival. |

Without times, the [original model](orchard.ts) cannot join partial reports. The [dated example](window.ts) checks their combined coverage. A conflict still needs review even when another sighting survives.

**One sighting, two versions.** Suppose the records say dry from 2 to 4. One version puts a sighting between 1 and 4. A later version puts the same sighting between 2 and 5. Each version alone could fit. To satisfy both, the event must fall between 2 and 4, exactly when the outlet was dry. If these were two different sightings, one could have happened before and one after.

🟡 In [the comparison](versions.test.ts), keep both versions. Check the link to the same event and flag changes for review before using the observation to propose shares. A wider interval cannot settle an earlier dispute by itself. Without the earlier record, the test cannot tell whether an interval was widened.

## Keep the old receipt

🟡 In a separate example, planting and piping account for 8 fruits together. Another 4 also need planting. Assume those 4 need just one arrival of water. They can use a rain tank or the pipe. The planter has a card. The pipe contributor is confirmed without one. The same [receipts](fruit-receipts.csv) record 8 for the planter and 4 for the commons.

| What does a matched trial with the pipe off tell us about the other 4? | What would follow under these assumptions? |
| --- | --- |
| Water arrives from the tank | The proposed split of 8 and 4 matches both receipts. |
| No water arrives all night | Both plots require the pipe. A split of 6 and 6 would leave the planter 2 over and the commons 2 short. |
| The decisive observation is missing or disputed | Leave the proposed split unresolved. Preserve the actual receipts. |

The second line changes the explanation for the harvest. It does not undo an earlier transfer. ❓ Who bears a shortfall if stronger evidence arrives later?

## A small blind reading

Read one form in [the question table](replay/questions.tsv). Judge each item separately. Use Y for support, N for contrary evidence, U for insufficient evidence and C for conflicting evidence. Treat the stated observations as given.

<details>
<summary>See what happened</summary>

Four separate AI sessions read 20 items each, without the answer key. Starting with form A, form B changed the language between English and Traditional Chinese. Form C swapped the newcomer and project lead labels. Form D omitted the labels. Codes and order changed too.

All [first answers](replay/first-responses.tsv) matched the [key prepared beforehand](replay/key.tsv). The three slips showing only the full team still left the yield without the pipe unknown. Adding a single plot that lost water refuted the claim that all earlier plots retained service.

The sessions shared a model family. Some items deliberately repeated one question. These 80 judgments cannot tell us how often real reviewers err or whether a reward policy is fair.

The first key and responses entered Git together. Git alone cannot show which was written first. A [second exercise](replay/languages/README.md) records its questions and key separately before collecting answers.

</details>

[Compare possible harvests](alternatives.test.ts) · [Check time windows](window.test.ts) · [Recheck the recorded answers](replay.test.ts)

```sh
bun test ./research/outcomes
```
