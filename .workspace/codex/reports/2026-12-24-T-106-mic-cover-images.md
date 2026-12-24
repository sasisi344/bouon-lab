# T-106 マイクの防音カバー画像 報告

- 指示書 `.workspace/codex/orders/2026-12-24-T-106-mic-cover-images.md`
- 状態は完了

## やったこと

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | カバー | 記事先頭 | 口を覆うカップが付いたマイクの形を見せる | `src/content/ja/creator/mic-soundproof-cover/cover.png` | 1536 × 1024 px、PNG（6:4） | 組み込みの image_gen | 0回 | 生成済み |
| fig-01 | 比較図 | 「マイクの防音カバーの効果は？声は減るが、消えない」の比較表直後 | 減らしたい音から器具を選べるようにする | `src/content/ja/creator/mic-soundproof-cover/fig-01.png` | 1080 × 1128 px、PNG | 手書き SVG を sharp で描画 | 0回 | 描画済み |

- SVG 原本は `.workspace/projects/kw-commit/images-src/mic-soundproof-cover/fig-01.svg` に保存。ホワイトノイズの既存図解から配色とフォント指定を引き継いだ。
- 本作業の書き込み対象は PNG 2枚、SVG 原本、報告書の4ファイル。記事への参照追加は不要で、既存の `./cover.png` と `./fig-01.png` の参照先に納品した。

## 確認

- `view_image` で保存先の2枚を開いた。カバーのマイク、カップ、イヤホン、スマホの形状を確認し、人物・顔・文字・数字・ロゴ・音波の描写は見当たらなかった。
- 図解は原寸と幅330pxで目視し、文字の切れ、重なり、文字化けがなく、見出しから下の帯まで読めることを確認した。SVG の8文言を指示書と照合し、順序を含めて一致した。
- `sharp.metadata()` で両方の PNG の形式・寸法を確認した。
- `admin-lint --site bouon-lab --root <作業フォルダ> --files <納品4ファイル>` は ERROR 0、WARN 4。警告はすべて記事向けの一人称チェックだった。
- ビルド未実行。コミット未実行。
- 作業中に記事と他の管理ファイルに別の変更が入った。記事のハッシュは前後で異なったが、本作業では記事や管理ファイルへの書き込みは行っていない。記事の画像参照2件は作業後にも確認した。

## CC への申し送り

- サイトの画像規約 §5-2 の SVG 描画手順は Chrome を使うが、今回は指示書の指定どおり sharp で PNG にした。

## 最終プロンプト

### cover

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover about a microphone soundproof mouth cover
Primary request: A quiet editorial still life showing how a soft mouth cup fits onto a handheld microphone.
Subject: handheld microphone fitted with a plain dark cup-shaped soft silicone mouth cover, lying on a wooden desk beside wired earphones and a smartphone with a blank dark screen, small Japanese apartment room at dusk, curtains closed
Composition/framing: Show the cup's broad open rim, shallow interior, and narrow base physically fitted over the microphone head. The cup is centered and in sharp focus, its open end turned three-quarters toward the camera. Keep the microphone and cup entirely in frame and clearly distinguishable from the supporting objects. Use a restrained desk-height view with closed curtains softly out of focus behind the desk.
Lighting/mood: Low-key warm dusk light with a soft side highlight that makes the charcoal silicone rim and its shape easy to read.
Text (verbatim): none
Constraints: One generic, unbranded microphone and a smooth, original cup with no distinctive commercial design. The smartphone screen is fully dark. No people, faces, hands, lettering, digits, logos, waveforms, or drawn sound waves.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### fig-01

手書き SVG の制作仕様。生成プロンプトは使用していない。

| 位置 | 目的 | 選ぶ物 |
|---|---|---|
| 見出し | 何を減らしたい？ | |
| 1段目 | 家族や隣への声漏れ | 口を覆うカップ型 |
| 2段目 | 録音に入る部屋の響き | 後ろと横を囲うシールド |
| 3段目 | 息の「ボフッ」という音 | スポンジのカバー |
| 下端の帯 | 声漏れが減るのは、カップ型だけ | |
