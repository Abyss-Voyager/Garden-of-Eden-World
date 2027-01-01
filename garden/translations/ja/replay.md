# 二つの行を入れ替えると、どこかのプロジェクトの取り分が変わる？

[📚 読み方ガイド](guide.md) · [English](../../research/conditions/replay.md) · [🌐 15](../README.md)

🟡 [前の問い「丸め処理」](compare.md) · [メモを残す](note.md)

プロジェクトも、記録された月も、行った操作も同じです。変えるのは二つの行の位置だけです。答えを見る前に、予想を書いてみましょう。**303 件の金額のうち、何件が変わるでしょうか？**

<details>
<summary>予想を確かめる</summary>

**75 件の金額が変わりました。** 今回の試行では 2 件が増え、73 件が減りました。変化の幅は最大で 21.63 OP でした。入れ替えたのは、同じ開発者と同じツールに関する、月の異なる二つの記録の位置だけです。

予想と実際に見た結果の両方を残しましょう。結果の記録だけでは、途中で考えが変わったかどうかをほかの人が判断できません。

金額はどれくらい動いたでしょうか。丸めた後の金額で比べると、変化した 75 件のうち、増えた分の合計は 21.93 OP、減った分の合計は 21.99 OP です。活動記録全体を逆順にしても変わるのは 75 件ですが、増加分は計 3,117.33 OP、減少分は計 3,117.39 OP です。どちらの比較でも、もともとゼロの 220 件と上限に達した 8 件は変わりません。

このペアで違うのは月の欄だけです。月だけを入れ替えても、行ごと入れ替えても、まったく同じファイルになります。観察結果は一つと数えます。元のプロジェクトのコードを読み、独自に書いた[別の計算プログラム](../../research/conditions/second-approach.ts)でも、元の順とすべて逆にした順の両方を試しました。

</details>

## 余分な 0.04 はどこから来た？

この例では、トークンの単位は OP です。Optimism の開発者向けツール助成で、ある回に使われた[五つの入力表](https://github.com/ethereum-optimism/Retro-Funding/tree/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/data)と[設定](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml)をもとに計算しました。自分たちで計算した金額をプロジェクト ID ごとに[表示額](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json)と照合すると、**303 件中 303 件**が一致しました。金額がゼロの 220 件も含みます。丸める前の合計は 500,000 OP で、誤差は百万分の一 OP 未満でした。各行を小数点以下二桁に丸めると、44 件が増え、31 件が減り、合計は 500,000.04 OP になりました。

このように、手元の計算で差額を再現できました。[公開ファイル](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L212-L217)は表示用です。どの回の計算で作られたのか、実際に支払いがあったのかは、このファイルだけでは証明できません。

## 同じ記録を違う順序で読む

| 試行 | 増加 | 減少 | 変化なし | 合計（OP） |
| --- | ---: | ---: | ---: | ---: |
| 元の順序 | 0 | 0 | 303 | 500,000.04 |
| 先ほどの二つの記録だけを入れ替える | 2 | 73 | 228 | 499,999.98 |
| すべての活動記録の行を逆順にする | 39 | 36 | 228 | 499,999.98 |
| 月の古い順に並べる | 42 | 33 | 228 | 500,000.02 |
| 同じ月の行が連続する区間ごとに、区間内だけを逆順にする | 0 | 0 | 303 | 500,000.04 |
| パッケージの行だけを逆順にする | 0 | 0 | 303 | 500,000.04 |

各行を元の順序での結果と比べてみましょう。二つの試行で合計が同じ 499,999.98 になりました。全体を逆順にしたとき、個々の金額の変化は最大で 459.11 OP でした。どの試行でも、対象となるプロジェクトは同じでした。

**なぜここでは順序が重要なのでしょうか？** パイプが東西に分かれるところを想像してください。西側の重みは 1 です。東側の記録には順に 1 と 3 とあります。最後に読んだ値だけを残すと、東と西の重みの比は 3 対 1 です。同じ記録用紙を逆の順に読むと、比は 1 対 1 になります。

[計算](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L125-L135)には [PageRank](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L500-L563) を使います。同じ二点を同じ向きに結ぶ線が再び現れると、[グラフ](https://networkx.org/documentation/stable/reference/classes/generated/networkx.DiGraph.add_weighted_edges_from.html)ではその重みが更新されます。グラフに取り込むのは、重みがゼロより大きいものだけです。ファイルで後から読み込む記録が、より古い出来事を表すこともあります。[配分の段階](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L53-L74)で一定の予算を分け合うため、ある箇所の変化がほかのプロジェクトにも及ぶことがあります。

## 何が変われば結論も変わる？

全体を逆順にする試行の後、今度は二つの記録だけを入れ替えてみました。開発者とツールの組み合わせごとに、重みがゼロより大きい記録のうち、最初と最後の記録が別の月に属するかを調べました。ファイルの順で最初にこの条件を満たした組み合わせを選び、その二つの記録の位置だけを入れ替えました。別の試行では、[計算を止める目安となる許容誤差](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.link_analysis.pagerank_alg.pagerank.html)だけを `1e-8` から `1e-12` に変えました。この変更で 6 件の金額がそれぞれ 0.01 OP ずつ変わりました。

別々に作った二つのプログラムで計算すると、元の順序でも、すべての活動記録を逆順にした場合でも、プログラム間で金額が一致しました。どちらも同じ元の計算方法を参照しています。二つの記録だけを入れ替えたのは追加の試行です。これらの試行からは、誰が何を意図したのかも、コミュニティがどの順序を望むのかもわかりません。

❓ この作業では何の順序が大切でしょうか？ 日付はそのままにして、記録帳のページの順序を逆にしてみましょう。次に、日付そのものを変えてみましょう。[ページが一枚抜けた場合も試してみる](missing.md)。

[オフラインの例](../../research/conditions/replay.test.ts) · [再計算を試す（任意）](../../research/conditions/replay.ts) · [スコアが配分プログラムに届くまで](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L138-L165)

プロジェクトのルートディレクトリで `bun test ./research/conditions/replay.test.ts` を実行すると、架空のデータを使います。Bun 1.3.14 で `bun run research/conditions/replay.ts --fetch` を実行すると、指定された 7 個の公開データファイルをダウンロードし、各ファイルの指紋を照合して、合計と件数を表示します。名前が `Cents` で終わる項目の金額は、百分の一 OP 単位です。
