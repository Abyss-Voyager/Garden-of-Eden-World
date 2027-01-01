# 火车怎么成了「列車執行」？

[📚 伊甸园导览](guide.md) · [🌐 15](../README.md)

↪ [两次修复，同一列火车](two.md)

**🟡 试改一个地方** · [English](../../integrations/word-check.md) · [怎么参与](CONTRIBUTING.md)

> 台湾地区的繁体用法中，火车在「運行」，电脑在「執行程式」。工具分得出来吗？

看一笔真实的 [OpenCC 修补](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde)。这个转换方向的词表只多了一行，让工具把「列車運行」合起来读。先看第一行，猜猜最后一行会不会跟着变。

| 原始简体 | 修补前的繁体 | 修补后的繁体 |
| --- | --- | --- |
| 列车运行 | 列車執行 | 列車運行 |
| 列车运行图 | 列車執行圖 | 列車運行圖 |
| 列车执行任务 | 列車執行任務 | 列車執行任務 |
| 运行程序 | 執行程式 | 執行程式 |

**可以自己看哪里？** 先看[原有的两条词](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786-L787)，再看[添加的那一行](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/data/dictionary/TWPhrases.txt#L134)。原本会抓到火车后面的「運行」，现在先抓到较长的「列車運行」。如果把所有「執行」都换成「運行」，第三行也会被改坏。

## 同一题，切成十三段

三次都拿[同一份题目和预期答案](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202)，用空格切成十三段核对。

| 换哪份词表？ | 答对几段？ | 整句 |
| --- | ---: | --- |
| 修补前 | 11／13 | 没过 |
| 修补后 | 13／13 | 通过 |
| 只在内存里把这一行关掉 | 11／13 | 没过 |

改变的是头两段。用电脑里已有的 OpenCC 1.1.7，沿用原本转换步骤，只把台湾地区词表换成文本版，整句和逐段查都得到这个结果。[小练习程序](../../integrations/word-check.ts)只重演这一题、这一个方向，先换题目里十个简体字，再比对最长的词，取第一个候选。

验到这里，能说这一行改变了这一题的结果。反向转换、别的句子、哪些人用过、该分多少，都要另查。拆成十三段看，也不会多出十三份功勋。

<details>
<summary>给想自己重跑的人</summary>

在项目根目录用 Bun（运行工具）执行下面两行命令。第一行查看四个例子，第二行做离线检查。无需安装其他依赖包。

```sh
bun run integrations/word-check.ts
bun test ./integrations/word-check.test.ts
```

下面一行多了 `--fetch`（读取公开数据），只读两版词表和一份题目。先核对文件指纹，不运行下载来的程序。找不到文件、内容改了或答案不符，都会停止。

```sh
bun run integrations/word-check.ts --fetch
```

</details>

❓ 你熟悉的语言里，还有哪个词用在机器上很顺，放到火车上却很怪？留一句应该改的，再留一句绝对不能改的。

## 谁先写下答案？

[第 1313 号问题](https://github.com/BYVoid/OpenCC/issues/1313)于 2026-06-14 提出。现存文字指出「列車運行」不该变成「列車執行」。最后一次更新记录是 2026-11-12，另一个账号在 2026-12-18 [提交修复](https://github.com/BYVoid/OpenCC/pull/1550)。可以看出先后顺序，但无法确认两个账号背后是不是同一个人，也不知道这句话具体写于哪天。[台铁 2024 年 3 月的资料第 3604 项](https://tip.railway.gov.tw/tra-tip-web/tip/file/bea9bea6-4196-4fda-b04f-60012c32a06f#page=34)也用了「列車運行」。这说明当时有人这样使用这个词。

| 考的是什么？ | 修复前 | 修复后 |
| --- | ---: | ---: |
| [原有的十段](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/test/testcases/testcases.json#L2196-L2202) | 10／10 | 10／10 |
| 新增的第一段，之前有人指出的火车用语 | 0／1 | 1／1 |
| 随修复新增的另两段 | 1／2 | 2／2 |

旧试卷没考到火车。有人先提出问题，三组具体的输入和答案则随修复一起提交。停用新增的那一行就回到了旧词表，相当于把同一次对照再看一遍。如果连答案都写错了，程序照样可能得满分。用 `bun run integrations/key-history.ts --fetch` 可以[比较新旧试卷](../../integrations/key-history.ts)，只读取两个版本的词表和试卷。
