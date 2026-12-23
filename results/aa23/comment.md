<!-- pairrun -->
## pairrun · ✅ 25 passed

ℹ️ The database's log wasn't read: app.database.queries is false in pairrun.yml. Its queries were counted from OpenTelemetry spans.

<details><summary>25 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −2% (−9 ms) (−8% … +7%) | 16.2% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +2% (+8 ms) (−10% … +20%) | 25.9% |
| ✅ | home | TTFB | −2% (−4 ms) (−16% … +15%) | 33.9% |
| ✅ | home | Main-thread CPU | +1% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | −1% (−34 ms) (−2% … ±0%) | 10.0% |
| ✅ | home | Requests in all | 48, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 457–459 → 457–459, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | category | LCP | +3% (+37 ms) (−2% … +9%) | 9.5% |
| ✅ | category | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | category | FCP | +4% (+12 ms) (−15% … +22%) | 29.7% |
| ✅ | category | TTFB | +8% (+14 ms) (−9% … +38%) | 39.1% |
| ✅ | category | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | category | Server CPU | +1% (+16 ms) (±0% … +3%) | 10.0% |
| ✅ | category | Requests in all | 26, unchanged (every run) | any change in every run |
| ✅ | category | Queries in all | 369–370 → 369–370, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | product | LCP | −5% (−35 ms) (−13% … ±0%) | 13.3% |
| ✅ | product | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | product | FCP | −3% (−13 ms) (−18% … +8%) | 23.5% |
| ✅ | product | TTFB | −9% (−27 ms) (−23% … +4%) | 26.6% |
| ✅ | product | Main-thread CPU | −1% (−3 ms) (−3% … ±0%) | 5.0% |
| ✅ | product | Server CPU | ±0% (−2 ms) (−1% … ±0%) | 10.0% |
| ✅ | product | Requests in all | 17, unchanged (every run) | any change in every run |
| ✅ | product | Queries in all | 208–209 → 208–209, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

30 pairs (checked at 20 and 30: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
Base: `b1acb40e4b9e5efdc627947617cf634a959d24a5` at merge base `b1acb40`; PR: `b1acb40e4b9e5efdc627947617cf634a959d24a5` at `b1acb40`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 309 ms).
Server spans: Postgres queries from OpenTelemetry (the app's own OpenTelemetry).
Third parties blocked on both sides: 1 domain (`fonts.googleapis.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 12 min 29 s · raw samples: `result.json in the pairrun-results artifact`
</details>
