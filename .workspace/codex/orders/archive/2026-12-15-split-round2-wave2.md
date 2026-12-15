# 指示書 2026-12-15 長文の分解 第2弾・第2波（親5本・子6本）

- 作業場所: `C:/Users/sasis/344blog/bouon-lab/.wt/bl-split2-wave2`（作業ツリー。ここだけを読み書きする）
- 常設部: `.workspace/codex/order-base.md`（最初に読む）。サイトパック `.workspace/harness/site-pack.md`、QFO の型 `.claude/skills/bouon-writing/references/qfo-writing-template.md`
- 計画（アウトライン）: `.workspace/codex/outlines/2026-12-14-long-article-split-round2.md` の §B-5・B-7・B-8・B-9・B-10。担当の親の節（表の「残す／既存へ送る／子」と子の表）のとおりに分ける。**ただし下の「担当」の表で作らないとした子は作らない**（司令の決定 2026-12-15。サジェストのない子は作らない）
- 入口の語の確認: `.workspace/harness/check/2026-12-14-split-round2-suggest.md`（本文字数の実測もここ）
- ユーザー方針（2026-12-14）: 入口を増やす基本形は長文の分解。要素ごとに子記事を作り、元記事には title とつながりの深い要素だけを残す

## 担当（書き手ごと）

| 書き手 | 親 | 作る子（入口の語） | 作らない（親に残す・既存へ送る） |
|---|---|---|---|
| W-e | `diy/sound-insulation-sheet-compare`（実測 6,895字） | なし | S1（口コミ）はサジェストなし。口コミは商品比較の親に残す（商品の記事に口コミを置く決まり）。6畳の試算は effect へ送り親は結果1表とリンク、FAQ の床・貼り方は既存へ送る |
| W-e | `diy/sound-insulation-sheet-effect` | E1 遮音シートを壁の一部だけ貼る（遮音シート 一部） | E2（音の来る面の確かめ方）はサジェストなし。親に残す。床・前後にやることは既存へ送る |
| W-f | `diy/room-tuning-basics`（実測 8,076字） | R1 6畳の定在波の計算（定在波 計算・6畳 定在波）、R2 音響拡散体（音響拡散体） | 測定アプリの節は既存へ（移す前に `bass-trap-installation-guide` と突き合わせ、足りない行だけ移す） |
| W-g | `soundproof-room/compact-booth-under-1-5-tatami`（実測 5,073字） | K1 配信・ゲーム用の防音室は何畳？（配信 防音室 広さ） | 落とし穴・新品中古レンタルは既存へ送る。親は1段落＋リンクに。圧迫感の加筆は、送り先に同じ答えがないときだけ |
| W-h | `creator/collab-streaming-soundproof-space` | C1 ポッドキャストの遠隔2人収録（ポッドキャスト 遠隔 収録）、C4 2人収録のマイク（ポッドキャスト マイク 2人） | C2（防音室に2人）・C3（リビング収録）はサジェストなし。親に短く残す（CO2・熱は既存へリンク）。事実は `.workspace/harness/check/2026-12-15-split2-wave2-podcast-facts.md` と knowledge のものだけ |

## 書き方

- 子の中身は、親の該当の要素を移して、子の入口の語に冒頭2文で答える形に組み直す。親の事実（数字・出典）はそのまま持っていく。**新しい数字・断定は knowledge にあるものだけ**。足りない事実は書かずに報告書の「止めた箇所」に
- 子は 2,500〜4,000字。slug は計画の仮 title から英小文字・ハイフンで作り、同じカテゴリに置く。frontmatter は `bouon-category` のひな形（date・lastmod 2026-12-15、image は付けない＝カバーは検収後に Codex）
- 親: 子にした要素は1段落＋子へのリンク（疑問の名前で）にし、title は変えない。lastmod 2026-12-15。親の FAQ で子と同じ問いは子へ送る1行に。既存へ送る節は、送り先に同じ答えがあることを確かめてから1段落＋リンクに縮める（答えがなければ送らず親に残し、報告書に書く）
- 内部リンク: 親→子、子→親、計画に書いた兄弟・既存へのリンク。リンク先は `.workspace/.data-set/interlink-postlist.md` で実在を確かめる
- 商品の子（C4）はカードを判断の直後に置き、`src/data/affiliates.ts` にある ID だけを使う（新しい ID は作らず、報告書に候補を書く）
- 画像はマーカーとプロンプトまで
- CRLF の記事は改行を保つ

## 報告

- `.workspace/codex/reports/2026-12-15-split-round2-<書き手>.md`（作った slug・字数、親の字数の前後、送った節と送り先、止めた箇所）。admin-lint を担当の全ファイルに通し、`pnpm run check:links` を通す。返答はパスと件数だけ
