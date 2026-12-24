---
id: bl-methods-dtm-home-monitoring-rental
title: 自宅 DTM のスピーカー音量の目安と、賃貸の契約での扱い
category: methods
aliases: [DTM 防音, DTM 賃貸, モニタースピーカー 音量, 楽器不可 DTM, 宅録 賃貸]
updated: 2026-12-24
---

## 事実

| ID | 主張 | 値 | 出典 URL | 確認日 | 期限 |
|---|---|---|---|---|---|
| F01 | 部屋の容積ごとのモニター音量の目安（調整用のピンクノイズ、C特性、スピーカー1本ずつ） | 42m³未満 74dB、42〜142m³ 76dB、143〜283m³ 78dB、284〜566m³ 80dB、566m³超 83dB（Sound On Sound） | https://www.soundonsound.com/techniques/establishing-project-studio-reference-monitoring-levels?page=3 | 2026-12-24 | なし |
| F02 | 83dB・85dB の由来 | 映画館などの広い空間の基準。小さい部屋では大きすぎる（同上） | https://www.soundonsound.com/techniques/establishing-project-studio-reference-monitoring-levels?page=2 | 2026-12-24 | なし |
| F03 | 賃貸住宅標準契約書の禁止行為 | 別表第1の四「大音量でテレビ、ステレオ等の操作、ピアノ等の演奏を行うこと。」（国土交通省のひな型） | https://www.mlit.go.jp/common/001479824.pdf | 2026-12-24 | なし |
| F04 | 別表第1の変更 | 第六号〜第八号を除き、個別の事情に応じて変更・追加・削除できる。追加したら貸主と借主が押印（同上の作成の注意点） | https://www.mlit.go.jp/common/001479824.pdf | 2026-12-24 | なし |
| F05 | 共同住宅などの界壁に求められる透過損失 | 125Hz 25dB以上、500Hz 40dB以上、2,000Hz 50dB以上（建築基準法施行令 第22条の3。e-Gov の条文で確認） | https://laws.e-gov.go.jp/law/325CO0000000338 | 2026-12-24 | 2027-12-24 |
| F06 | DTM 向けの防音室の目安（島村楽器グランフロント大阪店） | テレワーク・SNS音声配信・DTM は 1.5畳〜、Dr-35。配線が多いのでケーブル配線孔のあるモデルをすすめる | https://www.shimamura.co.jp/update/?p=61731 | 2026-12-24 | 2027-06-24 |

## メモ（事実ではないこと）

- 当てはめの下書き: 6畳（9.72m²）× 天井高2.4m ＝ 約23m³ なので、F01 では「42m³未満」の74dB。必ずこの音量で作業するという意味ではなく、測定のときの目安
- F01 はC特性、環境基準や `db-familiar-sound-scale` は A特性。数字をそのまま並べて比べない
- 打鍵音・振動は `bl-methods-key-noise-keyboard-piano`（ヤマハ・ローランドの説明）が使える。MIDI キーボードを名指しした資料は見つからない
- 「楽器不可」の契約でヘッドホンの DTM が認められるかを示した公的な資料は見つからない。管理会社の解説は「貸主により判断が異なる」。記事では「できる」と書かず、管理会社への聞き方を書く
- 低音が壁・床をどれだけ通るかは、既存の遮音の記事・knowledge（Dr値の低音側）で説明できる。スピーカーでの実測値は未収集
