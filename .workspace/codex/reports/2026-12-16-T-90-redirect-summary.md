# T-90 旧URL125本の転送先点検（先行調査）

- 調査日: 2026-12-16
- 一覧: [2026-12-16-T-90-redirect-candidates.csv](2026-12-16-T-90-redirect-candidates.csv)（125行。URL別の現設定・候補・根拠・優先度・留保）
- 転送設定・記事・タスク台帳は変更していない。GSC の申請、commit、push もしていない

## 結論

元の125本は**全件を特定できた**。16本は付け替え済みで、残る109本のうち47本は、内容の合う記事へ付け替える候補になる。優先度「高」の11本に、47本のクリック108のうち85が集まっている。

ただし**本番の転送は今回測れていない**（`curl` の実行が承認されなかった）。CSV の転送先と段数は、すべて設定ファイル上の値である。

## 125本の特定方法

GSC 16か月のページ表（2026-10-11 取得）と、集計前の `public/.htaccess`（コミット `1246c71`、2026-10-07）を突き合わせ、転送先がカテゴリ一覧か `/ja/` の旧URLを抜き出した。件数・表示・クリックが台帳の 125本・17,456・240 と一致した。`/` から `/ja/` への転送（39表示・4クリック）は、含めると合計が合わないので対象外。

## 判定の内訳

| 判定 | 本数 | クリック | 表示 |
|---|---:|---:|---:|
| 付け替え候補（合致度A: 旧記事の主な問いに現行記事が答える） | 47 | 108 | 3,541 |
| 条件付き候補（合致度B: 一部だけ合う） | 26 | 18 | 571 |
| 保留（候補の記事が T-99 で測定中） | 2 | 0 | 72 |
| 保留（旧記事の意図が未確認） | 1 | 2 | 333 |
| 一覧のまま（合う記事なし） | 6 | 10 | 339 |
| 付け替え済み | 16 | 66 | 2,001 |
| 現状維持（`/en/` 廃止） | 27 | 36 | 10,599 |
| 合計 | 125 | 240 | 17,456 |

表示の約6割は `/en/` の分なので、日本語記事で取り戻せる規模は17,456より小さい。

## 優先度「高」の11本

旧URLはすべて `/posts/` の下、候補は `/ja/` の下。

| 旧URL | クリック | 表示 | 候補 | 主な留保 |
|---|---:|---:|---|---|
| `bouoproof-maintnace` | 21 | 209 | `soundproof-room/soundproof-room-maintenance` | 旧記事の「点検・交換の周期」の答えが現行記事にない |
| `bourental-music-ensoutaime` | 15 | 579 | `knowledge/mansion-instrument-practice-time-rules` | 旧記事は防音賃貸、現行はマンション全般 |
| `soundproof-room-cheapest` | 10 | 168 | `soundproof-room/budget-soundproof-booth-comparison` | — |
| `soundproof-room-gap-caulking` | 9 | 124 | `soundproof-room/proofroom-soudmore-manual` | コーキングの説明は現行記事で確認できない |
| `soundproof-room-standard-size` | 9 | 42 | `soundproof-room/compact-booth-under-1-5-tatami` | 主役は0.8畳。次点は `soundproof-room-size` |
| `ontouch-soundproof-panel-effective` | 6 | 170 | `soundproof-room/onetouch-soundproof-wall-review` | — |
| `soundproof-room-effectiveness` | 5 | 146 | `knowledge/db-reduction-familiar-sound-scale` | — |
| `soundproof-room-tax-guide` | 5 | 68 | `money/streamer-tax-strategy` | — |
| `soundproof-room-diy-complete-manual` | 3 | 203 | `diy/closet-diy-soundproof-room` | 現行はクローゼットが前提。旧順位は31.5位 |
| `bouon-rental-yatinsouba` | 2 | 700 | `soundproof-rental/soundproof-rental-cost-performance-guide` | 家賃相場の記事が複数ある |
| `soundproof-room-price-complete-guide` | 0 | 178 | `money/soundproof-room-price-market` | T-48 の対象記事 |

`gap-caulking` と `tax-guide` 以外の9本は、候補の記事が直近28日以内に更新されている。付け替えの前に、HQ の測定対象かどうかの照合が要る。

優先度は、クリック5以上か表示100以上を「高」、クリック2以上か表示40以上を「中」、ほかを「低」とし、合致度Bは1段下げた。

## 付け替えないもの・待つもの

- **測定中**: `inner-window-double-window-market-news` と `subsidy-soundproof-window-combo` の候補は `shanon-vs-bouon-window`。T-99 の判定（予定日 12/29）が出るまで触らない
- **意図が未確認**: `bouon-kujyou-taisaku`（333表示）は旧原稿が見つからない。苦情を言う側か言われた側かで候補が変わるため、GSC でこのURLの検索語を見てから決める
- **合う記事なし**: 6本。うち `building-code-reform-2025-soundproof`（197表示・6クリック・5.7位）は、記事ネタの候補になる
- **`/en/` の27本**: 意図的な廃止なので維持。`robots.txt` が `/en/` を拒否しており、従うクローラーは301を読みに行かない

## 転送の確認

| 確認 | 設定上 | 本番実測 |
|---|---|---|
| 125本の現在の転送 | 全件1段。`.htaccess` と `astro.config.mjs` も全件一致 | 今回は未実測。過去の記録があるのは付け替え済みの10本（2026-10-18〜19） |
| 候補の記事（75本の旧URLに割り当て） | 全件が公開設定で noindex なし。候補自体は転送元ではなく、付け替えても1段 | 未実測 |

`/posts/streamer-trouble-rule/` は、転送先の記事が 2026-12-16 に削除・復元されたばかりなので、本番の確認を優先したい。

## 留保

- 旧記事の内容は git 履歴の旧原稿のタイトル・見出しで確かめた。条件付き候補のうち3本（`podcast-bouonproof-bestpracti`・`rental-soundproofing-wall-diy-guide`・`soundproof-room-ventilation-aircondition`）は旧原稿がなく、残っていたタイトルや表示名からの推定
- GSC の書き出しは検索語とページが結び付いていない。根拠に書いた検索語は、サイト全体のクエリ表にある語からの推定
- 外部リンクの有無と、2026-10-11 より後の旧URLの表示・クリックは確認していない
- HQ のフォルダは読み取りが許可されず、測定対象の一覧と照合できていない。代わりに、直近28日以内に更新された候補（55行）へ CSV で注意を付けた

## 次にやること

1. 125本の旧URLと候補の記事を本番で実測する
2. 候補の記事を HQ の測定対象と照合する
3. 優先度「高」の11本の付け替えを、ユーザーが承認するか決める


## 追加検収：優先度「高」11本の本番応答

12/16 JST、旧URLは11本とも現在の一覧へ1段で転送され最終200。候補URLは11本とも転送なしで200。以下はCSVのNo｜旧URLの最終HTTP・段数・着地｜候補URLのHTTP・段数・着地。残り114件は今回未実測。200は到達確認のみで、転送変更の承認や測定対象との照合を意味しない。

- 1|200 1 https://bouon-lab.com/ja/soundproof-room/|200 0 https://bouon-lab.com/ja/soundproof-room/soundproof-room-maintenance/
- 3|200 1 https://bouon-lab.com/ja/soundproof-rental/|200 0 https://bouon-lab.com/ja/knowledge/mansion-instrument-practice-time-rules/
- 4|200 1 https://bouon-lab.com/ja/soundproof-room/|200 0 https://bouon-lab.com/ja/soundproof-room/budget-soundproof-booth-comparison/
- 5|200 1 https://bouon-lab.com/ja/soundproof-room/|200 0 https://bouon-lab.com/ja/soundproof-room/proofroom-soudmore-manual/
- 6|200 1 https://bouon-lab.com/ja/soundproof-room/|200 0 https://bouon-lab.com/ja/soundproof-room/compact-booth-under-1-5-tatami/
- 13|200 1 https://bouon-lab.com/ja/knowledge/|200 0 https://bouon-lab.com/ja/soundproof-room/onetouch-soundproof-wall-review/
- 15|200 1 https://bouon-lab.com/ja/soundproof-room/|200 0 https://bouon-lab.com/ja/knowledge/db-reduction-familiar-sound-scale/
- 17|200 1 https://bouon-lab.com/ja/money/|200 0 https://bouon-lab.com/ja/money/streamer-tax-strategy/
- 21|200 1 https://bouon-lab.com/ja/diy/|200 0 https://bouon-lab.com/ja/diy/closet-diy-soundproof-room/
- 31|200 1 https://bouon-lab.com/ja/soundproof-rental/|200 0 https://bouon-lab.com/ja/soundproof-rental/soundproof-rental-cost-performance-guide/
- 68|200 1 https://bouon-lab.com/ja/money/|200 0 https://bouon-lab.com/ja/money/soundproof-room-price-market/
