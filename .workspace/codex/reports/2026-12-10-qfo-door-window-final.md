# 防音Lab ドア・窓QFO 完成稿とカバー

- 状態。新規原稿10本の本文・出典・要点・内部導線を確認し、それぞれ専用カバーを生成して設定した。改稿・導線変更の既存記事3本と合わせて完成稿を用意した。公開待ちのため新規10本は `draft: true`。
- 既存の記事カバー3枚はファイルと参照先を確認した。新規10枚は画像生成後に各記事と照合し、色・構図・顔やロゴなどの混入を目視確認した。6:4に整形して、ページバンドル内の `cover.png` として保存した。
- 対象範囲は今回のワークツリーで執筆済みのドアと窓の原稿。窓の防音シートなど、まだ調査候補のテーマは含めていない。

## カバー

| 記事 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
| --- | --- | --- | --- | --- | --- |
| [hinged-door-soundproofing](../../../src/content/ja/diy/hinged-door-soundproofing/index.mdx) | [cover.png](../../../src/content/ja/diy/hinged-door-soundproofing/cover.png) | 1200 × 800 PNG | image_gen | 0 | 設定済み |
| [sliding-door-soundproofing](../../../src/content/ja/diy/sliding-door-soundproofing/index.mdx) | [cover.png](../../../src/content/ja/diy/sliding-door-soundproofing/cover.png) | 1200 × 800 PNG | image_gen | 0 | 設定済み |
| [interior-soundproof-door-replacement](../../../src/content/ja/soundproof-room/interior-soundproof-door-replacement/index.mdx) | [cover.png](../../../src/content/ja/soundproof-room/interior-soundproof-door-replacement/cover.png) | 1200 × 800 PNG | image_gen | 0 | 設定済み |
| [hinged-soundproof-door-replacement](../../../src/content/ja/soundproof-room/hinged-soundproof-door-replacement/index.mdx) | [cover.png](../../../src/content/ja/soundproof-room/hinged-soundproof-door-replacement/cover.png) | 1200 × 800 PNG | image_gen | 0 | 設定済み |
| [sliding-soundproof-door-replacement](../../../src/content/ja/soundproof-room/sliding-soundproof-door-replacement/index.mdx) | [cover.png](../../../src/content/ja/soundproof-room/sliding-soundproof-door-replacement/cover.png) | 1200 × 800 PNG | image_gen | 0 | 設定済み |
| [soundproof-door-replacement-diy-or-contractor](../../../src/content/ja/soundproof-room/soundproof-door-replacement-diy-or-contractor/index.mdx) | [cover.png](../../../src/content/ja/soundproof-room/soundproof-door-replacement-diy-or-contractor/cover.png) | 1200 × 800 PNG | image_gen | 0 | 設定済み |
| [soundproof-door-replacement-home-center](../../../src/content/ja/soundproof-room/soundproof-door-replacement-home-center/index.mdx) | [cover.png](../../../src/content/ja/soundproof-room/soundproof-door-replacement-home-center/cover.png) | 1200 × 800 PNG | image_gen | 0 | 設定済み |
| [soundproof-door-replacement-cost](../../../src/content/ja/soundproof-room/soundproof-door-replacement-cost/index.mdx) | [cover.png](../../../src/content/ja/soundproof-room/soundproof-door-replacement-cost/cover.png) | 1200 × 800 PNG | image_gen | 0 | 設定済み |
| [window-soundproof-gap-tape](../../../src/content/ja/diy/window-soundproof-gap-tape/index.mdx) | [cover.png](../../../src/content/ja/diy/window-soundproof-gap-tape/cover.png) | 1200 × 800 PNG | image_gen | 0 | 設定済み |
| [window-soundproof-diy-inner-window](../../../src/content/ja/diy/window-soundproof-diy-inner-window/index.mdx) | [cover.png](../../../src/content/ja/diy/window-soundproof-diy-inner-window/cover.png) | 1200 × 800 PNG | image_gen | 0 | 設定済み |

## 検証

- 対象13本のMDXコンパイルと差分チェックを通過。admin-lintはエラー0件。既存の「防音室の窓とドア」に一人称の目安に関する従来の警告1件。
- カバー13枚の参照先と画像の読み込みを確認。新規画像はPNG・1200 × 800・すべて異なるファイルで、Gitの除外対象外。
- 現行222本と、新規10本を公開すると仮定した232本の両方で内部リンク検査を通過。公開時に有効化する8リンクと、親子・ドアから窓への主な24経路を確認。検査終了後に記事のバイト列を復元した。
- 公開時は、新規10本の公開フラグと本文の公開時リンクを同じ変更で切り替える。リポジトリ規約に従い、本番ビルドは未実行。公開操作も未実行。

## 生成プロンプト

組み込みの image_gen を各記事につき1回使用。共通文と構図指定の間に、下の Subject と `Asset type: BouonLab blog cover` を使用した。

### 共通文

```text
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.
```

### 各記事の Subject

- `hinged-door-soundproofing` — Close view of a residential swing door jamb, evenly seated rubber weatherstripping and a short unused strip resting nearby.
- `sliding-door-soundproofing` — An existing wood sliding door partially closed, low angle showing the narrow closing edge, shallow floor rail, and overlapping panel.
- `interior-soundproof-door-replacement` — A substantial closed wood soundproof door fitted into a residential hallway frame, with a clean threshold and clearly visible perimeter seal.
- `hinged-soundproof-door-replacement` — A new solid residential acoustic swing door standing slightly ajar, showing its sturdy hinges, deep jamb and unbranded lever handle.
- `sliding-soundproof-door-replacement` — A substantial timber acoustic sliding door partially open into a wall-side track, with the receiving jamb and flush floor guide visible.
- `soundproof-door-replacement-diy-or-contractor` — A heavy residential acoustic door supported by a low moving dolly beside its opening, with a folded moving blanket nearby.
- `soundproof-door-replacement-home-center` — An unbranded home improvement showroom with a full-size wood door sample display, residential door frames and a tape measure on a counter.
- `soundproof-door-replacement-cost` — Close view of a solid replacement door in a home; a few unmarked sheets, pencil, and small calculator on a nearby side table.
- `window-soundproof-gap-tape` — Detail of an aluminum sliding window jamb indoors, a short strip of black weatherstripping aligned with the closing edge, roll on the sill.
- `window-soundproof-diy-inner-window` — A translucent fluted polycarbonate inner sliding panel in a shallow interior track, with the original glass window behind it visibly separate.

### 構図指定

```text
Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

## 本番公開

2026-12-10に公開。GitHubのmain `41d5a70` でAstroビルドとFTP転送が成功し、新規10本と更新3本のページのHTTP 200、canonical、OG画像を確認。HQに新規10本の公開通知を引き渡した。

[公開後の一覧と次のタスク](../../projects/qfo-clusters/README.md)
