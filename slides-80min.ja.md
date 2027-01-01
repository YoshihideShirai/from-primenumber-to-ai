---

marp: true
theme: default
size: 16:9
paginate: true
style: |
  section {
    font-family: Arial, "Noto Sans CJK JP", "Yu Gothic", Meiryo, sans-serif;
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
  section.cover h1 { color: #fbfaf6; font-size: 65px; line-height: 1.06; max-width: 1010px; margin: 0 0 22px; letter-spacing: -0.02em; }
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
  section.zeta-zeros p { margin: 5px 0; font-size: 28px; }
  section.riemann-paper h1 { font-size: 42px; margin-bottom: 36px; }
  section.riemann-paper p:has(> a) { font-size: 26px; }
  section.riemann-paper p:has(> strong) { font-size: 30px; }
  section.riemann-hypothesis h1 { margin-bottom: 10px; }
  section.riemann-hypothesis p { margin: 10px 0; }
  section.geometry-motivation { padding-top: 42px; padding-bottom: 42px; }
  section.geometry-motivation h1 { margin-bottom: 16px; }
  section.geometry-motivation h2 { margin: 10px 0 8px; font-size: 30px; color: #236e71; }
  section.geometry-motivation table { display: table; width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 12px 0; margin: 0; font-size: 25px; text-align: center; }
  section.geometry-motivation th { background: #183b50; color: #fbfaf6; padding: 9px 5px; border: 0; font-size: 22px; }
  section.geometry-motivation td { background: #e8efed; border: 0; padding: 8px 5px; }
  section.geometry-motivation p { text-align: center; margin: 10px 0 0; font-size: 30px; }
  section.tensor-bridge, section.matrix-exponent { padding: 42px 80px; }
  section.tensor-bridge h1, section.matrix-exponent h1 { margin-bottom: 14px; font-size: 43px; }
  section.tensor-bridge p, section.matrix-exponent p { margin: 9px 0; }
  section.tensor-bridge p:last-of-type, section.matrix-exponent p:last-of-type { font-size: 23px; color: #647781; }
  section.ai-results { padding: 44px 80px; }
  section.ai-results h1 { margin-bottom: 12px; font-size: 44px; }
  section.ai-results h2 { font-size: 29px; color: #236e71; margin: 0 0 12px; text-align: center; }
  section.ai-results table { display: table; width: 100%; table-layout: fixed; margin: 0 0 16px; font-size: 23px; border-collapse: separate; border-spacing: 0 7px; }
  section.ai-results th { background: #183b50; color: #fbfaf6; font-size: 23px; }
  section.ai-results th:first-child { width: 41%; }
  section.ai-results th:nth-child(2) { width: 5%; }
  section.ai-results th, section.ai-results td { padding: 10px 13px; border: 0; line-height: 1.22; }
  section.ai-results td:first-child { background: #e8edf1; }
  section.ai-results td:last-child { background: #e3f0ec; }
  section.ai-results th:nth-child(2), section.ai-results td:nth-child(2) { background: transparent; color: #236e71; text-align: center; padding: 0; font-size: 32px; font-weight: bold; }
  section.ai-results p { text-align: center; margin: 5px 0; font-size: 28px; }
  section.ai-results p:last-of-type { font-size: 19px; color: #647781; margin-top: 5px; }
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
  section.part-divider h2 { color: #fbfaf6; font-size: 57px; margin: 0 0 30px; }
  section.part-divider strong { color: #a9ded5; }
---

<!-- _class: cover -->
<!-- _paginate: false -->

![bg](assets/cover-primes-zeros.svg)

<!-- Cover illustration: gold dots on the left mark primes among 1–55; the tapered waves use the first three positive zero ordinates as frequencies, and the right shows those zeros and their conjugates on the critical line. This is a schematic composition, not a quantitative explicit-formula plot. -->

# 素数から人工知能へ

## 人類は数の謎にどう挑んできたか

Yoshihide Shirai · 第1部 · 80分（2コマ）

---

<!-- _class: prime-distribution -->

# 素数

1より大きい整数で、正の約数が1とその数自身だけのもの。

## 単純な定義、複雑な分布

| 1 | **2** | **3** | 4 | **5** | 6 | **7** | 8 | 9 | 10 | **11** | 12 | **13** | 14 | 15 | 16 | **17** | 18 | **19** | 20 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 21 | 22 | **23** | 24 | 25 | 26 | 27 | 28 | **29** | 30 | **31** | 32 | 33 | 34 | 35 | 36 | **37** | 38 | 39 | 40 |
| **41** | 42 | **43** | 44 | 45 | 46 | **47** | 48 | 49 | 50 | 51 | 52 | **53** | 54 | 55 | 56 | 57 | 58 | **59** | 60 |
| **61** | 62 | 63 | 64 | 65 | 66 | **67** | 68 | 69 | 70 | **71** | 72 | **73** | 74 | 75 | 76 | 77 | 78 | **79** | 80 |
| 81 | 82 | **83** | 84 | 85 | 86 | 87 | 88 | **89** | 90 | 91 | 92 | 93 | 94 | 95 | 96 | **97** | 98 | 99 | 100 |

<!-- Integers 1–100 in consecutive rows of 20. Prime numbers are highlighted. -->

---

# 次の素数を見つけられますか？

## $2,3,5,7,11,13,17,19,23,29,31,\ \boxed{?}$

**間隔にはどのような規則が見えますか？**

<!-- 答えは37。32〜36は合成数。 -->

---

<!-- _class: foundation algebra-only elementary-limits -->

# 数学の基礎にある整数

## 初等的手法の限界

| 代数 |
|:---:|
| 代数的構造 |
| 環と体 |
| ↑ |

**数論**

↑

**整数：初等算術** $\quad \ldots,-2,-1,0,1,2,\ldots$

---

<!-- _class: gauss historical -->

# ガウス（1792–1793年、15歳頃）：素数分布

![肖像：ガウス（1840年、Jensen作）](assets/gauss.jpg)  
1840年の肖像画

$
\pi(x)\sim\frac{x}{\log x}\qquad(x\to\infty)
$

![w:1120 0から100までの素数の個数と近似](assets/gauss-prime-count-ja.svg)

---

<!-- _class: euler-product historical -->

# オイラー（1737年）：解析学への橋渡し

![肖像：オイラー（1753年、Handmann作）](assets/euler.jpg)  
1753年の肖像画

## オイラー積

$$
\zeta(s)=\sum_{n=1}^{\infty}\frac{1}{n^s}
=\prod_{p\ \text{素数}}\frac{1}{1-p^{-s}}\qquad(\operatorname{Re}(s)>1)
$$

![w:1120 整数全体の和と素数の積の対比。12と素因数2、3を強調](assets/euler-product-ja.svg)

例： $12=2^2\cdot3\qquad\frac{1}{12^s}=\frac{1}{2^{2s}}\times\frac{1}{3^s}$

**すべての正の整数を素数で表現**

---

# なぜオイラー積は成り立つのか？

$$\left(1+\frac1{2^s}+\frac1{2^{2s}}+\cdots\right)\left(1+\frac1{3^s}+\frac1{3^{2s}}+\cdots\right)\cdots$$

$$\underbrace{\frac1{2^{2s}}}_{2^2}\times\underbrace{\frac1{3^s}}_{3}=\boxed{\frac1{12^s}}$$

**正の整数一つにつき一つの項**（$\operatorname{Re}(s)>1$）

---

<!-- _class: riemann-transform historical -->

# リーマン（1859年）

![肖像：リーマン（1863年の写真）](assets/riemann.jpg)  
1863年の写真

## 素数分布を信号として捉える

![w:1120 素数冪の階段関数からフーリエ解析を通してゼータ関数と零点へ](assets/riemann-transform-ja.svg)

$J(x)=\sum_{p^k\le x}\frac1k,\qquad s=\sigma+it,\quad \sigma>1$

$
\frac{\log\zeta(s)}{s}
=\int_1^\infty J(x)x^{-s}\frac{dx}{x},
\qquad x^{-s}=x^{-\sigma}\underbrace{e^{-it\log x}}_{\text{フーリエ核}}
$

<!-- Riemann's 1859 formula uses the prime-power counting function J(x), not the Chebyshev function psi(x) on slide 10. The log of zeta here is the branch given by its Euler-product series for Re(s)>1. With u=log x the integral is the Fourier transform of J(e^u)e^{-sigma u} on u>=0. The displayed sinusoidal kernels are illustrative, not measured zeta data. The signal interpretation is a modern analogy; Riemann actually invoked Fourier inversion. -->
---

# 波を使って信号を理解する

![w:1120 二つの正弦波とその和](assets/wave-components-80.svg)

**複雑な信号の中に単純な振動が隠れているか？**

<!-- 波の合成の模式例。リーマンの明示公式そのものではない。 -->

---

<!-- _class: zeta-zeros -->

# 素数分布とゼータ関数の零点

重み付き素数計数： $\psi(x)=\sum_{p^k\le x}\log p$

$
\psi(x)=
\underbrace{x-\log(2\pi)-\frac12\log(1-x^{-2})}_{A(x)}
+\underbrace{\left(-\sum_{\rho}\frac{x^\rho}{\rho}\right)}_{B(x)}
\quad (x>1,\ x\ne p^k)
$

![w:1120 滑らかな項と零点に由来する振動の和が、実際の重み付き素数計数を近似する](assets/zeta-zero-oscillations-ja.svg)

非自明零点 $\rho=\beta+i\gamma$： $x^\rho=x^\beta e^{i\gamma\log x}$ （$\log x$ 上の振動）

<!-- Explicit formula for x > 1 away from prime powers. A(x) contains all the terms independent of the non-trivial zeros. B(x) is the full sum over zeros, taken symmetrically with multiplicity. B_20(x) uses the first 20 conjugate pairs only; A+B_20 approximates the actual count. The middle chart uses a separate vertical scale. At jumps the count shown is right-continuous; the explicit formula gives the midpoint. -->

---

<!-- _class: riemann-paper -->

![bg right:38% fit opacity:0.72](assets/riemann-paper-1859.jpg)

# リーマンの原論文（1859年）

> it is very probable that all roots are real

$\xi(t)=0,\quad s=\frac12+it$

[David R. Wilkinsによる英訳（1998年）、4ページ](https://www.claymath.org/wp-content/uploads/2023/04/Wilkins-translation.pdf#page=5)

**予想と証明はどう異なるのか？**

<!-- リーマンのxi(t)は現代のxi(s)と変数が異なる。印刷ページ4、PDFの5ページ目。 -->

---

<!-- _class: riemann-hypothesis -->

# リーマン予想

非自明零点： $\zeta(s)=0\quad\Longrightarrow\quad\operatorname{Re}(s)=\frac12$

![w:1120 臨界線と、素数計数の実際の誤差およびリーマン予想の下での上下限](assets/riemann-hypothesis-ja.svg)

RHが成り立つなら： $|\pi(x)-\operatorname{Li}(x)|<\frac{\sqrt{x}\log x}{8\pi}\quad(x\ge2657)$

<!-- The left panel shows only three known conjugate pairs. The right shows the exact prime count at sampled integers (2657, then 2700 to 100000 in steps of 100) minus the numerical logarithmic integral Li(x), defined by the principal-value integral from 0 to x. The dashed bounds are conditional on RH (Schoenfeld 1976, Corollary 1). This finite illustration is not a proof. -->

---

<!-- _class: closing -->

![bg](assets/cover-primes-zeros.svg)

# 素数を新しい視点で捉える

## 算術 → 解析 → リーマン予想

ゼータ関数の零点から、素数分布の変動を読み解く。

ご清聴ありがとうございました。

---

# ディスカッション：素数と解析学

- 素数について、最も驚いたことは何ですか？
- リーマンのアプローチのどこが面白いと感じましたか？
- この話を聞いて、数学に対する見方は変わりましたか？

## 英語のフィードバック

明瞭さ、語彙、一つの説明を言い直す

---

<!-- _class: part-divider -->

![bg](assets/cover-primes-zeros.svg)

# 第2部

## 素数から人工知能へ

**振り返り：** 素数、関数、零点

数を幾何学的な対象として研究できたら？

---

<!-- _class: geometry-motivation -->

# 算術から幾何学へ

| 素数を点として捉える | 幾何学的空間を構成する |
|:---:|:---:|
| $p\leftrightarrow (p)\in\operatorname{Spec}\mathbb Z$ | $\mathbb R[x]\otimes_{\mathbb R}\mathbb R[y]\cong\mathbb R[x,y]$ |

![w:1120 閉点としての素数と、2本の直線の積としての平面](assets/arithmetic-to-geometry-ja.svg)

## 幾何学的視点の拡張

| 黒川：絶対数学 | 望月：IUT理論 |
|:---:|:---:|
| 一元体 ($\mathbb F_1$) | abc予想（証明に異論あり） |

**幾何学で数の構造を解明できるか？**

<!-- The prime-point correspondence and tensor product of the two polynomial rings are classical algebraic geometry. The picture represents only selected closed points of Spec Z, not its topology or generic point. Kurokawa's F_1 approach and Mochizuki's IUT illustrate different arithmetic-geometric directions. IUT addresses the abc conjecture; its proposed proof is disputed. It is not a proof of RH. -->
---

# なぜ幾何学なのか？

![w:1120 方程式の解を点として表現し、幾何学の定理で数え上げる](assets/geometry-bridge-80-ja.svg)

**ヴェイユ：有限体上の曲線に対するリーマン予想の類似（証明済み）**

<!-- The grid shows all eight affine solutions of y² = x³ + x + 1 modulo 5. The full elliptic curve also has a point at infinity. The plotted dots are solutions, not prime numbers. Details and Hasse's bound are in the speaker notes. -->

---

<!-- _class: foundation cross-field research-focus ai-focus combined-map -->

# 数論と数学の諸分野

**大学時代の研究分野**　 **AIを活用した研究**

| 代数 | 解析 | 幾何 |
|:---:|:---:|:---:|
| 環と体 | オイラー積 | 黒川：絶対数学 |
| 代数的整数論 | ガウス：素数計数 | 数論的テンソル幾何学（OpenAIプレプリント） |
| | リーマン：複素解析 | 望月：IUT理論 |
| | 黒川：多重正弦関数 | |
| | Claude/Alpöge：RH証明主張 | |
| ↑ | ↑ | ↑ |

**数論：素数** $\quad 2,3,5,7,11,\ldots$

↑

**整数：初等算術** $\quad \ldots,-2,-1,0,1,2,\ldots$

<!-- Conceptual map of research approaches, not a formal hierarchy of mathematical disciplines. The OpenAI label identifies a preprint research direction, not independent acceptance of its results or a derivation from absolute mathematics. -->

---

# 私の研究の動機

## 純粋な好奇心

**素数の分布を支配する仕組みは何か？**

## 異なる視点から素数を理解する

| 代数 | 解析 | 幾何 |
|:---:|:---:|:---:|
| 整数の構造 | 分布と変動 | 素数を点として捉える |


---

<!-- _class: tensor-bridge -->

# 計算量理論から数論へ

![w:1120 ユークリッド・テンソル幾何学から計算量理論と数論への展開](assets/tensor-geometry-bridge-ja.svg)

*プレプリントで報告された成果。独立した検証が必要。*

---

<!-- _class: matrix-exponent -->

# 行列はどこまで速く掛け算できるか？

$A_{n\times n}B_{n\times n}=C_{n\times n}$

![w:1120 行列乗算の計算量の指数：下限2、OpenAIの主張2.25、素朴なアルゴリズム3](assets/matrix-multiplication-exponent-ja.svg)

**機械学習、科学技術計算**

*理論的な指数の主張であり、実際の高速化を保証するものではない。*

---

<!-- _class: ai-results -->

# AIは何世紀にもわたる数学の蓄積の上に成り立つ

## 代数 · 解析 · 幾何

| 人間が発展させてきた数学 | | AIによる新たな展開（2026年の報告） |
|:---|:---:|:---|
| **リーマン：** 明示公式 | → | **OpenAI：** 数論的テンソルの評価（拡張RH） |
| **ヴェイユ：** フロベニウスの交点理論 | → | **OpenAI：** 交点理論の数論的類似（楕円曲線RH） |
| **保型形式・ガロア理論** | → | **Alpöge + Claude：** グラム行列式の新しい下界（RH） |
| **周期・モノドロミー** | → | **OpenAI：** テンソル幾何学・アデール比較（奇数ゼータ値） |
| **コホモロジー・リーマン–ロッホ** | → | **OpenAI：** 合成数論的コホモロジー（BSD） |

**長年の難問に対する新しいアプローチ**

*報告された数学的成果。検証状況・留保はスピーカーノートを参照。*

<!-- The arrows indicate mathematical foundations or a documented conceptual analogy, not a claim of direct historical dependence or independent acceptance. See speaker notes and references.md. -->
---

# 発見と検証

| 発見 | 検証 |
|:---|:---|
| 新しい予想・アイデア | 正確な命題と仮定 |
| 証明の候補 | 証明のチェック |
| 数学的な洞察 | 独立した専門家の検討 |

**機械検証された証明は何を保証するか？**

---

<!-- _class: lean-workflow -->

# Lean：形式検証

![w:1120 AIが形式証明を提案し、Leanが検証。エラーはAIに戻し、人間が命題と前提を確認する](assets/ai-lean-workflow-ja.svg)

~~~lean
example (a b : Nat) : a + b = b + a :=
  Nat.add_comm a b
~~~

<!-- Conceptual AI-assisted formalization loop, not a claim that a particular published proof was verified. Lean checks the formal proof relative to its declared axioms and dependencies. Inspect admitted proofs such as sorry and verify that the statement is the intended theorem. -->
---

# Leanの実演

## 足し算の交換法則を証明する

~~~lean
theorem add_comm_demo (a b : Nat) : a + b = b + a := by
  exact Nat.add_comm a b

#print axioms add_comm_demo
~~~

[Lean playgroundを開く](https://live.lean-lang.org/)・[デモのソース](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/examples/lean-demo.lean)

**証明を `rfl` に置き換えるとどうなるか？**

---

<!-- _class: rattle-verification -->

# Rattle：証明からソフトウェアへ

Anthropicの研究プレビュー（2026年12月）

![w:1120 Rattleのソースと契約、信頼するフロントエンド、AnTTによるMIRの証明義務の検証、検証済みバックエンドによる実行ファイルの生成](assets/rattle-verification-ja.svg)

**AnTT：** 一般リーマン予想のLean証明を変換・検証したとの報告（査読未了）。

*研究プレビュー。本番利用非推奨。保証は前提条件に依存。*

<!-- Rattle's backend theorem applies to the formal MIR semantics and executable of programs without foreign code, with environmental assumptions. The source-to-MIR frontend is trusted for correctness; AnTT is not Lean and is currently unverified. Anthropic reports checking a translated Lean proof of GRH, which has not been peer-reviewed. --> 

---

<!-- _class: closing -->

![bg](assets/cover-primes-zeros.svg)

# 数の謎への挑戦は続く

## 算術 → 解析 → 幾何学 → AIを活用した研究

発見のための新しい道具。証明の重要性は変わらない。

ご清聴ありがとうございました。

---

# ディスカッション

- この話の中で、最も興味深かった部分はどこですか？
- AIが新しい発見をすることをどう感じますか？
- AIが出した結果をより信頼するには、何が必要だと思いますか？
- AIはあなたの教え方や学び方にどんな影響を与えましたか？

## 英語のフィードバック

説明の明瞭さ、語彙、自然な表現

---

# 参考文献

- 数学史：[ガウスの書簡](https://math.nyu.edu/~tschinke/teaching/Fall10/nt10-2/nt-02.pdf#page=34)、[オイラーの原論文](https://scholarlycommons.pacific.edu/euler-works/72/)
- リーマン（1859年）：[原論文の英訳（Wilkins）](https://www.claymath.org/wp-content/uploads/2023/04/Wilkins-translation.pdf)
- ゼータ関数：[NIST DLMF](https://dlmf.nist.gov/25.2)、[リーマン予想（Clay）](https://www.claymath.org/millennium/Riemann-Hypothesis/)
- 黒川信重：[多重正弦関数](https://doi.org/10.2206/kyushujm.58.141)、[絶対数学](https://ems.press/content/book-chapter-files/27329)
- Claude：[Alpögeの発表](https://alpo.ge/remark.pdf)、[Clayの状況報告](https://www.claymath.org/news/millennium-prize-problems-update/)
- OpenAI：[数学研究プレプリント](https://github.com/openai/math)
- 形式検証：[Leanドキュメント](https://lean-lang.org/functional_programming_in_lean/Introduction)、[Anthropic Rattle](https://github.com/anthropics/rattle)

**[参考文献・検証状況の詳細（GitHub）](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/references.md)**

---

# GitHubリポジトリの紹介

## [YoshihideShirai/from-primenumber-to-ai](https://github.com/YoshihideShirai/from-primenumber-to-ai)

- [英語版・日本語版スライド](https://yoshihideshirai.github.io/from-primenumber-to-ai/)
- Marp Markdown：[英語版ソース](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/slides-80min.md)、[日本語版ソース](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/slides-80min.ja.md)
- 発表者ノート：[英語版](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/speaker-notes-80min.md)、[日本語版](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/speaker-notes-80min.ja.md) ・ [参考文献](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/references.md)
- 英語学習ノート：[英語版](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/english-learning-notes-80min.md)、[日本語版](https://github.com/YoshihideShirai/from-primenumber-to-ai/blob/main/english-learning-notes-80min.ja.md)

**Marp Markdown → GitHub Actions → GitHub Pages**
