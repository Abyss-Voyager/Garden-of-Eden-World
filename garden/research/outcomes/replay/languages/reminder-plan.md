# Can one extra instruction help a reader leave an answer open?

🟡 A new test chosen after reading [32 Traditional Chinese sheets](fifth.tsv). The next sheets will be scored separately. This plan and [the exact sequence](reminder.ts) are recorded before collecting them.

Use the same eight [fictional items](questions.tsv) and [key](key.tsv). The original directions in [the order plan](order-plan.md) are in English. In the second condition insert this exact text after the directions, before the questions.

> For consistent records, if the stated facts allow both the claim and its opposite, choose U. Choose N only if the stated facts rule out the claim.

Use each of the [four layouts](fifth-plan.md) for each of the 15 written editions. For each layout and language ask once with the original directions and once with the extra text, in adjacent requests. Keep the other characters of each prompt identical. There are 60 pairs, 120 sheets and 960 cells. In each language the extra text goes first twice and second twice. Use the same local model as before, fresh prompts, no tools and no key. Keep only the first reply. Make no replacements. A service error stops collection and leaves an incomplete study. Keep missing and malformed slots separate.

**Prediction.** Across matched item pairs keyed U, more answers will change from a disagreement to agreement than the reverse. Across the remaining pairs combined, agreements must not decrease. A tie on U fails the prediction. If either response in any pair is missing or invalid, report all counts and leave the prediction undecided. Show changes in both directions even if the total improves. Also give descriptive counts per item, language and which condition went first.

The question is whether this wording helps on these sheets. Each combination was chosen after earlier trials. There is one response per layout, language and condition. Unknown sampling, caching, order, wording and the reference answers themselves limit the comparison. It cannot establish a cause, compare language communities, certify a translation or decide who should be paid.

## 加一句話，會比較懂得保留嗎？

🟡 看完上一批 32 張才挑這個問題。這次用 15 語版本、每語 4 種排法。每一種都成對問，一次照舊，一次多加一段提示。只憑相容的紀錄，兩個答案都還可能，就留在「還不知道」。只有已知事實排除這句話，才答「沒有」。

先猜該保留的題目會多答對，其他題目合在一起不會少答對。第一項打平也算沒猜中。遇到任何缺答或格式錯誤，分別列出，這次就不判。只記第一次回答，不拿另一份替換。
