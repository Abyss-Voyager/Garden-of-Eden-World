# Two fixes, one train

🌱 The substitute C is hypothetical in this test. [Another project actually uses that entry.](other-garden.md)

**🟡 Try the same changes on two different tests** · [繁體中文](兩行詞.md) · [The first fix](word-check.md) · [Who wrote the test?](../research/outcomes/credit.md)

Both Chinese words refer to trains. The [first change](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) protects `列車運行` (A). The [later change](https://github.com/BYVoid/OpenCC/commit/a5180266ceec7881fa10e487d4c49f513ba80d9f) protects `火車運行` (B). What happens if we judge both by the earlier test?

| Entries active in one copy | [Earlier 13 parts](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202) | [Later 24 parts](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202) | Later sentence entirely correct? |
| --- | ---: | ---: | --- |
| Neither | 11 | 14 | ❌ |
| A alone | 13 | 16 | ❌ |
| B alone | 11 | 22 | ❌ |
| Both | 13 | 24 | ✅ |

The earlier test never asks about B. On the longer one, only A fixes parts 1 and 2. Only B fixes parts 4 through 11. The remaining 14 already passed. A small difference in the test changes which work we can see.

## What do we count?

Try adding A first and then B. Start over and reverse the order. Average what each adds in those two orders.

| Question | A adds on average | B adds on average |
| --- | ---: | ---: |
| How many more parts pass on the earlier test? | 2 | 0 |
| How many more pass on the later test? | 2 | 8 |
| Does the entire later sentence pass, counting a pass as 1? | 1/2 | 1/2 |

For the last row, the second entry completes the sentence in either order. Each goes second once. Counting extra examples of the same phrase can increase its apparent weight. These are effects on one test under stated conditions. They cannot set a person's share, the number of people helped or the number of separate outcomes.

## Looking farther back

Using the 24 parts throughout, [an October dictionary](https://github.com/BYVoid/OpenCC/blob/bcf847cf3fbd79c74779567f9a491ea8ab878183/data/dictionary/TWPhrases.txt#L734) scored 14. Immediately [before A](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786) it scored 14, after A it scored 16, [before B](https://github.com/BYVoid/OpenCC/blob/7a1d203d6f62c8917abf96da25f5d8bb1ffd6dd2/data/dictionary/TWPhrases.txt#L138) it scored 16 and after B it scored 24. The same parts failed in both readings of 14 and in both readings of 16. Other entries changed between the two repairs. These snapshots cannot show that the phrases had never worked before.

The top table uses only the [dictionary after B](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536) with selected entries omitted in memory. B alone is a hypothetical combination. We also ran the 24 parts through an installed OpenCC 1.1.7 with the same text dictionaries. The matches and misses agreed. The engine and the small [comparison](two-entries.ts) share the same test and expected text.

<details>
<summary>Repeat the comparison</summary>

The first command uses invented local controls. The second checks seven public data files at fixed revisions. It only replays this case in one direction. It does not install or run the upstream project.

```sh
bun test ./integrations/two-entries.test.ts
bun run integrations/two-entries.ts --fetch
```

</details>

❓ Before work begins, what does the person asking for help need to read correctly? What should still work after the change?

## 🟡 What if another line can do both jobs?

In a copy only, add a shorter entry C, `車運行`. It was absent from the tested dictionary. This is an invented alternative, with no claim that the project should adopt it.

| With the later test | A | B | C |
| --- | ---: | ---: | ---: |
| Start with all three. How many correct parts are lost by leaving one entry out? | 0 | 0 | 0 |
| Average extra parts over all six joining orders | 1 | 4 | 5 |
| Average gain when only a complete sentence counts | 1/6 | 1/6 | 4/6 |

C alone passes all 24 parts. A and B together do too. In the six orders C completes the sentence four times. A and B each complete it once. Changing the available alternatives changes these numbers even though the final sentence reads the same. C was absent from the original work. No historical credit follows from inventing it later.

Of 323 cases in the [later file](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json), 117 supply an answer in this direction. None of the other 116 inputs contain the shorter phrase in either script. Across all eight combinations the local engine produced identical text on those 116. Only 65 of those texts matched the supplied answers. We used a local 1.1.7 engine with a later regional dictionary and left its other steps in place. We have not identified the cause of the other 51 differences.

Run `bun run integrations/substitute.ts --fetch` for the [eight combinations and the literal search](substitute.ts). This uses the small comparison and two public files. The full engine run was a separate local check. The [last exercise](two-entries.test.ts) shows why a new example needs its own evidence for the expected answer.

[Which answers changed when we swapped other dictionaries?](changes.md) On these same 116 inputs, 29 began to match and four earlier matches were lost in one comparison.
