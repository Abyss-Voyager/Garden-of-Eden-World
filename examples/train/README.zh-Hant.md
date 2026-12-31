# 火車怎麼「執行」了？

[回伊甸園](../../README.zh-Hant.md) · [English](README.md) · [15 種語言](../../LANGUAGES.md) · [換你出一題](../../CONTRIBUTING.zh-Hant.md)

列車在**運行**，電腦在**執行**程式。如果把每個「執行」都換成「運行」，會弄壞哪一句？

| 原句 | 修補前 | 詞表多一行後 | 看哪裡 |
| --- | --- | --- | --- |
| 列车运行 | 列車執行 | **列車運行** | 車在跑 |
| 列车运行图 | 列車執行圖 | **列車運行圖** | 列車運行的圖表 |
| 列车执行任务 | 列車執行任務 | 列車執行任務 | 車在執行任務 |
| 运行程序 | 執行程式 | 執行程式 | 電腦在跑程式 |

<details>
<summary>翻開答案</summary>

第三句要保留「執行任務」。新增的那一行讓工具先認出「列車運行」整個詞。第四句也要保住電腦的說法。

</details>

## 沿著年輪找證據

| 留下的腳印 | 你能親自核對什麼 |
| --- | --- |
| 🔍 發現 | [OpenCC 繁簡轉換工具的第 1313 號問題單](https://github.com/BYVoid/OpenCC/issues/1313)記下了哪裡轉錯。 |
| 🔧 修補 | [第 1550 號送審提案](https://github.com/BYVoid/OpenCC/pull/1550)和[實際存下的修改](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde)。 |
| 🧪 驗證 | 讓[原詞表](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt)和新詞表回答[同一題](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202)。 |
| ❓ 後來 | 到底哪些讀者受益、用了多久、還有什麼困難，這些紀錄回答不了。 |

## 自己重跑一次

這裡用 TypeScript（程式語言）和 Bun（執行工具）內建的測試功能。已經有 Bun 就不用加裝其他套件。在倉庫最上層執行下面兩行。

```sh
bun run examples/train/word-check.ts
bun test
```

第一行會列出上面四個例子。第二行會跑[火車的離線測試](word-check.test.ts)和貢獻名冊的檢查。想用公開題目測試十三段文字，可另外加上 `--fetch`（連網讀取固定資料）。

```sh
bun run examples/train/word-check.ts --fetch
```

| 用哪一份詞表 | 符合答案 | 差在哪裡 |
| --- | ---: | --- |
| 修補前 | 11／13 | 第 1、2 段 |
| 加入那一行 | **13／13** | 全部相符 |
| 只在記憶體裡拿掉那一行 | 11／13 | 第 1、2 段 |

[重演程式](word-check.ts)會核對三份公開資料的檔案指紋。它先換這道題需要的十個簡體字，再找最長的詞，取第一個候選。這裡只模擬一個方向、一道題，完整的 OpenCC 引擎需要另外驗證。

這份答案來自包含修補的版本。拿掉那一行就回到舊詞表，所以最後一列是把同一個對照再看一次。十三段相符能說明這題的結果。要知道誰真的用上了，還要找使用端的證據。

[換你出一題](../../CONTRIBUTING.zh-Hant.md) · [只看寫程式會漏掉誰？](../roles/README.zh-Hant.md)
