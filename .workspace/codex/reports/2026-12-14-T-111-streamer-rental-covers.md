# T-111 新規4本のカバー制作報告

- 指示書は `.workspace/codex/orders/2026-12-14-T-111-streamer-rental-covers.md`。
- 状態は完了。

## やったこと

- 下表の4枚を組み込みの `image_gen` で1枚ずつ生成し、各記事フォルダに保存した。元画像1536×1024から、縦横を引き伸ばさず中央を切り抜いて1264×848に調整した。
- 各フォルダの `index.mdx` の `description` 直後に `image: ./cover.png` を1行追加した。

## 確認

- 4枚の保存済みPNGを `view_image` で開き、主題と配色を確認した。文字・数字・ロゴ・透かし・顔、建物名・看板・表札・住所などの識別表示の写り込みはなかった。外観は架空の建物として生成した。
- 全画像の実寸と形式を検証した。4本とも、追加行を取り除いたバイト列が編集前と一致し、改行コードはLFのままだった。
- `pnpm run check:links` は `pnpm` がPATHになく起動できなかった。`corepack pnpm` はキャッシュへのアクセス権限で起動できなかった。`package.json` の同じ検査を `node scripts/check-internal-links.mjs` で直接実行し、内部リンクチェックは264記事で合格した。
- `admin-lint` は作業ツリーを `--root` で指定し、4本とも ERROR 0、WARN 0。
- ビルド未実行。コミットなし。

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover（streamer-need-soundproof-rental） | サムネイル | — | 夜の配信部屋に防音ドアとブースを置き、机上の天秤で費用の比較を表現 | `src/content/ja/creator/streamer-need-soundproof-rental/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・目視確認・組み込み済み |
| cover（streamer-rental-privacy-building） | サムネイル | — | 夕暮れの架空の集合住宅と、入口に向かう人物の後ろ姿 | `src/content/ja/creator/streamer-rental-privacy-building/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・目視確認・組み込み済み |
| cover（housemaker-soundproof-performance） | サムネイル | — | 夕方の架空の戸建てに、外壁の層と複層ガラス、外壁に近づくにつれて弱まる音の波を描写 | `src/content/ja/soundproof-room/housemaker-soundproof-performance/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・目視確認・組み込み済み |
| cover（streamer-rental-screening） | サムネイル | — | 白紙の申込書類と、閉じたノートPC・マイクのある机 | `src/content/ja/creator/streamer-rental-screening/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・目視確認・組み込み済み |

## 最終プロンプト（英語）

### streamer-need-soundproof-rental

参照画像は `src/content/ja/creator/streamer-rental-selection-guide/cover.png`。

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Primary request: a small apartment room set up for streaming at night, a microphone on an arm and a monitor on a desk, on one side a thick soundproof door and on the other side a compact soundproof booth, a balance scale motif on the desk suggesting comparing costs, no text, no numbers
Input image: Use the supplied cover as a style reference for its warm, muted photography and natural materials. Do not copy its content.
Constraints: The monitor is off with a blank dark screen. Keep all important details comfortably inside a centered landscape crop.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### streamer-rental-privacy-building

参照画像は `src/content/ja/creator/streamer-rental-selection-guide/cover.png`。

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Primary request: an anonymous modern apartment building at dusk seen from a distance, softly blurred windows with a few warmly lit, a person's silhouette holding a closed laptop walking toward the entrance, no signs, no building name, no readable letters, calm and discreet mood
Input image: Use the supplied cover as a style reference for its warm, muted photography and natural materials. Do not copy its content.
Constraints: Depict a wholly fictional, generic building with no identifiable location, entrance signage, nameplates, addresses or lettering. Show the figure from behind, with the face completely hidden. Keep all important details comfortably inside a centered landscape crop.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### housemaker-soundproof-performance

参照画像は `src/content/ja/soundproof-room/custom-home-soundproof-builder-selection/cover.png`。

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Primary request: a newly built detached house exterior at golden hour, a cutaway view of one exterior wall showing layered materials and a double-glazed window, soft sound waves from a quiet street fading at the wall, no logos, no company names, no text
Input image: Use the supplied cover as a style reference for its warm, muted photography and natural materials. Do not copy its content.
Constraints: Depict a wholly fictional house with no identifiable location, signage, nameplates or addresses. Keep the cutaway embedded in the single scene, with no labels and no claim of a specific construction specification. Keep all important details comfortably inside a centered landscape crop.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### streamer-rental-screening

参照画像は `src/content/ja/creator/streamer-rental-selection-guide/cover.png`。

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Primary request: a tidy desk with a rental application folder, a few blank document sheets, a pen and a closed laptop with a small microphone beside it, warm daylight, the papers have no readable text, no logos
Input image: Use the supplied cover as a style reference for its warm, muted photography and natural materials. Do not copy its content.
Constraints: Keep the papers and folder completely blank and the laptop unbranded. Keep all important details comfortably inside a centered landscape crop.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```
