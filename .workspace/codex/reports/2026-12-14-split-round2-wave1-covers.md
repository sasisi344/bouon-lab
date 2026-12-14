# 長文の分解 第2弾・第1波 カバー11枚の報告

- 指示書 `.workspace/codex/orders/2026-12-14-split-round2-wave1-covers.md`
- 状態 完了

## やったこと

親記事4本のカバーを参照し、組み込みの `image_gen` で新規カバーを1枚ずつ生成した。採用した11枚を中央基準で切り抜き、縦横比を保ったまま1264×848のPNGに揃えた。各記事の `description` の直後に `image: ./cover.png` を1行追加した。

## 確認

- `view_image` で切り抜き後の11枚を確認した。各記事の主題と親カバーのトーンに合い、文字・数字・ロゴ・透かし・人物の顔の写り込みは確認されなかった。
- 保存したPNGは11枚とも形式・寸法を確認し、目視した画像とのSHA-256の一致を確認した。各MDXから追加した1行だけを除いたバイト列は、変更前と一致した。
- `corepack pnpm run check:links` は成功（282記事）。`pnpm` がPATHになく、Corepackの既定キャッシュは権限エラーになったため、一時ディレクトリをキャッシュに指定した。開始時に見つかった対象外の広島・岡山のリンク切れ2件は、最終検査では検出されなかった。
- `admin-lint.mjs --site bouon-lab --root . --files <対象11記事>` は ERROR 0、WARN 0。
- ビルド未実行。

## 画像

| ID | 種類 | 位置 | 目的 | 親カバー | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|---|
| cover (basement-soundproof-room-home-theater) | サムネイル | frontmatter | 地下室のシアタールームと換気・除湿 | `home-theater-soundproof-room` | `src/content/ja/soundproof-room/basement-soundproof-room-home-theater/cover.png` | 1264×848 PNG | image_gen | 1回（除湿機の印字らしき跡） | 生成・配置済み |
| cover (projector-speaker-soundproof-room-layout) | サムネイル | frontmatter | 天井のプロジェクターとスピーカーの配置 | `home-theater-soundproof-room` | `src/content/ja/soundproof-room/projector-speaker-soundproof-room-layout/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・配置済み |
| cover (used-home-soundproof-check-viewing) | サムネイル | frontmatter | 中古マンションの内見で窓と壁を確認 | `buy-home-with-soundproof-room` | `src/content/ja/soundproof-room/used-home-soundproof-check-viewing/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・配置済み |
| cover (used-with-booth-vs-used-plus-construction-cost) | サムネイル | frontmatter | 防音室付き中古と中古＋工事を住宅模型で比較 | `buy-home-with-soundproof-room` | `src/content/ja/soundproof-room/used-with-booth-vs-used-plus-construction-cost/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・配置済み |
| cover (door-type-swing-or-sliding) | サムネイル | frontmatter | 防音室の開き戸と引き戸 | `door-window-weak-points` | `src/content/ja/soundproof-room/door-type-swing-or-sliding/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・配置済み |
| cover (window-glass-selection) | サムネイル | frontmatter | 防音室の窓のガラスの層 | `door-window-weak-points` | `src/content/ja/soundproof-room/window-glass-selection/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・配置済み |
| cover (windowless-or-window) | サムネイル | frontmatter | 窓なしと窓ありの防音室の対比 | `door-window-weak-points` | `src/content/ja/soundproof-room/windowless-or-window/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・配置済み |
| cover (glass-wall-transparent-panel) | サムネイル | frontmatter | ガラス面が大きい防音ブース | `door-window-weak-points` | `src/content/ja/soundproof-room/glass-wall-transparent-panel/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・配置済み |
| cover (remote-work-partition-soundproof) | サムネイル | frontmatter | 在宅ワーク用デスクと布張りパーティション | `remote-work-family-harmony-soundproof` | `src/content/ja/soundproof-rental/remote-work-partition-soundproof/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・配置済み |
| cover (remote-work-bedroom-soundproof) | サムネイル | frontmatter | 寝室のデスクとベッドを仕切る配置 | `remote-work-family-harmony-soundproof` | `src/content/ja/soundproof-rental/remote-work-bedroom-soundproof/cover.png` | 1264×848 PNG | image_gen | 2回（机の向き、ノートPCの天板の印字らしき跡） | 生成・配置済み |
| cover (remote-work-family-voice-web-meeting) | サムネイル | frontmatter | ヘッドセットとドア下の隙間対策 | `remote-work-family-harmony-soundproof` | `src/content/ja/soundproof-rental/remote-work-family-voice-web-meeting/cover.png` | 1264×848 PNG | image_gen | 0回 | 生成・配置済み |

## 最終プロンプト（英語）

### basement-soundproof-room-home-theater

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Input image: Use the parent article's cover as a reference for visual style, materials, and lighting. Create a new composition for the subject below.
Subject: a quiet basement home theater room with concrete walls finished in warm acoustic panels, a projector screen glowing softly, a small dehumidifier and a ventilation grille visible, no text, no logos
Constraints: Show the small dehumidifier from its completely blank side so that no part of a branded faceplate or control area is visible. Keep the defining details within the central landscape crop.
Text (verbatim): none

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### projector-speaker-soundproof-room-layout

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Input image: Use the parent article's cover as a reference for visual style, materials, and lighting. Create a new composition for the subject below.
Subject: inside a compact soundproof room, a ceiling-mounted projector and a screen on the far wall, small surround speakers on stands, cables neatly routed along the floor, warm dim light, no text, no logos
Constraints: Frame the entire projector within the central crop, with the screen and speaker stands clearly visible. Keep the defining details within the central landscape crop.
Text (verbatim): none

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### used-home-soundproof-check-viewing

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Input image: Use the parent article's cover as a reference for visual style, materials, and lighting. Create a new composition for the subject below.
Subject: a person viewing an empty second-hand apartment, standing by a window and gently knocking on a wall, a tape measure and a notebook on the floor, soft daylight, no readable text, no logos
Constraints: Show the person from directly behind with no face or reflection. The tape measure is retracted and the notebook is closed with a plain cover. Keep the defining details within the central landscape crop.
Text (verbatim): none

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### used-with-booth-vs-used-plus-construction-cost

```text
Use case: stylized-concept
Asset type: BouonLab editorial blog cover
Input image: Use the parent article's cover as a reference for visual style, materials, and lighting. Create a new composition for the subject below.
Subject: two miniature house models side by side on a table, one with a small soundproof room cutaway inside, the other with stacked construction materials beside it, a balance scale motif between them, no text, no numbers
Constraints: Use a simple mechanical balance with no dial, markings, or numbers. Keep the defining details within the central landscape crop.
Text (verbatim): none

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### door-type-swing-or-sliding

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Input image: Use the parent article's cover as a reference for visual style, materials, and lighting. Create a new composition for the subject below.
Subject: a heavy soundproof swing door with a lever handle and thick gasket next to a soundproof sliding door, both slightly open in a quiet studio corridor, no text, no logos
Constraints: Make the hinged swing angle and the sliding track easy to distinguish at thumbnail size. Keep the defining details within the central landscape crop.
Text (verbatim): none

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### window-glass-selection

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Input image: Use the parent article's cover as a reference for visual style, materials, and lighting. Create a new composition for the subject below.
Subject: close-up of a double-glazed window in a soundproof room, the edge of laminated glass panes visible in cross-section, soft sound waves fading between the panes, no text, no logos
Constraints: Use a realistic editorial close-up with softly fading wave forms and no infographic labels or arrows. Keep the defining details within the central landscape crop.
Text (verbatim): none

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### windowless-or-window

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Input image: Use the parent article's cover as a reference for visual style, materials, and lighting. Create a new composition for the subject below.
Subject: a soundproof music room split view, one half windowless with warm lamps and acoustic panels, the other half with a small inner window letting in daylight, no text
Constraints: Use the same viewpoint and acoustic finishes on both halves so the small inner window is the clearest difference. Keep the defining details within the central landscape crop.
Text (verbatim): none

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### glass-wall-transparent-panel

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Input image: Use the parent article's cover as a reference for visual style, materials, and lighting. Create a new composition for the subject below.
Subject: a modern soundproof booth with a large glass front panel in a bright living room, a microphone and a chair visible inside, reflections on the glass, no text, no logos
Constraints: Show the booth as a whole and keep its microphone visible through the glass. Keep the defining details within the central landscape crop.
Text (verbatim): none

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### remote-work-partition-soundproof

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Input image: Use the parent article's cover as a reference for visual style, materials, and lighting. Create a new composition for the subject below.
Subject: a home office corner separated by a tall fabric partition with a dense acoustic layer, a laptop on a desk with a headset, the rest of the living room softly blurred, no text, no logos
Constraints: Show the partition's thick upholstered edge. Keep the laptop screen completely blank, with no interface. Keep the defining details within the central landscape crop.
Text (verbatim): none

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### remote-work-bedroom-soundproof

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Input image: Use the parent article's cover as a reference for visual style, materials, and lighting. Create a new composition for the subject below.
Subject: a bedroom with a compact desk facing away from the bed, a low partition creating a boundary between work and sleep, warm evening light, a closed laptop, no text
Constraints: Use a three-quarter side view showing the worktop against a wall, the empty desk chair immediately behind the worktop, then the low divider behind the chair, then the bed beyond the divider. A seated worker would face the empty wall with the bed completely behind their back. Show the closed laptop edge-on from desk height, with the top of its lid hidden by the angle. No marks or letters on the visible laptop edges. Keep the defining details within the central landscape crop.
Text (verbatim): none

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### remote-work-family-voice-web-meeting

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Input image: Use the parent article's cover as a reference for visual style, materials, and lighting. Create a new composition for the subject below.
Subject: a person in a video meeting at a desk wearing a headset with a microphone, a closed door behind them with a draft stopper at the bottom, a child's toy visible on the floor, no readable screen text, no logos
Constraints: Use a side-rear camera angle from behind the person, hiding their face entirely and keeping the headset, closed door and draft stopper visible. The laptop screen faces away from the viewer. Use a plain unmarked toy. Keep the defining details within the central landscape crop.
Text (verbatim): none

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

