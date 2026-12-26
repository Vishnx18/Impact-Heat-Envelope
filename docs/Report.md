# Impact heating under changing batch order

Day 008 · 27 December 2026 · AI-assisted technical study prepared for Vishnu Karthick Pandian C

## Abstract

Every one of 2520 allowed fixed sequences satisfies an illustrative 15 K temperature-rise limit. Changing the order after warmup exceeds it by 0.129 K. An exact subset recurrence for a scalar cooling model yields a pair of sequences that explain the discrepancy. A spacing search then resolves this numerical example at 2.03 seconds on a centisecond grid.

## Motivation and problem

A rig repeatedly strikes one test pad. A calibration strike must precede each of four associated tests. Operators can rearrange legal batches. Per-cycle or hourly energy totals erase the order. Even testing every order periodically can miss transient transfer of heat across a batch boundary. Determine the limiting peak from ambient under arbitrary switching, with constant time between impacts.

## Prior approaches

[Contact models](https://www.mdpi.com/2075-1702/10/11/966) relate rebound to speed and dissipation. [Thermal scheduling research](https://link.springer.com/article/10.1007/s10951-025-00870-z) studies how processing and cooling interact. This experiment assigns a single heat state to the shared pad. [NOVELTY.md](../NOVELTY.md) records the design comparison and its scope.

## Formulation and algorithm

Integrate the normal impact law in velocity space. The dimensionless primitive $I(z)=z-\ln(1+z)$ equates the approach and rebound states at zero overlap. Convert their kinetic energy difference to a pulse in K. Between events decay the previous rise by $q=\exp(-d/\tau)$. For each subset retain the hottest endpoint $D(S)$ reached from ambient. Compute the limiting boundary $B=D(U)/(1-q^n)$ for the full batch U and maximize $q^{|S|}B+D(S)$ over legal nonempty prefixes. Store the final event of each state to reconstruct both sequences. See [proof and stability](../THEORY.md) and [implementation](../ARCHITECTURE.md).

## Experiment

All values are synthetic. Effective mass is 5 kg, damping parameter 0.45 s/m, capacity 4 J/K and cooling constant 12 s. Impacts A through H have speeds 0.7, 3, 1, 2.5, 0.9, 2.9, 1.2 and 2.2 m/s. A precedes B, C precedes D, E precedes F and G precedes H. At 2 s spacing, compare the nominal cycle, all individual periodic cycles and arbitrary order changes. Select the threshold between the latter two outcomes to expose a counterexample. No frequency of real-world occurrence is inferred.

## Results

|Protocol|Maximum rise K|15 K criterion|
|---|---:|---|
|Nominal A through H|12.284096|Pass|
|Worst individually repeated order|14.762265|Pass|
|Changing orders|15.128770|Exceeds|

Repeat **A E C G H D F B**. This puts the energetic strikes late in the batch. Then begin **A E F B**, which puts two energetic strikes close together immediately after that hot boundary. Slot four reaches the limiting peak. Finish with C D G H. Both orders use the same eight impacts.

The independent threshold is 2.024230252 s. The larger centisecond choice adds 0.24 s per eight-impact batch relative to 2 s spacing. Independent force-law integration and exhaustive scheduling gave a peak difference below 1e−9 K on this case. The 81 reachable subsets suffice for the optimization. Median solve time including threshold search was 0.387 ms on the recorded host. [Validation](../VALIDATION.md) and [benchmark conditions](../BENCHMARKS.md) separate numerical checks from machine-specific timing.

## Limits and future work

This model assumes temperature-independent restitution, a single heat store, complete conversion of loss to local heat and negligible contact time. A 16 s cooling constant instead of 12 s moves the computed threshold to 2.699 s. Measure rebound, thermal relaxation and energy partition before interpreting real equipment. A two-node core and surface model would require retaining multiple incomparable endpoint states. Validate such an extension against a separate enumeration and withheld sensor histories.

## Numerical references

[SciPy event integration](https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html) · [Brent root finding](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.brentq.html)
