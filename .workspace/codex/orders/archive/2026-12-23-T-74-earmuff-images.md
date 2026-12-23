# 指示書: T-74 防音イヤーマフの記事のカバー1枚と図解1枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\.wt\bouon-lab-earmuff`）
- タスク: T-74
- 種別: 画像
- 期限: 2026-12-23

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`（図解は §5-2）
- `.workspace/scripts/prompts/cover-prompt-rules.md`
- `.workspace/scripts/prompts/bouon-presets.json`（`systemContext` と cover の suffix をプロンプトに付ける）

## 画像

- 画像: 許可（ユーザー指示 2026-11-06）

### 1. カバー `src/content/ja/knowledge/soundproof-earmuffs/cover.png`

- 手段: 組み込みの `image_gen`
- 主題: `one adult-size and one small child-size passive hearing protection earmuffs side by side on a wooden table, thick padded ear cups, a pair of foam earplugs in a small case beside them, quiet Japanese living room`
- 人・顔・文字・数字・ロゴを写さない。ケーブルやマイクを付けない（音楽用ヘッドホンに見せない）。寸法・比率は cover プリセットのとおり。PNG

### 2. 図解 `src/content/ja/knowledge/soundproof-earmuffs/fig-01.png`

- 手段: SVG を手で書き、`sharp` で PNG に描画（生成 AI も Chrome も使わない）。原本は `.workspace/projects/kw-commit/images-src/soundproof-earmuffs/fig-01.svg`
- 仕様は記事の `IMAGE: fig-01` マーカーのとおり。横軸に4つの音の高さ、それぞれに3製品の縦棒。目盛りは0から始め、棒の上に数値を書く。3製品は色と凡例で見分けられるようにする
- スマホ幅（約330px に縮小）でも数値が読める文字の大きさにする

## 完了条件

- 2枚が保存先にあり、`view_image` で文字の切れ・重なり、不自然な形、顔・ロゴがないことを確かめた。図の数値がマーカーと一致
- 報告書を `.workspace/codex/reports/2026-12-23-T-74-earmuff-images.md` に書く（寸法・手段・最終のプロンプト）
- 画像・SVG・報告書のほかは変えない（記事のマーカーは CC が差し替える）。一時ファイルを作業フォルダに残さない。コミット・ビルドはしない
