# 指示書: K-86 トイレの音の記事のカバー1枚・図解1枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\.wt\bouon-lab-toilet-sound`）
- タスク: K-86
- 種別: 画像
- 期限: 2026-12-24

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`（図解は §5-2）
- `.workspace/scripts/prompts/cover-prompt-rules.md`
- `.workspace/scripts/prompts/bouon-presets.json`（`systemContext` と cover の suffix をプロンプトに付ける）

## 画像

- 画像: 許可（ユーザー指示 2026-11-06）
- 保存先はどちらも `src/content/ja/diy/toilet-sound-embarrassing/`

### 1. カバー `cover.png`

- 手段: 組み込みの `image_gen`
- 主題: `quiet Japanese apartment hallway in the evening, a closed plain wooden toilet door with a thin line of warm light in the small gap at its bottom, a softly lit living room visible at the end of the hallway`
- 清潔で落ち着いた印象にする。便器・人・人影・文字・数字・ロゴ・トイレのマーク・音波の絵を写さない。ドアの下の隙間から光が細くもれているのが見えること

### 2. 図解 `fig-01.png`

- 手段: SVG を手で書き、`sharp` で PNG に描画（生成 AI も Chrome も使わない）。原本は `.workspace/projects/kw-commit/images-src/toilet-sound-embarrassing/fig-01.svg`。色と書体は `.workspace/projects/kw-commit/images-src/dtm-rental-soundproofing/fig-01.svg` にそろえる
- 見出し「トイレの音を減らす順番」
- カードを3枚、縦に並べ、下向きの矢印でつなぐ。各カードの左に簡単な線画（1=横から見た便器と水面の上の紙、2=下に隙間のあるドア、3=テレビ）、右に文言
  1. 「1 出る音を小さくする」／「紙を敷く・便器の壁に当てる・ゆっくり出す」
  2. 「2 漏れる音を減らす」／「ドアの横と上に隙間テープ」／「下は換気のため残す」
  3. 「3 目立たなくする」／「リビング側でテレビや音楽を流す」
- カード1の右上に「家・外」、カード2と3に「家」の小さい札
- 線画に人・汚れを描かない
- スマホ幅（約330px に縮小）でも文字が読める大きさ。幅1080px、縦長でよい

## 完了条件

- 2枚が保存先にあり、`view_image` で文字の切れ・重なり、不自然な形がないことを確かめた。図の文言が上の指定と一致。寸法・比率はプリセットのとおり。PNG
- 報告書を `.workspace/codex/reports/2026-12-24-K-86-toilet-sound-images.md` に書く（寸法・手段・最終のプロンプト）
- 画像・SVG・報告書のほかは変えない。一時ファイルを作業フォルダに残さない。コミット・ビルドはしない
