# 资源

[伊甸园](README.md) · [六棵树](garden.md) · [白皮书](preface.md) · [所有语言](../README.md)

| 点进去看 | 在讲什么 |
| --- | --- |
| 💧 [**换一项资源**](#swap) | 能用、谁能用、做成什么 |
| 🔭 [**向外找公共财**](#outside) | 借现成的，再回馈回来 |
| 🔄 [**交接和阶梯**](#handover) | 谁来接，怎么开放 |
| 🗂️ [**区块链资源图鉴**](#fieldguide) | 五大类，查得到出处 |

<sub>框里是园主的原话，后面是讲的时间（台北）。只拿掉口头语和重复，听错的字改回来，中间跳过的用……。“还缺什么”是还没讲定的。怎么分类是 AI 先排的，园主可以改。</sub>

---

<a id="swap"></a>

![资源 · 区块链资源图鉴 · 一张凭证，真的能让水流出来吗？ · 假想练习 · 可用资源 · 水泵还能用两小时 · 使用权 · 谁能启动水泵？ · 成果 · 水送到了几座果园？ · 有算力凭证，还缺什么才能证明有贡献？](assets/res.png)

---

<a id="outside"></a>

## 第二片叶 · 向外找公共财

> 探索 GitHub 的公共财嘛，然后再回馈到几棵树上面嘛。　<sub>01-01 10:39</sub>

<details>
<summary>🔭 借谁的，怎么开始？</summary>

> 其实软体我们都是借用开源的嘛。　<sub>01-01 09:05</sub>
>
> 其实伊甸园就是长在所有 GitHub 的核心基础上面嘛。　<sub>12-31 13:32</sub>
>
> 我们把他们项目加起来，我们自己用啊。　<sub>12-31 16:18</sub>
>
> 我们用测试币试的，连钱都不用放了。　<sub>12-31 16:18</sub>
>
> 离我们最近的要先解决的。　<sub>12-31 13:22</sub>

❓ **还缺什么：** 第一圈要借哪几家的零件。

</details>

---

<a id="handover"></a>

## 第三片叶 · 交接和阶梯

> 金字塔的想法很好啦，就是有阶梯式，但是你不能限制他做什么。　<sub>01-01 09:48</sub>

<details>
<summary>🔄 两块积木，还缺什么？</summary>

- **🔄 迭代和交接：** 环境变了跟着改，该退场有人接（01-01 09:32、09:35）。
  <br>❓ 还缺：谁来接，怎么交
- **🪜 阶梯：** 有阶梯，慢慢开放。但不能限制谁做什么，也不用社会标准挑人（01-01 09:45、09:48、09:50）。
  <br>❓ 还缺：阶梯管什么

</details>

---

<a id="fieldguide"></a>

## 区块链资源图鉴

资源可以是可用的能力、数据、权利或资产。链上记录、实际供给和最后成果要分开查。各链用语不同，这份图鉴从常见种类开始，留给社区补充。

🟡 可以借两小时的电脑，实际只跑一小时。工具帮了三座果园，还要看三座果园各自的验收。可用两小时、用了多久、最后做成什么，分开记。

<details>
<summary>计算与空间</summary>

- **算力**　处理器执行计算的能力。中央处理器（CPU）和图形处理器（GPU）可在链外跑任务。机时记投入，同样时间在不同设备上可能完成不同工作。
- **区块空间**　一个区块能收的交易和数据有限。手续费是支付的成本。
- **资源计量**　以太坊用 Gas 衡量计算工作量，Solana 用计算单位（CU）。波场的带宽计交易字节，能量计合约计算，投票权另计。
- **状态与存储**　链上状态保存当前数据，链外存储可放大文件。星际档案系统（IPFS）的内容地址标识一份数据，长期保存仍需有人负责。

**原始资料**　[以太坊用量](https://ethereum.org/en/developers/docs/gas/) · [链外计算](https://docs.iex.ec/protocol/proof-of-contribution) · [区块](https://ethereum.org/en/developers/docs/blocks/) · [Solana 费用](https://solana.com/docs/core/fees) · [波场资源](https://developers.tron.network/docs/resource-model) · [档案保存](https://docs.ipfs.tech/concepts/persistence/)

</details>

<details>
<summary>网络与验证</summary>

- **节点与共识**　节点传递及检查数据。不同网络用工作量或质押等方式决定共同账本。
- **交易与确认**　交易请求改变状态。送出、收入区块、达到最终性分属不同阶段。交易被收录后也可能执行失败，还要查执行结果。
- **数据可用性**　验证时取得必要数据的能力。长期保存还要另行安排。
- **扩容与证明**　第二层网络可批次处理交易。证明或争议机制按协议检查结果。

**原始资料**　[节点](https://ethereum.org/en/developers/docs/nodes-and-clients/) · [权益证明](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/) · [工作量证明](https://ethereum.org/en/developers/docs/consensus-mechanisms/pow/) · [交易结果](https://solana.com/docs/core/transactions) · [数据可用性](https://ethereum.org/en/developers/docs/data-availability/) · [扩容](https://ethereum.org/en/developers/docs/scaling/)

</details>

<details>
<summary>数据与连接</summary>

- **查询与索引**　远程程序调用（RPC）让应用程序向节点查询。索引把数据整理成容易搜寻的形式。
- **名称与地址**　人类可读的名称可指向地址。名称本身不能证明真实身份。
- **预言机**　把价格、天气等外部数据送给链上程序。来源也可能出错。
- **跨链桥与讯息**　在不同网络传递数据或资产表示。查明信任前提，别把原件和映射重算。

**原始资料**　[节点查询](https://ethereum.org/en/developers/docs/apis/json-rpc/) · [数据索引](https://thegraph.com/docs/en/subgraphs/developing/creating/subgraph-manifest/) · [名称服务](https://docs.ens.domains/learn/what-is-ens/) · [预言机](https://ethereum.org/en/developers/docs/oracles/) · [跨链桥](https://ethereum.org/en/developers/docs/bridges/)

</details>

<details>
<summary>身份与权限</summary>

- **账户与钱包**　钱包协助管理签署权。链上可用账户余额或尚未花费的交易输出记录资产。
- **智能合约与授权**　合约执行程序。角色、额度、多重签名界定谁能做什么。还要查谁能修改、撤销或升级。
- **证明与灵魂绑定身份卡**　签名可核对来源，内容仍要验证。灵魂绑定代币（SBT）不能转让，单靠一张卡无法证明每人只有一张。
- **治理**　提案权、投票权和执行权可能分属不同的人。决议要另查是否已执行。

**原始资料**　[比特币交易](https://developer.bitcoin.org/devguide/transactions.html) · [账户](https://ethereum.org/en/developers/docs/accounts/) · [存取控制](https://docs.openzeppelin.com/contracts/5.x/access-control) · [多重签名](https://docs.safe.global/advanced/smart-account-concepts) · [证明引用](https://docs.attest.org/docs/tutorials/referenced-attestations) · [灵魂绑定标准](https://eips.ethereum.org/EIPS/eip-5484) · [可验证凭证](https://www.w3.org/TR/vc-data-model-2.0/) · [去中心化组织](https://ethereum.org/en/dao/)

</details>

<details>
<summary>资产与公共财</summary>

- **原生币与代币**　原生币可付链上费用。ERC-20 记同质单位，ERC-721 区分个体，ERC-1155 可管理多种资产。
- **稳定币与流动性**　稳定币以追踪目标价值为目的。流动性是能否以可接受的价格完成交换。
- **借贷与份额**　抵押借款有清算与损失风险。金库份额代表对一池资产的权益。计算资产总额时，要避免把份额与底层资产重算。
- **金库、赞助与公共财**　金库可保管资产，赞助有约定用途。伊甸园确认无卡的份额归公共财，王者也不能动。这是社区原则，目前没有启用链上的资金管理。

**原始资料**　[代币标准](https://ethereum.org/en/developers/docs/standards/tokens/) · [稳定币](https://ethereum.org/en/stablecoins/) · [去中心化金融](https://ethereum.org/en/defi/) · [借贷清算](https://aave.com/help/borrowing/liquidations) · [金库份额](https://eips.ethereum.org/EIPS/eip-4626) · [开源资助](https://www.drips.network/solutions/dependency-funding)

</details>

## 下一片叶

❓ 同一台电脑借给两个项目，时段重叠，怎么查实际能用的量？

🟡 拿一项资源来试。只记公开资料，省略个人资料与私密凭证。

- 资源名称、网络与提供方式 ＿＿＿＿
- 数量、单位、可用时段 ＿＿＿＿
- 谁可以使用、谁能撤销 ＿＿＿＿
- 实际用量和证据 ＿＿＿＿
- 带来的成果及验收 ＿＿＿＿
- 是否和其他资源重复计算 ＿＿＿＿

[哲学](philosophy.md) · [数学](mathematics.md) · [经济](economy.md) · [良知](conscience.md) · [资源](resources.md) · [业力](karma.md)

[怎么参与](CONTRIBUTING.md)
