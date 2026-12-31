---

marp: true
theme: default
size: 16:9
paginate: true
style: |
  section {
    font-family: Arial, sans-serif;
    background: #fbfaf6;
    color: #202e3a;
    padding: 66px 80px;
    font-size: 36px;
    line-height: 1.4;
  }
  h1 {
    color: #183b50;
    font-size: 47px;
    margin-bottom: 42px;
  }
  h2 { color: #236e71; font-size: 34px; }
  strong { color: #236e71; }
  blockquote {
    border-left: 5px solid #236e71;
    color: #183b50;
    font-size: 32px;
    padding-left: 24px;
  }
  table { font-size: 28px; }
  code { font-size: 0.84em; }
  section.cover { background: #102536; color: #fbfaf6; justify-content: flex-start; padding: 350px 80px 64px; }
  section.cover h1 { color: #fbfaf6; font-size: 65px; line-height: 1.06; max-width: 690px; margin: 0 0 22px; letter-spacing: -0.02em; }
  section.cover h2 { color: #a9ded5; font-size: 32px; line-height: 1.2; font-weight: normal; margin: 0; }
  section.cover p { color: #cbdce2; font-size: 25px; position: absolute; left: 80px; bottom: 55px; margin: 0; }
  section.closing { background: #102536; color: #fbfaf6; justify-content: flex-start; padding: 350px 80px 64px; }
  section.closing h1 { color: #fbfaf6; font-size: 65px; line-height: 1.08; margin: 0 0 24px; letter-spacing: -0.02em; }
  section.closing h2 { color: #efbf72; font-size: 32px; font-weight: normal; line-height: 1.3; margin: 0 0 18px; }
  section.closing p { color: #a9ded5; font-size: 31px; line-height: 1.3; margin: 0; }
  section.closing p:last-of-type { color: #cbdce2; font-size: 25px; position: absolute; left: 80px; bottom: 55px; margin: 0; }
  section.closing::after { color: #cbdce2; }
  section.foundation h1 { margin-bottom: 28px; }
  section.foundation table { display: table; width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 12px 0; margin: 0 0 4px; text-align: center; font-size: 26px; }
  section.foundation th { background: #183b50; color: #fbfaf6; border: 0; font-size: 34px; padding: 12px 8px; }
  section.foundation td { background: #e8efed; border: 0; padding: 10px 10px; vertical-align: middle; line-height: 1.2; }
  section.foundation tr:last-child td { background: transparent; color: #236e71; font-size: 40px; padding: 0; }
  section.foundation p { text-align: center; margin: 0; line-height: 1.2; }
  section.foundation p:has(> strong) { background: #e8efed; border: 2px solid #236e71; padding: 12px 8px; font-size: 30px; }
  section.foundation p:last-of-type { background: #183b50; color: #fbfaf6; border: 0; padding: 16px 8px; }
  section.foundation p:last-of-type strong { color: #fbfaf6; }
  section.foundation p:not(:has(> strong)) { color: #236e71; font-size: 40px; }
  section.algebra-only table { width: 36%; align-self: center; margin-left: auto; margin-right: auto; }
  section.foundation.cross-field { padding-top: 36px; padding-bottom: 36px; }
  section.foundation.cross-field h1 { margin-bottom: 20px; }
  section.foundation.cross-field table { font-size: 24px; }
  section.foundation.cross-field th { padding: 8px 8px; }
  section.foundation.cross-field td { padding: 3px 10px; line-height: 1.15; }
  section.foundation.cross-field p:has(> strong) { padding: 9px 8px; }
  section.foundation.cross-field p:last-of-type { padding: 12px 8px; }
  section.foundation.cross-field tr:last-child td { padding: 0; }
  section.foundation.research-focus tbody tr:first-child td:last-child,
  section.foundation.research-focus tbody tr:nth-child(3) td:nth-child(2),
  section.foundation.research-focus tbody tr:nth-child(4) td:nth-child(2) { background: #daefe2; color: #246b49; box-shadow: inset 0 0 0 3px #43805b; font-weight: bold; }
  section.foundation.ai-focus tbody tr:nth-child(2) td:last-child,
  section.foundation.ai-focus tbody tr:nth-child(5) td:nth-child(2) { background: #dfeaf9; color: #275a9d; box-shadow: inset 0 0 0 3px #507bb6; font-weight: bold; }
  section.foundation.combined-map h1 { margin-bottom: 8px; }
  section.foundation.combined-map table { font-size: 23px; }
  section.foundation.combined-map th:first-child { width: 26%; }
  section.foundation.combined-map th:nth-child(2), section.foundation.combined-map th:nth-child(3) { width: 37%; }
  section.foundation.combined-map tr:last-child td { font-size: 32px; }
  section.foundation.combined-map p:not(:has(> strong)) { font-size: 32px; }
  section.foundation.combined-map p:first-of-type { background: transparent; border: 0; padding: 0; margin: 0 0 12px; font-size: 22px; line-height: 1.4; }
  section.foundation.combined-map p:first-of-type strong { display: inline-block; padding: 3px 12px; border: 2px solid; border-radius: 4px; }
  section.foundation.combined-map p:first-of-type strong:first-child { background: #daefe2; color: #246b49; border-color: #43805b; }
  section.foundation.combined-map p:first-of-type strong:last-child { background: #dfeaf9; color: #275a9d; border-color: #507bb6; }
  section.prime-geometry h1 { margin-bottom: 24px; }
  section.prime-geometry table { display: table; width: 100%; table-layout: fixed; font-size: 28px; border-collapse: separate; border-spacing: 8px 0; }
  section.prime-geometry th { background: #183b50; color: #fbfaf6; border: 0; padding: 8px; }
  section.prime-geometry td { background: #e8efed; border: 0; padding: 5px 8px; }
  section.prime-distribution h1 { margin-bottom: 20px; }
  section.prime-distribution h2 { margin: 18px 0 12px; }
  section.prime-distribution table { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; margin: 10px 0 0; }
  section.prime-distribution table tr { background: transparent; }
  section.prime-distribution th, section.prime-distribution td { background: transparent; border: 0; text-align: center; vertical-align: middle; padding: 9px 0; font-size: 25px; color: #7c8a91; font-weight: normal; }
  section.prime-distribution table strong { display: inline-flex; align-items: center; justify-content: center; width: 43px; height: 43px; border-radius: 50%; background: #236e71; color: #fbfaf6; }
  section.euler-product { padding-top: 42px; padding-bottom: 42px; }
  section.euler-product h1 { margin-bottom: 8px; }
  section.euler-product h2 { margin: 8px 0; font-size: 30px; }
  section.euler-product p { margin: 8px 0; font-size: 30px; }
  section.euler-product p:last-of-type { text-align: center; }
  section.historical p:has(> img[alt^="Portrait:"], > img[alt^="肖像："]) { position: absolute; top: 38px; right: 80px; width: 108px; margin: 0; text-align: center; font-size: 14px; line-height: 1.15; color: #647781; }
  section.historical p:has(> img[alt^="Portrait:"], > img[alt^="肖像："]) img { display: block; width: 100px; height: 118px; object-fit: contain; margin: 0 auto 3px; }
  section.historical.gauss h1 { font-size: 42px; }
  section.gauss h1 { margin-bottom: 12px; }
  section.gauss p { margin: 8px 0; }
  section.zeta-zeros { padding-top: 42px; padding-bottom: 42px; }
  section.zeta-zeros h1 { margin-bottom: 10px; }
  section.zeta-zeros p { margin: 7px 0; font-size: 28px; }
  section.riemann-paper h1 { font-size: 42px; margin-bottom: 36px; }
  section.riemann-paper p:has(> a) { font-size: 26px; }
  section.riemann-paper p:has(> strong) { font-size: 30px; }
  section.riemann-hypothesis h1 { margin-bottom: 10px; }
  section.riemann-hypothesis p { margin: 10px 0; }
  section.geometry-motivation { padding-top: 42px; padding-bottom: 42px; }
  section.geometry-motivation h1 { margin-bottom: 16px; }
  section.geometry-motivation h2 { margin: 10px 0 8px; font-size: 30px; color: #236e71; }
  section.geometry-motivation table { display: table; width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 12px 0; margin: 0; font-size: 25px; text-align: center; }
  section.geometry-motivation th { background: #183b50; color: #fbfaf6; padding: 9px 5px; border: 0; font-size: 24px; }
  section.geometry-motivation td { background: #e8efed; border: 0; padding: 8px 5px; }
  section.geometry-motivation p { text-align: center; margin: 10px 0 0; font-size: 30px; }
  section.tensor-bridge, section.matrix-exponent { padding: 42px 80px; }
  section.tensor-bridge h1, section.matrix-exponent h1 { margin-bottom: 14px; font-size: 43px; }
  section.tensor-bridge p, section.matrix-exponent p { margin: 9px 0; }
  section.tensor-bridge p:last-of-type, section.matrix-exponent p:last-of-type { font-size: 23px; color: #647781; }
  section.ai-results { padding-top: 44px; padding-bottom: 44px; }
  section.ai-results h1 { margin-bottom: 13px; }
  section.ai-results h2 { font-size: 32px; margin: 12px 0 5px; }
  section.ai-results p { margin: 5px 0; font-size: 28px; }
  section.ai-results table { display: table; width: 100%; table-layout: fixed; margin: 8px 0; font-size: 22px; }
  section.ai-results th { background: #183b50; color: #fbfaf6; }
  section.ai-results th:first-child { width: 35%; }
  section.ai-results th:nth-child(2) { width: 43%; }
  section.ai-results th, section.ai-results td { padding: 6px 10px; border-color: #d3dddd; line-height: 1.22; }
  section.ai-results p:last-of-type { font-size: 20px; color: #647781; }
  section.lean-workflow { padding-top: 45px; padding-bottom: 45px; }
  section.lean-workflow h1 { margin-bottom: 12px; }
  section.lean-workflow p { margin: 5px 0 12px; }
  section.lean-workflow pre { margin: 0; font-size: 28px; }
  section.rattle-verification { padding-top: 45px; padding-bottom: 45px; }
  section.rattle-verification h1 { margin-bottom: 14px; }
  section.rattle-verification p { margin: 10px 0; font-size: 28px; }
  section.rattle-verification p:last-of-type { font-size: 23px; color: #647781; }
  section.elementary-limits { padding-top: 45px; padding-bottom: 45px; }
  section.elementary-limits h1 { margin-bottom: 20px; }
  section.elementary-limits h2 { color: #b55a24; width: 68%; align-self: center; text-align: center; border-bottom: 3px dashed #b55a24; padding-bottom: 12px; margin: 0 auto 18px; }
  section.riemann-transform { padding-top: 42px; padding-bottom: 42px; }
  section.riemann-transform h1 { margin-bottom: 8px; }
  section.riemann-transform h2 { margin: 8px 0; font-size: 32px; }
  section.riemann-transform p { margin: 8px 0; font-size: 29px; }
  section::after { color: #647781; font-size: 19px; }
  section.part-divider { background: #102536; color: #fbfaf6; justify-content: flex-start; padding: 340px 80px 48px; }
  section.part-divider h1 { color: #efbf72; font-size: 36px; margin: 0 0 12px; }
  section.part-divider h2 { color: #fbfaf6; font-size: 57px; max-width: 750px; line-height: 1.06; margin: 0 0 18px; }
  section.part-divider p { font-size: 28px; margin: 6px 0; }
  section.part-divider::after { color: #cbdce2; }
  section.part-divider strong { color: #a9ded5; }
---

<!-- _class: cover -->
<!-- _paginate: false -->

![bg](assets/cover-primes-zeros.svg)

<!-- Cover illustration: gold dots on the left mark primes among 1–55; the tapered waves use the first three positive zero ordinates as frequencies, and the right shows those zeros and their conjugates on the critical line. This is a schematic composition, not a quantitative explicit-formula plot. -->

# From Prime Numbers to Artificial Intelligence

## Humanity's quest to understand numbers

Yoshihide Shirai · Part I · 80-minute edition

---

<!-- _class: prime-distribution -->

# Prime numbers

An integer greater than 1 whose only positive divisors are 1 and itself.

## Simple definition, complex distribution

| 1 | **2** | **3** | 4 | **5** | 6 | **7** | 8 | 9 | 10 | **11** | 12 | **13** | 14 | 15 | 16 | **17** | 18 | **19** | 20 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 21 | 22 | **23** | 24 | 25 | 26 | 27 | 28 | **29** | 30 | **31** | 32 | 33 | 34 | 35 | 36 | **37** | 38 | 39 | 40 |
| **41** | 42 | **43** | 44 | 45 | 46 | **47** | 48 | 49 | 50 | 51 | 52 | **53** | 54 | 55 | 56 | 57 | 58 | **59** | 60 |
| **61** | 62 | 63 | 64 | 65 | 66 | **67** | 68 | 69 | 70 | **71** | 72 | **73** | 74 | 75 | 76 | 77 | 78 | **79** | 80 |
| 81 | 82 | **83** | 84 | 85 | 86 | 87 | 88 | **89** | 90 | 91 | 92 | 93 | 94 | 95 | 96 | **97** | 98 | 99 | 100 |

<!-- Integers 1–100 in consecutive rows of 20. Prime numbers are highlighted. -->

---

# Can you find the next prime?

## $2,3,5,7,11,13,17,19,23,29,31,\ \boxed{?}$

**What pattern do you see in the gaps?**

<!-- Answer: 37. 32, 33, 34, 35, 36 are composite. Ask for reasoning, not a formula predicting all primes. -->

---

<!-- _class: foundation algebra-only elementary-limits -->

# Integers at the foundation of mathematics

## Limits of elementary methods

| Algebra |
|:---:|
| Algebraic structures |
| Rings and fields |
| ↑ |

**Number theory**

↑

**Integers: elementary arithmetic** $\quad \ldots,-2,-1,0,1,2,\ldots$

---

<!-- _class: gauss historical -->

# Gauss (1792–93, age ~15): prime distribution

![Portrait:Carl Friedrich Gauss, painted by Jensen in 1840](assets/gauss.jpg)  
1840 portrait

$
\pi(x)\sim\frac{x}{\log x}\qquad(x\to\infty)
$

![w:1120 Actual prime count and approximation from 0 to 100](assets/gauss-prime-count.svg)

---

<!-- _class: euler-product historical -->

# Euler (1737): the bridge to analysis

![Portrait:Leonhard Euler, painted by Handmann in 1753](assets/euler.jpg)  
1753 portrait

## Euler product

$$
\zeta(s)=\sum_{n=1}^{\infty}\frac{1}{n^s}
=\prod_{p\ \mathrm{prime}}\frac{1}{1-p^{-s}}\qquad(\operatorname{Re}(s)>1)
$$

![w:1120 All positive integers compared with primes; 12 and its prime factors 2 and 3 highlighted](assets/euler-product.svg)

Example: $12=2^2\cdot3\qquad\frac{1}{12^s}=\frac{1}{2^{2s}}\times\frac{1}{3^s}$

**All positive integers encoded by primes**

---

# Why does the Euler product work?

$$\left(1+\frac1{2^s}+\frac1{2^{2s}}+\cdots\right)\left(1+\frac1{3^s}+\frac1{3^{2s}}+\cdots\right)\cdots$$

$$\underbrace{\frac1{2^{2s}}}_{2^2}\times\underbrace{\frac1{3^s}}_{3}=\boxed{\frac1{12^s}}$$

**One term for every positive integer** ($\operatorname{Re}(s)>1$)

---

<!-- _class: riemann-transform historical -->

# Riemann (1859)

![Portrait:Bernhard Riemann, photograph dated 1863](assets/riemann.jpg)  
1863 photograph

## Prime distribution as a signal

![w:1120 Prime-power staircase analyzed with Fourier kernels in logarithmic coordinates, leading to the complex zeta function and its zeros](assets/riemann-transform.svg)

$J(x)=\sum_{p^k\le x}\frac1k,\qquad s=\sigma+it,\quad \sigma>1$

$
\frac{\log\zeta(s)}{s}
=\int_1^\infty J(x)x^{-s}\frac{dx}{x},
\qquad x^{-s}=x^{-\sigma}\underbrace{e^{-it\log x}}_{\text{Fourier kernel}}
$

<!-- Riemann's 1859 formula uses the prime-power counting function J(x), not the Chebyshev function psi(x) on slide 10. The log of zeta here is the branch given by its Euler-product series for Re(s)>1. With u=log x the integral is the Fourier transform of J(e^u)e^{-sigma u} on u>=0. The displayed sinusoidal kernels are illustrative, not measured zeta data. The signal interpretation is a modern analogy; Riemann actually invoked Fourier inversion. -->
---

# Understanding a signal through waves

![w:1120 Two sinusoidal components and their sum](assets/wave-components-80.svg)

**Can a complicated signal hide simpler oscillations?**

<!-- A finite sum of two waves is an illustration of superposition, not Riemann's explicit formula. -->

---

<!-- _class: zeta-zeros -->

# Prime distribution and zeta zeros

Weighted prime count: $\psi(x)=\sum_{p^k\le x}\log p$

$
\psi(x)=
\underbrace{x-\log(2\pi)-\frac12\log(1-x^{-2})}_{A(x)}
+\underbrace{\left(-\sum_{\rho}\frac{x^\rho}{\rho}\right)}_{B(x)}
\quad (x>1,\ x\ne p^k)
$

![w:1120 Smooth trend plus oscillations from zeros approximates the actual weighted prime count](assets/zeta-zero-oscillations.svg)

Non-trivial zeta zero $\rho=\beta+i\gamma$: $x^\rho=x^\beta e^{i\gamma\log x}$ (oscillations in $\log x$)

<!-- Explicit formula for x > 1 away from prime powers. A(x) contains all the terms independent of the non-trivial zeros. B(x) is the full sum over zeros, taken symmetrically with multiplicity. B_20(x) uses the first 20 conjugate pairs only; A+B_20 approximates the actual count. The middle chart uses a separate vertical scale. At jumps the count shown is right-continuous; the explicit formula gives the midpoint. -->

---

<!-- _class: riemann-paper -->

![bg right:38% fit opacity:0.72](assets/riemann-paper-1859.jpg)

# Riemann's original paper (1859)

> it is very probable that all roots are real

$\xi(t)=0,\quad s=\frac12+it$

[David R. Wilkins, English translation (1998), p. 4](https://www.claymath.org/wp-content/uploads/2023/04/Wilkins-translation.pdf#page=5)

**How does a conjecture differ from a proof?**

<!-- Riemann's xi(t) uses t rather than the modern xi(s) notation. The quoted phrase appears on printed page 4, PDF page 5. -->

---

<!-- _class: riemann-hypothesis -->

# The Riemann hypothesis

Non-trivial zeros: $\zeta(s)=0\quad\Longrightarrow\quad\operatorname{Re}(s)=\frac12$

![w:1120 Critical line and actual prime-counting error with conditional RH bounds](assets/riemann-hypothesis.svg)

If RH holds: $|\pi(x)-\operatorname{Li}(x)|<\frac{\sqrt{x}\log x}{8\pi}\quad(x\ge2657)$

<!-- The left panel shows only three known conjugate pairs. The right shows the exact prime count at sampled integers (2657, then 2700 to 100000 in steps of 100) minus the numerical logarithmic integral Li(x), defined by the principal-value integral from 0 to x. The dashed bounds are conditional on RH (Schoenfeld 1976, Corollary 1). This finite illustration is not a proof. -->

---

<!-- _class: closing -->

![bg](assets/cover-primes-zeros.svg)

# A new way to study primes

## Arithmetic → Analysis → The Riemann hypothesis

Zeta zeros reveal fluctuations in prime distribution.

Thank you for listening.

---

# Discussion: primes and analysis

- What surprised you most about prime numbers?
- What did you find interesting about Riemann's approach?
- Has this story changed how you see mathematics?

## English feedback

Clarity, vocabulary, one re-explanation

---

<!-- _class: part-divider -->

![bg](assets/cover-primes-zeros.svg)

# Part II

## From Prime Numbers to Artificial Intelligence

**Recap:** primes, functions, zeros

What if numbers could be studied as geometric objects?

---

<!-- _class: geometry-motivation -->

# From arithmetic to geometry

| Prime numbers as points | Building geometric spaces |
|:---:|:---:|
| $p\leftrightarrow (p)\in\operatorname{Spec}\mathbb Z$ | $\mathbb R[x]\otimes_{\mathbb R}\mathbb R[y]\cong\mathbb R[x,y]$ |

![w:1120 Prime numbers represented as closed points and the product of two lines forming a plane](assets/arithmetic-to-geometry.svg)

## Extending the geometric viewpoint

| Kurokawa: Absolute mathematics | Mochizuki: IUT theory |
|:---:|:---:|
| Field with one element ($\mathbb F_1$) | abc conjecture (disputed proof) |

**Can geometry reveal the structure of numbers?**

<!-- The prime-point correspondence and tensor product of the two polynomial rings are classical algebraic geometry. The picture represents only selected closed points of Spec Z, not its topology or generic point. Kurokawa's F_1 approach and Mochizuki's IUT illustrate different arithmetic-geometric directions. IUT addresses the abc conjecture; its proposed proof is disputed. It is not a proof of RH. -->
---

# Why geometry?

![w:1120 Arithmetic solutions become geometric points that can be counted using geometric theorems](assets/geometry-bridge-80.svg)

**Weil: RH analogue for curves over finite fields (proved)**

<!-- The grid shows all eight affine solutions of y² = x³ + x + 1 modulo 5. The full elliptic curve also has a point at infinity. The plotted dots are solutions, not prime numbers. Details and Hasse's bound are in the speaker notes. -->

---

<!-- _class: foundation cross-field research-focus ai-focus combined-map -->

# Number theory across mathematical disciplines

**My research**　 **AI-assisted research**

| Algebra | Analysis | Geometry |
|:---:|:---:|:---:|
| Rings and fields | Euler product | Kurokawa: Absolute mathematics |
| Algebraic number theory | Gauss: prime counting | Arithmetic tensor geometry (OpenAI preprint) |
| | Riemann: complex analysis | Mochizuki: IUT theory |
| | Kurokawa: Multiple sine functions | |
| | Claude/Alpöge: RH proof claim | |
| ↑ | ↑ | ↑ |

**Number theory: prime numbers** $\quad 2,3,5,7,11,\ldots$

↑

**Integers: elementary arithmetic** $\quad \ldots,-2,-1,0,1,2,\ldots$

<!-- Conceptual map of research approaches, not a formal hierarchy of mathematical disciplines. The OpenAI label identifies a preprint research direction, not independent acceptance of its results or a derivation from absolute mathematics. -->

---

# My research motivation

## Pure curiosity

**What governs the distribution of prime numbers?**

## Different ways to understand primes

| Algebra | Analysis | Geometry |
|:---:|:---:|:---:|
| Structure of integers | Distribution and fluctuations | Primes as points |


---

<!-- _class: tensor-bridge -->

# From computational complexity to number theory

![w:1120 Euclidean tensor geometry links computational complexity and number theory](assets/tensor-geometry-bridge.svg)

*Reported preprint results, subject to independent review.*

---

<!-- _class: matrix-exponent -->

# How fast can we multiply matrices?

$A_{n\times n}B_{n\times n}=C_{n\times n}$

![w:1120 Matrix multiplication exponent: lower bound 2, OpenAI claim 2.25, naive algorithm 3](assets/matrix-multiplication-exponent.svg)

**Machine learning, scientific computing**

*Claim about the theoretical exponent, not a guarantee of practical speedup.*

---

<!-- _class: ai-results -->

# AI and mathematical research

| Reported result (2026) | Main fields and methods | Verification |
|:---|:---|:---|
| Nov 20 · **Alpöge + Claude:** Riemann hypothesis, Dirichlet GRH | **Algebra + Analysis + Geometry:** theta lifts, Hermitian lattices | Lean checks pass |
| Dec 11 · **OpenAI:** odd zeta values ($\zeta(5)$ transcendental), Schanuel | **Geometry + Algebra:** periods, monodromy, arithmetic tensor geometry | Preprint claims |
| Dec 11 · **OpenAI:** extended RH for $\zeta_K(s)$ (all number fields) | **Geometry + Analysis:** arithmetic tensor geometry, explicit formula | Lean checks pass |
| Dec 19 · **OpenAI:** RH for elliptic curves and symmetric powers | **Geometry + Analysis:** Frobenius intersection theory, height bounds | Elliptic RH checks pass |
| Dec 25 · **OpenAI:** Artin holomorphy, BSD | **Analysis + Geometry + Algebra:** positive Fourier interpolation; synthetic arithmetic cohomology | BSD checks pass (patched) |
| Dec 29 · **constantterm (anon.):** Grand RH, Langlands reciprocity | **Geometry + Analysis:** numerical shtukas, automorphic forms | 6/8 pass, 2 no verdict |

*As of 31 Dec 2026. Lean checks are independent, not peer review. Fields are non-exclusive.*

<!-- Dates refer to the original announcement or dated preprint. Independent verification refers to the formal statements and checked scope, not peer review or prize acceptance. The 19 Dec symmetric-power claim and 25 Dec Artin claim are not established by the specific checks summarized here. For the anonymous claim, the mathematical adequacy of the custom definitions remains a separate question. See references.md. -->
---

# Discovery vs. verification

| Discovery | Verification |
|:---|:---|
| New conjecture or idea | Exact statement and assumptions |
| Candidate proof | Proof checking |
| Mathematical insight | Independent review |

**What does a machine-checked proof guarantee?**

---

<!-- _class: lean-workflow -->

# Lean: formal verification

![w:1120 AI proposes a formal proof, Lean checks it, errors return to the AI for revision, and humans review the statement and assumptions](assets/ai-lean-workflow.svg)

~~~lean
example (a b : Nat) : a + b = b + a :=
  Nat.add_comm a b
~~~

<!-- Conceptual AI-assisted formalization loop, not a claim that a particular published proof was verified. Lean checks the formal proof relative to its declared axioms and dependencies. Inspect admitted proofs such as sorry and verify that the statement is the intended theorem. -->
---

# Live demonstration: Lean

## Prove commutativity of addition

~~~lean
theorem add_comm_demo (a b : Nat) : a + b = b + a := by
  exact Nat.add_comm a b

#print axioms add_comm_demo
~~~

[Open Lean playground](https://live.lean-lang.org/) · [Demo source](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/examples/lean-demo.lean)

**What happens if we replace the proof with `rfl`?**

---

<!-- _class: rattle-verification -->

# Rattle: from proofs to software

Anthropic research preview (December 2026)

![w:1120 Rattle source code and contracts, trusted front end, MIR proof obligations checked by AnTT, and verified backend producing executable bytes](assets/rattle-verification.svg)

**AnTT:** translated Lean proof of generalized RH checked (reported, not peer-reviewed).

*Research preview, not for production use. Guarantees depend on assumptions.*

<!-- Rattle's backend theorem applies to the formal MIR semantics and executable of programs without foreign code, with environmental assumptions. The source-to-MIR frontend is trusted for correctness; AnTT is not Lean and is currently unverified. Anthropic reports checking a translated Lean proof of GRH, which has not been peer-reviewed. --> 

---

<!-- _class: closing -->

![bg](assets/cover-primes-zeros.svg)

# The quest continues

## Arithmetic → Analysis → Geometry → AI-assisted research

New tools for discovery. Proof remains essential.

Thank you for listening.

---

# Discussion

- Which part of the story did you find most interesting?
- How do you feel about AI making new discoveries?
- What would make you trust an AI-generated result more?
- How has AI affected the way you teach or learn?

## English feedback

Clarity, vocabulary, natural phrasing

---

# References

- History: [Gauss's letter](https://math.nyu.edu/~tschinke/teaching/Fall10/nt10-2/nt-02.pdf#page=34), [Euler's original paper](https://scholarlycommons.pacific.edu/euler-works/72/)
- Riemann (1859): [English translation (Wilkins)](https://www.claymath.org/wp-content/uploads/2023/04/Wilkins-translation.pdf)
- Zeta function: [NIST DLMF](https://dlmf.nist.gov/25.2), [Riemann hypothesis (Clay)](https://www.claymath.org/millennium/Riemann-Hypothesis/)
- Kurokawa: [Multiple sine functions](https://doi.org/10.2206/kyushujm.58.141), [Absolute mathematics](https://ems.press/content/book-chapter-files/27329)
- Claude: [Alpöge's announcement](https://alpo.ge/remark.pdf), [Clay status update](https://www.claymath.org/news/millennium-prize-problems-update/)
- OpenAI: [Mathematics research preprints](https://github.com/openai/math)
- Formal verification: [Lean documentation](https://lean-lang.org/functional_programming_in_lean/Introduction), [Anthropic Rattle](https://github.com/anthropics/rattle)

**[Full references and verification notes (GitHub)](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/references.md)**

---

# This presentation on GitHub

## [YoshihideShirai/from-primenumber-to-ai](https://github.com/YoshihideShirai/from-primenumber-to-ai)

- [English and Japanese slides](https://yoshihideshirai.github.io/from-primenumber-to-ai/)
- Marp Markdown: [English source](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/slides-80min.md), [Japanese source](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/slides-80min.ja.md)
- Speaker notes: [English](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/speaker-notes-80min.md), [Japanese](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/speaker-notes-80min.ja.md) · [references](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/references.md)
- English learning notes: [English](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/english-learning-notes-80min.md), [Japanese](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/english-learning-notes-80min.ja.md)

**Marp Markdown → GitHub Actions → GitHub Pages**
