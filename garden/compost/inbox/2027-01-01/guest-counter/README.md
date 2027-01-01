# 客人計數器

[🌱 肥料區](../../../README.md)

📝 **草稿，等待處理。** 園主 2027-01-01 早上 10:48 到 10:52 通話講的，由 AI 整理。沒有一段是定案。

🌐 **2027-01-01 公開在肥料區，給大家討論。** 只是草稿，不是伊甸園的規則。沒有裝機器人，沒有動首頁，也沒有設自動流程。

![伊甸園的門口。一個人按一億次門鈴，還是同一位客人](door.png)

> **English summary.** A draft from the owner's voice discussion on 1 January 2027, 10:48 to 10:52 Taipei time. The owner wants a counter that thanks each person who brings a pull request and tells them which guest of Eden they are. The owner also asked what happens when one person comes a hundred million times. The AI's answer is to count people, not visits. Nothing is installed and nothing here is settled. This is a draft for discussion, not a rule.

---

## ✨ 園主的話

照原話放，只拿掉口頭語、重複和聽錯的字。**這一塊不要改寫。**

> 我們也不要辜負人家的好意。如果人家確實有做事，我們就用 AI 回應就好了。
>
> 10:49

> 我幫伊甸做個計數器，然後感謝這個 PR 的客人，然後我的伊甸園就會增加，你是第幾位這樣子。
>
> 10:50

> 他是怎樣計算一個一個客人來訪的次數，還是他是第幾個來訪的客人？假設一個人刷了一億次，那我不就一億個客人嗎？
>
> 10:50

> 所以我們可以用這個計數器去算資源分配。
>
> 10:51

> 功勞歸功勞。既然它可以分人頭，那它就可以自動化很多事情。並不是說要去定義什麼，定義當然是由 AI 去定義。這也是一個思想方塊。
>
> 10:52

---

## 🚪 園主要的是什麼

| 哪一塊 | 園主怎麼說 |
| --- | --- |
| 🙏 謝謝客人 | 有人交 PR，就謝謝他（10:50） |
| 🔢 第幾位 | 告訴他，你是伊甸園第幾位客人（10:50） |
| 🤖 誰來回 | 確實有做事的人，用 AI 回應就好（10:49） |
| 🚶 門口的小事 | 新項目剛開，大家都在門口小打小鬧（10:49） |
| 💧 拿來分資源 | 計數器可以用來算資源分配（10:51）。功勞歸功勞，計數器是拿來分人頭、讓事情自動化（10:52） |

## 🤖 一個人刷一億次，算幾位？

**AI 的回答，不算定案：算人，不算次數。** 同一個 GitHub 帳號來幾次，都是同一位客人，號碼不變。

這跟伊甸園以前寫過的合得起來：同一份證據[重送一百次](../contribution-ledger/pr-ledger.md)，仍然是一件成果。

---

## 🔎 GitHub 上的老玩家怎麼做

2027-01-01 查的。查了四個，**沒有一個會告訴客人「你是第幾位」**。

| 誰 | 怎麼做 | 可以借什麼 |
| --- | --- | --- |
| [all-contributors](https://allcontributors.org/docs/en/bot/usage) | 感謝名單。[用帳號名稱認人](https://raw.githubusercontent.com/all-contributors/cli/master/src/contributors/add.js)，同一個帳號再加，只會併進原本那一筆。要有人留言叫它才會動，而且它開的 PR 要有人按收下 | 一個帳號只算一位 |
| [first-interaction](https://www.github.com/actions/first-interaction) | 第一次來交 PR 的人，自動留一段話 | 自動說謝謝 |
| [merit-badger](https://www.github.com/aws-github-ops/github-merit-badger) | 數一個人被收下幾個 PR，給徽章。也能排名次。這份已封存，搬到別的地方 | 收下才算 |
| [OpenZeppelin](https://forum.openzeppelin.com/t/contributor-badges-for-accepted-pull-requests-to-openzeppelin/1317) | 論壇徽章分三級，看被接受的 PR 有幾個：1、10、50 | 收下才算 |

- **「第幾位」可以自己算。** all-contributors 的程式把新客人接在名單最後面，所以排在第幾個，大概就是第幾位。這是 AI 看程式推論的，沒有試過。
- **有一個洞：改名字。** GitHub 說，改名以後，[舊名字別人可以拿去用](https://docs.github.com/en/account-and-profile/concepts/username-changes)。只認名字，同一個人改名可能變兩位，撿到舊名字的人也可能被當成老客人。後半句是 AI 的推論。

## 💭 AI 的想法，不算定案

- **PR 被收下，才發號碼。** 一個人開很多帳號，每個帳號都要先做出有用的事，這樣難很多，但是不能完全擋住。
- **謝謝可以先說，號碼後給。** 送來就謝，收下再發號碼。
- **號碼只說誰先到，不說誰做得多。** 園主 10:52 也說功勞歸功勞。如果照人數分資源，開很多帳號的人會分到最多，所以計數器適合用來認人，功勞另外看成果。

## 📖 照園主的要求，用《道德經》過一次

這是提醒，不是要刪掉想法。

| 想法 | 哪一句 | 怎麼看 |
| --- | --- | --- |
| 門口的小事也好好回 | 第六十三章「為大於其細」 | ✅ 合 |
| 替客人編號 | 第二十七章「善數不用籌策」 | ⚠️ 碰到一點。這句說，真正會數的人，不靠算籌。號碼拿來說謝謝就好，別變成重點 |

---

## ❓ 還沒定的

1. **號碼什麼時候給？** PR 送來就給，還是收下才給？
2. **機器人和 AI 帳號，算不算客人？**
3. **號碼放哪裡給人看？** 首頁、PR 下面，還是一張客人名單？
4. **謝謝的話誰寫？** 園主說用 AI 回應就好。第一位客人，要不要園主自己說一句？
5. **計數器怎麼拿來算資源分配？** 功勞另外算。認出人以後，要自動做哪幾件事？機器人和判斷層，接著寫在[思想迷宮](../thought-maze/README.md)。
6. **PR 進來了，怎麼幫它貼價值標籤？** 園主 10:48 問過，還沒有結論。標籤的種類在[這裡](../contribution-ledger/README.md)。

✏️ 要整理哪一塊，說一句就好。
