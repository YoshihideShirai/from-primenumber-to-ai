# References and verification notes

Working draft prepared on 20 December 2026. Update the research-status section before presenting.

## Historical portraits

- Carl Friedrich Gauss: Christian Albrecht Jensen, [portrait, 1840](https://commons.wikimedia.org/wiki/File:Carl_Friedrich_Gauss_(C._A._Jensen).jpg), Pulkovo Observatory, via Wikimedia Commons (public domain). This depicts Gauss in later life, not at age 15.
- Leonhard Euler: Jakob Emanuel Handmann, [portrait, 1753](https://commons.wikimedia.org/wiki/File:EulerLeonhard.jpg), Kunstmuseum Basel, via Wikimedia Commons (public domain).
- Bernhard Riemann: [photograph dated 1863](https://commons.wikimedia.org/wiki/File:Georg_Friedrich_Bernhard_Riemann.jpeg), photographer unknown, via Wikimedia Commons (public domain).

## Classical background

1. **NIST Digital Library of Mathematical Functions**, Chapter 25, [§25.2 Definition and Expansions](https://dlmf.nist.gov/25.2). Definition of the zeta function, analytic continuation and Euler product. See slides 5–8.
2. **Clay Mathematics Institute**, [Riemann Hypothesis](https://www.claymath.org/millennium/Riemann-Hypothesis/). Prime distribution, statement of the hypothesis and links to Riemann's 1859 manuscript and Bombieri's official problem description. See slides 4, 6–8.
3. Bernhard Riemann (1859), *Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse*. Original paper, available through the Clay reference above. David R. Wilkins, trans., [*On the Number of Prime Numbers less than a Given Quantity*](https://www.claymath.org/wp-content/uploads/2023/04/Wilkins-translation.pdf) (preliminary translation, December 1998), hosted by the Clay Mathematics Institute.
4. Tom M. Apostol (1976), *Introduction to Analytic Number Theory*, Springer. Suggested background reading for prime factorization and prime counting.
5. NIST DLMF, [§25.6 Integer Arguments](https://dlmf.nist.gov/25.6). Standard formulas for positive even zeta values. Roger Apéry (1979), *Irrationalité de ζ(2) et ζ(3)*, Astérisque 61, pp. 11–13. Background for the discussion of zeta values.

6. Andreas Strömbergsson, [Analytic Number Theory lecture notes, §13, Theorem 13.1 and Remark 13.1](https://www2.math.uu.se/~ast10761/analtalt08/www_notes.pdf#page=200). Von Mangoldt's explicit formula, the midpoint convention at prime powers and symmetric summation over zeros. See slide 7.

- Ricardo Pérez-Marco, [Notes on the Riemann Hypothesis, §2.6](https://webusers.imj-prg.fr/~ricardo.perez-marco/publications/articles/riemann.pdf), equations (2.4)–(2.5). Explains Riemann's weighted prime-power counting staircase, its Mellin transform, and the Fourier–Laplace interpretation in the logarithmic variable. See slide 6.

- Leonhard Euler, [Variae observationes circa series infinitas (E72)](https://scholarlycommons.pacific.edu/euler-works/72/). The Euler Archive identifies this as the first paper containing Euler product expansions, written in 1737 and published in 1744. The date on slide 5 is the year of writing.

### Gauss's early observation (slide 4)

- Carl Friedrich Gauss, letter to Johann Franz Encke (1849), [English translation, p. 34](https://math.nyu.edu/~tschinke/teaching/Fall10/nt10-2/nt-02.pdf#page=34). Gauss recalls beginning his investigation in 1792 or 1793, counting primes and conjecturing a mean density inversely proportional to the logarithm. His proposed approximation was the logarithmic integral.
- Mathematical Association of America, [The Origin of the Prime Number Theorem](https://old.maa.org/node/1732760). Historical context for Gauss's recollection and the conjecture.
- MacTutor, University of St Andrews, [Carl Friedrich Gauss](https://mathshistory.st-andrews.ac.uk/Biographies/Gauss/). Birth date: 30 April 1777. The recollected years imply an age of around 15; they do not establish an exact date or age.

The graph on slide 4 compares exact counts up to 100 with the simpler asymptotic equivalent $x/\log x$. Gauss's logarithmic-integral approximation is historically more precise. The prime number theorem, proved in 1896, describes relative accuracy.

- Nobushige Kurokawa and Masato Wakayama, [Extremal Values of Double and Triple Trigonometric Functions](https://doi.org/10.2206/kyushujm.58.141), Kyushu Journal of Mathematics 58 (2004), 141–166. Relates extremal values of the triple sine function to $\zeta(3)$. See slide 10.

- Lowell Schoenfeld (1976), *Sharper bounds for the Chebyshev functions θ(x) and ψ(x). II*, Mathematics of Computation 30, pp. 337–360, Corollary 1 (6.18). The conditional bound $|\pi(x)-\operatorname{Li}(x)|<\sqrt{x}\log x/(8\pi)$ for $x\ge2657$ uses the principal-value logarithmic integral from 0 to $x$; see also [Improving bounds on prime counting functions by partial verification of the Riemann hypothesis](https://link.springer.com/article/10.1007/s11139-022-00616-x), equation (1.1). Slide 8 plots sampled sieve counts minus numerical $\operatorname{Li}(x)$ and compares them with the bound, rather than simulated fluctuations.

## Geometric approaches to arithmetic

- The Stacks Project, [Lemma 26.17.2 (Tag 01JQ)](https://stacks.math.columbia.edu/tag/01JQ). The fibre product of affine schemes over a common affine base corresponds to a tensor product of their coordinate rings. The two affine lines in slide 9 give the example $\mathbb R[x]\otimes_{\mathbb R}\mathbb R[y]\cong\mathbb R[x,y]$.

- Jacob Lurie, [Lecture 1: Overview](https://people.math.harvard.edu/~lurie/205notes/Lecture1-Overview.pdf) (2018), example 1. Explains geometric zeta functions, the analogy with number fields, and Weil's geometric proof for curves over finite fields. See slide 9.
- [Zeta-function in algebraic geometry](https://encyclopediaofmath.org/wiki/Riemann_zeta_function), Encyclopedia of Mathematics. The Euler product over closed points specializes to the classical Riemann zeta function for the spectrum of the integers. See slide 9.

- Shinichi Mochizuki, [Inter-universal Teichmüller Theory IV](https://www.kurims.kyoto-u.ac.jp/~motizuki/Inter-universal%20Teichmuller%20Theory%20IV.pdf), §2. The proposed proof of the ABC conjecture. For the objection to the proof, see Peter Scholze and Jakob Stix, [Why abc is still a conjecture](https://www.math.uni-bonn.de/people/scholze/WhyABCisStillaConjecture.pdf). See slide 9.

- Nobushige Kurokawa, Hiroyuki Ochiai and Masato Wakayama, [Absolute Derivations and Zeta Functions](https://ems.press/content/book-chapter-files/27329), Documenta Mathematica, Extra Volume Kato (2003), pp. 565–584. Background on absolute mathematics, the field with one element, arithmetic rings and zeta functions.
- OpenAI, [Arithmetic tensor geometry (11 December 2026), preprint summary](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/README.md). Describes tensors with indices associated with plane points and a geometric cost based on the convex hull of points sharing an index; the cost is additive under tensor product. The paper applies the framework to arithmetic approximation. See slides 10–12. The preprint summary does not establish independent acceptance of the claims or a direct relationship with absolute mathematics.

## Recent research and verification status

- **Levent Alpöge**, [author's announcement](https://alpo.ge/remark.pdf), November 2026. The author reports discovering a proof of the Riemann hypothesis with Claude and formalizing the arguments.
- **Clay Mathematics Institute**, [Millennium Prize Problems Update](https://www.claymath.org/news/millennium-prize-problems-update/), 4 December 2026. CMI acknowledges the announcement and emphasizes the continuing process of rigorous human understanding. This is not a statement of prize acceptance.
- **OpenAI**, [mathematics repository](https://github.com/openai/math), 11 December 2026: author-provided preprint summaries describe the following claims (see slide 12). These sources establish what was announced, not independent validation.
  - [Algebraic independence of odd zeta values](https://github.com/openai/math/blob/main/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/README.md). Claims algebraic independence of pi and all odd zeta values at integers at least 3; this implies their transcendence and irrationality. The summary cites the monodromy orbit theorem for periods.
  - [Schanuel's conjecture](https://github.com/openai/math/blob/main/preprints/Schanuels-conjecture-December-11-2026/README.md). States the conjecture and gives concrete examples of algebraic independence.
  - [The extended Riemann hypothesis for Dedekind zeta functions](https://github.com/openai/math/blob/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/README.md). Claims the critical-line property for every number field, including the rational numbers.
  - [Lean comparator challenge for Schanuel's conjecture](https://github.com/openai/math/blob/main/lean/ComparatorChallenges/Schanuel.lean). The displayed challenge contains `sorry`; a challenge statement is not a completed checked proof. The full proof and any separate verification have not been audited here.

### Updates through 31 December 2026 (40-minute slide 12; 80-minute slide 22)

- [Lean/Mathlib community: Lean verification of the Riemann Hypothesis](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/), November 2026. The statement matched the existing Mathlib definition and independent checkers accepted the proof. [Andrew Sutherland's verification log](https://math.mit.edu/~drew/grh/) records the original proof checks; [his extended RH slides](https://math.mit.edu/~drew/RHextended.pdf) compare three proof sizes.
- [Clay Mathematics Institute, Millennium Prize Problems Update](https://www.claymath.org/news/millennium-prize-problems-update-2/), 23 December 2026. Distinguishes correctness from the mathematical community's understanding and acceptance; does not award a prize.
- [Sutherland, verification of Dedekind zeta RH](https://math.mit.edu/~drew/erh/), updated 24 December 2026. All checks passed including an isolated-machine re-run; formal statements, not a full human audit of the definitions or proof. [Michael Rubinstein's exposition and verification](https://math.uwaterloo.ca/~mrubinst/openai_erh/) and [Alpöge/Claude proof guide](https://math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/) offer reading aids.
- OpenAI, [RH for elliptic curves over Q and their symmetric powers](https://github.com/openai/math/tree/main/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026), 19 December 2026. [Sutherland's verification of the BSD family](https://math.mit.edu/~drew/openai-bsd/) includes elliptic RH among six challenges (all 48 checks passed). Do not extend that verdict to all symmetric powers without checking the scope.
- OpenAI, [Artin holomorphy and positive interpolation](https://github.com/openai/math/tree/main/preprints/Artin-holomorphy-and-positive-interpolation-December-25-2026) and [BSD for abelian varieties over number fields](https://github.com/openai/math/tree/main/preprints/The-Birch-and-Swinnerton-Dyer-conjecture-for-abelian-varieties-over-number-fields-December-25-2026), 25 December 2026. [MIT's full BSD verification](https://math.mit.edu/~drew/full-bsd/), updated 29 December: all 88 checks pass for 11 challenges, nine with two author-provided patches. The separate Artin manuscript and the full scope of each paper are not audited here.
- Anonymous [constantterm/gln](https://github.com/constantterm/gln), reported 29 December. Claims Grand RH and Langlands reciprocity for general linear groups over number fields. [Sutherland's verification](https://math.mit.edu/~drew/gln/) updated 30 December 15:40 UTC: six of eight checks passed, two inconclusive due to export-size limits, no rejection. The custom challenge definitions (37,779 lines) must still be checked for equivalence to the intended mathematics. AI attribution is not confirmed; no claim of full resolution of the Langlands program is made.

### Mathematical foundations and reported AI-assisted extensions

The slide compares established mathematical tools and conceptual analogies with selected reported new techniques. Its arrows do not establish that every historical approach directly influenced a particular proof. In particular, no direct dependence on absolute mathematics or IUT is asserted. The complete announcement timeline and verification details below remain relevant (40-minute slide 12; 80-minute slide 22).

### Main mathematical approaches in the AI research slide

These references support the editorial classification of the reported key innovation or bottleneck-breaking technique, not a consensus ranking of originality or an independent proof. For Alpöge/Claude, the [guide's explicit comparison of classical and new components](https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/outline_versions/rh-outline-v1.5.6.pdf#page=41) identifies the global Gram determinant construction via theta lifts and its lower bound; Algebra is shorthand for the arithmetic/automorphic portion, which crosses disciplines. The anonymous Geometry label is tentative and limited to the Grand RH argument, not the entire reciprocity claim.

- Alpöge/Claude: [shortened RH proof reading guide](https://math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/), v1.5.15, Theorems A–C (Hermitian lattices, theta lifts and automorphic methods). The guide identifies which steps are outlined and depend on the Lean development.
- OpenAI: [Monodromy and algebraic relations among periods](https://github.com/openai/math/tree/main/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026); [odd zeta manuscript source](https://github.com/openai/math/blob/main/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/build/main.tex) and [Schanuel manuscript source](https://github.com/openai/math/blob/main/preprints/Schanuels-conjecture-December-11-2026/build/main.tex). Periods, algebraic monodromy and adelic comparison.
- Extended RH: [Rubinstein-directed OpenAI RH reading guide](https://math.uwaterloo.ca/~mrubinst/openai_erh/) (geometric tensor bounds, explicit formula, and Frobenius classes in the number-field appendix; work in progress).
- Elliptic RH: the December 19 preprint abstract linked above describes an arithmetic analogue of Frobenius graph intersection theory and global/local bounds.
- Artin/BSD: [Artin holomorphy and positive interpolation](https://github.com/openai/math/tree/main/preprints/Artin-holomorphy-and-positive-interpolation-December-25-2026); [Synthetic arithmetic cohomology I: Construction and Riemann–Roch](https://github.com/openai/math/tree/main/preprints/Synthetic-arithmetic-cohomology-I-Construction-and-Riemann-Roch-December-25-2026); [OpenAI release overview, result 387](https://github.com/openai/math/blob/main/overview.tex). Positive Fourier interpolation and arithmetic cohomology volume comparison respectively.
- Anonymous claim: [The Langlands program over number fields: RH, Ramanujan and Selberg](https://math.uwaterloo.ca/~mrubinst/langlands_gln/), v1.2, §§6, 8 (numerical shtukas, intersection pairings and automorphic/Galois methods). [Martin Raum's statement analysis](https://hexagonmath.org/pdf/2612.12112v1) identifies comparisons needed between custom and classical statements. AI attribution is unknown.

### Verification checklist for the next revision

- [x] Record stated conclusions from the OpenAI preprint summaries.
- [ ] Audit the full manuscripts and exact hypotheses.
- [x] Summarize representative methods in accessible English with references; full manuscript and formal-proof audits remain open.
- [x] Identify the immediate claimed consequence for odd zeta values: transcendence, hence irrationality.
- [ ] Verify the underlying proofs and dependencies.
- [ ] Locate any formal proof repository and exact revision. Check theorem statements, imports, dependencies, axioms, admitted lemmas and reproducible build instructions.
- [x] Record published independent formal-check status for RH/GRH, ERH, elliptic RH, BSD, and the anonymous claim (see updates above).
- [ ] Independently audit the odd zeta, Schanuel, all symmetric-power and Artin manuscript claims, and assess mathematical definitions and human review status.

## From proof assistants to verified software

- [Business + IT, Anthropic publishes Rattle as a research preview](https://www.sbbit.jp/article/cont1/189471), 20 December 2026 (Japanese; public portion consulted). Introduces Rattle, AnTT, contracts, the verified backend and limitations.
- Anthropic, [Rattle repository](https://github.com/anthropics/rattle), especially Overview, Demos and Security considerations. Describes the trusted frontend, MIR semantics, verified backend, and the reported AnTT check of a translated Lean GRH proof (not peer-reviewed). The project is a research preview, not recommended for production or untrusted code.
- Anthropic, [Rattle language README](https://github.com/anthropics/rattle/blob/main/rattle/README.md). Clarifies the scope of backend verification for programs without foreign code, the trusted frontend, and limitations. See slide 14.

## Lean and presentation tooling

- [Lean language documentation](https://lean-lang.org/functional_programming_in_lean/Introduction): Lean as an interactive theorem prover and programming language.
- [Marp](https://marp.app/): Markdown presentations and math syntax.
- [Marp for VS Code](https://github.com/marp-team/marp-vscode): authoring and preview.
- [Marp CLI](https://github.com/marp-team/marp-cli): export.


## Additional sources and worked examples for the 80-minute edition

Earlier slide numbers in these references refer to the 40-minute edition.

- Slide 7: Euler product by expanding absolutely convergent geometric series; see Euler's original paper and the NIST DLMF sources above. Unique factorization accounts for each integer exactly once.
- Slide 9: original illustrative sine-wave plots (not data from the explicit formula).
- Slide 11: [Wilkins's Riemann translation](https://www.claymath.org/wp-content/uploads/2023/04/Wilkins-translation.pdf#page=5), printed p. 4 (PDF p. 5); the short quotation is in the discussion of the roots of ξ(t). The original notation uses s = 1/2 + it.
- Slide 11 background: [scan of Riemann's original German article](https://commons.wikimedia.org/wiki/File:Ueber_die_Anzahl_der_Primzahlen_unter_einer_gegebenen_Gr%C3%B6sse.pdf), PDF p. 4 (printed p. 139 of the collected edition), containing the passage on the real roots. Public domain; Wikimedia Commons.
- Slide 17: [Jacob Lurie, Lecture 1: Overview](https://people.math.harvard.edu/~lurie/205notes/Lecture1-Overview.pdf), Example 1, finite-field zeta functions and the analogy with classical RH. For the original worked example E: y² = x³ + x + 1 over F₅, direct enumeration gives eight affine points: (0,1), (0,4), (2,1), (2,4), (3,1), (3,4), (4,2), (4,3). With the point at infinity, the count is 9. The discriminant is nonzero modulo 5, and Hasse's bound gives |9 − 6| = 3 ≤ 2√5. This illustrates the geometric analogue; it is not a proof of classical RH.
- Slide 25: [Lean playground](https://live.lean-lang.org/), [Lean natural numbers lemmas, Nat.add_comm](https://lean-lang.org/doc/api/Init/Data/Nat/Lemmas.html), and the [local demonstration source](examples/lean-demo.lean). The sample uses an existing theorem rather than claiming a new mathematical discovery. Check the live environment before the lesson.


## Tensor geometry and computational complexity

- OpenAI, [Euclidean geometry in the asymptotic spectrum of tensors](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/README.md) (24 November 2026): geometric costs for shared tensor indices. The companion papers apply this framework to arithmetic complexity.
- OpenAI, [The matrix multiplication exponent is nine fourths](https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/README.md) (24 November 2026): claims the square matrix multiplication exponent is $9/4$ over every field. The reported Lean scope covers division-free formal arithmetic circuits. The asymptotic exponent is an infimum, not evidence of practical speedup or an attained $O(n^{9/4})$ bound.
- OpenAI, [Arithmetic tensor geometry](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/README.md) (11 December 2026): related geometric costs and an adelic comparison theorem over number fields and completions.
- David Bryant and Paul Tupper, [Euclidean Tensor Geometry and Diversity Theory](https://arxiv.org/abs/2612.34058) (21 December 2026): discusses the connections between Euclidean tensor geometry, complexity and number theory. This discussion does not on its own verify the claimed results.
- News: [Business+IT, 25 November 2026](https://www.sbbit.jp/article/cont1/188747); [Hokkaido University Knowledge Infrastructure Research Division](https://knowledge.iic.hokudai.ac.jp/ai-related/matrix-multiplication-exponent-nine-fourths.html).
- New slides: 40-minute edition, slide 11; 80-minute edition, slides 20–21. Diagrams are original schematic illustrations. Reported claims require independent review.
