# もう一つの果樹園と、一つの短い言い回し

[📚 読み方ガイド](guide.md) · [English](../../integrations/other-garden.md) · [🌐 15](../README.md)

↪ [列車の時刻表とコンピュータープログラム](packed.md)

🟡 [列車に関する二つの辞書項目](two.md) · [元の記録を探す](desk.md)

ある辞書で、もとの語句の代わりに試してみた短い言い回しが、実際に[別の辞書](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199)に載っています。読者の目にする文がどう変わったか、たどれるでしょうか？

## 指で二行を隠してみましょう

毎回、[OpenCC の同じテストの 24 項目](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202)を使います。もう一つの辞書のコピーで、三つの辞書項目のうちどれを表示するかだけを変えます。C は [`車運行`](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199) をそのまま残します。D は `運行時間` をそのまま残します。E は `運行時` を `執行時期` に変えます。[後の二つには重なる部分があります](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L1121-L1128)。

| 表示する辞書項目 | 24 項目のうち解答例と一致した数 | 14 番の出力 |
| --- | ---: | --- |
| — | 14 | `執行時間` |
| C | 24 | `執行時間` |
| D | 14 | `運行時間` |
| CD | 23 | `運行時間` |
| E | 13 | `執行時期間` |
| CE | 23 | `執行時期間` |
| DE | 14 | `運行時間` |
| CDE | 23 | `運行時間` |

まずは CDE から始めて、D だけを隠します。解答例と一致する数は 23 のままですが、出力は変わります。最初に戻って E だけを隠すと、出力は変わりません。両方を隠すと、14 番の出力が解答例の `執行時間` と一致します。これで一致する数は 24 になります。

今度は三つとも隠した状態から、D だけを表示します。列車についての 5 番の文 `火车运行时间` は解答例と一致するようになり、14 番の文 `运行时间` は一致しなくなります。一致する数は 14 のままです。読者が必要としていたのはどちらの文でしょうか？

## どこまでたどれるでしょうか？

いずれも 2026 年の十二月の記録です。日付は協定世界時（UTC）で示しています。20 日に、辞書項目 `列車運行` がまず [OpenCC](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) に、次いで [opencc-fmmseg](https://github.com/laisuk/opencc-fmmseg/blob/413af44dae9bf7f4dbfcbb5d19c2f3b7a9ba9fee/dicts/TWPhrases.txt#L170) に登場しました。26 日に OpenCC で[列車に関する提案](https://github.com/BYVoid/OpenCC/pull/1564)が出されました。同じ日のその後の更新で、[opencc-fmmseg は長いほうの項目を C に置き換え](https://github.com/laisuk/opencc-fmmseg/commit/7c1af3cafd3092a27328337191ae475e012b2824)、D を追加しました。27 日に OpenCC は[別の辞書項目を取り込みました](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536)。その項目は `火車運行` です。

日付だけでは、誰が誰のアイデアを借りたかはわかりません。[台帳を再確認した記録](desk.md)には、ここで実際に使われた例が残っています。別のグループの役に立ったことを示すには、その人たちが何をしようとしていたか、変更の前後で結果がどう変わったか、ほかに何が変わったかを調べる必要があります。❓ この読者たちについては、まだその裏付けがありません。

[私たちの小さな比較実験](../../integrations/other-garden.ts)と、手元の OpenCC 1.1.7 での確認結果は、全八行で一致しました。手元での確認では、インストール済みの `s2twp` の設定をそのまま使い、台湾の表現をまとめた語句表だけを差し替えました。もう一つのプロジェクトのソフトウェアは実行していません。このテストでは、一組の解答例とどれだけ一致するかを測っています。解答例を変えると、比較結果が逆転することもあります。

[オフラインで見られる例](../../integrations/other-garden.test.ts) · [二つの公開データファイルを確認する](../../integrations/other-garden.ts)

```sh
bun test ./integrations/other-garden.test.ts
bun integrations/other-garden.ts --fetch
```
