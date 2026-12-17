# 完成稿（2026-12-17。未公開）

費用の4記事は 2026-12-17 に公開した。

公開の承認が出たら、下の表の場所へ写して公開する。公開したら、この場所の該当ファイルを消す。

| 完成稿 | 写す先（`src/content/ja/`） | 種類 | 公開の前にすること |
|---|---|---|---|
| `ryokan-room-streaming-esports-rental.mdx` | `business/ryokan-room-streaming-esports-rental/index.mdx` | 新規 | カバー画像 `cover.png`（Codex）、需要の確認（T-132） |
| `money-list-by-question.patch` | `src/data/categoryGroups.ts`・`src/pages/[lang]/[category]/index.astro` | 改修 | 費用の一覧を問い別の4グループにする。`git apply` で当てる。テンプレートの変更なので承認が要る |

- 上書きの前に、`src/` 側が 2026-12-17 より後に変わっていないかを `git log` で見る。変わっていれば取り込む
- 入口カードの並びは、`money/soundproof-room-loan-guide` に `hub: money-market: 6`、`money/soundproof-room-moving` に `hub: money-market: 7` を足すと揃う（一覧の改修と一緒に入れる）
- `lastmod` は公開の日に直す。元のファイルが CRLF なら改行コードをそろえる
- 元の作業: ブランチ `hq/money-publish-1207`・`hq/money-hub-1207`。監査は `.workspace/admin-review/2026-12-07-BL-money-1207.md`
