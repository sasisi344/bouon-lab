# T-111 長文記事を検索意図ごとに分ける（2026-12-10〜12-15、ユーザー指示で完了）

- 第1弾（12/10〜12/14）: シェアハウス・酸欠と換気・火災報知器・防音カーテン・ヤマハ×カワイ第1段・配信者向け賃貸ほか。測定は hq:H-73〜H-78・H-80・H-88
- 第2弾（12/15）: 第1波（親4本・子11本）、地方都市（まとめ＋都市6本・探し方1本）、第2波（親5本・子6本）。分ける予定の10本をすべて公開。測定は hq:H-89〜H-91（12/29）
- 2026-12-15 ユーザー指示「これで完了」でタスクを閉じた。残した判断: 親が6000字を超える6本をもう一段縮めるか（12/24 の測定で）、ヤマハ・カワイの第2段以降。必要になれば新しい ID で起票する
- QFO の型と台帳: hq `seo/qfo/patterns/BL.json`・`ledger/BL.md`（QFO-BL-01〜10）

## 元の本文（task.md から移した）

### T-111 長文記事を検索意図ごとに分ける（2026-12-10 起票）

- ゴール: 1本に詰め込んだ長文を、同じテーマのまま「1つの問い→先に答え」の記事に分け、親は通学圏・全体像の地図にする（QFO の考え方。Notion「防音Lab｜長文記事を検索意図別に切り分ける試験設計」）
- 決定（2026-12-10 ユーザー）: 素案の分け方で進める。テーマが共通なので重複とみなされる可能性はあるが、**GSC で重複が出た時点でクエリの範囲を変えて直す**。先回りで分割を止めない
- 素案: `.workspace/codex/outlines/2026-12-10-未起票-long-article-split-music-student.md`（6000字以上の21本の一覧つき）
- やること: ① 新規 C1 のサジェストと上位10記事（hb-collect）→アウトライン確定 ② C1 を書く ③ 楽器可賃貸の記事にピアノ可の相談の節を移す ④ 親を地図にリライト（title は C1 の着地を見てから）⑤ 公開前に基準値を HQ に渡す
- 12/10: アウトライン確定（`.workspace/codex/outlines/2026-12-10-T-111-share-house-soundproof-room.md`）、テストの下書き（`draft: true`）。書き方は `qfo-writing-template.md` の「共通の骨組み」「記事の粒度」に統一（型ごとの3スキル・bouon-writing・AGENTS.md から指す）
- 親の ④ で直す事実（2026-12-10 確認、knowledge `places/sharehouse-music-bouon.md`）: シェアクリップ東京の楽器OK特集 5件→4件と家賃の中央値、MUSIC HOUSE のドミトリー 3万円→32,000〜50,000円。「47.8%」「定期借家 3か月〜1年」は一次資料が未確認
- 12/10 公開: シェアハウス4本（A `share-house-soundproof-room` 地図・B `share-house-bring-soundproof-booth`・C `share-house-instrument-ok-search`・D `share-house-noise-trouble`）と親の書き換え（シェアハウスの数字を消して A〜D へ。title は据え置き）。数字の正本 `knowledge/data/sharehouse-canon.md`（ユーザー指示「内容がブレないように正規を決める」）。カバーは Codex。測定は HQ が公開から14日後（2026-12-24）
- 2テーマ目以降（2026-12-10 ユーザー決定: まず長すぎる記事を分解して再構築。効果測定は公開から14日後に固定）: 計画 `.workspace/codex/outlines/2026-12-10-T-111-long-article-split-plan.md`（分ける8本・縮める4本・そのまま8本）。2本目は `ear-pressure-tinnitus-dizziness` → 親（症状の地図）＋子B 酸欠・CO2＋子C 換気扇・換気口（`2026-12-10-T-111-ear-pressure-split.md`）。CO2 の数字の正本 `knowledge/data/soundproof-room-co2-canon.md` を作る
- 12/10: 2本目を公開（`c9ecee3`、deploy 成功、7 URL とも HTTP 200）。親 `ear-pressure-tinnitus-dizziness` を症状の地図に、新規 `soundproof-room-oxygen-co2`・`soundproof-room-ventilation-fan`（カバーは Codex）、公開中4本の CO2 の数字を正本に合わせて B・C へリンク。ヤマハ換気扇 23㎥/h は公式の仕様ページで確認。HQ の測定は H-74（2026-12-24）。次は計画の3本目 `notice-outside-sounds-in-booth`
- 12/10: 3本目を公開（`5687d85`、deploy 成功）。親 `notice-outside-sounds-in-booth` を外の音・インターホンの地図に、新規 `soundproof-room-fire-alarm`（火災報知器。サジェスト6語）。赤ちゃんは子にせず親に短く残した（サジェスト1語で意図が「漏らさない」側）。`building-fire-law-soundproof-room` の「寝室なら防音室内に設置する」は公的な出典がないため確認の書き方に直した。knowledge `rules/soundproof-room-fire-alarm.md`。HQ の測定は H-75（2026-12-24）。次は計画の4本目 `soundproof-curtain-effect`
- 12/10: 4本目を公開（`8bd4909`、deploy 成功）。親 `diy/soundproof-curtain-effect` を効く音・付け方の地図に、新規 `diy/soundproof-curtain-not-working`（意味ない・効果ない）・`diy/nitori-soundproof-curtain`（ニトリ3商品。価格は 12/10 確認、RD120 は期間限定 12/13 まで）。「遮音カーテン 違い」は親の FAQ（業界の定義なし）。knowledge `products/nitori-soundproof-curtain.md`・`methods/curtain-sound-terms-and-claims.md`。HQ の測定は H-76（2026-12-24）。次は計画の5本目 `yamaha-soundproof-room-price`。**RD120 の 12/14 以降の価格を C に反映する**
- 12/10: ユーザー指示で防音カーテンの記事群を組み直し（v2、`4f373f9`、執筆は Codex）。新規 `diy/what-is-soundproof-curtain`（とは）・`diy/soundproof-curtain-store`（店で見て買える。ニトリ・カインズ・コーナン、島忠・DCM オンラインは見つからず、無印・しまむら・ドンキは未確認なので書いていない）。親の title を効く音と付け方に。おすすめは通販の比較に絞った。重なり11件を正の記事1本に寄せた（設計 `.workspace/codex/outlines/2026-12-10-T-111-curtain-cluster-v2.md`）。`hsp-soundproof-curtain-guide` は別セッションで `hsp-soundproof-room-guide` へ統合・301 済みのため触れていない
- 12/10: ヤマハ・カワイの計画（`.workspace/codex/outlines/2026-12-10-T-111-unit-room-plan.md`、新規8本＋既存6本の直し、4段）をユーザーが承認。第1段を公開（`c56be83`）: 新規 `soundproof-room/unit-soundproof-room-guide`（地図）・`soundproof-room/yamaha-vs-kawai-soundproof-room`（比較）、ヤマハ価格・カワイ・メーカー比較の直し。数字の正本 `knowledge/data/unit-room-canon.md`（価格はメーカー発表が正。ヤマハ18型番の仕様と音レント・MC プランを CC が公式で確認。MC の新品は受付停止中）。HQ の測定は H-78。地図と比較には N2〜N7 の `{/* LINK: … */}` を置いた（公開したら差し替える）。次は第2段（購入・レンタル・リースの判断、音レントの料金、N6 中古）
- 12/14: 計画の「縮める」4本のうち、reform-cost-by-tatami・soundproof-rental-cost-performance-guide・soundproof-subsidy-check-guide を縮めた。shared-streaming-studio はユーザー判断でリンクだけ（作り直しは T-122）。8本目 `creator/streamer-rental-selection-guide` は、ユーザー方針（予算・収入別、プライバシーの観点でセグメントの入口に分ける）でアウトライン作成中（`.workspace/codex/outlines/2026-12-14-T-111-streamer-rental-split.md`）。6000字以上は 12/14 時点で260本中20本（親がまだ長い6本は 12/24〜26 の測定のあとに再点検）
- 12/14 公開（`82ad8ea`。記録 `records/2026-12-14-T-112-QFO-all-rewrite.md`）: 配信者向け賃貸を地図＋子3本（予算・収入／身元／審査）に分けた。計画の「分ける」は残りなし。残りは親がまだ6000字超の6本の再点検（12/24〜12/26 の測定のあと）と、新しく6000字を超えた2本（`regional-city-soundproof-rental-guide`・`remote-work-family-harmony`）の判定。注文住宅の依頼先選びは 12/14 に約3,350字へ
- 12/15 第2弾・第2波（司令の決定: 12/14 のサジェストで語のある子だけ作る）: 遮音シートの比較は子なしで縮めた（S1 口コミはサジェストなし、口コミは親に残す）、遮音シートの効果→子 `diy/sound-insulation-sheet-partial-coverage`（E2 は作らず親に）、ルームチューニング→子 `diy/room-standing-wave-calculation`・`diy/room-acoustic-diffuser-over-absorption`、1.5畳以下→子 `soundproof-room/streaming-gaming-booth-size`、コラボ配信→子 `creator/podcast-remote-recording-delay-echo`・`creator/podcast-two-person-microphone-audio-interface`（C2・C3 は作らず親に）。G.114 の旧版の150msを直した。台帳 K-63〜K-68。指示書 `.workspace/codex/orders/archive/2026-12-15-split-round2-wave2.md`、検収 `.workspace/admin-review/2026-12-15-split-round2-wave2.md`、残りは I-80・I-81。HQ の測定は公開から14日後（2026-12-29）
- 完了条件: 計画の「分ける」8本が公開され、HQ に公開日と URL を返した（1テーマ目は 12/10 に済み）
