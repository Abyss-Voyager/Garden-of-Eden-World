# 总数会掩盖什么？

[📚 伊甸园导览](guide.md) · [English](../../research/conditions/cross-check.md) · [🌐 15](../README.md)

↪ [对调两行记录，会改变某个项目的份额吗？](replay.md)

[繁體中文](../../research/conditions/總數少說了什麼.md) · [第一次比较](recount.md) · [研究来源](catalog.md)

**问题少了一个，金额反而更多。只缺一行，能同时解释这两个差异吗？**

## 1 · 把问题数和悬赏笔数分开统计

金额栏加总的是悬赏金额。“已支付”是研究小组给问题加的标签。表中没有付款收据。

| Bountysource 记录 | 问题数 | 悬赏笔数 | 悬赏金额（美元） |
| --- | ---: | ---: | ---: |
| 已关闭且已支付 | 1,508 | 2,402 | 218,624 |
| 核查时仍未关闭 | 1,308 | 2,125 | 146,435 |
| 已关闭且未支付 | 692 | ? | 41,856 |
| 三组之和 | 3,508 | ? | 406,915 |
| 论文表 2 | 3,509 | 5,445 | 406,425 |

<details>
<summary>两个总数能同时对上吗？</summary>

我们统计了[数据文件](https://github.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/blob/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv)中不重复的问题，把 `I_B_cnt` 和 `I_B_total_value` 按 `Label` 分组。这样只能核对前两行。第三行来自[图 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6)和[第 8.1 节](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=12)。

与[表 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5)相比，这三组合计**少了一个问题，却多了 490 美元**。只补一个悬赏金额为零或正数的问题，无法让两个总数同时对上。我们没有缺失那组的逐行记录，也不知道不同版本之间的差异如何核对。同一个问题可以有第二笔悬赏。

</details>

## 2 · 四舍五入能解释多出的 0.04 吗？

[公布的 303 项提案](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json)所列金额合计为 500,000.04 OP，[预算](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml#L76-L79)为 500,000 OP。其中 220 项金额为零，8 项达到 25,000 的上限，另有 75 项金额为正。[分配程序](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L33-L78)默认将每行金额四舍五入到小数点后两位，[调用方](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L71-L89)保留了这一设置。

🟡 设想四舍五入前有三份不同的清单。以公布的金额为起点，只在那 75 项中，按文件顺序改动最前面的几项。每份虚构清单在四舍五入前的总额都是 500,000。

| 减去多少 | 四舍五入后 | 与公布金额不同的行数 |
| --- | ---: | ---: |
| 每行减 0.001，共减 40 行 | 500,000.04 | 0 |
| 每行减 0.004，共减 10 行 | 500,000.04 | 0 |
| 每行减 0.01，共减 4 行 | 500,000.00 | 4 |

其中两份虚构清单经四舍五入后，每一行都与公布的金额相同。这提供了一种可能的解释。仅凭[公布结果的文件](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L228-L241)，无法确定舍入前的金额、具体是哪次运行产生了这些数字，或任何人实际收到了多少。

🟡 **如果四舍五入前的总额不同呢？** 前三次试验都刻意让各行合计减少 0.04。现在让那 75 项中的每一项都可以增加或减少，最多变动 0.004，每次变动千分之一。其他行保持不变。同一份显示结果可对应 **601 个不同的总额**，从 499,999.740 到 500,000.340。例如，按每项增加 0.004 计算，选 10 项来加（共 75 项），舍入前的总额就是 500,000.08。我们核查了限定范围内的每个总额，仍无法据此判断分配程序实际上能产生哪些清单。

## 3 · 同一户同时满足了三项条件吗？

🟡 另一个果园检查三项条件，分别是能否用上水、供水是否及时和水质如何。东边和西边的地块数量相同。

| 地点 | 能否用上水 | 供水是否及时 | 水质 | 本行最低值 |
| --- | ---: | ---: | ---: | ---: |
| 东 | 90% | 60% | 90% | 60% |
| 西 | 60% | 90% | 90% | 60% |
| 先按列求平均 | 75% | 75% | 90% | 75% |

先取每行的最低值，再对两个结果求平均，得到 **60%** 。先对每列求平均，再取最低值，得到 **75%** 。两个结果都无法指出哪些地块同时满足了三项条件。

[另一项饮用水研究的表 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/table/t2/)中，有 25 项调查报告了全部三项指标，调查总数为 27 项。另外两项没有报告需要用水时是否有水可用。在这 25 项调查中，每一行的全国三项指标最低值，都高于按同一户是否同时达标计算的估计值。表中两种估计值相差 0.9 至 20 个百分点。有 9 行甚至连两种估计所用的样本数都不同。

我们比较的是表中列出的数值。[该研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/)使用了调查权重。我们没有重算合并估计值，也没有检验统计显著性，更没有据此推断[另一项印度调查](recount.md)中哪些家庭能用上水。

## 试着自己核对

阅读分配程序的代码，可以看出四舍五入发生在哪一步。下方的公开数据核查只用公布的结果和设置，不运行分配程序。离线测试使用虚构的记录和从论文中抄录的数字。

在项目根目录运行 `bun test ./research/conditions/cross-check.test.ts`，即可核对[离线示例](../../research/conditions/cross-check.test.ts)。也可以选择[核查公开数据](../../research/conditions/cross-check.ts)，程序会联网读取四个文件，核对三份固定版本的输入和调查表中选定的数字。引用自悬赏论文的数字仍需回到原文页面核对。

```sh
bun run research/conditions/cross-check.ts --fetch
```

❓ 如果只能再要一份记录，你会选问题清单、四舍五入前的金额，还是每块地的观察记录？这份记录能解决哪个问题？
