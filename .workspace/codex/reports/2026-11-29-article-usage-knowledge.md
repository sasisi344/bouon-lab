# 記事作成の使用量を減らす 報告

- 作業範囲は [Notion の全体タスク](https://app.notion.com/p/426abea8ee07818098fef030895b82b5)。Notion の状態は確認時点で完了。
- 状態は一部完了。口コミの収集手順、索引、T-71 N4 の事実の表を更新。使用量の実測と他記事分の変換が残る。

## やったこと

- 防音Lab の口コミの正本は `bouon-writing/references/article-elements.md` §4 と `knowledge/CLAUDE.md` §3-2。旧 `daily-post-2026-11/README.md` §8 はすでに移設済み。Amazon とウェブ検索結果の表示範囲に絞り、最新5件・注目5件を目安に重複を除き、良い点2件・不満1件を目安に採用する。楽天を含む過去の集計は採用履歴として保持する。
- 横断側の `.claude/agents/hb-research.md`、`hb-collect.md`、`hb-workflow`、アウトラインひな形と指示書のひな形に、執筆前の data-set 変換、体験か口コミかの判断、長い資料を読む範囲、数字・固有名詞・断定文の照合を反映した。
- 防音Lab の T-71 N4「グラスウールの遮音性能」用に、旧データの関連箇所から出発してメーカーの一次情報で7行を確認した。参照先は `bl-methods-glass-wool-sound-insulation#F01,F02,F03,F04,F05,F06,F07`。
- `build-index.mjs` は口コミの R 番号も認識するようにした。台帳5件が索引の事実の表と期限検査に入る。`dataset_tool.py check` は旧データのローカルフォルダがあるときに旧索引を読む。

## data-set の棚卸し

各サイトの `origin/main` の追跡ファイルを基準に確認した。ローカル専用資料を確認できた箇所は表に記した。

| サイト | knowledge 化の候補 | 確認結果と順序 |
|---|---|---|
| 防音Lab | `.workspace/.data-set/.archieve/` の技術製品DB、窓・リフォームDB、補助金と税制、企業・市場DB、旧利用者の声 | N4 の技術資料を先行して変換。次は T-75 の内窓で使う根拠を旧窓DBと現行の公式資料から拾う。`06_リサーチ・管理/` は旧SEO戦略・旧一覧が中心。防音賃貸のアフィリエイト戦略は企画の参考 |
| 釣！浜名湖 | `.workspace/.data-set/fukabori-workspace/` の地域・釣果下調べ | `knowledge/` に既存の釣り場・魚種・季節・水温調査がある。追加は各記事で使う現地条件から。生成索引・点検結果・筆者の思い出は現行の置き場を使用 |
| 海上アングラー | `.data-set/fish-knowledge/`、釣法・科学的根拠・持ち帰りの各DS、`winter-facility-status.md`、地域別料金分析 | KA-3a の釣り納め・正月の鯛に当たる魚種・釣法から着手候補。現行営業や料金は施設公式で取り直す。魚種フォルダ・施設情報を参照する実装や手順を確認してから移動範囲を決める |
| 生ごみ手帖 | `.workspace/.dataset/market/syoriki-osusume/` の製品一次確認、`deeepresearch/` の補助金旧調査、`official-check/` の確認記録 | 次の記事の製品・自治体に絞り、メーカー・自治体の現行情報を確認。自治体データ、推薦JSON、集計・生成物は既存の参照を保つ |
| シラバスハック | `.workspace/data-set/` の試験別調査、`lv4-research-data/`、`research-academy/`、`research-syllabus/` | 次の試験・コースで使う公式要項や研究を優先。キーワードDBは検索材料、問題作成プロンプトと生データは既存用途で管理 |
| note-content | `.workspace/knowledge/research/` にある調査メモ | 既存の research から次に書く題の出典付き事実を抽出する。decisions は運営判断の記録 |
| 4thave | ローカルの `.workspace/data-set/` | ローカルの説明書はジャーナル運用の手順。公開ブランチに変換対象の調査資料は確認できなかった |
| sasisinet | `.workspace/data-set/` | 公開ブランチに data-set を確認できなかった。最初の調査記事に合わせて knowledge の入口を作る候補 |
| 補助金まとめ | `.workspace/research/`、`.workspace/research-data/` | 追跡ファイルは手順と調査プロンプトが中心。調査結果が入った段階で参照元にし、次に扱う制度の現行公式資料から事実の表を作る |

## 確認

- `build-index.mjs --site bouon-lab --root . --check` は41ファイル、期限切れ0件。
- 改行が CRLF のテスト用口コミファイルで、期限を過ぎた `R01` を `--check` が検出して終了コード1を返すことを確認した。
- `dataset_tool.py check` は実ファイル75件、索引済み75件、未登録・実在しないファイル名は各0件。確認した作業ツリーの外に、防音Labのローカル専用の旧資料がある。
- ビルド未実行。作業範囲は資料・手順・索引スクリプト。

## 残り

- 次の新規記事で各係の実測値を回収し、使用トークン、時間、差し戻し回数、ウェブ確認と照合の件数を `hq/.workspace/harness/metrics.md` の N1・N2・N3 と比較する。今回は記事制作前の計測対象外。
- 防音Lab の差分は既存の作業と重ねないため `origin/main` から作成した `.wt/bl-knowledge-reviews` に保存した。横断側の差分は 344blog ルートにある。どちらも main 未反映。
