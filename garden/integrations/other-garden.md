# Another orchard, one short phrase

🟡 [Which copy contains all three entries? Try a second answer for part 14.](packed.md)

🟡 [The two train entries](two-entries.md) · [Find the original record](../research/outcomes/desk.md)

A short phrase we tried as a substitute in one dictionary really appears in [another dictionary](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199). Can we trace what changed for a reader?

## Cover two rows with your finger

Use the same [24 parts of a test from OpenCC](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202) every time. Change only which of three entries are visible in a copy of the other dictionary. C preserves [`車運行`](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199). D preserves `運行時間`. E changes `運行時` to `執行時期`. [The last two overlap](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L1121-L1128).

| Visible | Matches out of 24 | Output for part 14 |
| --- | ---: | --- |
| — | 14 | `執行時間` |
| C | 24 | `執行時間` |
| D | 14 | `運行時間` |
| CD | 23 | `運行時間` |
| E | 13 | `執行時期間` |
| CE | 23 | `執行時期間` |
| DE | 14 | `運行時間` |
| CDE | 23 | `運行時間` |

Start with CDE. Hide D alone. The total stays at 23, yet the output changes. Start again and hide E alone. The output stays the same. Hide both and part 14 matches the answer `執行時間`. The score reaches 24.

Now start with all three hidden. Turn on D alone. Part 5 about a train, `火车运行时间`, starts matching. Part 14, `运行时间`, stops matching. The total stays at 14. Which sentence did the reader need?

## What can we trace?

All dates are in December 2026, UTC. On the 20th the entry `列車運行` appears in [OpenCC](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) and later in [opencc-fmmseg](https://github.com/laisuk/opencc-fmmseg/blob/413af44dae9bf7f4dbfcbb5d19c2f3b7a9ba9fee/dicts/TWPhrases.txt#L170). On the 26th [a proposal about trains](https://github.com/BYVoid/OpenCC/pull/1564) opened in OpenCC. Later that day [opencc-fmmseg replaced the longer entry](https://github.com/laisuk/opencc-fmmseg/commit/7c1af3cafd3092a27328337191ae475e012b2824) with C and added D. On the 27th OpenCC [merged a different entry](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536), `火車運行`.

Dates alone cannot tell us who borrowed an idea. A [second check of a ledger](../research/outcomes/desk.md) documents a use here. To show that a different group benefited, look for its own task, what happened before and after, and what else changed. ❓ We still lack that evidence for these readers.

[Our small comparison](other-garden.ts) and a local OpenCC 1.1.7 check agreed on all eight rows. In the local check we kept the installed `s2twp` settings and replaced only the Taiwan phrase table. We did not run the other project's software. This test measures agreement with one answer key. A different key can reverse the comparison.

[Offline examples](other-garden.test.ts) · [Check the two public data files](other-garden.ts)

```sh
bun test ./integrations/other-garden.test.ts
bun integrations/other-garden.ts --fetch
```
