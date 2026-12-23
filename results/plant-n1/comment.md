<!-- pairrun -->
## pairrun · ⛔ 2 regressions · ❔ 1 inconclusive · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | home · open | Database | 0× | 19× · 147 ms | `select sum("qty_ordered") as "aggregate" from "order_items" where "product_id" = ?` · during `GET /api/products` | N+1 queries (Postgres) |
| ⛔ | category · open | Database | 0× | 8× · 42 ms | `select sum("qty_ordered") as "aggregate" from "order_items" where "product_id" = ?` · during `GET /api/products` | N+1 queries (Postgres) |
| ❔ | product | FCP | 238 ms | 244 ms | +4% (+10 ms) (±0% … +25%) | Inconclusive |

📍 **home · open** · N+1 queries (Postgres) `select sum("qty_ordered") as "aggregate" from "order_items" where "product_id" = ?` → `packages/Webkul/Shop/src/Http/Resources/ProductCardResource.php:47` *(in your diff)*
📍 **category · open** · N+1 queries (Postgres) `select sum("qty_ordered") as "aggregate" from "order_items" where "product_id" = ?` → `packages/Webkul/Shop/src/Http/Resources/ProductCardResource.php:47` *(in your diff)*

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −1% (−5 ms) (−7% … +4%) | 7.9% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +1% (+2 ms) (−17% … +8%) | 20.3% |
| ✅ | home | TTFB | +1% (+1 ms) (−2% … +5%) | 10.0% |
| ✅ | home | Main-thread CPU | +2% (+5 ms) (±0% … +4%) | 5.0% |
| ✅ | home | Server CPU | +2% (+47 ms) (+1% … +2%) | 10.0% |
| ✅ | home | Requests in all | 48, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 457–458 → 476–477, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | category | LCP | +2% (+13 ms) (−4% … +7%) | 7.3% |
| ✅ | category | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | category | FCP | +5% (+8 ms) (+1% … +11%) | 11.3% |
| ✅ | category | TTFB | +3% (+4 ms) (−1% … +7%) | 10.0% |
| ✅ | category | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | category | Server CPU | ±0% (+2 ms) (−1% … +1%) | 10.0% |
| ✅ | category | Requests in all | 26, unchanged (every run) | any change in every run |
| ✅ | category | Queries in all | 369–371 → 377–378, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | product | LCP | +1% (+5 ms) (−3% … +5%) | 5.8% |
| ✅ | product | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | product | TTFB | +1% (+1 ms) (−1% … +3%) | 10.0% |
| ✅ | product | Main-thread CPU | −2% (−3 ms) (−4% … ±0%) | 5.0% |
| ✅ | product | Server CPU | ±0% (−1 ms) (−1% … +1%) | 10.0% |
| ✅ | product | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | product | Queries in all | 208, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `b1acb40e4b9e5efdc627947617cf634a959d24a5` at merge base `b1acb40`; PR: `341bc32611c49514bf9cbc3ba3fce6c334fe4f7c` at `341bc32`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 57 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Third parties blocked on both sides: 1 domain (`fonts.googleapis.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 7 min 8 s · raw samples: `result.json in the pairrun-results artifact`
</details>
