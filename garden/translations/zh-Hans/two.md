# 两次修复，同一列火车

[📚 伊甸园导览](guide.md) · [English](../../integrations/two-entries.md) · [🌐 15](../README.md)

↪ [另一座果园，一个短语](other.md)

**🟡 用两套测试检验相同的改动** · [繁體中文](../../integrations/兩行詞.md) · [第一次修复](phrases.md) · [谁写了测试？](credit.md)

这两个中文词都指火车。[第一次改动](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde)保护的是 `列車運行`（A），[后来的改动](https://github.com/BYVoid/OpenCC/commit/a5180266ceec7881fa10e487d4c49f513ba80d9f)保护的是 `火車運行`（B）。如果只用先前的测试评判这两次改动，会怎样？

| 副本中启用的词条 | [早期测试的 13 个部分](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202) | [后期测试的 24 个部分](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202) | 后期测试的整句话都对吗？ |
| --- | ---: | ---: | --- |
| 两条都不用 | 11 | 14 | ❌ |
| 仅 A | 13 | 16 | ❌ |
| 仅 B | 11 | 22 | ❌ |
| 两条都用 | 13 | 24 | ✅ |

早期测试根本没有考查 B。在较长的后期测试中，只有 A 能修好第 1 和第 2 部分，只有 B 能修好第 4 至第 11 部分。其余 14 个部分原本就能通过。测试稍有不同，能看出来的贡献就不同。

## 我们在统计什么？

先加 A，再加 B。然后从头开始，顺序反过来。对每个词条，算出它在这两种顺序下分别增加了多少，再取平均。

| 问题 | A 的平均增量 | B 的平均增量 |
| --- | ---: | ---: |
| 早期测试中多通过了几个部分？ | 2 | 0 |
| 后期测试中多通过了几个部分？ | 2 | 8 |
| 后期测试的整句话都通过了吗（通过计为 1）？ | 1/2 | 1/2 |

最后一行只看整句话。无论顺序如何，都是第二个加入的词条让整句话通过。两个词条各有一次排在第二。给同一短语多加几个例子，就可能让它的权重看起来更大。这些数值只描述给定条件下对一项测试的影响，无法据此决定个人份额，也无法确定有多少人受益或产生了几项独立成果。

## 再往前看

始终用同样的 24 个部分测试，[十月的词典](https://github.com/BYVoid/OpenCC/blob/bcf847cf3fbd79c74779567f9a491ea8ab878183/data/dictionary/TWPhrases.txt#L734)通过了 14 个。[加入 A 前](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786)通过 14 个，加入 A 后通过 16 个。[加入 B 前](https://github.com/BYVoid/OpenCC/blob/7a1d203d6f62c8917abf96da25f5d8bb1ffd6dd2/data/dictionary/TWPhrases.txt#L138)通过 16 个，加入 B 后通过 24 个。两次通过 14 个时，没通过的部分完全相同。两次通过 16 个时也是如此。两次修复之间还有其他词条改过。这些版本快照无法证明这两个短语在更早的时候从未转换正确。

页首表格只用[加入 B 后的词典](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536)，在内存中暂时去掉选定的词条。“仅 B”是假设出来的组合。我们还用全部 24 个部分测试了本地安装的 OpenCC 1.1.7，搭配相同的文本词典。哪些匹配、哪些不匹配，两边结果一致。引擎和这项小型[比较](../../integrations/two-entries.ts)用的是同一套测试和同一份预期文本。

<details>
<summary>重做这项比较</summary>

第一条命令使用虚构的本地对照用例。第二条命令核查七个固定版本的公开数据文件。它只按一个转换方向重测这个案例，不会安装或运行上游项目。

```sh
bun test ./integrations/two-entries.test.ts
bun run integrations/two-entries.ts --fetch
```

</details>

❓ 开工前，求助者需要看到哪些内容正确显示？改动后，哪些用法仍应保持正常？

## 🟡 如果再加一条词条就能兼顾两种用法呢？

只在副本中加一个较短的词条 C，即 `車運行`。受测词典原本没有这个词条。这是虚构的备选方案，并不表示项目应该采用它。

| 使用后期测试 | A | B | C |
| --- | ---: | ---: | ---: |
| 先启用三个词条。每次去掉一个，原来正确的部分会少几个？ | 0 | 0 | 0 |
| 在六种加入顺序下，平均多通过几个部分 | 1 | 4 | 5 |
| 只有整句全对才计分时的平均增量 | 1/6 | 1/6 | 4/6 |

单用 C 就能通过全部 24 个部分。A 和 B 一起用也能做到。六种顺序中，有四次是加入 C 后整句才通过，A 和 B 则各有一次。即使最后得到的句子完全一样，改变备选方案也会改变这些数字。当时的实际工作里没有 C，事后想出这个词条不能算作当年的贡献。

这 323 个用例来自[后期文件](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json)，其中 117 个给出了这个转换方向的预期答案。除火车用例外，其余 116 个输入里都没有那个较短短语的简体或繁体写法。对这 116 个输入中的每一个，本地引擎在八种组合下的输出都相同。其中只有 65 个输出符合给定答案。我们用本地 1.1.7 版引擎搭配较新的地区词典，其他处理步骤保持原样。其余 51 处差异的原因仍未查明。

运行 `bun run integrations/substitute.ts --fetch`，核对[八种组合和逐字检索](../../integrations/substitute.ts)。这条命令使用小型比较程序和两个公开文件。完整引擎的运行是另一次本地核查。[最后一项练习](../../integrations/two-entries.test.ts)说明了为什么每个新例子的预期答案都需要各自的证据。

[换用其他词典后，哪些答案变了？](changes.md) 在同样的 116 个输入中，有一次比较发现 29 个原本不匹配的答案变得匹配，另有四个原本匹配的答案不再匹配。
