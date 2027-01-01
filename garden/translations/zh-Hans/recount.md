# 这笔款付对了吗？余额归零了吗？

[🌱 肥料区 · 等园主筛选](../../compost/README.md) · [🟠 D · 手选样本的局限](../../compost/inbox/2026-12-31/review.md#d)

[📚 伊甸园导览](guide.md) · [English](../../research/conditions/recount.md) · [🌐 15](../README.md)

**🟡 复核示例** · [繁體中文](../../research/conditions/重算.md) · [研究正文](study.md) · [来源](catalog.md)

分期款到账 5，原先约定的总额是 10。收款人没错，这一期的金额也没错。未付余额仍有 5。复核的人究竟在回答哪个问题？

## 只留一列，其余遮住

打开[八个小例子](../../research/conditions/eight.csv)，只露出案例和交易两列。逐个案例查看，只要交易标签重复就做标记，即使两行对应的是不同的资金变动也一样。再露出表格其余部分，看看这种简便判断靠不靠谱。各个案例彼此独立，每例只用一种网络和一种计量单位。S1 中的两笔分配均已获授权。若交易和交易内的位置都一致，重复出现的收据金额指的是同一笔资金变动。

| 示例 | 发生了什么？ | 标签重复了吗？ |
| --- | --- | --- |
| S1 | 同一收款人，经授权把 30 拆成 10 和 20 | 是 |
| S2 | 一笔交易中有两笔资金变动 | 是 |
| S3 | 两笔相互独立的付款 | 否 |
| S4 | 已收到首期 5，约定总额为 10 | 否 |
| S5 | 两本账各自把 30 全额用了一遍 | 是 |
| S6 | 同一笔金额为 5 的分配被记了两次 | 是 |
| S7 | 两个标签下的收款人被对调 | 否 |
| S8 | 用错了资金池 | 否 |

| 要回答的问题 | 合格案例中的误报 | 应复核案例中的漏报 |
| --- | ---: | ---: |
| S1–S8 · 这笔分期款记对了吗？ | 2/4 | 2/4 |
| 同一批记录 · 这笔份额是否仍需处理，包括有没有少付？ | 2/3 | 3/5 |
| [先前的 A–V](../../governance/bounties/examples/matches.csv) · 沿用已有的匹配标记 | 3/7 | 8/15 |

前两行中，只有 S4 的归类发生了变化。[先前的测试](../../research/outcomes/ledger.test.ts)把 L 中尚未付足的份额列为未结。D 在同一个标签下对调了收款人，S7 则涉及两个标签。T 通过了匹配检查，但一张收据上仍有 20 未分配。这些余额要另行核对。例子都是特意挑选的，其中的比例不能用来估计真实错误率。

## 数字能证明什么

| 检查 | 结果 | 局限 |
| --- | --- | --- |
| 同样的 100 块地，做三项测试，每项都有 95 块通过 | 三项都通过的有 85 至 95 块地。至少一项未通过的地块，去重后最多有 15 块。 | 逐项列出未通过的地块，就能区分这些情况。 |
| [1957 年条约，第 148(2) 条](https://eur-lex.europa.eu/legal-content/FR/TXT/PDF/?uri=CELEX%3A11957E%2FTXT#page=126) | 权重依次为 2、4、4、4、1、2，门槛为 12。权重最小的那一票能决定结果的情况有 0 种，共 720 种投票顺序。若还要求至少四名成员同意，就有 12 种顺序能让这一票决定结果，总共仍是 720 种。 | 这是当时采用的表决条件。 |
| [印度，表 6](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=54) | 报告列出的 35 个最小值全部核对无误。供水规律性最低的有 6 行，水质最低的有 19 行，水量最低的有 10 行，没有并列。 | 包括全国汇总行。[这些测量结果](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=52)无法指出哪些家庭同时满足了三项条件。 |
| [Optimism，303 项提案](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) | 未关联软件包的提案中，37 项金额为正，210 项为零。有关联的提案中，46 项金额为正，10 项为零。总额为 500,000.04，[预算为 500,000](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml)。 | 没有收据。0.04 的差额原因尚不清楚。 |
| [悬赏标签](https://raw.githubusercontent.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv) | 1,508 + 1,308 = 2,816 个不同的 ID。再加上[另 692 个（见图 4）](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6)，得到 3,508。 | [表 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5)列出的是 3,509。仅凭差额，无法推断原因，也无法确定缺的是哪一项。 |

<details>
<summary>重新统计</summary>

在仓库根目录用 Bun 运行。第一条命令使用本地示例。第二条命令先检查两个 Optimism 文件和问题表的固定版本副本，再把它们作为数据读取。它不会运行下载的代码。

```sh
bun test ./research/conditions ./research/outcomes/ledger.test.ts
bun run research/conditions/recount.ts --fetch
```

要核对供水数据表，请把链接中的全国报告另存为 `report.pdf`，用 Poppler 的文本读取工具读取 PDF 第 54 页，对应印刷页码第 38 页。[读取程序](../../research/conditions/recount.ts)按原顺序核对四列数字。如果版式不同，请查对原文。

```sh
pdftotext -f 54 -l 54 -layout report.pdf - | bun run research/conditions/recount.ts --table6
```

</details>

❓ 还有哪些情况下，某一步做对了，原先的约定却仍未履行完？

## 认定余款未付前，先核对收据

🟡 两个例子中，原先约定的总额都是 10，账本都分配了 5。再对照第二张表。

| 收据确认的到账金额 | 约定金额减去已分配金额 | 收据金额减去已分配金额 |
| ---: | ---: | ---: |
| 5 | 5 | 0 |
| 10 | 5 | 5 |

两个例子中，账面差额相同。第二个例子中，如果再转 5，收据上的到账总额就会达到 15。要先弄清楚尚未分配的 5 属于哪笔应付款。仅凭一条部分入账记录，无法判断还该汇多少。

[第二张表](../../research/conditions/receipts.csv)为八个例子分别列出资金变动、确认状态和允许的用途。[核查程序](../../research/conditions/receipts.test.ts)先比较两张表，再改动一项事实。在 S6 中，两行相同记录都计入时，两边余额都归零，但重复记录的警告仍在。只计其中一行，两边就各剩 5。两种算法都留下了待复核的问题，任何一种都不能作为付款授权。

另行比对先前的 A–V 案例时，G 和 O 因缺少确认或收据，仍无法判断。如果把 L 算作合格的分期款，同样的简便方法会误报 3 例（共 8 例合格），漏报 5 例（共 12 例需复核）。这里的两张表都是同一位作者编写的虚构示例。若两张表都删去同一行，这笔记录就可能完全查不出来。实际复核时，到账记录必须来自覆盖同一范围的独立来源。

[再核对一列。](compare.md)漏掉一个问题，能同时解释两个总数吗？不同的清单能显示出相同的结果吗？每项条件都满足的是同一户吗？
