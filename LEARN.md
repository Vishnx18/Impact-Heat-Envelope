# 30 minutes with a heated test pad

## Starting point

Review kinetic energy, logarithms, integration by substitution, geometric series and subsets. If a mass returns with half its initial speed, it retains one quarter of its kinetic energy. A 5 kg striker at 3 m/s starts with 22.5 J. The simulated B rebound retains about 5.99 J. Under the model the remaining 16.51 J raises a 4 J/K pad by about 4.13 K.

Cooling only removes a fraction of the current rise. Write down the two-step result for a cold start. A then B gives $qh_A+h_B$. B then A gives $qh_B+h_A$. Their difference is $(1-q)(h_B-h_A)$. The hotter pulse placed later leaves the pad warmer. This comparison illustrates the physics even when the reverse order is forbidden.

## Read and run

1. Open examples/startup.json and translate indices 0 and 1 to A and B. Run node src/cli.js and find pulses[1].
2. In src/heat.js, pulse solves for rebound. In the equation for momentum replace acceleration with velocity times its displacement derivative. Integrate the resulting separable form as shown in [THEORY.md](THEORY.md). The stiffness term disappears at separation.
3. In solve, read mask as a record of completed tests. The requires mask rejects an event until all its predecessors are present. Compare trial temperatures and save last only when the endpoint improves.
4. For a cold batch ending at L, its next identical repetition ends at $q^nL+L$. Sum the geometric series. Explain why using the largest L produces the hottest boundary.
5. Follow the second mask loop. It adds the surviving fraction of that boundary to each cold prefix. Use order to reconstruct the winning sequence. Compare trace with baseline and test the recommended spacing.
6. Match the JSON against tests/reference.py. That file integrates contact and lists legal orders explicitly. It is slower to scale because it visits permutations.

## Practice plan

* 0–5 min. Compute the heat for a 50% rebound and check J/K units.
* 5–12 min. Derive the periodic boundary for one impact and compare the automated test.
* 12–20 min. Export the default run. Starting at 14.762265 K, propagate A, E, F and B using the exported heat values.
* 20–26 min. Compare 2.02 and 2.03 s spacing, then increase the time constant to 16 s.
* 26–30 min. Explain why testing every fixed order missed the switch.

Typical mistakes include using e instead of its square, resetting temperature at each boundary and rounding down a passing dwell time. Relevant applications include test-cell sequencing and repeated bumper qualification after calibration. Start with the [contact and scheduling references](docs/Report.md).

## Personal extensions

1. Add an input for measured heat partition and verify linear scaling.
2. Add finite warmup counts with the analytic boundary deficit.
3. Export a time-stamped CSV showing cooling before each pulse.

## Quiz and debugging

Why are there 81 reachable subsets? Why is stored heat different from total injected heat? What happens as spacing grows indefinitely? Check against three states per chain, exponential cooling, and the largest isolated pulse.

In a disposable branch reset the boundary to zero in the prefix search. Predict which tests fail, run npm test and identify the omitted term. Restore the code. No personal completion is recorded until confirmed.
