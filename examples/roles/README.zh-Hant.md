# 只看寫程式，會漏掉誰？

[回伊甸園](../../README.zh-Hant.md) · [English](README.md) · [15 種語言](../../LANGUAGES.md) · [試跑火車案例](../train/README.zh-Hant.md)

想像你要做一張感謝名單，只留下標了 `code`（寫程式）的紀錄，哪幾列會消失？

| 🟡 練習 | 做過什麼 | 會留下嗎？ |
| --- | --- | :---: |
| A | 寫程式、測試 | 會 |
| B | 寫說明、審查 | 不會 |
| C | 回報問題 | 不會 |

<details>
<summary>翻開答案</summary>

B 和 C 都消失了。B 只佔一列，就做了兩種事。我們能確定 B、C 這兩列沒有標「寫程式」。至於這兩位有沒有寫過程式，這張表回答不了。

</details>

## 換一個真實項目來試

我們重算了 [All Contributors 貢獻名冊工具在 888f3a1 這一版的名單](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc)。

| 全部紀錄 | 標了寫程式 | 沒標寫程式 |
| ---: | ---: | ---: |
| 106 列 | 81 列 | **25 列** |

消失的 25 列裡，7 列有回報問題，6 列有寫說明，2 列有做審查。這三類可能重疊，也只列舉了其中一部分。

**這裡數的是列數。** 名冊可能重複、可能漏人，也看不出哪一次貢獻會成為十年後的命脈。只憑這張表還分不出功勞。

## 自己重算

在倉庫最上層用 Bun（執行工具）跑以下兩行，不用另裝套件。

```sh
bun run examples/roles/coverage.ts
bun run examples/roles/coverage.ts --fetch
```

第一行離線試算上面三列。第二行的 `--fetch`（抓取公開資料）會讀指定版本的名冊，核對檔案指紋。[程式](coverage.ts)只輸出統計數字。[離線測試](coverage.test.ts)可以檢查同一列重複貼標籤的情況。

**試著只改一件事。** 如果在 B 那一列補上「寫程式」，名單就會多留一列。有人多做了事嗎？還是紀錄改了？

[留下反例](../../CONTRIBUTING.zh-Hant.md) · [走進六棵樹](../../editions/zh-Hant/trees.md)
