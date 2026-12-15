---
id: bl-methods-streaming-audio-mic-level-placement
title: 配信の音質を上げる基本（マイクと口の距離・入力レベル・反響・ノイズ抑制・音声ビットレート）
category: methods
aliases: [配信 音質 上げる, 配信 音質 悪い, マイク 距離, マイク 口 距離, OBS メーター 色, OBS ノイズ抑制, Windows マイク レベル, 音声ビットレート, ポップガード, マイク 後ろ 枕]
updated: 2026-12-15
---

## 事実

| ID | 主張 | 値 | 出典 URL | 確認日 | 期限 |
|---|---|---|---|---|---|
| F01 | Shure の記事「ポッドキャスト用マイクロホンの選び方」の、マイクと口の距離 | 「マイクを自分に近づける（5～30cm以内）と、ノイズや反響音に対して自分の声が大きくなり、音質改善につながります。」SM7B は「約5〜8cm以内と口から非常に近い位置で使用するようデザイン」 | https://www.shure.com/ja-JP/insights/choosing-a-microphone-for-podcasting | 2026-12-15 | 2027-12-15 |
| F02 | 同じ記事の、自宅で録るときに入る音 | 「通気口、電化製品、PCのファンなどの目的外のノイズも一緒に録音されてしまう」「たとえ静かな部屋でも、壁、天井、床（絨毯がない場合など）からの反響で、声がこもって聞こえることがあります。」 | https://www.shure.com/ja-JP/insights/choosing-a-microphone-for-podcasting | 2026-12-15 | 2027-12-15 |
| F03 | 同じ記事の、破裂音への対策 | 「パ行のポップノイズを防ぐポップフィルター」。マイクの内側にフォームがない場合は「外付けのポップガードを自分とマイクの間に設置します。」 | https://www.shure.com/ja-JP/insights/choosing-a-microphone-for-podcasting | 2026-12-15 | 2027-12-15 |
| F04 | Shure「初心者向けホームレコーディングガイド」の、部屋の反響の減らし方 | 「マイクの後ろに枕や掛け布団を置くことで、不要な反射音を吸収できます。」「枕やクッション、植物、本棚、カーテンなどの柔らかいものが多い部屋の方が適しています。」 | https://www.shure.com/ja-JP/insights/home-recording-guide-for-beginners | 2026-12-15 | 2027-12-15 |
| F05 | 同じガイドの、レベルの合わせ方 | 「レベルメーターが赤いゾーンに入らないようにすることが重要です」「まずテスト録音を行い、本番の最大音量をマイクに入力してレベルを確認します。」マイクは「鼻と口の間に向け、正面から話します」 | https://www.shure.com/ja-JP/insights/home-recording-guide-for-beginners | 2026-12-15 | 2027-12-15 |
| F06 | OBS の Audio Mixer Guide の、音量を合わせる順番と Windows のマイクのレベル | 「Always start at the device in question.」（マイクに Gain のつまみがあれば先に）→ OS の音量 → 最後に OBS のフェーダー。Windows はサウンドの［録音］→ デバイスの［プロパティ］→［レベル］で、%表示を dB に切り替えて「at (or around) 0.0dB for the least amount of clipping」 | https://obsproject.com/kb/Audio-Mixer-Guide | 2026-12-15 | 2027-12-15 |
| F07 | 同じガイドの、OBS の音量メーターの色 | 赤:「Audio in this region is close to clipping.」話し声は赤の下端に届く程度。黄:「Speech (your own & friends) should sit in the upper range」、ゲーム音などは黄の下のほう。緑: BGM・通知音。上の点は直近20秒の最大で、クリップの確認に使う | https://obsproject.com/kb/Audio-Mixer-Guide | 2026-12-15 | 2027-12-15 |
| F08 | OBS の Noise Suppression Filter の注意 | 「Keep in mind that this can distort other sounds (like your voice)」。方式は RNNoise（「higher quality but at the cost of greater CPU usage」）・Speex（強さを調整できる、既定 -30dB）・NVIDIA（Broadcast SDK が要る） | https://obsproject.com/kb/noise-suppression-filter | 2026-12-15 | 2027-12-15 |
| F09 | Microsoft サポート「Windows でマイクを設定してテストする方法」 | ［スタート］>［設定］>［システム］>［サウンド］→［入力］でマイクを選び、［テストを開始］して読み上げ、録った音を再生。「必要に応じて、［入力ボリューム］スライダーを調整します。」推奨の%は書かれていない | https://support.microsoft.com/ja-jp/windows/windows-でマイクをセットアップしてテストする方法-ba9a4aab-35d1-12ee-5835-cccac7ee87a4 | 2026-12-15 | 2027-12-15 |
| F10 | YouTube ヘルプ「ライブ エンコーダの設定、ビットレート、解像度を選択する」の音声の推奨 | コーデック「AAC または MP3」、サンプルレート「ステレオ音声の場合は 44.1 KHz」、ビットレート「ステレオの場合は 128 Kbps」（5.1 サラウンドは 384 Kbps） | https://support.google.com/youtube/answer/2853702?hl=ja | 2026-12-15 | 2027-06-15 |

## メモ（事実ではないこと: 経緯、出典どうしの食い違い、取れなかったこと）

- 2026-12-15、T-103（`creator/streaming-audio-first-low-budget` のリライト）で調べた
- 記事の旧稿にあった「口とマイクの距離が音質の8割」は、一次情報が見つからない（2026-12-11 の Codex 報告でも未確認）。記事から外した
- 旧稿の「Windows のマイク感度を70〜80%以下に」は、Microsoft の手順（F09）に推奨の%がなく、OBS のガイド（F06）は「dB 表示で 0.0dB 前後」と別の案内をしている。%と dB の対応はデバイスで変わるので、%の数字は書かない
- 旧稿の「PC とマイクを50cm以上離す」「イヤホンマイクは口から10〜15cm」「卓上マイクは15〜20cm」は一次情報が見つからない。距離は F01 の範囲（5〜30cm以内）で書く。Shure のガイドの「SM4 にポップフィルターを付けたら口から約15cm」は SM4 という1機種の目安で、配信マイク全般の数字には使わない
- 旧稿の価格帯（イヤホンマイク1,000〜2,000円、ウインドスクリーン500〜1,500円、USB マイク5,000〜8,000円、カーテン・吸音パネル・ラグの価格、吸音パネル「4〜8枚」「2枚でも体感」）は出典がなく、記事から外した。価格を書くなら商品ごとに `products/` で確かめる
- OBS の音声ビットレートの既定値（160kbps など）はフォーラムと業者のブログにしかなく、公式の文書で確かめられなかった。記事では配信サービスの推奨（F10）だけを書く
- OBS のメーターの色の境目の dB（緑〜-20dB、黄〜-9dB など）はフォーラムの書き込みだけで、公式のガイドには数字がない
