# 貢献と依存関係を裏づける資料

[📚 読み方ガイド](guide.md) · [English](../../integrations/README.md) · [🌐 15](../README.md)

🚆 [実際に言葉を訂正した例をたどる](phrases.md) · [繁體中文](../../integrations/火車和程式.md)

貢献一覧を読むと、コードだけを数えたときに見落とす作業が分かります。ロックファイルからは、プロジェクトが必要とするパッケージが分かります。一行に複数の役割が載っていることもあります。二つのパッケージのつながりだけでは、ソフトウェアの実行時に何が起きたかは分かりません。

🟡 [一つの懸賞を支える五つの構成要素](components.md) · Drips Wave、Drips、EAS、Allo、UMAを使う案 · [繁中討論稿](../../社區規則/懸賞整合討論.md)

## 同じ版から分かる二つのこと

最初の例では、[All Contributors CLIのコミット888f3a1](https://github.com/all-contributors/cli/tree/888f3a1020c8a96256bddd7227b0235d9f7d8349)から三つのファイルを読み込みます。マニフェストのバージョン表記は**7.2.2**です。

| 証拠 | その版で確認できたこと |
| --- | --- |
| [貢献を記載した表](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc) | 全106行のうち81行に`code`の記載があります。残りの25行にはありません。 |
| [必須の依存関係](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/package.json#L58-L65)と[pnpmのロックファイル](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L177-L204) | 直接依存のスナップショットが6件、間接依存が26件です。ルートを含めると、ノードは33個、有向辺は41本です。 |

[`yargs@18.2.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L4140-L4147)をたどってみましょう。[`cliui@9.0.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L2920-L2924)からも[`string-width@8.3.0`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L3963-L3970)からも`strip-ansi@7.2.0`に行き着きます。この例では両方の経路を確認し、共通のスナップショットは一度だけ数えます。

## ローカルで実行する

リポジトリのルートディレクトリからBunで実行します（1.3.14でテスト済み）。パッケージのインストールは不要です。テスト用のデータは人工的に作ったもので、テストはオフラインで実行できます。

```sh
bun test ./integrations
bun run integrations/cli.ts contributors integrations/examples/contributors.json
bun run integrations/cli.ts pnpm integrations/examples/manifest.json integrations/examples/lock.yaml
bun run integrations/cli.ts cyclonedx integrations/examples/cyclonedx.json
bun run integrations/cli.ts deps-dev - < integrations/examples/deps-dev.json
```

入力を手元のファイルに差し替えるか、一つの入力ストリームに`-`を使います。各コマンドは集計結果を一つのJSONレポートとして出力します。ローカルの読み取りプログラムはURLを受け付けず、ファイルへの書き込みも、パッケージのスクリプトの実行もしません。非公開の入力はバージョン管理の対象外にしてください。集計件数が少なくても、状況によっては情報が推測されることがあります。

- **All Contributors**　`.all-contributorsrc`をJSONとして読み込みます。[標準キーワード](https://allcontributors.org/en/project/specification/emoji-key/)は種類ごとに各行で一度だけ数えます。独自のラベルは`other`にまとめて各行で一度だけ数えます。一行に複数の役割が載る場合があります。`code`がないときに分かるのは、その表に記載がないことだけです。役割一覧の形式に誤りがあると、レポートの作成を中止します。
- **pnpm**　`package.json`と[ロックファイル v9](https://pnpm.io/lockfile-format)を読み込み、任意の[起動用文書](https://pnpm.io/lockfile)は読み飛ばします。唯一のルートインポーターで必須パッケージの名前とバージョン指定を照合し、解決されたバージョンを検証して、`dependencies`だけをたどります。開発用と任意の依存関係は除きます。対応するのは、三つの数値からなる安定版の通常のレジストリスナップショットで、ルートでのバージョン指定が完全一致、キャレット、チルダのいずれかの場合です。必須の経路に参照先の欠落、宣言の矛盾、別名、ワークスペースへのリンク、ピア依存、同梱パッケージがあると、レポートの作成を中止します。手元のファイルが一致しても、同じ出所だとは証明できません。
- **グラフのレポート**　向きを区別して、有効なノードの組をそれぞれ一度だけ数えます。ルートは別に扱います。直接つながる経路があれば、より長い経路より優先します。`roots + direct + indirect + unlinkedOrUnknown = nodes`。`incomplete`が真なら、入力データに欠落や矛盾があります。その場合も、集計値が表すのは確認できたつながりです。これらのプログラムは元データのスキーマ全体を検証するものではなく、インストールや利用の事実も証明しません。

## 公開資料を使った検証（任意）

各コマンドは、あらかじめ指定されたHTTPSの取得先からだけデータをメモリに読み込みます。認証情報を送らず、リダイレクトを拒否し、数値が想定どおりかを確認します。手元の入力データは送信しません。取得に失敗した場合や結果が変わった場合は、別の版に差し替えず、ゼロ以外の終了コードを返します。

```sh
bun run integrations/public-examples.ts --fetch cli
bun run integrations/public-examples.ts --fetch cyclonedx
bun run integrations/public-examples.ts --fetch deps-dev
```

**独立したCycloneDXの例**　[LaravelのPHPデモ](https://github.com/CycloneDX/bom-examples/blob/7d9172d00c88c05a8f1ccb90589d111870fc9d86/SBOM/laravel-7.12.0/bom.1.2.json)には、ルートとは別に62個のコンポーネントがあり、直接依存が1件、間接依存が61件、辺が113本あります。[1.2形式のJSON読み取りプログラム](https://github.com/CycloneDX/specification/blob/master/schema/bom-1.2.schema.json#L832-L855)では、ルートには`metadata.component`、参照の照合には一意の`bom-ref`の値を使い、辺には`dependencies`だけを使います。参照だけが記載された行は、依存先のない末端ノードを表します。行そのものがなければ、そのノードから先の依存関係は不明です。重複する参照は未解決のまま残します。

**旧版のdeps.devの例**　[GetDependencies v3](https://docs.deps.dev/api/v3/#getdependencies)では、ルートを先頭に、インデックスでノードを識別します。**7.2.0**のサンプルにはノードが34個、system/name/versionの組み合わせで区別したキーが33種類、直接依存が6件、間接依存が27件、辺が44本あります。確認時には7.2.1と7.2.2へのリクエストに対してHTTP 404が返りました。Googleが公表しているこのエンドポイントの提供終了日は2027年5月20日です。保存済みのv3のJSONは引き続きオフラインで読めます。
