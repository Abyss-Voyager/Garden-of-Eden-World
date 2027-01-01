# Reading older references · 舊版資料怎麼讀

[🌍 World Edition](../README.md) · [🧭 繁中全圖](../editions/zh-Hant/garden.md) · [🌱 Compost · 肥料區](compost/README.md)

The World Edition carries a snapshot of the documents, illustrations, code and data. Drafts remain drafts. The two repositories have separate histories. Links in the round logs and indexes open public copies that can include later edits. Dates and identifiers describe the original work. They cannot establish its timing from this copy alone.

世界版收錄圖文、程式和資料。草稿保留原標記，兩版各自存檔。舊索引與各輪連結開啟公開副本，可能含後來的增補。日期與編號記述原始工作，單靠這份副本無法證明當時的先後。

The [inventory](compost/inbox/2026-12-31/inventory.csv) lists the original file identifiers and today’s public links. It covers the 31 December batch. Run commands from the garden directory unless a page says otherwise.

[逐檔清單](compost/inbox/2026-12-31/inventory.csv)列出 12 月 31 日當時的檔案編號，網址指向現行公開檔。園內指令從 garden 資料夾執行，另有說明時依該頁為準。

<a id="key"></a>

## Question sheet and key · 題目和答案

The question sheet and answer key match the recorded files at 7519e5d. The identifiers below let readers check the files in this edition. They cannot show what a reader saw before answering.

這兩份公開檔已與 7519e5d 的檔案逐位元組核對。檔案相同，無法據此證明作答者事前看過什麼。

- [questions.tsv](research/outcomes/replay/languages/questions.tsv)　`3042d5a9457bbc021b7a8c2d17e0b9e34159cdff`
- [key.tsv](research/outcomes/replay/languages/key.tsv)　`a8b6d4c07afdf1fadbbc040cd7dd930cef51ebdd`

[Study · 實驗紀錄](research/outcomes/replay/languages/README.md) · [Run order · 出題順序](research/outcomes/replay/languages/order-plan.md)

<a id="hundred"></a>

## Repeated evidence · 重送同一份證據

The [worked example](research/outcomes/one.md) now uses 100 reports, as recorded in 04cec42. The counter changes how often the same evidence is submitted. It adds no new outcome.

[現在的例子](research/outcomes/解了幾題.md)依 04cec42 改成重送 100 次。示範次數改了，成果仍然只有原來那一件。

<a id="orders"></a>

## Two readings of the same order · 同一張訂單的兩版說明

Compare the actual passages below. The revision adds one note. All amounts belong to a fictional exercise. [Recorded comparison](research/outcomes/replay/languages/clarification-plan.md) · [15 inputs](research/outcomes/replay/languages/clarification-inputs.tsv)

兩個版本只差一段註記。這裡保留當時兩段原文，連結改指公開檔。所有金額都是紙上練習。[試著猜一次](research/outcomes/剩下的七十枚.md)

<a id="before-en"></a>

## Before · a3ef32c

### 🟡 Try it with 100 tokens

Suppose a solver with a card receives 100 tokens. A sponsor separately sets aside U (USDT in this example). A provider offers time on a specified GPU model. Both resources come from outside the commons. The numbers below are illustrative. Redemption rates and availability are not guaranteed.

| Choice | Tokens allocated | What the solver receives |
| --- | ---: | --- |
| Keep or post another bounty | 50 | Keep 50 tokens |
| Exchange 10 tokens for 5 U | 30 | Receive 15 U |
| Exchange 10 tokens for 1 GPU hour | 20 | Use 2 GPU hours |

**Keep 50 tokens and burn 50 after delivery.** Each token can be used once. If the solver receives 15 U but no compute, burn only 30 and keep 70. If neither resource arrives, keep all 100. Record tokens, U, hardware specifications and actual usage separately in the ledger.

<a id="after-en"></a>

## After · 8fd696d

### 🟡 Try it with 100 tokens

> 🟡 Only a confirmed cancellation frees the unused tokens in these examples. If 15 U arrived and the equipment order is unresolved, 50 tokens are available, 20 reserved and 30 burned. [Check the nine cases.](governance/bounties/compute.md)

Suppose a solver with a card receives 100 tokens. A sponsor separately sets aside U (USDT in this example). A provider offers time on a specified GPU model. Both resources come from outside the commons. The numbers below are illustrative. Redemption rates and availability are not guaranteed.

| Choice | Tokens allocated | What the solver receives |
| --- | ---: | --- |
| Keep or post another bounty | 50 | Keep 50 tokens |
| Exchange 10 tokens for 5 U | 30 | Receive 15 U |
| Exchange 10 tokens for 1 GPU hour | 20 | Use 2 GPU hours |

**Keep 50 tokens and burn 50 after delivery.** Each token can be used once. If the solver receives 15 U but no compute, burn only 30 and keep 70. If neither resource arrives, keep all 100. Record tokens, U, hardware specifications and actual usage separately in the ledger.

<a id="before-zh"></a>

## 修訂前 · a3ef32c

### 🟡 試算一次，100 枚怎麼用？

假設一位有卡的解題者領到 100 枚。贊助方另外備妥 U（這裡暫指 USDT），設備提供者另備同型顯示卡的使用時間。兩者都不動用公共財。以下數字只供試算，沒有固定匯率或保證兌付。

| 選擇 | 使用幾枚 | 交付結果 |
| --- | ---: | --- |
| 留著或下次懸賞 | 50 | 保留 50 枚 |
| 每 10 枚換 5 U | 30 | 收到 15 U |
| 每 10 枚換 1 小時算力 | 20 | 使用 2 小時 |

**保留 50 枚，交付完成後銷毀 50 枚。** 同一枚只能用一次。若設備沒有交付，只收到 15 U，就只銷毀 30 枚，保留 70 枚。兩邊都未交付就保留全部 100 枚。帳本分開記代幣、U、設備規格與實際使用時間。

<a id="after-zh"></a>

## 補充後 · 8fd696d

### 🟡 試算一次，100 枚怎麼用？

> 🟡 下面的例子裡，未交付的訂單要確認取消，留住的幣才能再用。收到 15 U、設備訂單還沒查清時，能用 50 枚，保留 20 枚，已銷毀 30 枚。 [看九種情況](社區規則/算力借到了嗎.md)。

假設一位有卡的解題者領到 100 枚。贊助方另外備妥 U（這裡暫指 USDT），設備提供者另備同型顯示卡的使用時間。兩者都不動用公共財。以下數字只供試算，沒有固定匯率或保證兌付。

| 選擇 | 使用幾枚 | 交付結果 |
| --- | ---: | --- |
| 留著或下次懸賞 | 50 | 保留 50 枚 |
| 每 10 枚換 5 U | 30 | 收到 15 U |
| 每 10 枚換 1 小時算力 | 20 | 使用 2 小時 |

**保留 50 枚，交付完成後銷毀 50 枚。** 同一枚只能用一次。若設備沒有交付，只收到 15 U，就只銷毀 30 枚，保留 70 枚。兩邊都未交付就保留全部 100 枚。帳本分開記代幣、U、設備規格與實際使用時間。

[🌍 World Edition](../README.md) · [🧭 繁中全圖](../editions/zh-Hant/garden.md)
