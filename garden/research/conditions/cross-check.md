# What a total can hide

[Update · We can now reproduce all 303 displayed amounts. Try changing the order of two rows.](replay.md)

[繁體中文](總數少說了什麼.md) · [The first comparison](recount.md) · [Sources for the study](sources.md)

**One less problem and more money. Can a single missing row explain both?**

## 1 · Count the problems and the offers separately

The money column adds offers. “Paid” is the research group’s label for an issue. This table contains no payment receipts.

| Bountysource records | Issues | Bounties | Offered, USD |
| --- | ---: | ---: | ---: |
| Closed and paid | 1,508 | 2,402 | 218,624 |
| Open at the check | 1,308 | 2,125 | 146,435 |
| Closed and unpaid | 692 | ? | 41,856 |
| Sum of the three groups | 3,508 | ? | 406,915 |
| Paper, table 2 | 3,509 | 5,445 | 406,425 |

<details>
<summary>Can we make the two totals agree?</summary>

We counted unique issues in the [data file](https://github.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/blob/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv), grouping `I_B_cnt` and `I_B_total_value` by `Label`. That covers only the first two rows. The third comes from [figure 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6) and [section 8.1](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=12).

Against [table 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5) the three groups have **one fewer issue and 490 more dollars**. Adding a single issue worth zero or more cannot fix both totals. We lack the missing group’s rows and the reconciliation between versions. A second bounty can belong to the same issue.

</details>

## 2 · Could rounding explain an extra 0.04?

The [303 displayed proposals](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) sum to 500,000.04 OP. The [budget](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml#L76-L79) is 500,000 OP. There are 220 zeros, 8 at the cap of 25,000 and 75 other positive amounts. The [allocator](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L33-L78) rounds each row to two decimal places by default. The [caller](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L71-L89) keeps that setting.

🟡 Imagine three different lists just before rounding. Start from the displayed amounts. Change only the first few of the 75 in file order. Each invented list totals 500,000 before rounding.

| What to subtract | After rounding | Rows different from the display |
| --- | ---: | ---: |
| 0.001 from each of 40 | 500,000.04 | 0 |
| 0.004 from each of 10 | 500,000.04 | 0 |
| 0.01 from each of 4 | 500,000.00 | 4 |

Two invented lists recover every displayed row. This shows a possible explanation. The [display files](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L228-L241) alone cannot tell us the earlier amounts, the exact run that produced them or what anyone received.

🟡 **What if the total was different before rounding?** The first three trials deliberately subtract a total of 0.04. Now let each of the 75 change in either direction by up to 0.004, one thousandth at a time. Keep all other rows fixed. The same display fits **601 different totals**, from 499,999.740 through 500,000.340. For example, adding 0.004 to 10 of the 75 gives 500,000.08 before rounding. We checked every total in this restricted range. This does not tell us which lists the allocation process could actually produce.

## 3 · Did the same household get all three?

🟡 A second orchard checks access, timing and quality. East and west have the same number of plots.

| Place | Access | Timing | Quality | Lowest in this row |
| --- | ---: | ---: | ---: | ---: |
| East | 90% | 60% | 90% | 60% |
| West | 60% | 90% | 90% | 60% |
| Columns averaged first | 75% | 75% | 90% | 75% |

Take the lowest number in each row first, then average the two results. You get **60%**. Average each column first and take the lowest result. You get **75%**. Neither answer tells us which plots passed all three.

In a [separate study of drinking water, table 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/table/t2/), 25 of 27 surveys reported all three criteria. Two omitted availability. Across those 25 the national minimum exceeded the household-level estimate in every row. The differences between the printed estimates ranged from 0.9 to 20 percentage points. In 9 rows even the sample counts for the two estimates differed.

We compared the printed values. The [study](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/) uses survey weights. We did not recalculate its pooled estimates, test statistical significance or infer who had access in [the separate Indian survey](recount.md).

## Try the checks

Reading the allocator tells us where its rounding step occurs. The public check below uses the published results and settings. It does not run the allocator. The offline tests use invented rows and numbers transcribed from the paper.

From the project root, run `bun test ./research/conditions/cross-check.test.ts` for [offline examples](cross-check.test.ts). The optional [public check](cross-check.ts) reads four files over the network. It checks the three pinned inputs and the selected numbers from the survey table. The figures quoted from the bounty paper still need to be checked on the page.

```sh
bun run research/conditions/cross-check.ts --fetch
```

❓ If you could ask for one more record, would you want the issue list, the amounts before rounding or the observations for each plot? Which question would that record settle?
