# Speaker notes

[日本語版の発表者ノート](speaker-notes.ja.md)

Use the cues to speak naturally, rather than reading them word for word. Invite interruptions. The planned speaking time is 25 minutes, followed by 10 minutes of Q&A and 5 minutes of English feedback.

## 1. From Prime Numbers to Artificial Intelligence (2 min)

"I studied mathematics at university, and recently I have seen some exciting developments in areas connected to my studies. Today, I'd like to explain why prime numbers are so interesting, how mathematicians have approached them, and how AI may change mathematical research."

Ask: "What have you heard about AI solving mathematical problems?"

## 2. Prime numbers (2 min)

Speaking cues:

- Definition: an integer greater than one whose only positive divisors are one and itself. In other words, it can be divided evenly only by one and itself.
- Point to the integers from 1 to 100; primes are highlighted. Compare unequal gaps such as 2 to 3, 23 to 29, and 89 to 97.
- Simple definition, complex distribution. Primes have patterns, but the spacing is irregular.

Ask: "Can you see a simple pattern in the gaps between prime numbers?"

## 3. Integers at the foundation of mathematics (2 min)

Speaking cues:

- The previous slide showed an elementary definition but an irregular distribution.
- Integers and basic arithmetic are among the most fundamental mathematical objects. Number theory studies their properties, and algebra offers tools for understanding their structure.
- Many deep questions about prime distribution resisted direct elementary approaches. The dashed boundary represents the difficulty of moving beyond the familiar arithmetic and algebraic viewpoint.
- This is not a claim that earlier number theory made no progress or that elementary methods can never prove deep results. The motivating question is why new ways of looking at the problem became valuable.
- Transition: Gauss changed the perspective from the location of individual primes to the number of primes below a given limit.

At this stage focus only on algebra and number theory. Introduce the other mathematical perspectives after stating the Riemann hypothesis.

Ask: "What if we stopped trying to find individual primes and looked at their overall distribution instead?"

## 4. Gauss: from individual primes to patterns (2 min)

"Rather than trying to predict individual primes, Gauss considered how many primes there are below a given limit. This is a powerful change of perspective. The approximation becomes better in relative terms as x grows. It does not mean the absolute difference becomes smaller."

Historical cue: Gauss was around 15 years old (1792–1793), according to his recollection in an 1849 letter to Johann Franz Encke. He counted primes using prime tables and conjectured an average density of $1/\log x$, leading to the logarithmic integral $\int_2^x dt/\log t$. The precise date is uncertain. This was an empirical conjecture, not a proof. See references.md.

The solid staircase gives the exact number of primes less than or equal to x. The dashed curve shows x / log x (natural logarithm), plotted for x from 2 to 100. At x = 100, the exact count is 25 and the approximation is about 21.7. Ask: "How can such a smooth curve describe an irregular distribution?" The plot illustrates the approximation, while the formula describes its asymptotic behavior. Gauss investigated approximations including the logarithmic integral. Hadamard and de la Vallée Poussin proved the prime number theorem in 1896.

## 5. Euler: a bridge from integers to analysis (2 min)

"Look at the two sides of this equation. The first side contains all positive integers. The second side contains only primes. This works because of unique prime factorization. It connects arithmetic to the study of functions."

Point to 12 in the left panel and 2 and 3 in the right panel. The factor for each prime is a geometric series: for example, the factor for 2 contains terms for powers of 2, and the factor for 3 contains terms for powers of 3. Multiplying these factors produces the term for 12 exactly once, from 2 squared times 3. The same idea applies to every positive integer. The diagrams show only the first few numbers; both the sum and product are infinite. Ask: "How can a product involving only primes represent all positive integers?"

Historical cue: Euler's paper introducing Euler products was written in 1737 and published in 1744 (Euler Archive, E72). The date on the slide refers to the year of writing. The complex-variable notation on the slide is modern.

Read zeta as the name of the Greek letter and read the product as "the product over all primes." Keep the region of convergence visible.

## 6. Riemann: prime distribution as a signal (1 min)

Speaking cues:

- Think of the prime-counting staircase as a signal. Can we study its irregular variation using tools for analyzing waves?
- Riemann actually used a related weighted prime-power staircase $J(x)=\sum_{p^k\le x}1/k$. Its Mellin transform is $\log\zeta(s)/s$ for $\operatorname{Re}(s)>1$ (the logarithm defined by the Euler product).
- Set $u=\log x$. Then $x^{-s}=e^{-\sigma u}e^{-itu}$. The integral becomes the Fourier transform of the exponentially weighted signal $J(e^u)e^{-\sigma u}$ for $u\ge0$, extended by zero for $u<0$. Fourier inversion recovers the staircase at continuity points, with the midpoint convention at jumps.
- The center plot gives examples of oscillatory Fourier kernels. It is illustrative, not a plot of the zeta function or an exact spectrum.
- Riemann used complex analysis and analytic continuation of zeta to connect the zeros with fluctuations in prime distribution. The next slide uses the related Chebyshev function $\psi(x)$, whose prime-power weights are $\log p$ rather than $1/k$.
- The signal-processing viewpoint is a modern way to explain the mathematics, not a claim about Riemann's private historical motivation.

Ask: "Does this remind you of Fourier analysis for a signal?"

## 7. Prime distribution and zeta zeros (1 min)

Speaking cues:

- Weighted prime count: each prime power contributes the logarithm of its underlying prime.
- Left: $A(x)$ is the smooth trend, containing all the terms that are independent of the non-trivial zeros.
- Middle: $B(x)$ is the oscillatory contribution of the non-trivial zeros. The graph shows the approximation $B_{20}(x)$ calculated from the first 20 conjugate pairs. Its vertical scale is different from the other two plots to make the fluctuations visible.
- Right: adding the first two curves gives the dashed reconstruction $A(x)+B_{20}(x)$. The solid staircase is the exact weighted prime count. A finite sum is not exact; adding more zero terms refines the reconstruction away from jumps.
- No randomness or simulated primes: the staircase is calculated from actual prime powers and the curve from numerically computed zeta zeros.
- Ask: "Does this remind you of reconstructing a signal from frequencies?"
- For a zero $\rho=\beta+i\gamma$, the real part controls the scale $x^\beta$, and the imaginary part gives an oscillation in $\log x$. This is a connection to the idea of frequencies in Fourier analysis.
- Under the Riemann hypothesis, all non-trivial zeros have real part one half.

Technical detail: the explicit formula holds for real $x>1$ away from prime powers. At a prime power the left-hand side is replaced by the average of the two one-sided limits. Sum over non-trivial zeros with multiplicities, using a symmetric cutoff in the absolute imaginary part. The function is a weighted count of prime powers, not the unweighted prime count $\pi(x)$. See the explicit formula reference in references.md.

## 8. The Riemann hypothesis (2 min)

"Imagine plotting complex numbers on a plane. The hypothesis states that all the non-trivial zeros are on a vertical line whose real coordinate is one half. The locations of the zeros are related to how much the actual prime count differs from our approximation."

Point to the shaded critical strip $0<\operatorname{Re}(s)<1$ and the highlighted critical line $\operatorname{Re}(s)=1/2$. The dots show the first three numerically known conjugate pairs of non-trivial zeros; the real and imaginary axes have different scales for readability. The hypothesis concerns all non-trivial zeros, not just the six plotted points.

Point to the right panel: the solid curve is $\pi(x)-\operatorname{Li}(x)$, where $\operatorname{Li}(x)$ is the logarithmic integral (principal value from 0 to $x$), the more accurate Gauss approximation. The dashed curves show the explicit conditional bound $\pm\sqrt{x}\log x/(8\pi)$ for $x\ge2657$ (Schoenfeld 1976, Corollary 1). Actual prime counts were computed with a sieve and compared with numerical values of $\operatorname{Li}(x)$ at $2657$ and every 100 integers from 2700 to 100000. The shaded area represents the permitted error if RH holds, not a statistical confidence interval.

Speaking cue: Gauss estimated the count; Riemann connected fluctuations to zeros; RH guarantees how large the error can be. On the critical line, the scale of each zero term is $x^{1/2}$ (slide 7); controlling the full sum gives the prime-counting error bound, including the logarithmic factor. Finite numerical checks do not prove RH. RH does not tell us the location of every individual prime.

Trivial zeros occur at the negative even integers (outside the figure). Distinguish finite numerical checks from a proof covering infinitely many zeros. See the later slide for the dated proof announcement.

## 9. From arithmetic to geometry (2 min)

Speaking cues:

- Analysis revealed a link between prime distributions and zeta zeros. To understand arithmetic from another perspective, mathematicians also use geometry. What if prime numbers could be treated as points in a space?
- Left: in classical algebraic geometry, the spectrum of the integers has a closed point $(p)$ for each prime $p$. The drawing is schematic and omits the generic point $(0)$; it does not depict the actual topology.
- Right: start with two one-dimensional spaces. Combining them creates a two-dimensional space. The algebraic operation behind this example is a tensor product. The coordinate rings of two affine lines over $\mathbb R$ combine to give the coordinate ring of the affine plane. In algebraic geometry, a tensor product of coordinate rings over the common base corresponds to a product of affine spaces. This is a classical construction in algebraic geometry.
- Kurokawa: absolute mathematics explores $\mathbb F_1$, the hypothetical or formal "field with one element," as a deeper foundation for arithmetic geometry and zeta functions.
- Mochizuki: inter-universal Teichmüller theory (IUT) uses arithmetic-geometric ideas to address the abc conjecture, which relates addition and prime factorization. The proposed proof remains disputed.
- These are distinct research directions. Do not present IUT as a proof of the Riemann hypothesis.

Optional follow-up: Weil's theorem on the Riemann hypothesis for curves over finite fields illustrates why mathematicians look for geometric approaches to arithmetic. See references.md.

Ask: "Can geometry reveal the structure of numbers?"


## 10. Number theory across mathematical disciplines (4 min)

Speaking cues:

- Return to the integers from slide 3: simple objects, deep questions.
- Bring together the algebraic, analytic and geometric perspectives in one diagram. New approaches complement rather than replace earlier ones. Ask: "Why did a problem about prime numbers lead mathematicians into so many different fields?"
- Three mathematical perspectives: algebra (structure), analysis (functions and limits), geometry (spaces).
- Euler product: links the sum over positive integers to the product over primes (see slide 5 and references.md).
- Gauss: prime counting and the search for distribution laws. Riemann: complex analysis of the zeta function.
- Kurokawa: multiple sine functions generalize the classical sine function; particular values relate to odd zeta values, including $\zeta(3)$. This is another analytic direction in his broader work on zeta functions and absolute mathematics (see references.md).
- Alpöge and Claude: the announced Riemann hypothesis proof draws on Fourier-analytic ideas and theta lifts; its review and human understanding are ongoing. See slide 12 and references.md.
- Geometry: Kurokawa's absolute mathematics; recent OpenAI preprints on arithmetic tensor geometry. The green entries mark my research interests; the blue entries mark AI-assisted research.
- Mochizuki: IUT (inter-universal Teichmüller theory), a geometric approach to the ABC conjecture and the relationship between addition and prime factorization. The proposed proof remains disputed. Do not present IUT as a proof of the Riemann hypothesis (see references.md).

The arrows show how a question about elementary objects motivates the use of more abstract mathematical tools. They do not rank the disciplines by importance or claim that all mathematics is formally constructed from the integers. Prime factorization concerns multiplication; prime numbers do not explain all questions about addition and subtraction.

The OpenAI preprint series explicitly names arithmetic tensor geometry; the relationship to absolute mathematics is a topic for discussion, not a confirmed mathematical implication. See references.md.

### My research (green)

Speaking cues:

- Point to the three green entries on the diagram: Riemann's complex analysis, Kurokawa's multiple sine functions, and Kurokawa's absolute mathematics. These relate to my research area.
- Explain the motivation: geometric approaches to arithmetic and the Riemann hypothesis.
- Transition from the highlighted research areas to the blue AI-assisted research entries on the same slide. Point to the analytic approach reported by Claude/Alpöge and OpenAI's geometric research direction on the diagram; distinguish shared research interests from an established connection between their methods.

Absolute mathematics uses approaches inspired by the field with one element, often connecting number theory, geometry and zeta functions. Confirm the exact topics and methods studied by the presenter before adding specifics.

Personalization prompts (complete with the presenter before the lesson):

- What was the precise subject of my study?
- Which analytical or geometric method did I investigate?
- Was there a particular question, theorem or mathematician that influenced me?
- What did I find difficult or fascinating?

Do not invent an institution, thesis, supervisor or research result.

### AI-assisted research (blue)

- Move to the two blue entries on the same map. Point to Claude/Alpöge under analysis and OpenAI under geometry.
- Claude/Alpöge: the reported RH proof uses Fourier-analytic ideas and theta lifts.
- OpenAI: its arithmetic tensor geometry preprint places tensor indices at points in a plane, assigns a geometric cost to shared indices and claims applications to arithmetic approximation.
- Explain the overlap with my research interests without claiming that OpenAI's construction is derived from absolute mathematics. Discuss the reported results and their verification status on the following tensor-geometry and AI results slides.

Speaking cue: "What fascinates me is that AI-assisted research is exploring some of the same mathematical areas that I studied."

## 11. From computational complexity to number theory (1 min)

- In the November 24, 2026 preprint, OpenAI places tensor indices at geometric sites and describes the cost of shared information using distances and related quantities.
- Left: the companion matrix multiplication paper claims that the optimal exponent is $9/4$. Right: the December arithmetic tensor geometry preprint applies related ideas over number fields and their completions, underpinning reported number-theoretic results. The diagram indicates a research connection, not a derivation of one theorem from another. The zeros are schematic.
- Relate matrix multiplication to the teacher's familiarity with machine learning. Distinguish theoretical complexity from practical speed. Lead into the reported number theory results.
- Sources: [Euclidean tensor geometry](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/README.md), [matrix multiplication](https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/README.md), [arithmetic tensor geometry](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/README.md), [Bryant and Tupper's related research](https://arxiv.org/abs/2612.34058).

Useful phrase: "Interestingly, the same geometric ideas appear in both computational complexity and number theory."

## 12. AI builds on centuries of mathematics (1 min)

**Main message:** AI did not start from scratch. It builds on mathematical ideas developed by humans over centuries. The five arrows are connections between established mathematics and the reported new approaches, not a timeline or an assertion of direct intellectual dependence. Riemann's explicit formula is used in the extended RH argument; the elliptic-curve paper explicitly develops an arithmetic analogue of finite-field Frobenius intersection theory. Period/monodromy and cohomological frameworks are linked to the reported new comparison and cohomology constructions. For Claude, automorphic and Galois methods support the difficult lower bound. Absolute mathematics and IUT belong to the broader history of attempts; the slide does not claim that either directly supplied an AI proof.

Speaking cue: *Humans expanded the boundaries of mathematics, and AI is now pushing those boundaries even further.* Focus on the visual relationships rather than reading all the results. The following detailed timeline retains the original verification information, including Artin and the anonymous claim (AI attribution unknown).

Speaking cues (status as of 31 December 2026):

- 20 November: Alpöge and Claude announced RH and GRH for Dirichlet $L$-functions. [Lean/Mathlib community](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) confirmed the classical RH statement matches Mathlib and expressed confidence in the proof; [Andrew Sutherland (MIT)](https://math.mit.edu/~drew/grh/) reports independent checks. Subsequent versions of the formal proof went from roughly 17.4 million lines to 477,000 and 113,000 lines ([Sutherland's slides](https://math.mit.edu/~drew/RHextended.pdf)). Line count is not a measure of human readability.
- 11 December (dated preprints): OpenAI claims the algebraic independence of $\pi,\zeta(3),\zeta(5),\ldots$ over the algebraic numbers, implying transcendence and irrationality of every odd zeta value at integers at least 3. Compare Apéry's earlier irrationality theorem for $\zeta(3)$. Schanuel's conjecture claims that $n$ complex numbers linearly independent over $\mathbb Q$, together with their exponentials, generate a field of transcendence degree at least $n$. The paper gives examples of algebraic independence of $e,\pi,\log\pi,e^\pi,\pi^e$. These two preprint claims are not independently audited here. Algebraic independence means no nonzero rational-coefficient polynomial vanishes on any finite sublist.
- 11 December (dated preprint, released 12 December): OpenAI's extended RH claims $\operatorname{Re}(s)=1/2$ for every nontrivial zero of the Dedekind zeta function $\zeta_K(s)$ for every number field $K$. The case $K=\mathbb Q$ is classical RH. [MIT's independent checks](https://math.mit.edu/~drew/erh/) all passed, including the isolated re-run of 24 December; the checks cover the stated formal theorems, not a complete human audit of the definitions or proofs.
- 19 December: OpenAI reports RH for elliptic curves over $\mathbb Q$ and their symmetric powers. The arithmetic methods draw on analogues of Frobenius graph intersection theory; relate this to the earlier discussion of Weil's finite-field analogy. [MIT's checks](https://math.mit.edu/~drew/openai-bsd/) include a challenge for elliptic-curve RH; do not assume those checks cover all symmetric powers.
- 25 December: OpenAI reports Artin holomorphy and BSD for abelian varieties over number fields. BSD connects the rank of rational points with the order of vanishing of an associated $L$-function at $s=1$. [MIT's report](https://math.mit.edu/~drew/full-bsd/) records 88 successful checks over 11 BSD-family challenges on 29 December, nine using two author-provided patches. This does not establish independent checking of every manuscript claim, including the separate Artin holomorphy paper.
- 29 December: the anonymous [constantterm/gln](https://github.com/constantterm/gln) library claims Grand RH for automorphic $L$-functions and Langlands reciprocity for general linear groups over number fields. [MIT verification](https://math.mit.edu/~drew/gln/) as of 30 December: six of eight checks passed, two gave no verdict because of export size, none rejected. The author's 37,779 lines of custom challenge definitions must still be checked against the intended mathematical questions. Do not attribute this anonymous work to a particular AI company or describe it as solving the entire Langlands program.
- [Clay Mathematics Institute, 23 December](https://www.claymath.org/news/millennium-prize-problems-update-2/): human understanding and broad acceptance matter in addition to correctness. Formal checks are distinct from peer review or prize acceptance. Do not infer a direct derivation of OpenAI's framework from absolute mathematics.



**Why these fields are highlighted:** the slide identifies the branch of mathematics associated with the reported new construction or bottleneck estimate, rather than listing every ingredient. It is an interpretive choice, not a consensus ranking of originality.
- Claude: the [reading guide's “What is classical and what is new” section](https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/outline_versions/rh-outline-v1.5.6.pdf#page=41) identifies the new global Gram determinant construction from iterated theta lifts and its lower bound (Theorem C), with crucial inputs from Galois representations and Euler systems. Use **Algebra** as a shorthand for this arithmetic/automorphic machinery; automorphic theory crosses all three fields, including Shimura varieties and analysis.
- Odd zeta/Schanuel: highlight **Geometry** because the new adelic comparison theorem originating in arithmetic tensor geometry enables the period/monodromy arguments, rather than treating period theory itself as newly invented.
- Extended RH: highlight **Geometry** because the innovation is the tensor analogue of Chebyshev's arithmetic bound, not the classical explicit formula. Elliptic RH: highlight **Geometry** for the proposed arithmetic analogue of Frobenius graph intersection theory.
- Artin: highlight **Analysis** for the reported positive Fourier interpolation approach; BSD: highlight **Geometry** for the proposed synthetic arithmetic cohomology. The classification is about the reported techniques, not a claim that all proofs or novelty have been independently established.
- Anonymous: **Geometry (tentative)** is applied to the Grand RH argument only (numerical shtuka intersections and positivity); no single breakthrough field is assigned to the broader Langlands reciprocity claims, and the formal definitions still need comparison with the classical conjectures.

**Main mathematical methods (representative fields, not exclusive categories):**

- **Alpöge + Claude — algebra, analysis and geometry:** the shortened proof uses theta lifts on Hermitian lattices; the challenging lower bound involves automorphic forms, Euler systems and Galois representations. See the [Rubinstein-directed reading guide](https://math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/), Theorems A–C and the lattice construction. Some inputs are only outlined or taken from the formal proof.
- **Odd zeta values and Schanuel — geometry and algebra:** periods are integrals of algebraic differential forms. The [monodromy paper](https://github.com/openai/math/tree/main/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026) uses an adelic comparison theorem from arithmetic tensor geometry to constrain algebraic relations via monodromy orbits. The odd-zeta manuscript uses motivic multiple zeta values; the Schanuel paper uses comparison systems and a fixed-line test.
- **Extended RH — geometry and analysis:** the [OpenAI RH reading guide](https://math.uwaterloo.ca/~mrubinst/openai_erh/) explains a tensor analogue of Chebyshev's method. An off-line zero would imply an excess of primes through the explicit formula; geometric tensor bounds contradict that excess. Galois/Frobenius classes distinguish how primes split in number fields.
- **Elliptic-curve RH — geometry and analysis:** global height lower bounds and local intersection upper bounds for arithmetic analogues of Frobenius graphs are compared to obtain cancellation in weighted Frobenius trace sums. Connect this to Weil's finite-field analogy.
- **Artin and BSD — analysis, geometry and algebra:** Artin uses positive interpolation of Fourier matrices at zeros; BSD uses volume comparison in the proposed synthetic arithmetic cohomology, involving periods, heights and Selmer complexes, with analytic Frobenius-trace estimates. These are distinct methods in papers from the same date.
- **Anonymous Grand RH/Langlands — geometry and analysis:** the [reading guide](https://math.uwaterloo.ca/~mrubinst/langlands_gln/) describes numerical shtukas and intersection pairings for the RH argument (§6), and automorphic and Galois techniques for reciprocity (§8). This is a provisional interpretation of the formal development; equivalence of custom definitions and AI attribution remain unconfirmed.

Speaking bridge: *The problem is about prime numbers, but the tools come from several different areas of mathematics. Recent proofs use geometric ideas as well as analysis.*


Ask: "What does it take to trust a mathematical result discovered with AI?" Transition to Lean.

## 13. Lean: checking a mathematical proof (1 min)

Speaking cues:

- A mathematician starts with a mathematical problem. AI proposes a proof and produces formal Lean code.
- Lean elaborates the code and the kernel checks the resulting proof term against the formal statement. If Lean reports errors or unsolved goals, the AI can revise the code and try again.
- A checked theorem is valid relative to its axioms and dependencies. Check for admitted proofs (such as `sorry`) or additional assumptions; successful processing alone does not establish that the intended theorem has been proved.
- Humans review the precise statement, the assumptions, and the mathematical meaning. The formal statement must match the original question.
- Example: addition of natural numbers is commutative. Lean checks the proof using the existing theorem `Nat.add_comm`.
- This is a conceptual AI-assisted workflow, not evidence of formal verification for every result on the previous slide.

Ask: "If AI can generate a proof and Lean can verify it, what role should mathematicians play?"

## 14. Rattle: from proofs to software (brief introduction)

Speaking cues:

- In the previous slide, AI and Lean were used to discuss mathematical proofs. Can the same idea carry over to AI-generated software?
- Anthropic's December 2026 research preview Rattle uses Rust-like code with function contracts (requires and ensures) in AnTT, a separate proof assistant.
- The front end translates code to MIR (mid-level intermediate representation) and is trusted for correctness. AnTT checks proof obligations over MIR; verified backend theorems connect those semantics to the executable bytes running under a formal x86-64 Linux model for programs without foreign code, subject to assumptions.
- The official repository reports a further link to mathematics: an existing Lean proof of the generalized Riemann hypothesis was translated to AnTT and checked. The authors note that the proof has not been peer-reviewed. This report does not establish independent acceptance.
- The research preview is not security-audited or suitable for production, and the project lists known gaps. Formal proofs are only as useful as their specifications, model and trusted base.
- Relate this to my work as a software engineer: specifying correctness before asking AI to implement a program.

Ask: "Could AI-generated software become more trustworthy if it comes with a machine-checked proof?"

## 15. The quest continues (1 min)

- Recap how perspectives on arithmetic expanded through analysis and geometry, and how AI adds another research tool. These approaches complement one another.
- Emphasize that AI research claims need verification and that proof remains essential.
- Summarize in your own words in 30–60 seconds. Say “Thank you for listening” to end the presentation, then move to the discussion slide.

Example closing: “We started with a simple question about prime numbers. New perspectives opened new ways to study them. AI may help us explore further, but proof remains essential.”

## 16. Discussion (10 min) and English feedback (5 min)

Invite the teacher to share their impressions first. There is no right answer and no mathematical knowledge test. Follow their interests, ask why, and exchange your own views rather than covering every prompt.

| Discussion prompt | Optional follow-up cues |
|---|---|
| Which part of the story did you find most interesting? | Ask what stood out and why. Offer your own perspective and invite curiosity. |
| How do you feel about AI making new discoveries? | Explore excitement, concerns and expectations. Ask for a concrete example. |
| What would make you trust an AI-generated result more? | Ask what evidence or checks the teacher would find reassuring in daily life. Relate to Lean if useful. |
| How has AI affected the way you teach or learn? | Invite the teacher to share classroom or learning experiences, then compare them with your work as an engineer. |

Possible questions from the teacher (optional):

- Why use complex numbers to study prime numbers?
- Does the Riemann hypothesis predict the next prime?
- How can a new mathematical idea come from AI?
- What parts of a software system are still trusted rather than verified?
- How might this affect the way I work as a software engineer?

Useful phrases for spontaneous conversation:

- "Let me think about that for a moment."
- "The way I see it is..."
- "What makes you say that?"
- "Could you give me an example?"
- "I haven't checked all the details yet."

English feedback (5 min):

Ask the teacher to comment on the clarity of my explanation, suggest more natural phrasing, and point out any vocabulary or grammar worth practising. Try explaining one key idea again using the feedback.

## 17. References (after the lesson)

Share the linked sources for further reading, including the research-status and verification notes.

## 18. This presentation on GitHub (brief introduction)

- Open the repository to show that the English and Japanese slides, Markdown source, notes and references are available together.
- Marp converts Markdown into HTML slides. GitHub Actions builds and deploys them to GitHub Pages.
- Show this briefly at the end of the lesson, or share the repository link afterward if time is short.

## Vocabulary

| English | Meaning in this talk |
|---|---|
| integer | A whole number, including zero and negative whole numbers |
| prime number | An integer greater than one with exactly two positive divisors |
| factorization | Expressing a number as a product of factors |
| distribution | How objects are spread out |
| approximation | A value close to the exact value |
| conjecture | A mathematical statement proposed but not yet established as a theorem |
| analytic continuation | Extending a function beyond its original domain |
| non-trivial zero | A zero other than the negative even integers, for the Riemann zeta function |
| irrational | Not expressible as a ratio of integers |
| transcendental | Not algebraic over the rational numbers |
| proof assistant | Software for writing and checking formal proofs |
| formal verification | Checking a formal statement and proof under specified logical rules |
