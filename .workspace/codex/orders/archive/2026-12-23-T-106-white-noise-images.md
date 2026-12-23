# 指示書: T-106 ホワイトノイズの記事のカバー1枚と図解1枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\.wt\bouon-lab-white-noise`）
- タスク: T-106（K-31）
- 種別: 画像
- 期限: 2026-12-23

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`（図解は §5-2）
- `.workspace/scripts/prompts/cover-prompt-rules.md`
- `.workspace/scripts/prompts/bouon-presets.json`（`systemContext` と cover の suffix をプロンプトに付ける）

## 画像

- 画像: 許可（ユーザー指示 2026-11-06）

### 1. カバー `src/content/ja/knowledge/white-noise-sleep/cover.png`

- 手段: 組み込みの `image_gen`
- 主題: `small round fabric-covered white noise machine on a wooden shelf across a quiet Japanese bedroom at night, neatly made futon bed in the background, a pair of foam earplugs in a small dish beside the machine`
- 人・顔・文字・数字・ロゴ・音波の絵を写さない。寸法・比率は cover プリセットのとおり。PNG

### 2. 図解 `src/content/ja/knowledge/white-noise-sleep/fig-01.png`

- 手段: SVG を手で書き、`sharp` で PNG に描画（生成 AI も Chrome も使わない）。原本は `.workspace/projects/kw-commit/images-src/white-noise-sleep/fig-01.svg`
- 仕様は記事の `IMAGE: fig-01` マーカーのとおりの流れ図。上に「眠れない原因は？」、下に3つの枝（外の音で目が覚める→耳栓を試す→合わない・痛い→小さなホワイトノイズ＋タイマー／足音の振動が響く→寝る位置を変える・管理会社に相談／静かで困っていない→何も足さない）
- スマホ幅（約330px に縮小）でも文字が読める大きさにする。縦長でよい（幅1080px）

## 完了条件

- 2枚が保存先にあり、`view_image` で文字の切れ・重なり、不自然な形、顔・ロゴがないことを確かめた。図の文言がマーカーと一致
- 報告書を `.workspace/codex/reports/2026-12-23-T-106-white-noise-images.md` に書く（寸法・手段・最終のプロンプト）
- 画像・SVG・報告書のほかは変えない（記事のマーカーは CC が差し替える）。一時ファイルを作業フォルダに残さない。コミット・ビルドはしない
