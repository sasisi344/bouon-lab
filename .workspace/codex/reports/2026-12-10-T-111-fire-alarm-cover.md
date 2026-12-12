# T-111 防音室の火災報知器の記事のカバー 報告

- 指示書 `.workspace/codex/orders/2026-12-10-T-111-fire-alarm-cover.md`
- 状態 完了

## やったこと

- 酸素・CO₂と換気扇の記事のカバーを見本に、茶色の吸音パネルと暖色の照明で、天井の白い住宅用火災警報器を描いた。
- `src/content/ja/soundproof-room/soundproof-room-fire-alarm/index.mdx` の frontmatter の `description` 直後に `image: ./cover.png` を追加。

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | サムネイル | — | 小型の防音室の天井にある住宅用火災警報器を見せる | `src/content/ja/soundproof-room/soundproof-room-fire-alarm/cover.png` | 1264×848 PNG | 組み込み `image_gen` | 0回 | 生成済み・参照設定済み |

## 確認

- 1536×1024の生成画像から、Pillowで中央の1264×848を実寸で切り抜いた。保存後にPNGの形式・寸法・整合性を確認。
- `view_image` で保存したPNGを開き、円形の白い警報器、吸音パネル、画面下部のマイクとヘッドホンを確認。文字、数字、ロゴ、顔、炎、煙の写り込みなし。
- `index.mdx` は元のLFを保持。追加行を除いた内容が編集前とバイト単位で一致。
- 対象記事の `admin-lint --site bouon-lab --files` は ERROR 0、WARN 0。
- ビルド未実行。コミットなし。

## 最終プロンプト（英語）

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Subject: the ceiling of a small prefabricated soundproof booth with a round white residential smoke alarm mounted in the center, acoustic panels on the walls, a microphone stand and headphones partly visible below, calm soft lighting, no smoke, no fire, no text
Composition and mood: Use textured dark brown acoustic panels and soft amber lighting to match the companion CO2 and ventilation fan covers. Frame the blank, unbranded alarm prominently in an upward view, with the recording accessories at the lower edge.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```
