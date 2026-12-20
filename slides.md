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
  section::after { color: #647781; font-size: 19px; }
---

<!-- _class: cover -->
<!-- _paginate: false -->

# From Prime Numbers to Artificial Intelligence

## Humanity's quest to understand numbers

Yoshihide Shirai

---

# Why are integers so difficult?

$$
\ldots,-2,-1,0,1,2,\ldots
$$

- Addition and subtraction
- Multiplication and division
- Simplicity vs. complexity

---

# Prime numbers

$$
2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29,\ldots
$$

$$
60=2^2\times3\times5
$$

- Unique prime factorization
- Distribution of prime numbers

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

# The history of research

- Complex and Fourier analysis
- Algebraic geometry
- Spectral theory
- Random matrix theory

---

# My university studies

- Mathematics
- Riemann hypothesis
- Personal research experience

<!-- TODO: Add the actual research topic and approach after the presenter confirms them. -->

---

# AI and mathematical research

## Riemann hypothesis (November 2026)

- Levent Alpöge and Claude
- Proof announcement, review ongoing

## OpenAI (December 2026)

- Schanuel's conjecture preprint
- Claims and proof method: to be reviewed

<!-- TODO: Add verified details of the OpenAI approach. -->

---

# Zeta values

$$
\zeta(2)=\frac{\pi^2}{6}\quad\text{(transcendental)}
$$

$$
\zeta(3)=1.2020569\ldots\quad\text{(irrational)}
$$

- Irrationality vs. transcendence
- Other odd zeta values

<!-- TODO: Add exact recent results after reviewing the primary paper. -->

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
