# Verification record

The clean offline npm install has zero application dependencies. A repeated build reproduced dist/index.html and two CLI runs produced identical JSON. The 21 automated JavaScript tests include single-pulse geometric cooling, passive energy bounds, small loss, precedence, replay, invalid input, no solution, spacing endpoints, CLI failure and exported browser state. The browser check loads both local and deployed bytes in fresh Chromium contexts, exercises desktop and narrow layouts and verifies downloaded parameters.

## Independent reference

Run python tests/reference.py with the pinned NumPy and SciPy packages. [Raw results](benchmarks/reference.json) were reproducible on the local host. No physical measurements are used.

1. Integrate the original contact law with DOP853 until the negative-going zero of overlap, including a third state for dissipated work. Use relative tolerance 2e−12, absolute tolerance 2e−14 and a 0.1 ms maximum step. Compare the integrated work with kinetic loss for each impact within 1e−8 J. Test all eight velocities at 2 and 8 MN/m^(3/2). Maximum duration was 20.301 ms, about 1% of the 2 s interval.
2. Compare the 16 integrations with the scalar inversion. Largest discrepancies were 4.81e−9 J and 2.32e−10 in restitution, within 1e−7 J and 1e−8 acceptance limits.
3. Enumerate 8! candidates and filter to 2520 valid orders. For each, propagate every cold prefix and solve for that order's periodic start. Evaluate each fixed order at its own start, then every order at the hottest legal start. This checks the subset reduction while sharing the physical cooling model.
4. Compare the switching peak with the solver within 1e−7 K. Use SciPy Brent search for the switching threshold and compare within 2e−8 s. Observed absolute differences were 7.38e−10 K and 7.06e−9 s. These are numerical comparisons on a particular example. They do not measure uncertainty in material properties.

## Convergence and regression

At 2 s spacing the eight-event boundary contracts by exp(−16/12) per batch. After 40 warmup repetitions, the test reconstructs both the boundary and peak to 1e−9 K. A single constrained chain collapses the envelope onto the fixed nominal order. The centisecond bracket and the continuous passing endpoint are both asserted. At a 3 K limit no spacing suffices because impact B alone produces more than 4 K of rise.
