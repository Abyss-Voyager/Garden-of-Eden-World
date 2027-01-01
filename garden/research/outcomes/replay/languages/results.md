# The same question, two answers

[🌱 Compost · Pending owner review](../../../../compost/README.md) · [🔴 B · Repeated prompts](../../../../compost/inbox/2026-12-31/review.md#b)

[Try three endings for the last 30. See the separate follow-up sheets.](followup.md)

**🟡 Local reading experiment** · [Try eight cases first](try.md) · [繁體中文](結果.md)

The last 30 went out. Nobody has confirmed that it arrived. Did all 100 arrive?

On sheet 154 the model said **U** (unknown). On sheet 158 it said **N** (no). These two Traditional Chinese sheets were identical, down to the codes and order. The evidence still supports **U**. No money moved.

## What repeated

In the [first run](README.md) 117 of 120 answers matched the key. We chose the three sheets with a disagreement and repeated each eight times. We also used English as a reference for the rotations below. Keep the first run separate.

| Exact original sheet | Question | Key | First answer | Same answer again |
| --- | ---: | --- | --- | ---: |
| Traditional Chinese | 5 | U | N | 8/8 |
| German | 4 | N | Y | 8/8 |
| Thai | 5 | U | N | 8/8 |

Those three questions account for 24 disagreements on the repeated originals. Five more appeared elsewhere on those sheets. A consistent answer can still miss the evidence.

## What changed

We saved the [plan](order-plan.md), [sheet sequence](design.ts) and [counting method](analysis.ts) before collecting the follow-up. Each rotation block uses four editions and eight questions. Each edition gets eight arrangements that move the questions with their codes, then the comparison with eight that change just the codes, interleaved as specified in the plan.

| Batch | Sheets | Matched | Different | Missing | Invalid |
| --- | ---: | ---: | ---: | ---: | ---: |
| Original sheets repeated | 24 | 163 | 29 | 0 | 0 |
| Rotation block 1 | 64 | 478 | 34 | 0 | 0 |
| Rotation block 2 | 64 | 484 | 28 | 0 | 0 |
| Rotation block 3 | 64 | 486 | 26 | 0 | 0 |
| All new sheets | 216 | 1,611 | 117 | 0 | 0 |

Out of 216 answers per question, disagreements for questions 1 through 8 were **0, 1, 0, 51, 56, 9, 0, 0**. Question 4 checks who got what. Question 5 asks about an unresolved transfer. Question 6 asks whether the person chose anonymity.

| Compare one question within one edition | Groups with more than one answer | What was compared |
| --- | ---: | --- |
| Same entire prompt | 29/504 | Each of 63 distinct prompts has 8 items |
| Same starting sheet within a block | 1/96 | Two copies per item, edition and block |
| Rotate order | 10/96 | Eight positions per item, edition and block |
| Rotate codes | 12/96 | Eight codes per item, edition and block |

These groups overlap and have different numbers of chances to change. Do not add the rows or rank causes by their fractions. The 29 changing groups and the 29 disagreements on repeated originals count different things.

The prediction that answers would stay fixed did not hold. This single local model label, Qwen3.8 Flash Next, gave different answers even without a change to the sheet. Sampling settings, cache behavior and independence are unknown. These observations cannot tell us why a response changed, how people would read the question or who should get a reward.

[All 1,728 recorded labels](repeated.tsv) · [Questions](questions.tsv) · [Key](key.tsv) · [Checks](../../repeated.test.ts)
