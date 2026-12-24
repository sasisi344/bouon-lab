# 指示書: T-106 マイクの防音カバーの記事のカバー1枚と図解1枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\.wt\bouon-lab-mic-cover`）
- タスク: T-106（K-44）
- 種別: 画像
- 期限: 2026-12-24

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`（図解は §5-2）
- `.workspace/scripts/prompts/cover-prompt-rules.md`
- `.workspace/scripts/prompts/bouon-presets.json`（`systemContext` と cover の suffix をプロンプトに付ける）

## 画像

- 画像: 許可（ユーザー指示 2026-11-06）

### 1. カバー `src/content/ja/creator/mic-soundproof-cover/cover.png`

- 手段: 組み込みの `image_gen`
- 主題: `handheld microphone fitted with a plain dark cup-shaped soft silicone mouth cover, lying on a wooden desk beside wired earphones and a smartphone with a blank dark screen, small Japanese apartment room at dusk, curtains closed`
- 人・顔・文字・数字・ロゴ・音波の絵を写さない。実在の製品の形に似せない。寸法・比率は cover プリセットのとおり。PNG

### 2. 図解 `src/content/ja/creator/mic-soundproof-cover/fig-01.png`

- 手段: SVG を手で書き、`sharp` で PNG に描画（生成 AI も Chrome も使わない）。原本は `.workspace/projects/kw-commit/images-src/mic-soundproof-cover/fig-01.svg`。色と書体は `.workspace/projects/kw-commit/images-src/white-noise-sleep/fig-01.svg` にそろえる
- 見出し「何を減らしたい？」。下に3つの箱を縦に並べる。それぞれ「目的」→「選ぶ物」
  1. 家族や隣への声漏れ → 口を覆うカップ型
  2. 録音に入る部屋の響き → 後ろと横を囲うシールド
  3. 息の「ボフッ」という音 → スポンジのカバー
- 各箱に、選ぶ物とマイクの位置関係が分かる簡単な線画を1つ付ける
- いちばん下に「声漏れが減るのは、カップ型だけ」の帯を1本
- スマホ幅（約330px に縮小）でも文字が読める大きさ。幅1080px、縦長でよい

## 完了条件

- 2枚が保存先にあり、`view_image` で文字の切れ・重なり、不自然な形、顔・ロゴがないことを確かめた。図の文言が上の指定と一致
- 報告書を `.workspace/codex/reports/2026-12-24-T-106-mic-cover-images.md` に書く（寸法・手段・最終のプロンプト）
- 画像・SVG・報告書のほかは変えない。一時ファイルを作業フォルダに残さない。コミット・ビルドはしない
