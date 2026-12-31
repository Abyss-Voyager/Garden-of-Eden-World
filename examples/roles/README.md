# Who drops out of a code-only list?

[Home](../../README.md) · [繁體中文](README.zh-Hant.md) · [15 languages](../../LANGUAGES.md) · [Try the train example](../train/README.md)

Imagine thanking only the people whose rows include the label `code`. What disappears from view?

| A small example | Recorded roles | Kept by the filter? |
| --- | --- | :---: |
| A | Code and tests | Yes |
| B | Documentation and review | No |
| C | Bug report | No |

<details>
<summary>What would we miss?</summary>

Rows B and C. A single row may represent several kinds of work. We can tell which labels are missing from a filtered view. We cannot tell whether the people in B or C have ever written code.

</details>

## Try the same question on a real project

We counted the [All Contributors CLI recognition table at revision 888f3a1](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc).

| All rows | Include `code` | Omit `code` |
| ---: | ---: | ---: |
| 106 | 81 | **25** |

In the 25 omitted rows, 7 list bug reports, 6 list documentation and 2 list review. The labels can overlap and these three categories cover only part of the list.

**One row is the unit.** A row can repeat, a person can go unlisted and a contribution can matter years later. A count alone cannot decide credit.

## Reproduce it

Run these commands from the repository root with Bun. No additional packages are needed.

```sh
bun run examples/roles/coverage.ts
bun run examples/roles/coverage.ts --fetch
```

The first line checks the three rows above without a network request. The second reads the single fixed public table and verifies its fingerprint. [The program](coverage.ts) prints aggregate counts only. The offline checks are in [coverage.test.ts](coverage.test.ts).

**Try one change.** Add `code` to row B in the small example. One more row now passes the filter. Did anyone do more work, or did the record change?

[Offer a counterexample](../../CONTRIBUTING.md) · [Explore the six trees](../../editions/en/trees.md)
