<!-- pairrun -->
## pairrun · ⛔ 1 regression · ⚠️ 2 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | home | LCP | 512 ms | 816 ms | +59% (+304 ms) (+55% … +65%) | Regression |
| ⚠️ | home | FCP | 268 ms | 556 ms | +94% (+252 ms) (+73% … +112%) | Slower |
| ⚠️ | home | TTFB | 172 ms | 463 ms | +169% (+291 ms) (+166% … +171%) | Slower |

📍 **home** · LCP +59% (+304 ms) (+55% … +65%), FCP, TTFB → `packages/Webkul/Shop/src/Http/Controllers/HomeController.php:41` *(in your diff)*, near line 39

🖼️ **home:** LCP element `img#image-23` · `/cache/large/themes/default/sections/1/NitN5VvkycR6XCbrxNcuPNV4M7x85hh6hNwYw9rb.webp` (base: `img#image-23` · `/cache/large/themes/default/sections/1/L2dzd4CXmbDmvDBjEejRvjbCagzSmxWc3QmFGcNX.webp`)

🐢 **home** · slower on the server: `GET /` (`HomeController::index`, `packages/Webkul/Shop/src/Http/Controllers/HomeController.php:39`) 171 ms → 462 ms

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | Main-thread CPU | +1% (+3 ms) (−2% … +3%) | 5.0% |
| ✅ | home | Server CPU | ±0% (−3 ms) (−1% … +1%) | 10.0% |
| ✅ | home | Requests in all | 48, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 457, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | category | LCP | +1% (+10 ms) (−3% … +5%) | 6.6% |
| ✅ | category | CLS | ±0.000 (±0.000 … +0.005) | 0.020 |
| ✅ | category | FCP | −1% (−2 ms) (−14% … +2%) | 13.1% |
| ✅ | category | TTFB | +1% (+2 ms) (±0% … +3%) | 10.0% |
| ✅ | category | Main-thread CPU | +1% (+5 ms) (±0% … +3%) | 5.0% |
| ✅ | category | Server CPU | ±0% (−1 ms) (−1% … +1%) | 10.0% |
| ✅ | category | Requests in all | 26, unchanged (every run) | any change in every run |
| ✅ | category | Queries in all | 369 → 369–370, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | product | LCP | ±0% (+2 ms) (−4% … +3%) | 5.0% |
| ✅ | product | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | product | FCP | +1% (+4 ms) (−2% … +5%) | 10.0% |
| ✅ | product | TTFB | ±0% (+1 ms) (−1% … +2%) | 10.0% |
| ✅ | product | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | product | Server CPU | ±0% (+3 ms) (−1% … +1%) | 10.0% |
| ✅ | product | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | product | Queries in all | 208 → 208–209, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- home · open: base `diagnostics/home-base-126.step-1.png`, PR `diagnostics/home-pr-127.step-1.png`
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `b1acb40e4b9e5efdc627947617cf634a959d24a5` at merge base `b1acb40`; PR: `7db91cdb3ff2ffc76e319ad4eeb86e905a645bde` at `7db91cd`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 203 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Third parties blocked on both sides: 1 domain (`fonts.googleapis.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 9 min 7 s · raw samples: `result.json in the pairrun-results artifact`
</details>
