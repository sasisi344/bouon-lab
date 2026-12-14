# 指示書 2026-12-14 新規4本のカバー（配信者の賃貸の子3本・ハウスメーカーの防音性、CC）

- 種類: 画像だけ（サムネイル）
- 画像: 許可（ユーザー指示 2026-11-06）。マルチメディアの制作は Codex（2026-12-12 ユーザー決定）。この回は 2026-12-14 ユーザー指示（「cover がないなら codex に作ってもらって」）
- 今回の範囲: **カバー（cover.png）4枚**。本文の文章は変えない。図は作らない
- 作業場所: この作業ツリー `C:\Users\sasis\344blog\.wt\bl-qfo-all-1214`
- 読むもの: `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`（手順・確認・報告の正本）→ `.workspace/codex/image-style.md`（§2・§4・§5）→ `.workspace/scripts/prompts/bouon-presets.json`

## カバー（4枚）

1. 組み込みの `image_gen` で1枚ずつ作る。プロンプトは下の表の「主題」に、`bouon-presets.json` の `systemContext` と `presets.cover.suffix` を英語のまま付ける
2. **1264×848 の PNG（6:4）**。生成後に中央を切り抜いて合わせ、引き伸ばさない
3. 保存先: `src/content/ja/creator/<slug>/cover.png`（housemaker-soundproof-performance だけ `src/content/ja/soundproof-room/` の下）
4. 各記事の frontmatter の `description` の次の行に `image: ./cover.png` を1行足す（ほかの行は変えない）
5. 既存の `src/content/ja/creator/streamer-rental-selection-guide/cover.png`（親）を参照画像にして、雰囲気をそろえる
6. `view_image` で確かめる（文字・数字・ロゴ・顔が写っていない。**建物名・看板・表札・住所が読める要素を描かない**。実在の建物に見えない外観にする）。外れたら直す点を1つに絞って作り直す

| slug | 記事の問い | 主題（英語） |
|---|---|---|
| streamer-need-soundproof-rental | 配信者に防音賃貸は必要？ | a small apartment room set up for streaming at night, a microphone on an arm and a monitor on a desk, on one side a thick soundproof door and on the other side a compact soundproof booth, a balance scale motif on the desk suggesting comparing costs, no text, no numbers |
| streamer-rental-privacy-building | 身元が心配な配信者の建物選び | an anonymous modern apartment building at dusk seen from a distance, softly blurred windows with a few warmly lit, a person's silhouette holding a closed laptop walking toward the entrance, no signs, no building name, no readable letters, calm and discreet mood |
| （soundproof-room/）housemaker-soundproof-performance | ハウスメーカーの家は防音性が高い？ ※保存先は `src/content/ja/soundproof-room/housemaker-soundproof-performance/cover.png`。参照画像は `src/content/ja/soundproof-room/custom-home-soundproof-builder-selection/` のカバー | a newly built detached house exterior at golden hour, a cutaway view of one exterior wall showing layered materials and a double-glazed window, soft sound waves from a quiet street fading at the wall, no logos, no company names, no text |
| streamer-rental-screening | 配信者・VTuberの賃貸審査で聞かれること | a tidy desk with a rental application folder, a few blank document sheets, a pen and a closed laptop with a small microphone beside it, warm daylight, the papers have no readable text, no logos |

## 報告

- 報告書: `.workspace/codex/reports/2026-12-14-T-111-streamer-rental-covers.md`。codex-imagegen.md §8 の表と、カバーの最終のプロンプト（英語）
- 確かめ: `pnpm run check:links` が通ること。ビルドは CC がやる
- ルール・タスクのファイルは変えない。コミットしない
- 止める条件は codex-imagegen.md §7
