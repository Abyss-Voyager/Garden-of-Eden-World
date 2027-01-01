# 貢獻紀錄與相依關係的證據

[📚 伊甸園導覽](guide.md) · [English](../../integrations/README.md) · [🌐 15](../README.md)

🚆 [追蹤一次實際的用字修正](../../integrations/火車和程式.md) · [繁體中文](../../integrations/火車和程式.md)

貢獻紀錄表能呈現只統計程式碼貢獻時會漏掉的工作。鎖定檔能顯示專案需要哪些套件。表格中的一列可以涵蓋多種角色。光看兩個套件之間的連結，還無法知道軟體執行時實際發生了什麼。

🟡 [一項懸賞任務的五個組成部分](../../社區規則/懸賞整合討論.md) · 一份涉及 Drips Wave、Drips、EAS、Allo 與 UMA 的提案 · [繁中討論稿](../../社區規則/懸賞整合討論.md)

## 同一個版本，兩項觀察結果

第一個範例從 [All Contributors CLI 的提交紀錄 888f3a1](https://github.com/all-contributors/cli/tree/888f3a1020c8a96256bddd7227b0235d9f7d8349) 讀取三個檔案。套件資訊檔標示的版本是 **7.2.2**。

| 證據 | 在該版本觀察到的結果 |
| --- | --- |
| [貢獻者致謝表](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc) | 共 106 列，其中 81 列包含 `code`，其餘 25 列未列出這一項。 |
| [必要的相依套件](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/package.json#L58-L65)與 [pnpm 鎖定檔](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L177-L204) | 直接相依套件的快照有 6 個，間接相依套件的快照有 26 個。加上根節點，共有 33 個節點和 41 條有向邊。 |

從 [`yargs@18.2.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L4140-L4147) 往下追蹤。經由 [`cliui@9.0.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L2920-L2924) 或 [`string-width@8.3.0`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L3963-L3970) 都能到達 `strip-ansi@7.2.0`。範例會檢查兩條路徑，共用的快照只計一次。

## 在本機執行

在儲存庫根目錄用 Bun 執行（已用 1.3.14 版測試）。無須安裝任何套件。測試採用合成資料，並在離線狀態下執行。

```sh
bun test ./integrations
bun run integrations/cli.ts contributors integrations/examples/contributors.json
bun run integrations/cli.ts pnpm integrations/examples/manifest.json integrations/examples/lock.yaml
bun run integrations/cli.ts cyclonedx integrations/examples/cyclonedx.json
bun run integrations/cli.ts deps-dev - < integrations/examples/deps-dev.json
```

可以換成本機檔案，或用 `-` 指定其中一個輸入串流。每個指令會輸出一份彙整後的 JSON 報告。本機讀取工具不接受網址（URL）、不寫入檔案，也絕不執行套件指令碼。請勿將私有輸入資料納入版本控制。即使統計筆數很少，結合上下文仍可能透露資訊。

- **All Contributors。** 將 `.all-contributorsrc` 當作 JSON 讀取。每個[標準關鍵字](https://allcontributors.org/en/project/specification/emoji-key/)在每列只計一次。每列的自訂標籤一律合併到 `other`，每列也只計一次。同一列可以列出多種角色。缺少 `code` 只表示表格沒有列出這一項。若角色清單格式有誤，就會停止產生報告。
- **pnpm。** 讀取 `package.json` 和 [v9 版鎖定檔](https://pnpm.io/lockfile-format)，略過非必要的[啟動文件](https://pnpm.io/lockfile)。在唯一的根專案匯入項目（importer）中，比對必要的相依套件名稱與版本規格，核對解析出的版本，並只沿著 `dependencies` 追蹤。排除開發用和選用的相依分支。這個讀取工具支援一般套件登錄庫（registry）的快照，版本號須為穩定的三段式版本。根專案可指定確切版本，或以插入號（caret）或波浪號（tilde）指定版本範圍。若必要的相依路徑上有目標缺漏、宣告衝突、別名、工作區連結、同儕相依套件（peer）或隨附套件（bundled），就會停止產生報告。即使本機檔案互相吻合，也無法單憑這點證明它們來自同一來源。
- **相依關係圖報告。** 起點和終點都相同的有效有向邊只計一次。根節點單獨計算。直接路徑優先於較長的路徑。`roots + direct + indirect + unlinkedOrUnknown = nodes`。當 `incomplete` 為 true 時，表示提供的資料有缺漏或衝突。統計數字仍只反映觀察到的連結。這些讀取工具不會驗證來源資料的完整結構規格，也無法證明套件已安裝或已使用。

## 可選擇執行的公開資料查核

每個指令只會從指定的 HTTPS 來源將資料讀入記憶體，不附帶身分驗證資訊，拒絕重新導向，並核對數字是否符合預期。不會送出任何本機輸入資料。若擷取失敗或結果有變，指令就會以非零狀態碼結束，不會改用其他版本。

```sh
bun run integrations/public-examples.ts --fetch cli
bun run integrations/public-examples.ts --fetch cyclonedx
bun run integrations/public-examples.ts --fetch deps-dev
```

**獨立的 CycloneDX 範例。** [Laravel PHP 示範專案](https://github.com/CycloneDX/bom-examples/blob/7d9172d00c88c05a8f1ccb90589d111870fc9d86/SBOM/laravel-7.12.0/bom.1.2.json)有 62 個元件，另有根節點。圖中有 1 個直接相依套件、61 個間接相依套件和 113 條邊。[1.2 版 JSON 讀取工具](https://github.com/CycloneDX/specification/blob/master/schema/bom-1.2.schema.json#L832-L855)以 `metadata.component` 為根節點，使用不重複的 `bom-ref` 值建立連結，並只根據 `dependencies` 建立邊。僅含 ref 欄位的資料列表示該節點是葉節點。若整列缺漏，該節點對其他項目的相依關係仍然未知。重複的參照仍無法解析。

**舊版 deps.dev 範例。** [GetDependencies v3](https://docs.deps.dev/api/v3/#getdependencies)從根節點開始，以索引辨識節點。**7.2.0** 樣本有 34 個節點、33 組不同的 system/name/version 鍵、6 個直接相依套件、27 個間接相依套件和 44 條邊。查核時，對 7.2.1 和 7.2.2 的請求都傳回 HTTP 404。Google 列出的端點預定停用日為 2027 年 5 月 20 日。已儲存的 v3 JSON 仍可離線讀取。
