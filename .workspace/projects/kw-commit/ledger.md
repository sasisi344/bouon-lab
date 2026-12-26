# KW 台帳（防音Lab の入口の正本）

運用は同じフォルダの `README.md`。数字は 2026-11-30 に `build.py` で数えた値（GSC・Bing は 2026-08-22〜11-21 の3か月）。

- 語数 = サジェスト・分類済みクエリの中で、その行の正規表現に当たった語の数（需要の幅。量ではない）
- 受け皿（順位）= GSC でその語群の表示がいちばん多い記事と、その中の最高順位。空欄は表示なし
- 判定: `足りる`（受け皿が20位以内）／`加筆`／`リライト`／`新規`／`点検`（記事はあるのに表示がない。原因を hb-audit で見る）／`保留`／`受けない`

## 防音（部屋・住まい）

| ID | 意図（メインKW） | サブKW | 語数 | GSC 表示/クリック | Bing 表示/クリック | 受け皿（順位） | 判定 | 次の手 | タスク |
|---|---|---|---|---|---|---|---|---|---|
| K-01 | 防音室 価格 | ヤマハ・kanade・ユニット・プレハブ・レンタル | 24 | 33/1 | 61/8 | `money/soundproof-room-moving`（18.7）。本来の受け皿は `money/soundproof-room-price-market` | 保留 | 価格相場は 11/28 改稿を 12/11 に読まれた。ヤマハは T-71 N3。H-78（12/24）で着地を見る（T-104 点検 12/13: hq `seo/analysis/2026-12-13-bouon-lab-t104-no-impression-groups.md`） | T-71・H-78 |
| K-02 | 防音室 おすすめ | 比較・メーカー・用途別 | 3 | 18/0 | 7/0 | `housing-builder-soundproof-comparison`（43.4）。本来は `soundproof-room/bouon-osusume-hikaku` | 保留 | 本来の受け皿は `assembly-type-comparison`（bouon-osusume-hikaku は「防音室とは」）。12/02 改稿の着地を H-79（T-104 点検 12/13: hq `seo/analysis/2026-12-13-bouon-lab-t104-no-impression-groups.md`） | H-79 |
| K-03 | 防音室 自作・DIY | 段ボール・費用・失敗 | 1 | 22/0 | 31/6 | `diy/soundproof-room-diy-how-to` | 公開済み | 12/26 公開。クローゼットは `diy/closet-diy-soundproof-room`（12/25 書き直し）、費用は `diy/soundproof-room-diy-cost` | I-90 |
| K-04 | 防音室を賃貸に置く | 床の耐荷重・原状回復 | 32 | 1/0 | 43/10 | `diy/closet-diy-soundproof-room`（18.0） | 保留 | 受け皿の候補は `apartment-weight-limit-500kg`。m11 で表示を見てから | — |
| K-05 | 防音室 結露・換気 | d-room・暑い | 2 | 0/0 | 7/1 | — | 保留 | `proofroom-humidity-airconditionlist` で受ける | — |
| K-06 | 防音 リフォーム 費用 | 部位別・マンション・トイレ | 15 | 51/1 | 3/0 | `money/custom-home-soundproof-price-guide`（2.6） | 新規 | 部位別の費用は T-72。トレンド 12/22（`daily-post-2026-11/suggest/google-trends-2026-12-22/`）: 「防音 工事」人気度21（候補で最大）・「防音 工事 費用」+50%・「マンション 防音 工事」+50%・「防音 室 リフォーム」+30%。部位別の費用（T-72）を先に進める根拠 | T-72 |
| K-07 | 防音工事 種類 | 工事の種類と頼み先 | 0 | 52/0 | 0/0 | `soundproof-room/construction-types-cost-comparison`（48.1） | 保留 | 10/24 から表示0（登録あり）。12/02 改稿の結果を H-79（12/28）、0のままなら hb-audit（T-104 点検 12/13: hq `seo/analysis/2026-12-13-bouon-lab-t104-no-impression-groups.md`） | H-79 |
| K-08 | 注文住宅 防音（ハウスメーカー） | 大和ハウス・間取り・書斎 | 3 | 333/0 | 6/2 | `daiwa-house-jiyuku-soundproof-review`（5.0） | リライト | 比較は 12/07 に依頼先選びへ統合（T-87 完了）。新規候補は hq の候補表 | T-87 |
| K-09 | 壁 防音（賃貸・DIY） | シート・パネル・後付け・ニトリ | 37 | 0/0 | 1/0 | — | 新規 | 賃貸の壁のシート・パネルは T-72。トレンド 12/22（`daily-post-2026-11/suggest/google-trends-2026-12-22/`）: 「防音 パネル」人気度17（新規の候補で最大）・「防音 ボード」8・「ワンタッチ 防音 壁」+80%。T-72 の3本のうち壁のシート・パネルを最初に書く | T-72 |
| K-10 | 遮音シート | 貼り方・効果・床・メーカー | 410 | 0/0 | 6/1 | — （記事4本） | 保留 | 新規3本は11月公開で登録済み、待つ。重さの記事（未登録）は effect と重なるので T-117（T-104 点検 12/13: hq `seo/analysis/2026-12-13-bouon-lab-t104-no-impression-groups.md`） | T-117・H-79 |
| K-11 | 吸音材 | おすすめ・貼り方・天井・違い | 504 | 2/0 | 34/11 | — （記事4本） | 加筆 | おすすめは 15.6位で伸びている。違いの記事の title を T-116、LED パネル（未登録）は T-117（T-104 点検 12/13: hq `seo/analysis/2026-12-13-bouon-lab-t104-no-impression-groups.md`） | T-116・T-117 |
| K-12 | ワンタッチ防音壁 | 評判・効果 | 1 | 193/12 | 8/0 | `onetouch-soundproof-wall-review`（10.3） | 足りる | — | — |
| K-13 | 床 防音（マット・下の階） | マット・等級・賃貸・ニトリ | 79 | 0/0 | 11/3 | `diy/floor-soundproof-mat`（11/27 公開） | 新規（済） | 効果測定。トレンド 12/22（`daily-post-2026-11/suggest/google-trends-2026-12-22/`）: 「防音 床」「床 防音」人気度14・「防音 マット 床」5 は既存で受ける。ラグ・スリッパは K-75、フローリングは K-74 | T-98 |
| K-14 | 内窓 防音 | 効果・ガラス・DIY・ランキング | 42 | 2/0 | 9/1 | `diy/diy-internal-window-road-noise-reduction`・`soundproof-room/shanon-vs-bouon-window` | 公開＋次を調査 | 窓DIYハブと窓隙間テープ・ポリカ内窓DIYを 12/10 公開。防音シートと着脱式ボードを調べる。トレンド 12/22（`daily-post-2026-11/suggest/google-trends-2026-12-22/`）: トピック「二重窓」+20%。既存で受ける | T-99・T-112・T-113・T-115 |
| K-15 | ドア 防音（隙間・引き戸） | 隙間テープ・シート・100均・引き戸 | 301 | 0/0 | 0/0 | `diy/door-soundproof`・`soundproof-room/interior-soundproof-door-replacement` | 公開＋次を調査 | 既存ハブ、隙間対策2本、交換ハブと子5本を 12/10 公開。既設の純正パッキンと戸当たりの交換を調べる。T-104 点検 12/13: `diy/door-soundproof` は登録済みで表示が出始め、防音室のドアとの食い合いなし。H-79 で再確認。トレンド 12/22（`daily-post-2026-11/suggest/google-trends-2026-12-22/`）: 「隙間 テープ 防音」+30%・「ドア 隙間 防音」・「引き戸 防音」+20%。既存で受ける | T-104・T-112・T-114・H-79 |
| K-16 | 換気口 防音 | サイレンサー・カバー・100均 | 40 | 0/0 | 0/0 | `diy/vent-soundproofing`（2026-12-23 作成） | 新規（済） | トレンド 12/22（`daily-post-2026-11/suggest/google-trends-2026-12-22/`）: 「換気 口 防音」+50%。T-106 の3本のうちこれを先にする根拠。サイレンサー・カバー・100均・賃貸の確認を1本で受ける。測定は公開14日後 | T-106 |
| K-17 | 防音カーテン | 効果・最強・ニトリ | 158 | 1/1 | 0/0 | `diy/soundproof-curtain-recommend`（2.0） | 足りる | —。トレンド 12/22（`daily-post-2026-11/suggest/google-trends-2026-12-22/`）: 「防音 カーテン 効果 ない」+30%・「遮音 カーテン」。既存の4本で受ける | — |
| K-18 | 防音 賃貸（探し方・地域） | 東京・大阪・安い・探し方 | 125 | 18/2 | 73/21 | 地域の記事ほか | 加筆 | ラシクラスの評判（T-92）、統合（T-57） | T-92・T-57 |
| K-19 | マンション 楽器 何時まで | 時間帯・管理規約 | 0 | 166/3 | 3/0 | `knowledge/mansion-instrument-practice-time-rules`（6.5） | 足りる | クリックが少ない。title だけ月次で見る | — |
| K-20 | ピアノの防音 | マット・背面・防音室・住宅ローン | 8 | 75/0 | 14/0 | `money/piano-soundproof-mortgage-tax-guide`（11.0） | 新規 | マット・背面は T-72。トレンド 12/22（`daily-post-2026-11/suggest/google-trends-2026-12-22/`）: 「ピアノ 防音 パネル」+20%（人気度1） | T-72 |
| K-21 | ルームチューニング・ベーストラップ | 自作・低音・定在波 | 9 | 178/10 | 30/8 | `diy/bass-trap-installation-guide`（4.0） | 足りる | — | — |
| K-22 | 遮音の知識（dB・質量則・等級） | コインシデンス・透過損失・D値・T等級 | 21 | 9/0 | 156/48 | knowledge の各記事（4.0） | 足りる | データ記事は T-73、数値の不揃いは T-96 | T-73・T-96 |
| K-51 | 防音室とは（仕組み・種類） | 無響室との違い | — | 70（旧 article-ideas B10） | — | 「防音室の仕組み」1.0位のページ | 保留 | 1位のページを特定して加筆（旧 T-68） | T-68 |
| K-52 | 防音室を体験できる場所 | 島村楽器・ヤマハ | — | 0 | — | `soundproof-room/yamaha-kawai-showroom` | 公開済み | 12/26 に書き直し。島村楽器の詳しい話は `shimamura-music-soundproof-room-guide` | — |
| K-53 | 防音室の電源・照明・コンセント | LAN | — | 9 | — | `soundproof-room/wifi-connection-guide` | 保留 | `outlines/C02-*` | — |
| K-54 | 防音室の虫・湿気・手入れ | | — | 0 | — | `proofroom-humidity-airconditionlist` | 保留 | `outlines/C03-*` | — |
| K-55 | 防音賃貸はなぜ高い | ペット可×防音賃貸 | — | 0 | — | `rental-price-index-13cities-soundproof` | 保留 | `outlines/C06-*`・`C07-*` | — |
| K-63 | 遮音シートを壁の一部だけ貼る | 一部・部分貼り | 1 | — | — | `diy/sound-insulation-sheet-partial-coverage` | 足りる | サジェスト 2026-12-14（`.workspace/harness/check/2026-12-14-split-round2-suggest.md`）。長文の分解 第2弾・第2波で 2026-12-15 公開（親 `sound-insulation-sheet-effect`） | T-111 |
| K-64 | 定在波の計算（6畳） | 定在波 計算・6畳 定在波 | 2 | — | — | `diy/room-standing-wave-calculation` | 足りる | サジェスト 2026-12-14（`.workspace/harness/check/2026-12-14-split-round2-suggest.md`）。長文の分解 第2弾・第2波で 2026-12-15 公開（親 `room-tuning-basics`。K-21 の「定在波」を分けた。「ベース トラップ」は K-21 のまま） | T-111 |
| K-65 | 音響拡散体・吸音しすぎ | 音響拡散体 オトノハ・音響パネル | 1 | — | — | `diy/room-acoustic-diffuser-over-absorption` | 足りる | サジェスト 2026-12-14（`.workspace/harness/check/2026-12-14-split-round2-suggest.md`）。長文の分解 第2弾・第2波で 2026-12-15 公開（親 `room-tuning-basics`） | T-111 |
| K-66 | 配信・ゲーム用の防音室の広さ | 配信 防音室 広さ・防音室 0.8畳 | 2 | — | — | `soundproof-room/streaming-gaming-booth-size` | 足りる | サジェスト 2026-12-14（`.workspace/harness/check/2026-12-14-split-round2-suggest.md`）。長文の分解 第2弾・第2波で 2026-12-15 公開（親 `compact-booth-under-1-5-tatami`。「防音室 0.8畳」は親のまま） | T-111 |
| K-69 | ミュージション うるさい（評判・口コミ） | ミュージション 評判・ミュージション 口コミ | 3 | 6/2（親 `musision-comprehensive-guide` 18.0位、2026-09-12〜12-11） | — | `soundproof-rental/musision-noise-reviews` | 足りる | サジェスト 2026-12-15: 「うるさい」「音漏れ」は出ず、「評判」「口コミ」は単独で出る。QFO の子（親 `musision-comprehensive-guide` の評判の H2 から1文でリンク）。公式の遮音性能の読み方・ラシクラスとの比べ方・向く使い方・口コミの良い点と悪い点。2026-12-15 作成（未公開） | T-124 |
| K-70 | 100均 防音ブース（簡易的な防音ブースは作れる？） | 防音ボックス 自作 100均・簡易防音ブース 自作・防音ボックス 小型／卓上 | 6 | 6/0（「防音ボックス自作 100均」親 `diy-substitute-materials-daiso-plastic-board` 29.5位、2026-09-12〜12-11） | — | `diy/simple-soundproof-booth-100-yen-items` | 足りる | サジェスト 2026-12-15（knowledge `methods/small-soundproof-box.md` のメモ）。T-124 の B6 を QFO の子で 2026-12-15 作成（親 `diy-substitute-materials-daiso-plastic-board` は1文のリンクだけ）。「防音ボックス 自作 コンプレッサー／発電機」は節と FAQ で受ける | T-124 |
| K-71 | 地下室 後から作る（費用） | 地下室 費用 新築・坪単価・庭・地下室 防音室 費用・地下室 後付け | 9 | 11/1（「地下室 防音」親 `outdoor-detached-soundproof-room` 5.1位、2026-09-12〜12-11） | — | `money/basement-soundproof-room-retrofit-cost` | 足りる | サジェスト 2026-12-15（knowledge `data/basement-construction-cost.md` のメモ）。T-124 の A2 を QFO の子で 2026-12-15 作成（親 `outdoor-detached-soundproof-room` は1文のリンクだけ）。兄弟 `soundproof-room/basement-soundproof-room-home-theater`（向き・浸水。費用の金額は書いていない）と「地下室 防音」の着地を 14日後に見る | T-124 |
| K-72 | 旅館 空き部屋 活用（配信・eスポーツ） | 旅館 eスポーツ 導入 | — | 未確認 | 未確認 | `business/ryokan-room-streaming-esports-rental` | 足りる | 2026-12-17 ユーザー指示で、需要を確かめる前に公開。語は GSC で表示が出てから見直す | T-132 |
| K-74 | 防音フローリング（張り替え・L値） | 防音 フローリング・トピック フローリング | — | 未確認 | 未確認 | `knowledge/floor-soundproof-rating` | 加筆（済） | 張り替えの節を 2026-12-24 に加筆。トレンド 12/22: 「防音 フローリング」人気度5・+40%。等級の記事に、張り替えるときの選び方の節を足す。新規 URL はサジェストで張り替えの語が出てから | — |
| K-75 | 防音ラグ・防音スリッパ | 防音 ラグ・防音 スリッパ | — | 未確認 | 未確認 | `diy/floor-soundproof-mat` | 加筆（済） | ラグの測り方とスリッパの節を 2026-12-24 に加筆。トレンド 12/22: 「防音 ラグ」人気度3・+40%、「防音 スリッパ」1・+20%。マットの記事にラグとスリッパの節を足す（ΔLL 表示がない商品の見方） | — |
| K-76 | 完全防音の壁はできる？ | 完全 防音 壁・部屋 防音 化・部屋 を 防音 に する 方法 | — | 未確認 | 未確認 | `diy/diy-wall-soundproofing-room-guide` | 見送り | トレンド 12/22: 「完全 防音 壁」+1,050%（人気度1）、「部屋 防音 化」「部屋 を 防音 に する 方法」+30%。「完全に防ぐのは無理で、何dB下げるかで考える」の1節を足す。**2026-12-24 見送り**: 「完全防音壁」は遊戯王のカード名で、検索候補も「遊戯王」「マスターデュエル」「キラーチューン」。防音の需要ではない | — |
| K-77 | 構造で変わる防音（RC・鉄骨・ALC） | rc 造 防音・鉄筋 鉄骨 違い 防音・気泡 コン 防音 | — | 未確認 | 未確認 | `soundproof-rental/structure-rc-src-wood-soundproof-rental` | 加筆（済） | トレンド 12/22: 「rc 造 防音」+40%、「鉄筋 鉄骨 違い 防音」+20%、「気泡 コン 防音」+30%（気泡コンクリート＝ALC とみた）。ALC の節を足す。2026-12-24 加筆（構造別の目安の表、ALC の壁の表。公開済み）。「rc 造」「鉄筋 鉄骨 違い」単独は受けない | — |
| K-78 | 基地周辺の住宅防音工事（厚木） | 厚木基地周辺住宅防音工事協力会 | — | 未確認 | 未確認 | `money/soundproof-subsidy-check-guide` | 新規（済） | トレンド 12/22: トピック +160%。12/24 に「独立した記事にはしない」を見直し、新規 `money/atsugi-base-soundproof-subsidy` にした（区域の縮小と期限が2027年にあり、「厚木基地 防音工事」の検索候補も多い。基地の近くの人が気づける内容にしたいというユーザーの希望）。補助金の調べ方の記事は、基地・空港・道路の入口として残し、厚木の行と建築時期の説明を直した | — |
| K-79 | ピアリビング（指名） | ピアリビング 防音マット・評判 | — | 未確認 | 未確認 | — （本文で触れた記事は11本） | 保留 | トレンド 12/22: 「ピア リビング」人気度2・+80%。指名の記事を作るかは、サジェストと収益（物販は Amazon だけ）を見てから | — |
| K-80 | 防音室にプロジェクター | 防音 プロジェクター 部屋 | — | 未確認 | 未確認 | `soundproof-room/projector-speaker-soundproof-room-layout`・`home-theater-soundproof-room` | 足りる | トレンド 12/22: +1,000%（人気度0）。既存の2本で受ける | — |
| K-83 | 共用部に防音室がある賃貸 | マンション 防音室 共用・スタジオ付き 賃貸・マンション シアタールーム 共用施設 | 1 | 0/0 | 未確認 | — | 保留 | ユーザー指示 12/24（Googleアラートの傾向から不足を補う）。各戸に防音室がある物件との違い、予約・時間・料金、家賃の見方。データ収集中: 直接の検索候補は1語だけなので、物件例をあと3〜5件集めてから新規か、防音賃貸の選び方への加筆かを決める。knowledge `serp/shared-room-dtm-intent-2026-12-24`・`places/shared-soundproof-room-rentals` | — |

## 騒音（暮らしの音の悩み）

| ID | 意図（メインKW） | サブKW | 語数 | GSC 表示/クリック | Bing 表示/クリック | 受け皿（順位） | 判定 | 次の手 | タスク |
|---|---|---|---|---|---|---|---|---|---|
| K-23 | 上の階 足音 | ドスドス・子ども・夜中・仕返し・警察 | 140 | 3/0 | 1/0 | `soundproof-rental/upstairs-footsteps-noise`（69.0） | リライト | 「ドスドス なぜ」「うるさい」に答える形へ | T-105 |
| K-24 | 騒音 苦情（言う・言われた） | 手紙・警察・管理会社・市役所 | 128 | 0/0 | 14/1 | — （記事4本） | リライト | 相談先の記事が登録落ち→T-118。「言われたら」は新規でなく受忍限度の記事のリライト（T-72 を変更）（T-104 点検 12/13: hq `seo/analysis/2026-12-13-bouon-lab-t104-no-impression-groups.md`） | T-118・T-72 |
| K-25 | 騒音 苦情 件数・統計 | 推移・季節 | 7 | 0/0 | 0/0 | `knowledge/neighborhood-noise-seasonal-pattern-statistics` | リライト | | T-63 |
| K-26 | 引っ越し 騒音 | 費用請求・挨拶・お金がない | 29 | 2/1 | 0/0 | `soundproof-rental/noise-moving-cost-claim` | 保留 | m11 で表示を見る | — |
| K-27 | 室外機 騒音 | 対策・dB・規制法・防音壁 | 82 | 1/0 | 0/0 | `knowledge/outdoor-ac-unit-noise`（57.0） | リライト | 「対策」「何dB」に答える形へ | T-105 |
| K-28 | 騒音規制法 | 基準値・夜間 | 21 | 0/0 | 7/1 | `knowledge/noise-regulation-update-2025` | リライト | | T-76 |
| K-29 | 寝るときの騒音対策 | 寝室・音の種類別 | 3 | 0/0 | 0/0 | `bedroom-noise-type-solution-guide` | 保留 | | — |
| K-30 | 耳栓 睡眠 | おすすめ・危険・いびき・完全遮音 | 193 | 4/1 | 5/0 | `soundproof-rental/earplugs-for-sleep`（16.0） | リライト | 「危険」「最強」「いびき」の問いを H2 に | T-105 |
| K-31 | ホワイトノイズ 睡眠 | 効果・音量・アプリ | 16 | 0/0 | 1/1 | `knowledge/white-noise-sleep`（2026-12-23 作成） | 新規（済） | | T-106 |
| K-32 | イヤーマフ 子供 | 何歳から・ライブ・花火・聴覚過敏 | 192 | 0/0 | 0/0 | `knowledge/soundproof-earmuffs`（2026-12-23 作成） | 新規（済） | トレンド 12/22（`daily-post-2026-11/suggest/google-trends-2026-12-22/`）: 「防音 イヤーマフ」「イヤーマフ」人気度8・+40%、「防音 ヘッドホン」3・+40%。子どもに限らない語なので、T-74 は大人も含めた選び方に広げ、ヘッドホンとの違いもその記事で答える | T-74 |
| K-33 | ペット・子どもの音 | 鳴き声・走る音・犬の防音室 | 11 | 0/0 | 0/0 | `pet-noise-soundproof-measures` | 保留 | 犬の防音室は `outlines/C04-*` | — |
| K-34 | 在宅ワーク・Web会議の音 | 家族の声・声漏れ | 4 | 0/0 | 6/0 | `remote-work-family-harmony-soundproof` | 保留 | | — |
| K-81 | 洗濯機の振動・防音マット | 洗濯 機 防音 マット | — | 未確認 | 未確認 | — | 保留 | トレンド 12/22: +20%（人気度1）。冷蔵庫・ランニングマシンと同じ振動の小さな入口（T-106 と同じ扱い） | — |
| K-82 | 防音フェンス（屋外） | 防音 フェンス・トピック 柵 | — | 未確認 | 未確認 | `knowledge/outdoor-ac-unit-noise`・`diy/outdoor-soundproof-curtain-market-guide` | 保留 | トレンド 12/22: 人気度2・+20%。室外機（K-27）のリライトで節として受けるかを決める | — |
| K-85 | 犬の防音ケージ・鳴き声の防音 | 犬 防音 ケージ 効果・手作り・レンタル・中古、犬 防音室、犬 鳴き声 防音 窓・カーテン | 27 | 0/0 | 未確認 | `soundproof-rental/pet-noise-soundproof-measures`（ペット全般。鳴き声の防音は数行） | 新規（済） | ユーザーの方針 12/24（演奏・配信以外の需要へ。家の中の生活音）。順番1。記事は `soundproof-rental/dog-soundproof-cage-safety`。切り口はユーザー案「自分が中にいたら不安にならないか」（酸欠・暑さの不安に、確かめ方で答える）。答えの核は「ケージで何dB下がるか、暑さと犬の負担は」。材料: 段ボール製ケージの論文（Uemura 2021、小型犬10頭、製品の説明書で90→約60dB、負担の増加は確認されず、滞在は最小限に。資金は製造元 https://vetmed.agriculturejournals.cz/pdfs/vet/2021/09/02.pdf ）、商品カード3つ。ペット全般の記事から送る | — |
| K-86 | トイレの音がリビングに聞こえる | トイレ 防音 ドア・DIY・引き戸・隙間テープ、トイレ 音 漏れ 対策 賃貸、リビング トイレ 音 対策 | 37 | 2/0 | 未確認 | `diy/door-soundproof`（トイレは1節） | 新規（済） | 同上。順番2。記事は `diy/toilet-sound-embarrassing`。切り口はユーザー案（本音は自分の出す物音。擬音装置では消しきれないので、出さない→漏らさない→目立たせないの順）。検索候補に「音姫 意味ない・おなら」「トイレ 音 恥ずかしい」「同棲 トイレの音」、外は「会社 トイレ 音」（公衆トイレの語は0件）。ドア下の隙間は換気の通り道なので、ふさがずに減らす答えにする。防音ドアの公表値はメーカー（パナソニック・LIXIL・ダイケン）で確かめる | — |
| K-87 | エコキュートの音（隣の家・自宅） | エコキュート うるさい・騒音 距離・防音シート・防音壁・低周波 | 21 | 0/0 | 未確認 | `knowledge/outdoor-ac-unit-noise`（室外機。順位は30〜50位台） | 新規（済） | 同上。順番3。`knowledge/ecocute-noise`。軸は「国の調査19件で効いた対策・効かなかった対策」。材料: 業界の据付けガイドブック（寝室を避ける・壁の反射・塀 https://dl.mitsubishielectric.co.jp/home/ecocute/notice/pdf/installation-guide.pdf ）。体調と訴訟は公的資料で確かめてから。室外機の記事の役割と分ける | — |
| K-88 | テレビの音（隣に聞こえる・家族が大音量） | テレビ 音 漏れ 対策・テレビ 音 隣の部屋・親 テレビ 音 大きい・手元スピーカー | 25 | 0/0 | 未確認 | — | 保留 | 同上。「隣に漏れる」と「高齢の親の大音量」で答えが分かれ、手元スピーカーは家電の比較記事が相手になる。K-85〜K-87 の結果を見てから | — |
| K-89 | 会社・学校のトイレで音を気づかれたくない | 会社 トイレ 大・下痢 音、職場 トイレ 音 聞こえる、学校 トイレ 音 恥ずかしい・大 音、男子トイレ 音姫 ない、音姫 意味ない | 30 | 0/0 | 未確認 | なし | 新規（済） | ユーザーの判断 12/24 で K-86（自宅・同棲・彼氏の家）と分けた。記事は `knowledge/office-school-toilet-sound`。分ける軸は場所（性別だけでは割れない。外で音を気にする割合は女性80.9%・男性約40%）。男子は「見られる・からかわれる」、女子は「聞かれる」（2004年の研究） | — |

## 音質（配信・録音）

| ID | 意図（メインKW） | サブKW | 語数 | GSC 表示/クリック | Bing 表示/クリック | 受け皿（順位） | 判定 | 次の手 | タスク |
|---|---|---|---|---|---|---|---|---|---|
| K-35 | 配信 音質（上げる・悪い） | マイク・設定・改善 | 57 | 0/0 | 0/0 | — （`creator/streaming-audio-first-low-budget`） | リライト | 「配信 音質 上げる」に答える形へ | T-103 |
| K-36 | マイク ノイズ（原因・除去） | ジリジリ・ブーン・アプリ・AI | 140 | 0/0 | 0/0 | `creator/microphone-noise-causes`（2026-12-10 公開。エアコン・PC ファンの記事は個別の原因） | 新規（公開済み） | 原因の切り分けのハブ。エアコン・ファン・アースへ送る | T-103 |
| K-37 | マイク 反響（抑える） | 部屋・OBS・カラオケ | 48 | 0/0 | 6/0 | `creator/microphone-echo-background-noise`（2026-12-10 公開） | 新規（公開済み） | 吸音材の置き場（`gamer-acoustic-placement`）と役割を分ける | T-103 |
| K-38 | マイク 生活音を拾わない | OBS・Discord・PS5 | 10 | 0/0 | 2/0 | `creator/microphone-echo-background-noise`（K-37 と同じ記事。2026-12-10 公開） | 新規（公開済み） | 測定は公開14日後 | T-103 |
| K-39 | ノイズ アース（グランドループ） | アース線・取り方・ギター | 43 | 640/0 | 80/29 | `knowledge/ground-loop-noise-basics`（54.0） | リライト | 表示がいちばん多いのにクリック0。ハムノイズとの役割分けを先に決める | T-102 |
| K-40 | ハムノイズ | 原因・除去・電源 | 42 | 0/0 | 4/2 | — | 新規 | T-74 から T-102 へ移した（K-39 と一緒に決める） | T-102 |
| K-41 | エアコン・PC ファンの音 | 録音に入る | — | 0/0 | 0/0 | `creator/aircon-noise-mic`・`streaming-pc-fan-noise-mic` | 足りる | K-36 から送る | — |
| K-42 | 宅録・歌ってみた 防音 | クローゼット・毛布・頭だけ | 21 | 0/0 | 0/0 | `creator/home-vocal-recording-soundproofing`（2026-12-10 公開） | 新規（公開済み） | 測定は公開14日後 | T-103 |
| K-43 | 防音マスク・防音マイク | 作り方・自作・ゲーム | 44 | 112/6 | 0/0 | `diy/diy-vocal-soundproof-mask`（7.8） | 加筆済み（12/06） | VR・ゲームの節を足し、VR 記事3本と相互リンク | T-101 |
| K-44 | マイク 防音カバー（シールド） | 自作・効果・カラオケ | 9 | 0/0 | 0/0 | `creator/mic-soundproof-cover`（2026-12-24 作成。カード `reflection-filter`） | 新規（済） | | T-106 |
| K-45 | 配信 防音（賃貸・ワンルーム） | 声漏れ・苦情 | 51 | 2/0 | 22/9 | `creator/streamer-soundproof-room-comprehensive-guide`（75.5） | 保留 | 需要が小さい。総合ガイドを T-111 の分解の候補に（T-104 点検 12/13: hq `seo/analysis/2026-12-13-bouon-lab-t104-no-impression-groups.md`） | T-111 |
| K-46 | 配信部屋 賃貸の選び方 | 内見・回線・DTM | 29 | 2/0 | 14/2 | `creator/streamer-soundproof-room-comprehensive-guide`（87.5）。本来は `streamer-rental-selection-guide` | リライト | 本来の受け皿が未登録→T-119（T-104 点検 12/13: hq `seo/analysis/2026-12-13-bouon-lab-t104-no-impression-groups.md`） | T-119 |
| K-84 | DTM の防音（賃貸・スピーカー・防音室のサイズ） | dtm 防音 賃貸・dtm 賃貸 スピーカー・楽器不可 dtm・dtm 防音室 サイズ・dtm 防音 マット | 20 | 1/0 | 未確認 | `creator/dtm-rental-soundproofing`（2026-12-24 作成） | 新規（済） | ユーザー指示 12/24。2026-10-15 の判定（`article-ideas/outlines/C08-dtm-streamer-rental.md`、新規は作らず加筆）を見直す候補: 賃貸でスピーカーを鳴らす悩みは配信者の記事と違う。12/24 に音量の目安・標準契約書の文言・打鍵の振動を収集済み（`methods/dtm-home-monitoring-rental`）。CC の案: 新規1本「賃貸で DTM のスピーカーを鳴らせるか」、サイズの語は `soundproof-room/soundproof-room-size` への加筆で受ける。2026-12-24 ユーザー決定で着手、新規 `/ja/creator/dtm-rental-soundproofing/` を 2026-12-24 に公開（済）。knowledge `serp/shared-room-dtm-intent-2026-12-24` | — |
| K-67 | ポッドキャストの遠隔収録 | 遠隔 収録・遅延・エコー | 1 | — | — | `creator/podcast-remote-recording-delay-echo` | 足りる | サジェスト 2026-12-14（`.workspace/harness/check/2026-12-14-split-round2-suggest.md`）。長文の分解 第2弾・第2波で 2026-12-15 公開（親 `collab-streaming-soundproof-space`） | T-111 |
| K-68 | ポッドキャスト 2人のマイク | マイク 2人・オーディオインターフェース | 1 | — | — | `creator/podcast-two-person-microphone-audio-interface` | 足りる | サジェスト 2026-12-14（`.workspace/harness/check/2026-12-14-split-round2-suggest.md`）。長文の分解 第2弾・第2波で 2026-12-15 公開（親 `collab-streaming-soundproof-space`） | T-111 |
| K-73 | 配信 防音室 家賃差 | VTuber 防音賃貸 費用・簡易防音室 購入・防音賃貸 何年 | — | — | — | `creator/streamer-need-soundproof-rental` | 保留（2027-01-14 以降に再判定） | 本人提案 12/20。12/24 に需要を確認: Google の検索候補は「防音室 賃貸 どっち」「防音賃貸 家賃 差」「防音室 防音賃貸 比較」「防音賃貸 費用」が0件で、あるのは「配信者 防音室 値段・賃貸・レンタル・何畳」「vtuber 防音室 値段・賃貸」。GSC 9/22〜12/21 に費用比較の検索語の表示は0回。対象記事は 12/14 公開・登録済みで2表示1クリック、上乗せと本体価格が並ぶ月数（15〜22か月）はすでに書いてある。公開1か月後の検索語を見て決める。既存の本体価格比較を1・2・3年の総額比較に拡張。新規URLなし。[企画メモ](../article-ideas/outlines/2026-12-20-vtuber-soundproof-housing-cost.md) | — |

## VR（2026-11-30 から）

| ID | 意図（メインKW） | サブKW | 語数 | GSC 表示/クリック | Bing 表示/クリック | 受け皿（順位） | 判定 | 次の手 | タスク |
|---|---|---|---|---|---|---|---|---|---|
| K-47 | VR 防音対策（声漏れ） | 防音マスク・夜の声・VRChat 防音マイク | 21 | 0/0 | 0/0 | `creator/vrchat-voice-soundproof`・`creator/vrchat-soundproof-mic`（12/06 公開） | 新規 | VR の柱の入口の記事 | T-101 |
| K-48 | VR 足音・振動（フルトラ） | マット・下の階 | 20 | 0/0 | 0/0 | `creator/vr-game-footstep-soundproof`（12/06 公開） | 新規 | | T-101 |
| K-49 | VR 部屋の広さ・レイアウト | 狭い部屋・フルトラ・暗い部屋 | 26 | 0/0 | 0/0 | `creator/vr-play-area-size`（12/06 公開） | 新規 | 防音と一緒に答える（広さだけの記事にしない） | T-101 |
| K-50 | VRChat マイク（生活音・反響） | 声が反響する・おすすめ・小さい | 57 | 0/0 | 0/0 | 生活音は `creator/vrchat-sleep-mic-mute`（12/06 公開）。反響は K-37 の記事に節で入れる（12/06 決定。「反響」の意図は VRChat でも同じなので URL を分けない） | 新規 | K-37・K-38 と食い合わないようアウトラインで分ける | T-101→T-103 |
| K-56 | Quest 3 の音漏れ（家族に聞こえる） | 内蔵スピーカーを切る・イヤホン・quest 3s | 9 | — | — | `creator/quest-3-sound-leak` | 足りる | 機器の悩みから入り、家族・夜の音へつなぐ。`vrchat-voice-soundproof` と兄弟（12/13 調査: hq `seo/analysis/2026-12-13-bouon-lab-vr-query-widening.md`）。2026-12-13 公開 | T-120 |
| K-57 | Quest 3 のイヤホン選び | 有線・Bluetooth の遅延・マイク付き・おすすめ | 15 | — | — | `creator/quest-3-earphones` | 足りる | K-56 の子。製品は比較して出す。2026-12-13 公開 | T-120 |
| K-58 | VRChat マイクの音量（小声で届く） | 音量 目安・小さい・感度・声が小さい・Quest3 マイク 小さい | 11 | — | — | `creator/vrchat-mic-volume` | 足りる | knowledge `methods/vrchat-mic-settings.md`。夜の声漏れと相互リンク。2026-12-13 公開 | T-120 |
| K-59 | VRChat のノイズ（抑制・ハウリング） | ノイズ抑制・除去・音割れ・Quest3 マイク ノイズ | 17 | — | — | `creator/microphone-noise-causes`（T-103） | 足りる | T-103 の記事に VRChat・Quest の設定の節。独立は GSC で語が付いてから。2026-12-13 節を加筆して公開 | T-120・T-103 |
| K-60 | VRChat・Quest 3 の外付けマイク | USB-C・ワイヤレス・マイク付きイヤホン・おすすめ | 10 | — | — | `creator/vrchat-quest-3-external-mic` | 足りる | `vrchat-soundproof-mic` を選択肢の1つとして親子に。K-58 のあと。2026-12-13 公開 | T-120 |
| K-61 | VR をつけたまま寝る | つけながら寝る・寝る前・睡眠 枕 | 10 | — | — | `creator/vrchat-sleep-mic-mute` | 足りる | 既存の寝落ちの記事に節（URL を分けない）。2026-12-13 節を加筆して公開 | T-120 |
| K-62 | ベースステーションの音 | モーター音・うるさい | 3 | — | — | — | 保留 | 小さな入口（T-106 と同じ扱い） | — |

受けない語: 「VRChat 防音 ギミック／ワールド／防音室 ワールド」（ゲーム内の仕掛け）、「vr 夜」「vr 声优」など防音と関係のない語、「配信 ノイズ」のうち映画・ドラマの作品名。　12/13 追加: マイクの不具合と表示（入らない・反応しない・バグ・アイコン・常にオン）、子どもの健康（何歳から・斜視）、ワールド・音楽、バンジー ジャンプ・歩ける床、暗い部屋のトラッキング。　12/23 追加（Googleトレンド 12/22）: 「rc 造」「鉄筋 鉄骨 違い」の単独の語（住まい一般）、トピックの東京・横浜市・名古屋市・机・座席・楽器（範囲が広すぎる）。
