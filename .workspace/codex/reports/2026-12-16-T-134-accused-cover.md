# T-134「生活音がうるさいと言われたら」カバー作成報告

- 指示書: `.workspace/codex/orders/2026-12-16-T-134-accused-cover.md`
- 状態: 完了

## やったこと

- `src/content/ja/soundproof-rental/accused-of-noisy-living-sounds/cover.png` を新規作成した。
- 本報告書に確認結果と生成プロンプトを記録した。

## 確認

- 生成元の1536×1024から中央を切り抜き、縦横を同じ倍率で縮小した。保存後に1264×848のPNGであることを確認した。
- 保存した画像を `view_image` で開き、指定の玄関と小道具が写り、文字・数字・ロゴ・顔がないことを目視で確認した。
- 記事の既存指定 `image: ./cover.png` と保存先が一致し、記事ファイルのSHA-256が作業前後で一致することを確認した。
- `node C:/Users/sasis/344blog/.claude/skills/site-admin/scripts/admin-lint.mjs --site bouon-lab --files src/content/ja/soundproof-rental/accused-of-noisy-living-sounds/index.mdx` は ERROR 0、WARN 0。
- ビルド未実行。コミットなし。

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | サムネイル | 記事カバー | 夜の玄関に折りたたんだメモ、スマートフォン、騒音計、ノートを置き、背景に洗濯機を描く | `src/content/ja/soundproof-rental/accused-of-noisy-living-sounds/cover.png` | 1264×848 PNG | 組み込み `image_gen` | 0回 | 生成済み |

## cover の生成プロンプト

```text
Use case: photorealistic-natural
Asset type: BouonLab article cover
Subject: an apartment entrance door seen from inside at night, a small folded note on the shoe cabinet, a smartphone and a handheld sound level meter with a blank display lying beside an open notebook with empty pages, a washing machine softly visible in the background, calm warm light, no readable text, no logos

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```
