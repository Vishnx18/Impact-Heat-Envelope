# Interview practice · Impact Heat Envelope

AI-assisted work. Explain what the study demonstrates and add personal claims only after reproducing the relevant parts.

## 30 seconds

A pad can overheat when the order of tests changes. In this synthetic example every one of 2520 fixed legal orders passes individually. A hot batch followed by a different start exceeds the 15 K limit. The solver derives heat from impact rebound, remembers the hottest legal subsets and displays the two sequences responsible. Independent SciPy simulations and enumeration confirm the decision.

## Two minutes

Start with a rig that performs four pairs of impacts. In each pair the first impact must precede the second. There are thousands of legal orders but the same total impact energy in every batch. The pad remembers recent strikes more strongly because earlier heat has longer to escape. An order that is harmless when repeated can be risky when it follows a hotter ending.

The model uses a nonlinear normal force. Integrating the force law in velocity space gives a scalar equation for the rebound speed. Kinetic energy lost becomes a thermal pulse. A single exponential describes cooling between strikes. This turns a continuous problem into a sequence of increasing affine maps.

For a given set of completed tests, all legal paths have the same remaining options. A cooler path can never overtake a hotter one if they take the same next steps. Retaining just the hottest endpoint for each subset therefore suffices. Repeating the order with the hottest ending gives a limiting starting temperature. A second optimization identifies the prefix that raises it most.

At two seconds the worst fixed order reaches 14.762 K above ambient. A switch reaches 15.129 K. The solver finds that 2.03 seconds passes on a hundredth-second grid. A real application would need measurements of thermal capacity, rebound and cooling, plus uncertainty margins.

## Five-minute whiteboard version

1. **0–1 minute.** Draw the contact normal and define positive approach. Plot overlap increasing to maximum compression and decreasing to zero. Write the incident and rebound energies. For B, convert 22.5 J of incoming energy and restitution near 0.516 to 16.51 J lost. Discuss how assuming all this energy heats one body can distort predictions.
2. **1–2 minutes.** Derive the phase-space integral in THEORY.md. Explain why the elastic potential returns to zero and why stiffness still affects contact duration. Draw the increasing rebound root function between zero and its singular endpoint. Show how a bracketed solver avoids stepping through every millisecond of contact.
3. **2–3 minutes.** Derive the exponential temperature map and expand two updates to show that later heat gets greater weight. Draw a mask with A complete and B now eligible. Four pairs each have three possible completion states. Explain why the scalar monotone update permits one value per state. Contrast this with an internal and surface temperature that can rank histories differently.
4. **3–4 minutes.** Derive the fixed point by summing repeated cold contributions. Write the hot order A E C G H D F B. From its limiting boundary, run A E F B and identify the fourth slot as the peak. Compare against repeating A through H and against exhaustive testing of all fixed orders. Explain why a prefix is extendible and why the peak is a supremum.
5. **4–5 minutes.** Explain how increasing spacing reduces each surviving contribution and makes bisection possible. Quote the two adjacent grid decisions and show the sensitivity to a 16 s time constant. Discuss the 21 tests, 16 ODE integrations, 2520-order oracle and 0.387 ms median. Close with the 14-impact cap and the need for independent heat and rebound measurements.

## Fifteen questions with answers

1. **What does restitution measure?** The magnitude of the outgoing normal velocity divided by the incoming magnitude.
2. **Why square it?** Kinetic energy is proportional to squared speed.
3. **Why is the impact passive?** The derivative of total mechanical energy is the negative of a nonnegative damping term.
4. **What prevents attraction on rebound?** The solved dimensionless rebound speed is less than one, keeping the force multiplier positive.
5. **Why use a series?** Subtracting log1p from its small argument loses significant digits.
6. **Why no stiffness input?** The elastic energy vanishes at both ends of an isolated event in this law.
7. **Why measure post-impact values?** Constant ambient cooling only decreases positive rise between pulses.
8. **What does the bit mask encode?** The identities already used within this batch.
9. **How do we recover a witness?** Store the maximizing last event and remove its bit recursively.
10. **Why does the boundary converge?** The batch multiplies its incoming state by a factor strictly below one.
11. **What changes under switching?** The order creating the starting temperature can differ from the order creating the peak.
12. **What is the time cost?** O(n 2^n) per thermal solve, multiplied by the bounded spacing search.
13. **What is the space cost?** O(2^n) for temperatures and predecessors, plus input and output.
14. **What is the alternative?** Enumerating permutations is easy to audit on small batches but scales factorially.
15. **What makes a spacing infeasible?** One isolated pulse above the limit is sufficient. A finite search ceiling can also exclude a solution.

## Ten difficult follow-ups

1. Can a vector temperature model admit a finite nondominated frontier?
2. How would different job-specific cooling factors change the subset proof?
3. Which cross-batch precedence rule breaks the warmup construction?
4. How do you bound error from replacing a finite contact with an instantaneous pulse?
5. How would you fit the loss coefficient from noisy rebound data?
6. Is the loss parameter identifiable from temperature alone with unknown capacity?
7. Can a thermal threshold be achieved only in the limit?
8. How would you handle a temperature-dependent restitution law?
9. How does uncertainty in the cooling factor propagate near one?
10. What exact arithmetic or interval test would resolve a borderline comparison?

## Five coding exercises

1. Implement a three-impact exhaustive test independent of SciPy.
2. Count legal orders using a second subset recurrence.
3. Add finite warmup replay with a convergence tolerance.
4. Add monotonicity checks over random positive spacings.
5. Compare sparse and dense mask storage on long chains.

## Five viva questions

1. State the units of the damping coefficient.
2. Sketch the temperature after three impulses.
3. Explain why a hotter last hit matters.
4. Describe the meaning of a null threshold.
5. Distinguish numerical verification from experimental validation.

## Three résumé options

* AI-assisted thermal sequencing study covering 2520 permitted fixed impact orders and a switching counterexample.
* AI-assisted numerical verification with 16 contact integrations and a peak temperature discrepancy below 1e−9 K on a synthetic fixture.
* AI-assisted JavaScript engineering lab with 21 automated tests and a 0.387 ms median eight-impact solve on a Xeon Platinum 8573C.
