# K-89 会社・学校のトイレの記事の画像制作報告

- 指示書：`.workspace/codex/orders/2026-12-24-K-89-office-toilet-images.md`
- 状態：完了

## やったこと

- 記事が参照するカバーと図解を保存した。
- 手書きの図解原本を `.workspace/projects/kw-commit/images-src/office-school-toilet-sound/fig-01.svg` に保存した。配色とフォント指定はDTM賃貸の図解にそろえた。

## 画像

| ID | 種類・位置 | 目的 | 保存先 | 寸法 | 手段 | 作り直し・状態 |
|---|---|---|---|---|---|---|
| cover | カバー | 午後の窓明かりが入る業務用建物の広い廊下と、奥のトイレ入口を見せる | `src/content/ja/knowledge/office-school-toilet-sound/cover.png` | 1536 × 1024 px（6:4）、PNG | 組み込みの `image_gen`、sharp で PNG 保存 | 再生成0回、保存済み |
| fig-01 | 図解「会社や学校のトイレで音が気になるなら、場所・紙・音の順に」の節 | 気づかれにくくする3つの手順を示す | `src/content/ja/knowledge/office-school-toilet-sound/fig-01.png` | 1080 × 1130 px、PNG | 手書き SVG を sharp で描画 | 0回、保存済み |

### カバーの最終プロンプト

```text
quiet upper-floor corridor of a Japanese office building in the afternoon, a plain restroom entrance alcove at the far end, empty hallway with soft window light, a potted plant and a bench near the wall. Wide commercial circulation space with a high ceiling, tall office windows on one side and restrained institutional finishes. The entrance is an unmarked recessed doorway with a privacy return wall and no interior fixtures visible. Clean and tranquil, on an upper floor. No toilet fixtures, people, silhouettes, human reflections, writing, numbers, logos, pictograms, restroom signs or sound-wave graphics.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### 図解の文言

- 会社・学校のトイレ 気づかれにくくする順番
- 1 場所と時間を選ぶ／人の少ない階・混む前後の時間
- 2 出る音を小さくする／水面に紙を敷く・ゆっくり出す
- 3 残りを周りの音で隠す／装置・流す音・手を乾かす機械
- お腹をこわした日は、隠すより間に合うことを優先

## 確認

- `view_image` で保存済みの2枚を確認した。カバーは連続窓、天井の照明、ベンチのある広い廊下で、別記事の住宅廊下と区別できる。便器、人物、人影、文字、数字、ロゴ、トイレのマーク、音波の絵や不自然な形の混入は見られなかった。
- 図解は原寸と幅330pxで確認した。文字の切れや重なりはなく、注記まで読めた。SVG内の全8テキストを指示書と照合した。
- 画像2枚とSVGの `admin-lint --site bouon-lab --files` は ERROR 0、WARN 3。警告は記事用の一人称カウントが画像とSVGにも適用されたもの。初回のPNGバイナリの「XXX」誤検出は画素が一致する可逆再エンコードで解消した。
- 記事の `./cover.png`、`./fig-01.png` の参照先を確認し、記事本文ファイルのSHA-256が作業前と一致した。ビルド・コミット未実行。

## CC への申し送り

- 常設の画像スタイルにある Chrome 描画手順に対し、今回の指示書に従い sharp で図解を描画した。
