# 指示書: K-89 会社・学校のトイレの記事のカバー1枚・図解1枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\.wt\bouon-lab-toilet-sound`）
- タスク: K-89
- 種別: 画像
- 期限: 2026-12-24

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`（図解は §5-2）
- `.workspace/scripts/prompts/cover-prompt-rules.md`
- `.workspace/scripts/prompts/bouon-presets.json`（`systemContext` と cover の suffix をプロンプトに付ける）

## 画像

- 画像: 許可（ユーザー指示 2026-11-06）
- 保存先はどちらも `src/content/ja/knowledge/office-school-toilet-sound/`

### 1. カバー `cover.png`

- 手段: 組み込みの `image_gen`
- 主題: `quiet upper-floor corridor of a Japanese office building in the afternoon, a plain restroom entrance alcove at the far end, empty hallway with soft window light, a potted plant and a bench near the wall`
- 清潔で落ち着いた印象にする。便器・人・人影・文字・数字・ロゴ・トイレのマーク・音波の絵を写さない。もう1本の記事のカバー（`src/content/ja/diy/toilet-sound-embarrassing/cover.png`、家の廊下）と見分けがつくよう、広い業務用の建物だと分かる絵にする

### 2. 図解 `fig-01.png`

- 手段: SVG を手で書き、`sharp` で PNG に描画（生成 AI も Chrome も使わない）。原本は `.workspace/projects/kw-commit/images-src/office-school-toilet-sound/fig-01.svg`。色と書体は `.workspace/projects/kw-commit/images-src/dtm-rental-soundproofing/fig-01.svg` にそろえる
- 見出し「会社・学校のトイレ 気づかれにくくする順番」（2行に分けてよい）
- カードを3枚、縦に並べ、下向きの矢印でつなぐ。各カードの左に簡単な線画（1=階を分けて描いた建物、2=横から見た便器と水面の上の紙、3=手を乾かす機械）、右に文言
  1. 「1 場所と時間を選ぶ」／「人の少ない階・混む前後の時間」
  2. 「2 出る音を小さくする」／「水面に紙を敷く・ゆっくり出す」
  3. 「3 残りを周りの音で隠す」／「装置・流す音・手を乾かす機械」
- いちばん下に小さく「お腹をこわした日は、隠すより間に合うことを優先」
- 線画に人・汚れを描かない
- スマホ幅（約330px に縮小）でも文字が読める大きさ。幅1080px、縦長でよい

## 完了条件

- 2枚が保存先にあり、`view_image` で文字の切れ・重なり、不自然な形がないことを確かめた。図の文言が上の指定と一致。寸法・比率はプリセットのとおり。PNG
- 報告書を `.workspace/codex/reports/2026-12-24-K-89-office-toilet-images.md` に書く（寸法・手段・最終のプロンプト）
- 画像・SVG・報告書のほかは変えない。一時ファイルを作業フォルダに残さない。コミット・ビルドはしない
