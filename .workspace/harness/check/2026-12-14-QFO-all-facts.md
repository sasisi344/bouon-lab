# QFO 本日の変更の事実照合（防音Lab・2026-12-14）

- 対象: 作業ツリーの未コミット変更（`git diff -U0 HEAD`、`--ignore-cr-at-eol`）のうち、指示書 `.workspace/codex/orders/2026-12-14-QFO-all-w1.md`・`w2.md`・`w3.md` の対象記事と `soundproof-room/shanon-vs-bouon-window`。足した・書き換えた行 195 行（新ファイルの行番号）
- 除外: 12/13 の VR 記事（creator/quest-3-*・vrchat-mic-volume・vrchat-quest-3-external-mic）、T-116・T-119・T-72 のコミット分（HEAD に入っている。基準を HEAD にした結果、この3件の差分は含まれない）
- 照合先: `.workspace/.data-set/knowledge/`（`index.md` と各ファイル）。旧メモ（`status: legacy`）の行は knowledge にない扱い。既存記事の値は、knowledge にない行の参考として併記した
- 判定の読み方: 一致＝knowledge の事実の表（期限内）または記事内で一致。不一致＝knowledge と食い違う。出典なし＝knowledge に行がない、旧メモだけ、または事実として書いた数字・固有名詞・断定に対応する行がない。対象外＝見出し・助言・リンク・誘導など、事実を含まない行
- 移した節（データセンター）: 文は HEAD の `money/soundproof-subsidy-check-guide` と同じ（移動）。knowledge には datacenter の行がないため、すべて出典なし

## 件数

| 判定 | 行数 |
|---|---|
| 一致 | 10 |
| 不一致 | 0 |
| 出典なし | 89 |
| 対象外（事実を含まない行） | 96 |
| 合計 | 195 |

注（出典なし 89 の内訳の要点）
- データセンターの節（移した文）: 38 行。knowledge に行がない
- 防音賃貸の家賃相場（bouon-rental-market-guide・soundproof-rental-cost-performance-guide）: 旧メモ `research-rent-price-urban-suburban-gap-2026-06`（legacy）の値と同じ。knowledge にない扱いにした
- 食い違い 1件（値）: soundproof-rental-cost-performance-guide L171・L213 の「ウェイティング12,000名超（2026年1月）」は、旧メモの「13,000人超（2026年4月）」と食い違う。既存の report-japan-soundproof-rental-market-needs と bouon-rental-market-guide は 12,000名超（2026年1月）で一致。同じサイト内で 12,000 と 13,000 が混在している
- 筆者の体験（出典なし 1件）: bouon-rental-market-guide L45「「楽器可」という条件を調べたとき、…この記事の出発点でした」は、筆者の記録に根拠が見当たらない（CLAUDE.md の体験の扱い）
- 登戸 10.5〜11.9万円（cost-performance L72）: 11.9 の値は knowledge にも既存記事の出典にもない（HEAD の同じ文にあった値）
- 面密度 5・10kg/㎡（sound-heavy L16）: 計算は合う。市販の面密度は knowledge で 2.0〜4.2kg/㎡

## 行ごとの結果

| 行 | 本文（抜粋・60字） | 判定 | 照合先・備考 |
| datacenter-soundproof-technology-facts L85 | ## 住民の側から見た騒音：米国の事例と日本のガイドライン | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L86 | ここまでは設備と規制の側から見てきました。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L87 | ここでは、データセンターが住宅地の近くに建つとき、住民の側で何が起きているかを、米国の事例と日本の動きでまとめます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L88 | 結論から言うと、データセンターの騒音には、空港のような防音工事の補助制度が見当たりません。 | 出典なし | knowledge にない。移動元 HEAD の subsidy-check-guide と同文（文中リンクあり） |
| datacenter-soundproof-technology-facts L89 | ### 何が起きているのか | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L90 | データセンターは、冷却ファンや非常用ディーゼル発電機が24時間稼働します。 | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L91 | 米国の環境・エネルギー研究機関EESIの記事（2026年3月23日）によると、施設内部の騒音は最大96デシベル、ディーゼ… | 出典なし | 同上（EESI 96/105dB） |
| datacenter-soundproof-technology-facts L92 | バージニア州北部には約300のデータセンターがあり、その3分の1が住宅地から約60m（200フィート）以内にあると同記事… | 出典なし | 同上（300・約60m） |
| datacenter-soundproof-technology-facts L93 | 住民からは、頭痛・不眠・めまい・血圧上昇などの訴えが出ています。 | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L94 | 2025年11月のBusiness Insider Japanの記事では、バージニア州マナサスの住民が、半径約1.6km… | 出典なし | 同上（BI Japan・14施設・1.6km） |
| datacenter-soundproof-technology-facts L95 | ### 騒音の基準は州・郡・市ごとにバラバラ | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L96 | 米国には、国が定める統一の騒音基準がありません。 | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L97 | 連邦のEPA（環境保護庁）の騒音対策局は1981年に予算が打ち切られ、規制の権限は州や地方自治体に移りました（[EESI… | 出典なし | 同上（EPA 1981年） |
| datacenter-soundproof-technology-facts L98 | そのため、同じ「データセンター」でも、どこに建つかで適用される基準が変わります。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L99 | ／ 自治体 ／ 対応 ／ | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L100 | ／---／---／ | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L101 | ／ バージニア州ラウドン郡 ／ 住宅地の敷地境界で55dBAを上限とし、建設前と建設後の騒音調査を義務づけている。低周波… | 出典なし | 同上（ラウドン郡 55dBA） |
| datacenter-soundproof-technology-facts L102 | ／ バージニア州プリンスウィリアム郡 ／ 冷却設備の騒音を24時間規制する条例を可決。ただし規制値は当初案より緩く、住民… | 出典なし | 同上（プリンスウィリアム郡） |
| datacenter-soundproof-technology-facts L103 | ／ アリゾナ州チャンドラー市 ／ 2022年に立地の規制を強化。2025年には、騒音への懸念を理由に新規計画を市議会が全… | 出典なし | 同上（チャンドラー市 2022・2025） |
| datacenter-soundproof-technology-facts L104 | 共通する課題は、規制が「デシベル」中心で、低周波のうなり音を捉えにくい点です。 | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L105 | ### 空港には補助があるが、データセンターにはない | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L106 | 米国にも、空港の騒音には補助制度があります。 | 出典なし | 同上（FAA 空港補助） |
| datacenter-soundproof-technology-facts L107 | 連邦航空局（FAA）の空港改良事業（AIP）では、騒音の大きい区域にある住宅の防音工事が、一定の条件で補助されています。 | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L108 | 対象は、FAAが承認した騒音区域（65デシベルの等高線）の内側にあり、特定の年より前に建てられた住宅などです（[FAAの… | 出典なし | 同上（65dB 等高線） |
| datacenter-soundproof-technology-facts L109 | 日本の「区域指定」「建築時期の条件」と、考え方はほぼ同じです。 | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L110 | 一方、データセンターの騒音については、住民の防音工事費を国や州が補助する制度を、今回の調査では確認できませんでした。 | 出典なし | 同上（調査の結論） |
| datacenter-soundproof-technology-facts L111 | 事業者が近隣住宅の防音工事費を負担する事例も、確認できていません。 | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L112 | ### なぜ防音工事では解決しにくいのか | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L113 | 原因は、データセンターの騒音が「低周波のうなり」と「振動」を含むことです。 | 出典なし | 同上（低周波・振動の断定） |
| datacenter-soundproof-technology-facts L114 | 壁や窓の遮音は、高い音には効きやすい一方、低い音は透過しやすい性質があります。 | 出典なし | 一般の遮音の断定。knowledge に行なし |
| datacenter-soundproof-technology-facts L115 | 空気を伝わる音だけでなく、建物の構造を伝わる振動は、内窓や防音カーテンでは止めにくい性質があります。 | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L116 | 低周波・振動を止めるには、音の発生源側での対策が必要になります（振動対策の基礎は[低周波・振動対策の基礎](/ja/kn… | 出典なし | 同上（振動の知識ページへのリンクあり） |
| datacenter-soundproof-technology-facts L117 | だからこそ、住民側が自宅に防音工事をしても、根本的な解決にならない場合があります。 | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L118 | ### 解決の鍵は、企業側の対策 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L119 | 事業者側の対策は、設備の騒音そのものを下げる方向です。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L120 | - <strong>防音壁・防音シュラウド</strong> : 敷地境界や屋上、機器まわりを囲って音を遮る。Amazo… | 出典なし | 同上（Amazon の防音シュラウド・EESI） |
| datacenter-soundproof-technology-facts L121 | - <strong>低騒音機器</strong> : 低騒音のチラー、ファンのサイレンサー、圧縮機用の防音ブランケットな… | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L122 | - <strong>液冷（液浸冷却）</strong> : 大型ファンを減らせる一方、ポンプなどが出す別種の振動音への対… | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L123 | - <strong>立地の選び方</strong> : 住宅地から離して建てる。EESIも、データセンターを住宅地から遠… | 出典なし | 同上（EESI の政策案） |
| datacenter-soundproof-technology-facts L124 | ただし、これらを実施するかどうかは、事業者の判断と、地域の規制の強さに左右されます。 | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L125 | Amazonの広報は、報道の中で「地域の法令は順守している」とコメントしています。 | 出典なし | 同上（Amazon 広報） |
| datacenter-soundproof-technology-facts L126 | つまり、規制の範囲内であれば、住民側の悩みが残っても、事業者に追加の対応を求める根拠が弱いのが現状です。 | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L127 | ### 現時点で、住民ができること | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L128 | 米国の事例を見る限り、住民が個人でできる確実な解決策は限られています。 | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L129 | その中で、現時点でもっとも確実に避けられる方法は、<strong>データセンターのない（建たない）エリアに住むこと</s… | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L130 | 引っ越しや住まい選びの前に、次の点を確認すると、後悔を減らせます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L131 | - <strong>周辺の建設計画</strong> : 自治体の建築計画の公開情報や、説明会の案内で、大規模データセン… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L132 | - <strong>既存施設との距離</strong> : 冷却設備や非常用発電機の位置が、住戸に近すぎないか現地で確認… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L133 | - <strong>夜間の音</strong> : 内見や下見を、夜間にも行い、低いうなり音がないか確かめる | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L134 | すでに住んでいる場合は、騒音の日時や体感の記録を残し、自治体に相談する準備をしておくと役立ちます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L135 | 騒音トラブルの法的な整理は[2025-2026年の騒音規制アップデート](/ja/knowledge/noise-reg… | 出典なし | 同上（リンク先の知識ページも確かめ要） |
| datacenter-soundproof-technology-facts L136 | ### 日本ではどうなっている？ | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| datacenter-soundproof-technology-facts L137 | 日本でも、すでに動きは始まっています。 | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L138 | 東京都は2026年3月31日に、データセンター建設に関するガイドラインを策定しました。 | 出典なし | 同上（東京都 2026-03-31・ITmedia） |
| datacenter-soundproof-technology-facts L139 | 事業者と地域住民が円滑に対話するための指針で、建設を止める法的拘束力はありません（[ITmedia](https://w… | 出典なし | 同上（法的拘束力なし） |
| datacenter-soundproof-technology-facts L140 | 江東区も、区民向けに「大規模データセンター建設計画における話し合いガイドライン」を2026年3月に公表しています。 | 出典なし | 同上（江東区 2026年3月） |
| datacenter-soundproof-technology-facts L141 | 空港周辺のような「防音工事費の助成制度」は、データセンターについては現時点で見当たりません。 | 出典なし | 同上 |
| datacenter-soundproof-technology-facts L142 | 日本でも、規制や助成が整うまでは、建設の初期段階で情報を集めて、住まい選びに反映することが現実的な備えになります。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| japan-soundproof-market-size L83 | 事業として調べる場合は、[シェア型配信スタジオの利用料金と稼働率](/ja/business/shared-stream… | 一致 | shared-streaming 本文の「当サイト独自の推定」と同じ（記事内。knowledge 行なし） |
| japan-soundproof-market-size L84 | 推定なので、時間単価と稼働時間の前提は、自分の地域の公開料金で置き直してください。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| shared-streaming-studio-growth-pricing-utilization L24 | この記事は、スタジオを運営する側の事業者向けに料金と稼働の推定を整理したものです。 | 一致 | 本文末（推定の注記）と同じ内容 |
| shared-streaming-studio-growth-pricing-utilization L25 | スタジオを借りたい場合は[防音スペースのレンタルの種類と料金の比べ方](/ja/soundproof-rental/so… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| shared-streaming-studio-growth-pricing-utilization L218 | 個人が時間で借りるときの料金の比べ方は、[防音スペースのレンタルは5種類](/ja/soundproof-rental/… | 一致 | space-rental-guide の H2「防音スペースのレンタルは5種類」と一致 |
| female-streamer-privacy-soundproof L16 | 親フラは、配信前に終わる時刻を家族に伝え、鍵と「配信中」の目印で防げます。 | 出典なし | 助言の断定。knowledge に行なし |
| female-streamer-privacy-soundproof L17 | 声や生活音・環境音からの身バレは、ボイスチェンジャーと窓・ドアのすき間対策で手がかりを減らします。 | 出典なし | 同上（ボイスチェンジャー） |
| female-streamer-privacy-soundproof L38 | ## 実家・同棲中の「親フラ」を防ぐ | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L39 | 親フラ対策は、配信前に<strong>終わる時刻と、入室を控えてほしいこと</strong>を家族や同居人に伝えるところ… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L40 | > 「今から声を録るね。22時まで部屋に入るのを待ってもらえる？ 急ぎならメッセージしてね。」 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L41 | ### 親フラ防止：鍵と目印 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L42 | 配信中は、必ず部屋の鍵をかけます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L43 | 鍵がない部屋なら、ドアストッパーで内側から開かなくする方法もあります。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L44 | 部屋の外に「配信中（入室禁止）」の札をかけたり、ON AIRランプを点けたりすると、家族にも分かりやすくなります。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L45 | ### 物理対策：ドアと壁 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L46 | 入室を控えてもらったうえで、生活音の入り込みや声の音漏れが気になるなら、ドアの隙間も見直します。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L47 | - <strong>ドア下と枠の隙間をふさぐ</strong> : モヘアタイプやゴムタイプの隙間テープを、ドアの下と枠… | 出典なし | モヘア・ゴムの隙間テープ。knowledge に行なし |
| female-streamer-privacy-soundproof L48 | - <strong>隣室側の壁に家具を置く</strong> : 隣の部屋で家族が寝ているなら、その壁側に本棚やタンスを… | 出典なし | 服・本の家具の吸音・遮音。knowledge に行なし |
| female-streamer-privacy-soundproof L49 | ドアの下や枠のすき間をどの順番でふさぐかは、[ドアの防音対策は隙間から](/ja/diy/door-soundproof… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L50 | <AffiliateCard slug="gap-tape-meicyan" /> | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L51 | ### 家族との取り決め | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L52 | 活動名を伝えにくい場合は、「声を録る作業中で、話し声が入ると録り直しになる」と理由を添えます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L53 | 終わる時刻が読めない日は、ランプを消したら入室できる、と家族や同居人と決めておきます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L54 | 親に防音リフォームの費用を相談したい場合は、[実家暮らし配信者の防音リフォーム交渉](/ja/creator/famil… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L55 | 親を起こさない配信の工夫は、[同居人がいる家で配信する](/ja/creator/parenting-streamer-… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L56 | ### 深夜の小声テクニック | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L57 | 深夜は、声を単に小さくするのではなく、機材側で「ささやき声」の演出に変えます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L58 | 1. <strong>マイクを口元に近づける</strong> : ゲインを下げて、口元ぎりぎりまで寄せます（ポップガー… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L59 | 2. <strong>コンプレッサーを掛ける</strong> : 小さな声を持ち上げて、音量を均一にします。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| female-streamer-privacy-soundproof L60 | 3. <strong>ノイズ除去を使う</strong> : ゲインを上げるとエアコン音を拾うため、NVIDIA Bro… | 出典なし | NVIDIA Broadcast（固有名詞）。knowledge に行なし |
| female-streamer-privacy-soundproof L61 | 親密な雰囲気が出せれば、視聴者には魅力に、家族には静かな夜になります。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| bass-trap-installation-guide L18 | ベーストラップ（バストラップ）は、部屋の角に置いて低音の響き残りを減らす、厚い吸音材のパネルです。 | 出典なし | 定義。knowledge に行なし |
| bass-trap-installation-guide L19 | 自作なら、50mm厚のグラスウールボードを3枚重ねた150mm厚を木枠（外寸641×946mm）に収め、角をまたいで置い… | 出典なし | 50mm×3枚・木枠外寸 641×946mm。knowledge に行なし。計算は合う（605+36=641、910+36=946） |
| bass-trap-installation-guide L26 | ## ベーストラップとは？自作は厚い吸音材を角に置いて試す | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| bass-trap-installation-guide L55 | <strong>材料の公表規格を使った構成案で、完成品の吸音性能や強度を測定で確かめた設計図ではありません。</stro… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| renter-parent-house-soundproofing L70 | 遮音シートの継ぎ目の重ね方やコンセントまわりの処理など、貼る手順そのものは、[遮音シートを壁に貼る方法](/ja/diy… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| renter-parent-house-soundproofing L104 | 窓のサッシのすき間から外の音が入るなら、貼ってはがせる隙間テープとポリカの内窓を、[窓の防音DIYは内窓と隙間から](/… | 出典なし | 貼ってはがせる隙間テープ・ポリカ内窓。knowledge に行なし |
| renter-parent-house-soundproofing L114 | 実家で扉ごと替えられるなら、[室内の防音ドアに交換するには？](/ja/soundproof-room/interior… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| sound-insulation-sheet-effect L149 | 遮音シートの重さを支えるフレームの補強は、[遮音シートの重さで自作ブースが歪まないフレームの組み方](/ja/diy/s… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-curtain-effect L139 | 玄関や部屋のドアから入る音なら、カーテンより先にドアのすき間を、[ドアの防音対策は隙間から](/ja/diy/door-… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-curtain-effect L250 | 内窓で何dB下がるか、どの条件の数字かは、[内窓の防音効果](/ja/soundproof-room/shanon-vs… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-sheet-heavy-diy-tips L2 | title: "遮音シートの重さで自作ブースが歪まないフレームの組み方｜総重量の計算・木材・固定" | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-sheet-heavy-diy-tips L3 | description: "遮音シートで自作ブースを作るときのフレームの組み方を解説します。面密度×面積で総重量を出す計… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-sheet-heavy-diy-tips L14 | 遮音シートで自作ブースを作るなら、先に「面密度×面積」で総重量を出し、2x4材の柱と筋交い・押さえ板で面で受けます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-sheet-heavy-diy-tips L16 | 5kg/㎡のシートを幅2m×高さ2.4mに張ると約24kg、10kg/㎡なら約48kgです。 | 出典なし | 5・10kg/㎡・24kg・48kg。計算は合う（5×4.8、10×4.8）。市販の面密度は knowledge で 2.0〜4.2kg/㎡（sound-insulation-sheet F01〜F04） |
| soundproof-sheet-heavy-diy-tips L18 | DIY向けのシートは1㎡あたり数kgからで、ロール1本で20kgを超えるものまであります。 | 一致 | 面密度 2.0〜4.2kg/㎡（sound-insulation-sheet F01〜F04）・1巻 20〜30kg（F02・F04）と一致 |
| soundproof-sheet-heavy-diy-tips L20 | 軽くて高性能なシートは物理的に存在しにくく、重さを受ける構造は先に決めておく必要があります。 | 出典なし | 断定。knowledge に行なし |
| soundproof-sheet-heavy-diy-tips L22 | その重さを甘く見ると、フレームの歪みや固定部の破断につながります。 | 出典なし | 断定。knowledge に行なし |
| soundproof-sheet-heavy-diy-tips L24 | 何dB下がるかの試算と質量則は、[遮音シートは効果ある？6畳の壁1面で試算した改善量](/ja/diy/sound-in… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-sheet-heavy-diy-tips L28 | ## 遮音シートの総重量を出す荷重計算の具体例 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-sheet-heavy-diy-tips L41 | - <strong>断面の考え方</strong> : 木材は断面が大きいほど曲げに対する強度（断面二次モーメント）が増… | 出典なし | 2x4 材 約38×89mm。knowledge に行なし（一般の寸法） |
| soundproof-sheet-heavy-diy-tips L47 | 断面の大きい木材や金属パイプから比べます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-sheet-heavy-diy-tips L66 | ## よくある失敗 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-sheet-heavy-diy-tips L68 | 組み上げる前に、次の4つに当てはまらないかを最後に確かめます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-sheet-heavy-diy-tips L70 | - <strong>骨組み不足</strong> : 柱断面が小さく、シートの荷重で変形する。特に天井付近に重量シートを… | 出典なし | 失敗の断定。knowledge に行なし |
| soundproof-sheet-heavy-diy-tips L71 | - <strong>固定不足</strong> : 針やテープだけで保持し、自重で脱落する。仮固定の状態のまま「とりあえ… | 出典なし | 同上 |
| soundproof-sheet-heavy-diy-tips L72 | - <strong>荷重集中</strong> : 床や天井の特定の点に局所負荷がかかる。柱の本数が少ない、または間隔が… | 出典なし | 同上 |
| soundproof-sheet-heavy-diy-tips L73 | - <strong>水平が取れていない</strong> : フレームが垂直・水平に正しく組まれていないと、重量シートの… | 出典なし | 同上 |
| soundproof-sheet-heavy-diy-tips L85 | 3畳の箱の材料費は[3畳の防音室を10万円で自作できる？材料費の試算](/ja/diy/three-tatami-boo… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| three-tatami-booth-100k L200 | 遮音シートの重さとフレームの組み方は、[遮音シートの重さで自作ブースが歪まないフレームの組み方](/ja/diy/sou… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-reform-cost-by-tatami L22 | 見積もりを受け取って「この金額は高すぎるのでは」と感じている方は、まず下の早見表で自分の条件の位置を確かめ、そのあとで[… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-reform-cost-by-tatami L127 | 工期は、防音工事の匠が6畳のピアノ室で7〜14日、ホームシアター・カラオケで14日以上としています。 | 出典なし | 匠の工期 6畳ピアノ室7〜14日・14日以上。knowledge に行なし（HEAD 同文） |
| soundproof-reform-cost-by-tatami L128 | マンションは管理組合への申請期間が工期の前に加わります。 | 出典なし | 管理組合の申請期間。knowledge に行なし |
| soundproof-reform-cost-by-tatami L204 | 防音室は気密性が高く、換気が足りないと息苦しさや結露・カビの原因になります。 | 出典なし | 結露・カビの断定。knowledge に行なし |
| soundproof-reform-cost-by-tatami L206 | 換気口は音が漏れやすい場所でもあるため、見積もりを下げるために換気の仕様を落とさず、消音ダクトなどが費用に含まれているか… | 出典なし | 消音ダクトの断定。knowledge に行なし |
| soundproof-reform-cost-by-tatami L208 | 換気扇の選び方は[防音室の換気扇・換気口](/ja/soundproof-room/soundproof-room-ve… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-reform-cost-by-tatami L243 | - <strong>含まれない費用</strong> : 解体・補強・エアコン本体・照明器具・空調・防災設備・申請手続き… | 出典なし | エアコン本体・照明・空調・防災設備の明記。knowledge に行なし |
| soundproof-reform-cost-by-tatami L250 | 相見積もりの進め方と契約前のチェックリストは[防音リフォーム業者の選び方｜失敗しない相見積もりと契約前チェック](/ja… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-reform-cost-by-tatami L252 | <LeadOfferBox offer="reform-estimate" scene="room" /> | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-reform-cost-by-tatami L254 | ## 補助金・ローン・税の確認先 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-reform-cost-by-tatami L256 | 楽器演奏のための防音室リフォームは、補助金の対象にならないことが多いです。補助が出るのは、空港・基地・幹線道路の周辺など… | 出典なし | 補助の対象は空港・基地・幹線道路。knowledge に行なし |
| soundproof-reform-cost-by-tatami L258 | 自宅が対象区域かどうかは[うちの家は対象？防音工事の補助金エリアの調べ方](/ja/money/soundproof-s… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-reform-cost-by-tatami L260 | 支払い方法は[防音室のローン・分割払いの比べ方](/ja/money/soundproof-room-loan-guid… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-subsidy-check-guide L3 | description: "防音工事の補助金が出る対象エリアか調べる方法を解説。空港・自衛隊基地・幹線道路の周辺で助成を… | 出典なし | 空港・自衛隊基地・幹線道路、羽田・伊丹・環七環八。knowledge に行なし（description） |
| soundproof-subsidy-check-guide L185 | 騒音区域の外でも、国の「先進的窓リノベ2026事業」は居住エリアの制限なく使えます（[環境省](https://www.… | 出典なし | 先進的窓リノベ2026 は F01〜F10 にあるが「居住エリアの制限なし」の行なし |
| soundproof-subsidy-check-guide L187 | 申請の主体・期限・対象期間は[防音室の補助金2026年最新版](/ja/money/soundproof-subsidy… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-subsidy-check-guide L189 | 自分で試す窓の対策は[窓の防音DIY](/ja/diy/diy-internal-window-road-noise-r… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-subsidy-check-guide L201 | ## データセンターの騒音に、防音工事の補助はある？ | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-subsidy-check-guide L203 | データセンターの騒音には、空港のような防音工事の補助は見当たりません。 | 出典なし | データセンターに補助が見当たらない。knowledge に行なし（移し先と同趣旨） |
| soundproof-subsidy-check-guide L205 | 騒音源と規制、住民の側から見た騒音は[データセンターの騒音対策](/ja/business/datacenter-sou… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| bouon-rental-market-guide L18 | 防音賃貸は、防音ドアや二重窓など、音が伝わりにくいように設計した賃貸物件で、遮音性能（D値）を示す物件が多いです。 | 出典なし | 防音賃貸の定義・D値の断定。knowledge に行なし |
| bouon-rental-market-guide L20 | 「楽器可」は、決めた条件で演奏を許す契約で、遮音の性能を保証するものではありません。 | 出典なし | 「楽器可」は保証でない。knowledge に行なし |
| bouon-rental-market-guide L21 | 選ぶときは、家賃とD値に加え、出したい音と使える時間を合わせます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| bouon-rental-market-guide L37 | ／ <strong>家賃</strong> ／ 首都圏の調査では一般賃貸より+17%〜+100%（エリアで差）。[調査報… | 出典なし | +17〜100%。旧メモ research §4 と同値（legacy のため knowledge にない扱い）。右列の「一般物件とほぼ同等〜+10%」は行なし |
| bouon-rental-market-guide L45 | 「楽器可」という条件を調べたとき、演奏の許可と遮音性能は別だと知ったのが、この記事の出発点でした。 | 出典なし | 筆者の体験（「楽器可」と演奏許可の違いを知った）。筆者の記録に根拠なし。CLAUDE.md の体験の扱いに当たる |
| bouon-rental-market-guide L56 | ／ <strong>D-65〜70</strong> ／ ほぼ完全に遮断される ／ 24時間演奏・歌唱・ドラム ／ | 出典なし | D-65〜70 とほぼ遮断。knowledge に D 値の表なし（旧メモに D-70 前後のみ） |
| bouon-rental-market-guide L71 | ミュージション1Kの下限（掲載家賃）でみると、首都圏の中央値は10.3万円です。 | 出典なし | 中央値 10.3万（旧メモ research §2、既存 cost-performance 記事と同値） |
| bouon-rental-market-guide L75 | ／ エリア ／ 代表エリア ／ 1K下限のレンジ ／ 中央値 ／ | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| bouon-rental-market-guide L76 | ／ :--- ／ :--- ／ :---: ／ :---: ／ | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| bouon-rental-market-guide L77 | ／ <strong>都心・人気エリア</strong> ／ 下北沢・早稲田・世田谷・板橋駅前 ／ 12.7〜16.3万円… | 出典なし | 都心 12.7〜16.3・13.2（旧メモ research §3-1 と同値） |
| bouon-rental-market-guide L78 | ／ <strong>23区北部・西部</strong> ／ 野方・西台・江古田・下赤塚 ／ 7.9〜10.8万円 ／ <… | 出典なし | 23区北部・西部 7.9〜10.8・9.8（旧メモ §3-1 と同値） |
| bouon-rental-market-guide L79 | ／ <strong>埼玉・多摩西部</strong> ／ 川越・小平・志木・朝霞 ／ 6.7〜8.5万円 ／ <stro… | 出典なし | 埼玉・多摩西部 6.7〜8.5・8.0（旧メモ §3-1 と同値） |
| bouon-rental-market-guide L80 | ／ <strong>神奈川・千葉</strong> ／ 川崎・登戸・武蔵中原・千葉駅前 ／ 9.2〜10.5万円 ／ <… | 出典なし | 神奈川・千葉 9.2〜10.5・9.8（旧メモ §3-1 と同値） |
| bouon-rental-market-guide L82 | 出典：当サイトの調査（2026年6月24日時点）。ミュージション公式掲載の1K下限26棟を、エリアのまとまりごとに集計し… | 出典なし | 2026年6月24日・26棟（旧メモ research と同じ日付・棟数） |
| bouon-rental-market-guide L84 | 集計の見方と、郊外でも上乗せ率が大きい理由は、[防音賃貸のコスパ記事](/ja/soundproof-rental/so… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| bouon-rental-market-guide L85 | 関西・その他の地域は、地域ごとのガイドで相場を確認できます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| bouon-rental-market-guide L137 | ／ <strong>5年後の損益</strong> ／ ゼロ（賃料の累積のみ） ／ 売れば購入額の一部が戻る ／ | 出典なし | 5年後の損益ゼロ・売ると一部が戻る。knowledge に行なし |
| bouon-rental-market-guide L138 | 何年住めば購入と同じ額になるかは、試算が要ります。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| bouon-rental-market-guide L141 | 損益分岐点は、次の記事で確認できます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| bouon-rental-market-guide L217 | 3. <strong>居住期間ごとの損益分岐点を試算してから、防音賃貸と一般賃貸＋防音室購入を比較する</strong> | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-rental-cost-performance-guide L2 | title: "防音賃貸の家賃相場は？首都圏1Kの中央値は10.3万円、通勤込みの実質コストで比べる" | 出典なし | 中央値 10.3万（旧メモ research と同値） |
| soundproof-rental-cost-performance-guide L3 | description: "首都圏の防音賃貸（ブランド防音1K）は、家賃下限の中央値が10.3万円、幅は6.7万〜16.… | 出典なし | 10.3万・6.7〜16.3万・26棟（旧メモ一致） |
| soundproof-rental-cost-performance-guide L16 | 首都圏の防音賃貸（ブランド防音の1K）は、家賃下限の中央値が<strong>10.3万円</strong>で、幅は6.7… | 出典なし | 同上（MUSISION 26棟・2026年6月） |
| soundproof-rental-cost-performance-guide L18 | エリア別の中央値は、都心が13.2万円、23区北部・西部が9.8万円、埼玉・多摩西部が8.0万円で、防音の上乗せ（防音プ… | 出典なし | 都心13.2・23区北部西部9.8・埼玉8.0・プレミアム30〜60%（旧メモ §3-1・§1 と同値） |
| soundproof-rental-cost-performance-guide L20 | 防音室そのものの価格を知りたい方は、[防音室の値段・価格相場](/ja/money/soundproof-room-pr… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-rental-cost-performance-guide L47 | 家賃を比べるときは、D値を開示するブランド防音賃貸（MUSISIONなど）だけを並べます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-rental-cost-performance-guide L49 | <strong>「楽器可」は遮音性能の保証ではありません。</strong>違いは[防音賃貸の全国の家賃相場と選び方](… | 出典なし | 「楽器可は遮音性能の保証でない」。knowledge に行なし |
| soundproof-rental-cost-performance-guide L72 | 個別の物件の実例では、下北沢が1K下限16.25万円（2025年築・駅徒歩3分）、登戸が10.5〜11.9万円、千葉駅前… | 出典なし | 下北沢 16.25万（2025年築・徒歩3分）・千葉駅前 10.0万（2021年築・徒歩2分）は旧メモと一致。登戸 10.5〜11.9万の 11.9 は knowledge にも既存記事の出典もない（旧メモは 10.50 のみ） |
| soundproof-rental-cost-performance-guide L73 | 東京エリアの詳細は[東京の防音賃貸相場2026｜エリア別の家賃目安・失敗しない選び方](/ja/local/tokyo-… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-rental-cost-performance-guide L154 | 家賃相場は、住む人の生活パターンで最適なエリアが変わります。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-rental-cost-performance-guide L156 | ／ 人 ／ エリア ／ 家賃帯（1K） ／ 詳しい記事 ／ | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-rental-cost-performance-guide L157 | ／ :--- ／ :--- ／ :--- ／ :--- ／ | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-rental-cost-performance-guide L158 | ／ 音大生・プロ奏者 ／ 国立・早稲田・下北沢 ／ 10〜16万円 ／ [音大生の物件探し](/ja/soundproo… | 出典なし | 音大生 国立・早稲田・下北沢 10〜16万（旧メモ §7-2 と一致） |
| soundproof-rental-cost-performance-guide L159 | ／ VTuber・ゲーム配信者 ／ 野方・西台・千葉駅前・江古田 ／ 10〜13万円 ／ [配信者向け賃貸の選び方](/… | 出典なし | VTuber 野方・西台・千葉 10〜13万（旧メモは千葉駅前・江古田の記載なし） |
| soundproof-rental-cost-performance-guide L160 | ／ 会社員（週3出社） ／ 武蔵中原・登戸・下赤塚・溝の口 ／ 10〜12万円 ／ 上の通勤表 ／ | 出典なし | 会社員 武蔵中原・登戸・下赤塚 10〜12万（旧メモは溝の口の記載なし） |
| soundproof-rental-cost-performance-guide L161 | ／ コスパ最優先（待ちは許容） ／ 川越・小平・志木・朝霞 ／ 7〜10万円 ／ [防音賃貸で一人暮らしをするときの予算… | 出典なし | コスパ 川越・小平・志木 7〜10万（旧メモは朝霞の記載なし） |
| soundproof-rental-cost-performance-guide L163 | 会社員は、家賃が2万円安い郊外でも、通勤の乗り換えが2回以上増えると実質コスパが悪化しやすいです。 | 出典なし | 家賃2万円安い・乗り換え2回。knowledge に行なし |
| soundproof-rental-cost-performance-guide L165 | コスパ最優先の場合は、ウェイティング期間と審査準備を先に確かめます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-rental-cost-performance-guide L169 | ブランドごとの家賃帯と特徴は、[防音賃貸のおすすめブランド比較](/ja/soundproof-rental/sound… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-rental-cost-performance-guide L171 | MUSISIONのウェイティング登録者は<strong>12,000名超</strong>です（2026年1月、[名鉄都… | 出典なし | 旧メモは13,000人超（2026年4月）で食い違う。既存の report-japan-soundproof-rental-market-needs・bouon-rental-market-guide は 12,000名超（2026年1月）で一致 |
| soundproof-rental-cost-performance-guide L181 | エリアは、次の5ステップで決めます。 | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| soundproof-rental-cost-performance-guide L213 | ／ <strong>実用性</strong> ／ 安くても入れるか ／ ウェイティング12,000名超。安い郊外ほど築古… | 出典なし | 同上（12,000名超） |
| soundproof-space-rental-guide L108 | 貸す側（配信スタジオの事業や時間貸し）の動きは、[シェア型配信スタジオの利用料金と稼働率](/ja/business/s… | 一致 | shared-streaming 記事の題（利用料金と稼働率）と内容が合う |
| construction-types-cost-comparison L44 | 窓なら、交換の前に今の窓へ内窓を足す方法を、[内窓の防音効果](/ja/soundproof-room/shanon-v… | 対象外 | リンクの誘導 |
| construction-types-cost-comparison L45 | 工事の前に試すなら、[窓の防音DIYは内窓と隙間から](/ja/diy/diy-internal-window-road… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| shanon-vs-bouon-window L6 | lastmod: "2026-12-14" | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| shanon-vs-bouon-window L15 |   - bl-products-window-work-scope#F01,F02,F03,F04,F05,F06,F0… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| shanon-vs-bouon-window L56 | ### 内窓・ガラス交換・外窓交換は工事の範囲が違う | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| shanon-vs-bouon-window L57 | 内窓は今の窓を残して室内側に窓を1枚足す工事、ガラス交換は今のサッシを残してガラスだけ入れ替える工事、外窓交換（カバー工… | 一致 | window-work-scope F01・F02・F04・F06・F07・F08 の工事の呼び方と範囲 |
| shanon-vs-bouon-window L58 | 3つの工事を同じ条件で比べた公表値は見つかっていないので、何dB違うかは書けません。工事の大きさと、今の窓が残るかで比べ… | 出典なし | 「同じ条件の公表値は見つからない」の行なし（window-work-scope の注記 F09 と同方向） |
| shanon-vs-bouon-window L59 | ／ 工事 ／ 工事の範囲 ／ 今の窓は残るか ／ 工期の目安（公式） ／ | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| shanon-vs-bouon-window L60 | ／ :-- ／ :-- ／ :-- ／ :-- ／ | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
| shanon-vs-bouon-window L61 | ／ 内窓を足す ／ 今の窓の室内側に、窓を1枚取り付ける ／ 残る（既設の窓はそのまま） ／ 1窓あたり約60分（LIX… | 一致 | 内窓 約60分（F03 LIXIL・F07 YKK）。今の窓は残る（F02） |
| shanon-vs-bouon-window L62 | ／ ガラスだけ交換 ／ 今のサッシはそのまま、ガラスだけ複層ガラスなどに入れ替える ／ サッシは残る。サッシの断熱性・気… | 一致 | ガラスだけ 30〜60分（F09 YKK）。サッシは残る（F09） |
| shanon-vs-bouon-window L63 | ／ 外窓ごと交換（カバー工法） ／ 今の窓枠の上に新しい窓枠と窓をかぶせる。壁は壊さない ／ 窓枠は残り、窓は替わる ／… | 一致 | カバー工法 約1時間（F06 LIXIL）〜半日（F08 YKK）。壁は壊さない（F06・F08） |
| shanon-vs-bouon-window L64 | 出典: LIXIL・YKK AP の公式サイト（2026年12月に確認）。工期は会社・商品・現場で違い、現地の調査で決ま… | 一致 | 確認日 2026-12-14（F03・F06・F07・F08・F09）。会社・商品・現場で違うの注記あり |
| shanon-vs-bouon-window L65 | 賃貸で外窓ごと替える工事は、先に管理会社やオーナーに相談できるかを確かめてください。工事の前に自分で試すなら、[防音のた… | 対象外 | 事実を含まない（見出し・助言・リンク・誘導） |
