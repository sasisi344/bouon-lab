# T-43 で手つかずの30本の QFO 点検（2026-12-15）

点検と提案だけ。記事は変えていない。

## 使ったもの

- 決まり: `hq/.claude/skills/seo-qfo/SKILL.md` §1（順位帯）、`bouon-lab/.claude/skills/bouon-writing/references/qfo-writing-template.md`（記事の粒度）、KW 台帳 `.workspace/projects/kw-commit/ledger.md`・`groups.py`
- GSC page×query 3か月（2026-09-12〜12-11）: `hq/.local/access-data/bouon-lab/api/2026-12-14-entry-gap/gsc.csv`（# 付き URL を除く。サイト全体で 610行・表示 3,915）
- URL 検査（12/13）: `hq/.local/access-data/bouon-lab/api/2026-12-13-h82/combined/inspect.csv`
- 文字数: frontmatter・import・タグ・空白を除いた本文の文字数
- サジェスト: Google のサジェスト API はこの環境から取れなかった（スクリプトの通信が止まる）。WebSearch で上位を見たのは「キーボード 打鍵音」「電子ピアノ 打鍵音」「冷蔵庫 振動音 防振マット」「防音 補助金 2026」「福岡 防音 賃貸」「D値 dB 違い」の6語だけ。ほかの語の「サジェスト」欄は **未確認（推定）**。起票の前に hb-collect でサジェストを取り直す

## 全体の傾向

- 30本のうち、3か月の表示が2以上あるのは4本だけ（配信の苦情 16（うち13は `site:` の検索）、キーボード 2、浜松 2、名古屋 2）。**入口の点検というより、表示が出ていない記事の振り分け**になる
- 登録の状態: 登録済み 22本、**クロール済み・未登録 6本**（parenting-streamer・streaming-room-layout・diy-refrigeration・rental-price-index・bouon-setti-checkpoint・soundproof-room-large-size）、**noindex 2本**（global-soundproof-market-trends・child-rearing-soundproof-pillar。URL 検査の対象外）
- 台帳の受け皿になっているのは `rental-price-index-13cities-soundproof`（K-55「防音賃貸はなぜ高い」保留）の1本だけ。ほかの29本は台帳にない
- 古い語り手: 30本とも「私」が0回（T-43 の語り手リライト前のまま）。キーボードは「筆者」の三人称。title の煽り語は 【2026最新】（福岡・浜松・名古屋）、【2026年最新】…需要30倍の衝撃（market-research2025）、完全解説（ROI）、完全ガイド（child-rearing）、完全防音（渋谷・新宿）、「！」と【…学】（streaming-room-layout）。本文の「衝撃」は多くが用語の「床衝撃音」で、煽り語ではない
- 「下の階に響く振動」の4本（knowledge/structure-borne＝親、keyboard・electronic-piano・creator/gaming-floor-impact-noise-fix＝子）は、すでに親と子の形になっている。親が地図、子が楽器・機器ごとの問いという分担は保つ

## 判定の表

凡例: 判定 ①分解 ②作り直し ③title・冒頭だけ ④統合の候補 ⑤今は触らない。優先 1（先にやる）〜3。表示・順位は GSC 3か月の page 合計と最良のクエリ。

| # | 記事（src/content/ja/） | 本文字数 | 登録 | GSC 表示/クリック・最良のクエリ（順位） | 順位帯 | title が狙う2語・サジェスト | 台帳 | 食い合い | 古い言い回し | 判定 | 狙う語・問い・直す範囲 | 優先 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | business/global-soundproof-market-trends | 1,727 | noindex | 0/0 | — | 防音市場 世界（未確認） | なし | 「日本の防音市場」は `business/japan-soundproof-market-size`（63表示・24.9位）が受けている | 私なし | ⑤ | noindex のまま。市場の語は japan-soundproof-market-size が受け皿 | — |
| 2 | creator/cramped-booth-gaming-chair-health | 2,754 | 登録 | 0/0 | — | 防音室 椅子（未確認・小さいと推定） | なし | なし | 私なし、「!」 | ⑤ | 需要が見えない。防音室の内寸の記事からの内部リンクの受け皿として残す | — |
| 3 | creator/farmland-prefab-streaming-room-legal | 4,549 | 登録 | 1/0・農地にプレハブ小屋（27位） | 8〜30（1表示） | 農地 プレハブ（未確認。法規の問いは需要ありと推定） | なし | `soundproof-room/outdoor-detached-soundproof-room`（庭に防音室 1位・地下室 防音 5.1位）と「プレハブ」で近いが、こちらは農地の法規 | 私なし | ② | 狙う語「農地 プレハブ」。問い「農地にプレハブは置ける？（農地転用・建築確認）」に冒頭で答え、配信部屋は用途の1つに下げる。title・リード・最初の H2。表示1なので小さく試す | 3 |
| 4 | creator/game-streamer-sound-types | 3,582 | 登録 | 0/0 | — | ゲーム実況 騒音（未確認） | K-45 の周辺 | `creator/streamer-noise-quick-fix`（賃貸 防音 対策 ゲーム 19.7位・ゲーム配信 防音 27位）と同じ「ゲーム配信の騒音対策」 | 私なし | ④ | 統合先 `creator/streamer-noise-quick-fix`。「音の種類で振り分ける早見表」を quick-fix の最初の H2 に移し、本記事は 301。quick-fix は 8〜30位なので、移したあと「ゲーム配信 防音」の問いに冒頭で答える形にする | 3 |
| 5 | creator/one-room-streaming-soundproof | 3,971 | 登録 | 1/0・ワンルーム 騒音（30位） | 8〜30（1表示） | ワンルーム 配信 防音（未確認） | K-45（受け皿は comprehensive-guide 75.5位、T-111 の分解候補） | `creator/streamer-soundproof-room-comprehensive-guide` の「ワンルームから防音室まで」と重なる | 私なし、「ハック」「壁ドン」 | ② | 狙う語「配信 防音 賃貸／ワンルーム」。T-111 で総合ガイドを分けるときの子「ワンルームで配信すると隣に聞こえる？」としてこの URL を使う（新規にしない）。全体を作り直し、K-45 の受け皿を移す | 2 |
| 6 | creator/parenting-streamer-soundproof | 3,715 | **未登録**（9/16 クロール） | 0/0 | — | 同居 配信（未確認） | K-38 の周辺 | `creator/microphone-echo-background-noise`（生活音を拾わない）と一部重なる | 私なし | ② | 狙う語「家族 配信 声」「同居 配信」。問い「家族と住む家で配信すると、どこまで聞こえる？」。T-111 の子の候補。生活音の設定は K-38 の記事へ送り、本記事は家族への声漏れに絞る。全体 | 3 |
| 7 | creator/soundproof-booth-cable-management | 4,566 | 登録 | 0/0 | — | 防音室 配線（未確認・小さいと推定） | K-53 の周辺（受け皿 `soundproof-room/wifi-connection-guide`） | K-53 と電源の節が重なる | 私なし、「！」 | ⑤ | 需要が見えない。K-53 の受け皿から内部リンクで受ける | — |
| 8 | creator/soundproof-booth-food-odor-management | 2,512 | 登録 | 0/0 | — | 防音室 匂い（未確認） | K-54 の周辺（受け皿 `proofroom-humidity-airconditionlist`） | 換気の節が K-54 と重なる | 私なし | ⑤ | 需要が見えない。K-54 の outlines/C03 を作るときに統合を考える | — |
| 9 | creator/streamer-noise-complaint-response | 2,272 | 登録 | 16/1（13は `site:` の検索）・配信者 営業妨害 対策（24位）・隣人 配信者 うるさい（63位、1クリック） | 8〜30（実質3表示） | 配信 苦情（未確認） | K-24 の周辺 | `knowledge/noise-complaint-legal-precedent-manual`（苦情を言われたら）と「言われた側」の問いが重なる | 私なし | ② | 狙う語「配信 苦情」「配信者 うるさい」。問い「配信の声で苦情が来たら、まず何をする？」。言われた側の一般論は legal-precedent へ送り、配信者に固有の手（配信時間・マイク・声の向き）に絞る。冒頭と H2 | 3 |
| 10 | creator/streaming-room-layout-guide | 2,024 | **未登録**（9/21 クロール） | 1/0・配信室（38位） | 31+ | 配信部屋 レイアウト（未確認） | K-46・K-49 の周辺 | `creator/streamer-rental-selection-guide`（これも未登録）・`creator/vr-play-area-size` と部屋の話が近い | title「【配信部屋のレイアウト学】」「！」、本文「徹底的に」 | ② | 狙う語「配信部屋 レイアウト」。問い「狭い部屋で配信するとき、机・カメラ・防音の置き場はどう決める？」。本文が短く未登録なので、全体を作り直して title の煽りを外す | 2 |
| 11 | creator/young-streamer-smartphone-monetization-roadmap | 4,767 | 登録 | 0/0 | — | スマホ 配信 収益化（防音から外れる） | なし | なし | 私なし | ⑤ | 収益化の問いは防音Lab の柱の外。需要があっても上位は配信の専門サイト | — |
| 12 | diy/diy-refrigeration-noise-reduction | 2,702 | **未登録**（9/25 クロール） | 0/0 | — | 冷蔵庫 振動（WebSearch: 上位はマイナビおすすめ・ランク王・アシストなどの「冷蔵庫マット」比較。需要あり） | なし（台帳に家電の振動の行がない） | なし | 私なし | ② | 狙う語「冷蔵庫 振動音」「冷蔵庫 防振マット」。問い「冷蔵庫のブーン音が床に響くとき、マットで止まる？」。上位は床保護の PVC マットと防振マットを混ぜて並べているので、「床保護用では振動は減らない・防振ゴムを選ぶ」の判断を冒頭に出す。全体を作り直して登録を取る。台帳に行を足す | 1 |
| 13 | diy/electronic-piano-key-noise-vibration | 5,207 | 登録（12/08） | 0/0 | — | 電子ピアノ 打鍵音（WebSearch: 上位は島村楽器の店舗記事と遮音カーペット CPT100M・防振パッド EML-BP01。需要あり） | K-20（ピアノの防音）の周辺。受け皿は `money/piano-soundproof-mortgage-tax-guide`（11.0位） | 親 `knowledge/structure-borne-noise-tapping-striking` と「気にしていたら練習できない」「確かめる」の H2 が同じ | 私なし | ② | 狙う語「電子ピアノ 打鍵音」「電子ピアノ 防音マット」。問い「電子ピアノの打鍵音は、マットで下の階に響かなくなる？」。上位の店舗記事は製品の紹介どまりなので、マットで効く範囲と効かない範囲（重いペダル）を冒頭で答える。親と同じ H2（判例・確かめ方）は親へ寄せて短くし、K-20 の受け皿に足す。冒頭と H2 構成 | 2 |
| 14 | diy/keyboard-typing-noise-vibration | **6,619** | 登録 | 2/0・キーボード カタカタ音（9位）・メカニカルキーボード うるさい 静かにする方法（30位） | 8〜30 | キーボード 打鍵音（WebSearch: 上位は文春・Corsair・島村楽器。下の階への振動に答える記事が少ない） | なし | 親 structure-borne と仕組みの H2 が重なる | 「筆者」の三人称（私なし）、「完全に」 | ① | 6000字超で問いが3つ以上ある。親「キーボードの打鍵音が下の階に響くとき（効く順）」に残し、子を3本: ①「メカニカルキーボードを静かにする方法（Oリング・静音軸）」②「キーボードマットはフェルトとゴムのどちら？」③「静音キーボードに替えれば苦情はなくなる？」。FAQ の問いがそのまま子になる。語り手は「筆者」→「私」へ。子どうし・親・structure-borne と相互リンク | 1 |
| 15 | knowledge/d-value-truth-and-myths | 4,385 | 登録 | 0/0 | — | D値 dB（WebSearch: 上位は島村楽器・ヤマハのカタログ。「D値の差＝内外の dB の差」を答えている） | K-22（遮音の知識。足りる） | `soundproof-room/bouon-dchiseinou-meyasu`（「D値」とは？）・`knowledge/d-value-vs-rw-value-confusion` と同じ問い。3本とも表示0 | 私なし、内部リンクの文に「完全比較」 | ④ | 統合先 `soundproof-room/bouon-dchiseinou-meyasu`。「dB との違い」「カタログ値の落とし穴（周波数ごとの差）」を統合先の H2 に移し、本記事は 301。Rw との違いは d-value-vs-rw に残す | 2 |
| 16 | knowledge/future-ssi-silent-speech-interface-revolution | 4,024 | 登録 | 0/0 | — | 無声音声（防音の需要と外れる） | なし | なし | 私なし | ⑤ | 技術の読み物で、防音の検索から入る問いがない | — |
| 17 | knowledge/soundproof-culture-japan-vs-america | 2,818 | 登録 | 0/0 | — | HOA 騒音（日本語の需要は小さいと推定） | K-19 の周辺 | `knowledge/mansion-instrument-practice-time-rules`（K-19、93表示 5.4位）と管理規約の話が近いが、比較の読み物なので食い合いは出ていない | 私なし | ⑤ | 需要が見えない。K-19 の記事から補足として内部リンク | — |
| 18 | knowledge/structure-borne-noise-tapping-striking | 4,665 | 登録（12/10） | 0/0 | — | 固体伝搬音（用語の検索は小さいと推定） | なし | 子（キーボード・電子ピアノ・台パン）の親。重なりは親子の想定内 | 私なし | ⑤ | 親の地図として残す。#14 の分解と #13 の作り直しのあとに、子へのリンクの文だけ直す（それぞれの作業に含める） | — |
| 19 | local/fukuoka-soundproof-rental-guide | **6,522** | 登録 | 1/1・福岡市内だと？（6位） | 1〜7（1表示） | 福岡 防音 賃貸（WebSearch: 上位は instabase の時間貸し・島村楽器ももち店。賃貸の相場の記事が上位にない） | K-18（防音 賃貸 探し方・地域） | `local/kumamoto-soundproof-rental-guide-selection` が「福岡まで広げる」で送ってくる（兄弟として正常） | title【2026最新】、【2025年誕生】、description「ここ！」 | ① | 6000字超で問いが3つ。親「福岡の防音賃貸の探し方と相場（天神・博多・西新）」、子を2本: ①「マーリエ（福岡の全戸防音マンション）はどんな物件？」（物件名の検索を受ける）②「福岡で防音賃貸が少ないのはなぜ？見つからないときの代わり（防音室付き・時間貸し）」。title の煽りを外す。他地域ガイドの型（kumamoto などの -selection）に合わせる | 2 |
| 20 | local/hamamatsu-soundproof-rental-guide | 3,926 | 登録 | 2/0・浜松市 防音 物件（8.5位） | 8〜30 | 浜松 防音 賃貸（未確認） | K-18 | なし | title【2026最新】、「専門家に相談」 | ② | 狙う語「浜松 防音 物件／賃貸」。問い「浜松で楽器を弾ける賃貸はどう探す？」。8位台で表示が出ているので、冒頭の答えを「探し方と相場」に寄せて作り直し、title の煽りを外す | 3 |
| 21 | local/nagoya-soundproof-rental-guide | 4,178 | 登録 | 2/0・賃貸 防音 名古屋（50位）・ロータリーマンション栄 防音（77位） | 31+ | 名古屋 防音 賃貸（未確認） | K-18 | なし | title【2026最新】、description「ここ！」 | ⑤ | 31位以下で今は対象外。#19・#20 の結果を見てから、同じ型で直す | — |
| 22 | money/owner-renovation-roi-simulation-tool | 3,761 | 登録 | 0/0 | — | 防音 リノベ 収益（オーナー向けで小さいと推定） | なし | `soundproof-rental/owner-renovation-*` の2本と読者が同じ | title「完全解説」 | ⑤ | 需要が見えない。煽り語は、オーナー向け3本をまとめて見直すときに外す | — |
| 23 | money/soundproof-subsidy-news-2025 | 3,166 | 登録 | 0/0 | — | 防音 補助金（WebSearch: 上位は環境省の先進的窓リノベ2026・補助金ポータル。防音室本体は対象外） | なし | `money/soundproof-subsidy-check-guide`（空港・基地・道路の地域の調べ方。5表示）と「防音の補助金」で近い。こちらは断熱改修の補助、あちらは地域の騒音対策の助成で分かれる | 私なし、「専門家に相談」 | ② | 狙う語「防音 補助金」「防音工事 補助金」。title が「防音室の補助金」なのに中身は窓の断熱の補助で、答えがずれている。問い「防音の工事に補助金は使える？（断熱改修の窓・地域の騒音対策助成）」に冒頭で答え、地域の助成は check-guide へ送る。先進的窓リノベ2026は年内・予算到達で締め切りなので、2027年度の発表を待って全体を作り直す（slug の 2025 は変えない） | 2 |
| 24 | soundproof-rental/bouonrental-market-research2025 | 2,331 | 登録 | 0/0 | — | 防音賃貸 家賃（未確認） | K-18・K-55 の周辺 | 「防音賃貸の家賃相場」の記事が4本ある: `soundproof-rental-cost-performance-guide`（家賃相場は？。**未登録**、ただし 防音室 コスト 2位など12表示）・`bouon-rental-market-guide`（0表示）・`rental-price-index-13cities-soundproof`（#28）・本記事 | title「【2026年最新】」「需要30倍の衝撃」、description「徹底レポート」 | ④ | 統合先 `soundproof-rental/soundproof-rental-cost-performance-guide`（「家賃相場は？」に答える1本へ）。本記事のエリアとトレンドの節を移して 301。統合先が未登録なので、統合と同時に登録の申請 | 2 |
| 25 | soundproof-rental/child-rearing-soundproof-pillar | 2,624 | noindex | 0/0 | — | 子育て 防音（未確認） | K-33 の周辺 | — | title「完全ガイド」、「！」 | ⑤ | noindex のまま。検索の入口にしていない | — |
| 26 | soundproof-rental/guitar-apartment-practice-guide | 3,056 | 登録 | 1/0・エレキギター 生音 アパート（68位） | 31+ | ギター 賃貸（未確認） | K-19 の周辺 | 「マンション ギター 何時 まで」は `knowledge/mansion-instrument-practice-time-rules` が 22表示・10.4位で受けている（本記事は出ていない） | 私なし、「完全に」 | ⑤ | 31位以下で今は対象外。ギターの時間の問いは K-19 の記事が受けているので、本記事は生音の対策の子として内部リンクで送る | — |
| 27 | soundproof-rental/owner-renovation-shibuya-shinjuku-vtuber-strategy | 2,181 | 登録 | 1/0・vtuber 防音 対策（26位） | 8〜30（1表示） | vtuber 防音（配信者の語で、オーナー向けの記事と読者が違う） | K-45 の周辺 | 「vtuber 防音 対策」は配信者の問いで、T-111 の総合ガイドの分解で受けるもの | description「完全防音」、H2「完全防音 + 10Gbps」 | ⑤ | 来た1表示は読者違い。この記事を配信者向けに変えず、T-111 の子でこの語を受ける | — |
| 28 | soundproof-rental/rental-price-index-13cities-soundproof | 2,416 | **未登録**（9/1 クロール） | 0/0 | — | 防音賃貸 高い（未確認） | **K-55**（防音賃貸はなぜ高い。保留、outlines C06・C07） | #24 の4本と「家賃相場」で重なる | 私なし | ② | 狙う語「防音賃貸 高い」「防音賃貸 なぜ高い」。問いを「家賃相場はいくら」から「防音賃貸はなぜ高い？（家賃の差がつく条件）」へ変え、相場の数字は cost-performance-guide へ送る。outlines C06 を使って全体を作り直し、登録を取る | 2 |
| 29 | soundproof-room/bouon-setti-checkpoint | 2,446 | **未登録**（9/26 クロール） | 0/0 | — | 防音室 搬入（未確認） | K-04 の周辺（受け皿の候補は `apartment-weight-limit-500kg`） | 重さの節が `soundproof-rental/apartment-weight-limit-500kg`（マンションに置ける？床の耐荷重）と重なる | title「デッドライン」 | ② | 狙う語「防音室 搬入」「防音室 設置 注意」。問い「防音室は家に入る？搬入経路と組み立ての広さの測り方」に絞り、重さは 500kg の記事へ送る。全体を作り直し、登録を取る | 2 |
| 30 | soundproof-room/soundproof-room-large-size | 1,291 | **未登録**（12/12 クロール） | 0/0 | — | 防音室 2畳（未確認。価格の語「防音室 2畳 価格」は K-01 の周辺） | K-01（防音室 価格）の周辺 | 兄弟 `soundproof-room/compact-booth-under-1-5-tatami`（0.5〜1.5畳。「防音室 0.8畳」24位）と広さで分担できる | 私なし | ② | 狙う語「防音室 2畳」「防音室 3畳」。問い「2畳以上の防音室で何ができる？価格と置ける家の条件」。本文が1,291字で薄く未登録なので、compact-booth の対になる形で全体を作り直す（グランドピアノ・声楽・ドラムの必要な広さ、価格帯、床の重さ） | 1 |

## 判定ごとの本数

| 判定 | 本数 | 記事 |
|---|---|---|
| ① 分解 | 2 | #14 keyboard-typing-noise-vibration、#19 fukuoka-soundproof-rental-guide |
| ② 作り直し | 12 | #3 farmland、#5 one-room、#6 parenting（未登録）、#9 streamer-noise-complaint、#10 streaming-room-layout（未登録）、#12 diy-refrigeration（未登録）、#13 electronic-piano、#20 hamamatsu、#23 subsidy-news、#28 rental-price-index（未登録）、#29 bouon-setti-checkpoint（未登録）、#30 soundproof-room-large-size（未登録） |
| ③ title・冒頭だけ | 0 | 1〜7位で表示のある記事がない（福岡の6位は1表示で、①が先） |
| ④ 統合の候補 | 3 | #4 game-streamer-sound-types→streamer-noise-quick-fix、#15 d-value-truth-and-myths→bouon-dchiseinou-meyasu、#24 bouonrental-market-research2025→soundproof-rental-cost-performance-guide |
| ⑤ 今は触らない | 13 | #1・#2・#7・#8・#11・#16・#17・#18・#21・#22・#25・#26・#27 |

## 優先1

1. `diy/keyboard-typing-noise-vibration`（①分解。6,619字。親＋子3本。「筆者」→「私」）
2. `diy/diy-refrigeration-noise-reduction`（②作り直し。未登録。「冷蔵庫 振動音／防振マット」に需要あり、上位は床保護マットと防振を混ぜている）
3. `soundproof-room/soundproof-room-large-size`（②作り直し。未登録・1,291字。compact-booth と対の「防音室 2畳・3畳」）

## 起票の前に確かめること

- サジェストを hb-collect で取り直す（この点検では6語しか見ていない）。特に #3・#5・#10・#20・#28・#29・#30 の狙う語
- 未登録の6本は、作り直しのあと URL 検査で登録を申請する。#24 の統合先 `soundproof-rental-cost-performance-guide` と、#10 に近い `creator/streamer-rental-selection-guide` も未登録
- ④の3本は 301 を伴うので、統合先と移す節を司令が決めてから
- #23 の補助金は、2027年度の先進的窓リノベ（または後継）の発表を見てから。今書くと締め切り後の情報になる
- 台帳に足す行の候補: 冷蔵庫・家電の振動（#12）、防音室の広さ 2畳以上（#30）、防音室の搬入（#29）
