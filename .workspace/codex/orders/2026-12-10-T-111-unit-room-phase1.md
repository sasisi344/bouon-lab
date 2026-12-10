# 指示書: T-111 ヤマハ・カワイ 第1段（地図 P・比較 N1 の新規2本＋既存3本の直し）

- サイト: 防音Lab ／ タスク: `.task-management/task.md` の T-111
- 種別: 新規2本＋リライト3本
- 発行: 2026-12-10（CC）。検収: CC。差し戻しは最大2回
- 画像: マーカーとプロンプトまで（カバーは検収のあと、画像だけの指示書で渡す）

## 読むもの

1. 常設部 `.workspace/codex/order-base.md`（リライトと新規の行）
2. **計画 `.workspace/codex/outlines/2026-12-10-T-111-unit-room-plan.md`**（§1 問いと受け持ち、§2 記事、§5 ユーザー決定）
3. 材料 `.workspace/harness/check/2026-12-10-T-111-collect-7.md`（12本の見出し、重なり15件、サジェスト）
4. 書き方 `.claude/skills/bouon-writing/references/qfo-writing-template.md`（共通の骨組み・記事の粒度）
5. **数字の正本 `.workspace/.data-set/knowledge/data/unit-room-canon.md`**。価格・寸法・重さ・Dr値・音レントの料金は、この表の値だけを使う（価格はメーカー発表が正。2026-12-10 ユーザー決定）。「使わない値」の値は書かない。「未確認」の値は書かない。音レントの MC プランは「新品は受付停止中、USED は在庫次第」（U40b）と書く
6. 事実: `knowledge/products/yamaha-avitecs-cefine-ns-price.md`・`knowledge/products/kawai-nasal-unit-price.md`・`knowledge/places/yamaha-kawai-showroom-warranty.md`・`knowledge/reviews/yamaha-avitex.md`。ここにない事実は書かない

## 前提（ユーザー決定 2026-12-10）

- ヤマハとカワイは、演奏・配信で最高クラスのユニット型防音室。地図 P にも比較 N1 にも、2社を必ず両方入れる
- 重複は出る前提。GSC で指摘されたら直す。ただし同じ記事の中で同じ話を2回しない

## 1. P（新規・地図）`src/content/ja/soundproof-room/unit-soundproof-room-guide/index.mdx`（`draft: true`）

- 答える問い: ユニット型（組み立て式）防音室とは？最高クラス（ヤマハ・カワイ）から簡易型まで、どれを選ぶ？
- title は「ユニット型防音室」または「組み立て式防音室」を前に（サジェスト: 組み立て式 防音室 ヤマハ・賃貸・6畳・ゲーム・値段・中古・2畳、ユニット型防音室 値段・中古）。30〜40字
- 骨組み: 先に答え（ユニット型＝パネルを組み立てて部屋の中に置く防音室。Dr値と広さで価格が決まる。最高クラスはヤマハ・カワイ、手軽なのは簡易型）→ 種類の早見表（最高クラス：ヤマハ セフィーネNS・カワイ ナサール／他社のユニット（`maker-comparison-daiken-panasonic-others` へ）／簡易型：だんぼっち等（既存の記事へ））→ 価格帯・重さ・Dr値の目安（正本の範囲。2社は同じ 0.8〜2.0畳 Dr-35 で並べる）→ 置く前の確認（床の耐荷重・賃貸の許可 `soundproof-rental/rental-unit-soundproof-room`・搬入・換気 `soundproof-room/soundproof-room-ventilation-fan`）→ **次の問いへの入口**（計画 §1 の Q1〜Q11。いまある記事だけリンクする。まだない記事（N2〜N7）はリンクせず、書いておく箇所にコメント `{/* LINK: N2 公開後に追加 */}` を置く）→ FAQ → まとめ
- カード: 簡易型の節に既存の簡易型のカード（だんぼっちなど `src/data/affiliates.ts` にある ID）を1枚。最高クラスの節は既存の `CtaBox slug="yamaha-avitex"`・`CtaBox slug="kawai-nasal"` を使ってよい

## 2. N1（新規・比較）`src/content/ja/soundproof-room/yamaha-vs-kawai-soundproof-room/index.mdx`（`draft: true`）

- 答える問い: ヤマハとカワイ、最高クラスの防音室はどちらを選ぶ？（サジェスト: カワイ ヤマハ 防音室 比較、アビテックス セフィーネ 違い、アビテックスとは）
- 骨組み: 先に答え（同じ Dr 値・近い内寸で比べると、価格は〇〇、重さは〇〇、レンタルはヤマハだけ（正本 U75）…の形で、正本の差 U80〜U84 から3文以内）→ 比較表（0.8・1.2・1.5・2.0畳 × Dr-35／Dr-40 で、価格・内寸・重さ。正本の値だけ）→ 違いの要点（遮音の区分 U01・U02、サイズの作り方、高さ、換気、オプション、納期 U73、価格改定 U74）→ 用途別の選び方（ピアノ・管楽器・弦楽器・声楽・配信。事例と口コミの詳しい話は N2・N3 で、ここはコメント `{/* LINK: N2/N3 公開後に追加 */}`）→ 買い方（購入／ヤマハのレンタル 音レント → `money/soundproof-room-rental-cost`・`money/soundproof-room-rental-lease`）→ 現物を見る（直営店の展示 U90〜 の要点。詳しくは N4 のコメント）→ 「アビテックス」と「セフィーネNS」の名前の関係（knowledge にあれば）→ FAQ → まとめ
- 価格の比較は「メーカー発表の本体価格（組立・運送は別 U03）」と明記
- カード: 既存の `CtaBox slug="yamaha-avitex"`・`CtaBox slug="kawai-nasal"` を比較表のあとに1つずつ

## 3. 既存3本

どれも `lastmod: "2026-12-10"`。title は変えない。商品の CtaBox の位置と中身は変えない。

- `src/content/ja/soundproof-room/yamaha-soundproof-room-price/index.mdx`（13,122字）: 価格・サイズ・Dr値・別料金・高壁/カスタム・改定に絞る。次の H2 は2〜3文の答えとリンクに縮める: 「中古・レンタルで探すと価格はどう変わるか」→ 中古は `money/used-soundproof-room-buying-guide`、レンタルは `money/soundproof-room-rental-cost`／「口コミ」→ 良い点と悪い点を3行ずつ残し、詳しくは N2・N3 のコメント／「ヤマハとカワイの価格はどう比べるか」→ N1 へ。数字は正本と照合し、食い違えば正本の値に直す（直した箇所は報告書に一覧で）。冒頭の地図に P と N1
- `src/content/ja/soundproof-room/kawai-nasal-soundproof-room-guide/index.mdx`: 「ヤマハとカワイの防音室比較は同じDr値・近い内寸で」の H2 を2〜3文＋N1 へ。数字は正本（U50〜U75）と照合。冒頭近くに P と N1
- `src/content/ja/soundproof-room/maker-comparison-daiken-panasonic-others/index.mdx`: 「ヤマハ アビテックス」「カワイ ナサール」の H3 は、それぞれ2〜3文＋N1 へ（CtaBox は残す）。冒頭に P。他社（ダイケン・パナソニック・VERY-Q）の部分は変えない

## 4. 確かめること

- 価格・寸法・重さ・Dr値・月額は全部、正本の行番号を報告書の表に書く（記事の数字 → 正本の U 番号）
- `node C:/Users/sasis/344blog/.claude/skills/site-admin/scripts/admin-lint.mjs --site bouon-lab --files <5本>` で ERROR 0（前からある ERROR は行番号を書いて残す）
- ビルドとコミットはしない

## 5. 報告

- 報告書: `.workspace/codex/reports/2026-12-10-T-111-unit-room-phase1.md`（変えたファイルと字数の前後、数字と正本の対応表、縮めた節、置いた LINK コメントの一覧、止めた箇所、CC への申し送り）
- ルール・タスクのファイルは変えない。コミットしない
