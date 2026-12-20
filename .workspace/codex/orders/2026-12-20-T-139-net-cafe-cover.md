# 指示書: T-139 ネットカフェの音の記事のカバー1枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\.wt\bouon-lab-t139`）
- タスク: T-139
- 種別: 画像
- 期限: 2026-12-20

## ゴール

`src/content/ja/knowledge/net-cafe-noise-snoring/cover.png` を1枚作る。記事は「ネットカフェで隣やいびきがうるさいときは？鍵付き個室でも聞こえる理由と、席の選び方・店員への頼み方」。

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`
- `.workspace/scripts/prompts/cover-prompt-rules.md`
- `.workspace/scripts/prompts/bouon-presets.json`（`systemContext` と cover の suffix をプロンプトに付ける）

## 画像

- 画像: 許可（ユーザー指示 2026-11-06）
- 手段: 組み込みの `image_gen`
- 主題: `foam earplugs on the desk of a small private internet cafe booth at night, reclining chair and dim desk lamp, partition walls`
- 誰もいないブース。PC の画面は暗いままにして、画面・壁・小物に文字や記号、実在の店・メーカーのロゴを写さない
- 寸法・比率は cover プリセットのとおり。PNG

## 完了条件

- `cover.png` が保存先にあり、`view_image` で、文字・顔・ロゴがないこと、耳栓・ブース・椅子が不自然な形でないことを確かめた
- 報告書を `.workspace/codex/reports/2026-12-20-T-139-net-cafe-cover.md` に書く（寸法・手段・最終のプロンプト）
- 画像と報告書のほかは変えない。コミット・ビルドはしない
