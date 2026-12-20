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
    font-size: 31px;
    line-height: 1.4;
  }
  h1 {
    color: #183b50;
    font-size: 47px;
    margin-bottom: 32px;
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

A conversation about mathematics, my university studies and AI

Yoshihide Shirai

---

# Why are integers so difficult?

$$
1,\ 2,\ 3,\ 4,\ 5,\ \ldots
$$

We learn addition and subtraction as children.

Multiplication introduces a deeper question: how are integers built?

> Simple objects can have surprisingly complex properties.

---

# Prime numbers are the building blocks

A prime is an integer greater than 1 with exactly two positive divisors.

$$
60=2^2\times3\times5,\qquad 77=7\times11
$$

Every integer greater than 1 factors uniquely into primes, apart from order.

**2, 3, 5, 7, 11, 13, 17, 19, 23, 29, ...**

How can we predict where primes appear?

---

# Gauss: from individual primes to patterns

Instead of predicting the next prime, count the primes up to a number $x$.

| $x$ | Number of primes $\pi(x)$ | $x/\log x$ |
|---:|---:|---:|
| 100 | 25 | 21.7 |
| 1,000 | 168 | 144.8 |
| 10,000 | 1,229 | 1,085.7 |

Gauss investigated approximations to this count. The prime number theorem later established that

$$\pi(x)\sim \frac{x}{\log x}.$$

---

# Euler: a bridge from integers to analysis

$$
\zeta(s)=\sum_{n=1}^{\infty}\frac{1}{n^s}
=\prod_{p\ \mathrm{prime}}\frac{1}{1-p^{-s}}
$$

Both expressions hold when $\operatorname{Re}(s)>1$.

| Infinite sum | Infinite product |
|:---|:---|
| All positive integers | All prime numbers |

A single function connects two different views of numbers.

---

# Riemann: a new way of looking at primes

In 1859, Riemann studied the zeta function with a complex variable.

$$s=\sigma+it$$

- Extend the function beyond the region where its original sum converges.
- Study its zeros to learn about the distribution of primes.

Think of Fourier analysis: changing the representation can reveal a hidden structure in the original problem.

---

# The Riemann hypothesis

Every non-trivial zero of the zeta function should satisfy

$$
\zeta(s)=0\quad\Longrightarrow\quad\operatorname{Re}(s)=\tfrac12
$$

Here the implication refers only to non-trivial zeros.

Why does it matter? It would give strong control over the error in our estimates of prime counts.

---

# More than a century of research

| Approach | Main idea |
|:---|:---|
| Complex and Fourier analysis | Study functions and their transforms |
| Algebraic geometry | Study analogous problems over finite fields |
| Spectral theory | Seek an operator related to the zeros |
| Random matrix theory | Model statistical patterns of the zeros |

A difficult problem can drive progress across several branches of mathematics.

---

# My connection to this story

I majored in mathematics at university.

My studies involved mathematical approaches related to the Riemann hypothesis.

**Why these recent developments matter to me**

A problem from my student days is now part of a new conversation about AI.

<!-- TODO: Add the actual research question, mathematical framework and one personal example after the presenter confirms them. -->

---

# AI enters mathematical research

**Riemann hypothesis**  
In November 2026, Levent Alpöge announced a proof developed with Claude and reported a formalization. Mathematical review continues.

**OpenAI's number theory research**  
A December 2026 preprint concerns Schanuel's conjecture. Its exact claims, methods and verification scope need closer review.

These are separate research developments.

---

# Another mystery: the values of zeta

$$
\zeta(2)=\frac{\pi^2}{6},\qquad
\zeta(3)=1.2020569\ldots
$$

- $\zeta(2)$ is transcendental.
- $\zeta(3)$ is irrational (Apéry's theorem).
- The nature of other odd zeta values motivates further research.

What is the difference between calculating a number and proving what kind of number it is?

<!-- TODO: Add the exact recent OpenAI theorem and its implications only after reviewing the primary paper. -->

---

# Lean: checking a mathematical proof

1. State a theorem precisely.
2. Express its proof in a formal language.
3. Let Lean check the proof against the rules of logic.

A small example:

~~~lean
example (a b : Nat) : a + b = b + a :=
  Nat.add_comm a b
~~~

Formal verification helps check correctness. Understanding the meaning of a proof remains a separate task.

---

# Discussion

- Can AI discover genuinely new mathematical ideas?
- Can we trust a proof that a computer checks but humans find hard to understand?
- How might AI change the way we study mathematics?

**English feedback:** clarity, vocabulary, pronunciation and ways to answer questions more naturally.
