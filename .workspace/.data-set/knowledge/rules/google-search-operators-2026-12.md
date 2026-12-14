---
id: bl-rules-google-search-operators-2026-12
title: Google 検索の演算子（OR・-・site:・after:・intitle:・数値の範囲 ..・loc: ほか）の公式の説明
category: rules
aliases: [Google 検索演算子, 検索演算子 OR 大文字, -site: 書き方, after: 日付, intitle:, 数値範囲 .., loc: location:, ウェブ検索の精度を高める, Google 検索の結果を絞り込む]
updated: 2026-12-14
---

## 事実

対象記事: `src/content/ja/soundproof-rental/google-search-how-to-find-rental/index.mdx`（検索の式・演算子の説明）。公式の説明に書かれていることだけを表にし、書かれていないことは下の「メモ」に「未確認」で置く。

| ID | 主張 | 値 | 出典 URL | 確認日 | 期限 |
|---|---|---|---|---|---|
| F01 | 公式ヘルプ「Google 検索の結果を絞り込む」（旧題「ウェブ検索の精度を高める」。英語版 Refine Google searches）が検索ボックスの演算子として挙げているもの | 完全一致の `" "`、除外の `-`、`site:`、`before:`、`after:`、`filetype:` の6つ。`OR`・`..`・`intitle:`・`inurl:`・`*`・`loc:` はこのページに記載なし | https://support.google.com/websearch/answer/2466433?hl=ja | 2026-12-14 | 2027-03-14 |
| F02 | 完全一致 | 「単語またはフレーズを引用符 `""` で囲んで入力します。」（例 `"世界一高い建築物"`） | https://support.google.com/websearch/answer/2466433?hl=ja | 2026-12-14 | 2027-03-14 |
| F03 | 除外 `-` | 「除外する語句の前に「-」と入力します。」（例 `ジャガー 速さ -自動車`）。高度な検索ページの例も `-紅茶`、`-"ジャック ラッセル"` と、マイナスを語・フレーズの直前に付ける形 | https://support.google.com/websearch/answer/2466433?hl=ja / https://www.google.com/advanced_search | 2026-12-14 | 2027-03-14 |
| F04 | `site:` | 「サイトまたはドメインの前に「site:」と入力します。」（例 `site:youtube.com 猫の動画`） | https://support.google.com/websearch/answer/2466433?hl=ja | 2026-12-14 | 2027-03-14 |
| F05 | 演算子と検索語の間のスペース | 英語版に「Do not put spaces between the operator and your search term.」。日本語版は、スペースを入れると通常検索になる例として `site: nytimes.com`（無効）と `site:nytimes.com`（有効）を示す | https://support.google.com/websearch/answer/2466433?hl=en / https://support.google.com/websearch/answer/2466433?hl=ja | 2026-12-14 | 2027-03-14 |
| F06 | `before:` `after:` | 「最終更新」が指定日より前／後のドキュメントを探す。両方を組み合わせると期間を指定できる。英語版の例は `astronomy discoveries after:2026/03/10`（スラッシュ区切り）。公開日ではなく最終更新日が対象の説明 | https://support.google.com/websearch/answer/2466433?hl=en | 2026-12-14 | 2027-03-14 |
| F07 | `OR`（いずれかの語を含む） | Google 高度な検索ページの「いずれかのキーワードを含む」の説明に「キーワードとキーワードの間に OR を挿入します（例: 小型 OR 中型 ）」 | https://www.google.com/advanced_search | 2026-12-14 | 2027-03-14 |
| F08 | 数値の範囲 `..` | Google 高度な検索ページの「数値の範囲」の説明に「2 つの数値の間にピリオドを 2 つ挿入し、単位を付記します（例: 5..15 kg、$300..$500、2010..2011）」。公式は範囲指定の方法として案内している | https://www.google.com/advanced_search | 2026-12-14 | 2027-03-14 |
| F09 | ページタイトル・URL に絞る | 高度な検索ページの「検索対象の範囲」で「ページ全体、ページ タイトル、URL、目的のページへのリンク」から選べる（フォーム項目の説明。検索ボックスに打つ `intitle:` などの書き方は、この説明にも F01 のヘルプにもなし） | https://www.google.com/advanced_search | 2026-12-14 | 2027-03-14 |
| F10 | `site:` の対象 | Search Central の説明では、ドメイン・URL・URL プレフィックスの結果を出す演算子。例 `site:example.com`（`www.example.com` と `recipes.example.com` を含む）、`site:https://www.example.com/ramen`。例の書き方はコロンの直後にスペースなし | https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site | 2026-12-14 | 2027-03-14 |
| F11 | Search Central「Debugging with Google Search Operators」が挙げる演算子 | `filetype:`、`site:`、画像検索だけの `imagesize:`・`src:` の4つ。`OR`・`-`・`intitle:`・`..`・`loc:` の記載なし | https://developers.google.com/search/docs/monitor-debug/search-operators | 2026-12-14 | 2027-03-14 |

## メモ（事実ではないこと: 経緯、出典どうしの食い違い、取れなかったこと）

### 記事の記述と公式の突き合わせ（2026-12-14 時点）

| 記事の記述（行） | 公式で確かめられたか | 判定 |
|---|---|---|
| `"福岡市"` の完全一致（L28・35・106） | F02 | 確認済み |
| `-site:suumo.jp`、マイナスと `site:` の間に空白を入れない（L37） | `-`（F03）と `site:`（F04）は個別に確認。「演算子と語の間にスペースなし」も確認（F05）。ただし `-site:` を組み合わせて除外する書き方と、マイナスの直後の空白への言及は公式ヘルプにない | 部分的に確認（組み合わせ・マイナス直後の空白は未確認） |
| `OR` で「いずれかの語を含む」（L36・67・72） | F07 | 確認済み |
| `OR` は必ず大文字（L36） | 公式の文言は、例が大文字の `OR` であるだけで、小文字だと動かないという明文は取れなかった | 未確認（大文字で書く例は公式にあるので、記事の書き方自体は公式の例どおり） |
| `after:2026-01-01`（L38・54） | `after:` の働きは F06 で確認。ただし公式の例はスラッシュ区切り（`2026/03/10`）で、ハイフン区切りが通るかの記載なし。対象は「最終更新」であり、記事の「指定日以降のページ」は、公開日でなく最終更新日と読める点が違う | 働きは確認、ハイフン区切りは未確認、「最終更新」の言い方は記事とずれあり |
| `intitle:"楽器可"`（L53・92） | 検索ボックス用の `intitle:` は、2026-12-14 に確認した公式ヘルプ（F01）・Search Central（F11）に載っていない。高度な検索のフォームでタイトルに絞れることは F09 で確認 | 演算子としては未確認（フォームでの絞り込みは確認済み） |
| 数値の範囲 `50000..70000`「動作が安定しません」・「Googleには、金額の範囲で絞る機能がありません」（L63・65・138〜142） | 公式の高度な検索ページは `..` を「数値の範囲」の指定方法として案内している（F08、単位を付ける）。「動作が安定しない」の根拠は公式で取れなかった。単位が「円」「万円」で効くかも公式に例がない | 記事の「機能がありません」は公式の案内と食い違う（記事を直す判断材料）。「安定しない」は未確認 |
| `loc:` `location:` は使えない（L98〜102・144〜146） | F01・F11 に `loc:`・`location:` の記載なし。「公式ヘルプで案内されている主な演算子に含まれない」は確認できる。「動作が安定しない」「使えない」は、公式の廃止告知を見つけられなかった（検索したが第三者の記事のみで、互いに食い違う） | 「公式で案内されていない」は確認済み、「使えない（廃止）」は未確認 |
| 括弧 `( ... )` で語をまとめる（L28・72ほか） | 公式ヘルプ・Search Central・高度な検索ページのいずれにも括弧の説明なし | 未確認 |
| 「演算子の挙動は変わりうる」（L115） | 公式の記載は取れなかった（Search Central は演算子の結果が網羅的ではないとする趣旨の注意を `site:` に付けている程度） | 未確認（記事の注意書きとしては無難な表現） |

### 取れなかったこと

- 公式の `OR` の大文字必須の明文。出典の候補は、2026-12-14 時点でログインなしに読めなかった（Google サイトの旧「GoogleWebSearchEducation」ページ）。第三者の記事・大学の案内は多数が「大文字」と書くが、公式ではないので表に載せない
- 公式ヘルプの旧版（Search operators 136861 など）は、現行版では F01 と同じ内容にまとまっており、旧版の演算子（`intitle:`・`inurl:`・`related:`・`cache:` など）の説明は現行の公式ページに残っていない
- 結論の使い分け: 「公式に案内されている」と言えるのは F01〜F11 の範囲だけ。`intitle:`・`loc:`・`after:` のハイフン区切り・括弧は、記事では「公式の案内にはないが、検索結果で試して確かめる」といった言い方にとどめるのが安全
