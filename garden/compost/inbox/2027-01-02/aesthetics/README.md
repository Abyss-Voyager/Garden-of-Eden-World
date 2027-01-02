# The Hillside Workshop · 山坡上的工作屋

**Offline game draft · 2027-01-02**　[繁體中文](#zh-hant) · [Compost · 肥料區](../../../README.md)

The white dove carries three letters. Each one asks you to do something a contributor once had to do. Who should get the drawing next? Has the speaker finished? Which reply came first?

![A sunlit hillside with a chest under a tree and a white dove on a crate near the workshop.](game/assets/peace.png)

## Play on your computer

1. [Download the World Edition ZIP](https://github.com/Abyss-Voyager/Garden-of-Eden-World/archive/refs/heads/main.zip) and extract it. This download includes the whole repository. If you already have a copy, keep the [game folder](game/) together.
2. Open `garden/compost/inbox/2027-01-02/aesthetics/game/index.html` in a browser. GitHub's file viewer only shows the source. The game runs offline with a Traditional Chinese interface.
3. Select the white dove on the lower right. After you collect three leaves, open the chest under the tree on the left. Select the crate at any time to read the four original records.

| Letter | What to try | Public record |
| --- | --- | --- |
| 誰來接手 | Pass the drawing between the reviewer and the author. | [Rust #168410](https://github.com/rust-lang/rust/pull/168410) |
| 等我說完 | Wait for the speaker to finish, then press Space once. | [Hermes #180514](https://github.com/NousResearch/hermes-agent/pull/180514) |
| 散落的回信 | Put the five replies and events in time order. | [VS Code #355195](https://github.com/microsoft/vscode/pull/355195) |

The [fourth record](https://github.com/NousResearch/hermes-agent/pull/180520) appears in the archive and the ceremony. Three letters track your progress. Two of the four records show a merge in the [saved snapshot](game/records.js). Replaying a letter changes only the game. Progress stays in your browser when local storage is available. The pond is misty because this edition includes no traffic data.

<a id="zh-hant"></a>

## 在自己的電腦上玩

**美學樹 · 單機試玩草稿**　[回世界版首頁](../../../../../README.zh-Hant.md)

[下載世界版完整壓縮檔](https://github.com/Abyss-Voyager/Garden-of-Eden-World/archive/refs/heads/main.zip)，解壓縮後保留整個 [game 資料夾](game/)，用瀏覽器開啟 `garden/compost/inbox/2027-01-02/aesthetics/game/index.html`。在 GitHub 直接點檔案會看到原始碼。

滑鼠移到物件上看提示。點右下木箱上的白信鴿，幫小農送圖紙、等對方講完再傳話、排好五張回信。集滿三片葉子就能開左下的寶箱。點木箱可以直接翻四張原單。

**試著找一個藏在畫面裡的問題。** [語音那張圖紙](https://github.com/NousResearch/hermes-agent/pull/180514)的西語試打，改動前後都轉交了兩通。這能證明每次都等到對方說完嗎？

<details>
<summary>翻開看兩個 2/2 漏掉了什麼</summary>

分支有一通提早轉交，後來又轉了一次。只數有沒有轉交，就看不出哪一次打斷了人。這是提案人在對齊主線前的合成語音試打，最後版本的表現還要另查。

</details>

葉子記錄你在這台裝置的遊戲進度。樹下召令只列出[當天存本](game/records.js)裡已有合併紀錄的兩份 PR。重玩不會改動 GitHub，也不會產生貢獻分數或報酬。池塘沒有附流量資料，薄霧代表未知。
