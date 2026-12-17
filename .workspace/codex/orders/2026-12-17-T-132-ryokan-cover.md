# 指示書: T-132 旅館の記事のカバー1枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\bouon-lab`）
- タスク: T-132
- 種別: 画像
- 期限: 2026-12-17

## ゴール

`src/content/ja/business/ryokan-room-streaming-esports-rental/cover.png` を1枚作る（フォルダも作る。記事の本文は CC が置く）。記事は「旅館の空き部屋を配信・eスポーツ練習に貸すには？昼の1室から試す手順」。

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`
- `.workspace/scripts/prompts/cover-prompt-rules.md`
- `.workspace/scripts/prompts/bouon-presets.json`（`systemContext` と cover の suffix をプロンプトに付ける）

## 画像

- 画像: 許可（ユーザー指示 2026-12-17）
- 手段: 組み込みの `image_gen`
- 主題: `unused tatami room in a Japanese ryokan set up for daytime streaming, low table with microphone, headphones and an open laptop, shoji screens with soft daylight`
- 誰もいない部屋。PC の画面は暗いままにして、画面・掛け軸・小物に文字や記号を写さない。実在の施設・ゲーム・メーカーのロゴを入れない
- 寸法・比率は cover プリセットのとおり。PNG

## 完了条件

- `cover.png` が保存先にあり、`view_image` で、文字・顔・ロゴがないこと、和室とマイク・PC が不自然な形でないことを確かめた
- 報告書を `.workspace/codex/reports/2026-12-17-T-132-ryokan-cover.md` に書く（寸法・手段・最終のプロンプト）
- 画像と報告書のほかは変えない。コミット・ビルドはしない
