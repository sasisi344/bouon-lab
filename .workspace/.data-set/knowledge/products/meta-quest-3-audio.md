---
id: bl-products-meta-quest-3-audio
title: Meta Quest 3・3S の音の出口（スピーカー・イヤホン端子・Bluetooth）と外付けマイク
category: products
aliases: [Quest 3 音漏れ, Quest3 スピーカー, Quest3 イヤホン, Quest 3S イヤホン, Quest3 外付けマイク, メタクエスト3 音]
updated: 2026-12-13
---

## 事実

| ID | 主張 | 値 | 出典 URL | 確認日 | 期限 |
|---|---|---|---|---|---|
| F01 | Quest 3 の音の出口（Meta の開発者向け機種比較表） | Audio: 「2 speakers」「1x 3.5mm jack」 | https://developers.meta.com/horizon/resources/compare-devices/ | 2026-12-13 | 2027-12-13 |
| F02 | Quest 3S の音の出口（同じ表） | Audio: 「2 speakers」。3.5mm の端子の記載なし | https://developers.meta.com/horizon/resources/compare-devices/ | 2026-12-13 | 2027-12-13 |
| F03 | Quest 3・3S の接続端子と Bluetooth（同じ表） | USB connector「1x USB-C」、Bluetooth「Bluetooth 5.2」（両機種とも）。表の更新日 2026-10-23 | https://developers.meta.com/horizon/resources/compare-devices/ | 2026-12-13 | 2027-12-13 |
| F04 | Quest 3 の 3.5mm 端子はヘッドホンの出力で、3.5mm のマイク入力には使えない（マイクのメーカー Antlion の設定手順） | 「The 3.5mm input on the headset is an audio output for headphones, and this does not support a 3.5mm microphone input」。外付けマイクは USB-C 端子から（ModMic は USB-C→USB-A の変換が必要）。2025-04-04 の記事 | https://antlionaudio.com/blogs/news/modmic-quest-3-setup | 2026-12-13 | 2027-12-13 |
| F05 | Bluetooth のヘッドホンはつながるが、音が遅れる（Android Central） | 「The Quest 3 and 3S connect with Bluetooth devices, but you'll want a wired connection or USB-C dongle for low-latency audio.」「Bluetooth headphones have awful latency when used with Quest headsets」。2025-09-23 更新 | https://www.androidcentral.com/gaming/virtual-reality/will-bluetooth-headphones-work-on-quest-3 | 2026-12-13 | 2027-03-13 |
| F06 | Quest 3 の有線の選択肢と、3S に 3.5mm 端子がないこと（Android Central） | 「With the Quest 3, you have two options: the dedicated 3.5mm headphone jack and the USB-C charging port.」「The Quest 3S lacks a 3.5mm port.」 | https://www.androidcentral.com/gaming/virtual-reality/will-bluetooth-headphones-work-on-quest-3 | 2026-12-13 | 2027-03-13 |
| F07 | 2025年5月の更新で Bluetooth LE Audio が加わった（Android Central の記載） | 遅れを減らす低遅延のモードがある一方、切り替えのときに「brief disconnection and loss of audio」があると Meta が注意している、と記事が書く | https://www.androidcentral.com/gaming/virtual-reality/will-bluetooth-headphones-work-on-quest-3 | 2026-12-13 | 2027-03-13 |
| F08 | Quest 3 にイヤホン・マイクをつないだ声の比較（ギズモード・ジャパン、2024-05-01） | USB-C の EarPods を直接つなぐと「Quest 3内蔵マイクと比べて、EarPods(USB-C)は声に厚みと重みがあります。」。Type-C→3.5mm の変換で Astro A40 は「声質はQuest 3 内蔵マイクと大差なし」。ワイヤレスマイク Ulanzi J12 は「内蔵マイクの声よりこもっている」。Horizon OS V64 以降で USB 接続のマイクも許可 | https://www.gizmodo.jp/article/compatibility-between-meta-quest-3-and-microphone/ | 2026-12-13 | 2027-12-13 |
| F09 | Quest 3 で USB の外付けマイクを使う設定（Antlion の手順） | ソフトウェアを「v74.1020」以降に更新し、設定の「Advanced」で「External Microphone」をオンにして再起動する、と書く | https://antlionaudio.com/blogs/news/modmic-quest-3-setup | 2026-12-13 | 2027-03-13 |

## メモ（事実ではないこと: 経緯、出典どうしの食い違い、取れなかったこと）

- Meta のヘルプ「How to use headphones with Meta Quest」（https://www.meta.com/help/quest/227625289084572/）と Quest 3 の製品ページは、取得すると本文が空（スクリプトで描画）。検索結果の要約には「3.5mm 端子は左側」「3.5mm 端子ではヘッドセットのマイクは使えない」「Bluetooth のヘッドホンも使える」「Quest 2 より音量の幅が40%大きい」とあったが、ページ本体で確かめていないので記事に書かない。マイクが 3.5mm で使えないことは F04（Antlion）で書く
- 内蔵スピーカーの音が部屋の外でどれくらい聞こえるかの測定値は、公表も第三者の測定も見つからなかった。記事では数値を作らず、家族にドアの外で聞いてもらう確かめ方にする
- Bluetooth の遅れの大きさ（ミリ秒）は Android Central に数値がない
