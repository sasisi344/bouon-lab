# T-111 防音カーテンの記事2本のカバー

- 指示書: `.workspace/codex/orders/2026-12-10-T-111-curtain-covers.md`
- 状態: 完了

## やったこと

- 両記事に `cover.png` を新規保存し、それぞれの `index.mdx` の description 直後に `image: ./cover.png` を追加。
- 親記事 `diy/soundproof-curtain-effect` の `cover.png` を参照して、窓枠・濃い茶色のカーテン・木の色をそろえた。

## 確認

- 最終 PNG を `view_image` で開き、構図・色調と、文字・数字・ロゴ・タグ・店舗・顔・透かしの写り込みがないことを確認。
- Pillow で中央トリミングと縦横比を保った縮小を行い、両方が 1264×848 の PNG であることと、ファイルの整合性を確認。
- 両記事とも、追加した1行を取り除いたバイト列が編集前と一致。改行コードは LF を維持し、参照する PNG の実在も確認。
- `admin-lint --site bouon-lab --files` で対象2本を検査。ERROR 0、WARN 1（`nitori-soundproof-curtain/index.mdx` の既存本文で一人称「私」が1箇所）。
- ビルド未実行。

## 画像

| ID | 種類 | 位置（直前の見出し） | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover（soundproof-curtain-not-working） | サムネイル | — | カーテンの上端と脇のすき間から漏れる光、椅子に置いた毛布 | `src/content/ja/diy/soundproof-curtain-not-working/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成済み・設定済み |
| cover（nitori-soundproof-curtain） | サムネイル | — | 3色の厚手生地とコーティング面、巻尺 | `src/content/ja/diy/nitori-soundproof-curtain/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成済み・設定済み |

## CC への申し送り

- 今回の指示書に従い、新規カバーへの画像参照を frontmatter に追加した。

## 最終プロンプト（英語）

### soundproof-curtain-not-working

```text
a thick curtain on a window in a Japanese apartment bedroom, with a visible gap of light at the top and the side between the curtain and the wall, a folded thick blanket on a chair nearby, calm evening light

Use the attached parent cover as a reference for the same room, window alcove, dark brown curtain fabric, warm wood and photographic treatment. Clearly show the narrow top and side gaps within the center crop. Keep the scene unbranded and omit any tape measure from the reference.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### nitori-soundproof-curtain

```text
three folded thick blackout curtain fabric samples in beige, green and gray laid side by side on a wooden table, the coated back side of one sample turned up, a tape measure beside them, soft daylight, no brand tags

Use the attached parent cover as a reference for the same Japanese apartment bedroom, dark brown curtain, dark wood window frame and warm wood tones. Frame the generic fabric samples in the foreground, with the familiar window and curtain softly visible behind them. Use a plain, fully retracted tape measure with an unmarked casing, so no scale, words, or digits are visible. No logos, tags, or storefronts.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```
