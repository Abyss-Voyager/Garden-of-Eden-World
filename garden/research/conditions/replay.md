# Could swapping two rows change anyone’s share?

🟡 [Earlier question about rounding](cross-check.md) · [Leave a note](../outcomes/field-note.md)

The projects, recorded months and actions stay the same. Two lines trade places. Before opening the answer, write down a guess. **How many of the 303 amounts will change?**

<details>
<summary>Check your guess</summary>

**75 amounts changed.** In this trial 2 went up and 73 went down. The largest change was 21.63 OP. Only the order of two entries for the same developer and tool changed. The entries came from different months.

How much moved? Among the 75 changed amounts, increases add up to 21.93 OP and decreases to 21.99 OP after rounding. Reversing the whole activity file also changes 75 amounts, with increases of 3,117.33 OP and decreases of 3,117.39 OP. The same 220 zeros and 8 capped amounts stay put in both comparisons.

The pair differs only in the month column. Exchanging just the months gives exactly the same file as exchanging both rows. Count that as one observation. We read the upstream code and ran our own [second calculation](second-approach.ts) for the original and fully reversed orders.

Save both your guess and what you saw. With only the second note, someone else cannot tell whether you changed your mind.

</details>

## Where did the extra 0.04 come from?

OP is the token unit in this example. For one Optimism developer tools round, we used [five input tables](https://github.com/ethereum-optimism/Retro-Funding/tree/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/data) and [the settings](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml). Our own calculation matched the [displayed amounts](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) for **303 of 303** projects by ID, including 220 zeros. Before rounding we got 500,000 OP with an error of less than one millionth of an OP. Rounding each row to two decimals moved 44 up and 31 down. The sum came to 500,000.04 OP.

This reproduces the difference in our calculation. The [published file](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L212-L217) is for display. It cannot prove which run produced it or whether anyone was paid.

## Same entries, different order

| Trial | Higher | Lower | Same | Sum in OP |
| --- | ---: | ---: | ---: | ---: |
| Original order | 0 | 0 | 303 | 500,000.04 |
| Swap just the pair above | 2 | 73 | 228 | 499,999.98 |
| Reverse all activity rows | 39 | 36 | 228 | 499,999.98 |
| Sort by month, earliest first | 42 | 33 | 228 | 500,000.02 |
| Reverse only adjacent runs of the same month | 0 | 0 | 303 | 500,000.04 |
| Reverse only package rows | 0 | 0 | 303 | 500,000.04 |

Compare each line with the original. Two totals match at 499,999.98. In the full reversal the largest change is 459.11 OP. Eligibility stays the same in all these trials.

**Why does order matter here?** Imagine a fork in a pipe. The west side has weight 1. The east side has two readings, 1 and 3. Keep the last reading. The relative weights are now 3 to 1. Read the same slips backward and they become 1 to 1.

The [calculation](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L125-L135) uses [PageRank](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L500-L563). The [graph](https://networkx.org/documentation/stable/reference/classes/generated/networkx.DiGraph.add_weighted_edges_from.html) updates the weight when the same directed connection appears again. Only positive weights enter the graph. Later in the file can mean earlier in time. The [allocation step](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L53-L74) shares a fixed budget, so a change can reach other projects.

## What would change the conclusion?

After the full reversal, we tried one pair. We took the first developer and tool pair in file order whose first and last positive entries were in different months. We swapped just those entries. We also tried changing the [stopping tolerance](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.link_analysis.pagerank_alg.pagerank.html) alone from `1e-8` to `1e-12`. This moved 6 amounts by 0.01 OP each.

Two separate implementations agreed on the original amounts and the full activity reversal. Both read the same upstream method. The single pair was a follow-up. These tests say nothing about anyone’s intent or which ordering the community wants.

❓ Which order matters to the task? Try reversing the pages of a record while keeping the dates fixed. Then try changing the dates themselves. [Try a missing page](../outcomes/missing.md).

[Offline examples](replay.test.ts) · [Optional replay](replay.ts) · [How scores reach the allocator](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L138-L165)

From the project root, `bun test ./research/conditions/replay.test.ts` uses invented data. With Bun 1.3.14, `bun run research/conditions/replay.ts --fetch` downloads 7 fixed public data files, checks their fingerprints and prints totals and counts. Amounts in fields ending in `Cents` use hundredths of OP.
