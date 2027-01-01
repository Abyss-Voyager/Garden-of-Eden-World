# 对调两行记录，会改变某个项目的份额吗？

[📚 伊甸园导览](guide.md) · [English](../../research/conditions/replay.md) · [🌐 15](../README.md)

🟡 [之前关于舍入的问题](compare.md) · [留个言](note.md)

项目、记录中的月份和操作都不变，只把两行的位置对调。揭晓答案前，先写下你的猜测。**303 笔金额中，有多少笔会变？**

<details>
<summary>核对你的猜测</summary>

**75 笔金额发生了变化。** 这次试验中，2 笔增加，73 笔减少，变化最大的一笔相差 21.63 OP。我们只对调了两条记录的位置。它们涉及同一个开发者和同一款工具，但来自不同月份。

把你的猜测和看到的结果都记下来。要是只留下结果，别人就看不出你有没有改变想法。

变化有多大？这 75 笔取整到小数点后两位之后，增加的合计 21.93 OP，减少的合计 21.99 OP。把整张活动表倒过来读，也有 75 笔发生变化，增加的合计 3,117.33 OP，减少的合计 3,117.39 OP。两次都是原来的 220 笔零和 8 笔已达上限的金额没变。

这两行只有月份一栏不同。只交换月份，得到的文件和交换两行完全一样。这只能算一次观察。我们读过上游代码，又用自己写的[第二套程序](../../research/conditions/second-approach.ts)重算了原始顺序和完全倒序的结果。

</details>

## 多出来的 0.04 是哪来的？

这个例子以 OP 为代币单位。我们选取了 Optimism 的一轮开发者工具资助，使用了该轮的[五张输入表](https://github.com/ethereum-optimism/Retro-Funding/tree/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/data)和[计算设置](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml)。把我们算出的金额按项目 ID 与[展示的金额](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json)逐一核对，**303 个项目中有 303 个**完全吻合，其中 220 个项目的金额为零。舍入前，我们算出的总额与 500,000 OP 相差不到百万分之一 OP。逐行舍入，保留两位小数，结果有 44 笔上调，31 笔下调，合计 500,000.04 OP。

我们在自己的计算中重现了这个差额。[公开的文件](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L212-L217)只用于展示，无法证明它由哪一次计算生成，也无法证明是否有人收到过款项。

## 记录相同，顺序不同

| 试验 | 增加 | 减少 | 不变 | 合计（OP） |
| --- | ---: | ---: | ---: | ---: |
| 原始顺序 | 0 | 0 | 303 | 500,000.04 |
| 只对调上面那两条记录 | 2 | 73 | 228 | 499,999.98 |
| 把所有活动记录倒序排列 | 39 | 36 | 228 | 499,999.98 |
| 按月份排序，最早的在前 | 42 | 33 | 228 | 500,000.02 |
| 同月的记录连续出现时，只在各自的连续区间内倒序排列 | 0 | 0 | 303 | 500,000.04 |
| 只把软件包记录倒序排列 | 0 | 0 | 303 | 500,000.04 |

把每一行都和原始顺序下的结果比较。有两项试验的总额相同，都是 499,999.98。把所有活动记录倒序排列时，单笔金额的最大变化是 459.11 OP。所有试验中，符合条件的项目都没变。

**为什么这里的顺序很重要？** 想象一根水管分成东西两支。西支的权重是 1，东支先后有两个读数，分别是 1 和 3。只保留最后读到的值，东西两支的权重比就是 3 比 1。把同一叠记录纸条倒过来读，权重比就变成了 1 比 1。

[计算过程](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L125-L135)使用了 [PageRank](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L500-L563)。同一条有向连接再次出现时，[关系图](https://networkx.org/documentation/stable/reference/classes/generated/networkx.DiGraph.add_weighted_edges_from.html)就会更新这条连接的权重。只有大于零的权重才会进入图中。在文件里后读到的记录，时间可能反而更早。[分配环节](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L53-L74)要分的是一笔固定预算，因此某处的变化也可能影响其他项目。

## 什么情况会改变结论？

完成全部活动记录的倒序试验后，我们又试了只对调两条记录。我们按文件顺序查找开发者和工具的组合。对每个组合，只看权重大于零的记录，检查其中第一条和最后一条是否来自不同月份。找到第一个符合条件的组合后，我们只对调了这两条记录的位置。另一项试验只把[停止计算的容许误差](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.link_analysis.pagerank_alg.pagerank.html)从 `1e-8` 改成 `1e-12`。这项改动使 6 笔金额各变化了 0.01 OP。

用两套分别编写的程序计算，无论按原始顺序，还是把所有活动记录倒序排列，两套程序得出的金额都彼此一致。它们参考的是同一份上游计算方法。只对调两条记录是后续试验。这些试验无法说明任何人的意图，也无法说明社区希望采用哪种顺序。

❓ 哪种顺序会影响这项任务？试着把一本记录簿的页序颠倒，保持日期不变。然后再试着改动日期本身。[试试少一页会怎样](missing.md)。

[离线示例](../../research/conditions/replay.test.ts) · [自行复算（可选）](../../research/conditions/replay.ts) · [分数如何传给分配程序](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L138-L165)

在项目根目录运行 `bun test ./research/conditions/replay.test.ts` 时，用的是虚构数据。使用 Bun 1.3.14 运行 `bun run research/conditions/replay.ts --fetch` 时，程序会下载 7 个指定的公开数据文件，核对文件指纹，并输出总额和各项计数。名称以 `Cents` 结尾的金额字段以百分之一 OP 为单位。
