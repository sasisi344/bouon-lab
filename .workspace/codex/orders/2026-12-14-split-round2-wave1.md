# 指示書 2026-12-14 長文の分解 第2弾・第1波（親4本・子11本）

- 常設部: `.workspace/codex/order-base.md`（最初に読む）。サイトパック `.workspace/harness/site-pack.md`、QFO の型 `.claude/skills/bouon-writing/references/qfo-writing-template.md`
- 計画（アウトライン）: `.workspace/codex/outlines/2026-12-14-long-article-split-round2.md` の §B。担当の親の節（表の「残す／既存へ送る／子」と子の表）のとおりに分ける
- 入口の語の確認: `.workspace/harness/check/2026-12-14-split-round2-suggest.md`
- ユーザー方針（2026-12-14）: 入口を増やす基本形は長文の分解。要素ごとに子記事を作り、元記事には title とつながりの深い要素だけを残す

## 担当（書き手ごと）

| 書き手 | 親 | 作る子 | 作らない（親に残す・既存へ送る） |
|---|---|---|---|
| W-a | `soundproof-room/home-theater-soundproof-room` | T1 地下室、T2 プロジェクター・スピーカー | — |
| W-b | `soundproof-room/buy-home-with-soundproof-room` | B1 中古の家の防音性を内見で確かめる、B2 防音室付きの中古と中古＋工事の総額 | B3（売却）はサジェストなし。親に短く残す |
| W-c | `soundproof-room/door-window-weak-points` | D1 ドア（開き戸・引き戸）、D2 窓のガラス、D3 窓なしの判断、D4 ガラス張り | — |
| W-d | `soundproof-rental/remote-work-family-harmony-soundproof` | W1 パーテーション、W2 寝室で仕事、W3 Web会議に家族の声 | — |

## 書き方

- 子の中身は、親の該当の要素を移して、子の入口の語に冒頭2文で答える形に組み直す。親の事実（数字・出典）はそのまま持っていく。**新しい数字・断定は knowledge にあるものだけ**。足りない事実は書かずに報告書の「止めた箇所」に
- 子は 2,500〜4,000字。slug は計画の仮 title から英小文字・ハイフンで作り、同じカテゴリに置く。frontmatter は `bouon-category` のひな形（date・lastmod 2026-12-14、image は付けない＝カバーは検収後に Codex）
- 親: 子にした要素は1段落＋子へのリンク（疑問の名前で）にし、title は変えない。lastmod 2026-12-14。親の FAQ で子と同じ問いは子へ送る1行に
- 内部リンク: 親→子、子→親、計画に書いた兄弟・既存へのリンク。リンク先は `.workspace/.data-set/interlink-postlist.md` で実在を確かめる
- 画像はマーカーとプロンプトまで
- CRLF の記事は改行を保つ

## 報告

- `.workspace/codex/reports/2026-12-14-split-round2-<書き手>.md`（作った slug・字数、親の字数の前後、止めた箇所）。admin-lint を担当の全ファイルに通し、`pnpm run check:links` を通す。返答はパスと件数だけ
