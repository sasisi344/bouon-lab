# I-90 防音室の自作の選び方　画像制作報告

- 指示書 `.workspace/codex/orders/2026-12-25-I-90-diy-how-to-images.md`
- 状態　完了

## 画像

記事フォルダは `src/content/ja/diy/soundproof-room-diy-how-to/`。

| ID | 保存先 | 寸法・形式 | 手段 | 作り直し |
|---|---|---|---|---|
| cover | 記事フォルダの `cover.png` | 1536 × 1024 px（6:4）、PNG | 組み込みの `image_gen` で生成し、PNG をコピー | 0回 |
| fig-01 | 記事フォルダの `fig-01.png` | 1080 × 1000 px、PNG | 手書きの SVG を一時 HTML に埋め込み、ヘッドレス Chrome で描画 | 0回 |

図解の原本は `.workspace/projects/i90-diy-how-to/images-src/soundproof-room-diy-how-to/fig-01.svg`。標準の描画スクリプトは高さ計測が完了しなかったため、ヘッドレス Chrome を直接起動して 1080 × 1000 px で描画した。

## 確認

- 保存先の2枚を `view_image` で確認。カバーには人物・文字・ロゴがなく、木枠と開口部のつながりも自然。図解は文字の切れ・重なり・文字化けがなく、幅350pxのプレビューでも全文を読めた。
- 図解には指示書に列挙された見出し1つと行内の文言7つを使用。「話し声の音漏れ」の行は指示書の2段階の文言を採用した。
- `index.mdx` は図解マーカーを元の alt の画像参照に置き換えた。置換を戻すと変更前とバイト単位で一致することを確認。既存のカバー参照は保存したファイルと一致。
- `admin-lint --site bouon-lab --files` の記事単体検査は ERROR 0、WARN 0。作成したPNGとSVGを含めた呼び出しでは、カバーのPNGバイト列を作業用マーカーとして誤検出（7846行）、PNGとSVGの3ファイルに一人称の警告が出た。
- ビルド未実行。コミット未実施。

## カバーの最終プロンプト

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Subject: a half-built small wooden stud frame for a DIY vocal booth standing in a tidy Japanese apartment room, plasterboard sheets and rolls of insulation leaning beside it, a tape measure on the floor, soft daylight.
Composition: Show the full freestanding rectangular frame and clear doorway from a natural three-quarter angle. Use straight wooden studs joined plausibly to top and bottom plates.
Constraints: No people. All material packaging is plain and unmarked. Show the tape measure as a closed, unbranded case.
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.
Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

## 図解の描画仕様

濃茶の背景に、ゴールドの目的ラベルと矢印、明色の対策文を配置した。合計3行。上から「録音の響き」「話し声の音漏れ」「夜の歌・楽器」の順。図解は画像生成プロンプトを使わず、SVG原本に文言と描画仕様を記録した。

