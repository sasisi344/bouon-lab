# T-120 VRの入口の記事4本の画像制作報告

- 指示書 `.workspace/codex/orders/2026-12-13-T-120-vr-entry-images.md`
- 状態 **完了**

## やったこと

- `src/content/ja/creator/quest-3-sound-leak/index.mdx` の description 直後に `image: ./cover.png` を追加し、fig-01 マーカーを指定の alt 付き画像参照に置換。
- `src/content/ja/creator/quest-3-earphones/index.mdx` の description 直後に `image: ./cover.png` を追加し、fig-01 マーカーを指定の alt 付き画像参照に置換。
- `src/content/ja/creator/vrchat-mic-volume/index.mdx` の description 直後に `image: ./cover.png` を追加し、fig-01 マーカーを指定の alt 付き画像参照に置換。
- `src/content/ja/creator/vrchat-quest-3-external-mic/index.mdx` の description 直後に `image: ./cover.png` を追加し、fig-01 マーカーを指定の alt 付き画像参照に置換。
- 下表の画像8枚と本報告書を作成。

## 画像

| ID | 種類 | 直前の見出し | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | カバー | — | 閉じたドアに向かって広がる内蔵スピーカーの音 | `src/content/ja/creator/quest-3-sound-leak/cover.png` | 1264×848 PNG | image_gen | 0回 | 完了 |
| fig-01 | 図解 | Quest 3の音漏れは、内蔵スピーカーから広がる | 内蔵スピーカーとイヤホンで音が伝わる経路を比較 | `src/content/ja/creator/quest-3-sound-leak/fig-01.png` | 1080×650 PNG | SVG → Chrome → PNG | 0回 | 完了 |
| cover | カバー | — | 丸型プラグ・USB-C・ワイヤレスのイヤホン | `src/content/ja/creator/quest-3-earphones/cover.png` | 1264×848 PNG | image_gen | 0回 | 完了 |
| fig-01 | 図解 | Quest 3のイヤホンは、遊び方で3つから選ぶ | 遅れ・充電・マイクから接続方法を選ぶ流れ | `src/content/ja/creator/quest-3-earphones/fig-01.png` | 1080×1157 PNG | メモ画像の flow HTML → Chrome → PNG | 1回（注記の改行） | 完了 |
| cover | カバー | — | ベッドに座って小声で話す後ろ姿と音量スライダー | `src/content/ja/creator/vrchat-mic-volume/cover.png` | 1264×848 PNG | image_gen | 0回 | 完了 |
| fig-01 | 図解 | 夜に小声で話すときの設定の順番 | しきい値5〜10%と30%の位置と、音を拾うかどうかの例 | `src/content/ja/creator/vrchat-mic-volume/fig-01.png` | 1080×720 PNG | SVG → Chrome → PNG | 1回（例の波形を追加） | 完了 |
| cover | カバー | — | 外付けマイクとUSB-C接続のマイク付きイヤホン | `src/content/ja/creator/vrchat-quest-3-external-mic/cover.png` | 1264×848 PNG | image_gen | 1回（USB-C端子の形を明確化） | 完了 |
| fig-01 | 図解 | 外付けマイクの種類と、何が良くなるか | 3.5mm端子とUSB-C端子で使える機器を比較 | `src/content/ja/creator/vrchat-quest-3-external-mic/fig-01.png` | 1080×640 PNG | SVG → Chrome → PNG | 1回（左側の矢印を修正） | 完了 |

## 確認

- `pnpm run check:links` は成功。260記事を確認。初回は `pnpm` が PATH に無かったため、一時ディレクトリに Corepack の pnpm 9.15.4 のシムを用意して実行。
- `git -c core.whitespace=cr-at-eol diff --check` は成功。記事の既存の CRLF を保持し、変更はカバー参照と fig-01 マーカーの置換の2か所に限定。
- カバーには既存の `vrchat-voice-soundproof/cover.png` を参照として使用。4枚とも中央をトリミングして指定寸法に合わせ、文字・数字・顔・ロゴの写り込みを目視で確認。API フォールバックの使用は0枚。
- 図の文言・数値の根拠は4記事の fig-01 マーカーと該当本文。しきい値図の下段は、3種類の音を波形で示した模式例。
- 図の文字・数字・改行・余白を目視で確認。描画時に既定のレンダラーが高さを取得できなかったため、一時コピーを使い、Chrome の起動引数に一時プロファイルなどを加えて描画。SVG・HTML の制作ファイルは作業範囲に合わせて一時ディレクトリに置いた。
- ビルド未実行。コミット未実施。

## カバーの最終プロンプト

### quest-3-sound-leak

```text
Use case: photorealistic-natural
Asset type: BouonLab blog cover
Primary request: a generic standalone VR headset resting on a desk in a dim bedroom at night, faint sound waves spreading from its side speakers toward a closed door with light under it, no logos, no text.
Input image: use the supplied existing cover as a reference for lighting, palette and editorial atmosphere. Keep this a distinct scene with an unbranded fictional visor.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### quest-3-earphones

```text
Use case: photorealistic-natural
Asset type: BouonLab blog cover
Primary request: a generic standalone VR headset on a desk with three kinds of earphones laid beside it, wired earphones with a round plug, wired earphones with a flat USB-C plug, and small wireless earbuds in an open case, no logos, no text.
Input image: use the supplied existing cover as a reference for lighting, palette and editorial atmosphere. Keep this a distinct scene with an unbranded fictional visor.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### vrchat-mic-volume

```text
Use case: photorealistic-natural
Asset type: BouonLab blog cover
Primary request: a person seen from behind wearing a generic VR headset, sitting on a bed at night and speaking softly, a small glowing volume slider floating in the air beside them without numbers, no face, no logos, no text.
Input image: use the supplied existing cover as a reference for lighting, palette and editorial atmosphere. Keep this a distinct scene with an unbranded fictional visor. Render the requested volume slider as a single abstract warm line and dot with no interface panel or markings.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### vrchat-quest-3-external-mic

```text
Use case: photorealistic-natural
Asset type: BouonLab blog cover
Primary request: a generic standalone VR headset on a desk with a small clip-on microphone and wired earphones with a built-in mic plugged into its side port, a short cable, soft desk lamp light, no logos, no text.
Input image: use the supplied existing cover as a reference for lighting, palette and editorial atmosphere. Keep this a distinct scene with an unbranded fictional visor.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
Render the wired earphones with a visibly flat, rounded-rectangle USB-C connector partly exposed where it meets the side port, so the connection cannot be mistaken for a round audio jack.
```

## 追記 — マイクのしきい値図

- 「周りの音（エアコン・ファン）」と「5〜10%」が交わるセルを「拾うことがある」に修正。文字色は従来の中立色（`#c9bda6`）を使用。文言をセル内に収めるため、このセルだけ文字サイズを28pxに調整。
- `src/content/ja/creator/vrchat-mic-volume/fig-01.png` をSVGから再描画して同じパスに保存。PNGは1080×720で、対象セルの外側に画素差分がないことを確認。
- SVG原本を `.workspace/codex/reports/2026-12-13-T-120-fig-vrchat-mic-volume.svg` に保存。
