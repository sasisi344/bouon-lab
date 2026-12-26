# 指示書: I-90 防音室の自作の選び方の記事の画像2枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\.wt\bouon-lab-diy-how-to`）
- 種別: 画像だけ（カバー1枚・図解1枚）。画像: 許可（ユーザー指示 2026-11-06）
- 記事: `src/content/ja/diy/soundproof-room-diy-how-to/index.mdx`（保存先も同じフォルダ）

## 読むルール

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`（図解は §5「SVG 図解の作り方」）
- `.workspace/scripts/prompts/cover-prompt-rules.md`、`.workspace/scripts/prompts/bouon-presets.json`（`systemContext` と cover の suffix を付ける）
- `.claude/skills/bouon-memo-image/SKILL.md`（図解の描画の手順）

## 1. cover.png（組み込みの `image_gen`）

- 主題: `a half-built small wooden stud frame for a DIY vocal booth standing in a tidy Japanese apartment room, plasterboard sheets and rolls of insulation leaning beside it, a tape measure on the floor, soft daylight`
- 人・文字・ロゴを写さない。材料の包装に文字を入れない。寸法・比率は cover プリセットのとおり

## 2. fig-01.png（手書きの SVG → HTML → PNG。`image_gen` は使わない）

- 上から下へ読む選び方の図。上に「減らしたいのは？」、その下に3つの行
- 行1「録音の響き」→「机の上の囲い・クローゼット」
- 行2「話し声の音漏れ」→「まず部屋の隙間を直す」→「足りなければ箱を作る」
- 行3「夜の歌・楽器」→「自作では足りない。ユニット型・スタジオ」
- 文言は上の7つだけ。数字・ロゴは入れない。幅1080px。スマホ幅（約350px）に縮めても読める大きさ
- 原本は `.workspace/projects/i90-diy-how-to/images-src/soundproof-room-diy-how-to/fig-01.svg`
- 記事のマーカーのコメントを `![<マーカーの alt>](./fig-01.png)` に置き換える。ほかの文は変えない

## 完了条件

- 2枚とも `view_image` で確かめた（カバー: 文字・人・ロゴがなく、木の枠が不自然でない。図: 切れ・重なり・文字化けがない）
- 報告書 `.workspace/codex/reports/2026-12-25-I-90-diy-how-to-images.md`（寸法・手段・最終のプロンプト）
- 画像・原本・マーカー・報告書のほかは変えない。コミット・ビルドはしない
