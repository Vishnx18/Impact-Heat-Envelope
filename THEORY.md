# From contact velocity to a thermal bound

## Isolated normal impact

Let $x\ge0$ be overlap in m, $v=\dot x$ positive on approach and $m$ the effective mass in kg. Set $x(0)=0$, $v(0)=u>0$ and terminate on return to zero overlap with $v=-eu$. The support is fixed, there is no gravity during contact, and there is no adhesion or tangential motion. Use the Hunt–Crossley form

$$m\dot v=-k x^{3/2}(1+\alpha v).$$

Here $k$ has units of N per metre to the power 3/2 and $\alpha$ has units s/m. A single material parameter is held constant across speeds. With $E=mv^2/2+2kx^{5/2}/5$,

$$\dot E=-k\alpha x^{3/2}v^2\le0.$$

Thus $Q=m u^2(1-e^2)/2$ joules are lost. Assign the entire loss to a single thermal body as a modelling assumption. Real dissipation can also heat the striker or leave as sound.

Use $v\,dv/dx=\dot v$ separately on loading and unloading. With $I(z)=z-\ln(1+z)$, integration of $mv\,dv/(1+\alpha v)=-kx^{3/2}dx$ gives

$$\frac{m}{\alpha^2}I(\alpha v)+\frac{2k}{5}x^{5/2}=\frac{m}{\alpha^2}I(\alpha u).$$

Both terms have energy units. At separation solve $I(-b)=I(a)$ with $a=\alpha u$, $b=ae$. The derivative of the left side in $b$ is $b/(1-b)>0$ for $0<b<1$. It diverges in value toward 1, and $I(-a)>I(a)$ for $0<a<1$ by the power series. Hence a unique root lies between 0 and $\min(1,a)$. This maintains a positive force multiplier. Stiffness affects duration and penetration but cancels from this isolated rebound calculation.

The solver bisects 60 times, subject to floating precision. For $|z|\le0.01$ use the series from order 2 through 12 to avoid cancellation. The omitted absolute tail is at most $|z|^{13}/[13(1-|z|)]$. For $0<a<10^{-6}$ matching powers in the root equation gives $1-e=2a/3-4a^2/9+O(a^3)$. Compute loss directly in that branch. At zero damping use $e=1$.

## Thermal discretization

Start at ambient, $\theta=0$ K rise. Between consecutive events spaced by $d$ seconds solve $\dot\theta=-\theta/\tau$ exactly with fixed ambient. At event $j$ inject $h_j=Q_j/C$ K where $C$ is J/K. Thus the post-impact update is

$$\theta'=q\theta+h_j,\qquad q=\exp(-d/\tau).$$

The same spacing applies across batch boundaries. Temperature decreases between events, so checking post-impact peaks suffices. This is an impulse approximation. Check that physical contact durations are short relative to spacing and cooling time before interpreting it. Each impact speed is externally reset. Mechanical and material properties have no temperature feedback.

## Why a single order is insufficient

Every batch contains exactly one copy of each event. The within-batch precedence rules reset after the last event. For a legal subset $S$ of completed events, retain the largest post-impact rise from a cold start, $D(\varnothing)=0$. For each unused event whose predecessors are present, update

$$D(S\cup\{j\})\gets\max(D(S\cup\{j\}),qD(S)+h_j).$$

All future maps are increasing and all orders of the same subset multiply the incoming temperature by the same $q^{|S|}$. Thus discarding cooler paths is exact. Every legal prefix extends to a full order by appending remaining events in nominal order.

Write $U$ for the full batch of $n$ events. For any sequence of batches the next boundary is at most $q^n\theta+D(U)$. Repeating the maximizing order approaches

$$B=\frac{D(U)}{1-q^n}.$$

From ambient, after $m$ repetitions the boundary deficit is $Bq^{nm}$. Switching to the order that maximizes a potentially different prefix yields the supremum

$$P=\max_{\varnothing\ne S\subseteq U}\big(q^{|S|}B+D(S)\big).$$

The upper bound follows from monotonicity. The construction approaches it arbitrarily closely, so it is tight. The witness is a limiting sequence. Its peak need not occur in the first cold batch. A fixed-order test ties the boundary to the same order as the prefix, losing this freedom.

## Stability, cost and spacing

Positive spacing gives a contraction. Input errors of at most $\epsilon$ K per pulse contribute at most $\epsilon/(1-q)$ K in an infinite train. Use expm1 for the boundary denominator. This is floating arithmetic without directed interval rounding. Tight margins need independent checking.

Larger spacing decreases every nonnegative weighted history. Bisect the feasible threshold over 0.05–600 s, retaining the passing endpoint. For an interior crossing 36 iterations give width below $8.74\times10^{-9}$ s in exact arithmetic. Resolution and physical uncertainty are separate. Rounding the passing endpoint up to hundredths can be conservative near a grid boundary. Changing only $\tau$ scales an interior threshold proportionally because only $d/\tau$ appears.

Each solve costs $O(n2^n)$ time and $O(2^n)$ memory, plus the input edges. The threshold uses at most 38 extra solves. Four independent two-event chains have $3^4=81$ reachable subsets out of 256 masks and $8!/2^4=2520$ legal orders.
