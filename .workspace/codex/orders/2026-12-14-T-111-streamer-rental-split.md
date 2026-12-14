# 指示書 2026-12-14 T-111 配信者の賃貸を親1＋子3に分ける

- 種別: 新規記事（完成稿）3本＋リライト（内容を直す）1本。常設部 `.workspace/codex/order-base.md` を先に読む
- アウトライン: `.workspace/codex/outlines/2026-12-14-T-111-streamer-rental-split.md`（見出し・答え・事実・リンク・収益はこのとおり。決定: C2 は独立の子にする〔ユーザー 2026-12-14〕）
- 事実: `.workspace/.data-set/knowledge/data/streamer-rental-segments.md`、アウトライン §8 の S1・S2・U10・U40。ほかの数字を足さない
- 画像: 生成しない（カバーはあとで Codex。新規3本の frontmatter の `image` は書かず、図のマーカーも置かない）

## ゴール

長い1本（約7,100字）を、読者のタイプ（予算・収入／身元／審査）で入口を分けた親1＋子3にする。親は地図にして、子は「1つの問い→先に答え→判断の条件→次の一手」。

## 対象

| ファイル | やること | アウトライン |
|---|---|---|
| `src/content/ja/creator/streamer-rental-selection-guide/index.mdx`（親） | §3 のとおり縮めて地図にする（4,500〜5,000字）。title・description・slug は変えない。消す節の数字が移し先にあることを確かめる | §3 |
| `src/content/ja/creator/streamer-need-soundproof-rental/index.mdx`（C1 新規） | §4 のとおり。計算は検算する | §4 |
| `src/content/ja/creator/streamer-rental-privacy-building/index.mdx`（C2 新規） | §5 のとおり。仮説は「確かめられたこと／確かめられていないこと」で書き、断定しない。住所・入居者を調べる手順は書かない | §5 |
| `src/content/ja/creator/streamer-rental-screening/index.mdx`（C3 新規） | **最初は作らない**。アウトライン §6 の仕上げのあと、CC から SendMessage で着手の連絡をする | §6 |

## この回だけの指定

- 新規の frontmatter は、同じ `creator/` の最近の記事（`creator/quest-3-sound-leak/index.mdx`）を見本に。`date` と `lastmod` は 2026-12-14。`image` は書かない（カバーは Codex のあとで CC が足す）。`draft` は `false`
- 兄弟リンクはアウトライン §7 の表のとおり。C3 へのリンクは、C3 ができるまで `{/* LINK: streamer-rental-screening */}` のマーカーにする（CC が差し替える）
- 親から消す節にある内部リンクの受けは、CC が直す（ほかの記事は触らない）

## 完了条件（この回だけ）

- [ ] 4本（C3 は着手の連絡のあと）のリードの最初の2文が答え
- [ ] 親の本文に「10.3万」「26棟」が残っていない（家賃の表は移した）
- [ ] 報告書 `.workspace/codex/reports/2026-12-14-T-111-streamer-rental-split.md`（記事ごとの字数、移した節の行き先、仮説として書いた箇所の行番号、止めた箇所）
