# 2026-12-14 regional-city X-3 報告
- 書き手: CC サブエージェント（Sonnet 5.5）

## やったこと
- 新規 `local/kobe-soundproof-rental-guide-selection`（本文約3,000字: 空白除去で3,012・改行のみ除去で3,119）
- 新規 `soundproof-rental/google-search-how-to-find-rental`（C0。category は探し方なので soundproof-rental。slug は CC が変えてよい）
- 書き直し `local/regional-city-soundproof-rental-guide`（title・description・7都市表・都市別表・Google節を約700字に・試算表と東京11.5万円を削除。date・slug・image・hub・tags は維持。research 追加）
- ターミナルから子へ `-guide-selection` で6リンク（新潟は「準備中」でリンクなし）

## 確認
- admin-lint 3本: ERROR 0（一人称の WARN は追記して解消、最終実行で確認）。ビルド未実行
- 内部リンクは slug の存在を未確認のもの（sapporo・hiroshima・okayama・kumamoto・kanazawa の子）あり。他の書き手の公開後に check:links

## 画像計画
- なし（カバーは検収後に Codex。ターミナルは既存の cover.png）

## 止めた箇所
1. 神戸は3,000字ぎりぎり。数え方で2,894〜3,119。エイブルの区・戸建ての事実だけで厚みが薄く、区のエリア説明（三宮・灘・西宮）は元記事の記述を流用
2. 金沢の楽器相談可の件数は未確認のまま「未確認」と表に記載
3. D値の表は元記事のまま。instrument-unit-guideline との照合は未実施
4. ターミナルの更新は子の公開前だと子へのリンクが切れる

## 改善提案
- 12/07の301（kobe 等の `-guide`）があるため slug は `-selection` に統一済み
- 神戸の「防音」3,268件は桁が違い載せなかった

## 差し戻し対応（神戸・ターミナル）
- 校正 #1〜#5: 新潟の行は「－」でリンクなし／神戸の冒頭に「防音」を載せない理由／神戸のD値表・契約前の重複文・街の特徴3項目・「大阪のほうが幅」を削除／家賃の主語を補足（#6）
- 照合: ターミナルのD値表をやめ、`soundproof-room/bouon-dchiseinou-meyasu` へ送る1文に。神戸の展示は「来店前に店に確かめる」
- ターミナルの「必ず確認」を「先に確認します」に（#12）。#13（検索式の重複）は未対応
- 神戸の字数: 空白除去で2,820（以前3,012）。約3,000字を少し下回る
- admin-lint 2本 ERROR 0・WARN 0。Google の記事は触っていない

## Google の記事の差し戻し対応
- 演算子は公式で確かめた `" "`・`-`・`site:`・`after:`（スラッシュ区切り・最終更新）・`OR`・`..` だけに。intitle:・loc:（使わない扱い）・括弧は削除。タイトル絞りは「高度な検索」の案内
- 「金額の範囲で絞れない」を、公式は `..` を案内・「万円」で効くかは公式に例なし、に変更。research に knowledge を追加
- ターミナルの検索式も同じ形（括弧なし）に揃えた
- admin-lint ERROR 0・WARN 0
