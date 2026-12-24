# K-85 犬の防音ケージの記事の画像制作報告

- 指示書 `.workspace/codex/orders/2026-12-24-K-85-dog-cage-images.md`
- 状態 完了

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | カバー | 記事カバー | 透明扉の隙間と側面の換気装置、外で休む犬を見せる | `src/content/ja/soundproof-rental/dog-soundproof-cage-safety/cover.png` | 1536 × 1024 PNG（6:4） | 組み込み image_gen | 1回（扉の開き幅を縮小） | 生成済み |
| inside | 場面の絵 | 「犬の防音ケージで酸欠が心配なら、空気の入口と出口を見る」 | 布で覆ったケージの内側から見える範囲を示す | `src/content/ja/soundproof-rental/dog-soundproof-cage-safety/inside.png` | 1536 × 864 PNG（16:9） | 組み込み image_gen、sharp で中央基準のサイズ合わせ | 0回 | 生成済み |
| fig-01 | 図解 | 同じ見出しの確認リスト直後 | 換気の経路と閉める前の5項目を示す | `src/content/ja/soundproof-rental/dog-soundproof-cage-safety/fig-01.png` | 1080 × 1360 PNG | 手書きSVG → sharp | 0回 | 描画済み |

SVG原本は `.workspace/projects/kw-commit/images-src/dog-soundproof-cage-safety/fig-01.svg`。DTM賃貸の見本と同じ配色・フォント指定を使い、図中に1〜4の番号と入口から換気扇への矢印1本を入れた。指示書の指定に従い、PNGはsharpで描画した。

## 確認

- 最終PNG3枚を `view_image` で確認。カバーは少し開いた透明扉と側面の換気装置が見え、犬はケージの外で伏せている。場面の絵は布の細い隙間から居間が見え、犬・人や不安を煽る描写は見当たらない。両画像に文字・数字・ロゴ・特定商品を識別できる意匠は見当たらない。
- 図解の見出し、5項目、末尾の文を指示書と照合。幅330pxの縮小画像も目視し、文字の切れ・重なりがなく読めることを確認した。
- sharpで最終PNG3枚をデコードし、形式と寸法を確認。既存の `index.mdx` にある画像参照3件と保存先が一致。
- `admin-lint --site bouon-lab --files <PNG3枚とSVG>` は ERROR 1・WARN 4。`inside.png:4116` の「TBD」はPNGのバイト列を文書として検査した誤検出。WARNは全4ファイルへの一人称チェック。
- ビルド未実行。コミット未実行。

## 最終プロンプト

### cover

```text
Use case: photorealistic-natural
Asset type: BouonLab blog cover
Subject: wooden soundproof dog crate with a large clear front door slightly open and a small ventilation unit on its side, calm small dog lying on a cushion just outside the door, quiet Japanese apartment living room, soft evening light
Composition: Front three-quarter view showing the front and the right side vent grille. The large clear front door is almost shut, cracked open by only about ten degrees, with a narrow visible gap at the latch edge. Its transparent pane still covers almost the whole front opening. Show the hinges on the left and the narrow unlatched gap on the right. Keep the crate and resting dog in the central safe area of a 3:2 crop. The dog is visibly relaxed, with natural anatomy. No people.
Text (verbatim): none

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### inside

```text
Use case: scientific-educational
Asset type: BouonLab in-article scene
Subject: first-person view from inside a small dog crate fully covered with thick dark fabric, dim interior with wire bars, a narrow vertical gap between the curtains in front, a warmly lit living room partly visible through the gap
Composition: low eye-level view from within the empty wire crate, with visible cloth over the top and sides and simple straight wire bars. The curtains are the cover outside the front bars. Keep the centered slit and enough dark foreground to read the confined space within a 16:9 crop.
Constraints: plainly lit, quiet domestic scene. No dogs, people, silhouettes, blood, wounds, chains, or horror effects.
Text (verbatim): none

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 16:9 (wide landscape). Style: realistic explanatory illustration of a real situation or physical object, so a reader can picture it in their own home. Show placement, scale and material clearly. No text, numbers, arrows with labels, or diagrams with captions.
```

### fig-01

手書きSVG。画像生成プロンプトなし。図の文言は以下のとおり。

- 閉める前に見る5つ
- 1. 空気の道：入口と出口が別々にある
- 2. 換気扇：動いていると分かる
- 3. 温度と湿度：外から読める
- 4. 様子：窓から顔が見える
- 5. 時間：人が家にいる間に、短く
- 1つでも分からなければ、閉めずに売り手へ確かめる
