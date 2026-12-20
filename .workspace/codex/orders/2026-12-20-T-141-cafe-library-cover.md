# 指示書: T-141 カフェ・図書館の音の記事のカバー1枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\.wt\bouon-lab-t141`）
- タスク: T-141
- 種別: 画像
- 期限: 2026-12-20

## ゴール

`src/content/ja/knowledge/cafe-library-noise/cover.png` を1枚作る。記事は「カフェや図書館で隣がうるさいときは？静かな席の選び方と、店員・職員への伝え方（自分が言われたときも）」。

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`
- `.workspace/scripts/prompts/cover-prompt-rules.md`
- `.workspace/scripts/prompts/bouon-presets.json`（`systemContext` と cover の suffix をプロンプトに付ける）

## 画像

- 画像: 許可（ユーザー指示 2026-11-06）
- 手段: 組み込みの `image_gen`
- 主題: `foam earplugs beside an open book and a notebook on a quiet library reading desk by a window, wooden bookshelves softly blurred behind`
- 人のいない閲覧席。本・ノート・棚の背表紙・掲示物に文字や記号、実在の図書館・メーカーのロゴを写さない（本の表紙は無地）
- 寸法・比率は cover プリセットのとおり。PNG

## 完了条件

- `cover.png` が保存先にあり、`view_image` で、文字・顔・ロゴがないこと、耳栓・本・机が不自然な形でないことを確かめた
- 報告書を `.workspace/codex/reports/2026-12-20-T-141-cafe-library-cover.md` に書く（寸法・手段・最終のプロンプト）
- 画像と報告書のほかは変えない。コミット・ビルドはしない
