# Impact-Heat-Envelope

**Day 008 · Computational mechanics · Advanced Engineering 365**

[Interactive demo](https://impact-heat-envelope.vercel.app/) · [Tested source](https://github.com/Vishnx18/Impact-Heat-Envelope/tree/9184995bff6a746f7473599cf5bdb33c436c45e2) · [Browser verification](https://github.com/Vishnx18/Impact-Heat-Envelope/actions/runs/51998575862)

Vishnu Karthick Pandian C · B.Tech Mechanical Engineering · Amrita Vishwa Vidyapeetham, Coimbatore

A test rig can exceed a temperature limit even when every allowed order passes in isolation. This lab converts dissipative impacts to heat, finds the hottest batch boundary and reconstructs a second order that reaches the worst peak. A bounded search estimates how far to space successive impacts.

At 2 s spacing the synthetic example peaks at 12.284 K above ambient in nominal order, 14.762 K in the worst fixed order and 15.129 K when orders may switch. Try **Apply 2.03 s spacing**, then inspect the JSON. The 15 K threshold is illustrative. This is a screening model with no hardware rating.

## Reproduce

Node 24 runs the complete application with zero npm dependencies. Open dist/index.html offline. Python 3.12 runs the independent reference.

~~~sh
npm ci --offline --ignore-scripts --no-audit
npm run build
npm test
node src/cli.js examples/startup.json
npm run bench
python -m pip install -r tests/requirements.txt
python tests/reference.py
~~~

For the browser check install playwright==1.62.0, run `python -m playwright install --with-deps chromium` and `python tests/browser.py`.

[Contribution and search](NOVELTY.md) · [Independent results](benchmarks/reference.json) · [Performance](benchmarks/results.json)

Design, implementation, synthetic experiments, documentation and tests were AI-assisted. Independent personal contributions beyond the portfolio brief are not documented. The layout, CLI wrapper, build and CI adapt [Day 007](https://github.com/Vishnx18/Damper-Stop-Selector/tree/ef18b7613a0558ef29523962189bd6019d0b4c53). No prior solver is required.

## Engineering notes

[Technical report](docs/Report.md) · [Theory](THEORY.md) · [Architecture](ARCHITECTURE.md) · [Validation](VALIDATION.md) · [Benchmarks](BENCHMARKS.md) · [Learning lab](LEARN.md) · [Interview preparation](INTERVIEW.md)

![Chromium capture showing the thermal comparison and switching sequence](assets/study.png)
