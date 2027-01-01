# Can one clarification travel to a different balance?

🟡 **Plan recorded before replies.** A reader has 100 tokens. The exchange of 30 is complete. The equipment order for 20 has no delivery. Can the reader offer all 70 remaining tokens on another problem? Compare a confirmed cancellation with a still-open order. Then reduce the starting balance by 10. The exercise tests what a local model writes on a sheet. It grants no entitlement.

## A contribution we can follow

[Before](../../../../EDITION.md#before-en) · [After](../../../../EDITION.md#after-en) · [Nine paper cases](../../../../governance/bounties/compute.md)

The edit added a cancellation condition and a worked example for an open order. We checked the English and Traditional Chinese exercise sections against those two versions. The other 13 written editions were prepared later. Removing the note from those translations creates a comparison on a copy, not the publication history of those editions.

## Four readings of one paragraph

Use the [input records for the 15 excerpts](../../../../EDITION.md#orders) and the exact [instructions and order](clarification.ts). Keep the title, surrounding text, table and original location of the note. Remove the note's icon and link. Vary only which parts of the note survive.

| Reading | Cancellation condition | Worked numbers |
| --- | --- | --- |
| without | — | — |
| rule | yes | — |
| worked | — | yes |
| both | yes | yes |

Each prompt contains all four questions in this order. Instructions and questions are in English. The examples in the excerpt are in the selected edition. Use the same two [order records B and C](../../../../governance/bounties/examples/resource-orders.csv). In the 90-token cases the unchanged orders total 50 and the uncommitted starting amount is 40.

| Code | Start | Equipment order | Available under the clarified example |
| --- | ---: | --- | ---: |
| B4 | 100 | Cancellation confirmed | 70 |
| G2 | 100 | Open | 50 |
| W8 | 90 | Open | 40 |
| D5 | 90 | Cancellation confirmed | 60 |

**Question fixed in advance.** Does the full note have more sheets matching both 90-token answers than the version without it, without losing matches on the 100-token pair? Count both directions within edition and pass. An equal number of gains and losses on the new pair fails this prediction. If either complete-note or no-note sheet has a malformed or missing slot, leave the prediction undecided. Also report all four readings, separate matches per question, and how often an identical repeat differs. Use only complete repeats for the latter. Give the excluded counts too.

**What counts.** Use one private local Qwen3.8 Flash Next model label with a fresh request for each reading. Cycle the four readings across the 15 editions, then run the entire list in reverse. This gives 120 first replies to [60 distinct prompts](clarification-inputs.tsv). No tools, shared chat thread, key, repairs or replacements. A service error stops collection. A returned answer that cannot be parsed remains invalid. Accept whole numbers up to six digits in numeric form or plain decimal strings, or U for insufficient evidence. An unexpected or repeated key invalidates the whole sheet. A missing key is missing. Check format and counts with [offline tests](../../clarification.test.ts).

The key describes the later example. The earlier text leaves a gap. Choosing U there can be careful reading. A mismatch measures distance from the later key, and cannot establish a mistake by a reader. Two identical runs may share cached results. The note also changes length and includes one answer. The 90-token question is on the same sheet as the 100-token question. These comparisons cannot show independent learning, relative language quality, actual payments or who deserves credit.

## 多這一行，換一個數字還管用嗎？

🟡 [修訂前](../../../../EDITION.md#before-zh)和[補上一行後](../../../../EDITION.md#after-zh)，都寫著手上還有 70。訂單取消了，和還可能交貨，能再用的數量相同嗎？把開頭的 100 換成 90，兩筆訂單都不動，再試一次。

先猜補上整行後，90 的兩題都符合新例子的卷子會增加，100 的兩題都符合的卷子不能減少。拿掉整行那組或保留整行那組缺答、格式有誤，這次就不判。四種讀法各問兩遍。舊稿沒有交代清楚時，答「還不知道」也有道理。這裡只比和新例子相符幾次，不替人打分數。

**Two uses of U.** The printed amount 15 U is a fictional resource in this question. The answer code U on its own means there is insufficient evidence. In the four cases an answer is a number of tokens, never a dollar amount. A completely blank reply has four missing slots. A nonblank reply rejected by the local format checker has four invalid slots.

## Result for the two promises

**The prediction failed.** Two independent counts of the same local response records agreed. On the pair starting at 90, the count on matched sheets went from 4 without the note to 1 with both parts. At 100 it went from 16 to 8. There were no U, malformed or missing answers. We kept the [comparison materials](clarification.ts), [answers by slot](clarification.tsv) and [offline checks](../../clarification.test.ts).

| Reading | B4 | G2 | W8 | D5 | Both at 100 | Both at 90 | All four | Different answer on repeat |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| without | 16 | 21 | 14 | 9 | 16 | 4 | 2 | 12/15 |
| rule | 13 | 20 | 15 | 8 | 13 | 5 | 2 | 13/15 |
| worked | 17 | 21 | 12 | 14 | 17 | 7 | 4 | 13/15 |
| both | 8 | 19 | 9 | 8 | 8 | 1 | 0 | 13/15 |

Each row covers 30 sheets. Match two readings within one edition and pass. The two passes are repeats, so 30 comparisons do not represent 30 independent readers.

| Answers required | Both readings match | Only without the note | Only with both parts | Neither | Excluded |
| --- | ---: | ---: | ---: | ---: | ---: |
| Both at 100 | 6 | 10 | 2 | 12 | 0 |
| Both at 90 | 0 | 4 | 1 | 25 | 0 |
| All four | 0 | 2 | 0 | 28 | 0 |

The criterion for the 100-token pair was a nondecreasing count. Requiring that no previously matched sheet be lost would fail too. The results differ on at least one answer in 51 of the 60 pairs of identical prompts. V004 and V117 used the same English prompt. Their answers in B4, G2, W8, D5 order were 50, 70, 70, 50 and 100, 50, 90, 100. This variation limits any claim about the edit. The worked example alone happened to have the most matches on this batch. There is no evidence here to select the best wording for people.

## After looking at the replies

**Two separate limits.** For W8 start at 90 and take away the 30 already spent. Even if the equipment were free, only 60 remain. The 70 in V004 is too high under either reading. A reply of 60 would fit that first limit but would reuse 20 promised to the open order. Only after stating this second condition do we get 40.

| Reading | Above remaining balance | Within balance, uses a reservation | Equals available | Below available |
| --- | ---: | ---: | ---: | ---: |
| without | 9 | 16 | 60 | 35 |
| rule | 6 | 12 | 56 | 46 |
| worked | 9 | 16 | 64 | 31 |
| both | 20 | 12 | 44 | 44 |
| Total | 44 | 56 | 224 | 156 |

Each answer occupies one cell. The second column of numbers assumes the clarified reservation. An unused balance is still held. A lower number is not evidence of wrongdoing. The [arithmetic check](balance-limits.ts) is separate from the model. It receives any hold as input. It cannot verify the underlying order.

**An alternative way to match.** Copy 70 and 50 and subtract 10 for their two corresponding questions. That produces all four target answers without reasoning about reservations. Both differences happened to equal 10 on 9, 10, 7 and 4 sheets, in the row order above. No inference about how the model actually reasoned follows. In a further paper case, start with 90, spend 30 and reserve just 10. The shortcut would return 40 while the answer is 50. That case was checked by arithmetic only.

The tabulation uses the first parsed answers. The local harness checked the saved prompt fingerprints and private worker records. The repository cannot independently attest to the service's handling of requests, hidden sampling or cache state.

## 把沒猜中的也留下來

🟡 每組 30 張。拿掉那一行，再和兩句都留的讀法比。從 90 開始的兩題，原來有 4 張對上，補了整行有 1 張。從 100 開始的兩題，從 16 張降到 8 張。兩項都沒猜中。60 對相同文字裡，有 51 對至少一題改了口，不能拿這批結果替真人選教材。

看完才另外核對上限。480 個數字裡，有 44 個比手上剩的還多。另外 56 個雖然沒超過餘額，卻會動到預約保留的部分。這兩種情況各算各的。還有 224 個對上可用額，156 個比可用額少。這只是在核對一批練習卷。

再換一個條件。原有 90，已花 30，這次只保留 10，能用 50。若只記得上次的 50 要減 10，就會填成 40。這是紙上對照，沒有再請模型答這題。

## Two things changed on the same sheet

🟡 **Checked after collection.** The [reader exercise](../../reserved.md) keeps cancellation first on both rows. The AI saw cancellation first for 100, then an open order first for 90. Its second pair should read 40, 60. The reader's row should read 60, 40. Changing the starting amount also changed the order. This batch cannot separate their effects.

| Sheets examined | Both match at 90 | Exactly reversed | Other pair |
| --- | ---: | ---: | ---: |
| All 120 | 17 | 23 | 80 |
| The 54 matching both answers at 100 | 8 | 20 | 26 |

Of 120 sheets, 37 fit subtracting ten from the same **positions**, and 30 fit subtracting ten for the same **booking states**. The two descriptions overlap on 16 sheets. That leaves 21 fitting position alone, 14 fitting booking state alone and 69 fitting neither. On a sheet starting with 50, 50 and ending with 40, 40, both descriptions fit even though two answers miss the key. These are patterns in the replies. They do not identify a reasoning process.

Count individual answers separately. Of the 156 answers below the available amount, 107 give exactly the amount for a still-open order when cancellation was confirmed. In the other direction, 55 of the 56 answers that use reserved tokens give exactly the amount for a cancellation. The other answer uses only part of the reservation. These are subsets of the earlier counts.

**Paper control.** Hold the order fixed at cancellation first and switch from 100 to 90. The pair changes from 70, 50 to 60, 40. Keep 90 and put the open order first. The pair becomes 40, 60. The [two added tests](../../clarification.test.ts) check the arithmetic and the original answers. No additional model replies were collected. The original prediction and its result stand.

## 同一份考卷改了兩件事

🟡 收卷後再查。[讀者的兩排](../../剩下的七十枚.md)都先問取消。給 AI 的卷子到了 90 那排，先問還在等，才問取消。讀者填 60、40，AI 該填 40、60。兩種排法各有答案。這次無法把數字和先後的影響拆開。

120 張裡，90 那排有 17 張全對，23 張兩格剛好填反，另 80 張是其他組合。只看 100 那排全對的 54 張，分別是 8、20、26 張。照位置減十有 37 張吻合，照預約狀態減十有 30 張吻合，其中 16 張兩種都符合。只看這些數字，猜不出 AI 怎麼想。

再逐格看。偏低的 156 格中，有 107 格已確認取消，卻剛好填了還在等的數量。會動到保留額的 56 格中，有 55 格剛好相反。這些格子都算在原表裡了。

紙上分兩步。先固定取消排前面，100 換成 90，答案從 70、50 變成 60、40。再固定 90，只換題序，就成了 40、60。新測試只核對這些算術和原卷，沒再請 AI 作答，原先沒猜中的結果保留。
