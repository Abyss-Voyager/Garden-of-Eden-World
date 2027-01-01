# The train that ran like a program

**🟡 Try one change** · [繁體中文](火車和程式.md) · [How to contribute](../CONTRIBUTING.md)

[🟡 Compare the next correction with this one on the very same test.](two-entries.md)

> A tool translates “the train runs” using the word for executing an instruction. Fix the train. Can we still run a program?

The public [OpenCC patch](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) changes a phrase table used for Chinese conversion. In this direction, one extra entry keeps the train phrase together. Try the first row and predict what happens to the last one.

| Input | Before | With the entry |
| --- | --- | --- |
| 列车运行 · a train in operation | 列車執行 | 列車運行 |
| 列车运行图 · a train diagram | 列車執行圖 | 列車運行圖 |
| 列车执行任务 · a train carrying out a task | 列車執行任務 | 列車執行任務 |
| 运行程序 · run a program | 執行程式 | 執行程式 |

**What changed?** Read the [earlier dictionary](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786-L787), then the [new entry](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/data/dictionary/TWPhrases.txt#L134). The earlier table allowed a match inside the train phrase. With the added entry, the longer phrase wins. A blanket replacement would also change the third row.

## One test, thirteen parts

We kept the [same test input and expected text](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202) for three runs. Compare the thirteen parts separated by spaces.

| Which table? | Matches | Whole line |
| --- | ---: | --- |
| Parent version | 11 of 13 | Fails |
| Corrected version | 13 of 13 | Passes |
| Same corrected version with that entry disabled in memory | 11 of 13 | Fails |

The first two parts changed. A local OpenCC 1.1.7 engine, using its usual conversion stages with the Taiwan phrase table supplied as text, gave the same pattern for both the full line and its parts. The [small reader](word-check.ts) checks just this vocabulary and direction. It converts ten characters for this sample and selects the longest matching phrase, using the first listed value.

This checks the effect of a particular entry under one test. The change to the reverse dictionary, other phrases and versions, actual adoption and the value of a reward are separate questions. Thirteen parts of a test do not create thirteen separate achievements.

<details>
<summary>Run the small reader</summary>

From the project root, the following commands use Bun. No extra packages are needed. The first two stay offline.

```sh
bun run integrations/word-check.ts
bun test ./integrations/word-check.test.ts
```

The following optional command reads only two matching revisions of the public table and one test file. It checks the file fingerprints before reading the data. It runs no downloaded code. A missing file, changed data or unexpected result stops the check.

```sh
bun run integrations/word-check.ts --fetch
```

</details>

❓ Can you give a sentence in your language where one word fits a machine but sounds strange for a train? Keep one example that should change and another that must stay the same.

## Who set the answer?

[Issue #1313](https://github.com/BYVoid/OpenCC/issues/1313) opened on 2026-06-14. Its current text objects to turning `列車運行` into `列車執行`. Its recorded update on 2026-11-12 predates [the proposed fix](https://github.com/BYVoid/OpenCC/pull/1550) on 2026-12-18. The two accounts differ. That does not establish who controlled them or the day this sentence was written. [Taiwan Railways, March 2024, item 3604](https://tip.railway.gov.tw/tra-tip-web/tip/file/bea9bea6-4196-4fda-b04f-60012c32a06f#page=34) also uses the phrase. That shows usage in one setting.

| What was already on record? | Before | After |
| --- | ---: | ---: |
| [Original ten parts](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/test/testcases/testcases.json#L2196-L2202) | 10/10 | 10/10 |
| First new part, the train wording raised earlier | 0/1 | 1/1 |
| Two other new parts supplied with the fix | 1/2 | 2/2 |

The old test missed the train. The report named the problem, while the exact three new test pairs came with the change. Counting the old version again with the entry disabled repeats the comparison. A test and its answer can agree even when both are wrong. [Compare both test files](key-history.ts) with `bun run integrations/key-history.ts --fetch`. It checks the two tables and both test files as data.
