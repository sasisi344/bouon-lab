# T-111 長文記事の分解と再構築の計画（2026-12-10、CC）

ユーザー決定（2026-12-10）: QFO の課題は「1つのクエリに対して読者の入口を広げる」こと。**まず既存の長すぎる記事を問いごとに分解して再構築する**。効果測定は公開から14日後に固定、リライトは随時（hq `seo/qfo/schedule.md` の冒頭）。書き方は `qfo-writing-template.md`「記事の粒度」。

1本目（音大生の物件探し → シェアハウス4本）は済み（`2026-12-10-T-111-share-house-split4.md`）。残り20本（`2026-12-10-未起票-long-article-split-music-student.md` §0）を、H2 が別々の検索の入口（別の問い）になっているかで分けた。

## 判定の基準

- **分ける**: H2 のうち2つ以上が、それだけで検索される別の問い（症状・場面・商品名・「〜はある？」など）になっている。子は1つの問いに答え、親は地図にする
- **縮める**: 問いは1つだが、表・試算・事例が長い。分けずに、ほかの記事と重なる節を移す・短くする
- **そのまま**: 1つの問いの手順・比較として一続きで読む記事（分けると途中で答えが切れる）

## 順番（分ける）

| 順 | 記事（字数） | 分ける問い（子の候補） | 親に残す問い |
|---|---|---|---|
| 1 | soundproof-room/ear-pressure-tinnitus-dizziness（7,297） | 防音室で耳が詰まる／防音室で耳鳴り／防音室は酸欠になる？（換気・寝るとき） | 防音室で体調が悪くなる原因の切り分け（地図） |
| 2 | soundproof-room/notice-outside-sounds-in-booth（7,807） | 防音室でインターホンに気づく方法／防音室で赤ちゃんの泣き声に気づく／防音室で地震・火災に気づける？ | 防音室で外の音が聞こえないときの対策（地図） |
| 3 | diy/soundproof-curtain-effect（8,541） | ニトリの防音カーテンの効果は？／防音カーテンの効果がない原因 | 防音カーテンの効果（効く音・効かない音） |
| 4 | soundproof-room/yamaha-soundproof-room-price（8,048） | ヤマハ防音室の中古・レンタル／ヤマハとカワイの防音室の比較／ヤマハ防音室の口コミ | ヤマハ防音室の価格 |
| 5 | knowledge/floor-soundproof-rating（10,011） | 下の階から苦情が来たときに床の等級をどう使う？（騒音記事群へ寄せる） | 床の防音等級 L-45 の読み方 |
| 6 | creator/streamer-soundproof-room-comprehensive-guide（6,477） | ASMR 配信の防音／配信者の防音室は経費にできる？ | 配信者の防音環境の段階（地図） |
| 7 | soundproof-rental/noise-complaint-letter-template（6,626） | 騒音の張り紙の例文／匿名で苦情の手紙を出してよい？ | 騒音苦情の手紙の例文 |
| 8 | creator/streamer-rental-selection-guide（6,922） | 配信者の賃貸の契約・交渉（既存の防音賃貸の記事と重なる節は移す） | 配信者向け賃貸の選び方 |

## 縮める（分けない）

- money/soundproof-reform-cost-by-tatami・soundproof-rental/soundproof-rental-cost-performance-guide・business/shared-streaming-studio-growth-pricing-utilization: 問いは1つ（費用・相場）。エリア別のスポット解説や市場予測など、ほかの記事と重なる節を短くする
- money/soundproof-subsidy-check-guide: 「補助金の全体整理」の記事と重なる節を移す

## そのまま

diy/room-tuning-basics・diy/sound-insulation-sheet-compare・diy/sound-insulation-sheet-effect・soundproof-room/compact-booth-under-1-5-tatami・creator/collab-streaming-soundproof-space・soundproof-room/home-theater-soundproof-room・soundproof-room/buy-home-with-soundproof-room・soundproof-room/door-window-weak-points（1つの問いの手順・比較として一続き。データが付いて2つ以上の問いが見えたら、この表から「分ける」に移す）

## 1本ごとの流れ

1. 集める係: 子の候補の問いごとのサジェストと検索上位の title、GSC（あれば）、自サイトで同じ問いに答えている記事（カニバリの確認）
2. CC: 子を決め、親（地図）と子のアウトライン・相互リンク表を確定。事実は knowledge から（足りなければ調べる係）。数字が複数の記事にまたがるときは正本（`knowledge/data/*-canon.md` の形）を作る
3. 書く係: 親の作り直しと子の執筆。CC が検収 → 公開。カバーは Codex
4. HQ: 公開から14日後に測る
