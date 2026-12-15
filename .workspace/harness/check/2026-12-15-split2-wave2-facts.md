# 長文の分解 第2弾・第2波の事実の照合（2026-12-15）

- 対象: `src/content/ja/` の新規6本と、直した6本（`git diff` で変わった行）。行番号は作業ツリー（変更後）の行。
- 照合先の順番: 1) frontmatter `research` の knowledge の行（`.workspace/.data-set/knowledge/`）、2) 親記事の元の記述（`git show HEAD:<path>`）、3) 計算（検算）。
- 結果の意味:
  - **一致**: knowledge の行と一致、または計算で一致
  - **一致（HEAD のみ）**: knowledge に行がない。親記事の元の記述と同じで、出典は元記事のまま
  - **不一致**: 値・確認日が knowledge と違う
  - **照合先なし**: knowledge にも元の記述にもない（一般論・助言・当サイトの目安・筆者の体験など）
- 記事の略: collab = creator/collab-streaming-soundproof-space ／ tuning = diy/room-tuning-basics ／ bass = diy/bass-trap-installation-guide ／ standing = diy/room-standing-wave-calculation ／ diffuser = diy/room-acoustic-diffuser-over-absorption ／ effect = diy/sound-insulation-sheet-effect ／ compare = diy/sound-insulation-sheet-compare ／ partial = diy/sound-insulation-sheet-partial-coverage ／ booth = soundproof-room/streaming-gaming-booth-size ／ compact = soundproof-room/compact-booth-under-1-5-tatami ／ remote = creator/podcast-remote-recording-delay-echo ／ mic = creator/podcast-two-person-microphone-audio-interface

## 1. 新規: diy/room-standing-wave-calculation（standing）

| 記事 | 行 | 主張 | 照合先 | 結果 |
|---|---|---|---|---|
| standing | 15 | 6畳（3.6×2.7、天井2.4）の定在波は47・63・71Hz付近 | 計算: 340÷7.2=47.2、340÷5.4=63.0、340÷4.8=70.8 | 一致（計算） |
| standing | 17・164・184 | 式 f＝340÷(2×L) | 計算。340 の出どころは HEAD tuning L233〜237 | 一致（HEAD のみ） |
| standing | 31 | 農林水産省の資料に空気中の音速は約340m/s | HEAD tuning L235（knowledge なし） | 一致（HEAD のみ） |
| standing | 39〜41 | 2倍の周波数 94・126・142Hz | 計算: 94.4、125.9、141.7 | 一致（計算） |
| standing | 45 | エレキベース E1 約41Hz、A1 約55Hz | 音名の周波数（一般）。HEAD tuning の削除行にも同文 | 一致（HEAD のみ） |
| standing | 55〜59 | 早見表 3.0m→57、3.3m→52、3.9m→44、4.2m→40、4.5m→38Hz | 計算: 56.7、51.5、43.6、40.5、37.8（四捨五入で一致） | 一致（計算） |
| standing | 84 | 47Hz は壁から1.8m（3.6÷2）の中央で弱い | 計算（定在波の節の位置） | 一致（計算） |
| standing | 90 | QSC: 400Hz以下、壁1面で最大6dB、隅3面で最大18dB | HEAD tuning L73（knowledge なし） | 一致（HEAD のみ） |
| standing | 100 | 20℃で約344m/s（331.5＋0.61×20＝343.7）、約1%高く、3.6mで47→48Hz | 計算: 343.7÷340＝1.011、343.7÷7.2＝47.7→48。近似式は HEAD tuning L237 | 一致（計算） |
| standing | 114 | GIK: 低音の吸音には厚い吸音材、隅は厚い広帯域のベーストラップが中心 | HEAD tuning L283（knowledge なし） | 一致（HEAD のみ） |
| standing | 116 | PHILE WEB: 低音は吸音が難しい | HEAD tuning L115（knowledge なし） | 一致（HEAD のみ） |
| standing | 118 | 「私なら…ベーストラップを検討」 | 筆者の判断文。事実ではない | 照合先なし |

## 2. 新規: diy/room-acoustic-diffuser-over-absorption（diffuser）

このファイルには `research:` がない。元の記述は HEAD tuning。

| 記事 | 行 | 主張 | 照合先 | 結果 |
|---|---|---|---|---|
| diffuser | 21・25・31 | 声が鼻が詰まったように艶を欠く＝吸音が多め。柏手が1発で収まらず声がビンビン＝反射が大きい | HEAD tuning L145〜147 | 一致（HEAD のみ） |
| diffuser | 23 | PHILE WEB: 声や柏手で響きを確かめる方法 | HEAD tuning L143 | 一致（HEAD のみ） |
| diffuser | 34 | PHILE WEB: 厚い吸音パネルで覆うと、ボソボソと味気なくなる | HEAD tuning L297 | 一致（HEAD のみ） |
| diffuser | 36・44 | Violet Recording: 完全にデッドな部屋は疲れやすい／息苦しければ吸音の一部を拡散に替える | HEAD tuning L301・L303 | 一致（HEAD のみ） |
| diffuser | 43 | 反射を足す小さな方法: 床にビニールシート、壁に絵（PHILE WEB） | HEAD tuning L305 | 一致（HEAD のみ） |
| diffuser | 47 | 響きを本質的に伸ばすには本棚を別室へ移すような大がかりな対策（PHILE WEB） | HEAD tuning L307 | 一致（HEAD のみ） |
| diffuser | 63・65 | GIK: 吸音は反射を減らし、拡散は反射を残して散らす。活気を残したいときの選択肢 | HEAD tuning L101 | 一致（HEAD のみ） |
| diffuser | 67 | 拡散体の効果は主に高音域、下限は大きさと深さで決まる（Violet Recording） | HEAD tuning L311 | 一致（HEAD のみ） |
| diffuser | 77・111 | Violet Recording: 拡散体には耳から距離が要り、小さな部屋では足りないことが多い | HEAD tuning L105 | 一致（HEAD のみ） |
| diffuser | 93・119 | 本棚: 凹凸で反射が散らばる、性能の公表値はない、低音には効きにくい | HEAD tuning L325 | 一致（HEAD のみ） |
| diffuser | 81・113 | 6畳は天井と左右の一次反射面を先に吸音し、詰まったら拡散を足す | HEAD tuning L313（筆者の順番の提案） | 一致（HEAD のみ） |
| diffuser | 101 | 壁に貼るなら賃貸は管理会社に確認 | 助言 | 照合先なし |

## 3. 新規: diy/sound-insulation-sheet-partial-coverage（partial）

| 記事 | 行 | 主張 | 照合先 | 結果 |
|---|---|---|---|---|
| partial | 19・45 | 全面約1.9dB、半分約0.8dB、4分の1約0.4dB（CZ-12、石膏ボード1枚） | 計算: 0.646 から 10log(1/0.823)=0.85、10log(1/0.911)=0.40 | 一致（計算） |
| partial | 35 | 石膏ボード12.5mm 1枚、面密度 8.5kg/m² | knowledge sound-insulation-sheet F18（14kg÷1.656≈8.45） | 一致 |
| partial | 35・76・120 | CZ-12 の面密度 2.1kg/m²、厚さ 1.2mm、幅 940mm | F12（2.1、1.2mm）、F02・F22（940mm×10m） | 一致 |
| partial | 39〜42 | 表: 音の通りやすさ 0.646／0.735／0.823／0.911、改善量 1.9／1.3／0.8／0.4 | 計算: 75%→0.735、50%→0.823、25%→0.911（0.75×0.646＋0.25 の式で一致） | 一致（計算） |
| partial | 58・62・64・66 | 10^(−1.9/10)＝0.646、0.5×1＋0.5×0.646＝0.823、改善量0.8dB、0.911 で0.4dB | 計算 | 一致（計算） |
| partial | 74・76 | 壁1面 2.4×3.6＝8.64m²、CZ-12 1本 0.94×2.4＝2.256m²（約26%） | 計算 | 一致（計算） |
| partial | 80〜83 | 1本 4.7kg／0.4dB、2本 9.5kg／0.9dB、3本 14.2kg／1.4dB、4本 18kg／1.9dB | 計算: 2.256×2.1、改善量 0.42・0.89・1.41・1.9 | 一致（計算） |
| partial | 85 | 4本で3.76m、壁幅3.6mを超える | 計算 | 一致（計算） |
| partial | 87・89 | 10m巻で2.4m×4本（9.6m）とれる | 計算。10m 巻は F16・F22 | 一致（計算） |
| partial | 91・183 | 10m巻 7,700円（くらしのもり） | knowledge F16、F22 | 一致 |
| partial | 91 | 7,700円の確認日は2026年11月10日 | knowledge F16 の確認日は 2026-11-28 | 不一致（確認日のみ） |
| partial | 91 | 税込か税別かは見つからなかった | knowledge F16（税込・税別の記載なし） | 一致 |
| partial | 101・109・200 | 上限 10log(1/(1−貼る割合))：75%→6.0、50%→3.0、25%→1.2dB | 計算 | 一致（計算） |
| partial | 113〜118 | K-PROX（3.8kg/m²）の表 3.2・2.2・1.3・0.6dB、石膏ボードもう1枚の表 6.0・3.6・2.0・0.9dB | 計算（質量則 20log・面積平均）。K-PROX 3.8 は F13 | 一致（計算） |
| partial | 120 | K-PROX 面密度 3.8kg/m²、厚さ 1.6mm | knowledge F13 | 一致 |
| partial | 122 | 石膏ボード 14kg（910×1820mm）から約8.5kg/m² | knowledge F18 | 一致 |
| partial | 124 | CZ-12 全面 1.9dB は K-PROX 半分 1.3dB より大きい | 計算（表の値） | 一致（計算） |
| partial | 126 | 石膏ボードを足す工事は賃貸では管理会社の許可が前提 | 助言。knowledge にない | 照合先なし |
| partial | 141 | 隣の音の経路: コンセント、巾木、継ぎ目から回り込む | 一般論。knowledge にない | 照合先なし |
| partial | 147 | ゼオン化成: 遮音テープで目地を処理すると遮音性能が高まる | knowledge sound-insulation-sheet に行なし（F15 に記載なし）。HEAD effect L177 と同文 | 一致（HEAD のみ）※knowledge に行を足すこと |
| partial | 165 | ゼオン化成: 仮留めはアクリル系粘着テープ、ゴム系は避ける | knowledge F15 | 一致 |
| partial | 187 | 大建FAQ: 材料を2倍で改善は約5dB。聞こえる音を半分にするには約10dB | knowledge F11 | 一致 |
| partial | 193 | 半分に貼ったあと残りに貼ると全面の約1.9dB | 計算（全面と同じ式） | 一致（計算） |
| partial | 211・213 | ゼオン化成のページを2026年11月10日に確認 | knowledge F12・F13 の確認日は 2026-11-28 | 不一致（確認日のみ） |
| partial | 23 | 「隣から話し声が聞こえると…電話の声も聞こえているのかなと思って小声になります」 | `.workspace/.data-set/author-experience.md` に該当なし（同ファイル L23 は電話の響きの話） | 照合先なし ※筆者の記録の確認が必要 |
| partial | 25 | 遮音シートを貼るか迷い、剥がすことを考えて踏み出せていない | author-experience.md L25 | 一致 |
| partial | 27 | 遮音シートを使ったことがない | author-experience.md L25 | 一致 |
| partial | 70 | 理論上の目安。実際は構造・すき間・コインシデンス効果で変わる | 一般論。記事内リンク先は knowledge の別記事 | 照合先なし |

## 4. 新規: soundproof-room/streaming-gaming-booth-size（booth）

`research:` は bl-data-soundproof-room-co2-canon#C12,C14。

| 記事 | 行 | 主張 | 照合先 | 結果 |
|---|---|---|---|---|
| booth | 17・19 | 0.8畳の内寸 884×1,325mm、1.2畳の内寸 1,325×1,325mm | knowledge data/unit-room-canon U20・U21、products yamaha F47・F48・F60・F61 | 一致 |
| booth | 33 | ヤマハは0.8畳を「声楽の練習に適したサイズ」と案内 | knowledge にない。HEAD compact L96 と同文 | 一致（HEAD のみ） |
| booth | 34・82 | 机は幅880mm以下・奥行450mm以下に絞る | 当サイトの目安 | 照合先なし |
| booth | 35・74〜76 | 1.2畳は 1,325−600＝725mm、0.8畳は 884−600＝284mm、1.5畳は 1,766−1,200＝566mm | 計算 | 一致（計算） |
| booth | 48 | 壁パネル厚 59mm、0.8畳の外寸 1,002×1,443mm | 外寸 1,002×1,443 は knowledge F47。59mm は (1,002−884)÷2＝59（計算）。HEAD compact L34 にも同文 | 一致 |
| booth | 54〜56 | 内寸の床面積 1.17・1.76・2.34㎡、1.5倍 | 計算: 884×1,325＝1.171、1,325²＝1.756、1,325×1,766＝2.340、1.756÷1.171＝1.50 | 一致（計算） |
| booth | 58 | 寸法はヤマハ公式仕様ページ（2026年10月17日確認） | knowledge F60 は確認日 2026-12-10（値は一致） | 不一致（確認日のみ） |
| booth | 100 | 換気扇（有効換気量23㎥/h）で大人1人 約1,400ppm | knowledge C12・C14（1,377ppm） | 一致 |
| booth | 102 | 63%到達 0.8畳6分、1.2畳9分、1.5畳12分 | knowledge C14。計算: 2.2525÷23＝5.9分、3.448÷23＝9.0分、4.596÷23＝12.0分 | 一致 |
| booth | 110・186 | 音レントのエアコン付きプランは1.2・1.5・2.0畳にあり、0.8畳にはない（2026年10月17日確認） | knowledge data/unit-room-canon U40（エアコンあり USED のみ）。日付は U40 の確認日と違う | 一致（日付は不一致） |
| booth | 120 | 0.8畳のドアの有効開口は幅564×高さ1,758mm | knowledge にない。HEAD compact の同文 | 一致（HEAD のみ） |
| booth | 122 | 外開きのドアは65cm以上の開閉スペース | knowledge data/unit-room-canon U46 | 一致 |
| booth | 138 | OTODASU II（吸音材あり）の内寸 1,050mm四方 | knowledge products/danbocchi-otodasu-size-ventilation F11 | 一致 |
| booth | 140 | OTODASU の案内: 幅80〜100cmのデスクは入り、モニター1台までが目安 | knowledge にない。HEAD otodasu-voice-chat-test L96 | 一致（HEAD のみ） |
| booth | 142 | 置く場所は壁との隙間を含めて幅・奥行とも134cm以上 | HEAD otodasu-voice-chat-test L88（外寸約124cm＋10cm）。knowledge F10 の外寸は 1,230mm で、＋100mm は 1,330mm（133cm） | 不一致（約1cmの差。外寸の値を確かめる） |
| booth | 162 | ヤマハ Dr-35 の希望小売価格 0.8畳 770,000円、1.2畳 858,000円、差額 88,000円 | knowledge products yamaha-avitecs-cefine-ns-price F01・F03（差は計算） | 一致 |
| booth | 164 | 床面積は約1.5倍 | 計算（1.76÷1.17） | 一致（計算） |
| booth | 166・188 | 「私なら…1.2畳を先に比べます」など | 筆者の判断文 | 照合先なし |

## 5. 新規: creator/podcast-remote-recording-delay-echo（remote）

`research:` は bl-methods-podcast-remote-recording-tools#F01,F02,F03,F05,F06。

| 記事 | 行 | 主張 | 照合先 | 結果 |
|---|---|---|---|---|
| remote | 45・47・153 | ITU-T G.114（2003年5月版）の要約: 計画の上限は片方向400ms。双方向は小さい遅延でも影響 | knowledge methods/podcast-remote-recording-tools F01（facts #1: 旧記述の150msは誤り、本文は修正済み） | 一致 |
| remote | 53 | 有線LANは電波の影響を受けにくい（Wi-Fiより安定） | knowledge にない。HEAD collab の削除行と同文（facts #2: 未確認） | 一致（HEAD のみ） |
| remote | 54 | Bluetoothイヤホンは無線を経由して音が遅れることがある | knowledge にない（facts #3: 未確認） | 一致（HEAD のみ） |
| remote | 55・30 | スピーカーで流すとマイクが相手の声を拾いエコー・ハウリング | knowledge F03・F05（ヘッドホン推奨）（facts #9: 確認） | 一致 |
| remote | 61 | Zoomの「オリジナルサウンド」をオンにするとエコーキャンセルと音声フィルターが使われず、ノイズ抑制も無効（2026年12月に確認） | knowledge F02（KB0064198） | 一致 |
| remote | 63・65 | ノイズ抑制だけでなくエコーキャンセルも切れる。ヘッドホンで聞く収録に限る | knowledge F02・F03 | 一致 |
| remote | 67 | Zoomの別記事: エコーキャンセルをオフにするのはヘッドホンで音を分けるときなど。ヘッドホンを推奨 | knowledge F03（KB0059985） | 一致 |
| remote | 69 | 日本語版の画面の名前や場所は英語版と違うことがある | knowledge memo（日本語版は未確認） | 照合先なし |
| remote | 71・138 | 防音室ではノイズ抑制が強すぎると語尾が欠ける | knowledge にない（facts #5: 未確認、経験則） | 照合先なし |
| remote | 75 | 通話ツールの録音だけだと相手の声は通信を通った音声 | knowledge にない。HEAD collab の削除行と同文（facts #6: 未確認） | 一致（HEAD のみ） |
| remote | 77 | 手元の録音は通信を通る前の音声なので、通話が乱れても残る | 論理の説明。knowledge にない | 照合先なし |
| remote | 82・83 | 収録の頭に全員で手を1回叩いて波形の目印、サンプリング周波数をそろえる | knowledge にない。HEAD collab の削除行と同文（facts #7: 未確認。記事に「公式の資料までは確かめていない」と注記あり） | 一致（HEAD のみ） |
| remote | 90 | Riverside: 各参加者の端末で録音、録りながら小分けにアップロード、回線の変動の影響を受けない | knowledge F06 | 一致 |
| remote | 92 | Riverside: 非圧縮48kHz WAV対応、参加者ごとに別々に録る | knowledge F06 | 一致 |
| remote | 100 | 1人で話すだけなら0.8〜1畳クラスでも足りる | knowledge にない。HEAD collab L67 と同文 | 一致（HEAD のみ） |
| remote | 102 | 狭いブースは反射で声がこもりやすい。マイクの正面と背面に吸音材 | knowledge にない。HEAD collab L71 と同文 | 一致（HEAD のみ） |
| remote | 37 | 1人ずつ防音室に入る形は、声のかぶりが起きにくい | knowledge にない。HEAD collab L20・L40 と同文 | 一致（HEAD のみ） |
| remote | 112・114 | 遠隔収録の音質は、いちばん環境の悪い参加者の音で決まる | knowledge にない。HEAD collab の削除行と同文 | 一致（HEAD のみ） |
| remote | 118〜120 | ゲストへの3点（有線ヘッドホン、柔らかい物の近く、一定の音から離れる） | 助言。HEAD collab の削除行と同文 | 一致（HEAD のみ） |
| remote | 153 | 要約: G.114 の計画の上限は400ms | knowledge F01 | 一致 |

## 6. 新規: creator/podcast-two-person-microphone-audio-interface（mic）

`research:` は bl-methods-podcast-dynamic-vs-condenser-mic#F01,F02 と bl-products-podcast-two-input-audio-interfaces#F01,F02,F04,F05,F07。

| 記事 | 行 | 主張 | 照合先 | 結果 |
|---|---|---|---|---|
| mic | 30・33 | 1本共有は声量の差を後から直しにくく、離れた人の声が小さくなる。反響のある部屋で1本だと反響が乗る | knowledge にない。HEAD collab の削除行と同文（facts #10・#12: 未確認） | 一致（HEAD のみ） |
| mic | 35・139 | 継続するなら1人1本が基本 | knowledge にない。HEAD collab「1人1本が基本解」と同趣旨（facts #10: 未確認） | 一致（HEAD のみ） |
| mic | 47 | Shure: コンデンサーは背景ノイズや反射の少ない管理された静かな環境で最も力を発揮 | knowledge methods/podcast-dynamic-vs-condenser-mic F01 | 一致 |
| mic | 49 | Shure: ダイナミックは日常使いに合い、処理していない空間で録る人には合うことが多い | 同 F01 | 一致 |
| mic | 66 | コンデンサーは内部に電子回路があり、ファンタム電源が要る（バッテリー内蔵を除く） | 同 F02 | 一致 |
| mic | 68 | ダイナミックは電子回路がなく、ファンタム電源は要らない | 同 F02 | 一致 |
| mic | 70 | ダイナミックにかけても、現行機種は通常壊れない。取扱説明書で確認 | 同 F02 | 一致 |
| mic | 72 | ファンタム電源は、マイクを抜き差しする前にオフ | 同 F02 | 一致 |
| mic | 81・82 | 入力ごとの音量調整、入力ごとに別トラックとして録音ソフトへ送れるかの確認 | 一般論。knowledge にない | 照合先なし |
| mic | 95・97 | マルチトラックで送れるかは機種のドライバーと録音ソフトで決まる。この記事の3機種は未確認 | 記事の注記（facts #11: 部分確認）。knowledge の memo と一致 | 照合先なし |
| mic | 105 | Scarlett 2i2 4th Gen: マイクプリ2。UMC202HD: Midas設計のマイクプリ2基。EVO 4: EVOマイクプリ2 | products F01・F04・F07 | 一致 |
| mic | 106 | ファンタム電源: Scarlett あり、UMC202HD は +48V（切り替え式）、EVO 4 あり | products F01・F04・F07 | 一致 |
| mic | 107 | 最大録音形式: Scarlett 24bit/192kHz、UMC202HD 24bit/最大192kHz、EVO 4 最大24bit/96kHz | products F02・F05・F07 | 一致 |
| mic | 108 | 接続: Scarlett USB Type-C（USB 2.0）、UMC202HD USB 2.0 Type B（バスパワー）、EVO 4 USB 2.0（バスパワー） | products F02・F05・F07 | 一致 |
| mic | 109 | モニター: Scarlett ヘッドホン出力1・ループバックあり、UMC202HD ダイレクトモニター、EVO 4 ヘッドホン出力・ループバックあり | products F02・F05・F07 | 一致 |
| mic | 117 | UMC202HD: マイク入力ごとにXLRと標準フォーンのコンボ入力。ダイレクトモニターで遅れのないモニター | products F04・F05 | 一致 |
| mic | 119 | Scarlett: 同時入出力は、ループバック入力を含め4入力2出力と公式に書かれている | products F02（「4×2（ループバック入力を含む）」） | 一致 |
| mic | 121 | EVO 4 の入出力の本数は機能ページに書かれていない | products F07 | 一致 |
| mic | 123 | ファンタム電源が入力ごとに切り替えられるかは公式の文面から分からなかった | products F04・F07 の memo（未確認と記載） | 一致 |
| mic | 115 | 3機種とも2入力で、1人1本の使い方に仕様の上で合う | 上記 F01・F04・F07 からの判断 | 一致（計算） |
| mic | 39 | 2人が同じ部屋で録るときの「3:1の法則」 | HEAD collab L185 | 一致（HEAD のみ） |
| mic | 74 | 片方だけコンデンサーならファンタム電源が使える機材を選ぶ | 助言（F02 から導いた判断） | 照合先なし |

## 7. 直した記事（diff の変わった行）

| 記事 | 行 | 主張 | 照合先 | 結果 |
|---|---|---|---|---|
| collab | 83 | G.114 の要約: 計画の上限は片方向400ms。双方向は小さい遅延でも影響（150msを削除） | knowledge remote F01 | 一致 |
| collab | 85 | Zoom「オリジナルサウンド」はエコーキャンセルも切れる。ヘッドホンで聞く収録に限る | knowledge remote F02・F03 | 一致 |
| collab | 294 | 継続するなら1人1本のマイクと、人数分の入力のインターフェースが基本 | HEAD collab（削除行「1人1本が基本解」）。knowledge にない | 一致（HEAD のみ） |
| collab | 298 | 編集するポッドキャストはマルチトラック収録が基本 | HEAD collab（削除行「編集を前提とするポッドキャストでは、マルチトラック収録が基本」） | 一致（HEAD のみ） |
| bass | 161 | Spectroid（Android）: 無料、開発者 Carl Reinke、Google Play の最終更新 2022年9月7日、dBFS 表示、FAQ「校正された計測器にならない」 | knowledge にない。HEAD tuning L344（同文） | 一致（HEAD のみ） |
| bass | 162 | AudioTools（iPhone）: App Store 日本の表示 3,000円、iOS 15.0 以降、1/3・1オクターブ帯域、校正済みマイク（iTestMic）が案内されている | knowledge にない。HEAD tuning L345（同文） | 一致（HEAD のみ） |
| tuning | 107 | 音響拡散体が6畳に要るかは吸音しすぎた部屋の直し方で扱う | 記事内リンク（事実でない） | 照合先なし |
| tuning | 206 | 6畳は47・63・71Hz付近が溜まりやすい | 計算（standing 参照） | 一致（計算） |
| tuning | 208 | 向かい合う壁の間隔 L から f＝340÷(2×L) | 計算。HEAD tuning L233〜237 | 一致（HEAD のみ） |
| tuning | 210 | 反響と定在波は別の現象。主な対策の違い | HEAD tuning L219 の表 | 一致（HEAD のみ） |
| tuning | 218 | 天井は一次反射面の1つ。スピーカーと聴く位置のあいだの真上あたり | HEAD tuning L291 | 一致（HEAD のみ） |
| tuning | 220 | 反射を全部吸音すると艶を欠く（PHILE WEB、Violet Recording） | HEAD tuning L297・L301 | 一致（HEAD のみ） |
| tuning | 249 | スマホのマイクのアプリで対策の前後を比べる | HEAD tuning（削除行「2026年11月10日に確認した例」） | 一致（HEAD のみ） |
| effect | 153 | 一部貼りは貼った面積の割合の分だけ小さくなる。音はシートのない部分から先に抜ける | partial 参照（計算）。HEAD effect の同文 | 一致（計算） |
| effect | 155 | CZ-12 で半分に約0.8dB、4分の1で約0.4dB | 計算（partial 表と一致） | 一致（計算） |
| effect | 195 | 床の遮音シート: 空気を伝わる音には質量則。足音には別の物差し | HEAD effect L203〜205 の内容と一致（knowledge にない） | 一致（HEAD のみ） |
| effect | 197・199 | 足音は L値（床衝撃音レベル）で測る | HEAD effect L207（knowledge methods/floor-impact-sound-rating に該当行なし） | 一致（HEAD のみ） |
| effect | 207 | 石膏ボードを足すと約+6.0dB（2枚）、K-PROX約+3.2dB、CZ-12約+1.9dB | knowledge sound-insulation-sheet F13（3.8kg/m²）、F18（8.5kg/m²）＋質量則の計算 | 一致（計算） |
| compare | 124 | 14÷(0.91×1.82)≈8.45、8.5kg/m² | knowledge F18 | 一致 |
| compare | 139 | 455H は4巻で26,800円（6,700円×4） | knowledge F05（6,700円/梱） | 一致 |
| compare | 141 | 455H の販売店は 19,116〜35,096円（4,779〜8,774円×4） | knowledge F20（4,779〜8,774円）、計算 | 一致 |
| compact | 100 | 「幅1m級の机は内寸884mmに入らない」（booth へのリンクに変更） | booth 参照（計算） | 一致（計算） |
| compact | 172〜174 | 0.8畳の内寸で幅1,200×奥行600の机を置くと残り284mm、椅子が入らない | 計算（booth と一致） | 一致（計算） |
| compact | 226 | ヤマハ Dr-35 の新品 770,000円、販売店の例で組立・運送を含め合計 868,500円 | 770,000円は knowledge yamaha F01。868,500円は knowledge にない（HEAD compact L246 と同文） | 一致（HEAD のみ・868,500円は knowledge に行なし） |
| compact | 226 | カワイ Dr-35 671,000円、販売店の例で合計 860,530円 | 671,000円は knowledge kawai-nasal-unit-price（U50 / F40）。860,530円は knowledge にない（HEAD compact L247 と同文） | 一致（HEAD のみ・860,530円は knowledge に行なし） |
| compact | 228 | 音レントは最短15か月。レンタルもお試しではない | knowledge data/unit-room-canon U41 | 一致 |
| compact | 232 | 旅する防音室・月額・中古のリンク | 記事内リンク | 照合先なし |

## 件数

- 表の行数: 139
- 一致: 119（うち 計算 26、HEAD のみ 46 を含む）
- 不一致: 4
  - booth 142: OTODASU の「134cm以上」。knowledge F10 の外寸 1,230mm＋100mm は 133cm（約1cmの差）
  - booth 58: 寸法の確認日（記事 2026-10-17、knowledge F60 は 2026-12-10。値は一致）
  - partial 91: 7,700円の確認日（記事 2026-11-10、knowledge F16 は 2026-11-28。値は一致）
  - partial 211・213: ゼオン化成の確認日（記事 2026-11-10、knowledge F12・F13 は 2026-11-28。値は一致）
- 照合先なし: 16（助言・当サイトの目安・記事内リンク・筆者の判断文・knowledge にない一般論）
  - 注意: partial 23（「隣から話し声…小声になります」）は author-experience.md に該当がない。筆者の体験として書かれているので、筆者本人の記録の確認が要る
- knowledge に行を足すと照合が通るもの: partial 147（ゼオン化成の遮音テープ・目地）、bass 161・162（Spectroid・AudioTools）、compact 226（868,500円・860,530円）、standing の E1・A1、QSC の 6dB・18dB、diffuser の PHILE WEB・Violet・GIK の各文（diffuser は research: がない）

## 司令に決めてほしいこと

1. booth 142: 「134cm以上」の根拠（HEAD の約124cm）と knowledge F10（外寸 1,230mm）が合わない。外寸をヤマハ・OTODASU の公式で確かめ、記事の 134cm か親記事（otodasu-voice-chat-test L88）のどちらを直すか
2. partial 23: 筆者の「小声になる」体験の根拠が `author-experience.md` にない。書いてよいか、筆者に確かめるか
3. diffuser: `research:` がない。PHILE WEB・Violet・GIK の文は HEAD tuning（削除行）と一致するが、knowledge に行がないので、research を付けるか、knowledge に足すか
4. 確認日の差（partial 91・211・213、booth 58・186）: 記事の日付か knowledge の確認日のどちらを正とするか
