# T-132 旅館の記事カバーの作成報告

- 指示書: `.workspace/codex/orders/2026-12-17-T-132-ryokan-cover.md`
- 状態: 完了

## やったこと

- 障子越しに昼の光が入る無人の和室を描き、座卓にマイク、ヘッドホン、画面を消したノートPCを配置した。
- 初回の画像ではキーに刻印のような点が見えたため、組み込みの `image_gen` で無地のキーに修正した。

## 確認

- 保存したPNGは1536×1024ピクセル（6:4）。出力を原寸でコピーした。
- 保存先の画像を `view_image` で開き、文字・記号・人物や顔・ロゴが見当たらず、PC画面が暗いことを目視で確認した。畳、障子、座卓、マイクと台座、ノートPCの形状と配置も確認した。
- ビルド未実行。コミット未実施。

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | サムネイル | 記事カバー | 昼の旅館の和室を配信用に使う場面 | `src/content/ja/business/ryokan-room-streaming-esports-rental/cover.png` | 1536×1024 PNG | 組み込み `image_gen` | 1回（キーを無地に修正） | 生成済み |

## 生成プロンプト

### 最終プロンプト（初回の生成画像を編集）

```text
Edit the supplied cover photograph. Change only the laptop keyboard: replace each keycap with a clean, completely blank matte charcoal keycap, with no visible white highlights, dots, printed legends, LED indicators, backlighting or tiny glyph-like marks. Keep the natural keyboard layout and perspective, and leave the already powered-off solid-black laptop screen and the rest of the image unchanged. Preserve the original 6:4 frame. No text anywhere.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### 初回プロンプト

```text
Use case: photorealistic-natural
Asset type: BouonLab article cover for a ryokan room prepared for daytime streaming.
Subject: unused tatami room in a Japanese ryokan set up for daytime streaming, low table with microphone, headphones and an open laptop, shoji screens with soft daylight.
Composition/framing: A low, three-quarter view centers the table and equipment while leaving enough of the tatami floor and shoji to identify the room. Show a compact streaming microphone on a stable desktop stand, intact over-ear headphones resting on the table, and a naturally hinged open laptop.
Constraints: The room is entirely unoccupied. The laptop screen is powered off, uniformly dark and blank. Keep the laptop chassis and equipment unbranded. Use a physically plausible unmarked keyboard with blank keycaps. Keep all items and wall decor free of lettering and symbols. Omit the hanging scroll and any signage. No real facility, game, or manufacturer branding.
Text (verbatim): none.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```
