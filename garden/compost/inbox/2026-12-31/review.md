# 🔎 What the examples can show · 四個容易看走眼的地方

[🌱 肥料區](../../README.md) · [📚 原檔](README.md)

🟡 **AI flags for owner review · AI 暫標，等園主挑選。** 紅色圈出「可能只會考過的題目」。橘色圈出「這批例子能說到哪裡」。原始觀察和後來的推論分開看。

## A

🔴 **Same test twice · 補了舊題，又拿舊題來考**

[看原表](../../../integrations/答對更多以後.md?plain=1#L65-L80) · [English](../../../integrations/changes.md) · [116 題逐題記錄](../../../integrations/examples/return-data.csv)

看到哪四題錯了才選修法。一次試驗救回四題，也把原本答對的三題弄錯。這張卷能留下那三個反例。新句子能不能一起顧到，還沒看見證據。

The repair was chosen after seeing the failures. One run recovered four matches and lost three on the same sheet. It tells us which cases changed. Performance on unseen sentences remains open.

## B

🔴 **Repeated questions · 同一個 AI 反覆讀**

[看兩排題目](../../../research/outcomes/剩下的七十枚.md?plain=1#L39-L57) · [English](../../../research/outcomes/reserved.md) · [原卷和判法](../../../research/outcomes/replay/languages/clarification-plan.md?plain=1#L89-L111)

同文重問 60 對，51 對至少有一格不同。AI 的第二排把數量和先後一起換了。可以記下哪一格會混淆，還無法判定哪種寫法讓真人學會。

One local model saw 15 editions. At least one answer differed in 51 of 60 repeated pairs. Both the balance and the order changed on its second row. The exercise cannot establish how people learn.

## C

🔴 **Missing contrast · 警鈴永遠響也會滿分**

[看收據練習](../../../research/outcomes/解了幾題.md?plain=1#L67-L71) · [English](../../../research/outcomes/one.md) · [原始例子](../../../governance/bounties/examples/matches.csv)

只在「交易代號重複就提醒」這個假設下，原先五例都該響。一直響也全對。加上代號不同的例子 I，才看出它不會安靜。這件事可以提醒出題的人補一題反例。

Under the alternative repeated-label rule all five cases require a warning. A constant alarm passes. Case I calls for silence and exposes that shortcut. The original payment rules are unchanged.

## D

🟠 **Selected examples · 小樣本不能當全園機率**

[看八個例子](../../../research/conditions/重算.md?plain=1#L11-L30) · [English](../../../research/conditions/recount.md) · [試算表](../../../research/conditions/eight.csv)

同樣八個手選例子，把「今天有付對」換成「全部付完了」，只一題換邊，漏報就從四件裡兩件變成五件裡三件。可以看出兩個問題有差，實際漏報率仍未知。

Changing the question shifts one case. Misses go from two of four to three of five. Those fractions describe deliberately chosen cases. They give no population rate.

[🟡 回到待篩選的材料](../README.md)
