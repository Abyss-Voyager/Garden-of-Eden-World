# 另一座果园，一个短语

[📚 伊甸园导览](guide.md) · [English](../../integrations/other-garden.md) · [🌐 15](../README.md)

↪ [火车时刻表和计算机程序](packed.md)

🟡 [两个与火车有关的词条](two.md) · [查找原始记录](desk.md)

我们在一本词典里试用过一个短语，想用它替换原来的词条。这个短语真的出现在[另一本词典](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199)里。能查出读者看到的内容有什么变化吗？

## 用手指遮住两行

每次都用 [OpenCC 同一组测试中的 24 项](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202)。在另一本词典的副本里，只改变三个词条的显示或隐藏状态。C 让 [`車運行`](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199) 保持原样。D 让 `運行時間` 保持原样。E 把 `運行時` 改成 `執行時期`。[后两个词条有重叠](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L1121-L1128)。

| 可见的词条 | 24 项中与参考答案一致的项数 | 第 14 项的输出 |
| --- | ---: | --- |
| — | 14 | `執行時間` |
| C | 24 | `執行時間` |
| D | 14 | `運行時間` |
| CD | 23 | `運行時間` |
| E | 13 | `執行時期間` |
| CE | 23 | `執行時期間` |
| DE | 14 | `運行時間` |
| CDE | 23 | `運行時間` |

先从 CDE 开始。只遮住 D，仍有 23 项与参考答案一致，但输出变了。重新开始，只遮住 E，输出没变。把这两个词条都遮住，第 14 项就和参考答案 `執行時間` 对上了，总分达到 24 分。

现在先把三个词条都遮住，再只露出 D。关于火车的第 5 项 `火车运行时间` 和参考答案对上了，第 14 项 `运行时间` 却对不上了。总共仍有 14 项对得上。读者需要的是哪一句？

## 我们能查到什么？

以下日期均为 2026 年十二月，按协调世界时（UTC）计算。20 日，词条 `列車運行` 先出现在 [OpenCC](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) 里，随后也出现在 [opencc-fmmseg](https://github.com/laisuk/opencc-fmmseg/blob/413af44dae9bf7f4dbfcbb5d19c2f3b7a9ba9fee/dicts/TWPhrases.txt#L170) 里。26 日，有人在 OpenCC 提交了[一份关于火车的提案](https://github.com/BYVoid/OpenCC/pull/1564)。当天晚些时候，[opencc-fmmseg 把较长的词条换成了 C](https://github.com/laisuk/opencc-fmmseg/commit/7c1af3cafd3092a27328337191ae475e012b2824)，并添加了 D。27 日，OpenCC [合并了另一个词条](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536)，即 `火車運行`。

单凭日期，无法判断谁借鉴了谁的想法。[再次核对账本的记录](desk.md)显示，这里有过一次实际使用。要证明另一群人从中受益，得看他们要完成什么任务、改动前后的结果如何，以及还有哪些变化。❓ 对于这些读者，我们还缺少这样的证据。

[我们做的小对比](../../integrations/other-garden.ts)和本机上的 OpenCC 1.1.7 测试结果完全一致，八行都对得上。本机测试保留了安装时的 `s2twp` 设置，只替换了台湾用语词表。我们没有运行另一个项目的软件。这次测试只看结果能否与一份参考答案对上。换一份参考答案，比较结果就可能反过来。

[离线示例](../../integrations/other-garden.test.ts) · [核对两份公开数据文件](../../integrations/other-garden.ts)

```sh
bun test ./integrations/other-garden.test.ts
bun integrations/other-garden.ts --fetch
```
