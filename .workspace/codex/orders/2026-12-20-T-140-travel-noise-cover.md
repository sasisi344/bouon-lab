# 指示書: T-140 新幹線・飛行機の周りの音の記事のカバー1枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\.wt\bouon-lab-t140`）
- タスク: T-140
- 種別: 画像
- 期限: 2026-12-20

## ゴール

`src/content/ja/knowledge/train-plane-noise-around-seat/cover.png` を1枚作る。記事は「新幹線や飛行機で周りがうるさいときは？静かな席の選び方、耳栓とノイズキャンセリングの使い分け、乗務員への伝え方」。

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`
- `.workspace/scripts/prompts/cover-prompt-rules.md`
- `.workspace/scripts/prompts/bouon-presets.json`（`systemContext` と cover の suffix をプロンプトに付ける）

## 画像

- 画像: 許可（ユーザー指示 2026-11-06）
- 手段: 組み込みの `image_gen`
- 主題: `foam earplugs and noise-cancelling wireless earbuds on the armrest of an empty bullet train window seat, soft evening light through the window`
- 誰もいない座席。窓の外・座席・小物に文字や記号、実在の鉄道会社・メーカーのロゴを写さない
- 寸法・比率は cover プリセットのとおり。PNG

## 完了条件

- `cover.png` が保存先にあり、`view_image` で、文字・顔・ロゴがないこと、耳栓・イヤホン・座席が不自然な形でないことを確かめた
- 報告書を `.workspace/codex/reports/2026-12-20-T-140-travel-noise-cover.md` に書く（寸法・手段・最終のプロンプト）
- 画像と報告書のほかは変えない。コミット・ビルドはしない
