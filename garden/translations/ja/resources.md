# 資源

[エデンの園](README.md) · [六本の木](garden.md) · [白書](preface.md) · [すべての言語](../README.md)

![資源 · ブロックチェーン資源図鑑 · 証明書があればポンプは動く？ · 仮の例 · 利用可能な資源 · ポンプはあと2時間使える · 利用権 · 誰が起動できる？ · 成果 · 水が届いた果樹園の数は？ · 計算資源を使った記録のほかに、何があれば貢献を示せる？](assets/res.png)

## ブロックチェーン資源図鑑

資源には処理能力、データ、権利、資産などがあります。チェーン上の記録、実際の供給、最終的な成果を別々に調べます。呼び方はチェーンによって違うので、まず一般的な例を挙げます。皆さんの追記を歓迎します。

🟡 2時間借りられるパソコンを1時間使ったとします。その道具が三つの果樹園に役立ったと言うには、それぞれの園で効果を確かめる必要があります。利用可能時間、実際の利用時間、成果を分けて記録します。

<details>
<summary>計算と容量</summary>

- **計算能力**　プロセッサが計算する能力です。CPUやGPUはチェーンの外でも作業できます。稼働時間は投入量を表し、同じ時間にできる仕事は機器によって異なります。
- **ブロック容量**　一つのブロックに入る取引やデータの量には限りがあります。手数料はその利用にかかる費用です。
- **資源の計測**　Ethereumはガス、Solanaは計算単位（CU）で計算量を測ります。TRONでは取引のバイト数を帯域幅、コントラクトの計算量をエネルギーで測り、投票権は別に扱います。
- **状態と保存**　チェーン上の状態は現在のデータを保持します。大きなファイルはチェーンの外に置けます。IPFSのコンテンツアドレスはデータを識別しますが、長期保存にはコピーを維持する人が必要です。

**出典**　[Ethereumのガス](https://ethereum.org/en/developers/docs/gas/) · [チェーン外の計算](https://docs.iex.ec/protocol/proof-of-contribution) · [ブロック](https://ethereum.org/en/developers/docs/blocks/) · [Solanaの手数料](https://solana.com/docs/core/fees) · [TRONの資源](https://developers.tron.network/docs/resource-model) · [ファイルの保存](https://docs.ipfs.tech/concepts/persistence/)

</details>

<details>
<summary>ネットワークと検証</summary>

- **ノードと合意**　ノードはデータを中継し、検証します。共通の台帳について合意するために、ネットワークごとに作業量や預けた資産などに基づく方式を使います。
- **取引と確定**　取引は状態の変更を求めるものです。送信、ブロックへの収録、最終確定は別の段階です。収録されても実行に失敗することがあるので、結果を確認します。
- **データ可用性**　検証に必要なデータを入手できることです。長期保存には別の手配が必要です。
- **処理の拡張と証明**　レイヤー2では取引をまとめて処理できます。証明や異議申立ての仕組みで、規約に沿って結果を検証します。

**出典**　[ノード](https://ethereum.org/en/developers/docs/nodes-and-clients/) · [プルーフ・オブ・ステーク](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/) · [プルーフ・オブ・ワーク](https://ethereum.org/en/developers/docs/consensus-mechanisms/pow/) · [取引の結果](https://solana.com/docs/core/transactions) · [データ可用性](https://ethereum.org/en/developers/docs/data-availability/) · [処理の拡張](https://ethereum.org/en/developers/docs/scaling/)

</details>

<details>
<summary>データと接続</summary>

- **問い合わせと索引**　遠隔手続き呼出し（RPC）によりアプリからノードに問い合わせます。索引はデータを検索しやすく整理します。
- **名前とアドレス**　人が読める名前をアドレスに対応付けられます。名前だけで本人確認はできません。
- **オラクル**　価格や天気などの外部情報をチェーン上のプログラムに届けます。情報源が間違うこともあります。
- **ブリッジとメッセージ**　ネットワーク間でデータや資産を表す情報を運びます。何を信用する仕組みかを調べ、元の資産とその代替表現を二重に数えないようにします。

**出典**　[ノードへの問い合わせ](https://ethereum.org/en/developers/docs/apis/json-rpc/) · [索引](https://thegraph.com/docs/en/subgraphs/developing/creating/subgraph-manifest/) · [名前のサービス](https://docs.ens.domains/learn/what-is-ens/) · [オラクル](https://ethereum.org/en/developers/docs/oracles/) · [ブリッジ](https://ethereum.org/en/developers/docs/bridges/)

</details>

<details>
<summary>身元と権限</summary>

- **アカウントとウォレット**　ウォレットは署名権限の管理を助けます。資産はアカウントの残高や未使用の取引出力として記録できます。
- **スマートコントラクトと権限**　コントラクトはコードを実行します。役割、上限、複数の署名などで権限を定めます。誰が変更、取消し、更新を行えるかも確認します。
- **証明と魂に結びつく身分証**　署名で出所を調べられても、内容の確認は必要です。ソウルバウンドトークン（SBT）は譲渡できませんが、それだけで一人一枚とは証明できません。
- **運営**　提案、投票、実行の権限を持つ人がそれぞれ違う場合があります。決定が実行されたかどうかは別に確認します。

**出典**　[Bitcoinの取引](https://developer.bitcoin.org/devguide/transactions.html) · [アカウント](https://ethereum.org/en/developers/docs/accounts/) · [権限管理](https://docs.openzeppelin.com/contracts/5.x/access-control) · [複数署名](https://docs.safe.global/advanced/smart-account-concepts) · [証明の参照](https://docs.attest.org/docs/tutorials/referenced-attestations) · [譲渡不可の規格](https://eips.ethereum.org/EIPS/eip-5484) · [検証可能な資格情報](https://www.w3.org/TR/vc-data-model-2.0/) · [自律分散組織](https://ethereum.org/en/dao/)

</details>

<details>
<summary>資産と公共財</summary>

- **ネイティブ通貨とトークン**　ネイティブ通貨で手数料を払えます。ERC-20は代替可能な単位を扱い、ERC-721は個別の資産を区別し、ERC-1155は複数種類を管理できます。
- **ステーブルコインと流動性**　ステーブルコインは基準となる価値に連動することを目指します。流動性は許容できる価格で交換できる度合いです。
- **融資と持分**　担保付きの借入れには清算や損失のリスクがあります。保管庫の持分は共同資産に対する権利を表し、元の資産と持分を二重に数えません。
- **資金庫、支援、公共財**　資金庫に資産を保管でき、支援金には使途の指定があります。エデンでは身分証がないと確認された分は公共財になり、王も動かせません。これは共同体の原則であり、現在チェーン上の資金管理は運用していません。

**出典**　[トークン規格](https://ethereum.org/en/developers/docs/standards/tokens/) · [ステーブルコイン](https://ethereum.org/en/stablecoins/) · [分散型金融](https://ethereum.org/en/defi/) · [清算](https://aave.com/help/borrowing/liquidations) · [保管庫の持分](https://eips.ethereum.org/EIPS/eip-4626) · [オープンソースへの支援](https://www.drips.network/solutions/dependency-funding)

</details>

## 次の葉

❓ 二つのプロジェクトが同じパソコンを重なる時間帯に借りたら、実際に使える量をどう確かめますか？

🟡 資源を一つ選び、公開情報だけで試してください。個人情報や非公開の認証情報は省きます。

- 名前、ネットワーク、提供方法 ＿＿＿＿
- 数量、単位、利用可能な時間帯 ＿＿＿＿
- 利用できる人と許可を取り消せる人 ＿＿＿＿
- 実際の使用量と証拠 ＿＿＿＿
- 成果と検収方法 ＿＿＿＿
- ほかの項目と重複していないか ＿＿＿＿

[哲学](philosophy.md) · [数学](mathematics.md) · [経済](economy.md) · [良心](conscience.md) · [資源](resources.md) · [業](karma.md)

[参加方法](CONTRIBUTING.md)
