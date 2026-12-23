<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | home | LCP | 484 ms | 500 ms | +5% (+23 ms) (−2% … +14%) | Inconclusive |

🐢 **home** · slower on the server: `GET /api/categories` (`CategoryController::index`, `packages/Webkul/Shop/src/Http/Controllers/API/CategoryController.php:33`) 185 ms → 233 ms

ℹ️ LCP in "product" fell with run order on base only (τ −0.36), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +3% (+11 ms) (−12% … +20%) | 24.3% |
| ✅ | home | TTFB | +2% (+4 ms) (−11% … +26%) | 29.4% |
| ✅ | home | Main-thread CPU | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | home | Server CPU | +1% (+36 ms) (±0% … +2%) | 10.0% |
| ✅ | home | Requests in all | 48, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 457–458 → 457–458, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | category | LCP | +1% (+12 ms) (−5% … +9%) | 10.5% |
| ✅ | category | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | category | FCP | −3% (−9 ms) (−16% … +10%) | 22.3% |
| ✅ | category | TTFB | +1% (+2 ms) (−12% … +15%) | 29.8% |
| ✅ | category | Main-thread CPU | +2% (+5 ms) (−1% … +4%) | 5.0% |
| ✅ | category | Server CPU | +1% (+10 ms) (±0% … +2%) | 10.0% |
| ✅ | category | Requests in all | 26, unchanged (every run) | any change in every run |
| ✅ | category | Queries in all | 369–370 → 369–371, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | product | LCP | −2% (−13 ms) (−7% … +4%) | 9.8% |
| ✅ | product | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | product | FCP | +3% (+11 ms) (−8% … +12%) | 17.5% |
| ✅ | product | TTFB | +1% (+4 ms) (−10% … +10%) | 18.6% |
| ✅ | product | Main-thread CPU | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | product | Server CPU | ±0% (+2 ms) (±0% … +1%) | 10.0% |
| ✅ | product | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | product | Queries in all | 208–209 → 208–209, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

40 pairs (checked at 20, 30 and 40: still unclear at 20 and 30), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `ee58270bfd27602b72cface1a9a733aafe518f81` at merge base `ee58270`; PR: `5a3b20ec674d1f3df518242689771da80bcc516f` at `5a3b20e`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 282 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Third parties blocked on both sides: 1 domain (`fonts.googleapis.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 15 min 1 s · raw samples: `result.json in the pairrun-results artifact`
</details>
