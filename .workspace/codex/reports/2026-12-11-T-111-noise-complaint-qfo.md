# T-111 騒音苦情クラスタ

- 指示は[合意済みの構成](../outlines/2026-12-11-qfo-floor-streaming-noise.md)の第3節。
- 新規6本と既存2本の作業ツリーでの確認を完了。本番反映前。

## やったこと

対象は `src/content/ja/soundproof-rental/` 以下。

| 記事 | 変更と扱う音 |
| --- | --- |
| `noise-complaint-letter-template` | 苦情の文例5つを掲載したまま、伝え方・受け取った後の状況から子6本に進める表を追加。匿名・警察・張り紙の重複説明を短くした |
| `noise-complaint-landlord-negotiation-guide` | 匿名相談の箇所から、管理会社に名乗る場合と警察に相談する場合をそれぞれ案内 |
| `noise-complaint-anonymous-letter` | 壁側から聞こえるテレビのような音の確認、匿名での投函を検討する条件と文例 |
| `noise-complaint-keep-identity-private` | 天井側のドンドン音を例に、管理会社に渡す情報と相手に知らせる情報を分ける依頼文 |
| `noise-complaint-anonymous-police` | 深夜の怒鳴り声や衝撃音を例に、緊急の通報と相談、窓口に伝える情報と相手に伝える情報を区別 |
| `noise-complaint-building-notice` | 共用廊下のバタン音の記録、設備点検・周知の依頼文、住民向けの掲示文 |
| `noise-complaint-received-anonymous-letter` | ドンドン音や椅子を引く音を生活と照合し、試した対策を控える。足音は上の階向け既存記事へ案内 |
| `noise-complaint-ignore-risks` | 椅子のガッという音、ドアのバタン音に対処。匿名の手紙、管理側からの連絡、条項や回答期限がある書面の段階を分け、建物のルールと法令・条例を区別 |

## 確認

- 8本のMDXコンパイル、内部リンク34件の解決先と公開設定、親から新規6本へのリンクと各記事から親へのリンク、画像参照、差分チェックを確認。
- `admin-lint` はエラー0・警告9件。一人称の目安8件と、既存の相談先ガイド53行目の段落長1件。
- 根拠は親記事と相談先ガイドの既存記述、[警察庁の相談窓口案内](https://www.npa.go.jp/goiken_index.html)、[警視庁の110番の説明](https://www.keishicho.metro.tokyo.lg.jp/kurashi/higai/kodomo/kodomo110.files/kodomo110ban.pdf#page=2)、[我孫子市の騒音・振動の概要](https://www.city.abiko.chiba.jp/anshin/kankyo_kougai/souon_shindou/gaiyou.html)。構成案の我孫子市URLは確認時に開けなかったため、同市の現行概要ページを使用した。
- 新規6本のカバーは組み込み画像生成を使用し、各記事フォルダの `cover.png` に1200×800で保存。記事との対応と画像を目視確認済み。
- ビルド、コミット、本番公開は未実施。
