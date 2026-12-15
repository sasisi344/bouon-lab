# 長文の分解 第2弾・第2波 カバー6枚の報告

- 指示書 `.workspace/codex/orders/2026-12-15-split-round2-wave2-covers.md`
- 状態 完了（作成6枚、未作成0枚）

## やったこと

指定の親カバーを参照し、組み込みの `image_gen` で1枚ずつ作成した。各画像は中央基準で切り抜き、元の比率を保ったまま縮小した。

- `src/content/ja/diy/sound-insulation-sheet-partial-coverage/cover.png` を追加。
- `src/content/ja/diy/sound-insulation-sheet-partial-coverage/index.mdx` の `description` 直後に `image: ./cover.png` を1行追加。
- `src/content/ja/diy/room-standing-wave-calculation/cover.png` を追加。
- `src/content/ja/diy/room-standing-wave-calculation/index.mdx` の `description` 直後に `image: ./cover.png` を1行追加。
- `src/content/ja/diy/room-acoustic-diffuser-over-absorption/cover.png` を追加。
- `src/content/ja/diy/room-acoustic-diffuser-over-absorption/index.mdx` の `description` 直後に `image: ./cover.png` を1行追加。
- `src/content/ja/soundproof-room/streaming-gaming-booth-size/cover.png` を追加。
- `src/content/ja/soundproof-room/streaming-gaming-booth-size/index.mdx` の `description` 直後に `image: ./cover.png` を1行追加。
- `src/content/ja/creator/podcast-remote-recording-delay-echo/cover.png` を追加。
- `src/content/ja/creator/podcast-remote-recording-delay-echo/index.mdx` の `description` 直後に `image: ./cover.png` を1行追加。
- `src/content/ja/creator/podcast-two-person-microphone-audio-interface/cover.png` を追加。
- `src/content/ja/creator/podcast-two-person-microphone-audio-interface/index.mdx` の `description` 直後に `image: ./cover.png` を1行追加。

## 確認

- 切り抜き後の6枚を `view_image` で開き、指定の主題、親カバーに沿った画風、文字・数字・ロゴ・透かし・顔の写り込みがないことを確認した。
- PNGの形式と1264×848の寸法を確認した。配置後の画像は目視した画像とバイト単位で一致した。各MDXから追加した1行を除いたバイト列は変更前と一致し、本文、図のマーカー、改行コードを保持した。
- `pnpm` はこの環境のPATHにないため、`npm.cmd run check:links` で `package.json` の同じスクリプトを実行し、288記事の内部リンク検査に合格した。
- 対象6記事の `admin-lint.mjs` は ERROR 0、WARN 1。`podcast-two-person-microphone-audio-interface/index.mdx` の38行目で、既存本文の一人称「私」が1箇所という警告が出た。
- `git -c core.whitespace=cr-at-eol diff --check` は通過。ビルド未実行。コミットなし。

## 画像

| ID | 種類 | 位置 | 目的 | 親カバー | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|---|
| cover（sound-insulation-sheet-partial-coverage） | サムネイル | frontmatter | 遮音シートを貼った壁の左半分と、むき出しの右半分 | `sound-insulation-sheet-effect` | `src/content/ja/diy/sound-insulation-sheet-partial-coverage/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・配置済み |
| cover（room-standing-wave-calculation） | サムネイル | frontmatter | 6畳の部屋で向かい合う壁の間に生じる定在波 | `room-tuning-basics` | `src/content/ja/diy/room-standing-wave-calculation/cover.png` | 1264×848 PNG | image_gen | 1回（メジャーの目盛り） | 生成・配置済み |
| cover（room-acoustic-diffuser-over-absorption） | サムネイル | frontmatter | 木製ブロックの拡散体と本棚を加えたホームスタジオ | `room-tuning-basics` | `src/content/ja/diy/room-acoustic-diffuser-over-absorption/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・配置済み |
| cover（streaming-gaming-booth-size） | サムネイル | frontmatter | 机と配信機材を入れた小型防音室の内寸感 | `compact-booth-under-1-5-tatami` | `src/content/ja/soundproof-room/streaming-gaming-booth-size/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・配置済み |
| cover（podcast-remote-recording-delay-echo） | サムネイル | frontmatter | 別々の部屋から収録する2人の後ろ姿 | `collab-streaming-soundproof-space` | `src/content/ja/creator/podcast-remote-recording-delay-echo/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・配置済み |
| cover（podcast-two-person-microphone-audio-interface） | サムネイル | frontmatter | 2本のマイクを1台の2入力オーディオインターフェースに接続 | `collab-streaming-soundproof-space` | `src/content/ja/creator/podcast-two-person-microphone-audio-interface/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・配置済み |

## 止めた箇所

なし。

## 最終プロンプト（英語）

### sound-insulation-sheet-partial-coverage

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Primary request: Create a new standalone cover from the subject below.
Input image: Use the supplied parent cover as a visual reference for photographic treatment, materials, and quiet mood only.
Subject: a plain apartment wall where dark gray sound insulation sheets cover only the left half, the right half still bare white plaster, a roll of sheet and a utility knife on the floor, soft daylight, no text, no numbers, no logos
Text (verbatim): none
Constraints: Keep the key subject centered and safely inside the frame for a modest center crop. Keep small objects completely unmarked.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### room-standing-wave-calculation

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Primary request: Create a new standalone cover from the subject below.
Input image: Use the supplied parent cover as a visual reference for photographic treatment, materials, and quiet mood only.
Subject: a small empty six-tatami-sized room seen from above at an angle, faint translucent low-frequency waves bouncing between two parallel walls, a single speaker in the corner and a tape measure on the floor, calm warm light, no text, no numbers
Text (verbatim): none
Constraints: Keep the key subject centered and safely inside the frame for a modest center crop. Keep small objects completely unmarked. Show the tape measure fully retracted, with only its blank casing visible, so no measuring marks can appear.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### room-acoustic-diffuser-over-absorption

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Primary request: Create a new standalone cover from the subject below.
Input image: Use the supplied parent cover as a visual reference for photographic treatment, materials, and quiet mood only.
Subject: a home studio wall where some foam absorption panels have been replaced by a wooden block acoustic diffuser and a bookshelf with uneven books, a microphone on a stand in front, warm natural light, no text, no logos
Text (verbatim): none
Constraints: Keep the key subject centered and safely inside the frame for a modest center crop. Keep small objects completely unmarked.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### streaming-gaming-booth-size

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Primary request: Create a new standalone cover from the subject below.
Input image: Use the supplied parent cover as a visual reference for photographic treatment, materials, and quiet mood only.
Subject: inside a compact soundproof booth, a narrow desk with a monitor, keyboard and a streaming microphone on an arm, a gaming chair pushed in, the booth walls close on both sides to show the tight space, cool soft light, no readable screen text, no logos
Text (verbatim): none
Constraints: Keep the key subject centered and safely inside the frame for a modest center crop. Keep small objects completely unmarked. Use a dark unmarked monitor and keyboard with blank keycaps.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### podcast-remote-recording-delay-echo

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Primary request: Create a new standalone cover from the subject below.
Input image: Use the supplied parent cover as a visual reference for photographic treatment, materials, and quiet mood only.
Subject: two separate home recording corners shown side by side as a split image, each with one person seen from behind wearing closed headphones and speaking into a microphone, a laptop showing an abstract call window, no faces, no readable text, no logos
Text (verbatim): none
Constraints: Keep the key subject centered and safely inside the frame for a modest center crop. Keep small objects completely unmarked. Suggest the call using only abstract light and simple shapes on the laptop display.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### podcast-two-person-microphone-audio-interface

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Primary request: Create a new standalone cover from the subject below.
Input image: Use the supplied parent cover as a visual reference for photographic treatment, materials, and quiet mood only.
Subject: a small table with two dynamic microphones on short stands facing each other, both cables running into one compact two-input audio interface, two pairs of headphones resting beside them, warm studio light, no brand names, no readable text, no logos
Text (verbatim): none
Constraints: Keep the key subject centered and safely inside the frame for a modest center crop. Keep small objects completely unmarked.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

