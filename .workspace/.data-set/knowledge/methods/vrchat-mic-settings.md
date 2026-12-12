---
id: bl-methods-vrchat-mic-settings
title: VRChat のマイク設定（ノイズ抑制・ミュート）と V睡 の Wiki、MuAuto
category: methods
aliases: [VRChat マイク, ノイズ抑制, 自動ミュート, V睡, VR睡眠, MuAuto, マイク 設定]
updated: 2026-12-13
---

## 事実

| ID | 主張 | 値 | 出典 URL | 確認日 | 期限 |
|---|---|---|---|---|---|
| F01 | VRChat の設定に「ノイズ抑制」のオン・オフがある（Wiki の設定ページの記載） | Audio & Voice > Microphone に Noise Suppression（On/Off）。「Background Noise Suppression is enabled/disabled, click to disable/enable」 | https://wiki.vrchat.com/wiki/Settings | 2026-12-06 | 2027-03-06 |
| F02 | マイクの動作（Microphone Behaviour）の選択肢 | Push to Talk／Always Off／Always On／Toggle。「Change how the microphone is activated.」 | https://wiki.vrchat.com/wiki/Settings | 2026-12-06 | 2027-03-06 |
| F03 | ワールドに入ったときのマイクの状態（World Join Behaviour）の選択肢 | Default On／Default Off／Keep Last State。「Change how your mic behaves when joining worlds」 | https://wiki.vrchat.com/wiki/Settings | 2026-12-06 | 2027-03-06 |
| F04 | マイクの感度に関する設定 | Mic Activation Threshold（0〜100%）。「Adjust the point where your microphone picks up your voice」。Mic Output Volume（0〜100%）もある | https://wiki.vrchat.com/wiki/Settings | 2026-12-06 | 2027-03-06 |
| F05 | VRChat の公式アップデート（2022.2.2p3、2022-08-30）でノイズ除去（denoiser）が追加された | 「You can adjust how sensitive your microphone is!」「You can also turn on a denoiser to remove background noise (tech detail: it's an implementation of `rnnoise`)」 | https://docs.vrchat.com/docs/vrchat-202222p3 | 2026-12-06 | 2027-12-06 |
| F06 | VRChat の開発者アップデート（2022-08-04）の説明 | 「we've also added a simple button that toggles noise suppression / noise cancellation」「remove background noise from your microphone input, like the sound of a computer fan or an air conditioner」 | https://ask.vrchat.com/t/developer-update-4-august-2022/11583 | 2026-12-06 | 2027-12-06 |
| F07 | VRChat の開発者アップデート（2026-05-21）に、音声処理の変更予定がある | 「Use a modified version of the battled-tested WebRTC APM」（AGC・高域フィルター・改善したノイズ抑制・音声検出に）。「RNNoise, our current noise suppression tech, will remain available with some minor improvements.」予定の段階の記載 | https://ask.vrchat.com/t/developer-update-21-may-2026/48458 | 2026-12-06 | 2027-03-06 |
| F08 | 「ミュート」のコミュニティ Wiki ページが示すマイク動作 | Microphone Behavior は「Toggle」か「Push To Talk」にする。Always On は「is not typically recommended」。しきい値（Activation Threshold）の目安は5〜10%、「not recommended to have the threshold beyond 30%」。このページに、キー割り当て・自動ミュート・ノイズ抑制の記載はない | https://wiki.vrchat.com/wiki/Community:Mute | 2026-12-06 | 2027-03-06 |
| F10 | VRChat の Wiki は、自らを「official VRChat Wiki」かつ「community-driven collaborative guide」と書く。ページ名の `Community:` は利用者が書くコンテンツの区分で、ボランティアの編集者（管理者・校正者など）が支える | 「Welcome to the official VRChat Wiki!」「a community-driven collaborative guide to VRChat」 | https://wiki.vrchat.com/wiki/VRCWiki:About | 2026-12-06 | 2027-12-06 |
| F11 | Wiki の「Sleeping culture in VRChat」ページの中身 | 題は Community:Sleeping culture in VRChat。「This page is a stub」。VRChat の中で寝る・うたた寝する文化の紹介。照明の暗いワールドとベッド、Quick Menu の画面の明るさ設定、ヘッドセットのブルーライト低減、横になるとき Horizon Adjust で姿勢を保つこと、「respecting the space of another user who is sleeping is still important」。最終編集 2026-01-13。**マイク・ミュート・いびき・「V睡」の語は書かれていない** | https://wiki.vrchat.com/wiki/Community:Culture_Sleeping_In_VR | 2026-12-06 | 2027-03-06 |
| F12 | 「V睡」の語の説明（Wiki ではなくメディア） | 「VR睡眠、略して"V睡（ぶいすい）"と呼ぶそうです」「VRゴーグルを着けたまま眠り、目覚めるといった文化」。Gizmodo Japan、2025-09-30 | https://www.gizmodo.jp/article/rooxxr_vr_pillow/ | 2026-12-06 | 2027-12-06 |
| F20 | MuAuto の機能 | 「VRChat内で一定時間活動がない（移動や方向転換などがない）と自動的にマイクをミュートするアプリです。」動き始めるとミュート解除。AFK 状態や任意の ExpressionParameter でのミュート切り替え、指定したハンドジェスチャーでの解除もできる。ミュートまでの時間やしきい値は調整できる | https://booth.pm/en/items/4282491 | 2026-12-06 | 2027-03-06 |
| F21 | MuAuto の対応環境 | VRChat のみ対象（OSC を有効にする。SDK3 アバターで確認。アバター改変は不要）。Windows 10 64bit（build 19041 以降）または Windows 11 64bit。実行に .NET デスクトップ ランタイム 10.0。特定のヘッドセット名は書かれていない（初回起動でマイクのデバイスを選ぶ） | https://booth.pm/en/items/4282491 | 2026-12-06 | 2027-03-06 |
| F22 | MuAuto が切るのはマイクのデバイス | 「マイク自体のミュートをON/OFFするものでありVRChat内のミュート機能をON/OFFするものではありません。」同じマイクを使う他のアプリにも効く | https://booth.pm/en/items/4282491 | 2026-12-06 | 2027-03-06 |
| F23 | MuAuto の免責 | 「いびきを聞かれなくなることを保証するものではありません。」 | https://booth.pm/en/items/4282491 | 2026-12-06 | 2027-03-06 |
| F24 | MuAuto の価格（BOOTH） | 試用版 0円（6時間まで）／通常版 100円／支援版（アバター UI 付き）200円 | https://booth.pm/en/items/4282491 | 2026-12-06 | 2027-03-06 |
| F25 | 「ミュート」のコミュニティ Wiki ページが示すマイクの出力音量の目安と、しきい値の上限の例外 | 「A good range for output volume is between 80% to 100%.」「Mic Output Volume, make sure it is not at 0%.」しきい値は「An average threshold is between 5-10%.」、30%を超えないのが一般的で「unless an external microphone is plugged in and very sensitive.」。最終編集 2026-01-18 | https://wiki.vrchat.com/wiki/Community:Mute | 2026-12-13 | 2027-03-13 |
| F26 | 設定の Microphone の表にあるマイクの選択 | 「Change Device｜Microphone List｜Change your current audio input device」（Main Menu > Audio & Voice > Microphone） | https://wiki.vrchat.com/wiki/Settings | 2026-12-13 | 2027-03-13 |

## メモ（事実ではないこと: 経緯、出典どうしの食い違い、取れなかったこと）

- **確かめられず（1件）: VRChat の公式ヘルプ（help.vrchat.com）の「マイクが動かない」記事**（https://help.vrchat.com/hc/en-us/articles/1500002248141-My-microphone-isn-t-working）は 403 で開けなかった。ミュートのキー（検索結果の要約では PC は V キー、VR は左コントローラーの X）は、このページ本体では確かめていない。記事に書かない。
- **「VRChat 標準に無操作の自動ミュートがある」という記載は、Wiki の設定ページに見当たらない**（F01〜F04 の表に自動ミュートの行がない）。「標準にない」と断言はせず、「Wiki の設定ページに記載が見つからず、MuAuto のような外部アプリが BOOTH で配られている」と書く範囲にとどめる。
- 記事 `vrchat-sleep-mic-mute` の冒頭は「VRChatのWiki（wiki.vrchat.com）に、VRの中で寝る遊び方（V睡）をまとめたページがあります」と書くが、F11 のとおりこのページは「V睡」の語も、マイクやいびきの話も含まない（スタブ）。書き換え案は `.workspace/codex/outlines/2026-12-06-T-109-vr-facts.md`。
- 設定ページの「最終編集」が 2026-11-25（取得時の表示）。画面の名称（Quick Menu の Audio タブなど）はバージョンで変わるので、記事には画面の名前を細かく書きすぎない。
- F05 の docs.vrchat.com のページは、設定の場所を「Quick Menu の Gear タブ」とだけ書く。検索結果の要約にあった「Audio タブ」という名前は、このページでは確かめていない。
- Wiki 設定ページの Noise Suppression の行は「On/Off」で、既定値の記載はない（SteamDB のパッチノート要約に「既定で有効」とあったが、ページを開いていない。書かない）。
