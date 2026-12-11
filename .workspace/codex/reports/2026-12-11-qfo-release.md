# 防音Lab QFO 12月11日公開報告

- 公開対象: 新規12本（ドア・窓3本、ユニット型防音室3本、楽器別6本）と既存13本の改稿・リンク。
- [公開コミット 55a1a05](https://github.com/sasisi344/bouon-lab/commit/55a1a05e89ad26f74c7b9377d698243a00d21569)・[GitHub Actions](https://github.com/sasisi344/bouon-lab/actions/runs/48727433612)
- 新規11本に組み込みimage_genで専用カバーを作成。前工程の窓用防音シートを含め、全12本とも1200×800 PNG。
- 図解は設置チェックリスト（1080×1096 PNG）とヤマハ・カワイの1.5畳内寸図（1080×780 PNG）。本文にある条件・数字でHTMLとSVGを描画し、目視照合。ソースは `.workspace/projects/qfo-clusters/images-src/`。
- 事前検査: 対象25本のMDX、244本の内部リンク、公開時の内部リンク18本、差分チェックを通過。admin-lintエラー0、段落と一人称の目安等の警告18件。業者の施工実績を指す語は筆者経歴の記述ではないことを確認した。
- [追加コンテンツの調査](../../projects/qfo-clusters/2026-12-11-content-gaps.md)。優先は既存のレンタル費用・リース記事の更新と住宅の給気口対策。ショールーム横断は新規候補。

## 本番確認

25ページのHTTP 200とcanonical、新規12本のOG画像、設置チェックリストと内寸図の配信、対象ページから新規記事へのリンクを確認。HQのSNS受付に新規12本のタイトルと公開URLを通知。

## 新規公開記事

| 公開URL | 原稿 | カバー |
| --- | --- | --- |
| [yamaha-kawai-soundproof-room-streamer](https://bouon-lab.com/ja/creator/yamaha-kawai-soundproof-room-streamer/) | [原稿](../../../src/content/ja/creator/yamaha-kawai-soundproof-room-streamer/index.mdx) | [カバー](../../../src/content/ja/creator/yamaha-kawai-soundproof-room-streamer/cover.png) |
| [removable-window-soundproof-board](https://bouon-lab.com/ja/diy/removable-window-soundproof-board/) | [原稿](../../../src/content/ja/diy/removable-window-soundproof-board/index.mdx) | [カバー](../../../src/content/ja/diy/removable-window-soundproof-board/cover.png) |
| [yamaha-kawai-used-soundproof-room](https://bouon-lab.com/ja/money/yamaha-kawai-used-soundproof-room/) | [原稿](../../../src/content/ja/money/yamaha-kawai-used-soundproof-room/index.mdx) | [カバー](../../../src/content/ja/money/yamaha-kawai-used-soundproof-room/cover.png) |
| [acoustic-guitar-soundproof-room-size](https://bouon-lab.com/ja/soundproof-room/acoustic-guitar-soundproof-room-size/) | [原稿](../../../src/content/ja/soundproof-room/acoustic-guitar-soundproof-room-size/index.mdx) | [カバー](../../../src/content/ja/soundproof-room/acoustic-guitar-soundproof-room-size/cover.png) |
| [cello-soundproof-room-size](https://bouon-lab.com/ja/soundproof-room/cello-soundproof-room-size/) | [原稿](../../../src/content/ja/soundproof-room/cello-soundproof-room-size/index.mdx) | [カバー](../../../src/content/ja/soundproof-room/cello-soundproof-room-size/cover.png) |
| [clarinet-small-soundproof-room](https://bouon-lab.com/ja/soundproof-room/clarinet-small-soundproof-room/) | [原稿](../../../src/content/ja/soundproof-room/clarinet-small-soundproof-room/index.mdx) | [カバー](../../../src/content/ja/soundproof-room/clarinet-small-soundproof-room/cover.png) |
| [flute-soundproof-room-width](https://bouon-lab.com/ja/soundproof-room/flute-soundproof-room-width/) | [原稿](../../../src/content/ja/soundproof-room/flute-soundproof-room-width/index.mdx) | [カバー](../../../src/content/ja/soundproof-room/flute-soundproof-room-width/cover.png) |
| [saxophone-small-soundproof-room](https://bouon-lab.com/ja/soundproof-room/saxophone-small-soundproof-room/) | [原稿](../../../src/content/ja/soundproof-room/saxophone-small-soundproof-room/index.mdx) | [カバー](../../../src/content/ja/soundproof-room/saxophone-small-soundproof-room/cover.png) |
| [soundproof-door-packing-replacement](https://bouon-lab.com/ja/soundproof-room/soundproof-door-packing-replacement/) | [原稿](../../../src/content/ja/soundproof-room/soundproof-door-packing-replacement/index.mdx) | [カバー](../../../src/content/ja/soundproof-room/soundproof-door-packing-replacement/cover.png) |
| [violin-soundproof-room-size](https://bouon-lab.com/ja/soundproof-room/violin-soundproof-room-size/) | [原稿](../../../src/content/ja/soundproof-room/violin-soundproof-room-size/index.mdx) | [カバー](../../../src/content/ja/soundproof-room/violin-soundproof-room-size/cover.png) |
| [yamaha-kawai-soundproof-room-musician](https://bouon-lab.com/ja/soundproof-room/yamaha-kawai-soundproof-room-musician/) | [原稿](../../../src/content/ja/soundproof-room/yamaha-kawai-soundproof-room-musician/index.mdx) | [カバー](../../../src/content/ja/soundproof-room/yamaha-kawai-soundproof-room-musician/cover.png) |
| [window-soundproof-sheet](https://bouon-lab.com/ja/diy/window-soundproof-sheet/) | [原稿](../../../src/content/ja/diy/window-soundproof-sheet/index.mdx) | [カバー](../../../src/content/ja/diy/window-soundproof-sheet/cover.png) |

## カバー生成プロンプト

`yamaha-kawai-soundproof-room-streamer`

```text
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.
Asset type: BouonLab article cover
Subject: An unoccupied compact soundproof booth set up for livestreaming, with dark blank displays, a boom microphone and bundled cables.
Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

`removable-window-soundproof-board`

```text
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.
Asset type: BouonLab article cover
Subject: A slim opaque removable rectangular acoustic panel with two fabric pull tabs, resting beside its small recessed apartment window.
Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

`yamaha-kawai-used-soundproof-room`

```text
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.
Asset type: BouonLab article cover
Subject: A neatly maintained secondhand modular soundproof booth with visible assembled panel joints, a retractable tape measure on the threshold.
Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

`acoustic-guitar-soundproof-room-size`

```text
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.
Asset type: BouonLab article cover
Subject: A full-size acoustic guitar resting by a stool inside a small recording booth, with clear horizontal neck space and an open music stand.
Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

`cello-soundproof-room-size`

```text
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.
Asset type: BouonLab article cover
Subject: A cello on a rest inside a compact booth, with an armless chair and visible endpin clearance on the floor.
Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

`clarinet-small-soundproof-room`

```text
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.
Asset type: BouonLab article cover
Subject: An assembled black B-flat clarinet with silver keys on its instrument peg in a narrow booth, neutral sheet-free music stand ahead.
Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

`flute-soundproof-room-width`

```text
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.
Asset type: BouonLab article cover
Subject: A silver transverse concert flute resting horizontally on a black flute stand inside a compact booth with visible side clearance.
Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

`saxophone-small-soundproof-room`

```text
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.
Asset type: BouonLab article cover
Subject: A brass alto saxophone resting on a floor stand in a small quiet booth, with angled music stand and clear standing space.
Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

`soundproof-door-packing-replacement`

```text
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.
Asset type: BouonLab article cover
Subject: Close-up of a deep brown acoustic swing door, dark rubber compression gasket seated in the jamb and a loose matching gasket on a sill.
Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

`violin-soundproof-room-size`

```text
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.
Asset type: BouonLab article cover
Subject: A classical violin and full-length bow resting separately on a low table in a compact music booth, visibly open space to each side.
Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

`yamaha-kawai-soundproof-room-musician`

```text
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.
Asset type: BouonLab article cover
Subject: A compact acoustic practice booth viewed through its open door, an upright piano and bench inside, with a modest adjustable music stand.
Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```
