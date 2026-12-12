# T-111 防音室の耳鳴り・耳詰まりの記事分割 報告

- 指示書: `.workspace/codex/orders/2026-12-10-T-111-ear-pressure.md`
- 書き手: CC サブエージェント（Sonnet 5.5）。使用量の上限で止まった前回の続き
- 状態: 執筆完了・CC 検収待ち

## やったこと

| 記事 | 変更 | 使った正本の ID |
|---|---|---|
| `soundproof-room/ear-pressure-tinnitus-dizziness`（A） | description と冒頭から酸欠・換気を外し、酸欠・換気の3 H2 を H2「酸欠・換気が気になるとき」1つに集約（B・C へ）。切り分け表の頭痛行・対処・FAQ（酸欠・寝る）から B・C へ。`lastmod`・`research` | C15 |
| `soundproof-room/soundproof-room-oxygen-co2`（B、新規 draft） | 先に答え、CO2の目安表、式と容積・人数・時間の試算、換気扇ありの頭打ち、一酸化炭素、自作、寝るとき（睡眠中の試算は書かない）、CO2モニター、FAQ | C01〜C07、C10〜C17f（C15 の 1.2畳の 1,000ppm は除く） |
| `soundproof-room/soundproof-room-ventilation-fan`（C、新規 draft） | 先に答え、吸気と排気、音を漏らさない工夫、ロスナイ、ユニット防音室、換気量、簡易・自作、FAQ | C12、C14、C16 |
| `compact-booth-under-1-5-tatami` | H3 を縮めて B へ。ドアを開ける間隔を「当サイトの目安」に | C12、C14 |
| `soundproof-room-pollen-protection` | 「15分」「眠気を感じるレベル」を C15 の値に、B へ | C15 |
| `proofroom-aircondition-select` | 「30〜60分」「400〜700ppm」「2,000ppm以上は頭痛」を C15 の値に、C へ | C02、C15 |
| `creator/collab-streaming-soundproof-space` | 外気420、4.60㎥、約4分、約76㎥/h（1人約38）に、B へ | C01、C02、C07、C13、C15、C16 |

## 確認

- admin-lint（7本）: ERROR 0。WARN は一人称の目安（0〜1箇所）と、既存の花粉記事49行・エアコン記事89行の段落長
- `check:links`: B・C が draft のため、A・compact-booth・pollen・aircondition・collab から B・C へのリンク10件が「行き先なし」（B・C の公開時に解消）。ほかのエラーなし
- §3 の相互リンク表は、B・C の関係分（B→A,C,compact-booth,closet-diy,sleep-quality／C→B,A,aircondition）を確認
- 既存記事の改行コード（CRLF）は維持。ビルド未実行
- 筆者の体験・感想は足していない。CO2モニターのカードは置いていない

## 画像計画

| ID | 種類 | 位置 | 状態 |
|---|---|---|---|
| B cover | サムネイル（ai） | frontmatter `image`（未設定。生成後に足す） | プロンプト案 |
| B fig-01 | svg-chart | 「1人で1,000ppmと2,000ppmに達するまでの時間」の表の後 | マーカー設置 |
| C cover | サムネイル（ai） | 同上 | プロンプト案 |

- B cover: A tabletop CO2 monitor in the foreground of a compact soundproof practice booth, with the booth door and a small ventilation grille visible behind it.
- C cover: An interior view of a compact soundproof practice room showing a high wall exhaust grille and a lower intake grille, with the booth door in view.

## 止めた箇所（CC が確かめる）

1. 正本 C15 の 1.2畳・1人・換気なしで 1,000ppm までの「約6分」は、C10・C13 の式（0.022）で約5.5分。0.02 のときの値が残っている疑い。B の表からこの1行を外した。ほかの C15 の値と C17 は検算で一致
2. C12 のヤマハ 23㎥/h は、公式ページを開けておらず検索抜粋。B・C に「公表値」として書いた。公式ページで1行見比べる
3. 睡眠中の試算（C18）と、2,000〜5,000ppm・3%以上の症状（C20）は、指示どおり書いていない。B の頭痛・眠気の症状表は作れていない

## 改善提案

- compact-booth の「換気扇はどのサイズも23㎥/h」（後半の節）は、正本の「使わない値」の言い方。ヤマハ定型の話と分かる形に直す
- エアコン記事の「作業可能時間」の表は、今回「確認すること」に差し替えた。出典のない時間の目安なので妥当か見てほしい
- A から消えた内部リンク（防音マスク・DIY 失敗・温湿度）は B に移した。A に残すか決めてほしい
