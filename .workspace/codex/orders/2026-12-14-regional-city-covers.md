# 指示書 2026-12-14 地方都市クラスタの新規7本のカバー（CC）

- 種類: 画像だけ（サムネイル）
- 画像: 許可（ユーザー指示 2026-11-06）。マルチメディアの制作は Codex（2026-12-12 ユーザー決定）。この回は 2026-12-14 ユーザー指示（「cover がないなら codex に作ってもらって」）
- 今回の範囲: **カバー（cover.png）7枚**。本文の文章は変えない。図は作らない
- 作業場所: この作業ツリー `C:\Users\sasis\344blog\.wt\bl-t122-t123`
- 読むもの: `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`（手順・確認・報告の正本）→ `.workspace/codex/image-style.md`（§2・§4・§5）→ `.workspace/scripts/prompts/bouon-presets.json`



## カバー（7枚）

1. 組み込みの `image_gen` で1枚ずつ作る。プロンプトは下の表の「主題」に、`bouon-presets.json` の `systemContext` と `presets.cover.suffix` を英語のまま付ける
2. **1264×848 の PNG（6:4）**。中央を切り抜いて合わせ、引き伸ばさない
3. 保存先: `src/content/ja/<カテゴリ>/<slug>/cover.png`
4. 各記事の frontmatter の `description` の次の行に `image: ./cover.png` を1行足す（ほかの行は変えない。すでに image 行があれば足さない）
5. 親（ターミナル）の cover.png を参照画像にして雰囲気をそろえる。都市は実在の名所・看板・地名が読める要素を描かない
6. `view_image` で確かめる（文字・数字・ロゴ・顔・読める地名がない）

| カテゴリ | slug | 記事の問い | 主題（英語） | 親 |
|---|---|---|---|---|
| local | sapporo-soundproof-rental-guide-selection | Sapporoの防音賃貸の選び方 | a quiet apartment interior in a snowy northern city in winter, a double-glazed window with snow outside, an upright digital piano against an inner wall, warm lamp light, no text, no landmarks | regional-city-soundproof-rental-guide |
| local | hiroshima-soundproof-rental-guide-selection | Hiroshimaの防音賃貸の選び方 | a calm apartment room in a riverside city at dusk, a violin case and a music stand near a window overlooking a river with bridges in soft blur, no text, no landmarks | regional-city-soundproof-rental-guide |
| local | okayama-soundproof-rental-guide-selection | Okayamaの防音賃貸の選び方 | a bright apartment room in a regional city on a sunny day, a keyboard and headphones on a desk, view of low-rise streets and distant green hills, no text, no landmarks | regional-city-soundproof-rental-guide |
| local | kumamoto-soundproof-rental-guide-selection | Kumamotoの防音賃貸の選び方 | a newly built apartment room with clean walls and an acoustic guitar on a stand, sunlight through a window with a distant mountain silhouette, sturdy and calm mood, no text, no landmarks | regional-city-soundproof-rental-guide |
| local | kanazawa-soundproof-rental-guide-selection | Kanazawaの防音賃貸の選び方 | an apartment room in a historic regional city in early winter, light snow on traditional roofs seen through the window, a small keyboard and sheet music on a desk, no text, no landmarks | regional-city-soundproof-rental-guide |
| local | kobe-soundproof-rental-guide-selection | Kobeの防音賃貸の選び方 | an apartment room on a hillside port city, a view down to a harbor and the sea at golden hour through a window, a saxophone case near the wall, no text, no landmarks | regional-city-soundproof-rental-guide |
| soundproof-rental | google-search-how-to-find-rental | 防音賃貸の探し方（Google 検索） | a laptop on a desk showing a blurred search results page with no readable text, a notebook with a hand-drawn floor plan and a small model apartment, warm light | regional-city-soundproof-rental-guide |

## 報告

- 報告書: `.workspace/codex/reports/2026-12-14-regional-city-covers.md`。codex-imagegen.md §8 の表と最終のプロンプト
- `pnpm run check:links`。ビルドは CC。ルール・タスクは変えない。コミットしない。止める条件は codex-imagegen.md §7
