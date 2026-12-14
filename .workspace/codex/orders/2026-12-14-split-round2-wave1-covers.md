# 指示書 2026-12-14 長文の分解 第2弾・第1波の新規11本のカバー（CC）

- 種類: 画像だけ（サムネイル）
- 画像: 許可（ユーザー指示 2026-11-06）。マルチメディアの制作は Codex（2026-12-12 ユーザー決定）。この回は 2026-12-14 ユーザー指示（「cover がないなら codex に作ってもらって」）
- 今回の範囲: **カバー（cover.png）11枚**。本文の文章は変えない。図は作らない
- 作業場所: この作業ツリー `C:\Users\sasis\344blog\.wt\bl-t122-t123`
- 読むもの: `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`（手順・確認・報告の正本）→ `.workspace/codex/image-style.md`（§2・§4・§5）→ `.workspace/scripts/prompts/bouon-presets.json`


## カバー（11枚）

1. 組み込みの `image_gen` で1枚ずつ作る。プロンプトは下の表の「主題」に、`bouon-presets.json` の `systemContext` と `presets.cover.suffix` を英語のまま付ける
2. **1264×848 の PNG（6:4）**。生成後に中央を切り抜いて合わせ、引き伸ばさない
3. 保存先: `src/content/ja/<カテゴリ>/<slug>/cover.png`
4. 各記事の frontmatter の `description` の次の行に `image: ./cover.png` を1行足す（ほかの行は変えない）
5. 表の「親」の記事の cover.png を参照画像にして、雰囲気をそろえる
6. `view_image` で確かめる（文字・数字・ロゴ・顔が写っていない）。外れたら直す点を1つに絞って作り直す

| カテゴリ | slug | 記事の問い | 主題（英語） | 親 |
|---|---|---|---|---|
| soundproof-room | basement-soundproof-room-home-theater | 地下室を防音室・シアタールームにできる？ | a quiet basement home theater room with concrete walls finished in warm acoustic panels, a projector screen glowing softly, a small dehumidifier and a ventilation grille visible, no text, no logos | home-theater-soundproof-room |
| soundproof-room | projector-speaker-soundproof-room-layout | 防音室にプロジェクター・スピーカーは置ける？ | inside a compact soundproof room, a ceiling-mounted projector and a screen on the far wall, small surround speakers on stands, cables neatly routed along the floor, warm dim light, no text, no logos | home-theater-soundproof-room |
| soundproof-room | used-home-soundproof-check-viewing | 中古の家の防音性を内見で確かめる | a person viewing an empty second-hand apartment, standing by a window and gently knocking on a wall, a tape measure and a notebook on the floor, soft daylight, no readable text, no logos | buy-home-with-soundproof-room |
| soundproof-room | used-with-booth-vs-used-plus-construction-cost | 防音室付きの中古と中古＋防音工事の総額 | two miniature house models side by side on a table, one with a small soundproof room cutaway inside, the other with stacked construction materials beside it, a balance scale motif between them, no text, no numbers | buy-home-with-soundproof-room |
| soundproof-room | door-type-swing-or-sliding | 防音室のドアは開き戸か引き戸か | a heavy soundproof swing door with a lever handle and thick gasket next to a soundproof sliding door, both slightly open in a quiet studio corridor, no text, no logos | door-window-weak-points |
| soundproof-room | window-glass-selection | 防音室の窓のガラスの選び方 | close-up of a double-glazed window in a soundproof room, the edge of laminated glass panes visible in cross-section, soft sound waves fading between the panes, no text, no logos | door-window-weak-points |
| soundproof-room | windowless-or-window | 防音室は窓なしがよい？ | a soundproof music room split view, one half windowless with warm lamps and acoustic panels, the other half with a small inner window letting in daylight, no text | door-window-weak-points |
| soundproof-room | glass-wall-transparent-panel | 防音室をガラス張りにしてよい？ | a modern soundproof booth with a large glass front panel in a bright living room, a microphone and a chair visible inside, reflections on the glass, no text, no logos | door-window-weak-points |
| soundproof-rental | remote-work-partition-soundproof | テレワークの声漏れにパーテーションは効く？ | a home office corner separated by a tall fabric partition with a dense acoustic layer, a laptop on a desk with a headset, the rest of the living room softly blurred, no text, no logos | remote-work-family-harmony-soundproof |
| soundproof-rental | remote-work-bedroom-soundproof | 寝室で仕事をすると眠れない？ | a bedroom with a compact desk facing away from the bed, a low partition creating a boundary between work and sleep, warm evening light, a closed laptop, no text | remote-work-family-harmony-soundproof |
| soundproof-rental | remote-work-family-voice-web-meeting | Web会議中に家族の声が入るときの対策 | a person in a video meeting at a desk wearing a headset with a microphone, a closed door behind them with a draft stopper at the bottom, a child's toy visible on the floor, no readable screen text, no logos | remote-work-family-harmony-soundproof |

## 報告

- 報告書: `.workspace/codex/reports/2026-12-14-split-round2-wave1-covers.md`。codex-imagegen.md §8 の表と最終のプロンプト（英語）
- 確かめ: `pnpm run check:links` が通ること。ビルドは CC
- ルール・タスクのファイルは変えない。コミットしない。止める条件は codex-imagegen.md §7
