# T-111 分解の4本目: diy/soundproof-curtain-effect（2026-12-10、CC）

材料: `.workspace/harness/check/2026-12-10-T-111-collect-5.md`（GSC は page 単位で表示1・4位、クエリなし）

## 判断

- 今の記事は「防音カーテンの効果は？（効く音・効かない音）」「効果がない・意味ない原因」「ニトリの防音カーテンの効果は？」「付け方（採寸・すき間）」「買う前に毛布で試す」「足りないとき」を1本に持つ
- サジェスト: 「防音カーテン 窓」6語（効果・おすすめ・最強・ニトリ・窓ガラス）、「意味ない」「効果ない」、「遮音カーテン 違い」2語、「ニトリ 防音カーテン 効果」、「楽器」「屋外」。採寸・毛布はサジェストなし
- 分ける: **B 効果がない・意味ない**（原因・チェックリスト・「○％」表示の読み方・毛布で試す）、**C ニトリの防音カーテン**（商品の表示・数値がないこと・選び方・自分の窓で試す）
- 残す（A）: 効く音・効かない音の早見、窓ガラスとカーテンの重さ、低い音、付け方（採寸・リターン・二重づけ）、足りないとき（すき間テープ・内窓）。「窓 防音カーテン 効果」は A が受ける
- 子にしない: 「遮音カーテン 違い」は A の FAQ に1問（定義の差を確かめられた範囲で）。「おすすめ・最強」は既存 `soundproof-curtain-recommend`、「屋外」は `diy/outdoor-soundproof-curtain-market-guide`、「楽器」は A の FAQ のまま
- 重なり: C は `soundproof-room/nitori-soundproof-acoustic-guide`（ニトリの防音全般・壁）と近い。C はカーテンだけ、nitori-guide は壁・吸音材。互いにリンクし、重複は GSC で出てから直す

## 記事

| | URL | 答える問い |
|---|---|---|
| A（親・地図） | `diy/soundproof-curtain-effect`（据え置き） | 防音カーテンの効果は？効く音・効かない音と付け方 |
| B（新規） | `diy/soundproof-curtain-not-working` | 防音カーテンは意味ない？効果がない原因と、買う前の確かめ方 |
| C（新規） | `diy/nitori-soundproof-curtain` | ニトリの防音（遮音）カーテンの効果は？表示の見方と選び方 |

## 相互リンク

| から | へ | 置く場所 |
|---|---|---|
| A | B | 早見表の下（「効かないと感じたら」）、FAQ |
| A | C | 冒頭の地図、FAQ「ニトリは？」 |
| B | A | 冒頭（効く音・効かない音の全体）、付け方の不足が原因の項 |
| B | C | 「○％」表示の読み方（ニトリの表示の例） |
| C | A | 冒頭、付け方（採寸・リターン） |
| C | B | 「効かなかったとき」 |
| C | nitori-soundproof-acoustic-guide | 壁・吸音の話 |
| nitori-soundproof-acoustic-guide | C | カーテンに触れている箇所 |
| A・B・C | soundproof-curtain-recommend | 選び方・おすすめ（カードは recommend 側にある前提。A〜C は既存のカードの位置を変えない） |
| B | diy-internal-window-road-noise-reduction | 足りないときの次の一手 |
