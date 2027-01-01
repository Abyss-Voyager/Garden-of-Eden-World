# Four changes, four lost matches

[🌱 Compost · Pending owner review](../compost/README.md) · [🔴 A · Same test reused](../compost/inbox/2026-12-31/review.md#a)

**🟡 A local comparison** · [繁體中文](答對更多以後.md) · [The train](two-entries.md) · [Read the rows](examples/changes.csv)

**65 answers matched before. 90 matched afterward. Did every earlier match survive?**

Here “before” means `base`, the first mixed setup. The untouched installation matched 31. All three starting points are compared below.

<details>
<summary>Look at rows 3, 17, 60 and 113</summary>

Each of those four answers matched before and missed afterward. Another 29 went the other way. The total rose by 25. Look in the first column, `eligible_row`, for the four numbers. A row is one test case in this comparison. It tells us nothing about how many people use that phrase.

| Among the other 116 cases | Matched afterward | Missed afterward |
| --- | ---: | ---: |
| Matched before | 61 | 4 |
| Missed before | 29 | 22 |

Of the 22 that still missed, five changed to a different answer. The other 17 gave the same answer as before.

</details>

## Can the same change help and hurt?

Take a Chinese sentence. First decide where to split it into words (`S`). Then look up the phrases (`P`). The two steps consult the same file in different places. Try changing the data for one step at a time.

| Matches out of 116 | Earlier phrase lookup | Later phrase lookup |
| --- | ---: | ---: |
| Earlier word splitting | 65 | 78 |
| Later word splitting | 64 | 85 |

Changing the splitting step on its own costs one match. With the later phrase lookup it adds seven. These two directions also hold when we vary the other two settings, character conversion (`C`) and regional variants (`V`). All four together give 90.

🟡 Try every order of the four switches. Over 24 orders their average changes are 3, 18, 1.5 and 2.5 matches in the order `S P C V`. Change the shared file only once, at both steps together, and there are six orders. The averages are now 21, 1.5 and 2.5. Both ways add to 25 here. A file, a step and a person are different things. These numbers give nobody a payment or a rank.

## What we checked

We used the 117 cases with an expected `s2twp` output among the 323 in the [pinned test file](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json). We set aside the train question that led us here. It matched in all 16 combinations. It is row 88 of the 117, row 268 in the full list. Both positions start at 1.

[Recount the saved observations](changes.test.ts) with `bun test ./integrations/changes.test.ts`. This checks the numbers only. `base` uses the earlier files at the four positions. Each later column names the switches turned on. The labels compare output with the supplied answer and with the baseline.

| Label | Meaning |
| --- | --- |
| `pass` | Still matches |
| `loss` | Used to match, now misses |
| `gain` | Used to miss, now matches |
| `miss` | Same text, still misses |
| `other` | Different text, still misses |

<details>
<summary>How the readings were obtained</summary>

We kept the installed OpenCC 1.1.7 engine and the [earlier conversion order](https://github.com/BYVoid/OpenCC/blob/e5d6c5f1b78e28a5797e7ad3ede3513314e544b7/data/config/s2twp.json). We compared text files from [1.1.7](https://github.com/BYVoid/OpenCC/tree/e5d6c5f1b78e28a5797e7ad3ede3513314e544b7/data/dictionary) and [the later revision](https://github.com/BYVoid/OpenCC/tree/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary). At both splitting and phrase lookup we varied `STPhrases`. At the other positions we varied `STCharacters` and `TWVariants`. We always kept the later `TWPhrases`, including both train entries.

For each of the 16 combinations use UTF-8 dictionary lines, skipping blanks and comments that begin with `#`. Convert the whole input and compare its output with the expected string exactly. Keep each case in file order. The [input list](examples/dictionary-inputs.csv) gives the versions and file fingerprints. In a second check we used installed dictionaries in place of the earlier text files. All 1,872 output comparisons agreed between those two setups.

This mixes versions deliberately. The [later configuration](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/config/s2twp.json) has additional dictionaries and different processing steps. We did not run that release or measure language quality in general. Agreement with the supplied text cannot establish whether the wording is right.

</details>

❓ Which of the four lost matches would change your decision? Give an example of where the old wording matters.

## What happened when we put the old entries back?

🟡 **Our prediction failed.** After seeing the four losses, we saved a [plan](examples/return-plan.json) in `615dfee`. We expected to recover all four without losing any of the 90 matches. We used the same questions again.

Start at `SPCV`. Keep every later entry. Append either one missing key (`二极管` from row 3) or all 713 missing keys from the earlier `STPhrases` file, with their earlier values. Change only the selected steps. Read [the six trials](examples/return-data.csv) against the 90 matches, with the train set aside as before. It still matched in every trial.

| Trial | Matches out of 116 | Gained rows | Lost rows |
| --- | ---: | --- | --- |
| `one-S` | 91 | 3 | — |
| `one-P` | 90 | — | — |
| `one-SP` | 91 | 3 | — |
| `all-S` | 92 | 3, 17 | — |
| `all-P` | 89 | 113 | 44, 45 |
| `all-SP` | 91 | 3, 17, 60, 113 | 44, 45, 57 |

The last trial recovered all four. It also lost three earlier gains. Looking only at the final score would show one extra match. Looking only at the four selected cases would hide all three losses.

## Which change protected what already worked?

Back in the first 16 combinations, rows 67 and 80 also lost a match in some intermediate steps. Both matched again at the end. Over the same 24 orders we can track two changes separately. The first column of numbers follows the 51 initial misses. The second follows the 65 initial matches. Each number is an average change in the count as that switch is added.

| Switch | New matches | Losses of initial matches | Net change |
| --- | ---: | ---: | ---: |
| `S` | 5.5 | 2.5 | 3 |
| `P` | 18.5 | 0.5 | 18 |
| `C` | 2 | 0.5 | 1.5 |
| `V` | 3 | 0.5 | 2.5 |

## Did those four cases fail upstream?

The starting point matters. The [installed 1.1.7 package](examples/installed.csv) with its own dictionaries matched 31 of the 116 later answers. Of rows 3, 17, 60 and 113, only row 3 matched. The train missed. Our mixed baseline of 65 already used a later regional dictionary.

For the later revision, the [upstream job](https://github.com/BYVoid/OpenCC/actions/runs/52046185307/job/160926248541) recorded a pass for `CommandLineConvertTest.ConvertFromJson`. The [test code](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/CommandLineConvertTest.cpp#L308-L392) reads the expected strings by configuration, runs the converter with `--include-tofu-risk-dictionaries`, compares every line and checks the line count. The file has all four cases. That supports a match for all four in that job. We saw a group result, without individual output strings or a local rerun of that build.

The [build](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/CMakeLists.txt#L137-L157) generates an additional dictionary from regional phrases. The later configuration uses it at both steps. More than one thing changed. We cannot tell which change made a particular answer match from the job result alone.

❓ If one trial protects more old uses and another fixes more of the examples that prompted the test, which uses still need an example from a reader?

## One finish, three starting points

Keep the `all-SP` result of 91 fixed. Cover the first column and try to answer “How many did we lose?”

| Starting point | Gained | Lost |
| --- | ---: | ---: |
| Installed, 31 matches | 60 | 0 |
| `base`, 65 matches | 26 | 0 |
| `SPCV`, 90 matches | 4 | 3 |

In contrast, `all-S` ends at 92. It keeps all 31 installed matches and all 90 from `SPCV`. It misses rows 60 and 113 from `base`. The upstream job used an explicit option. What a reader sees with the default settings of a later installation still needs a separate check.
