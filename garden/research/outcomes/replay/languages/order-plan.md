# When the order or code changes

**🟡 A follow-up chosen after [the first run](README.md)** · [Question sheet](questions.tsv) · [繁體中文](#zh)

In the initial run the model disagreed with a key on the same two kinds of question across three editions. The text, code, position and surrounding questions varied together. Separate two of those changes. This cannot isolate the effect of an entire language.

## Design fixed before collecting this follow-up

Use the exact eight questions per edition, the same English directions below and the same local Qwen3.8 Flash Next model label. The three editions with a disagreement were selected after seeing those disagreements. English is the reference. Use the order en, zh-Hant, de, th. Do not pool any of these responses with the initial run.

> Classify each fictional question only from its stated evidence. Treat the entries as separate cases. Answer Y if the claim in the question is supported, N if contradicted, U if the evidence is insufficient to know what happened, C if records conflict on the same event. Never assume unstated facts. Return a JSON object of just the item codes as keys and the single-letter labels as string values. No explanations or code blocks.

1. Give items 1 through 8 the codes `B4 G2 W8 D5 Z1 K7 P9 S3` respectively. Pair items with their codes and question text. With zero rotation this is the baseline.
2. **Order only**. Rotate the eight pairs left by 0 through 7 places. Each item keeps its own code. Each visits every position.
3. **Codes only**. Keep the questions in item order. Rotate the list of codes left by 0 through 7 places. Each item gets every code. Each stays at its own position.
4. For each rotation, run order first and then codes, cycling through the four editions within each step. The two zero rotations deliberately repeat the same prompt once per edition. A difference there can occur without either manipulation. There are 64 requests and 512 labels. The two baselines count twice as observations and once as distinct input per edition.
5. Use one request per sheet, the directions, a newline and a compact JSON object in the specified key order. No files, solution labels or previous answers in the prompt. Keep the first reply for each request. A missing label counts as missing. Keep unparseable replies or invalid labels as invalid. Show incomplete runs. Never replace them with a retry.

**Predictions.** Compare each item with the existing key and also with itself. Flag disagreements per item, missing and invalid labels, any change when only order or codes rotate, and any difference between repeated baselines. Expect the same answer across rotations if these details do not matter. A change warrants examination. No difference would leave wording and other untested causes open. Eight items and a single model cannot rank languages or decide who deserves a reward.

<a id="zh"></a>

## 把題號遮住再讀

🟡 第一次看到分歧後，挑出繁中、德文、泰文，再用英文對照。先把做法存下來。沿用八題、原答案、同一模型標籤和上面的英文說明。作答時只給題面、代號和說明。

| 換什麼 | 哪裡不動 | 看哪裡 |
| --- | --- | --- |
| 八題輪流排第一 | 每一題帶著自己的代號 | 第幾個看到會改口？ |
| 八個代號輪流排第一 | 題目順序 | 換個代號會改口？ |
| 第一排兩次一樣 | 連代號都一樣 | 沒換東西也會改口嗎？ |

每個版本各 16 張卷，每張 8 題，共 64 張卷、512 格。兩次起點相同，特地再問一遍。依上列順序，每張只記第一次作答。沒答、讀不出來和答錯分開記。先前那 120 格另存。

預期證據不變，判斷就一樣。要看同一題在不同位置或代號下是否改口，也要看它跟答案是否相符。這四個版本是看到結果後才選的。即使每次都一樣，仍然不能判斷哪一種語言比較好，也不能拿來決定誰領獎。

## Added before any follow-up answers

The first 15 editions used eight distinct layouts. An item could have the same position and code in two editions and still get different answers. We will first replay the exact original sheets that contained a disagreement. Then repeat the 64-sheet comparison three times in all. Keep the original plan and report the first block separately.

| Batch | Sheets | Labels | What is held still? |
| --- | ---: | ---: | --- |
| Original prompts, eight rounds of zh-Hant, de, th | 24 | 192 | The text, directions, code and position of each original item |
| Initial comparison with the 64 sheets above | 64 | 512 | One factor at a time |
| Two additional repetitions of that comparison | 128 | 1,024 | Identical requests to those of the first block |

[The exact order and labels](design.ts) define 216 new requests and 1,728 slots. A blank reply is missing, malformed JSON or a duplicate key invalidates the sheet. In a well-formed sheet an absent code is missing and a wrong label format is invalid. Report each separately. A disagreement requires a readable label. Compare like items within each edition, including the baseline twice. Record any variation within identical prompts separately from variation across prompts. Do not treat identical inputs or repeated calls to one model as independent people.

The local interface reports a model label. We have no verified sampling temperature, random seed, cache behavior or independence guarantee. A different response after a rotation cannot establish that the rotation caused it. Report differences even if they overturn the prediction. Leave the three original differences untouched. No human or financial decisions follow.

## 開跑前補上的對照

先把第一次有分歧的三張原卷各照抄八次，題目、順序和代號都一樣。再把上面的 64 張卷做三組，第一組分開報告。共 216 張新卷、1,728 格。空白、格式錯、有效但和答案不同，各自列出。只拿有效的回答互相比對。

同一份卷子也可能答得不一樣。能查到模型標籤，查不到取樣設定、隨機種子、快取和每次作答是否獨立。就算換了題序剛好改口，仍不足以說是題序造成的。原來三格分歧照留。

**What “first” means.** The initial run recorded one local worker attempt on each of 15 sheets. We saved the JSON returned by the local interface. Text outside the extracted JSON is unavailable. For the new comparison, accept only that same worker label with a single attempt. Record an interface error separately if it cannot supply the answer. Count an unreadable response as invalid and an empty response with no reported error as missing. Keep all available sheets if execution stops.

**「第一次」看哪一份？** 原來的 15 張卷各有一次本機作答紀錄。留存的是工具送回的答案表，表格以外的原始輸出看不到。接下來每張卷只用同一個本機模型標籤，限定一次。工具錯誤另記，讀不出來和空白分開。若中途停止，已收到的原答照留。
