# Where did the extra time come from? · 補的時間從哪裡來？

🟡 [Try it first](README.md) · [先猜再翻](zh-Hant.md) · [繁中說明](#zh) · [Checks](#checks) · [Sources](#sources)

<a name="en"></a>

## Six branches to try

The [Resources question](../../../../translations/en/resources.md#next-leaf) asks how much capacity two overlapping reservations provide. [Karma](../../../../translations/en/karma.md) asks what remains visible after a problem is fixed. These are fictional cases for discussion. The owner has yet to select any of them. The top of the Resources tree stays open.

| Branch | What to try | What could change the answer? |
| --- | --- | --- |
| 🧰 1 · Shared equipment | Compare the physical device behind two bookings. | Two recording studios advertise slots of 08:00–08:45 and 08:30–08:50. One shared room offers at most 50 minutes, two independent rooms 65. With only the signs we cannot choose. |
| 🧰 2 · Extra time | Check the next booking before extending the current one. | Keeping the same usage log, move the original proofreading slot from 11:00 to 10:30. Overlap with the extra time rises from 0 to 30 minutes. A missing booking leaves it unknown. |
| 🧰 3 · Switching tools | Close the original program. Can a new reader trace a reply through an objection to its source? | A read-only copy and a separate notebook work together. A missing page or a reply pointing straight to the original booking breaks the trail. |
| 👣 1 · The original promise | Compare scheduled and observed time for each activity. | The map editor used all 60 minutes, only 30 in the booked window. Whether the work met a deadline depends on the actual deadline. |
| 👣 2 · Changes | Read the link between the old proofreading slip and the new one. | Replacing a 30-minute slot leaves 150 minutes promised across all tasks. An additional slot makes 180. Losing the link leaves the total open. Observed use stays at 150. |
| 👣 3 · Whose words? | Find the proofreader’s own reply about that change before 10:30. | A clerk’s later note can be identical whether the original reply said yes or no. Where both replies appear, keep both in view. |

**Try to break the example.** The editor’s first booking ran from 09:30 to 10:30. The proofreader’s original slot ran from 10:30 to 11:00. At noon a clerk wrote “agreed”. The proofreader finished at 11:30. What if the submission window closed at 11:15? What new evidence would show whether anyone actually missed it?

**Take one slip home.** Original promise and version ___ · What happened and when ___ · Who said what about which change ___ · Objection and source ___ · Later response ___ · What remains unknown ___ . Use the activity name. Leave private details out.

<a name="zh"></a>

## 六條可以試的分支

從[資源樹的下一片葉](../../../../六棵樹/資源樹/README.md#下一片葉)接著問，借到的時間真的能用嗎？再從[業力樹](../../../../translations/en/karma.md)回頭看，後來做完了，原來那一段還查得到嗎？全是假例子，等園主挑。資源樹的樹頂依舊留白。

| 試哪一枝 | 翻哪一張紙 | 只換一個條件 |
| --- | --- | --- |
| 🧰 1 · 共用設備 | 兩家店背後的房間 | 錄音室各開一張單，08:00–08:45 和 08:30–08:50。共用一間最多 50 分鐘，兩間獨立才有 65。只看招牌，還不知道。 |
| 🧰 2 · 補時從哪來 | 下一位的原約 | 同一張使用表，把校對原約從 11:00 換成 10:30，修圖補的時間就從撞 0 分鐘變成撞 30 分鐘。原單不見就留白。 |
| 🧰 3 · 金蟬脫殼 | 交接後的新回條 | 關掉舊工具，舊本只讀，新本仍能接著寫。少了異議那頁，或回條跳過它，就接不回當時的爭點。 |
| 👣 1 · 原約和實際 | 每個人各自那一格 | 修圖用了 60 分鐘，其中只有 30 分鐘在原約內。要問有沒有趕上交件，得另查截止時間。 |
| 👣 2 · 換單還是加單 | 新單有沒有接著舊單 | 校對換掉原來半小時，三份工作共承諾 150 分鐘。另加半小時則是 180。兩張單的關係遺失就不知道。實際都用了 150。 |
| 👣 3 · 誰說了什麼 | 校對在 10:30 前針對這次改約的原話 | 本人答應或拒絕，書記中午都可能寫「同意」。若兩種回覆都在，把矛盾一起留下。 |

**反過來試。** 修圖原約 09:30–10:30，校對原約 10:30–11:00。校對 11:30 做完，書記中午補寫「同意」。如果投稿入口 11:15 就關了，還要查到哪一筆，才知道有沒有人真的錯過？

**可以帶走的小抄**　原約和版本＿＿　何時發生什麼＿＿　誰針對哪次變動說了什麼＿＿　異議指向哪張原單＿＿　後來回覆＿＿　還不知道＿＿。用行為命名，略去個資。

<a name="checks"></a>

## What survived the checks? · 實際驗過什麼？

- [Slots](slots.test.ts) · One working resource, exclusive use, one clock. A minute at the end of a slot belongs to the next slot. We compared interval arithmetic with counting individual minutes for all 1,296 ordered pairs on an eight-minute clock. The two methods agreed. 🔴 This checks arithmetic. It gives no estimate of delays on real machines. For shared compute see [the existing exercise](../../../../governance/bounties/compute.md).
- [Replies](reply.test.ts) · The same original slip and the same later note fit opposite replies. The exercise checks which statements appear under the supplied name, change and time. ❓ Who can vouch for them? A later reply can be kept even when it cannot answer the earlier question.
- [Handoff](handoff.test.ts) · A temporary SQLite database exported two fictional entries as plain JSON and closed. A second database loaded the copy for reading. A third accepted a reply. The original export stayed identical. Replaying the same reply left one entry. A retained reference exposed an altered booking under the same ID. 🔴 Alter both copies together and this comparison misses it. A working copy tells us nothing about ownership, access rights or moving an asset.

用 Bun 1.3.14 在倉庫首頁所在的目錄執行。只跑假資料，無須連網、帳戶或錢包。

```sh
bun --no-install test ./compost/inbox/2026-12-31/two-trees
```

- **時段**　同一時鐘、設備正常、一次一人。前一張結束的那一刻可以交給下一張。在八分鐘小時鐘上，逐分鐘點數和用重疊時間相減，1,296 組都相符。🔴 這些組合只核對算術，推不出真實延誤率。另見[預約、使用和過關](../../../../社區規則/算力借到了嗎.md)。
- **回話**　原約一字沒改，也無法代替本人的回話。這裡只查練習中給定的角色、改約和時間。❓ 如何核實來源？晚來的說明仍可另外留存。
- **交接**　把兩筆假資料匯出後關閉原資料庫，另開副本只讀，再開一本寫回條。重送同一張只留一張。能追到回條、異議、原約，原件內容不變。🔴 同號的原約被改，靠另外留的那份可以看出來。兩份一起被換就看不出來。這裡只試搬紀錄，沒有移轉權利或資產。

<a name="sources"></a>

## What we borrowed · 從別人學了什麼

| Original source · 原文 | Use and limit · 借用與界線 |
| --- | --- |
| [RFC 5545 §3.6.1](https://www.rfc-editor.org/rfc/rfc5545.html#section-3.6.1) · “non-inclusive end” | Use a precise calendar boundary. 前一張在 11:00 結束，下一張 11:00 開始，重疊零分鐘。 |
| [NVIDIA GPU sharing](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-sharing.html) · “does not guarantee that the pod receives access to a proportional amount of GPU compute power” | The vendor describes real time sharing. Our single-user example cannot measure it. 共用顯示卡切出幾個名額，推不出每人實際算力。 |
| [W3C PROV-DM](https://www.w3.org/TR/prov-dm/#term-revision) · “a revised version of some original” | Link a revision to its source. 新舊兩張有關聯，仍須另查取代、追加和同意。 |
| [SQLite](https://www.sqlite.org/pragma.html#pragma_query_only) · “the database is not truly read-only” | We tested a rejected write on one connection. 這次連線的寫入被擋，不能證明原件永遠改不了。 |

These sources address different questions. We have no head-to-head result on fairness. 這四份資料各有所長，未驗過哪一套分配比較公平。
