# T-88 被リンク1本の記事に本文リンクを足し、4〜15位の4本を見直す

- 完了日: 2026-12-16
- 種別: 施策
- テーマ: 内部リンク, 被リンク0, 4〜15位
- 起票元: inbox:I-33（hq:H-54）

## 何をしたか

- 11/25 時点の10本を git（22693c9）から復元した。4本は今までの作業で2本以上（datacenter 2・singer 3・floor-underlay 4・home-theater 3）。残り6本のうち5本と、今の被リンクが0本だった3本に、リンク元13本から14本を足した
- 足した先: `outdoor-ac-unit-noise`（+2）・`privacy-pod-market-growth`（+2）・`soundproof-market-esg-trend`（+1）・`biophilic-acoustics`（+1）・`soundproof-culture-japan-vs-america`（+1）・`sound-insulation-sheet-compare`（0→3）・`new-build-karaoke-room`（0→2）・`new-build-piano-room-floor-selection`（0→2）
- 見送り: `owner-renovation-shibuya-shinjuku-vtuber-strategy`。「叫び声を完全遮断」「回収4〜5年」など出典のない断定が多く、読者を送る前に直すか決める（inbox I-85）
- 使われていない `.workspace/scripts/check-internal-links.mjs` を消した（I-34）

## 4〜15位の4本（GSC ページ単位、11/05〜12/01 → 12/03〜12/13）

| 記事 | 表示・順位 | 判断 |
|---|---|---|
| `diy/bass-trap-installation-guide` | 94・9.9位 → 57・9.8位 | 変えない。1日あたりの表示は増えている。12/15 に変更したばかり |
| `knowledge/mansion-instrument-practice-time-rules` | 155・6.0位 → 33・11.8位 | 変えない。12/02 の短縮（約4,070→2,600字、ギター・休日の見出しを統合）の後に下がったが、11日・33表示で判定には足りない。12/30 に測り、戻らなければ見出しを戻す |
| `diy/diy-vocal-soundproof-mask` | 106・8.2位 → 42・9.6位 | 変えない。12/06 に変更、ユーザーも更新不要と判断 |
| `soundproof-room/onetouch-soundproof-wall-review` | 57・11.4位 → 10・9.6位 | 変えない。12/13 に変更 |

## 使ったデータ・資料

- `hq/.local/access-data/bouon-lab/api/` の `*-t88-page-a`・`-b`・`*-t88-pq-a`・`-b`、`2026-12-16-internal-links/`

## 結果

測定は hq:H-93（12/30・2027-01-13）。

## 次に使える知見

- GSC の `page,query` は匿名の検索語が落ちる。記事の順位や表示で残す・消すを決めるときは、`--dims page` の数字を使う
