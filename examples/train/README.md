# Can a train execute?

[Home](../../README.md) · [繁體中文](README.zh-Hant.md) · [15 languages](../../LANGUAGES.md) · [Try a pair of your own](../../CONTRIBUTING.md)

A train **runs**. A computer **executes** a program. A conversion tool was treating both verbs alike. What would break if we changed every occurrence?

| Input | Before | After one entry | What to check |
| --- | --- | --- | --- |
| 列车运行 | 列車執行 | **列車運行** | A train in operation |
| 列车运行图 | 列車執行圖 | **列車運行圖** | A train diagram |
| 列车执行任务 | 列車執行任務 | 列車執行任務 | A train carrying out a task |
| 运行程序 | 執行程式 | 執行程式 | Run a program |

<details>
<summary>Which sentence keeps the repair honest?</summary>

Look at row three. The train is carrying out a task, so replacing every occurrence of 執行 with 運行 would break a sentence that already worked. The new entry matches the longer phrase 列車運行. Row four checks the computer usage.

</details>

## Follow the evidence

| Garden record | What you can check |
| --- | --- |
| 🔍 Report | [OpenCC issue #1313](https://github.com/BYVoid/OpenCC/issues/1313) describes the conversion problem. |
| 🔧 Repair | [Proposed change #1550](https://github.com/BYVoid/OpenCC/pull/1550) and [the dictionary change](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde). |
| 🧪 Check | Compare the [earlier dictionary](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt) and the revised one against [the same test](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202). |
| ❓ Later use | We have no record here of which readers benefited, how long they used it, or what else they needed. |

## Reproduce it

From the repository root, with Bun installed. The example uses TypeScript and Bun’s built-in tests. No additional packages are required.

```sh
bun run examples/train/word-check.ts
bun test
```

The first command prints the four illustrative rows above. The second runs the [offline train tests](word-check.test.ts) and the recognition table checks. To check 13 segments from the public case, opt in to a network read.

```sh
bun run examples/train/word-check.ts --fetch
```

| Dictionary used by the replay | Matches | Differences |
| --- | ---: | --- |
| Before | 11 / 13 | Segments 1 and 2 |
| With the entry | **13 / 13** | None |
| Entry removed in memory | 11 / 13 | Segments 1 and 2 |

[The replay](word-check.ts) checks the fingerprints of three fixed public data files. It makes ten character substitutions needed for this example, then takes the longest matching phrase and its first candidate. It covers one conversion direction and a single test case. Running the full OpenCC engine would be a separate check.

The answer key comes from the revision containing the fix. Removing that line recreates the earlier table, so the last row repeats the comparison. Thirteen matching segments tell us how this case behaves. Measuring real-world use requires evidence from people using it.

[Find another pair](../../CONTRIBUTING.md) · [Who drops out of a code-only list?](../roles/README.md)
