# T-111 防音カーテンの記事群 v2 新規2本のカバー 報告

- 指示書 `.workspace/codex/orders/2026-12-10-T-111-curtain-v2-covers.md`
- 状態 完了

## やったこと

- 下表のカバー2枚を、親記事の `src/content/ja/diy/soundproof-curtain-effect/cover.png` を参照して生成。
- `src/content/ja/diy/what-is-soundproof-curtain/index.mdx` の `description` 直後に `image: ./cover.png` を追加。
- `src/content/ja/diy/soundproof-curtain-store/index.mdx` の `description` 直後に `image: ./cover.png` を追加。

## 確認

- 元画像は2枚とも1536×1024。Pillowの `ImageOps.fit` で縦横比を保って中央を切り抜き、1264×848のPNGとして保存。両ファイルの寸法・形式と参照先の実在を確認。
- 保存済みの2枚を `view_image` で確認。窓辺のカーテンと売り場の生地見本で、それぞれ裏面が見える。文字・数字・店名・看板・値札・ロゴ・透かし・人物の写り込みなし。
- 2記事とも改行コードはLF。追加した1行を除いたバイト列が編集前と一致。
- 対象2記事の `admin-lint.mjs --site bouon-lab --files` は ERROR 0、WARN 0。
- ビルド未実行。コミットなし。

## 画像

| 記事・ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| what-is-soundproof-curtain・cover | サムネイル | 記事カバー | 親記事と同じ窓辺で、生地の厚みとコーティングされた裏面を見せる | `src/content/ja/diy/what-is-soundproof-curtain/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成済み |
| soundproof-curtain-store・cover | サムネイル | 記事カバー | 親記事に近い生地と木枠で、売り場の見本とめくった裾の裏面を見せる | `src/content/ja/diy/soundproof-curtain-store/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成済み |

## 最終プロンプト

### what-is-soundproof-curtain・cover

```text
heavy soundproof curtains hanging beside an apartment window, one folded edge turned to reveal the coated backing and layered fabric, soft daylight

Use the attached parent cover as the visual reference for the same Japanese apartment bedroom, dark wood window frame, and charcoal-brown curtain fabric. Frame the naturally turned curtain edge close enough to see the woven face, fabric thickness, and smooth matte backing, with the window still visible. Keep the focal detail near the center for a landscape crop. Omit the tape measure and show no people, faces, signs, price tags, or logos.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### soundproof-curtain-store・cover

```text
several thick curtain fabric samples hanging on a rack in a bright home center curtain section, one sample hem lifted to show its backing, no signs, no price tags, no people

Use the attached parent cover as a visual reference for the charcoal-brown woven fabric, dark wood trim, and quiet Japanese apartment mood. Set the main scene in a generic home center curtain aisle, with understated window-style display trim that echoes the reference. Make the short hanging samples and their rack readable as a shop display at thumbnail size. One turned-back hem near the center shows a smooth matte backing. Keep the entire display free of store names, signs, price tags, labels, people, and logos.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```
