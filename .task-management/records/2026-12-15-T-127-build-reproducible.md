# T-127 deploy の短縮の確認（2026-12-15、hq:H-56）

- 手順: origin/main `0993b3c` を一時の worktree に出し、`pnpm install --frozen-lockfile` のあと `pnpm build` を2回。1回目の dist を dist1 に移して `diff -rq dist1 dist`
- 結果: **差分0件**。同じ入力なら出力は同じで、deploy の差し替え（直近184件）はビルドの揺れではなく、記事・画像の変更によるもの
- HQ へ: H-56 の防音Lab 分は完了。改修は不要
