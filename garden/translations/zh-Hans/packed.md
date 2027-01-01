# 火车时刻表和计算机程序

[📚 伊甸园导览](guide.md) · [English](../../integrations/packed.md) · [🌐 15](../README.md)

🟡 [C、D、E 三个词条](other.md) · [保存下来的八条观察记录](../../integrations/engine-words.csv)

`运行时间` 的结尾该怎么写？[一份铁路文件](https://tip.railway.gov.tw/tra-tip-web/tip/file/2047d45a-bc59-4ae4-b30a-2e6c99e1811c#page=1)用 `運行時間` 来描述时刻表上列出的车次。[一本编程教材](https://jmj.cmgsh.tp.edu.tw/files/AP325_v1.4.pdf#page=19)用 `執行時間` 来表示程序运行所需的时间。这两个例子展示了实际用法，不能当作支持某本词典的选票。

## 只改一个参考答案，所有输出保持不变

第 14 项只给了一个短语，看不出它用在什么句子里。右栏里，我们试着把 OpenCC 的参考答案换成铁路文件的说法。这样就有了我们自己编的第二套参考答案。

| 可见的词条 | OpenCC | 第 14 项用铁路文件的说法 |
| --- | ---: | ---: |
| — | 14 | 13 |
| C | 24 | 23 |
| D | 14 | 15 |
| CD | 23 | 24 |
| E | 13 | 13 |
| CE | 23 | 23 |
| DE | 14 | 15 |
| CDE | 23 | 24 |

请从上往下看这两栏。左栏里，只显示 C 就有 24 项与参考答案一致。右栏里，无论显示 CD 还是 CDE，24 项都能对上。两栏里的程序输出一字不差。我们只改了核对时问的问题。

接着，我们把上面的例子稍作改写，又试了两段输入文本 `列车在同区间排定之运行时间` 和 `程式的运行时间`。这次只看结尾。八种设置中，四种与铁路文件的用词一致，两种与编程教材的用词一致，没有一种能同时对上。这两次检查单独计算，不计入那 24 项。

## 我们核对的是哪一份文件？

我们从[默认构造函数](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/opencc.rs#L109-L116)一路查到[加载数据的代码](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/dictionary_lib/dictionary_maxlength.rs#L188-L225)。随程序打包的台湾用语词表中，1,277 个用于查词的键和每个键对应的首选转换结果都与文本文件一致。[另一项测试](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_dictionay_maxlength_roundtrip.rs#L106-L111)指定的是同名的另一个文件。那份文件的词表有 849 个查找键，三个词条都不在里面。

❓ 我们查了直接放在 [tests](https://github.com/laisuk/opencc-fmmseg/tree/7c1af3cafd3092a27328337191ae475e012b2824/tests) 目录下的 11 个 Rust 文件，想找出有关火车或时间的例句。简体字和繁体字都查过了，没找到与 `車運行` 或 `運行時間` 完全相同的字符串。[该目录里的两项测试](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_opencc_fmmseg.rs#L63-L79)检查的是别的词。我们能确认这个版本的源代码附带了哪些词条。至于某位读者有没有用到这些词条、有没有从中受益，目前还不清楚。

[保存下来的各行记录](../../integrations/engine-words.csv)来自本机上的 OpenCC `1.1.7+ds1-1ubuntu0.1`。我们只改了 `s2twp` 里的台湾用语词表。各项按原顺序排列，每个 Y 表示该项与参考答案一致。我们单独转换了每段文字的开头。最后两列保留的是完整输出中接在这些开头之后的部分，也就是结尾。[离线测试](../../integrations/packed.test.ts)读取这些记录。[可选的对比程序](../../integrations/packed.ts)读取四份固定的公开数据文件，再用我们写的小型匹配程序核对这 24 项。两条命令都不会重新运行本机的转换引擎或另一个项目的程序。

```sh
bun test ./integrations/packed.test.ts
bun integrations/packed.ts --fetch
```
