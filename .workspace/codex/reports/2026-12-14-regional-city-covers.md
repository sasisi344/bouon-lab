# 地方都市クラスタの新規7本のカバー 報告

- 指示書は `.workspace/codex/orders/2026-12-14-regional-city-covers.md`。
- 状態は完了。

## やったこと

- 親記事の `src/content/ja/local/regional-city-soundproof-rental-guide/cover.png` を全7枚のスタイル参照として添付した。
- 下表の各ディレクトリに `cover.png` を保存し、同じディレクトリの `index.mdx` の `description` の直後に `image: ./cover.png` を追加した。
- Google 検索用カバーの画面は、指示書に合わせて検索結果を抽象的なぼかしで表現した。金沢の譜面は楽譜と分かる程度にぼかした。

## 確認

- Pillow で中央を切り抜き、縦横を引き伸ばさず 1264×848 の PNG に統一した。保存用の7枚を `view_image` で個別に開き、主題・色調と、文字・数字・ロゴ・透かし・顔・判読できる地名や実在の名所の写り込みを確認した。
- 7記事とも、追加した画像参照の1行を除くと編集前のファイルとバイト単位で一致した。
- `pnpm run check:links` は PATH に pnpm がなく、Corepack の既定キャッシュも権限エラーになった。一時キャッシュで `corepack pnpm@10.28.2 run check:links` を実行し、282記事で通過した。
- `admin-lint --site bouon-lab --root . --files <対象7記事>` は ERROR 0、WARN 0。
- ビルド未実行。

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover / 札幌 | サムネイル | — | 雪の見える窓とアップライト型の電子ピアノ | `src/content/ja/local/sapporo-soundproof-rental-guide-selection/cover.png` | 1264×848 PNG | `image_gen` | 0回 | 生成済み |
| cover / 広島 | サムネイル | — | 夕暮れの川と橋を望む窓、バイオリンケースと譜面台 | `src/content/ja/local/hiroshima-soundproof-rental-guide-selection/cover.png` | 1264×848 PNG | `image_gen` | 0回 | 生成済み |
| cover / 岡山 | サムネイル | — | 晴れた住宅街と丘を望む窓、鍵盤とヘッドホン | `src/content/ja/local/okayama-soundproof-rental-guide-selection/cover.png` | 1264×848 PNG | `image_gen` | 1回（本の背表紙の文字状の模様） | 生成済み |
| cover / 熊本 | サムネイル | — | 窓から見える山並みとスタンドに置いたアコースティックギター | `src/content/ja/local/kumamoto-soundproof-rental-guide-selection/cover.png` | 1264×848 PNG | `image_gen` | 1回（ギターのヘッドにロゴ状の模様） | 生成済み |
| cover / 金沢 | サムネイル | — | 薄雪の瓦屋根を望む窓、鍵盤とぼかした楽譜 | `src/content/ja/local/kanazawa-soundproof-rental-guide-selection/cover.png` | 1264×848 PNG | `image_gen` | 0回 | 生成済み |
| cover / 神戸 | サムネイル | — | 夕暮れの港を見下ろす窓とサックスケース | `src/content/ja/local/kobe-soundproof-rental-guide-selection/cover.png` | 1264×848 PNG | `image_gen` | 0回 | 生成済み |
| cover / Google 検索 | サムネイル | — | ぼかした検索画面、手描きの間取りと集合住宅の模型 | `src/content/ja/soundproof-rental/google-search-how-to-find-rental/cover.png` | 1264×848 PNG | `image_gen` | 1回（ノートPCのキーに文字状の模様） | 生成済み |

## 最終プロンプト（英語）

### 札幌

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Subject: a quiet apartment interior in a snowy northern city in winter, a double-glazed window with snow outside, an upright digital piano against an inner wall, warm lamp light, no text, no landmarks
Input image: The parent article cover is a reference for natural editorial photography, restrained warm tones and calm atmosphere. Create a new scene from the subject above.
Composition/framing: Keep the main subject and meaningful window or desk details within the center crop.
Text (verbatim): none
Avoid: readable or pseudo-text, digits, logos, human faces, signs, real-world landmarks, and identifiable place names.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### 広島

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Subject: a calm apartment room in a riverside city at dusk, a violin case and a music stand near a window overlooking a river with bridges in soft blur, no text, no landmarks
Input image: The parent article cover is a reference for natural editorial photography, restrained warm tones and calm atmosphere. Create a new scene from the subject above.
Composition/framing: Keep the main subject and meaningful window or desk details within the center crop.
Text (verbatim): none
Avoid: readable or pseudo-text, digits, logos, human faces, signs, real-world landmarks, and identifiable place names.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### 岡山

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Subject: a bright apartment room in a regional city on a sunny day, a keyboard and headphones on a desk, view of low-rise streets and distant green hills, no text, no landmarks
Input image: The parent article cover is a reference for natural editorial photography, restrained warm tones and calm atmosphere. Create a new scene from the subject above.
Composition/framing: Keep the main subject and meaningful window or desk details within the center crop.
Text (verbatim): none
Avoid: readable or pseudo-text, digits, logos, human faces, signs, real-world landmarks, and identifiable place names.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.

Quality revision: Use only blank décor surfaces. Leave the shelf empty so no book spine markings appear.
```

### 熊本

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Subject: a newly built apartment room with clean walls and an acoustic guitar on a stand, sunlight through a window with a distant mountain silhouette, sturdy and calm mood, no text, no landmarks
Input image: The parent article cover is a reference for natural editorial photography, restrained warm tones and calm atmosphere. Create a new scene from the subject above.
Composition/framing: Keep the main subject and meaningful window or desk details within the center crop.
Text (verbatim): none
Avoid: readable or pseudo-text, digits, logos, human faces, signs, real-world landmarks, and identifiable place names.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.

Quality revision: The acoustic guitar must have a completely plain, unmarked wooden headstock with only visible tuning hardware, without any printed, engraved, or decorative emblem.
```

### 金沢

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Subject: an apartment room in a historic regional city in early winter, light snow on traditional roofs seen through the window, a small keyboard and sheet music on a desk, no text, no landmarks
Input image: The parent article cover is a reference for natural editorial photography, restrained warm tones and calm atmosphere. Create a new scene from the subject above.
Composition/framing: Keep the main subject and meaningful window or desk details within the center crop.
Text (verbatim): none
Avoid: readable or pseudo-text, digits, logos, human faces, signs, real-world landmarks, and identifiable place names. Keep all musical notation in soft focus.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### 神戸

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Subject: an apartment room on a hillside port city, a view down to a harbor and the sea at golden hour through a window, a saxophone case near the wall, no text, no landmarks
Input image: The parent article cover is a reference for natural editorial photography, restrained warm tones and calm atmosphere. Create a new scene from the subject above.
Composition/framing: Keep the main subject and meaningful window or desk details within the center crop.
Text (verbatim): none
Avoid: readable or pseudo-text, digits, logos, human faces, signs, real-world landmarks, and identifiable place names.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### Google 検索

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Subject: a laptop on a desk showing a blurred search results page with no readable text, a notebook with a hand-drawn floor plan and a small model apartment, warm light
Input image: The parent article cover is a reference for natural editorial photography, restrained warm tones and calm atmosphere. Create a new scene from the subject above.
Composition/framing: Keep the main subject and meaningful window or desk details within the center crop.
Text (verbatim): none
Avoid: readable or pseudo-text, digits, logos, human faces, signs, real-world landmarks, and identifiable place names. Render the screen as defocused abstract bands and the floor plan as unlabeled lines only.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.

Quality revision: The laptop keyboard must use completely blank matte-black keycaps without any characters or icons. Keep the laptop body unmarked and leave the background free of other instruments.
```
