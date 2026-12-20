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
  section.cover { background: #183b50; color: #fbfaf6; }
  section.cover h1 { color: #fbfaf6; font-size: 64px; }
  section.cover h2 { color: #a9ded5; font-weight: normal; }
  section.cover p { color: #e1e9eb; }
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
  section.foundation.research-focus tbody tr:nth-child(4) td:nth-child(2) { background: #fff0cb; box-shadow: inset 0 0 0 3px #b55a24; font-weight: bold; }
  section.prime-geometry h1 { margin-bottom: 24px; }
  section.prime-geometry table { display: table; width: 100%; table-layout: fixed; font-size: 28px; border-collapse: separate; border-spacing: 8px 0; }
  section.prime-geometry th { background: #183b50; color: #fbfaf6; border: 0; padding: 8px; }
  section.prime-geometry td { background: #e8efed; border: 0; padding: 5px 8px; }
  section.prime-distribution h1 { margin-bottom: 24px; }
  section.prime-distribution h2 { margin: 16px 0 12px; }
  section.prime-distribution table { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; margin: 12px 0; }
  section.prime-distribution th, section.prime-distribution td { background: transparent; border: 0; text-align: center; padding: 0; font-size: 23px; color: #7c8a91; font-weight: normal; }
  section.prime-distribution td { font-size: 30px; line-height: 1.25; }
  section.prime-distribution table :is(th, td):nth-child(2),
  section.prime-distribution table :is(th, td):nth-child(3),
  section.prime-distribution table :is(th, td):nth-child(5),
  section.prime-distribution table :is(th, td):nth-child(7),
  section.prime-distribution table :is(th, td):nth-child(11),
  section.prime-distribution table :is(th, td):nth-child(13),
  section.prime-distribution table :is(th, td):nth-child(17),
  section.prime-distribution table :is(th, td):nth-child(19),
  section.prime-distribution table :is(th, td):nth-child(23),
  section.prime-distribution table :is(th, td):nth-child(29) { color: #236e71; font-weight: bold; }
  section::after { color: #647781; font-size: 19px; }
---

<!-- _class: cover -->
<!-- _paginate: false -->

# From Prime Numbers to Artificial Intelligence

## Humanity's quest to understand numbers

Yoshihide Shirai

---

<!-- _class: foundation algebra-only -->

# Integers at the foundation of mathematics

| Algebra |
|:---:|
| Algebraic structures |
| Rings and fields |
| ↑ |

**Number theory**

↑

**Integers: elementary arithmetic** $\quad \ldots,-2,-1,0,1,2,\ldots$

---

<!-- _class: prime-distribution -->

# Prime numbers

An integer greater than 1 with exactly two positive divisors.

## Unique prime factorization

$
60=2^2\times3\times5
$

## Simple definition, complex distribution

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| · | ● | ● | · | ● | · | ● | · | · | · | ● | · | ● | · | · | · | ● | · | ● | · | · | · | ● | · | · | · | · | · | ● | · |

<!-- Integers 1–30, with primes highlighted. Equal cell widths represent equal integer steps. -->

---

# Gauss: prime distribution

$$
\pi(100)=25,\qquad \pi(1000)=168
$$

## Prime number theorem

$$
\pi(x)\sim\frac{x}{\log x}
$$

---

# Euler: the bridge to analysis

## Euler product

$$
\zeta(s)=\sum_{n=1}^{\infty}\frac{1}{n^s}
=\prod_{p\ \mathrm{prime}}\frac{1}{1-p^{-s}}
$$

$$
\operatorname{Re}(s)>1
$$

---

# Riemann (1859)

$$
s=\sigma+it
$$

- Complex analysis
- Analytic continuation
- Fourier analysis
- Zeros of the zeta function

---

# Prime distribution and zeta zeros

Weighted prime count ($x>1$, not a prime power)

$
\psi(x)=\sum_{p^k\le x}\log p
$

## Explicit formula

$
\psi(x)=\underbrace{x}_{\text{main term}}
-\underbrace{\sum_{\rho}\frac{x^\rho}{\rho}}_{\text{non-trivial zeros}}
-\log(2\pi)-\frac12\log(1-x^{-2})
$

$
\rho=\beta+i\gamma,\qquad x^\rho=x^\beta e^{i\gamma\log x}
$

<!-- Formula for x > 1 away from prime powers; the zero sum is taken symmetrically in increasing absolute imaginary part, with multiplicity. -->

---

# The Riemann hypothesis

Non-trivial zeros

$$
\zeta(s)=0
\quad\Longrightarrow\quad
\operatorname{Re}(s)=\frac12
$$

- Critical line
- Prime-counting error

---

<!-- _class: foundation cross-field -->

# Number theory across mathematical disciplines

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

<!-- _class: foundation cross-field research-focus -->

# My university studies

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


<!-- TODO: Add the precise research question and methods after the presenter confirms them. -->

---

<!-- _class: prime-geometry -->

# Prime numbers as geometric points

| Arithmetic | Geometry |
|:---:|:---:|
| $\mathbb Z$ | $\operatorname{Spec}\mathbb Z$ |
| Prime $p$ | Closed point $(p)$ |
| $2,3,5,7,\ldots$ | $(2),(3),(5),(7),\ldots$ |
| $\mathbb Z/p\mathbb Z$ | Residue field $\mathbb F_p$ |

## Zeta functions ($\operatorname{Re}(s)>\dim X$)

$
\zeta_X(s)=\prod_{x\ \mathrm{closed}}\frac{1}{1-|k(x)|^{-s}}
\quad\Longrightarrow\quad
\zeta_{\operatorname{Spec}\mathbb Z}(s)=\zeta(s)
$

- Weil: Riemann hypothesis for curves over finite fields

<!-- X is a scheme of finite type over Spec Z. The Euler product converges for Re(s) > dim X. For Spec Z the closed points are (p), and the generic point (0) is not included in the product. The theorem for curves over finite fields does not itself prove the classical Riemann hypothesis. -->

---

# AI and mathematical research

## Riemann hypothesis (November 2026)

- Levent Alpöge and Claude
- Proof announcement, review ongoing

## OpenAI (December 2026)

- Arithmetic tensor geometry
- Schanuel's conjecture preprint
- Claims and verification: to be reviewed

<!-- TODO: Add verified details of the OpenAI approach. -->

---

# Lean: formal verification

- Theorem statement
- Formal proof
- Proof checking

~~~lean
example (a b : Nat) : a + b = b + a :=
  Nat.add_comm a b
~~~

---

# Discussion

- AI and mathematical creativity
- Trust and understanding
- The future of mathematics

## English feedback
