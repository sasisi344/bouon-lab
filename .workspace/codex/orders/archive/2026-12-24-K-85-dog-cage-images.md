# 指示書: K-85 犬の防音ケージの記事のカバー1枚・場面の絵1枚・図解1枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\.wt\bouon-lab-dog-cage`）
- タスク: K-85
- 種別: 画像
- 期限: 2026-12-24

## 読むルール（作業の前に開く）

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`（図解は §5-2）
- `.workspace/scripts/prompts/cover-prompt-rules.md`
- `.workspace/scripts/prompts/bouon-presets.json`（`systemContext` と、カバーは cover、場面の絵は content の suffix をプロンプトに付ける）

## 画像

- 画像: 許可（ユーザー指示 2026-11-06）
- 保存先はどれも `src/content/ja/soundproof-rental/dog-soundproof-cage-safety/`

### 1. カバー `cover.png`

- 手段: 組み込みの `image_gen`
- 主題: `wooden soundproof dog crate with a large clear front door slightly open and a small ventilation unit on its side, calm small dog lying on a cushion just outside the door, quiet Japanese apartment living room, soft evening light`
- 換気の装置が側面に見え、扉は少し開いている。犬は苦しそう・おびえた様子にしない

### 2. 場面の絵 `inside.png`（16:9）

- 手段: 組み込みの `image_gen`
- 主題: `first-person view from inside a small dog crate fully covered with thick dark fabric, dim interior with wire bars, a narrow vertical gap between the curtains in front, a warmly lit living room partly visible through the gap`
- 「自分が中にいたら」と読者が想像するための絵。暗くて狭いことは伝えるが、怖がらせる演出（血・傷・鎖・人影・動物の苦しむ姿）は入れない。犬も人も写さない

### 3. 図解 `fig-01.png`

- 手段: SVG を手で書き、`sharp` で PNG に描画（生成 AI も Chrome も使わない）。原本は `.workspace/projects/kw-commit/images-src/dog-soundproof-cage-safety/fig-01.svg`。色と書体は `.workspace/projects/kw-commit/images-src/dtm-rental-soundproofing/fig-01.svg` にそろえる
- 見出し「閉める前に見る5つ」
- 中央に、横から見た箱型のケージの簡単な線画（側面に換気扇、反対側の下に空気の入口、前面に窓、中に温湿度計）。空気の入口から換気扇への矢印を1本
- 線画に番号 1〜4 を付け、下に番号と文言を縦に並べる
  1. 空気の道：入口と出口が別々にある
  2. 換気扇：動いていると分かる
  3. 温度と湿度：外から読める
  4. 様子：窓から顔が見える
  5. 時間：人が家にいる間に、短く
- いちばん下に小さく「1つでも分からなければ、閉めずに売り手へ確かめる」
- スマホ幅（約330px に縮小）でも文字が読める大きさ。幅1080px、縦長でよい

## 完了条件

- カバーと場面の絵に、人の顔・文字・数字・ロゴ・実在の商品と分かる形がない。寸法・比率は各プリセットのとおり。PNG
- 3枚が保存先にあり、`view_image` で文字の切れ・重なり、不自然な形がないことを確かめた。図の文言が上の指定と一致
- 報告書を `.workspace/codex/reports/2026-12-24-K-85-dog-cage-images.md` に書く（寸法・手段・最終のプロンプト）
- 画像・SVG・報告書のほかは変えない。一時ファイルを作業フォルダに残さない。コミット・ビルドはしない
