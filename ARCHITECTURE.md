# Architecture and contract

~~~mermaid
flowchart TD
 A[Example or CLI JSON] --> B[Input validation]
 C[Browser controls] --> B
 B --> D[Impact inversion]
 D --> E[Temperature pulses]
 E --> F[Legal subset recurrence]
 F --> G[Boundary and prefix witnesses]
 G --> H[Spacing bisection]
 G --> I[Replay and SVG]
 H --> J[JSON result]
 I --> J
 J --> K[Comparison tests]
 L[Independent ODE and permutations] --> K
~~~

The same pure functions run under Node and in the generated HTML. scripts/build.js embeds the example, kernel, styles and browser controller. No network calls, secrets or storage permissions are required. Only the portfolio registry stores release evidence and a synthetic run.

* src/heat.js exports pulse(speed,mass,alpha) and study(settings). Input format follows examples/startup.json. Numeric limits are inclusive. Supply 1–14 speeds in 0.1–5 m/s, mass 0.1–50 kg, alpha 0–1 s/m, capacity 1–500 J/K, tau 1–120 s, dwell 0.05–600 s and limit 0.1–500 K. Each before pair uses zero-based indices with the earlier index first. Renumber into a legal baseline before calling.
* pulse returns heat in J and dimensionless restitution. study returns pulse data, reachable state count, nominal periodic baseline, worst boundary, warmup order, critical prefix, complete switch trace, peak and minimum spacing in seconds. The trace field rise is cumulative above ambient. A null minimum means no passing value in range. Ties use the first maximizing transition encountered.
* Invalid inputs raise RangeError. src/cli.js returns JSON or a nonzero status with stderr. src/app.js limits interaction to the eight-impact example, disables invalid exports and restricts the spacing button to slider range. The export preserves zero-based indices. A corresponds to index 0.
