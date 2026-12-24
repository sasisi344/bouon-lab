# K-78 厚木基地の防音工事 カバー・図解の制作報告

- 指示書 `.workspace/codex/orders/2026-12-24-K-78-atsugi-images.md`
- 状態 完了

## 作成ファイル

| ID | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
| --- | --- | --- | --- | --- | --- |
| cover | `src/content/ja/money/atsugi-base-soundproof-subsidy/cover.png` | 1536 × 1024 px、6:4、PNG | 組み込みの `image_gen` | 0回 | 保存・確認済み |
| fig-01 | `src/content/ja/money/atsugi-base-soundproof-subsidy/fig-01.png` | 1080 × 1160 px、PNG | 手書きSVGを `sharp` で描画 | 0回 | 保存・確認済み |

図解の原本は `.workspace/projects/kw-commit/images-src/atsugi-base-soundproof-subsidy/fig-01.svg`。

見本の `dtm-rental-soundproofing/fig-01.svg` と配色・書体をそろえ、指定の3カードを縦に並べた。

下部の注記は句点の後で2行に分けた。

## 確認

- 保存後の2枚を `view_image` で確認した。カバーには閉じたサッシ、低い住宅の屋根、遠くの飛行機1機、無地のフォルダーとペンが写っている。人・顔・文字・ロゴ・音波の描写、機体の国籍表示や煙は見当たらなかった。
- 図解は原寸と幅330pxで確認した。文字の切れや重なりはなく、注記まで読める。SVGのテキスト10項目は指示書と完全一致した。
- `sharp` で2枚のPNG形式と寸法を確認した。記事の既存参照 `./cover.png` と `./fig-01.png` が指す場所に保存した。
- `admin-lint --files` で画像2枚とSVGを検査した。ERROR 0、WARN 3。警告はすべて画像・SVGへの一人称チェックだった。実行中に元リポジトリに対するGitの所有者警告も出た。
- ビルド・コミット未実行。

## 最終プロンプト

### cover

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover about residential soundproofing near Atsugi Air Base.
Subject: quiet Japanese living room at dusk seen from inside, a thick double-glazed soundproof sash window tightly closed, low residential rooftops outside, one small distant airplane silhouette high in the sky, a plain blank folder and a pen on a low wooden table in the foreground.
Composition: Make the closed sash and substantial frame the central subject. Keep the distant aircraft silhouette tiny and subtle, with both it and the folder inside the center 6:4 crop.
Constraints: Exactly one distant aircraft, generic silhouette without identifiable military features or nationality markings. No smoke, danger, people, faces, text, numerals, logos, or drawn sound waves.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### fig-01

指示書の文言を使用してSVGを手書きした。生成プロンプトはなし。図解の描画には指示書指定の `sharp` を使った。
