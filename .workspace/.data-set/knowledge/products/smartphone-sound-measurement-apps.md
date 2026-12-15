---
id: bl-products-smartphone-sound-measurement-apps
title: スマホの音の測定アプリ（Spectroid・AudioTools）の仕様と校正の扱い
category: products
aliases: [Spectroid, AudioTools, スマホ 騒音計, スマホ RTA, スペクトラムアナライザ アプリ, iTestMic, dBFS]
updated: 2026-12-15
---

## 事実

使う記事: `diy/bass-trap-installation-guide`（対策の前後を比べるアプリの表）。

| ID | 主張 | 値 | 出典 URL | 確認日 | 期限 |
|---|---|---|---|---|---|
| F01 | Spectroid（Android）の開発者・価格・Google Play の最終更新日（Google Play の掲載を写す第三者の集計サイト AppGoblin の表示。Google Play のページ自体は開けなかった） | 開発者 Carl Reinke、無料、ストアの最終更新 2022年9月7日。AppGoblin の最新のクロールは成功の表示 | https://appgoblin.info/apps/org.intoorbit.spectrum | 2026-12-15 | 2027-03-15 |
| F02 | Spectroid の表示の単位と校正（開発者 Carl Reinke の Google グループでの回答、2024-06-25） | 表示は dBFS（0 がマイクの出せる最大値で、値は負になる）。同じ端末の Spectroid の値どうしでしか比べられない。マイクの校正に対応しないので dB SPL は出さない。「サウンドレベルメーターが要る」と回答。**「校正された計測器にならない」という言い方は、この回答の本文にはない**（検索の抜粋は「FAQ」の言い方として出したが、FAQ のページは開けていない） | https://groups.google.com/g/spectroid/c/FmPretyRa5I | 2026-12-15 | 2027-12-15 |
| F03 | Spectroid の配布状況（Google グループのスレッドの題名と本文の冒頭だけ。Carl Reinke は参加者に入っているが、返信の中身は見えなかった） | 2026-06 に「Android 15 でアプリがダウンロードできない」「新しい Android での Spectroid」のスレッドがある。11/10/25 のスレッドは「Android 16 で Play ストアからのダウンロードがなくなるのか」と尋ねる。スレッドの1つは APK の直接インストールを案内。**Play ストアの現在の配布状況は未確認** | https://groups.google.com/g/spectroid | 2026-12-15 | 2027-03-15 |
| F04 | AudioTools（iPhone）の価格・対応 OS・開発者（App Store 日本） | 3,000円（アプリ内課金あり）、iOS・iPadOS 15.0 以降（Mac は macOS 12.0 以降で Apple M1 以降）。開発者 Andrew Smith | https://apps.apple.com/jp/app/audiotools/id325307477 | 2026-12-15 | 2027-03-15 |
| F05 | AudioTools の RTA と測定マイク（同ページ） | 無料機能として 1/3 オクターブと 1 オクターブ帯域の RTA を含む（オプションの Smaart Tools で 1/48 オクターブ）。公式ページは iAudioInterface2 と iTestMic を「最適なパートナー」とし、内蔵マイクや他の iOS 対応の音源でも動くとする。アプリ内にマイクの校正ファイルを扱う機能がある | https://apps.apple.com/jp/app/audiotools/id325307477 | 2026-12-15 | 2027-12-15 |
| F06 | AudioTools の更新の表示 | バージョン 18.17 を「11月24日」に公開と表示（年の記載なし） | https://apps.apple.com/jp/app/audiotools/id325307477 | 2026-12-15 | 2027-03-15 |

## メモ（事実ではないこと: 経緯、出典どうしの食い違い、取れなかったこと）

- Google Play の Spectroid のページは、WebFetch が本文を返さず、開発者のサイト（intoorbit.org）は 403。F01 の最終更新日は、Google Play を写す AppGoblin の表示で、Play の画面そのものではない。記事に「Google Play の最終更新」と書くなら、ブラウザで Play のページを開いて確かめる
- bass 記事の「開発者のFAQは『校正された計測器にならない』と説明」は、F02 の回答（Google グループ、2024-06-25）の趣旨と合うが、文言と「FAQ」の呼び方は確かめられていない。「開発者の回答では、校正に対応しないので dB SPL は出さない」と言い直すと、確かめた範囲に合う
- F03: 2026-06 のスレッドは Android 15 以降で Play から入れられない報告で、記事の「Google Play の最終更新 2022年9月7日」とは別の話。読者が入れられない場合があるので、記事には「新しい Android では入手できないことがある」などの注意が要るか、司令が判断する
