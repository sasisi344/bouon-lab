# 指示書: K-87 エコキュートの騒音の記事のカバー1枚・図解1枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\.wt\bouon-lab-ecocute-noise`）
- タスク: K-87
- 種別: 画像
- 期限: 2026-12-25

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`（図解は §5-2）
- `.workspace/scripts/prompts/cover-prompt-rules.md`
- `.workspace/scripts/prompts/bouon-presets.json`（`systemContext` と cover の suffix をプロンプトに付ける）

## 画像

- 画像: 許可（ユーザー指示 2026-11-06）
- 保存先はどちらも `src/content/ja/knowledge/ecocute-noise/`

### 1. カバー `cover.png`

- 手段: 組み込みの `image_gen`
- 主題: `quiet Japanese residential side yard at night between two houses, a white outdoor heat pump unit and a tall slim hot water storage tank standing beside the wall, a softly lit bedroom window of the neighboring house in the background, calm deep blue night with warm window light`
- 人・人影・文字・数字・ロゴ・音波の絵を写さない。エアコンの室外機の記事（`src/content/ja/knowledge/outdoor-ac-unit-noise/cover.png`）と見分けがつくよう、縦長の貯湯タンクをはっきり入れ、夜の場面にする

### 2. 図解 `fig-01.png`

- 手段: SVG を手で書き、`sharp` で PNG に描画（生成 AI も Chrome も使わない）。原本は `.workspace/projects/kw-commit/images-src/ecocute-noise/fig-01.svg`。色と書体は `.workspace/projects/kw-commit/images-src/office-school-toilet-sound/fig-01.svg` にそろえる
- 見出し「エコキュートの音 国の調査19件の結果」（2行に分けてよい）
- 上下2つの枠
  - 上の枠の見出し「楽になった例がある」
    - 「寝る部屋を変える　10件中6件」
    - 「機械を移す　3件中1件」
    - 「別の音を小さく流す　2件中2件」
  - 下の枠の見出し「効かなかった例が多い」
    - 「耳栓　13件中0件」
    - 「機械の向きを変える　2件中0件」
    - 「二重窓など　4件中1件」
- 件数は右ぞろえ。上の枠と下の枠は色だけで分けず、見出しの左の記号（上=丸、下=横線）でも分かるようにする
- いちばん下に小さく「楽になった件数／試した件数。困っていた人の申告で、比較実験ではない」
- スマホ幅（約330px に縮小）でも文字が読める大きさ。幅1080px、縦長でよい

## 完了条件

- 2枚が保存先にあり、`view_image` で文字の切れ・重なり、不自然な形がないことを確かめた。図の文言が上の指定と一致。寸法・比率はプリセットのとおり。PNG
- 報告書を `.workspace/codex/reports/2026-12-25-K-87-ecocute-images.md` に書く（寸法・手段・最終のプロンプト）
- 画像・SVG・報告書のほかは変えない。一時ファイルを作業フォルダに残さない。コミット・ビルドはしない
