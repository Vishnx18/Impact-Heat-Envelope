# Performance and sensitivity

Run node benchmarks/run.js. The [recorded run](benchmarks/results.json) used Node 24.24.0 on Linux, Intel Xeon Platinum 8573C. Each serial wall-clock sample includes validation, impact inversion, the requested solve and spacing search. Three warmups per fixture, performance.now timings, no DOM rendering or startup in timers.

|Case|Trials|Min ms|Median ms|Max ms|
|---|---:|---:|---:|---:|
|8 impacts, four precedence pairs|101|0.261|0.387|1.318|
|12 impacts, no precedence|11|17.379|18.909|20.476|

Peak Linux RSS across the process was 58,260 KiB including runtime and both workloads. Runtime depends on hardware, garbage collection and reachable subsets. This is a scale comparison, not a cross-language speedup.

|Cooling constant s|Peak at 2 s spacing, K|Threshold s|
|---:|---:|---:|
|8|11.491|1.34949|
|12|15.129|2.02423|
|16|18.671|2.69897|

The table tests the proportionality derived in THEORY.md. The threshold is sensitive to uncertain cooling even if numerical root error is tiny.
