# K-86 トイレの音の記事の画像制作報告

- 指示書：`.workspace/codex/orders/2026-12-24-K-86-toilet-sound-images.md`
- 状態：完了

## やったこと

- 記事の既存参照先にカバーと図解を保存した。
- 図解の原本を `.workspace/projects/kw-commit/images-src/toilet-sound-embarrassing/fig-01.svg` に保存した。DTM賃貸の図解と配色・書体をそろえた。

## 画像

| ID | 種類・位置 | 目的 | 保存先 | 寸法 | 手段 | 作り直し・状態 |
|---|---|---|---|---|---|---|
| cover | カバー | 木製ドアの下から漏れる光で、閉じたドアに隙間があることを示す | `src/content/ja/diy/toilet-sound-embarrassing/cover.png` | 1536 × 1024 px（6:4）、PNG | 組み込みの `image_gen`、sharp で PNG 保存 | 0回、保存済み |
| fig-01 | 図解「トイレの音を減らすなら、『かき消す』より『出さない』が先」の節 | トイレの音を減らす順番と、家・外で使える対策を示す | `src/content/ja/diy/toilet-sound-embarrassing/fig-01.png` | 1080 × 1100 px、PNG | 手書き SVG を sharp で描画 | 0回、保存済み |

### カバーの最終プロンプト

```text
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Quiet Japanese apartment hallway in the evening, a closed plain wooden toilet door with a thin line of warm light in the small gap at its bottom, a softly lit living room visible at the end of the hallway. Clean, calm, natural proportions. Show the entire base of the closed door and enough floor beneath it for the fine line of light to read at thumbnail size. No toilet bowl, people, silhouettes, human shadows, restroom pictograms, or sound-wave graphics.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### 図解の文言

- トイレの音を減らす順番
- 1 出る音を小さくする／紙を敷く・便器の壁に当てる・ゆっくり出す／家・外
- 2 漏れる音を減らす／ドアの横と上に隙間テープ／下は換気のため残す／家
- 3 目立たなくする／リビング側でテレビや音楽を流す／家

## 確認

- `view_image` で2枚を確認した。カバーには閉じた木製ドア、下端の細い光、廊下の先のリビングが見える。便器、人物や人影、文字、数字、ロゴ、トイレマーク、音波の絵の混入はなかった。
- 図解は原寸と幅330pxで確認した。文字の切れや重なりはなく、3枚のカードの文言と札が読める。SVG の全11テキストを指示書と照合した。
- `admin-lint --site bouon-lab --files` は画像2枚とSVGで ERROR 0、WARN 3。警告はいずれも一人称の数を数える記事用のチェックが画像・SVGにも適用されたもの。
- ビルド未実行。記事内の `./cover.png` と `./fig-01.png` が実ファイルを参照することを静的に確認した。コミット未実行。

## CC への申し送り

- 図解の PNG 化には指示書に従い sharp を使用した。常設の画像スタイルに記載された Chrome 描画手順に対する今回の個別指定。
