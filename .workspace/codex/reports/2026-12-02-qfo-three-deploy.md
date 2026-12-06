# 防音Lab QFOリライト3本の公開報告

- 対象は防音工事の種類、組み立て式防音室、中古防音室の買い方の3本。
- コミット `2a3e7a867ac6a77a52378ef155c54fd4928a255f` を `main` にpushし、ローカルの `main` も更新した。公開する差分は記事3ファイルとカバー画像3ファイル。元の作業ブランチにある別件の変更と、`main` のOTODASU案内を保持した。
- [Deploy Bouon Lab](https://github.com/sasisi344/bouon-lab/actions/runs/46884403831) は成功。CIのAstroビルドとFTP転送が完了した。

## 画像

| 記事 | 保存先（サイトリポジトリ内） | 寸法・形式 | 手段・確認 |
| --- | --- | --- | --- |
| 防音工事の種類 | `src/content/ja/soundproof-room/construction-types-cost-comparison/cover-v2.png` | 1536×1024 PNG | 組み込み image_gen。文字入りの旧カバーから、壁と床の構成が見える文字なしの絵に差し替え。作り直し0回 |
| 組み立て式防音室 | `src/content/ja/soundproof-room/assembly-type-comparison/cover-v2.png` | 1263×842 PNG | 既存カバーをPillowでPNG化し、3:2に調整 |
| 中古防音室の買い方 | `src/content/ja/money/used-soundproof-room-buying-guide/cover-v2.png` | 1536×1024 PNG | 組み込み image_gen。人物入りの旧カバーから、中古ブースの扉とパネルを確認する場面に差し替え。作り直し0回 |

## 確認

- `admin-lint` はERROR 0、既存のWARN 3。 `git diff --check` と `npm ci`、`npm run build` が通過した。
- 生成HTMLの本文とcanonical、3ページのカバーとOG画像を確認。画像は1200×675で出力され、表示用WebPの見た目とOG画像のJPEGデコードを確認した。
- 本番3ページで改稿本文、更新日、canonicalを確認した。本文・カバー・OG画像の計9件はすべてHTTP 200。Search Consoleの再クロール依頼は未送信。

## 生成プロンプト

- 防音工事の種類。Use case: stylized-concept. Asset: 6:4 landscape cover photograph for a Japanese editorial guide to soundproof construction methods. A realistic architectural material sample showing side-by-side cut edges of a laminated sound-isolating interior wall and a raised floor with a narrow dark resilient underlay, standing by a deep-set closed window in a Japanese apartment. The floor and wall meet plausibly. Use sober charcoal, dark walnut, chalk plaster and restrained warm amber accents, with diffuse side light. Calm, uncluttered editorial composition from a three-quarter angle. This is a photographic illustration of materials, no performance claims. Wide 3:2 frame, centered main subject, space around edges. No people, labels, words, characters, logos, arrows, legends or watermark.
- 中古防音室の買い方。Use case: photorealistic-natural. Asset: 6:4 landscape cover for a Japanese editorial guide to buying a used soundproof booth. Show a small used unbranded lightweight brown honeycomb-cardboard practice booth partly dismantled in a tidy Japanese room, with one rectangular removable panel resting upright beside it. Angle emphasizes an intact door seal and the lower edge of the panel, where there is a subtle, plausible scuff. An unmarked tape measure, without visible text or numerals, rests on the floor. Soft natural window light, calm muted walnut-charcoal palette with warm amber highlights. Quiet buying-inspection scene, no people or body parts, no logos, no signs, no writing, no numbers, no watermark. Wide 3:2 editorial frame, subject centered with breathing room.
