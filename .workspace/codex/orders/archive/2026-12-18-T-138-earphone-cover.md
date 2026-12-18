# 指示書: T-138 電車のイヤホンの音漏れの記事のカバー1枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\.wt\bouon-lab-t138`。このフォルダの中だけで作業する）
- タスク: T-138
- 種別: 画像
- 期限: 2026-12-18

## ゴール

`src/content/ja/knowledge/train-earphone-sound-leak/cover.png` を1枚作る（記事の本文は CC が置いた）。記事は「電車でイヤホンの音漏れが心配なときは？乗る前の確かめ方と、オープンイヤー・イヤーカフの注意点」。

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`
- `.workspace/scripts/prompts/cover-prompt-rules.md`
- `.workspace/scripts/prompts/bouon-presets.json`（`systemContext` と cover の suffix をプロンプトに付ける）

## 画像

- 画像: 許可（ユーザー指示 2026-12-18「残り作業を進めていい」）
- 手段: 組み込みの `image_gen`
- 主題: `wireless earbuds and an open-ear earphone resting on a commuter train seat beside a smartphone with a dark screen, empty quiet train car interior softly lit`
- 誰も写さない（手も入れない）。スマホの画面は暗いまま。車内の広告・路線図・案内表示・座席の柄に文字や記号を写さない。実在の鉄道会社・メーカーのロゴを入れない
- 寸法・比率は cover プリセットのとおり。PNG

## 完了条件

- `cover.png` が保存先にあり、`view_image` で、文字・顔・ロゴがないこと、イヤホンとスマホが不自然な形でないことを確かめた
- 報告書を `.workspace/codex/reports/2026-12-18-T-138-earphone-cover.md` に書く（寸法・手段・最終のプロンプト）
- 画像と報告書のほかは変えない。コミット・ビルドはしない
