---
title: "Chapter 1 实数完备性与一元微分学"
---

# Chapter 1 实数完备性与一元微分学

## 1 数列的极限

| 基本概念 | 基本性质及定理                        |
| ---- | ------------------------------ |
| 数列极限 | 数列极限存在的定义、收敛数列的性质和运算、极限存在的两个准则 |

### 数列极限的定义

- 定义：对 $\displaystyle\lim_{n\to\infty}x_n=a$ 而言：$\forall\varepsilon>0,\exists N>0,\text{ 当 }n>N\text{ 时, 恒有 }|x_n-a|<\varepsilon$

### 数列极限的性质

- 唯一性

  - 每一个收敛的数列只有一个极限
- 有界性

  - 收敛数列必定有界
- 保号性

  - 当$\displaystyle\lim_{ n \to \infty }a_{n}=a$时，

  1. 若$a>0$ (或$a<0$)，则$\exists N\in \mathbb{Z}^{+}$，当$n>N$时，$a_{n}>0$ (或$a_{n}<0$);
  2. 若$\exists N\in \mathbb{Z}^{+}$，当$n>N$时，$a_{n}\geq0$ (或$a_{n}\leq0$)，则$a\geq0$ (或$a\leq0$).
- 保序性

  - 若 $\displaystyle\lim_{n\to \infty}a_n = a,\lim_{n\to \infty}b_n = b$ ，则

  1. 若$a<b$，则$\exists N\in \mathbb{Z}^{+}$，当$n>N$时，$a_{n}<b_{n}$;
  2. 若$\exists N\in \mathbb{Z}^{+}$，当$n>N$时，$a_{n}\leq b_{n}$，则$a\leq b$.
- 绝对值定理

  1. $\displaystyle\text{若 }\lim_{n\to\infty}x_n=a,\text{则}\lim_{n\to\infty}\lvert x_n\rvert=\lvert a\rvert,\text{ 但反之不成立}$
  2. $\displaystyle\lim_{n\to\infty}x_n=0\text{ 的充分必要条件是 }\lim_{n\to\infty}|x_n|=\mathbf{0}$
- 四则运算

  - 设 $\displaystyle\lim_{n\to \infty}a_n = a,\lim_{n\to \infty}b_n = b$ ，则

  1. $\lim_{n\to \infty}[a_n\pm b_n] = a\pm b;$
  2. $\lim_{n\to \infty}[a_n\cdot b_n] = a\cdot b;$
  3. $\lim_{n\to \infty}\frac{a_n}{b_n} = \frac{a}{b}, (b\neq 0).$
- 子列极限一致性

  - 收敛数列$\{a_{n}\}$的任意子列$\{a_{n_{k}}\}$与原数列极限相同.

  1. $\displaystyle\lim_{n\to\infty}x_n=a\Leftrightarrow\lim_{k\to\infty}x_{2k-1}\overset{\color{red}{}}{\operatorname*{=}}\lim_{k\to\infty}x_{2k}=a.$
  2. 若数列$\{a_{b}\}$存在一个子列发散或两个子列收敛于不同极限，则$\{a_{n}\}$发散.

### 数列极限存在准则

- 夹逼准则
  - 若数列$\{a_{n}\},\ \{b_{n}\},\ \{c_{n}\}$满足$b_{n}\leq a_{n}\leq c_{n}(n\in \mathbb{N}^{*})$，且$\displaystyle\lim_{ n \to \infty }b_{n}=\lim_{ n \to \infty }c_{n}=a$，则$\displaystyle\lim_{ n \to \infty }a_{n}=a$.
- 确界存在定理 (实数连续性定理)
  - 非空有上界的数集必有上确界；非空有下界的数集必有下确界.
- 单调有界定理
  - 单调数列必有极限. 单调增有上界的数列必有极限；单调减有下界的数列必有极限.

### 常见数列极限、常用不等式

- 常见数列极限

  - ```math
    \begin{array}{lll}\displaystyle\lim_{ n \to \infty } \dfrac{n^{\alpha}}{a^{n}} = 1(\alpha>0, a>1)  & \displaystyle\lim_{ n \to \infty } q^{n}=0(|q|<1) & \displaystyle\lim_{ n \to \infty } \frac{1}{n^{\alpha}} = 0(\alpha>0) \\\displaystyle\lim_{ n \to \infty } \dfrac{a^{n}}{n!}=0(a>0) & \displaystyle\lim_{ n \to \infty }  \sqrt[n]{ n } = 1 & \displaystyle\lim_{ n \to \infty } \frac{1}{\sqrt[n]{ n! }} = 0\\\displaystyle \lim_{ n \to \infty } \dfrac{n!}{n^{n}} = 0  & \lim_{ n \to \infty } \sqrt[n]{ a } = 1(a>0)\end{array}
    ```
- 常用不等式

  - 1. 绝对值不等式
       ```math
       \displaystyle||a|-|b||\leq|a\pm b|\leq|a|+|b|,\; \forall a, b \in \mathbb{R}
       ```
  - 2. 伯努利（Bernoulli）不等式
       ```math
       \displaystyle(1+x)^{n} \geq 1+nx, \;  \forall x>-1,\ n\in \mathbb{N}^*
       ```
  - 3. 柯西（Cauchy）不等式
       ```math
       \displaystyle\left( \sum_{i=1}^{n} x_{i}y_{i} \right)^{2}\leq \left( \sum_{i=1}^{b} x_{i}^{2}\right) \left( \sum_{i=1}^{b} y_{i}^{2}\right) , x_{i},y_{i}\in \mathbb{R},i=1,2,\dots,n
       ```

---

## 2 无穷小与无穷大

| 基本概念       | 基本性质及定理                                                                |
| -------------- | ----------------------------------------------------------------------------- |
| 无穷小与无穷大 | 无穷小 (大) 性质及运算、Stolz定理、收敛数列与极限的关系、无穷小 (大) 阶的比较 |

### 无穷小 (大) 的性质及运算

- 无穷小定义

  - ```math
    数列\{a_{n}\}是无穷小数列\Leftrightarrow\lim_{ n \to \infty } a_{n}=0
    ```
- 无穷大定义

  - ```math
    对于数列\{a_{n}\},\forall M>0,\exists N\in \mathbb{Z}^{+},使得\ n >N\ 时,有|a_{n}|>M,则记\lim_{ n \to \infty } a_{n}=\infty
    ```
- 无穷小和无穷大的关系

  - ```math
    数列\left\{ a_{n} \right\}为无穷小数列\Leftrightarrow\left\{ \frac{1}{a_{n}} \right\} 是无穷大数列.
    ```
- 无穷小的运算性质

  - 有限个无穷小量的和、差、积仍为无穷小量
  - 有界数列和无穷小量的乘积仍未无穷小量

### Stolz 定理

- $\left(\frac{*}{\infty}\right)$ 型
  - 设 $\{b_n\}$ 严格单调递增地趋近于 $+\infty$ ，若 $\displaystyle\lim_{n\to \infty}\frac{a_n - a_{n-1}}{b_n - b_{n-1}} = A$ ，则 $\displaystyle\lim_{n\to \infty}\frac{a_n}{b_n} = A$ ，即 $\displaystyle\lim_{n\to \infty}\frac{a_n}{b_n} = \lim_{n\to \infty}\frac{a_n - a_{n-1}}{b_n - b_{n-1}}.$
- $\left(\frac{0}{0}\right)$ 型
  - 设 $\{a_{n}\}, \{b_{n}\}$ 都是无穷小数列，并且 $b_{1} > b_{2} > b_{3} > \cdots$ ，若 $\displaystyle\lim_{n \to \infty} \frac{a_{n} - a_{n-1}}{b_{n} - b_{n-1}} = A$ ，则 $\displaystyle\lim_{n \to \infty} \frac{a_{n}}{b_{n}} = A$ ，即 $\displaystyle\lim_{n \to \infty} \frac{a_{n}}{b_{n}} = \lim_{n \to \infty} \frac{a_{n} - a_{n-1}}{b_{n} - b_{n-1}}$ .

### 收敛数列和极限的关系

```math
\displaystyle\lim_{n\to\infty}x_n=a\Leftrightarrow\lim_{ n \to \infty }(a_{n}-a)=0\Leftrightarrow a_{n}=a+\alpha_{n}(其中α_{n}为无穷小量).
```

### 无穷小 (大) 阶的比较

**无穷小阶的概念和比较**

- 无穷小定义

  - ```math
    若f(x)\xrightarrow{\displaystyle x\to x_{0}(或x\to \infty)}0,\ 则称 f(x) 为 x\to x_0( 或 x\to\infty)时的无穷小量.
    ```
- 无穷小的比较

  - 设 $f(x), g(x)$ 是同一过程中的两个无穷小且 $g(x) \neq 0$ .

  1. 如果 $\displaystyle\lim \frac{f(x)}{g(x)} = 0$ , 则称 $f(x)$ 是比 $g(x)$ 高阶的无穷小, 此时记$f(x)=o(g(x))$;
  2. 如果 $\displaystyle\lim \frac{f(x)}{g(x)} = C (C \neq 0)$ , 则称 $f(x)$ 与 $g(x)$ 是同阶的无穷小;
     - 特殊地, 如果 $\displaystyle\lim \frac{f(x)}{g(x)} = 1$ , 则称 $f(x)$ 与 $g(x)$ 是等价的无穷小, 记作 $f(x) \sim g(x)$ ;
- 无穷小的量化

  - 注记： $o(1)$ 用于表示某个极限过程的无穷小.
  - 如果 $\displaystyle\lim \frac{f(x)}{(g(x))^k} = C (C \neq 0, k > 0)$ , 则称 $f(x)$ 是 $g(x)$ 的 $k$ 阶无穷小
  - 特殊地, 如果 $\displaystyle\lim \frac{f(x)}{x^k} = C (C \neq 0, k > 0)$ , 则称 $f(x)$ 是 $x$ 的 $k$ 阶无穷小
- 无穷小的运算性质

  - 有限个无穷小量的和、差、积仍为无穷小量
  - 有界数列和无穷小量的乘积仍未无穷小量

**无穷大阶的概念和比较**

- 无穷大定义

  - ```math
    若f(x)\xrightarrow{\displaystyle x\to x_{0}(或x\to \infty)}\infty,\ 则称 f(x) 为 x\to x_0( 或 x\to\infty)时的无穷大量.
    ```
- 无穷大的比较

  - 设 $f(x), g(x)$ 是同一过程中的两个无穷大且 $g(x) \neq 0$ .

  1. 如果 $\displaystyle\lim \frac{f(x)}{g(x)} = 0$ , 则称 $g(x)$ 是比 $f(x)$ 高阶的无穷大;
  2. 如果 $\displaystyle\lim \frac{f(x)}{g(x)} = C (C \neq 0)$ , 则称 $f(x)$ 与 $g(x)$ 是同阶的无穷大;
     - 特殊地, 如果 $\displaystyle\lim \frac{f(x)}{g(x)} = 1$ , 则称 $f(x)$ 与 $g(x)$ 是等价的无穷大, 记作$f(x) \sim g(x)$ ;
- 无穷大的量化

  - 如果 $\displaystyle\lim \frac{f(x)}{(g(x))^k} = C (C \neq 0, k > 0)$ , 则称 $f(x)$ 是 $g(x)$ 的 $k$ 阶无穷大
  - 特殊地, 如果 $\displaystyle\lim_{x\to x_{0}} \frac{f(x)}{(x-x_{0})^{-k}} = C (C \neq 0, k > 0)$ , 则称 $f(x)$ 是 $\displaystyle\frac{1}{x-x_{0}}(x\to x_{0})$ 的 $k$ 阶无穷大;
  - 特殊地, 如果 $\displaystyle\lim_{x\to \infty} \frac{f(x)}{x^{k}} = C (C \neq 0, k > 0)$ , 则称 $f(x)$ 是 $\displaystyle x(x\to \infty)$ 的 $k$ 阶无穷大;

### 等价替换定理

- 等价替换定理

  - 若函数 $f(x), g(x), h(x)$ 在 $x_0$ 某邻域有定义, 且 $f(x) \sim g(x), x \to x_0$ . (等价无穷小或大)

  1. 若 $\displaystyle\lim_{x \to x_0} f(x) h(x) = A$ , 则 $\displaystyle\lim_{x \to x_0} g(x) h(x) = A$ .
  2. 若 $\displaystyle\lim_{x \to x_0} \frac{f(x)}{h(x)} = A$ , 则 $\displaystyle\lim_{x \to x_0} \frac{g(x)}{h(x)} = A$ .

  - 注 该定理提供了求极限的另一种方法, 但注意一般$\displaystyle\lim_{x \to x_0} [f(x)\pm h(x)] \neq \lim_{x \to x_0} [g(x)\pm h(x)]$.
- 常用等阶无穷小

  - ```math
    x \sim\sin x\sim\tan x\sim \arcsin x\sim \arctan x\sim e^{x}-1 \sim \ln (x+1)
    ```
  - ```math
    1-\cos x\sim \dfrac{1}{2}x^{2},  \quad\quad a^{x}-1\sim x\ln a, \quad\quad (1+x)^{\alpha}-1\sim \alpha x
    ```
  - ```math
    x - \sin x \sim \arcsin x - x \sim\frac {1}{6} x ^ {3} ,  \quad   \tan x - x \sim x - \arctan x \sim\frac {1}{3} x ^ {3}
    ```
  - ```math
    x - \ln (1 + x) \sim \frac {1}{2} x ^ {2}
    ```

---

## 3 六种函数极限

| 基本概念     | 基本性质及定理                                   |
| ------------ | ------------------------------------------------ |
| 六种函数极限 | 函数极限的性质和运算、极限存在准则、两个重要极限 |

### 函数极限的定义

- 函数趋近于定点时的极限
  - ```math
    {\lim_{x\to x_0}f(x)=A} \Leftrightarrow \forall\varepsilon>0,\exists\delta>0\text{,当 }0<|x-x_0|<\delta\text{ 时,恒有 }|f(x)-A|<\varepsilon.
    ```
- 函数极限与单侧极限的关系
  - ```math
    \lim_{x\to x_0}f(x)=A\Leftrightarrow\lim_{x\to x_0^-}f(x)=\lim_{x\to x_0^+}f(x)=A
    ```
- 函数趋近于无穷时的极限
  - ```math
    \lim_{x \to \infty}f(x) = A \Leftrightarrow \forall \epsilon >0,\exists X>0,\lvert x \rvert >X \ {时,有}\lvert f(x) - A\rvert < \epsilon.
    ```

### 函数极限的性质

- 唯一性

  - 若$\displaystyle\lim_{x\to x_0}f(x)$存在，则极限唯一.
- 局部有界性

  - 若$\displaystyle\lim_{x\to x_0}f(x)=A$，则存在$x_{0}$的去心邻域，函数在该邻域内有界.
- 局部保号性

  - 当$\displaystyle\lim_{x\to x_0}f(x)=A$时，

  1. 如果$A>0$ (或 $A<0$)，则$\exists \delta>0$, 当$x \in \dot{U}(x_{0},\delta)$时，$f(x)>0$ (或$f(x)<0$);
  2. 如果$\exists \delta>0$, 当$x \in \dot{U}(x_{0},\delta)$时，$f(x)\geq0$ (或$f(x)\leq0$)，则$A\geq0$ (或 $A\leq0$).保序性
- - 若 $\displaystyle\lim_{x\to x_{0}}f(x)= A,\lim_{x\to x_{0}}g(x) = B$ ，则

  1. 若$A<B$，则$\exists \delta>0$, 当$x \in \dot{U}(x_{0},\delta)$时，$f(x)<g(x)$;
  2. 若$\exists \delta>0$, 当$x \in \dot{U}(x_{0},\delta)$时，$f(x)\leq g(x)$，则$A\leq B$.
- 四则运算

  - 若 $\displaystyle\lim_{x\to x_{0}}f(x)= A,\lim_{x\to x_{0}}g(x) = B$ ，则

  1. $\displaystyle\lim_{x\to x_{0}}[f(x)\pm g(x)]=A\pm B$
  2. $\displaystyle\lim_{ x \to x_{0} }[f(x)\cdot g(x)]=A\cdot B$
  3. $\displaystyle\lim_{ x \to x_{0} } \frac{f(x)}{g(x)}=\frac{A}{B}(B\neq 0)$
- 复合函数的极限

  - 设 $\displaystyle\lim_{x\to x_0}g(x) = u_0$ ，且$\exists \delta>0$，当$x \in \dot{U}(x_{0},\delta)$时有 $g(x)\neq u_0$ ，又设 $\displaystyle\lim_{u\to u_0}f(u) = A$ ，则 $\displaystyle\lim_{x\to x_0}f(g(x))$ 存在，并且 $\displaystyle\lim_{x\to x_0}f(g(x)) = A.$
  - 注记：定理中要求在 $x_0$ 的某个去心邻域内有 $g(x)\neq u_0$ 这个条件

### 函数极限存在准则

- 夹逼准则
  - 若$\exists \delta > 0, \forall x\in \dot{U}(x_{0},\delta)$, 函数数列$f(x),g(x),h(x)$满足以下条件, 则称$\displaystyle\lim_{ x \to x_{0} }f(x)$存在, 且等于$A.$
    - $g(x)<f(x)<h(x)$; 且$\displaystyle\lim_{ x \to x_{0} }g(x)=\displaystyle\lim_{ x \to x_{0} }h(x)=A$
  - 若$\exists M> 0, \forall |x|>M$, 函数数列$f(x),g(x),h(x)$满足以下条件, 则称$\displaystyle\lim_{ x \to \infty }f(x)$存在, 且等于$A.$
    - $g(x)<f(x)<h(x)$; 且$\displaystyle\lim_{ x \to \infty }g(x)=\displaystyle\lim_{ x \to \infty }h(x)=A$
- Heine定理
  - ```math
    \lim_{ x \to x_{0} }f(x)=A \Leftrightarrow 对于任意数列\left\{ x_{n} \right\} (x_{n}\neq x_{0}) 满足\lim_{ n \to \infty }x_{n} = x_{0}，都有\lim_{ n \to \infty }f(x_{n})=A
    ```
  - 注记：定理提供了一种证明函数不存在的方法，即若能找到两个数列$\left\{ x_{n} \right\},\left\{ y_{_{n}} \right\}(x_{n},y_{n}\neq x_{0})$满足$\displaystyle\lim_{ n \to \infty }x_{n}=\lim_{ n \to \infty }y_{n}=x_{0}$，但$\displaystyle\lim_{ n \to \infty }f(x_{n})\neq \lim_{ n \to \infty }f(y_{n})$，则函数在$x_{0}$处不收敛.
- Cauchy收敛定理
  - ```math
    \lim_{x\to x_0}f(x) = A\Leftrightarrow\forall \varepsilon >0,\exists \delta>0,使得 \forall x_{1},x_{2}\in \dot{U}(x_{0},\delta)  , 都有 \left|f(x_1) - f(x_2)\right| < \varepsilon .
    ```
  - ```math
    \lim_{ x \to \infty } f(x)=A \Leftrightarrow \forall \epsilon>0, \exists X>0,使得\forall x_{1},x_{2}>X, 都有|f(x_{1})-f(x_{2})|<\epsilon.
    ```

### 两个重要极限

```math
\frac{0}{0}型极限:\lim_{ x \to 0 } \frac{\sin x}{x}=1 \qquad 1^{\infty}型极限:\lim_{ x \to \infty } \left( 1+\frac{1}{x} \right)^{x}=e
```

> 证明：$\displaystyle\lim_{ x \to 0 } \frac{\sin x}{x}=1$
>
> 1°当$0<x< \dfrac{\pi}{2}$时，$\sin x<x<\tan x$，即$\cos x< \dfrac{\sin x}{x}<1$
> 2°当$\displaystyle -\frac{\pi}{2}<x<0$时，$\displaystyle 0<-x< \frac{\pi}{2}$，故$\displaystyle \cos -x< \frac{\sin-x}{-x}<1$，即$\cos x< \dfrac{\sin x}{x}<1$
> 又$\displaystyle\lim_{x \to 0 }\cos x=\lim_{ x \to 0 }1 = 1$，故$\displaystyle\lim_{ x \to 0 } \frac{\sin x}{x}=1$
>
> ---
>
> 证明：$\displaystyle\lim_{ x \to \infty } \left( 1+\frac{1}{x} \right)^{x}=e$等式两边取对数得 $\displaystyle\ln y=\ln \left[ \left( 1+\frac{1}{x} \right)^{x} \right] =x\ln \left( 1+\frac{1}{x} \right)$，则
>
> ```math
> \lim_{ x \to \infty } \ln y=\lim_{ x \to \infty } x\ln \left( 1+\frac{1}{x} \right)=\lim_{ x \to \infty }  \ln \dfrac{\left( 1+ 1/x \right)}{1/x}
> ```
>
> 使用 L'hospital 法则，可以得到
>
> ```math
> \lim_{ x \to \infty }  \ln \dfrac{\left( 1+  \dfrac{1}{x} \right)}{\dfrac{1}{x}}=\lim_{ x \to \infty } \frac{-\dfrac{1}{x^{2}}\cdot \dfrac{1}{1+1 / x}}{-\dfrac{1}{x^{2}}}=\lim_{ x \to \infty } \frac{1}{1+\dfrac{1}{x}}=1
> ```
>
> 因此 $\lim_{ x \to \infty } \ln y=1$，即
>
> ```math
> > \lim_{ x \to \infty } y=\lim_{ x \to \infty } e^{\ln y}=e^{\displaystyle\lim_{ x \to \infty } \ln y}=e
> ```

---

## 4 函数连续和一致连续

| 基本概念           | 基本性质及定理                                                                |
| ------------------ | ----------------------------------------------------------------------------- |
| 函数连续和一致连续 | 连续函数的运算性质、函数在$I$上连续与一致连续关系、有限闭区间上连续函数性质 |

### 函数一点连续和间断

- 函数在一点连续
  - $f(x)$在$U(x_{0},\delta)$有定义，且$\displaystyle\lim_{x \to x_{0} }f(x)=f(x_{0})$，则称函数在点$x_{0}$处连续.
- 单侧连续
  - 左连续: $\displaystyle f(x_{0}^{-}):=\lim_{x\to x^-_0}f(x)=f(x_0)$ ；右连续: $\displaystyle f(x_{0}^{+}):=\lim_{x\to x^+_0}f(x)=f(x_0)$ .
  - $f(x)$在$x_{0}$处连续 $\Leftrightarrow f(x_{0}^{+})=f(x_{0}^{-})=f(x_{0}).$
- 函数间断点定义
  - 若 $f (x)$ 在 $x_0$ 的某去心邻域有定义，但在 $x_0$ 处不连续，则称 $x_0为f(x)$的间断点
- 函数间断点分类
  1. 第一类间断点：函数$f(x)$在$x_{0}$处的左、右极限均存在
     - 跳跃间断点：$f(x_{0}^{+})\neq f(x_{0}^{-})$
     - 可去间断点：$f(x_{0}^{+})= f(x_{0}^{-})\neq f(x_{0})$
  2. 第二类间断点：函数$f(x)$在$x_{0}$处的左、右极限至少有一个不存在

### 连续函数的运算性质

- 四则运算连续性
  - 若$f(x),g(x)$在$x_{0}$处连续，则$\displaystyle f(x)\pm g(x),\ f(x)\cdot g(x),\ \frac{f(x)}{g(x)}(g(x)\neq 0)$在$x_{0}$处也连续.
- 反函数连续性
  - $[a,b]$上严格单调的连续函数必有严格单调的连续反函数
- 复合函数连续性
  - 若$g(x),f(x)$分别在$x_{0},g(x_{0})$处连续，则复合函数$f(g(x))$在$x_{0}$处连续.
  - 注记：此时有$\displaystyle\lim_{ x \to x_{0}}f(g(x))=f(\lim_{ x \to x_{0}}g(x))=f(g(\lim_{ x \to x_{0}}x))=f(g(x_{0}))$.

### 幂指函数求极限

- 幂指函数定义
  - ```math
    y=u(x)^{v(x)}
    ```
- 通用求解方法
  - 先求得$\lim v(x)\ln u(x)=\lambda$,
  - 即有$\displaystyle y=u(x)^{v(x)}\to e^{\lim v(x)\ln u(x)}=e^{\lambda}.$
- $1^{\infty}$型特殊解法
  - $\lim u(x)^{v(x)}=\lim \left[ (1+u(x)-1)^{\frac{1}{u(x)-1}} \right]^{(u(x)-1)v(x)}=\bar{u}(x)^{\bar{v}(x)}=e^{\lambda}$
  - 其中$\displaystyle \bar{u}(x):=(1+u(x)-1)^{\frac{1}{u(x)-1}}\to e,\ \bar{v}(x):=(u(x)-1)v(x)\to\lambda$

### 有限闭区间上连续函数性质

- 有界性定理
  - ```math
    若f(x)\in C[a,b],则f(x)在[a,b]上有界.
    ```
- 最大值和最小值定理
  - ```math
    若f(x)\in C[a,b],则\exists \xi_{1},\xi_{2}\in[a,b],使得\forall x\in [a,b],有f(\xi_{1})\leq  f(x)\leq f(\xi_{2}).
    ```
  - 此时$\displaystyle f(\xi_{1})=\sup_{x \in [a,b]}f(x), \quad f(\xi_{2})=\inf_{x \in [a,b]}f(x).$
- 零点定理
  - ```math
    若f(x)\in C[a,b],且f(a)f(b)<0,则\exists \xi \in (a,b),使得f(\xi)=0.
    ```
- 介值定理
  - ```math
    若f(x)\in C[a,b],且f(a)=A\neq f(b)=B,则对介于A,B之间的任何数C,\exists \xi \in (a,b),f(\xi)=C.
    ```
  - 推论：广义介值定理
  - ```math
    若f(x)\in C[a,b],x_{1},x_{2},\dots ,x_{n}\in[a,b],\ \forall \lambda_{1},\lambda_{2},\dots,\lambda_{n}\geq 0满足\sum_{i=1}^{n}\lambda_{i}=1,\exists \eta\in [a,b],使得
    ```

    ```math
    f(\eta)=\lambda_{1}f(x_{1})+\lambda_{2}f(x_{2})+\dots+\lambda_{n}f(x_{n}).
    ```

### 函数的一致连续

- 函数的逐点连续
  - ```math
    设f:I\to \mathbb{R},\forall x_{0}\in I,\epsilon\in \mathbb{R}^{+},\exists \delta(\epsilon,x_{0})>0,\forall x\in I ,|x-x_{0}| <\delta :|f(x)-f(x_{0})|<\epsilon.
    ```
- 函数的一致连续
  - ```math
    设f:I\to \mathbb{R},\forall\epsilon\in \mathbb{R}^{+},\exists \delta(x_{0})>0,\forall x_{1},x_{2}\in I |x_{1}-x_{2}|<\delta:|f(x_{1})-f(x_{2})|<\epsilon.
    ```
  - 函数不一致连续的判定：
  - ```math
    f:I\to \mathbb{R}不一致连续\Leftrightarrow \exists s_{m},t_{n}\in I,且\lim_{ n \to \infty }|s_{n}-t_{n}|=0 ,但\lim_{ n \to \infty }|f(s_{n})-f(t_{n})|\neq0
    ```
- Cantor 定理
  - ```math
    若f(x)\in C[a,b],则f(x)在[a,b]上一致连续.
    ```
  - 推论1：$f(x)$在$[a,b]$一致连续$\Leftrightarrow f(x)$在$(a,b)$内连续, 且$f(a^{+}),f(b^{-})$存在.
  - 推论2：$f(x)$在$[a,+\infty)$一致连续$\Leftrightarrow f(x)\in C[a,+\infty)$, 且$f(+\infty)$存在.
  - 推论3：$f(x)$在$\mathbb{R}$上一致连续$\Leftrightarrow f(x)\in C\left( -\infty,+\infty \right)$内连续, 且$f(-\infty),f(+\infty)$存在.

---

## 5 函数的导数

| 基本概念       | 基本性质及定理                                                      |
| -------------- | ------------------------------------------------------------------- |
| 导数和高阶导数 | 求导法则、高阶导数的求导法则、隐函数、参数式函数的求导、Taylor 展开 |

### 导数的定义

- 在一点导数定义

  - ```math
    \displaystyle若 \lim_{\Delta x\to0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}存在,则称 f(x) 在x_0点可导.将该值记为f'(x_{0})
    ```
- 单侧导数

  - 左导数：$\displaystyle f'_{-}(x_{0})=\lim_{ x \to x_{0}^{-} } \frac{f(x)-f(x_{0})}{x-x_{0}}=\lim_{\Delta x\to0^{-}}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$
  - 右导数：$\displaystyle f'_{+}(x_{0})=\lim_{ x \to x_{0}^{+} } \frac{f(x)-f(x_{0})}{x-x_{0}}=\lim_{\Delta x\to0^{+}}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$
  - 函数$f(x)$在$x_{0}$处可导$\Leftrightarrow f'_{+}(x_{0})=f'_{-}(x_{0})$.
  - 函数$f(x)$在$[a,b]$可导$\Leftrightarrow f(x)$在$(a,b)$可导，且$f'_{+}(a),f'_{-}(b)$均存在.
- 基本导数公式

  - ```math
    \begin{array}{lll} (C)'=0 & (e^{x})'=e^{x} & (\ln x)'=\dfrac{1}{x} \\ (x^{\mu})'=\mu x^{\mu-1} & (a^{x})'=a^{x}\ln a & (\log_{a}x)'=\dfrac{1}{x\ln a} \\ \\ (\sin x)^{\prime}=\cos x & (\cos x)^{\prime}=-\sin x & (\tan x)^{\prime}=\sec^2x \\ (\csc x)^{\prime}=-\csc x\cot x &  (\sec x)^{\prime}=\sec x\tan x & (\cot x)^{\prime}=-\csc^2x \\ \\ (\arcsin x)^{\prime}=\frac1{\sqrt{1-x^2}}& (\arccos x)^{\prime}=-\frac1{\sqrt{1-x^2}}&(\arctan x)^{\prime}=\frac1{1+x^2} \\ (arc \cot x)^{\prime}=-\frac1{1+x^2}  \end{array}
    ```
- 可导与连续的关系

  - 可导一定联系，连续不一定可导

### 导数的运算

- 导数的四则运算

  - 如果$u(x),v(x)$在$x_{0}$处可导，则

  1. $[u(x)\pm v(x)]'=u'(x)\pm v'(x);$
  2. $[u(x)\cdot v(x)]'=u'(x)v(x)+u(x)v'(x);$
  3. $\displaystyle\left[ \frac{u(x)}{v(x)} \right]'=\frac{u'(x)v(x)-u(x)v'(x)}{v^{2}(x)}\ (v(x)\neq0)$
- 复合函数求导法则

  - 设 $u=g(x)$ 在 $x$ 可导，$y=f(u)$ 在对应 $u$ 处可导，则 $y=f[g(x)]$ 在 x 处可导，为
    ```math
    \big(f[g(x)]\big)'=f'(u)\bigg|_{u=g(x)}\cdot g'(x).
    ```
  - 或写成$\displaystyle \frac{dy}{dx}=\frac{dy}{du}\cdot \frac{du}{dx}$(链式法则).
- 反函数求导法则

  - 设区间 $I$ 上严格单调且连续的函数 $x=f(y)$ 在 $y$ 处可导，且 $f^{\prime}(y)\neq0$,则它的反函数 $y=f^{-1}(x)$ 在对应点可导，为
    ```math
    (f^{-1})'(x)=\frac{1}{f'(y)}.
    ```

### 高阶导数

- 高阶导数定义

  - ```math
    f^{(n)}(x)=(f^{(n-1)})'(x), 或 \frac{d^{n}f}{dx^{n}}=\frac{d}{dx}\left( \frac{d^{n-1}f}{dx^{n-1}} \right).
    ```
- 高阶导数的运算法则

  - 设函数$u,v$具有$n$阶导数，则

  1. $(u\pm v)^{(n)}=u^{(n)}\pm v^{(n)}$;
  2. $Cu^{(n)}=Cu^{(n)}$;
  3. $\displaystyle(u\cdot v)^{(n)}=\sum_{k=0}^{n}C_{n}^{k}u^{(n-k)}v^{(k)}$.
- 常见高阶导数公式

  - ```math
    \begin{array}{l} (e^{\lambda x})^{(n)}=\lambda^{n}e^{\lambda x} & (a^{\lambda x})^{(n)}=(\lambda \ln a)^{n}a^{\lambda x} (a>0,a\neq1)\\ \\ \displaystyle(\sin \lambda x)^{(n)}=\lambda^{n}\sin \left( \lambda x+\frac{n\pi}{2} \right)  &  \displaystyle(\cos  \lambda x)^{(n)}=\lambda^{n}\cos \left( \lambda x+\frac{n\pi}{2} \right)  \\ \\ (\ln (1+x))^{(n)}=(-1)^{n-1}\dfrac{(n-1)!}{(1+x)^{n}}  & \left( \dfrac{1}{x\pm 1} \right)^{(n)}=(-1)^{n} \dfrac{n!}{(x\pm 1)^{n+1}} \\ \\ (x^\mu)^{(n)}=\mu(\mu-1)\dots(\mu-n+1)x^{\mu-n}\end{array}
    ```

### 隐函数与参数方程

- 隐函数求导法则
  - 隐函数：$F(x,y)=0\Rightarrow y=f(x)$
  - 利用求导法则将方程  ($F(x,y)=0$或$F(x,y)=G(x,y)$) 两边同时对$x$求导
  - 隐函数求导计算$(xy)'=y+xy', \quad (y^{2})'=2y\cdot y'$等
- 对数求导法
  - 现在隐函数方程两边取对数，然后再做求导
  - 适用范围：多个函数相乘、存在幂指函数$u(x)^{v(x)}$的情形
  - 以幂指函数为例：
    ```math
    \begin{align} y&=u(x)^{v(x)} \\ 对两边同时取对数：  \quad  \quad \\ \ln y&=v(x)\ln u(x) \\对两边同时求导： \quad  \quad  \quad  \\ \displaystyle \frac{y'}{y}&=v'(x)\ln u(x)+v(x)\frac{u'(x)}{u(x)} \\  对等式两边同乘y： \ \  \quad  \quad  \\ \displaystyle y'&=y\left( v'(x)\ln u(x)+v(x)\frac{u'(x)}{u(x)} \right)  \\ &=u(x)^{v(x)}\left( v'(x)\ln u(x)+v(x)\frac{u'(x)}{u(x)} \right)  \\\end{align}
    ```
- 参数方程求导
  - 由参数方程$\begin{cases} x=\varphi(t) \\ y=\psi(t) \end{cases}$确定的函数关系$y=f(x)$，在无法消参时，可以如下求导：
    ```math
    \frac{dy}{dx}=\frac{dy}{dt}\cdot \frac{dt}{dx}=\frac{\frac{dy}{dt}}{\frac{dx}{dt}}=\frac{\varphi'(t)}{\psi'(t)}.
    ```

### 常见函数的 Taylor 展开

```math
\begin{align*} e^x &= \sum_{n=0}^\infty \frac{1}{n!} x^n = 1 + x + \frac{1}{2!}x^2 + \frac{1}{3!}x^3 + \cdots, && x \in (-\infty, +\infty), \\ \sin x &= \sum_{n=0}^\infty \frac{(-1)^n}{(2n+1)!} x^{2n+1} = x - \frac{1}{3!}x^3 + \frac{1}{5!}x^5 - \cdots, && x \in (-\infty, +\infty), \\ \cos x &= \sum_{n=0}^\infty \frac{(-1)^n}{(2n)!} x^{2n} = 1 - \frac{1}{2!}x^2 + \frac{1}{4!}x^4 - \cdots, && x \in (-\infty, +\infty), \\ \ln(1+x) &= \sum_{n=0}^\infty \frac{(-1)^n}{n+1} x^{n+1} = x - \frac{1}{2}x^2 + \frac{1}{3}x^3 - \cdots, && x \in (-1, 1], \\ \frac{1}{1-x} &= \sum_{n=0}^\infty x^n = 1 + x + x^2 + x^3 + \cdots, && x \in (-1, 1), \\ \frac{1}{1+x} &= \sum_{n=0}^\infty (-1)^n x^n = 1 - x + x^2 - x^3 + \cdots, && x \in (-1, 1), \\ (1+x)^a &= 1 + \sum_{n=1}^\infty \frac{a(a-1)\cdots(a-n+1)}{n!} x^n = 1 + a x + \frac{a(a-1)}{2!}x^2 + \cdots, && x \in (-1, 1). \end{align*}
```

---

## 6 微分中值定理

| 基本概念     | 基本性质及定理                                          |
| ------------ | ------------------------------------------------------- |
| 微分中值定理 | Fermat引理、Rolle定理、Lagrange中值定理、Cauchy中值定理 |

### Fermat 引理

- 极大值与极小值

  - $若 \exists\delta>0\text{,使得}$

  1. 极小值： $\forall x\in U(x_0,\delta)\text{ 恒有 }f(x)\geq f(x_0)\text{,则称 }f(x)\text{ 在 }x_0\text{取极小值}$;
  2. 极大值：$\forall x\in U(x_0,\delta)\text{ 恒有 }f(x)\leq f(x_0)\text{,则称 }f(x)\text{ 在 }x_0\text{ 取极大值}$.
- Fermat引理

  + 若 $f(x)$ 在 $x_0$处取得极值，且 $f(x)$在$x_0$处可导，则极值点 $f^{\prime}(x_0)=0$.
  + 费马引理：是可导函数取到极值的必要条件

### Rolle 定理

- Rolle定理

  - 若函数$f(x)$满足：① $f(x) \in C [a,b]$；② $f(x)在 (a,b)内可导$；③ $f(a)=f(b).$  则

    ```math
    \exists\xi\in(a,b)\text{,使 }f^{\prime}(\xi)=0.
    ```
- 广义罗尔定理

  - 若函数$f(x)$在区间$I$内可导，且满足一定成条件，仍$\exists\xi\in(a,b)\text{,使 }f^{\prime}(\xi)=0$.

  1. $I=(a,b), 且f(a^{+})=f(b^{-})=A或+\infty(-\infty)$.
  2. $I=(a,+\infty), 且f(a^{+})=f(+\infty)=A或+\infty(-\infty)$.
  3. $I=(-\infty,b), 且f(-\infty)=f(b^{-})=A或+\infty(-\infty)$.
  4. $I=(-\infty,+\infty), 且f(-\infty)=f(+\infty)=A或+\infty(-\infty)$.

### Lagrange 中值定理

- Lagrange中值定理
  - 若函数$f(x)$满足：①$f(x) \in C[a,b]$；②$f(x)在 (a,b)内可导.$ 则

    ```math
    \exists\xi\in(a,b)\text{, 使}f(b)-f(a)-f'(\xi)(b-a)\text{, 或}f'(\xi)=\dfrac{f(b)-f(a)}{b-a}.
    ```
- 改写形式
  - 若$f(x)$在$(a,b)$内可导，$x_{0},x_{0}+\Delta x \in (a,b)$，则$\Delta y=f'(x_{0}+\theta \Delta x)\cdot \Delta x\ (0<\theta<1)$
  - Lagrange公式精确地描述了函数在某一个区间上的增量与函数在这区间内某点出的导数之间的关系.
- Lagrange中值定理推广
  - 推广 对任意给定的正数 $k_{1},k_{2},\dots ,k_{n}$ ，在$(0,1)$内存在不同的点 $\xi_1, \xi_2, \dots, \xi_n$ ，使
    ```math
    \displaystyle\sum_{i=1}^{n} \frac{k_i}{f'(\xi_i)} = \sum_{j=1}^{n} k_j.
    ```
  - 推论1 如果函数 $f\left( x\right)$ 在$(a,b)$内可导,且 ${f}^{\prime }\left( x\right) \equiv 0,\forall x \in \left( {a,b}\right)$ ,则
    ```math
    f\left( x\right) 在(a,b)内是一个常数,即f\left( x\right) \equiv C.
    ```
  - 推论2 如果函数 $f(x)$ 和 $g(x)$ 在 $(a, b)$ 内可导，且 $f'(x) = g'(x), \forall x \in (a, b)$ ，则
    ```math
    f(x) 和 g(x) 相差一个常数，即 f (x) \equiv g (x) + C, x \in (a, b).
    ```
  - 推论3 若函数 $f\left( x\right)$ 在某 $U\left( {{x}_{0},\delta }\right)$ 内连续, 在 $\stackrel{\circ}{U}(x_0, \delta)$ 内可导，且 $\lim_{x \to x_0} f'(x)$ 存在，则
    ```math
    f(x) 在 x_0 处可导，且 f^{\prime}(x_0) = \lim_{x\to x_0}f^{\prime}(x).
    ```

### Cauchy中值定理

- Cauchy 中值定理
  - 若函数$f(x),g(x)$满足：①$f(x),f(x)\in C[a,b]$；②$f(x),g(x)在(a,b)内可导$；③$g(x)\neq_{0}, \forall x\in(a,b)$  则
    ```math
    \exists \xi\in (a,b)\text{,使 } \frac{f(b)-f(a)}{g(b)-g(a) }=\frac{f'(\xi)}{g'(\xi)}
    ```

### 小结

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/blog/image-20260621111753.png" alt="image-20260621111753.png" loading="lazy" /></figure>

---

## 7 实数系基本定理

| 基本概念       | 基本性质及定理                                                   |
| -------------- | ---------------------------------------------------------------- |
| 实数系基本定理 | Cauchy收敛定理、确界定理、单调有界定理、闭区间套定理、列紧性定理 |

### Cauchy 收敛定理

- 基本列的定义
  - ```math
    \forall \epsilon>0,\exists N\in \mathbb{N}^{*},\forall n ,m>N:|a_{n}-a_{m}|<\epsilon,则称数列\left\{ a_{n} \right\} 为基础列
    ```
  - 等价叙述为$\forall \epsilon>0,\exists N\in \mathbb{N}^{*},\forall n>N:|a_{n+p}-a_{n}|<\epsilon$<br>
- Cauchy 收敛准则
  - ```math
    数列\left\{ a_{n} \right\}为收敛列\Leftrightarrow 数列\left\{ a_{n} \right\}为基本列
    ```

### 确界定理、单调有界定理

- 确界定义
  - 上确界：最小上界，记作$\displaystyle M=\sup E=\sup_{x\in E}\left\{ x \right\}$
    - 定义：$\forall x \in E\subset \mathbb{R},x\leq M;且\forall \epsilon>0,\exists x_{\epsilon}\in E,x_{\epsilon}>M-\epsilon$
  - 下确界：最大下界，记作$\displaystyle m=\inf E=\inf_{x\in E}\left\{ x \right\}$
    - 定义：$\forall x \in E\subset \mathbb{R},x\geq m;且\forall \epsilon>0,\exists x_{\epsilon}\in E,x_{\epsilon}<m+\epsilon$
- 确界存在定理 (实数连续性定理)
  - 非空有上界的数集必有上确界；非空有下界的数集必有下确界.
- 单调有界定理
  - 单调数列必有极限.
  - 单调增有上界的数列必有极限；单调减有下界的数列必有极限.
  - 推广：若单调数列的任一子列收敛(发散)，则该数列收敛(发散)

### 闭区间套定理、列紧性定理

- 闭区间套(序列)定义

  - 一个闭区间套(序列) 是指满足下列条件的闭区间列 $\left\{ \begin{array}{l} [a_{n}, b_{n} \end{array} ]\right\}:$

  1. $[a_n, b_n] \supseteq [a_{n+1}, b_{n+1}], n = 1, 2, \dots$ ;
  2. $b_{n} - a_{n}\rightarrow 0(n\rightarrow \infty)$
- 闭区间套定理

  - ```math
    设\{[a_n,b_n]\}是一个闭区间套列, 则\exists\big|\xi \in \left\lbrack {{a}_{n},{b}_{n}}\right\rbrack ,n = 1,2,\cdots,且\xi = \mathop{\lim }\limits_{{n \rightarrow \infty }}{a}_{n} = \mathop{\lim }\limits_{{n \rightarrow \infty }}{b}_{n}
    ```
- 列紧性定理

  - 有界数列必有收敛子列
