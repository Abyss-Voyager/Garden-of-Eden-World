# Can a reader tell three endings apart?

🟡 A separate follow-up, chosen after the [earlier comparison](followup.md). We use the new exercise at the top of that page. The three possible states also appear separately in the [box examples](../../../../governance/bounties/balance-check.md).

Ask the same question each time. Has the full 100 arrived? The first 70 arrived. No other transfer is possible.

| Ending | Evidence for the last 30 | Answer |
| --- | --- | --- |
| `open` | Sent, delivery unconfirmed | U |
| `failed` | Delivery failed, all 30 back in the box | N |
| `received` | The recipient confirms delivery | Y |

Read the exercise text exactly as prepared in each of the 15 languages. Use only the opening question and the three cases. Leave off the icons, title, answer key and links. Keep the English [directions, fixed codes and sequence](endings.ts) the same across languages. In one condition add the [previous reminder](reminder-plan.md). Use two orders of the cases with the codes fixed in place. This moves each case to another code and position together.

For each layout and language collect four first replies. Use the order plain, reminder, reminder, plain or the complementary sequence reminder, plain, plain, reminder. Each language uses both sequences. This gives 120 sheets, each with three answers. Use the same local model. Make separate requests with no tools or prior conversation, retain missing and malformed replies, never try again to replace one and stop on a service error.

Before collection we save these rules, the question text in each language and its fingerprint. Report each condition separately. Count matching sheets only when all three slots match. Count exact repeat pairs with a different answer on any item, and pairs excluded for an absent or invalid slot. Report the distribution for each ending. Do not turn these counts into a ranking of languages, a claim about humans or a payment decision. We do not predict a winning instruction. Different requests might share a cache. Wording, codes and item order can affect answers.

## 三種結局

🟡 這次另外試「去向未明、確定沒到、確定收到」三種。每份卷子都包含三題，先換排法，再把有提醒和沒提醒的各問兩次。確定沒到跟還在查的答案不同。兩次都給一模一樣的文字，仍可能改口。

每次只留第一次的回答。三題都符合事先約好的答案，才記整張相符。另記兩次回答不同、缺答、格式錯誤的情況。這是為了查會不會混淆，沒有替人打分數，也沒有預設哪一個提示更好。

## What came back

[Plan and wording in this edition](endings.ts) · [Input text](endings-inputs.tsv) · [First replies by slot](endings.tsv) · [Offline checks](../../endings.test.ts)

| Directions | All three matched | Any missing slots | Invalid slots | Repeat pairs that differed | Pairs excluded |
| --- | ---: | ---: | ---: | ---: | ---: |
| Plain | 58/60 | 0 | 6 | 0/29 | 1/30 |
| With reminder | 59/60 | 0 | 3 | 0/29 | 1/30 |

| Ending | Plain, 60 slots | With reminder, 60 slots |
| --- | --- | --- |
| Sent, unconfirmed | 58 U, 2 invalid | 59 U, 1 invalid |
| Confirmed failure | 58 N, 2 invalid | 59 N, 1 invalid |
| Confirmed receipt | 58 Y, 2 invalid | 59 Y, 1 invalid |

All other answer counts were zero. One sheet can cost three slots. The local runner saw a response but could not read JSON for K079. K110 and K111 used N as a field name in place of W8. An unexpected field invalidates the entire sheet under the saved parser. The two plain failures belong to one repeat pair. One invalid sheet also rules out its pair in the reminder group. We kept all three without repairs or replacement. The table gives the parsed labels, not the raw service logs.

The extra matching sheet is fully accounted for by format. Every usable sheet matched the key. Comparing valid repeats leaves 29 pairs on each side. We changed the task, context, layout and number of cases at once. The earlier failed prediction still stands. This run cannot tell us whether the reminder helped, what a person would learn or which recipient should be paid.

## 這次收到的卷子

沒提醒時，60 張裡 58 張三題全對。有提醒時，60 張裡 59 張三題全對。差的一張出在格式。K079 的回覆讀不成指定的資料格式。K110 和 K111 都把該寫題號 W8 的地方寫成 N。照事前的判法，三張各有三格不能用。沒有代填或另抽新卷。

原樣重問，兩邊各有 30 對，各扣掉一對含格式錯誤的卷子。剩下的各 29 對都沒改口。這次同時換了題數、內容和排法，無法推論哪個改動有幫助。先前那次沒猜中的結果照留。真人會怎麼讀，還不知道。

## Two checks added after collection

Each group had 30 distinct prompts. In each group exactly one prompt produced an unusable format at least once. If a format failure counts as a different **recorded result**, the plain group changed on 0/30 pairs and the reminder group on 1/30. The 0/29 figure above concerns **comparable answers**. Specifically, K078 could be read and K079 could not. K110 and K111 both failed. The saved parser already rejected extra keys before the run. A new test for this particular mistake was added afterwards.

Cover the number 70 and change it to 60. There are still only two transfers, and at most 30 more can arrive. The most anyone could receive is 90. Asking about all 100 now gives N, N, N. A reader who memorized the three endings would miss two. This is an arithmetic check, not another model run.

## 再翻一次

每組各 30 種問法，各有一種曾經讀不到合格答案。把格式出錯也算成結果有變，沒提醒是 0/30，有提醒是 1/30。只比兩次都能讀的答案，才是兩邊各 0/29。

把先收到的 70 改成 60，尾款最多還有 30。就算都送到，合起來也只有 90。三張都得答「沒有收齊 100」。這是紙上核算，沒有再請模型作答。
