# 指示書: K-78 厚木基地の防音工事の記事のカバー1枚と図解1枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\.wt\bouon-lab-atsugi-subsidy`）
- タスク: K-78
- 種別: 画像
- 期限: 2026-12-24

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`（図解は §5-2）
- `.workspace/scripts/prompts/cover-prompt-rules.md`
- `.workspace/scripts/prompts/bouon-presets.json`（`systemContext` と cover の suffix をプロンプトに付ける）

## 画像

- 画像: 許可（ユーザー指示 2026-11-06）

### 1. カバー `src/content/ja/money/atsugi-base-soundproof-subsidy/cover.png`

- 手段: 組み込みの `image_gen`
- 主題: `quiet Japanese living room at dusk seen from inside, a thick double-glazed soundproof sash window tightly closed, low residential rooftops outside, one small distant airplane silhouette high in the sky, a plain blank folder and a pen on a low wooden table in the foreground`
- 人・顔・文字・数字・ロゴ・音波の絵を写さない。飛行機は小さく遠くに1機だけで、軍用機と分かる形・国籍の印・煙・危険を感じさせる描写は入れない。寸法・比率は cover プリセットのとおり。PNG

### 2. 図解 `src/content/ja/money/atsugi-base-soundproof-subsidy/fig-01.png`

- 手段: SVG を手で書き、`sharp` で PNG に描画（生成 AI も Chrome も使わない）。原本は `.workspace/projects/kw-commit/images-src/atsugi-base-soundproof-subsidy/fig-01.svg`。色と書体は `.workspace/projects/kw-commit/images-src/dtm-rental-soundproofing/fig-01.svg` にそろえる
- 見出し「厚木基地の周辺 家ごとの期限」
- カードを3枚、縦に並べる。文言は次のとおり（1行目が見出し、大きい字は期限）
  1. 「2027年10月に区域から外れる家」／「2027年9月30日までに希望届」／「2006年1月17日までに建った家が対象」
  2. 「新しい区域に入り、新たに対象となる家」／「2027年1月4日から受付」／「2027年10月1日までに建った家が対象」
  3. 「どちらの区域にも入らない家」／「別の補助を調べる」
- いちばん下に小さく「2026年12月に防衛局の案内で確認。区域は住所を伝えて窓口で確かめる」
- スマホ幅（約330px に縮小）でも文字が読める大きさ。幅1080px、縦長でよい

## 完了条件

- 2枚が保存先にあり、`view_image` で文字の切れ・重なり、不自然な形、顔・ロゴがないことを確かめた。図の文言と日付が上の指定と一致
- 報告書を `.workspace/codex/reports/2026-12-24-K-78-atsugi-images.md` に書く（寸法・手段・最終のプロンプト）
- 画像・SVG・報告書のほかは変えない。一時ファイルを作業フォルダに残さない。コミット・ビルドはしない
