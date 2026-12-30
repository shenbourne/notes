---
title: "「概率统计」复习笔记"
---

# 「概率统计」复习笔记

## 1 概率论的基本概念

### 1.1 随机事件的频率与概率

#### （一）随机试验

在自然界和人类社会中出现的各种现象大致可以分为两类：必然现象和随机现象。在一定条件下必然出现的现象叫做**必然现象**；在相同的条件下，可能出现不同的结果，而在试验或观测之前不能预知确切的结果的现象叫做**随机现象**。

为了研究和揭示随机现象的统计规律性，我们需要对随机现象进行大量重复的观察、测量或试验。具有以下特点的试验称为**随机试验**：

1. **可重复性**：可以在相同条件下重复进行；
2. **可观测性**：每次试验的所有可能结果都是明确的，可以观测的，并且试验结果有两个或两个以上；
3. **随机性**：每次试验结果不确定。

随机试验简称试验，通常用字母 $E$ 表示。随机试验 $E$ 的基本结果称为**样本点**，用 $\omega$ 表示。称随机试验 $E$ 的所有基本结果的集合为**样本空间**，用 $\Omega =|\omega |$ 表示。

#### （二）随机事件

我们把随机试验 $E$ 的样本空间 $\Omega =|\omega |$ 的子集称为随机试验 $E$ 的**随机事件**，简称为**事件**，常用大写字母 $A,B,C$ 等表示。设 $A \in \Omega$，如果试验结果 $\omega \in A$，则称在这次试验中事件 $A$ 发生；如果 $\omega \not\in A$，则称事件 $A$ 不发生。

下面是一些基本概念：

1. **随机事件**：样本空间的子集，是由若干样本点构成的集合，记为 $A,B,C$ 等。
2. **事件发生**：当事件 $A$ 所包含的样本点有一个出现，就说事件 $A$ 发生了，否则就说事件 $A$ 未发生。
3. **基本事件**：由一个样本点组成的事件 $A={\omega}$。
4. **必然事件**：包含样本空间 $\Omega$ 的所有样本点，每次试验必然发生。
5. **不可能事件**：空集 $\varnothing$，不包含任何样本点，每次试验都不可能发生。

**随机事件的关系与计算：**

| 名称   | 表达式                                       | 含义                                 |
| ---- | ----------------------------------------- | ---------------------------------- |
| 包含   | $A \subseteq B$                           | A 发生必然导致 B 发生                         |
| 相等   | $A=B$ 且 $A \subseteq B$ 且 $B \subseteq A$ | A 与 B 为同一事件                           |
| 并（和） | $A \cup B$                                | A 与 B 至少有一个发生                         |
| 交（积） | $A \cap B = AB$                           | A 与 B 同时发生                            |
| 差    | $A - B$                                   | A 发生，B 不发生                           |
| 互斥   | $AB = \varnothing$                        | A 与 B 不能同时发生                          |
| 对立   | $A \cup B = \Omega$ 且 $AB = \varnothing$  | A 与 B 中有且只有一个发生， $B=\bar{A}=\Omega-A$ |

**基本运算律：**

1. 交换律：$A \cup B = B \cup A$，$AB = BA$

2. 结合律：$(A \cup B) \cup C = A \cup (B \cup C)$，$(AB)C = A(BC)$

3. 分配律：$(A \cup B)C = (AC) \cup (BC)$，$A \cup (BC) = (A \cup B)(A \cup C)$

4. 对偶律：$\overline{A \cup B} = \overline{A}\,\overline{B}$，$\overline{AB} = \overline{A} \cup \overline{B}$
   ```math
   \overline{\bigcup_{i=1}^{n} A_i} = \bigcap_{i=1}^{n} \overline{A_i} \qquad \overline{\bigcap_{i=1}^{n} A_i} = \bigcup_{i=1}^{n} \overline{A_i}
   ```
5. 吸收律：若 $A \subset B$，则 $A \cup B = B$，$AB = A$.

6. 逆：$\overline{\overline{A}} = A$

#### （三）频率和概率 

::: definition 定义（频数和频率）

设在相同的条件下进行的 $n$ 次试验中，事件 $A$ 发生了 $n_{A}$ 次，则称 $n_{A}$ 为事件 $A$ 发生的**频数**，称比值 $n_{A}/A$ 为事件 $A$ 发生的**频率**，记作 $f_{n}(A)$，即

```math
f_{n}(A)=\frac{n_{A}}{n}
```
:::

频率具有如下基本性质：

1. **非负性**：对于任意事件 $A$，有 $0\leq f_{n}(A)\leq1$

2. **规范性**：对于每一个必然事件 $\Omega$，有 $f_{n}(\Omega)=1$

3. **有限可加性**：设 $A_{1},A_{2},\dots,A_{K}$  是 $\Omega$ 中两两互斥的时间，即 $A_{i} \cap A_{j}=\varnothing\ (i\neq j)$，有
   ```math
   f_{n}(A_{1}\cup A_{2}\cup\dots\cup A_{k})=f_{A_{1}}+f_{n}(A_{2})+\dots+f_{n}(A_{k})
   ```

::: definition 定义（概率）

设随机试验 $E$ 的样本空间为 $\Omega$，如果对于 $E$ 的每一个事件 $A$，有唯一的实数 $P(A)$ 和它对应，并且这个事件的函数 $P(A)$ 满足以下条件：

1. **非负性**：对于任一事件 $A$，有 $P(A) \geq 0$；
2. **规范性**：对于必然事件 $\Omega$，有 $P(\Omega) = 1$；
3. **可列可加性**：对于两两互不相容的事件 $A_1, A_2, \cdots$，有

```math
P \left( \bigcup_{i=1}^{\infty} A_i \right) = \sum_{i=1}^{\infty} P(A_i)
```

则称 $P(A)$ 为事件 $A$ 的概率。
:::

根据上述定义，可以得到概率的一些性质：

- **性质 1：** 对于不可能事件 $\varnothing$，有 $P(\varnothing) = 0$.

- **性质 2（有限可加性）：** 对于两两互不相容的事件 $A_1, A_2, \cdots, A_n$，有
  ```math
  P \left( \bigcup_{i=1}^{n} A_i \right) = \sum_{i=1}^{n} P(A_i)
  ```

- **性质 3（逆事件的概率）：** 对于任一事件 $A$，有 $P(\overline{A}) = 1 - P(A)$.

- **性质 4：** 如果 $A \subseteq B$，则有
  ```math
  P(B - A) = P(B) - P(A), \qquad P(A) \leq P(B)
  ```

- **性质 5：** 对于任一事件 $A$，有 $P(A) \leq 1$.

- **性质 6（减法公式）：** 对于任意两个事件 $A$ 与 $B$，有，
  ```math
  P(B - A) = P(B) - P(AB)
  ```

- **性质 7（加法公式）：** 对于任意两个事件 $A$ 与 $B$，有
  ```math
  P(A \cup B) = P(A) + P(B) - P(AB), \qquad P(A \cup B) \leq P(A) + P(B)
  ```

> 推广：概率的一般加法公式为
> 
> ```math
> \begin{aligned}
> P \left( \bigcup_{i=1}^{n} A_i \right) &= \sum_{i=1}^{n} P(A_i) - \sum_{1 \leq i < j \leq n} P(A_i A_j) + \sum_{1 \leq i < j < k \leq n} P(A_i A_j A_k) \\
> &\quad + \cdots + (-1)^{n-1} P(A_1 A_2 \cdots A_n)
> \end{aligned}
> ```

### 1.2 等可能模型

::: definition 定义（古典概型）

称具有以下两个特点的试验为古典概型（等可能概型）

(1) 试验 E 的样本空间 $\Omega$ 只包含有限个样本点，即 $\Omega = \{\omega_{1}, \omega_{2}, \cdots, \omega_{n}\}$ ;

(2) 每个样本点出现的可能性相同.
:::

古典概型的计算公式：若事件 $A$ 由 $k$ 个基本事件组成, 则有

```math
P (A) = \frac {k}{n} = \frac {A \mathrm{包含的基本事件数}}{\Omega \mathrm{中的基本事件总数}}
```

::: definition 定义（几何概型）

具有这种以下两个性质的随机试验称为几何概型

（1）试验 $E$ 的样本空间 $\Omega$ 充满某个区域 (线段或平面、空间中有界区域)；

（2）点 $M$ 落在 $\Omega$ 内任意子区间（或子区域） $G$ 的概率，只与 $G$ 的度量（长度、面积、体积）成正比，而与 $G$ 的位置和形状无关。
:::

几何概型的计算公式：设事件 $A$ 表示点 $M$ 落在 $G$ 内, 则有

```math
P (A) = \frac {m (G)}{m (\Omega)}= \frac{\{G 的度量 \}}{\{\Omega 的度量 \}}
```

### 1.3 条件概率

#### （一）条件概率

::: definition 定义（条件概率）

$A$ 和 $B$ 是试验 $E$ 的两个事件，且 $P(A) > 0$，称 $P(AB)/P(A)$ 为在事件 $A$ 已经发生的条件下，事件 $B$ 发生的**条件概率**，记为 $P(B \mid A)$，即

```math
P(B \mid A) = \frac{P(AB)}{P(A)}
```
:::

由这个定义可知，对于任意两个事件 $A$ 及 $B$，如果 $P(A) > 0$，则可得到概率的**乘法公式**：

```math
P(AB) = P(A) P(B \mid A)
```

条件概率的性质：

- **性质 1（非负性）：** $0 \leq P (A \mid B) \leq 1$ ;

 - **性质 2（规范性）：** $P(\Omega \mid B) = 1$ ;

- **性质 3（可列可加性）：** 对两两互斥的事件列 $A_{1}, A_{2}, \cdots, A_{n}, \cdots$ , 有
  ```math
  P \left(\bigcup_ {i = 1} ^ {\infty} A _ {i} \mid B\right) = \sum_ {i = 1} ^ {\infty} P (A _ {i} \mid B);
  ```

::: definition 定义（完备事件组）

完备事件组（样本空间 $\Omega$ 的划分）：设 $\Omega$ 为某试验 $E$ 的样本空间， $B_{1}, B_{2}, B_{3}, \dots, B_{n}$ 为试验为 $E$ 的一组事件。若

(1) $B_{i}B_{j} = \phi (i\neq j,i,j = 1,2,\dots ,n)$

(2) $\bigcup_{i=1}^{n} B_i = \Omega$ ,

则称事件组 $B_{1}, B_{2}, \cdots, B_{n}$ 为 $\Omega$ 的一个完备事件组（ $B_{1}, B_{2}, \cdots, B_{n}$ 为 $\Omega$ 的一个划分）. 即每次试验中，事件 $B_{1}, B_{2}, \cdots, B_{n}$ 中必有一个且仅有一个发生.
:::

::: theorem 定理 1（全概率公式）

设 $B_{1},B_{2},\cdots,B_{n}$ 为 $\Omega$ 的一个完备事件组，且有 $P(B_{i})>0(i=1,2,\cdots,n)$ ，则对任意事件 A 有

```math
P (A) = \sum_ {i = 1} ^ {n} P (A \mid B _ {i}) P (B _ {i})
```
:::

::: theorem 定理 2（贝叶斯公式）

设 $B_{1}, B_{2}, \cdots, B_{n}$ 为 $\Omega$ 的一个完备事件组，且有 $P(B_{i}) > 0 (i = 1, 2, \cdots, n)$ ，则对任意 $P(A) > 0$ 的事件 $A$ ，有

```math
P (B _ {i} \mid A) = \frac {P (A B _ {i})}{P (A)} = \frac {P (A \mid B _ {i}) P (B _ {i})}{\sum_ {i = 1} ^ {n} P (A \mid B _ {i}) P (B _ {i})}
```
:::

#### （二）事件的独立性

::: definition 定义（独立性）

设 $A$ 与 $B$ 是两事件，如果满足等式

```math
P (A B) = P (A) P (B),
```

称事件 A 与 B 相互独立，简称 A, B 独立.
:::

::: theorem 定理 3

设 $P(B) > 0$ ，则事件 $A, B$ 相互独立的充要条件是

```math
P (A \mid B) = P (A)
```
:::

独立性的性质：

- **性质 1：** 若事件 $A$ 与事件 $B$ 相互独立, 则 $A$ 与 $\overline{B}$ , $\overline{A}$ 与 $B$ , $\overline{A}$ 与 $\overline{B}$ 亦相互独立.

- **性质 2：** 任意事件都与概率为 0 或 1 的事件相互独立.

- **性质 3：** 若 $0 < P(A) < 1, 0 < P(B) < 1$ ，则 $A$ 与 $B$ 独立 $\Rightarrow A$ 与 $B$ 不互斥， $A$ 与 $B$ 互斥 $\Rightarrow A$ 与 $B$ 不独立.

注：若不说明 $0 < P(A) < 1, 0 < P(B) < 1$ ，则 $A$ 与 $B$ 是否独立和 $A$ 与 $B$ 是否互斥无必然联系.

 **三个事件的独立性**：称事件 $A, B, C$ 两两独立，如果

```math
\left\{ \begin{array}{l} P (A B) = P (A) P (B), \\ P (B C) = P (B) P (C), \\ P (A C) = P (A) P (C), \\ P (A B C) = P (A) P (B) P (C). \end{array} \right.
```

则称事件 A, B, C 相互独立.

注：相互独立的随机事件 $A_{1}, A_{2}, \cdots, A_{n}$ 中任何一部分事件的和、差、积、逆运算结果都与另一部分独立.

## 2 随机变量及其分布

### 2.1 随机变量及分布函数

::: definition 定义（随机变量）

设随机试验的样本空间, $X = X(\omega)$ 是定义在样本空间 $\Omega$ 上的实值单值函数, 称 $X = X(\omega)$ 为随机变量. 一般用大写字母 $X, Y, Z, \cdots$ 等表示随机变量, 用小写字母 $x, y, z, \cdots$ 表示随机变量的取值 (实数).
:::

::: definition 定义（分布函数）

设 $X$ 是一个随机变量，对于任意实数 $x$，令

```math
F(x) = P\{ X \leq x \}, \qquad x \in \mathbb{R},
```

称 $F(x)$ 为随机变量 $X$ 的**分布函数**。
:::

分布函数的基本性质：

- **性质 1：** 对于任意实数 $x$，有 $0 \leq F(x) \leq 1$.

- **性质 2：** 对于任意实数 $x_1, x_2\ (x_1 < x_2)$，有
  ```math
  P\{ x_1 < X \leq x_2 \} = F(x_2) - F(x_1).
  ```

- **性质 3：**
  ```math
  F(-\infty) = \lim_{x \to -\infty} F(x) = 0, \qquad F(+\infty) = \lim_{x \to +\infty} F(x) = 1
  ```

- **性质 4：** $F(x)$ 处处右连续，即 $F(x^+) = F(x)$.

- **性质 5：** $F(x)$ 是一个单调不减函数，因为对于任意实数 $x_1, x_2\ (x_1 < x_2)$，都有
  ```math
  F(x_2) - F(x_1) = P\{ x_1 < X \leq x_2 \} \geq 0,
  ```

#### （一）随机变量的函数分布

设 $X$、$Y$ 是随机变量，且存在一元函数 $g(x)$ 使得 $Y = g(X)$，则 $Y$ 是随机变量 $X$ 的函数。考虑两者分布关系：

**离散型随机变量的函数的分布：** 确定随机变量 $Y = g(X)$ 的所有可能取值及相应概率，遇到多个 $X$ 取值造成同一个 $Y$ 值，则将对应概率加和。

```math
P\left\{ Y=k \right\}=P\left\{ g(X)=k \right\}
```

**连续型随机变量的函数的分布：** 设 $X,\ Y$ 为连续型随机变量，其概率密度分别为 $f_X(x),\ f_Y(y)$. 则两者有如下关系：

```math
f_Y(y) = \begin{cases}
\dfrac{\mathrm{d}F_Y(y)}{\mathrm{d}y}, & \text{可导}, \\
0, & \text{不可导}.
\end{cases}
\qquad 或: \qquad
f_Y(y) = \begin{cases}
f_X(h(y))\cdot \left| h'(y) \right|, & \alpha < y < \beta, \\
0, & \text{其他},
\end{cases}
```

如果函数 $g(x)$ 是处处可导的单调函数。其中 $\alpha = \min\{ g(-\infty), g(+\infty) \}$，$\beta = \max\{ g(-\infty), g(+\infty) \}$，$h(y)$ 是 $g(x)$ 的反函数。

::: theorem 定理

设 $X$ 的分布函数 $F(x)$ 严格单增（当 $0 < F(x) < 1$ 时），则 $Y = F(X)$ 服从 $[0,1]$ 上的均匀分布 $U(0,1)$ .
:::

### 2.2 离散型随机变量及其分布律

如果一个随机变量 $X$ 所有可能取到的不相同的值是有限个或可列无限多个，并且以确定的概率取这些不同的值，则称 $X$ 为**离散型随机变量**。

设离散型随机变量 $X$ 所有可能取的值为 $x_k\ (k = 1, 2, \cdots)$，$X$ 取各个可能值的概率，即事件 $\{ X = x_k \}$ 的概率为

```math
P\{ X = x_k \} = p_k, \qquad k = 1, 2, \cdots
```

称上式为离散型随机变量 $X$ 的**概率分布**或**分布律**，由于 $p_k$ 满足以下两个条件：

1. $p_k \geq 0,\ k = 1, 2, \cdots$；
2. $\sum\limits_{k=1}^{\infty} p_k = 1$，

概率分布也可以用如下的表格来表示：

| X   | x₁  | x₂  | ... | xₙ  | ... |
| --- | --- | --- | --- | --- | --- |
| pᵢ  | p₁  | p₂  | ... | pₙ  | ... |

**离散随机变量的分布函数：**

```math
F(x) = P\{ X \leq x \} = \sum_{x_k \leq x} P\{ X = x_k \} = \sum_{x_k \leq x} p_k
```

#### （一）离散型均匀分布

::: definition 定义（离散型均匀分布）

若随机变量 $X$ 的分布律为

```math
P\{ X = x_k \} = \frac{1}{n}, \qquad k = 1, 2, \cdots, n.
```

当 $i \neq j$ 时 $x_i \neq x_j$，则称 $X$ 服从**离散型均匀分布**。
:::

#### （二）(0-1) 分布

::: definition 定义（随机分布）

若随机变量 $X$ 只取 0 与 1 两个值，其概率分布为

```math
P\{ X = x \} = p^x (1 - p)^{1 - x}, \qquad x = 0, 1 \quad (0<p<1).
```

则称 $X$ 服从参数为 $p$ 的 **(0-1) 分布**或**两点分布**。
:::

#### （三）二项分布 $𝐵(𝑛,𝑝)$

> **伯努利（Bernoulli）试验**：只有两个结果 𝐴 和 –––𝐴 的试验称为伯努利试验，在相同条件下将伯努利试验独立重复进行 𝑛 次，则称为 𝑛 重伯努利试验。 𝑛 重伯努利试验中， 𝑛 次试验的结果相互独立，且每次试验中事件 𝐴 发生的概率相同。

在 $n$ 重伯努利试验中，以 $X$ 表示事件 $A$ 发生的次数，所有可能取值为 $0, 1, 2, \cdots, n$，设 $P(A) = p\ (0 < p < 1)$。

::: definition 定义（二项分布）

若随机变量 $X$ 的分布律为

```math
P\{ X = k \} = C_n^k p^k (1 - p)^{n - k}, \qquad k = 0, 1, 2, \cdots, n,
```

其中 $0 < p < 1$，则称 $X$ 服从参数为 $n, p$ 的**二项分布（Binomial Distribution）**，记作 $X \sim B(n, p)$.
:::

> 特别地，当 $n = 1$ 时，二项分布 $B(1, p)$ 就是 (0-1) 分布。

二项分布的**最可能取值**为

```math
k_0 = \begin{cases}
(n + 1)p \text{ 与 } (n + 1)p - 1, & \text{当 } (n + 1)p \text{ 是整数时}, \\
[(n + 1)p], & \text{当 } (n + 1)p \text{ 不是整数时}.
\end{cases}
```

> 对于任意 $j$，若 $P\{ X = k \} \geq P\{ X = j \}$，则称 $k$ 为最可能出现的次数。记 $p_k = P\{ X = k \} = C_n^k p^k (1 - p)^{n - k}$，考虑
> 
> ```math
> \delta = \frac{p_k}{p_{k-1}} = \frac{(n - k + 1)p}{k(1 - p)} = 1 + \frac{(n + 1)p - k}{k(1 - p)} \geq 1
> ```
> 
> 则 $k \leq (n + 1)p$.

#### （四）几何分布 $𝐺(𝑝)$

假设试验只有两个可能的对立结果 $A$ 和 $\overline{A}$，且 $P(A) = p,\ P(\overline{A}) = 1 - p$，将试验独立重复地进行下去，直到 $A$ 发生为止，以 $X$ 表示试验进行的次数，这样得到的分布结果就是几何分布。

::: definition 定义（几何分布）

若随机变量 $X$ 的分布律为

```math
P\{ X = k \} = (1 - p)^{k - 1} p, \qquad k = 1, 2, \cdots,
```

其中 $0 < p < 1$，则称随机变量 $X$ 服从**几何分布**，记作 $X \sim G(p)$.
:::

**几何分布的无记忆性：** 设 $X \sim G(p)$，$n, m$ 为任意的两个自然数，则

```math
P\{ X > n + m \mid X > n \} = P\{ X > m \}
```

#### （五）泊松分布 $𝑃(𝜆)$

::: definition 定义（泊松分布）

如果随机变量 $X$ 的所有可能取值为 $0, 1, 2, \cdots$，并且

```math
P\{ X = k \} = \frac{\lambda^k \mathrm{e}^{-\lambda}}{k!}, \qquad k = 0, 1, 2, \cdots,
```

其中 $\lambda > 0$ 是常数，则称随机变量 $X$ 服从参数为 $\lambda$ 的**泊松（Poisson）分布**，记作 $X \sim P(\lambda)$ 或 $\pi(\lambda)$.
:::

**泊松定理：** 设 $\lambda > 0$ 是常数，$n$ 为任意正整数，$n p_n = \lambda$，则对任一固定的非负整数 $k$，有

```math
C_n^k p^k (1 - p)^{n - k} \approx \frac{\lambda^k \mathrm{e}^{-\lambda}}{k!}, \qquad \lambda = np
```

泊松定理表明，当 $n$ 很大 $(n \geq 20)$、$p$ 很小 $(p \leq 0.05)$ 时，二项分布 $B(n, p)$ 近似服从参数为 $\lambda = np$ 的泊松分布 $P(\lambda)$，二项分布 $B(n, p)$ 用泊松分布 $P(np)$ 作近似效果较好。

#### （六）超几何分布 $𝐻(𝑛,𝑀,𝑁)$

::: definition 定义（超几何分布）

若随机变量 $X$ 的分布律为

```math
P \left\{X = k \right\} = \frac {C _ {M} ^ {k} C _ {N - M} ^ {n - k}}{C _ {N} ^ {n}}, \quad k = \max \left\{0, n - N + M \right\}, \dots , \min \left\{n, M \right\}
```

其中 $M, N, n$ 都是正整数，则称 $X$ 服从参数为 $M, N, n$ 的超几何分布，记作 $X \sim H(n, M, N)$ .
:::

> 注：超几何分布的背景——设 $N$ 件产品中有 $M$ 件次品，从中无放回取 $n$ 次，则取到次品数 $X$ 服从超几何分布 $H(n, M, N)$ .

当 $n$ 和 $\dfrac{M}{N}$ 固定， $N \to \infty$ 时， $X$ 近似服从二项分布 $X \sim B\left(n, \frac{M}{N}\right)$ .

### 2.3 连续型随机变量及其分布律

对于随机变量 $X$ 的分布函数 $F(x)$，如果存在非负函数 $f(x)$，使得对任意的 $x$，都有

```math
F(x) = \int_{-\infty}^{x} f(t) \mathrm{d}t,
```

则称随机变量 $X$ 是**连续型随机变量**，其中函数 $f(x)$ 叫作 $X$ 的**概率密度函数**，简称为**概率密度**，记作 $X \sim f(x)$.

由定义可知，连续型随机变量的分布函数处处连续。

概率密度的性质：

- **性质 1：** $f(x) \geq 0$.

- **性质 2：** $\displaystyle\int_{-\infty}^{+\infty} f(x) \mathrm{d}x = 1$.

- **性质 3：** 对于任意实数 $a, b\ (a < b)$，有

```math
P\{ a < X \leq b \} = F(b) - F(a) = \int_{a}^{b} f(x) \mathrm{d}x.
```

- **性质 4：** 如果 $f(x)$ 在点 $x$ 处连续，则有

```math
F'(x) = f(x).
```

- **性质 5：** 对任意实数 $a$，$P\{ X = a \} = 0$. 即**连续型随机变量取任意指定实数的概率均为零**，因此有

```math
P\{ x_1 < X < x_2 \} = P\{ x_1 \leq X \leq x_2 \} = \int_{x_ 1}^{x_ 2} f(x) \mathrm{d}x
```

> 几何意义： 概率密度曲线总是位于 $x$ 轴上方，并且介于它和 $x$ 轴之间的面积等于 1；随机变量落在区间 $(a, b]$ 的概率 $P\{ a < X \leq b \}$ 等于区间 $(a, b]$ 上曲线 $y = f(x)$ 之下的曲边梯形的面积。

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261103-134640.png" alt="image.png" loading="lazy" /></figure>

#### （一）均匀分布 $𝑈(𝑎,𝑏)$

::: definition 定义（均匀分布）

连续型随机变量 $X$ 的概率密度和分布函数为

```math
f (x) = \left\{ \begin{array}{l l} { \dfrac {1}{b - a},} & {\quad a <   x <   b,} \\ {0,} & {\quad \text {其他},} \end{array} \right.\quad F(x)=\begin{cases}
0, & x \leq  a, \\ \dfrac {x - a}{b - a}, & a \leq x <   b, \\ 1, & x \geq b.

\end{cases}
```

则称 $X$ 在区间 $(a, b)$ 上服从均匀分布，记为 $X \sim U(a, b)$ .
:::

服从均匀分布的随机变量 $X$ 取值在区间 $(a,b)$ 上的概率处处相等，也有如下性质：

```math
P\{ x_1 < X < x_2 \} = \int_{x_ 1}^{x_ 2} f(x) \mathrm{d}x = \int_{x_ 1}^{x_ 2} \frac{1}{b - a} \mathrm{d}x = \frac{x_2 - x_1}{b - a}.\qquad (\forall x_{1},x_{2}\in [a,b],\ x_{1}<x_{2})
```

即 $X$ 取值落在 $(a, b)$ 内任一子区间 $(x_1, x_2)$ 内的概率，只依赖于子区间的长度 $x_2 - x_1$，与子区间位置无关。

#### （二）指数分布 $𝐸(𝜆)$

::: definition 定义（指数分布）

连续型随机变量 $X$ 的概率密度和分布函数为

```math
f (x) = \left\{ \begin{array}{c c} \lambda e ^ {- \lambda x}, & x > 0, \\ 0, & x \leq 0, \end{array} \right. \quad F (x) = \left\{ \begin{array}{c c} 1 - e ^ {- \lambda x}, & \quad x \geq 0, \\ 0, & \quad x <   0. \end{array} \right.
```

其中 $\lambda > 0$ 为常数，则称 $X$ 服从参数为 $\lambda$ 的指数分布，记为 $X \sim E(\lambda)$ .
:::

指数分布具有无记忆性，即 $P \{X > s + t \mid X > s \} = P \{X > t \}$. 证明：

```math
P \{X > s + t \mid X > s \} =\frac{P\{X>s+t\}}{P\left\{ X>s \right\} }=\frac{e^{-\lambda (s+t)}}{e^{-\lambda s}}=e^{-\lambda t}= P \{X > t \}
```

#### （三）正态分布 $𝑁(𝜇,𝜎²)$ 

::: definition 定义（正态分布）

连续型随机变量 $X$ 的概率密度和分布函数为

```math
f (x) = \frac {1}{\sqrt {2 \pi} \sigma} e ^ {\displaystyle- \frac {(x - \mu) ^ {2}}{2 \sigma^ {2}}}, x\in \mathbb{R} \qquad F(x)=\frac{1}{\sqrt{ 2\pi }\sigma}\int_{-\infty}^{x}e ^ {\displaystyle- \frac {(t - \mu) ^ {2}}{2 \sigma^ {2}}}dt, x\in \mathbb{R}
```

其中 $\mu, \sigma (\sigma > 0)$ 为常数，则称 $X$ 服从参数为 $\mu, \sigma$ 的正态（Normal）分布或高斯（Gauss）分布，记为 $X \sim N(\mu, \sigma^2)$ .
:::

关于一维正态分布的具体知识，参见[下文](#_2-4-%E4%B8%80%E7%BB%B4%E6%AD%A3%E6%80%81%E5%88%86%E5%B8%83)
### 2.4 一维正态分布 $𝑁(𝜇,𝜎²)$

::: definition 定义（正态分布）

连续型随机变量 $X$ 的概率密度和分布函数为

```math
f (x) = \frac {1}{\sqrt {2 \pi} \sigma} e ^ {\displaystyle- \frac {(x - \mu) ^ {2}}{2 \sigma^ {2}}}, x\in \mathbb{R} \qquad F(x)=\frac{1}{\sqrt{ 2\pi }\sigma}\int_{-\infty}^{x}e ^ {\displaystyle- \frac {(t - \mu) ^ {2}}{2 \sigma^ {2}}}dt, x\in \mathbb{R}
```

其中 $\mu, \sigma (\sigma > 0)$ 为常数，则称 $X$ 服从参数为 $\mu, \sigma$ 的正态（Normal）分布或高斯（Gauss）分布，记为 $X \sim N(\mu, \sigma^2)$ .
:::

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261105-161509.png" alt="image.png" loading="lazy" /></figure>

■ 正态分布图形的性质：

1) 曲线关于 $x = \mu$ 对称， $\max\left\{ f(x) \right\} =f(\mu)= \dfrac{1}{\sqrt{2\pi}\sigma}$ ;

2) 曲线以 $Ox$ 轴为水平渐近线，在横坐标 $x = \mu \pm \sigma$ 处有拐点.

■ 正态分布的常用结论：若 $X \sim N(\mu, \sigma^2)$ ，则

1) $P\{X > \mu \} = P\{X < \mu \} = \frac{1}{2}$

2) 正态随机变量的一次函数仍服从正态分布 ：$Y = aX + b \sim N(a\mu + b, \ a ^2\sigma^ 2), a \neq 0$

3) $3\sigma$ 原理:

```math
\begin{array}{l} P \left\{\mu - \sigma \leq X \leq \mu + \sigma \right\} = 0. 6 8 2 7 \\ P \left\{\mu - 2 \sigma \leq X \leq \mu + 2 \sigma \right\} = 0. 9 5 4 5 \\ P \left\{\mu - 3 \sigma \leq X \leq \mu + 3 \sigma \right\} = 0. 9 9 7 3 \end{array}
```

#### （一）标准正态分布 $𝑁(0,1)$

::: definition 定义（标准正态分布）

当 $\mu = 0, \sigma = 1$ 时, 称 $X$ 服从标准正态分布, 记为 $X \sim N(0,1)$ , 其概率密度为
```math
\varphi(x) = \frac{1}{\sqrt{2\pi}} e^{-\frac{x^ 2}{2}}, -\infty < x < +\infty
```
分布函数用 $\Phi(x)$ 表示.
:::

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261104-203552.png" alt="image.png" loading="lazy" /></figure>

正态分布的标准化：若 $X \sim N(\mu, \sigma^2)$ ，则 $Z = \dfrac{X - \mu}{\sigma} \sim N(0, 1)$ . 于是有

```math
F (x) = P \{X \leq x \} = P \left\{\frac {X - \mu}{\sigma} \leq \frac {x - \mu}{\sigma} \right\} = \Phi \left(\frac {x - \mu}{\sigma}\right)
```

```math
\quad P \{a <   X \leq b \} = P \left\{\frac {a - \mu}{\sigma} <   \frac {X - \mu}{\sigma} \leq \frac {b - \mu}{\sigma} \right\} = \Phi \left(\frac {b - \mu}{\sigma}\right) - \Phi \left(\frac {a - \mu}{\sigma}\right)
```

>  正态分布标准化证明：设 $X \sim N(\mu, \sigma^2)$ ， $Z = \dfrac{X - \mu}{\sigma}$ ，则
> 
> ```math
> \begin{array}{r l} F _ {Z} (z) & = \displaystyle P \left\{Z \leq z \right\} = P \left\{\frac {X - \mu}{\sigma} \leq z \right\} = P \left\{X \leq \sigma z + \mu \right\} \\ & = \displaystyle\frac {1}{\sqrt {2 \pi} \sigma} \int_ {- \infty} ^ {\sigma z + \mu} e ^ {- \frac {(x - \mu) ^ {2}}{2 \sigma^ {2}}} d x = \frac {1}{\sqrt {2 \pi}} \int_ {- \infty} ^ {z} e ^ {- \frac {t ^ {2}}{2}} d t = \Phi (z) \end{array}
> ```

#### （二）标准正态分布上的 𝛼 分位点

::: definition 定义（标准正态分布上的 $\alpha$ 分位点）

设 $X \sim N(0, 1)$. 对于给定的 $\alpha\ (0 < \alpha < 1)$，如果 $u_{\alpha}$ 满足条件

```math
P\{ X \geq u_{\alpha} \} = \int_{u_{\alpha}}^{+\infty} \frac{1}{\sqrt{2\pi}} \mathrm{e}^{-\frac{x^ 2}{2}} \mathrm{d}x = \alpha,
```

则称点 $u_{\alpha}$ 为标准正态分布的**上 $\alpha$ 分位点**。
:::

<figure class="obsidian-image obsidian-image--center" style="max-width: 400px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261104-203848.png" alt="image.png" loading="lazy" /></figure>

> $\Phi(u_{\alpha}) = 1 - \alpha$，$-u_{\alpha} = u_{1-\alpha}$.

常用数据：$u_{0.05} = 1.645$，$u_{0.025} = 1.96$.

## 3 多维随机变量及其分布

::: definition 定义（多维随机变量）

将随机试验 E 的样本空间 $\Omega=\left\{\omega\right\}$ 上的 n 个随机变量 $X_{1}(\omega), X_{2}(\omega), \cdots, X_{n}(\omega)$ 作为一个整体，构成一个 n 维向量 $(X_{1}, X_{2}, \cdots, X_{n})$ ，称为 n 维随机变量。将 $(X_{1}, X_{2}, \cdots, X_{n})$ 看作 $R^{n}$ 空间上的随机点坐标。
:::

### 3.1 二维随机变量及其分布函数

::: definition 定义（二维随机变量）

设 $X = X(\omega), Y = Y(\omega)$ 是定义在样本空间 $\Omega = \{\omega\}$ 上的两个随机变量, 则称向量 $(X, Y)$ 为二维随机变量 (或随机向量)
:::

::: definition 定义（联合分布函数）

设 $(X, Y)$ 是二维随机变量，对于任意实数 $x, y$ ，二元函数

```math
F (x, y) = P \{X \leq x, Y \leq y \}
```

称为二维随机变量 $(X, Y)$ 的分布函数，或称为随机变量 $X$ 和 $Y$ 的联合分布函数，它表示随机事件 $\{X \leq x\}$ 与 $\{Y \leq y\}$ 同时发生的概率.
:::

>  几何意义：将二维随机变量 $(X,Y)$ 看成是平面上随机点的坐标，那么，分布函数 $F(x,y)$ 在点 $(x,y)$ 处的函数值就是随机点 $(X,Y)$ 落在为顶点而位于直线 $X = x$ 的左侧和直线 $Y = y$ 的下方的无穷矩形域内的概率.

<figure class="obsidian-image obsidian-image--center" style="max-width: 300px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261105-164732.png" alt="image.png" loading="lazy" /></figure>

联合分布函数 $F(x,y)$ 的性质：

- 性质 1：$0 \leq F(x,y) \leq 1$，且
  ```math
  \begin{matrix}F(-\infty, -\infty) = \displaystyle\lim_{\substack{x \to -\infty \\ y \to -\infty}} F(x, y) = 0, & F(x,-\infty)=\displaystyle\lim_{ y \to -\infty }(x,y)=0\ (\forall x\in \mathbb{R}), \\F(+\infty, +\infty) = \displaystyle\lim_{\substack{x \to +\infty \\ y \to +\infty}} F(x, y) = 1, &  F(-\infty,y)=\displaystyle\lim_{ x \to -\infty }(x,y)=0\ (\forall y\in \mathbb{R}) .\end{matrix}
  ```

- 性质 2：$F(x,y)$ 对于每个变量是单不减函数.

- 性质 3：$F(x,y)$ 关于 $x,\ y$ 右连续，即 $F(x^{+},y)=F(x,y^{+})=F(x,y)$

- 性质 4：随机点 $(X,Y)$ 落在矩形区域 $D = \{(x,y) | x_1 < X \leq x_2, y_1 < Y \leq y_2\}$ 内的概率为
  ```math
  P\{x_1 < X \leq x_2, y_1 < Y \leq y_2\} = F(x_2, y_2) - F(x_1, y_2) - F(x_2, y_1) + F(x_1, y_1)
  ```

#### （一）边缘分布

::: definition 定义（边缘分布函数）

设二维随机变量 $(X, Y)$ 的分布函数为 $F(x, y)$，记随机变量 $X$ 的分布函数为 $F_X(x)$，随机变量 $Y$ 的分布函数为 $F_Y(y)$，分别称为二维随机变量 $(X, Y)$ 关于 $X$ 和关于 $Y$ 的**边缘分布函数**。

我们有

```math
\begin{aligned}
F_X(x) &= P\{X \leq x\} = \lim_{y \to +\infty} F(x, y) = F(x, +\infty), && x \in \mathbb{R}, \\
F_Y(y) &= P\{Y \leq y\} = \lim_{x \to +\infty} F(x, y) = F(+\infty, y), && y \in \mathbb{R}.
\end{aligned}
```

二维随机变量 $(X, Y)$ 的边缘分布函数完全由联合分布函数 $F(x, y)$ 确定；但是，一般地，由边缘分布函数不能确定联合分布函数。
:::

#### （二）二维随机变量的独立性

::: definition 定义（二维随机变量的独立性）

设二维随机变量 $(X, Y)$ ，如果对于任意实数 $x, y$，都有

```math
F(x, y) = F_X(x) F_Y(y),
```

则称随机变量 $X$ 与 $Y$ 是**相互独立**的。
:::

> $X$ 与 $Y$ 相互独立，就是 $\forall x, y \in \mathbb{R}$，两事件 $\{X \leq x\}$ 和 $\{Y \leq y\}$ 相互独立。
>
> 若 $X$ 与 $Y$ 相互独立，对任意连续函数 $h, g$，则 $h(X)$ 与 $g(Y)$ 也相互独立。

推广：设 $X_{1}, X_{2}, \cdots, X_{n}$ 为 $n$ 个随机变量，如果对于任意实数 $x_{1}, x_{2}, \cdots, x_{n}$ ，有

```math
F (x _ {1}, x _ {2}, \dots , x _ {n}) = F _ {X _ {1}} (x _ {1}) F _ {X _ {2}} (x _ {2}) \dots F _ {X _ {n}} (x _ {n})
```

则称 $X_{1}, X_{2}, \cdots, X_{n}$ 相互独立.

性质：设 $X_{1}, X_{2}, \cdots, X_{n}$ 相互独立，且 $g_{1}(x), g_{2}(x), \cdots, g_{n}(x)$ 均为连续函数，则 $g_{1}(X_{1}), g_{2}(X_{2}), \cdots, g_{n}(X_{n})$ 也相互独立.

### 3.2 二维离散型随机变量及其分布

::: definition 定义（二维离散型随机变量）

如果二维随机变量 $(X, Y)$ 可能取的值为有限对或可列无限多对, 则称 $(X, Y)$ 为二维离散型随机变量. 显然, $(X, Y)$ 为二维离散型随机变量, 当且仅当 $X$ 和 $Y$ 均为离散型随机变量.
:::

设二维离散型随机变量 $(X,Y)$ 所有可能的取值为 $(x_{i},y_{j}),i,j=1,2,\cdots$ 

::: definition 定义（联合分布律）

对于上述随机变量 $(X,Y)$ ，称下式为二维随机变量 $(X,Y)$ 的分布律或 $X$ 和 $Y$ 的联合分布律. 
```math
P(X=x_{i},Y=y_{j})=p_{ij}, i,j=1,2,\cdots
```

由概率定义有： $p_{ij} \geq 0$ ， $\displaystyle\sum_{i=1}^{+\infty}\sum_{j=1}^{+\infty}p_{ij}=1$ .
:::

我们也能用表格来表示 X 和 Y 的联合概率分布，如下表所示.

| $Y\textbackslash X$ | $x_1$    | $x_2$    | $\cdots$ | $x_i$    | $\cdots$ |
| ------------------- | -------- | -------- | -------- | -------- | -------- |
| $y_1$               | $p_{11}$ | $p_{21}$ | $\cdots$ | $p_{i 1}$ | $\cdots$ |
| $y_2$               | $p_{12}$ | $p_{22}$ | $\cdots$ | $p_{i 2}$ | $\cdots$ |
| $\vdots$            | $\vdots$ | $\vdots$ |          | $\vdots$ |          |
| $y_j$               | $p_{1 j}$ | $p_{2 j}$ | $\cdots$ | $p_{ij}$ | $\cdots$ |
| $\vdots$            | $\vdots$ | $\vdots$ |          | $\vdots$ |          |

::: definition 定义（联合分布函数）

离散型随机变量 $(X,Y)$ 的联合分布函数

```math
F (x, y) = P \{X \leq x, Y \leq y \} = \sum_ {x _ {i} \leq x} \sum_ {y _ {j} \leq y} p _ {i j}
```

即对一切满足不等式 $x_{i} \leq x, y_{j} \leq y$ 的 $p_{ij}$ 求和.
:::

#### （一）边缘分布

::: definition 定义（边缘分布律）

设 $(X, Y)$ 是二维离散型随机变量，设其概率分布为

```math
P \left\{X = x _ {i}, Y = y _ {j} \right\} = p _ {; j}, i, j = 1, 2, \dots .
```

则 $X$ 的边缘分布律为：

```math
P \left\{X = x _ {i} \right\} =  \sum_ {j = 1} ^ {\infty} P \left\{X = x _ {i}, Y = y _ {j} \right\} = \sum_ {j = 1} ^ {\infty} p _ {i j} = p _ {i \cdot}, i = 1, 2, \dots .
```

$X$ 的边缘分布函数为： $\displaystyle F_{X}(x) = P\{X\leq x\} = \sum_{x_{i}\leq x}P\{X\leq x_{i}\} = \sum_{x_{i}\leq x}p_{i\cdot}$

同理， $Y$ 的边缘分布律为：

```math
P \left\{Y = y _ {j} \right\} =  \sum_ {i = 1} ^ {\infty} P \left\{X = x _ {i}, Y = y _ {j} \right\} = \sum_ {i = 1} ^ {\infty} p _ {. j} = p _ {. j}, j = 1, 2, \dots .
```

X 的边缘分布函数为： $\displaystyle F_{Y}(x)=P\left\{Y\leq y\right\}=\sum_{y_{j}\leq y}P\left\{Y=y_{j}\right\}=\sum_{y_{j}\leq y}p_{\cdot j}$
:::

#### （二）条件分布

::: definition 定义（条件分布律）

定义设 $(X,Y)$ 是二维离散型随机变量，对于固定的 $j$ ，若 $P\{Y = y_j\} >0$

```math
P \{X = x _ {i} \mid Y = y _ {j} \} = \frac {P \{X = x _ {i} , Y = y _ {j} \}}{P \{Y = y _ {j} \}} = \frac {p _ {\cdot j}}{p _ {\cdot j}}, i = 1, 2, \dots
```

为在 $Y = y_{j}$ 条件下随机变量 $X$ 的条件分布律.

同样，对于固定的 $i$ 。若 $P\{X = x_i\} > 0$ 。则称

```math
P \{Y = y _ {j} \mid X = x _ {i} \} = \frac {P \{X = x _ {i} , Y = y _ {j} \}}{P \{X = x _ {i} \}} = \frac {p _ {i j}}{p _ {i}}, j = 1, 2, \dots
```

为在 $X = x_{i}$ 条件下随机变量 $Y$ 的条件分布律.
:::

::: definition 定义（独立性）

对于二维离散型随机变量 $(X,Y)$ ，则 $X$ 与 $Y$ 相互独立的充要条件是：

```math
P \left\{X = x _ {i}, Y = y _ {j} \right\} = P \left\{X = x _ {i} \right\} \cdot P \left\{Y = y _ {j} \right\}, i, j = 1, 2, \dots .
```

即 $p_{ij} = p_i\cdot p_j$ ， $(i,j = 1,2,\ldots)$
:::

### 3.3 二维连续型随机变量及其分布

::: definition 定义（二维连续型随机变量）

设二维随机变量 $(X, Y)$ 的分布函数为 $F(x, y)$ , 如果存在非负可积的二元函数 $f(x, y)$ , 使得对任意实数 $x, y$ , 有

```math
F (x, y) = P \left\{X \leq x, Y \leq y \right\} = \int_ {- \infty} ^ {x} \int_ {- \infty} ^ {y} f (u, v) d u d v,
```

则称 $(X,Y)$ 为二维连续型随机变量，函数 $f(x,y)$ 为二维随机变量 $(X,Y)$ 的概率密度或称为随机变量 $X$ 和 $Y$ 的联合密度函数.
:::

概率密度 $f(x, y)$ 具有下列性质：

- **性质 1：** $f(x, y) \geq 0$。

- **性质 2：**
  ```math
  \int_{-\infty}^{+\infty} \int_{-\infty}^{+\infty} f(x, y)\,\mathrm{d}x\,\mathrm{d}y = 1.
  ```

- **性质 3：** 如果 $f(x, y)$ 在点 $(x, y)$ 处连续，则
  ```math
  f(x, y) = \frac{\partial^2 F(x, y)}{\partial x\,\partial y}.
  ```

- **性质 4：** 设 $G$ 是 $xOy$ 平面上的一个区域，则点 $(X, Y)$ 落在 $G$ 内的概率为
  ```math
  P\{(X, Y) \in G\} = \iint_G f(x, y)\,\mathrm{d}x\,\mathrm{d}y.
  ```

> 几何意义： $z = f(x, y)$ 表示空间 $Oxyz$ 中的一张曲面，随机点 $(X, Y)$ 落在区域 $G$ 内的概率 $P\{(X, Y) \in G\}$ 等于以 $G$ 为底、以曲面 $z = f(x, y)$ 为顶的曲顶柱体的体积。

<figure class="obsidian-image obsidian-image--center" style="max-width: 300px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261105-201711.png" alt="image.png" loading="lazy" /></figure>

#### （一）边缘分布

::: definition 定义（边缘分布律）

设 $(X, Y)$ 是二维连续型随机变量，它的概率密度函数为 $f(x, y)$ ，则由 $X$ 的边缘分布函数 $\displaystyle F_{X}(x) = F(x, +\infty) = \int_{-\infty}^{x}\left[\int_{-\infty}^{+\infty}f(x, y)dy\right]dx$ ，其密度函数为

```math
f _ {X} (x) = F _ {X} ^ {\prime} (x) = \int_ {- \infty} ^ {+ \infty} f (x, y) d y
```

同理， $Y$ 的边缘分布函数为 $\displaystyle F_{Y}(y) = F(+\infty ,y) = \int_{-\infty}^{y}\left[\int_{-\infty}^{+\infty}f(x,y)dx\right]dy$ ，其密度函数为
```math
f_{Y}(y) = F_{Y}^{\prime}(y) = \int_{-\infty}^{+\infty}f(x,y)dx
```
分别称 $f_{X}(x)$ 和 $f_{Y}(y)$ 为 $(X,Y)$ 关于 $X$ 和 $Y$ 的边缘概率密度.
:::

#### （二）条件分布

::: definition 定义（条件分布律）

设二维随机变量 $(X,Y)$ 的概率密度为 $f(x,y)$ . 若对于固定的 $y, f_{Y}(y) > 0$ , 则称

```math
f _ {X \mid Y} (x \mid y) = \frac {f (x , y)}{f _ {Y} (y)}
```

为在 $Y = y$ 的条件下 $X$ 的条件概率密度. 

若对于固定的 $x, f_{X}(x) > 0$ ，则称

```math
f _ {Y \mid X} (y | x) = \frac {f (x , y)}{f _ {X} (x)}
```

为在 X = x 的条件下 Y 的条件概率密度.
:::

::: definition 定义（独立性）

对于二维连续型随机变量 $(X, Y)$ ，则 $X$ 与 $Y$ 相互独立的充要条件是

```math
f (x, y) = f _ {X} (x) \cdot f _ {Y} (y),\quad \forall(x,y)\in \mathbb{R}^{2}
```
:::

### 3.4 二维均匀分布与正态分布

#### （一）二维均匀分布

::: definition 定义（二维均匀分布）

设 $D$ 是 $xOy$ 面上的有界区域，其面积为 $A$. 如果二维随机变量 $(X, Y)$ 具有概率密度

```math
f(x, y) = \begin{cases} \dfrac{1}{A}, & (x, y) \in D, \\ 0, & else, \end{cases}
```

则称 $(X, Y)$ 在区域 $D$ 上服从**均匀分布**。
:::

 若 $(X, Y)$ 在 $D$ 上服从二维均匀分布，则对 $D$ 内的任意子区域 $G$ ，有
```math
P \left\{(X, Y) \in G \right\} = \frac {S _ {G}}{S _ {D}}
```
其中， $S_{G}, S_{D}$ 分别表示区域 G 和 D 的面积（几何概型背景）.

#### （二）二维正态分布

::: definition 定义（二维正态分布）

若二维随机变量 $(X, Y)$ 的概率密度为

```math
f (x, y) = \frac {1}{2 \pi \sigma_ {1} \sigma_ {2} \sqrt {1 - \rho^ {2}}} \exp \left\{- \frac {1}{2 \left(1 - \rho^ {2}\right)} \cdot \left[ \frac {\left(x - \mu_ {1}\right) ^ {2}}{\sigma_ {1} ^ {2}} - 2 \rho \frac {x - \mu_ {1}}{\sigma_ {1}} \cdot \frac {y - \mu_ {2}}{\sigma_ {2}} + \frac {\left(y - \mu_ {2}\right) ^ {2}}{\sigma_ {2} ^ {2}} \right] \right\}
```

$(x, y) \in R^{2}$ , 其中参数 $\mu_{1}, \mu_{2}, \sigma_{1}, \sigma_{2}, \rho$ 均为常数, 且 $\sigma_{1} > 0, \sigma_{2} > 0, |\rho| < 1$ , 

则称 $(X, Y)$ 服从参数为 $\mu_{1}, \mu_{2}, \sigma_{1}, \sigma_{2}$ 和 $\rho$ 的二维正态分布,  记作 $(X, Y) \sim N(\mu_{1}, \mu_{2}; \sigma_{1}^{2}, \sigma_{2}^{2}; \rho)$
:::

<figure class="obsidian-image obsidian-image--center" style="max-width: 400px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261105-222208.png" alt="image.png" loading="lazy" /></figure>

二维正态分布的性质：

- **性质 1：** 二维正态分布的边缘分布是一维正态分布，即 $X \sim N(\mu_{1}, \sigma_{1}^{2}), Y \sim N(\mu_{2}, \sigma_{2}^{2})$ ;

- **性质 2：** 相关系数 $\displaystyle \rho=\frac{Cov(X,Y)}{\sigma_{1}\sigma_{2}}=\frac{E[(X-\mu_{1})(Y-\mu_{2})]}{\sigma_{1}\sigma_{2}}.$ 当且仅当 $\rho=0$ 时，$X$ 与 $Y$ 相互独立，且
  ```math
  \begin{align}
  f(x,y)=&\frac{1}{2\pi \sigma_{1}\sigma_{2}}\exp \left[ \frac{(x-\mu_{1})^{2}}{2\sigma_{1}^{2}}+ \frac{(y-\mu_{2})^{2}}{2\sigma_{2}^{2}}\right]  \\
  =&\frac{1}{\sqrt{ 2\pi } \sigma_{1}}\exp \left[ \frac{(x-\mu_{1})^{2}}{2\sigma_{1}^{2}}\right]\cdot\frac{1}{\sqrt{ 2\pi } \sigma_{2}}\exp \left[\frac{(y-\mu_{2})^{2}}{2\sigma_{2}^{2}}\right]=f_{X}(x)\cdot f_{Y}(y)
  \end{align}
  ```

> $\rho=\pm 1$ 则代表 $X$ 和 $Y$ 之间存在完全的线性函数关系（即 $Y\equiv aX+b$）此时二维正态分布会“退化”并坍缩到一条直线上。

- **性质 3：** $X$ 与 $Y$ 的非零线性组合 $aX + bY$ 仍服从正态分布，且
  ```math
  a X + b Y \sim N \big(a \mu_ {1} + b \mu_ {2},\ (a \sigma_ {1}) ^ {2} + (b  \sigma_ {2} )^ {2} + 2\rho (a\sigma_{1})(b \sigma_{2})\big).
  ```

- **性质 4：** $(aX+bY,cX+dY)$ 也服从二维正态分布，只要 $\begin{vmatrix}a & b \\ c & d\end{vmatrix}\neq 0$ （否则 $\dfrac{aX+bY}{cX+dY}\equiv \mathbb{C}$）.

> 扩展：有限个相互独立且均服从正态分布的随机变量, 其任何非零线性组合均服从正态分布. 即如果随机变量 $X_{i} \sim N(\mu_{i}, \sigma_{i}^{2}) (i = 1, 2 \cdots n)$ , 且 $X_{1}, X_{2}, \cdots X_{n}$ 相互独立, 常数 $a_{1}, a_{2}, \cdots a_{n}$ 不全为零, 则有
> 
> ```math
> \sum_ {i = 1} ^ {n} a _ {i} X _ {i} \sim N \left(\sum_ {i = 1} ^ {n} a _ {i} \mu_ {i}, \sum_ {i = 1} ^ {n} a _ {i} ^ {2} \sigma_ {i} ^ {2}\right)
> ```

**条件期望**：设二维正态分布  $(X,Y)\sim N_{2}(\mu_{1},\mu_{2},\sigma_{1}^{2},\sigma_{2}^{2},\rho)$，对于给定的 $X=x$，有

```math
\big(Y\mid X=x\big)\sim N\left(\mu_{2}+\rho{\frac{\sigma_{2}}{\sigma_{1}}}(x-\mu_{1}),\,\sigma_{2}^{2}(1-\rho^{2})\right)
```
> 二维正态分布的矩阵表示：
> ```math
> \boldsymbol{x} \sim N _ { 2 } ( { \boldsymbol { \mu } } , \Sigma ).
> ```
> 其中随机变量 $\displaystyle \boldsymbol{x}=\left( \begin{matrix} X\\ Y\end{matrix} \right)$，均值向量 $\displaystyle{\boldsymbol{\mu}}={\binom{\mu_{1}}{\mu_{2}}}$，协方差矩阵 $\Sigma=\left[ \begin{matrix}\sigma_{1}^{2}&\rho \sigma_{1}\sigma_{2}\\ \rho \sigma_{1}\sigma_{2}&\sigma_{2}^{2}\end{matrix} \right]$. 概率密度为
> 
> ```math
> f({\boldsymbol{x}})={\frac{1}{2\pi{ \sqrt { | {  { \Sigma } } | } }}}\exp\left[-{\frac{1}{2}}({\boldsymbol{x}}-{\boldsymbol{\mu}})^{T} {{\Sigma}} ^{-1}({\boldsymbol{x}}-{\boldsymbol{\mu}})\right]
> ```

### 3.5 二维随机变量函数 $Z=g(X,Y)$ 的分布

设 $(X, Y)$ 为二维随机变量， $g(X, Y)$ 为二元函数，则一维随机变量 $Z = g(X, Y)$ 是二维随机变量 $(X, Y)$ 的函数。

**常见具有可加性的分布**

1. 二项分布：设 $X_{1}, X_{2}, \cdots, X_{k}$ 是相互独立的随机变量，且 $X_{i} \sim B(n_{i}, p) (i = 1, 2, \ldots, k)$ ，则
   ```math
   X_{1} + X_{2} + \cdots + X_{k} \sim B(n_{1} + n_{2} + \cdots + n_{k}, p)
   ```

2. 泊松分布: 设 $X_{1}, X_{2}, \cdots, X_{k}$ 是相互独立的随机变量, 且 $X_{i} \sim P(\lambda_{i}) (i = 1, 2, \ldots, k)$ , 则
   ```math
   X_{1} + X_{2} + \cdots + X_{k} \sim P(\lambda_{1} + \lambda_{2} + \cdots + \lambda_{k})
   ```

3. 正态分布：设 $X_{1}, X_{2}, \cdots, X_{k}$ 是相互独立的随机变量，且 $X _ {i} \sim N (\mu_ {i}, \sigma_ {i} ^ {2}) (i = 1, 2, \dots , k)$ , 则
   ```math
   a _ {1} X _ {1} + a _ {2} X _ {2} + \dots + a _ {k} X _ {k} \sim N (\sum_ {i = 1} ^ {k} a _ {i} \mu_ {i}, \sum_ {i = 1} ^ {k} a _ {i} ^ {2} \sigma_ {i} ^ {2})
   ```

4. 卡方分布：设 $X_{1}, X_{2}, \cdots, X_{k}$ 是相互独立的随机变量，且 $X_{i} \sim \chi^{2}(n_{i}) (i = 1, 2, \ldots, k)$ ，则
   ```math
   X_{1} + X_{2} + \cdots + X_{k} \sim \chi^{2}(n_{1} + n_{2} + \cdots + n_{k})
   ```

5. 相互独立的指数分布的最小值函数仍服从指数分布: 设 $X_{1}, X_{2}, \cdots, X_{k}$ 是相互独立的随机变量, 且 $X_{i} \sim E(\lambda_{i})(i=1,2,\cdots,k)$ , 则
   ```math
   \min \{X_{1}, X_{2}, \ldots, X_{k}\} \sim E(\lambda_{1} + \lambda_{2} + \cdots + \lambda_{k})
   ```
   .

**二维连续型随机变量的函数的分布**

1. 分布函数法：分布函数
   ```math
   F_{Z}(z) = P\{Z \leq z\} = P\{g(X, Y) \leq z\} = \iint_{g(x, y) \leq z} f(x, y) dx dy
   ```
   求导得 $Z$ 的概率密度
   ```math
   f_{Z}(z)=\frac{\mathrm{d} }{\mathrm{d} z}F_{Z}(z)
   ```

2. $Z = X + Y$ 【卷积公式】：设 $(X,Y)$ 的概率密度为 $f(x,y)$ ，则 $Z = X + Y$ 的概率密度为
   ```math
   f _ {z} (z) = \int_ {- \infty} ^ {+ \infty} f (z - y, y) d y   \text {或}   f _ {z} (z) = \int_ {- \infty} ^ {+ \infty} f (x, z - x) d x.
   ```
   当 $X$ 与 $Y$ 相互独立时，且边缘概率密度分别为 $f_{X}(x)$ 和 $f_{Y}(y)$ ，则有
   ```math
   f _ {z} (z) = \int_ {- \infty} ^ {+ \infty} f _ {X} (z - y) f _ {Y} (y) d y   \quad  \text {或}  \quad   f _ {z} (z) = \int_ {- \infty} ^ {+ \infty} f _ {X} (x) f _ {Y} (z - x) d x.
   ```
   以上两个公式称为卷积公式.

3. $Z = aX + bY$：设 $(X, Y)$ 的概率密度为 $f(x, y)$ ，则 $Z = aX + bY (ab \neq 0)$ 的概率密度为
   ```math
   f _ {z} (z) = \frac {1}{| a |} \int_ {- \infty} ^ {+ \infty} f (\frac {z - b y}{a}, y) d y  \quad   \text {或}  \quad   f _ {z} (z) = \frac {1}{| b |} \int_ {- \infty} ^ {+ \infty} f (x, \frac {z - a x}{b}) d x
   ```

4.  $Z = \dfrac{Y}{X}$ ：设 $(X,Y)$ 的概率密度为 $f(x,y)$ ，则 $Z = \dfrac{Y}{X}$ 的概率密度为
    ```math
    f _ {Z} (z) = \int_ {- \infty} ^ {+ \infty} | x | f (x, x z) d x,
    ```
    当 $X$ 与 $Y$ 相互独立时，有
    ```math
    f_{Z}(z) = \int_{-\infty}^{+\infty}\left|x\right|f_{X}(x)f_{Y}(xz)dx
    ```

5. $Z = XY$ ：设 $(X,Y)$ 的概率密度为 $f(x,y)$ ，则 $Z = XY$ 的概率密度为
   ```math
   f _ {z} (z) = \int_ {- \infty} ^ {+ \infty} {\frac {1}{| x |}} f (x, {\frac {z}{x}}) d x    \quad \text {或}  \quad   f _ {z} (z) = \int_ {- \infty} ^ {+ \infty} {\frac {1}{| y |}} f ({\frac {z}{y}}, y) d y
   ```
   当 $X$ 与 $Y$ 相互独立时，有
   ```math
   f _ {Z} (z) = \int_ {- \infty} ^ {+ \infty} {\frac {1}{| x |}} f _ {X} (x) f _ {Y} ({\frac {z}{x}}) d x  \quad \text {或}   \quad  f _ {Z} (z) = \int_ {- \infty} ^ {+ \infty} {\frac {1}{| y |}} f _ {X} ({\frac {z}{y}}) f _ {Y} (y) d y
   ```

**最值分布**

设 $n$ 个随机变量 $X _1,X_ 2,\cdots,X_n$ 相互独立，分布函数为 $F_{X_ 1}(x_ 1),F_{X_ 2}(x_ 2),\cdots,F_{X_n}(x_n)$，则 $M=\max\{X _1,X_ 2,\cdots,X_n\}$ 的分布函数为
```math
F_{\max}(z)=F_{X_ 1}(z)F_{X_ 2}(z)\cdots F_{X_n}(z)=\prod _{i=1}^{n}F_{X_{i}}(z)
```

$N=\min\{X _1,X_ 2,\cdots,X_n\}$ 的分布函数为

```math
F_{\min}(z)=1-[1-F_{X_ 1}(z)][1-F_{X_ 2}(z)]\cdots[1 - F_{X_n}(z)]=1-\prod_{i=1}^{n}[1-F_{X_{i}}(z)]
```

**一般情形**

设 $(X,Y)$ 的概率密度为 $f(x,y)$ ，则若 $Z = g(X,Y)$ 可反解得 $Y = h(X,Z)$ ，则

```math
f _ {z} (z) = \int_ {- \infty} ^ {+ \infty} \left| \frac {\partial h (x , z)}{\partial z} \right| f (x, h (x, z)) d x
```

同理，若 $Z = g(X,Y)$ 可反解得 $X = \varphi (Y,Z)$ ，则

```math
f _ {z} (z) = \int_ {- \infty} ^ {+ \infty} \left| \frac {\partial \varphi (y , z)}{\partial z} \right| f (\varphi (y, z), y) d y
```

## 4 随机变量的数字特征

### 4.1 数学期望与方差

::: definition 定义（数学期望）

设离散型随机变量 $X$ 的分布律为 $P\{X=x_{k}\}=p_{k}(k=1,2,\cdots)$ ，若级数 $\displaystyle\sum_{k=1}^{\infty}x_{k}p_{k}$ 绝对收敛，则称该级数为 $X$ 的数学期望或均值，记为 $E(X)$，即

```math
E (X) = \sum_ {k = 1} ^ {\infty} x _ {k} p _ {k}
```

否则，称 $X$ 的数学期望不存在.

> 注：数学期望 $E(X)$  的唯一性要求与 $X$ 的取值顺序无关，即 $\displaystyle\sum_{k=1}^{\infty} x_k p_k$ 绝对收敛. 故若 $x_k$ 为有限个，则数学期望 $E(X)$ 一定存在.

连续型设连续型随机变量 $X$ 的密度函数为 $f(x)$，若反常积分 $\displaystyle\int_{-\infty}^{+\infty}xf(x)dx$ 绝对收敛，即 $\displaystyle\int_{-\infty}^{+\infty}|x|f(x)dx<+\infty$，则称该反常积分的值为 $X$ 的数学期望或均值，记为 $E(X)$，即

```math
E (X) = \int_ {- \infty} ^ {+ \infty} x f (x) d x
```

否则称 $X$ 的数学期望不存在.
:::

随机变量 $X$ 的数学期望 $E(X)$  具有以下性质：

- **性质 1：** 设 $c$ 为常数，$E(c) = c$。

- **性质 2：** 设 $c$ 为常数，$E(cX) = cE(X)$。

- **性质 3：** $E(X \pm Y) = E(X) \pm E(Y)$。

- **性质 4：** 若 $X, Y$ 相互独立，则 $E(XY) = E(X)E(Y)$。

- **性质 5（柯西-施瓦茨不等式）：** 设随机变量 $X, Y$ 的 $E(X^2)$ 和 $E(Y^2)$ 都存在，则
  ```math
  [E(XY)]^2 \leq E(X ^2)E(Y^ 2).
  ```

::: definition 定义（方差）

设 $X$ 为一随机变量, 若 $E[(X - E(X))^2]$ 存在, 则称 $E[(X - E(X))^2]$ 为 $X$ 的方差, 记为 $D(X)$ , 即

```math
D (X)=E[(X - E(X))^2]
```

称 $\sqrt{D(X)}$ 为 $X$ 的标准差或均方差，记作 $\sigma(X)$. 易得计算公式 $D(X) = E(X^2) - [E(X)]^2$ . 显然 $D(X) \geq 0$ .

离散型 设离散型随机变量 X 的分布律为 $P\{X = x_{k}\} = p_{k}, (i = 1, 2, \cdots)$ ，则

```math
D (X) = \sum_ {k = 1} ^ {\infty} [x _ {k} - E (X)] ^ {2} p _ {k} \quad  (\text { 要求右端级数绝对收敛 })
```

连续型 设连续型随机变量 $X$ 的密度函数为 $f(x)$ ，则

```math
D (X) = \int_ {- \infty} ^ {\infty} [x - E (X)] ^ {2} f (x) d x. \quad  (\text {要求右端积分绝对收敛})
```
:::

随机变量 $X$ 的方差 $D(x)$ 具有以下性质：

- **性质 1：** 设 $c$ 为常数，则 $D(c) = 0$。

- **性质 2：** $D(cX) = c^2 D(X)$。

- **性质 3：** $D(X + c) = D(X)$。

- **性质 4：** 若 $X$ 与 $Y$ 相互独立，则 $D(X \pm Y) = D(X) + D(Y)$。

- **性质 5：** 随机变量 $X$ 的方差 $D(X) = 0$ 的充分必要条件是 $X$ 以概率 1 取常数 $C = E(X)$，即 $P\{X = C\} = 1$。

#### （一）随机变量的函数的数学期望

设随机变量 $Y$ 是随机变量 $X$ 的函数：$Y = g(X)$，其中 $g$ 是一元连续函数。利用公式 $D(Y) = E(Y^2) - [E(Y)]^2$ 可以从通过 $Y$ 的期望计算得到 $Y$ 的方差。

1. 若 $X$ 是离散型随机变量，其概率分布为 $P\{X = x_k\} = p_k$，$k = 1, 2, \cdots$，且无穷级数 $\displaystyle\sum_{k=1}^{\infty} g(x_k)p_k$ 绝对收敛，则随机变量 $Y$ 的数学期望 $E(Y)$ 与方差 $D(Y)$ 为
   ```math
   E(Y) = E[g(X)] = \sum_{k=1}^{\infty} g(x_k)p_k,
   ```
   ```math
   D(Y)=\sum_{i}[g(x_{i})]^{2}p_{i}-{\Biggl[ } \sum _ { i } g ( x _ { i } ) p _ { i } { \Biggr ] } ^ { 2 }
   ```

2. 若 $X$ 是连续型随机变量，其概率密度为 $f(x)$，且反常积分 $\displaystyle\int_{-\infty}^{+\infty} g(x)f(x)\,\mathrm{d}x$ 绝对收敛，则随机变量 $Y$ 的数学期望 $E(Y)$ 与方差 $D(Y)$ 为
   ```math
   E(Y) = E[g(X)] = \int_{-\infty}^{+\infty} g(x)f(x)\,\mathrm{d}x.
   ```
   ```math
   D(Y)=\int_{-\infty}^{+\infty}[g(x)]^{2}f_{X}(x)\,dx-{\left[\int_{-\infty}^{+\infty}g(x)f_{X}(x)\,dx\right]}^{2}
   ```

3. 根据这一定理求随机变量 $Y = g(X)$ 的数学期望时，只需知道 $X$ 的分布，无需求出 $Y$ 的分布。

设 $Z$ 是随机变量 $X$ 和 $Y$ 的函数：$Z = g(X, Y)$，其中 $g$ 是二元连续函数。

1. 设 $X, Y$ 的联合分布律为 $P\{X = x_i, Y = y_j\} = p_{ij}$，$i, j = 1, 2, \cdots$。如果级数 $\displaystyle\sum_{i=1}^{\infty}\sum_{j=1}^{\infty} g(x_i, y_j)p_{ij}$ 绝对收敛，则
   ```math
   E(Z) = E[g(X, Y)] = \sum_{i=1}^{\infty}\sum_{j=1}^{\infty} g(x_i, y_j)p_{ij}.
   ```

2. 设 $X, Y$ 的联合概率密度为 $f(x, y)$。如果广义积分 $\displaystyle\int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty} g(x, y)f(x, y)\,\mathrm{d}x\,\mathrm{d}y$ 绝对收敛，则
   ```math
   E(Z) = E[g(X, Y)] = \int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty} g(x, y)f(x, y)\,\mathrm{d}x\,\mathrm{d}y.
   ```

#### （二）常见分布的数学期望与方差

|    分布类型     |                                                      分布律或概率密度                                                       |          期望          |           方差           |
| :---------: | :-----------------------------------------------------------------------------------------------------------------: | :------------------: | :--------------------: |
|   0-1 分布    |                                  $p_k=P\{X=k\}=p^k q^{1-k}, \quad(q=1-p,\ k=0,1)$                                   |         $p$          |          $pq$          |
|    二项分布     |                          $p_k=P\{X=k\}=C_n^k p^k q^{n-k}, \quad (q=1-p,\ k=0,1,\ldots,n)$                           |         $np$         |         $npq$          |
|    泊松分布     |                       $p_k=P\{X=k\}=\dfrac{\lambda^k}{k!}e^{-\lambda}, \quad(k=0,1,2,\ldots)$                       |      $\lambda$       |       $\lambda$        |
|    均匀分布     |                  $f(x)=\begin{cases}\dfrac{1}{b-a},&a<x<b,\\0,&\text{其他}.\end{cases},\quad (a<b)$                   |   $\dfrac{a+b}{2}$   | $\dfrac{(b-a)^2}{12}$  |
|    正态分布     | $f(x)=\dfrac{1}{\sqrt{2\pi}\sigma}e^{\displaystyle-\frac{(x-\mu)^2}{2\sigma^ 2}}, \quad (x\in\mathbb{R},\ \sigma>0)$ |      <br>$\mu$       |     <br>$\sigma^2$     |
|    指数分布     |             $f(x)=\begin{cases}\lambda e^{-\lambda x},&x>0,\\0,&x\leq 0.\end{cases}, \quad (\lambda>0)$             | $\dfrac{1}{\lambda}$ | $\dfrac{1}{\lambda^2}$ |
| $\chi^2$ 分布 |                         $\chi ^2=X _1^2+\cdots+X_n^ 2, \quad X _1,\ldots,X_n$ 相互独立且服从 $N(0,1)$                          |         $n$          |          $2 n$          |
|    几何分布     |                              $p_k=P\{X=k\}=(1-p)^{k-1}p, \quad (k=1,2,\ldots,\ 0<p<1)$                              |    $\dfrac{1}{p}$    |   $\dfrac{1-p}{p^2}$   |

#### （三）随机变量的标准化

设随机变量 $X$ 具有数学期望 $E(X) = \mu$ 及方差 $D(X) = \sigma^2 > 0$，则称

```math
X^* = \frac{X - \mu}{\sigma}
```

为 $X$ 的**标准化随机变量**。显然，$E(X^*) = 0$，$D(X^*) = 1$。

同样可以将正态分布标准化。若 $X \sim N(\mu, \sigma^2)$（$\sigma > 0$），则
```math
X^* = \frac{X - \mu}{\sigma} \sim N(0, 1).
```

### 4.2 协方差与相关系数

对于二维随机变量 $(X, Y)$ , 若 $E(X - EX)(Y - EY)$ 存在, 则称它为 $X$ 与 $Y$ 的协方差, 记为 $Cov(X, Y)$ , 即

```math
C o v (X, Y) = E (X - E Y) (Y - E Y).
```

易得计算公式 $Cov(X,Y) = E(XY) - E(X)E(Y)$

协方差具有如下性质：

- **性质 1：** $Cov(X,Y) = Cov(Y,X)$ ;

- **性质 2：** $Cov(X,C)=0$ 

- **性质 3：** $Cov(X,X) = D(X)$ ; 

- **性质 4：** $Cov(aX, bY) = ab\cdot Cov(X, Y)$ ;

- **性质 5：** $Cov(X \pm Y, Z) = Cov(X, Z) \pm Cov(Y, Z)$ ;

- **性质 6：** 设 $X, Y$ 相互独立，则 $\operatorname{Cov}(X, Y) = 0$ ；

- **性质 7：** $D(X \pm Y) = D(X) + D(Y) \pm 2 Cov(X, Y)$ . 这是因为
  ```math
  \begin{align} D (X \pm Y) &= E [ (X \pm Y) - E (X \pm Y) ] ^ {2} = E [ (X - E X) \pm (Y - E Y) ] ^ {2} \\ &= E (X - E X) ^ {2} + E (Y - E Y) ^ {2} \pm 2 E (X - E X) (Y - E Y) \\ &= D( X) + D (Y) \pm 2 C o v (X, Y) \end{align}
  ```

::: definition 定义（相关系数）

对于二维随机变量 $(X, Y)$ ，若 $DX \neq 0, DY \neq 0$ ，则称

```math
\rho_ {X Y} = \frac {\operatorname{Cov} (X , Y)}{\sqrt {D X} \cdot \sqrt {D Y}}
```

为 $X$ 和 $Y$ 的相关系数. 若 $\rho_{XY} = 0$ , 称 $X$ 和 $Y$ 不相关.
:::

相关系数性质：

- **性质 1：** $|\rho_{XY}| \leq 1, \rho_{XY} = \rho_{YX}, \rho_{XX} = 1;$

- **性质 2：** $\left|\rho_{XY}\right|=1$ 当且仅当 $X$ 与 $Y$ 以概率 1 线性相关，即存在常数 $a\neq 0$ 和 b,有
  ```math
  P \{Y = a X + b \} = 1
  ```
- **性质 3：**  $X$ 与 $Y$ 相互独立时，有 $\rho_{XY}=0$ .

#### （一）相关系数的含义

**相关系数的含义：** 表征 $X$ 和 $Y$ 线性相关程度。$\left|\rho_{XY}\right|$ 越接近于 1，表明 X 和 Y 的线性相关程度越大.

1. 当 $|\rho_{XY}| = 1$ 时，$X, Y$ 几乎处处满足线性关系；
2. 当 $|\rho_{XY}|$ 较大时，$X, Y$ 的线性关系较为密切；
3. 当 $|\rho_{XY}|$ 较小时，$X, Y$ 的线性关系较弱；
4. 当 $\rho_{XY} = 0$ 时，$X, Y$ 不相关，即没有线性相关关系。

若 $\rho_{XY} > 0$，则 $X, Y$ 正相关；若 $\rho_{XY} < 0$，则 $X, Y$ 负相关。

#### （二）二维正态分布的结论

**二维正态分布的结论：** 如果 $(X, Y) \sim N(\mu_1, \mu_2, \sigma_1^2, \sigma_2^2, \rho)$，则

1. $\rho = \rho_{XY}$；即二维正态随机变量 $(X, Y)$ 的分布完全由 $X$ 与 $Y$ 的数学期望、方差以及 $X$ 与 $Y$ 的相关系数所确定。

2. $X$ 与 $Y$ 相互独立 $\iff$ $X$ 与 $Y$ 不相关；

3. $\operatorname{Cov}(X, Y) = \rho \sigma_1 \sigma_2$.

> 对于随机变量 $X, Y$，以下命题等价：
> 
> 1. $\operatorname{Cov}(X, Y) = 0$；
> 2. $\rho_{XY}=0$，即 $X$ 与 $Y$ 线性不相关，但可以存在非线性的函数关系；
> 3. $E(XY) = E(X)E(Y)$；
> 4. $D(X + Y) = D(X) + D(Y)$。
> 
> 这里假设上述命题中出现的数字特征都是存在的。
> 
> 注意：任意随机变量 $X$ 与 $Y$ 相互独立是 $X$ 与 $Y$ 不相关的充分不必要条件.

### 4.3 矩与协方差矩阵

 

::: definition 定义（矩）

对于随机变量 $X, Y$，

1. 称 $E(X^k) = \mu_k\ (k = 1, 2, \cdots)$ 为 $X$ 的 **$k$ 阶原点矩**；
2. 称 $E\{ [X - E(X)]^k \}$ 为 $X$ 的 **$k$ 阶中心矩**；
3. 称 $E(X^k Y^l)\ (k, l = 1, 2, \cdots)$ 为 $X$ 和 $Y$ 的 **$k + l$ 阶混合原点矩**；
4. 称 $E\{ [X - E(X)]^k [Y - E(Y)]^l \}$ 为 $X$ 和 $Y$ 的 **$k + l$ 阶混合中心矩**
:::

显然，随机变量 $X$ 的数学期望 $E(X)$ 是 $X$ 的一阶原点矩，方差 $D(X)$ 是 $X$ 的二阶中心矩，随机变量 $X$ 和 $Y$ 的协方差 $\operatorname{Cov}(X, Y)$ 是 $X$ 和 $Y$ 的二阶混合中心矩。

**协方差矩阵：**

对于二维随机变量 $(X_1, X_2)$，记

```math
\begin{aligned}
c_{11} &= E\{ (X_1 - EX_1)^2 \} = D(X_1), \\
c_{12} &= E\{ (X_1 - EX _1)(X_ 2 - EX_2) \} = \operatorname{Cov}(X_1, X_2), \\
c_{21} &= E\{ (X_2 - EX _2)(X_ 1 - EX_1) \} = \operatorname{Cov}(X_2, X_1), \\
c_{22} &= E\{ (X_2 - EX_2)^2 \} = D(X_2).
\end{aligned}
```

如果它们都存在，写成矩阵的形式

```math
\boldsymbol{C} = \begin{bmatrix} c_{11} & c_{12} \\ c_{21} & c_{22} \end{bmatrix}
```

称此矩阵为二维随机变量 $(X_1, X_2)$ 的**协方差矩阵**。

::: definition 定义（协方差矩阵）

设 $n$ 维随机变量 $(X_1, X_2, \cdots, X_n)$ 关于 $X_1, X_2, \cdots, X_n$ 的二阶中心矩和二阶混合中心矩

```math
c_{ij} = E\{ [X_i - E(X_i)][X_j - E(X_j)] \}, \qquad i, j = 1, 2, \cdots, n
```

都存在，则称矩阵

```math
\boldsymbol{C} = \begin{bmatrix}
c_{11} & c_{12} & \cdots & c_{1 n} \\
c_{21} & c_{22} & \cdots & c_{2 n} \\
\vdots & \vdots & \ddots & \vdots \\
c_{n 1} & c_{n 2} & \cdots & c_{nn}
\end{bmatrix}
```

为 $n$ 维随机变量 $(X_1, X_2, \cdots, X_n)$ 的**协方差矩阵**。由于 $c_{ij} = c_{ji}\ (i, j = 1, 2, \cdots, n)$，所以 $\boldsymbol{C}$ 是对称矩阵。
:::

#### （一）二维正态分布的矩阵表达式

设 $(X, Y) \sim N(\mu_1, \mu_2, \sigma_1^2, \sigma_2^2, \rho)$，密度函数也表示为

```math
f(x, y) = \frac{1}{2\pi \sqrt{ \boldsymbol{C} }} \exp\left\{ -\frac{1}{2} (\boldsymbol{x} - \boldsymbol{\mu})^{\mathrm{T}} \boldsymbol{C}^{-1} (\boldsymbol{x} - \boldsymbol{\mu}) \right\},
```

其中

```math
\boldsymbol{C} = \begin{bmatrix} \sigma_1^2 & \rho \sigma_1 \sigma_2 \\ \rho \sigma_1 \sigma_2 & \sigma_2^2 \end{bmatrix}
```

为协方差矩阵，行列式为

```math
|\boldsymbol{C}| = \sigma_1^2 \sigma_2^2 (1 - \rho^2),
```

并且

```math
\boldsymbol{C}^{-1} = \frac{1}{|\boldsymbol{C}|}
\begin{bmatrix} \sigma_2^2 & -\rho \sigma_1 \sigma_2 \\ -\rho \sigma_1 \sigma_2 & \sigma_1^2 \end{bmatrix}, \qquad
\boldsymbol{x} = \begin{bmatrix} x \\ y \end{bmatrix}, \qquad
\boldsymbol{\mu} = \begin{bmatrix} \mu_1 \\ \mu_2 \end{bmatrix}.
```

#### （二） $n$ 维正态随机变量的性质

1. $n$ 维随机变量 $(X_1, X_2, \cdots, X_n)$ 服从 $n$ 维正态分布的充分必要条件是：$X_1, X_2, \cdots, X_n$ 的任意线性组合
   ```math
   k_1 X_1 + k_2 X_2 + \cdots + k_n X_n
   ```
   都服从一维正态分布，其中 $k_1, k_2, \cdots, k_n$ 是不全为零的常数。

2. 设 $(X_1, X_2, \cdots, X_n)$ 服从 $n$ 维正态分布，如果 $Y_1, Y_2, \cdots, Y_m$ 是 $X_i\ (i = 1, 2, \cdots, n)$ 的线性函数，则 $Y_1, Y_2, \cdots, Y_m$ 也服从多维正态分布。

3. 如果 $(X_1, X_2, \cdots, X_n)$ 服从 $n$ 维正态分布，则“随机变量 $X_1, X_2, \cdots, X_n$ 相互独立”与“$X_1, X_2, \cdots, X_n$ 两两不相关”等价。

### 4.4 \* 其他一些数字特征与相关函数

平均绝对差 $E\left| X-E(X) \right|$.

矩母函数 $g(t)=E(e^{tX}),\ t\in \mathbb{R}$.

::: definition 定义（特征函数）

设随机变量 $X$ 的分布函数 $F_{X}(x)$，则 $X$ 的特征函数 $\varphi_X(t)$ 定义为复数 $t$ 的数学期望：

```math
\displaystyle\varphi(t)=E(e^{itX})=\int_{-\infty}^{\infty}e^{itx}dF_{X}(x), \ t\in \mathbb{R}.
```

若 $X$ 具有概率密度函数 $f_{X}(x)$，则特征函数是概率密度函数的**傅立叶变换**：
```math
\varphi_{X}(t)=\int_{-\infty}^{\infty}e^{itx}f_{X}(x)dx
```
:::

特征函数的性质：

- **始终存在**：对任意随机变量，其特征函数恒存在，且绝对值 $\vert{}\varphi_X(t)\vert{} \le 1$ （当 $t=0$ 时 $\varphi_X(0)=1$）。这比矩母函数的适用范围更广（许多分布如柯西分布、对数正态分布没有矩母函数，但一定有特征函数）。 

- **唯一性定理**：概率分布与特征函数之间是一一对应的。即对于任意随机变量 $X,\ Y$，分别有分布函数 $F_{X},\ F_{Y}$ 和特征函数 $\varphi_{X},\ \varphi_{Y}$，则
  ```math
  F_{X}=F_{Y}\Longleftrightarrow \varphi_{X}=\varphi_{Y}
  ```

- **线性变换**：若 $Y = aX + b$ （$a, b$ 为常数），则其特征函数为：
  ```math
  \varphi _{Y}(t)=E\left(e^{it(aX+b)}\right)=e^{itb}\varphi _{X}(at)
  ```

- **独立变量之和**：若 $X_1, X_2, \dots, X_n$ 是相互独立的随机变量，则它们的和 $S_n = \sum X_k$ 的特征函数等于各变量特征函数的**乘积**：
  ```math
  \varphi _{S_{n}}(t)=\prod _{k=1}^{n}\varphi _{X_{k}}(t)
  ```

- **求矩（Moment）**：如果随机变量 $X$ 的 $k$ 阶矩 $E(X^k)$ 存在，则特征函数在 $t=0$ 处 $k$ 次可导，且有：
  ```math
  E(X^{k})=\frac{1}{i^{k}}\varphi _{X}^{(k)}(0)
  ```

::: definition 定义（分位点）

设有分布函数 $F(x)$ ，对给定的 $\alpha (0 < \alpha < 1)$ ，若有

```math
P \{X > x _ {\alpha} \} = \alpha
```

则称点 $x_{\alpha}$ 为 $F(x)$ 的上 $\alpha$ 分位点.
:::

## 5 大数定律与中心极限定理

### 5.1 （弱）大数定律

 

::: definition 定义（依概率收敛）

设 $\{X_{n}\}$ 是一随机变量序列，对于常数 $a$，若 $\forall\varepsilon > 0$ ，有

```math
\lim _ {n \rightarrow \infty} P \left\{\left| X _ {n} - a \right| \geq \varepsilon \right\} = 0,  \quad \text{或等价地有} \quad \displaystyle\lim_{n\to \infty}P\left\{\left|X_n - a\right| <   \varepsilon \right\} = 1
```

则称随机变量序列 $\{X_{n}\}$ 依概率收敛于 $a$ ，并记作 $X_{n}\xrightarrow{P}a$
:::

依概率收敛的性质：

- **性质 1：** 若 $X_{n} \xrightarrow{P} a$ ，且 $g(x)$ 在点 $a$ 连续，则 $g(X_{n}) \xrightarrow{P} g(a)$ .

- **性质 2：** 若 $X_{n} \xrightarrow{P} a$ ， $Y_{n} \xrightarrow{P} b$ ，且 $g(x, y)$ 在点 $(a, b)$ 连续，则 $g(X_{n}, Y_{n}) \xrightarrow{P} g(a, b)$ .

#### （一）Chebyshev 不等式

为证明下述大数定律的方便，我们引入 Chebyshev 不等式：

::: info 引理 1（切比雪夫（Chebyshev）不等式）

设随机变量具有数学期望 $E(X) = \mu$ ，方差 $D(X) = \sigma^2$ ，则 $\forall\varepsilon>0$ ，有

```math
P \left\{\left| X - E (X) \right| \geq \varepsilon \right\} \leq {\frac {D (X)}{\varepsilon^ {2}}}  \quad \text {或} \quad  P \left\{\left| X - E (X) \right| <   \varepsilon \right\} \geq 1 - {\frac {D (X)}{\varepsilon^ {2}}}
```
<span id="block-not-27baf9"></span>
:::

> ** [引理 1](/probability-statistics#block-not-27baf9) 的证明**：只证连续型随机变量 $X$ ，设其概率密度 $f(x)$ ．有
> 
> ```math
> \begin{align} \displaystyle P \left\{\left| X - E X \right| \geq \varepsilon \right\} &= \int_ {| x - E X | \geq \varepsilon} f (x) d x \leq \int_ {| x - E X | \geq \varepsilon} \frac {(x - E X) ^ {2}}{\varepsilon^ {2}} f (x) d x \\\displaystyle &\leq \frac {1}{\varepsilon^ {2}} \int_ {- \infty} ^ {+ \infty} (x - E X) ^ {2} f (x) d x = \frac {D X}{\varepsilon^ {2}} \end{align}
> ```

我们可以用 Chebyshev 不等式来估计 $X$ 与 $EX$ 的偏差，但是 Chebyshev 不等式作为一个理论工具比作为估计的实际方法要恰当一些，其重要性在于它的应用普遍性，但是不能希望很普通的命题对一些个别情况给出深刻的结果。

#### （二）Khintchine 大数定律

::: theorem 定理 1（辛钦（Khintchine）大数定律）

设 $\{X_{n}\}$ 为一列独立同分布的随机变量序列，且存在相同的数学期望 $E(X_{i}) = \mu$，则 $\forall\varepsilon > 0$，都有

```math
\overline{X} \xrightarrow{P} \mu,\quad \text{即} \quad 
\lim _ {n \rightarrow \infty} P \left\{\left| \frac {1}{n} \sum_ {i = 1} ^ {n} X _ {i} - \mu \right| <   \varepsilon \right\}=\lim_{ n \to \infty }P\left\{\left| \overline{X}-\mu \right|< \varepsilon \right\}   = 1 .
```
即 $\{X_{n}\}$ 服从（弱）大数定律

<span id="block-not-935dac"></span>
:::

> ** [定理 1](/probability-statistics#block-not-935dac) 的证明**[^1]：为了证明定理 1 的方便，我们为 $\{X_{n}\}$ 添加具有公共方差 $\sigma^{2}$ 的条件
> 
> 由于 $E(\overline{X}) = \mu$，$\displaystyle D(\overline{X})=D\left( \frac{1}{n}\sum_{i=1}^{n}X_{i} \right)=\frac{1}{n^{2}}\sum_{i=1}^{n}D(X_{i})=\frac{\sigma^{2}}{n}$. 利用 Chebyshev 不等式，有
> 
> ```math
> P\left(|\bar{X} - \mu| < \varepsilon\right) \geq 1- \frac{\sigma^2}{n\varepsilon^2} \xrightarrow{\displaystyle n\to\infty} 1,  \quad \forall\, \varepsilon > 0.
> ```
> 
> 定理得证。

[^1]: 定理 1 完全的证明方式，参见 [CMU 概率论讲义第 2 节](https://www.stat.cmu.edu/~arinaldo/Teaching/36710-36752/Lecture_Notes/lec_notes_5.pdf)

作为[定理 1](/probability-statistics#block-not-935dac) 的一个特例，我们有

::: theorem 定理 2（伯努利大数定律）

设 $\zeta_{A}$ 是 $n$ 重伯努利试验中事件 $A$ 发生的次数，$p$ 是 $A$ 在每次试验中发生的概率，则 $\forall\varepsilon > 0$ ，都有

```math
\frac{\zeta_{A}}{n}\xrightarrow{P} p,\quad \text{即} \quad
\lim _ {n \rightarrow \infty} P \left\{\left| \frac {\zeta _ {A}}{n} - p \right| <   \varepsilon \right\} = 1.
```
:::

>  伯努利定理表明，当 $n$ 充分大时，事件 $A$ 在 $n$ 次独立重复试验中发生的频率 $f_{n}=\dfrac{\zeta_A}{n}$ 依概率收敛于其发生的概率 $p$，即 $f_{n}\xrightarrow{P} p$

#### （三）Chebyshev 大数定律

::: theorem 定理 3（切比雪夫（Chebyshev）大数定律）

设  $\{X_{n}\}$  是一列两两不相关的随机变量序列，期望方差均存在，且方差 $DX_{i}$ 一致有界，即 $D(X_{i}) \leq c, i = 1, 2, \cdots$ 则对 $\forall \varepsilon > 0$ ，有

```math
\overline{X}\xrightarrow{P}\overline{E(X)}, \quad \text{即} \quad 
\lim _ {n \rightarrow \infty} P \left\{\left| \frac {1}{n} \sum_ {i = 1} ^ {n} X _ {i} - \frac {1}{n} \sum_ {i = 1} ^ {n} E (X _ {i}) \right| <   \varepsilon \right\} =\lim_{ n \to \infty } P\left\{ \left| \overline{X}-\overline{E(X)} \right| <\varepsilon \right\} = 1
```

即 $\{X_{n}\}$ 服从（弱）大数定律。特别地，若  $\{X_{n}\}$  有相同的期望 $E(X_{i}) = \mu$ ，则有

```math
\overline{X}\xrightarrow{P}\mu, \quad \text{即} \quad 
\lim _ {n \rightarrow \infty} P \left\{\left| \frac {1}{n} \sum_ {i = 1} ^ {n} X _ {i} - \mu \right| <   \varepsilon \right\} = \lim_{ n \to \infty } \left\{ \left|\overline{X}-\mu  \right| <\varepsilon \right\}= 1.
```
<span id="block-not-f7cf99"></span>
:::

> ** [定理 3](/probability-statistics#block-not-f7cf99) 的证明**：由 $\{X_{n}\}$ 两两不相关，有 $\displaystyle D(\overline{X})=D\left(\frac{1}{n} \sum_{i=1}^{n} X_{i}\right) = \frac{1}{n^{2}} \sum_{i=1}^{n} D (X_{i}) \leq \frac{c}{n}$ . 又由 Chebyshev 不等式，对 $\forall \varepsilon > 0$ ，有
> 
> ```math
> P\left\{ \left| \overline{X}-\overline{E(X)} \right| <\varepsilon \right\}\geq 1-\frac{D(\overline{X})}{\varepsilon^{2}}\geq 1-\frac{c}{n\varepsilon^{2}}\xrightarrow{\displaystyle n\to\infty} 1
> ```
> 即
> ```math
> \lim _ {n \rightarrow \infty} P \left\{\left| \frac {1}{n}  \sum_ {i = 1} ^ {n} X _ {i} - \frac {1}{n}  \sum_ {i = 1} ^ {n} E X _ {i} \right| <   \varepsilon \right\} = 1
> ```
> 

当 $n$ 充分大时，$\displaystyle\frac{1}{n} \sum_{i = 1}^n X_i$ 差不多不再是随机的了，取值接近于其数学期望的概率接近于 1.

### 5.2 中心极限定理（CLT）

::: definition 定义（依分布收敛）

设随机变量 $X_{n}$ 和 $X$ 的分布函数分别为 $F_{n}(x)$ 和 $F(x)$，若对于 $F(x)$ 的任一连续点 $x$，有
```math
\lim_{ n \to \infty } F_{n}(x)=F(x)
```
则称随机变量列  $\{X_{n}\}$ 依分布收敛于随机变量 $X$ ，并记作 $X_{n}\xrightarrow{d}X$
:::

依分布收敛的性质：

- **性质 1：** 设 $X_{n}\xrightarrow{d}X$，又设函数 $g(x)$ 连续，则 $g(X_{n})\xrightarrow{d}g(X)$。

- **性质 2：** 若 $Y_{n}\xrightarrow{P}Y$，则 $Y_{n}\xrightarrow{d}Y$。

- **性质 3：** 设 $c$ 为常数，则 $Y_{n}\xrightarrow{d}c$ 当且仅当 $Y_{n}\xrightarrow{P}c$。

- **性质 4：（斯卢茨基 (Slutsky) 引理）** 设 $X_{n}\xrightarrow{d}X$，$Y_{n}\xrightarrow{P}a$，$Z_{n}\xrightarrow{P}b$，其中 $a,b$ 为常数，则

```math
Y_{n}X_{n}+Z_{n}\xrightarrow{d}aX+b.
```

- **性质 5：（δ-方法）** 设 $b_{n}(X_{n}-a)\xrightarrow{d}X$，其中 $b_{n}>0$，$a$ 为常数，且 $b_{n}\to\infty$，又设函数 $g(x)$ 在点 $a$ 可微，则

```math
b_{n}\bigl(g(X_{n})-g(a)\bigr)\xrightarrow{d}g'(a)X.
```

中心极限定理（Central Limit Theorem，CLT）是概率论中讨论随机变量序列的分布收敛于正态分布的一类定理。它是概率论中最重要的一类定理，有广泛的实际应用背景。

#### （一）Lindeberg–Lévy 定理

::: theorem 定理 4（列维-林德贝格（Lindeberg–Lévy）中心极限定理）

设 $\{X_{n}\}$ 为一列独立同分布的随机变量序列，且具有公共的数学期望 $E(X_{i})=\mu$ 和方差 $D(X_{i})=\sigma^{2}>0, \ \forall i$. 则 $\displaystyle \sum_{i=1}^{n}X_{i}$ 的标准化形式  $\displaystyle\eta_n = \sum_{i=1}^{n} \dfrac{X_i - \mu}{\sigma\sqrt{n}}$ 满足中心极限定理。即对任意 $x \in \mathbb{R}$，有
```math
\lim_{n\to\infty} F_n(x) = \Phi(x),
```
其中 $F_n(x)$ 为  $\displaystyle\eta_n = \sum_{i=1}^{n} \dfrac{X_i - \mu}{\sigma\sqrt{n}}$ 的分布函数，而 $\displaystyle\Phi(x)=\int_{-\infty}^{x} \frac{1}{\sqrt{ 2\pi }}e^{-t^2/2}dt$ 为标准正态分布 $N(0,1)$ 的分布函数。记为

```math
\sum_{i=1}^{n} \dfrac{X_i - \mu}{\sigma\sqrt{n}}  \xrightarrow{d} N(0,1).
```

<span id="block-not-87c108"></span>
:::

```math
\sum_{i=1}^{n} \dfrac{X_i - \mu}{\sigma\sqrt{n}}  \xrightarrow{d} N(0,1)  \quad \text{也可写作} \quad \frac{\overline{X}-\mu}{\sigma \sqrt{ n }}\xrightarrow{d}N(0,1)  \quad  \text{或}  \quad \overline{X}\xrightarrow{d}N\left( \mu,\frac{\sigma^{2}}{n} \right).
```

该定理说明了任何独立同分布的随机变量序列，不论它的分布是什么，只要存在有限的方差，那么它们的标准化部分和都渐近于标准正态分布。这也说明了正态分布的普遍性。 

> **[定理 4](/probability-statistics#block-not-87c108) 的证明：** 想要证明两个分布等价，只需要证明 $\displaystyle\eta_n = \sum_{i=1}^{n} \dfrac{X_i - \mu}{\sigma\sqrt{n}}$ 的特征函数的极限和标准正态分布特征函数相等即可。
> 
> 对于标准正态分布 $\displaystyle f_{X}(x)=\frac{1}{\sqrt{ 2\pi }}e^{-x^{2}/2}$ ，其特征函数为
> ```math
> \displaystyle\varphi_{X}(t)=\int_{-\infty}^{+\infty}e^{itx}f_X(x)\,dx=\frac{1}{\sqrt{ 2\pi }}\int_{-\infty}^{+\infty}e^{-\frac{x^{2}}{2}  +itx}\,dx=e^{-\frac{t^2}{2}}\frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty}e^{-\frac{(x-it)^2}{2}}\,dx =e^{-t^{2}/2}
> ```
> 接下来我们证明  $\displaystyle\eta_n = \sum_{i=1}^{n} \dfrac{X_i - \mu}{\sigma\sqrt{n}}$ 的特征函数的极限是 $e^{-t^{2}/2}$：
> 
> 记 $\{X_i - \mu\}$ 的共同特征函数为 $\varphi_{Y}(t)$，将其在 $t=0$ 处做二阶泰勒展开，有
> ```math
> \begin{align}\varphi_{Y}(s)&=\varphi_{Y}(0)+\varphi_{Y}'(0)s+\frac{\varphi_{Y}''(0)}{2}s^{2}+o(s^{2})\\&=E(1)+iE(X_{i}-\mu)s-\frac{E\left[  (X_{i}-\mu)^{2} \right]}{2}s^{2}+o(s^{2})\\&=1-\frac{\sigma^{2}}{2}s^{2}+o(s^{2})\end{align}
> ```
> 
> 将 $s=\dfrac{t}{\sigma \sqrt{ n }}$ 代入上式，有
> 
> ```math
> \varphi_{Y}\left(\frac{t}{\sigma\sqrt{n}}\right) = 1 - \frac{t^2}{2n} + o\left(\frac{t^2}{n}\right),
> ```
> 
> 而 $\eta_n$ 的特征函数 $\varphi_{\mu}(t)=\varphi_{Y}^n\left(\dfrac{t}{\sigma\sqrt{n}}\right)$。由于 $\left| \varphi_{Y}\left(\dfrac{t}{\sigma\sqrt{n}}\right) \right|\leq1$，有
> 
> ```math
> \left| \varphi_{Y}^n\left(\frac{t}{\sigma\sqrt{n}}\right) - \left(1 - \frac{t^2}{2n}\right)^n \right| \le n\left| \varphi_{Y}\left(\frac{t}{\sigma\sqrt{n}}\right) - \left(1 - \frac{t^2}{2n}\right) \right| = n \cdot o\left(\frac{1}{n}\right) \to 0,
> ```
> 
> 所以
> ```math
> \lim_{n\to\infty} g^n\left(\frac{t}{\sigma\sqrt{n}}\right) = e^{-t^2/2},
> ```
> 
> 即
> ```math
> \lim_{n\to\infty} P(\eta_n \le x) = \Phi(x).
> ```

#### （二）De Moivre–Laplace 定理

作为 [定理 4](/probability-statistics#block-not-87c108) 的一个特例，我们有

::: theorem 定理 5（棣莫弗–拉普拉斯（De Moivre–Laplace）定理）

设 $\eta_{n}\sim B(n,p)$，$0 < p < 1$，则有
```math
\lim_{ n \to \infty }P\left\{ \frac{\eta_{n}-np}{\sqrt{ np(1-p) }}\leq x \right\} =\int_{-\infty}^{x} \frac{1}{\sqrt{ 2\pi }}e^{-t^{2}/2}dt=\Phi(x), \quad  \forall x\in \mathbb{R}
```
即
```math
\frac{\eta_{n}-np}{\sqrt{ np(1-p) }}\xrightarrow{d} N(0,1)
```
<span id="block-not-ae72f7"></span>
:::

**二项分布的正态近似** 因为定理 2 中随机变量 $X_1, \cdots, X_n$ 的和 $X_1 + \cdots + X_n \sim B(n, p)$，我们利用正态分布近似地估计二项分布。

设 $t_1 < t_2$ 是两个正整数，则当 $n$ 相当大时，由定理 2，近似地有

```math
P\left(t_1 \le X_1 + \cdots + X_n \le t_2\right) \approx \Phi(y_2) - \Phi(y_1), \quad  y_i = \frac{t_i - np}{\sqrt{np(1-p)}}, \ i = 1, 2.
```

为提高精度，我们可把 $y_1, y_2$ 修正为（连续性修正）

```math
y_1 = \frac{t_1 - 1/2 - np}{\sqrt{np(1-p)}}, \quad y_2 = \frac{t_2 + 1/2 - np}{\sqrt{np(1-p)}}.
```

> **[定理 5](/probability-statistics#block-not-ae72f7) 的证明**：将 $\eta_{n}$ 分解成 $n$ 个相互独立、服从参数为 $p$ 的 $(0,1)$ 分布的随机分布列 $\left\{ X_{n} \right\}$ 之和，即
> ```math
> \eta_{n}=\sum_{i=1}^{n}X_{i},
> ```
> 其中 $X_{i}$ 的分布律为
> ```math
> P(X_{i}=k)=p^{k}(1-p)^{1-k},i=0,1.
> ```
> 由 $E(X_{i})=p,\ D(X_{i})=p(1-p)$，由[定理 4](/probability-statistics#block-not-87c108)，我们有
> 
> ```math
> \frac{\eta_{n}-np}{\sqrt{ np(1-p) }}=\frac{\left(\displaystyle \sum_{i=1}^{n}X_{i} \right) - np}{\sqrt{np(1-p)}} \xrightarrow{d} N(0,1),
> ```
> 
> 即
> 
> ```math
> \lim_{n\to\infty} P\left( \frac{\eta_{n}- np}{\sqrt{np(1-p)}} \le x \right) = \Phi(x), \quad \forall\, x \in \mathbb{R}.
> ```
> 

#### （三）Lyapunov 定理

::: theorem 定理 6（李雅普诺夫（Lyapunov）定理）

设 $\{X_k\}$ 为独立的随机变量序列，且具有数学期望和方差 $E X_k = \mu_k, \quad D(X_k) = \sigma_k^2 < \infty, \quad k = 1, 2, \cdots$ . 记

```math
B_n^2 = \sum_{k=1}^{n} \sigma_k^2.
```

若存在正数 $\delta$，使得当 $n \to \infty$ 时

```math
\frac{1}{B_n^{2+\delta}} \sum_{k=1}^{n} E \left(\left| X_k - E X_k \right|^{2+\delta}\right) \to 0
```

则有
```math
\frac{1}{B_{n}}\sum_{k=1}^{n} (X_k - \mu_k)\xrightarrow{d} N(0,1)
```
即

```math
\lim_{n\to\infty} P\left\{ \frac{1}{B_{n}}\sum_{k=1}^{n} (X_k - \mu_k) \le x \right\} =\int_{-\infty}^{x} \frac{1}{\sqrt{ 2\pi }}e^{-t^{2}/2}dt= \Phi(x), \quad \forall\, x \in \mathbb{R}.
```
:::

::: definition 定义（Lindeberg 条件）

如果独立随机变量序列 $\{X_n, n \in \mathbb{N}\}$ 同上述定理，并且对任何 $\tau > 0$，都有

```math
\lim_{n\to\infty} \frac{1}{B_n^2} \sum_{k=1}^{n} E\bigg[ (X_k - \mu_k)^2 \, \mathbf{1}\big( \Big|X_k - \mu_k\Big| \ge \tau B_n \big) \bigg] = 0,
```
其中指示函数 $\mathbf{1}\big(|X_k-\mu_k|\ge \tau B_n\big)=\begin{cases}1, &|X_k-\mu_k|\ge \tau B_n\\0, &|X_k-\mu_k|< \tau B_n \end{cases}$

则称该随机变量序列满足 **Lindeberg 条件**。
:::

::: theorem 定理 7

设随机变量序列 $\{X_n\}$ 满足 Lindeberg 条件，即
```math
\lim_{n\to\infty} \frac{1}{B_n^2} \sum_{k=1}^{n} E\bigg[ (X_k - \mu_k)^2 \, \mathbf{1}\big( \Big|X_k - \mu_k\Big| \ge \tau B_n \big) \bigg] = 0,
```
则 $\{X_n\}$ 满足中心极限定理，即下式成立。

```math
\lim_{n\to\infty} P\left\{ \frac{1}{B_{n}}\sum_{k=1}^{n} (X_k - \mu_k) \le x \right\} =\int_{-\infty}^{x} \frac{1}{\sqrt{ 2\pi }}e^{-t^{2}/2}dt= \Phi(x), \quad \forall\, x \in \mathbb{R}.
```
:::

定理 7 说明只要各项独立、方差有限、且没有一项能主导总方差，正态性就会出现。

## 6 样本与抽样分布

### 6.1 数理统计的基本概念

#### （一）样本与分布

总体与个体：研究对象某项数量指标的全体称为总体.  构成总体的每个成员称为个体.

样本：在相同条件下对总体 $X$ 进行 $n$ 次简单随机抽样, 得到的 $n$ 个观察结果，即为 $X_{1},X_{2},\cdots,X_{n}$.  称 $X_{1}, X_{2}, \cdots, X_{n}$ 为来自总体 $X$ 的一个简单随机样本（简称样本），如果：$X_{1}, X_{2}, \cdots, X_{n}$ 相互独立且同分布于总体 $X$ .   
- 其中 $n$ 称为样本容量. 
- 抽样得到的一组实数记为 $x_{1}, x_{2}, \cdots, x_{n}$ 称为样本观察值, 简称样本值.

::: definition 定义（经验分布函数）

设 $X_{1}, X_{2}, \cdots, X_{n}$ 为总体 $X$ 的一个样本，其样本值为 $x_{1}, x_{2}, \cdots, x_{n}$ ，则称函数

```math
F _ {n} (x) = \frac {\{x _ {1} , x _ {2} , \cdots , x _ {n} \mathrm{中小于或等于} x \mathrm{的个数} \}}{n} \qquad (- \infty <   x <   + \infty)
```

为样本值 $x_{1},x_{2},\cdots,x_{n}$ 的经验分布函数.
:::

若已知样本值 $x_{1}, x_{2}, \cdots, x_{n}$ 的频数、频率分布表为

| 指标 $X$     | $x_{1}^{*}$        | $x_{2}^{*}$        | ... | $x_{l}^{*}$        |
| ---------- | ------------------ | ------------------ | --- | ------------------ |
| 频数 $n_{i}$ | $n_{1}$            | $n_{2}$            | ... | $n_{l}$            |
| 频率 $f_{i}$ | $\dfrac{n_{1}}{n}$ | $\dfrac{n_{2}}{n}$ | ... | $\dfrac{n_{l}}{n}$ |

其中 $x_{1}^{*}<x_{2}^{*}<\dots<x_{n}^{*}$.  则经验分布函数

```math
F _ {n} (x) = \left\{ \begin{array}{c c} 0, & x <   x _ {1} ^ {*}, \\ \frac {n _ {1} + \cdots + n _ {i}}{n}, & x _ {i} ^ {*} \leq x <   x _ {i + 1} ^ {*}, \quad (i = 1, 2, \dots , l - 1) \\ 1 & x \geq x _ {l} ^ {*}. \end{array} \right.
```

::: theorem 定理  1（格里汶科定理）

对于任意实数 $x$ ，当 $n \to \infty$ 时 $F_{n}(x)$ 以概率 1 一致收敛于分布函数 $F(x)$ .

```math
P\left\{  \lim_{ n \to \infty } \sup_{-\infty<x<\infty}|F_{n}(x)-F(x)|=0\right\}=1
```
:::

即当 $n$ 充分大时，经验分布函数的任一个观察值 $F_{n}(x)$ 是总体分布函数 $F(x)$ 的良好近似，从而实际上可当作 $F(x)$ 来使用。

#### （二）统计量

统计量：不含任何未知参数的样本函数 $g(X_{1}, X_{2}, \cdots, X_{n})$ 称为统计量. 设 $x_{1}, x_{2}, \cdots, x_{n}$ 是对应于样本 $X_{1}, X_{2}, \cdots, X_{n}$ 的样本值，则称 $g(x_{1}, x_{2}, \cdots, x_{n})$ 是 $g(X_{1}, X_{2}, \cdots, X_{n})$ 的观测值，称为统计值.

**常用统计量：** 设总体 $X$ 的 $E(x)=\mu,\ D(x)=\sigma^{2}$，则对于样本  $X_{1}, X_{2}, \cdots, X_{n}$， $EX_{i} = \mu, DX_{i} = \sigma^{2}$：

样本均值 $\displaystyle \overline{X}=\frac{1}{n}\sum_{i=1}^{n}X_{i}$.
- $E(\overline{X})=\mu,\ D(\overline{X})=\dfrac{\sigma^{2}}{n}$

 > ```math
 > \begin{array}{l} E(\overline{X})=E\left( \frac{1}{n}\sum_{i=1}^{n}X_{i} \right)=\frac{1}{n}\sum_{i=1}^{n}E\left( X_{i} \right)=\frac{1}{n}\cdot n\mu=\mu\\ D(\overline{X})=D\left( \frac{1}{n}\sum_{i=1}^{n}X_{i} \right)=\frac{1}{n^{2}}\sum_{i=1}^{n}D(X_{i})=\frac{1}{n^{2}}\cdot n\sigma^{2}=\frac{\sigma^{2}}{n}\end{array}
 > ```

样本方差 $\displaystyle S^{2}=\frac{1}{n-1}\sum_{i=1}^{n}(X_{i}-\overline{X})^{2}=\frac{1}{n-1}\left( \sum_{i=1}^{n}X_{i}^{2}-n\overline{X}^{2} \right)$.

- $\displaystyle E(S^{2})=D(X)=\sigma^{2}$.

 > ```math
 > \begin{array}{r l}  S ^ {2} &  = \frac {1}{n - 1} \sum_ {i = 1} ^ {n} (X _ {i} - \overline {{{X}}}) ^ {2} = \frac {1}{n - 1} \sum_ {i = 1} ^ {n} \left(X _ {i} ^ {2} - 2 X _ {i} \overline {{{X}}} + \overline {{{X}}} ^ {2}\right) \\ & = \frac {1}{n - 1} \left(\sum_ {i = 1} ^ {n} X _ {i} ^ {2} - 2 \overline {{{X}}} \sum_ {i = 1} ^ {n} X _ {i} + n \overline {{{X}}} ^ {2}\right) \\  &  = \frac {1}{n - 1} \left(\sum_ {i = 1} ^ {n} X _ {i} ^ {2} - 2 n \overline {{{X}}} ^ {2} + n \overline {{{X}}} ^ {2}\right) = \frac {1}{n - 1} \left(\sum_ {i = 1} ^ {n} X _ {i} ^ {2} - n \overline {{{X}}} ^ {2}\right) \end{array}
 > ```
  > ```math
 > \begin{array}{r l} E(S)^{2}&=E\left[ \frac{1}{n-1}\left( \sum_{i=1}^{n}X_{i}^{2}-n\overline{X}^{2} \right) \right]=\frac{1}{n-1}\left[ \sum_{i=1}^{n}E(X_{i}^{2})-nE(\overline{X}^{2}) \right] \\ &=\frac{1}{n-1}\left[ \sum_{i=1}^{n}(\sigma^{2}+\mu^{2})-n\left( \frac{\sigma^{2}}{\mu}+\mu^{2} \right) \right]=\frac{1}{n+1}\cdot(n+1)\sigma^{2}=\sigma^{2}\end{array}
 > ```
 > ```math
 > \text{其中，}\begin{cases}E(X_{i}^{2})=D(X_{i})+E^{2}(X_{i})=\sigma^{2}+\mu^{2}, \\ E(\overline{X}^{2})=D(\overline{X})+E^{2}(\overline{X})=\frac{\sigma^{2}}{n}+\mu^{2}.\end{cases}
 > ```

样本标准差 $\displaystyle S=\sqrt{ S^{2} }=\sqrt{ \frac{1}{n-1}\sum_{i=1}^{n}(X_{i}-\overline{X})^{2} }$.

样本 $k$ 阶原点矩 $\displaystyle A_{k}=\frac{1}{n}\sum_{i=1}^{n}X_{i}^{k},\ a_{k}=\frac{1}{n}\sum_{i=1}^{n}x_{i}^{k}$.

- $A_{1}=\overline{X}$

样本 $k$ 阶中心矩 $\displaystyle B_{k}=\frac{1}{n}\sum_{i=1}^{n}(X_{i}-\overline{X})^{k},\ b_{k}=\frac{1}{n}\sum_{i=1}^{n}(x_{i}-\overline{x})^{k}$.

- $B_{2}=\frac{n-1}{n}S^{2}$

### 6.2 抽样分布

统计量的分布称为抽样分布，下面介绍来自正态总体的三大常用统计量的分布.

#### （一）$\chi^2$ 分布

::: definition 定义（$\chi^2$ 分布）

设 $X_{1}, X_{2}, \cdots, X_{n}$ 是来自总体 $N(0,1)$ 的样本，则称统计量

```math
\chi^ {2} = X _ {1} ^ {2} + X _ {2} ^ {2} + \dots + X _ {n} ^ {2}
```

服从自由度为 $n$ 的 $\chi^2$ 分布，记为 $\chi^2 \sim \chi^2(n)$ .
:::

<figure class="obsidian-image obsidian-image--center" style="max-width: 351px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261203-101338.png" alt="image.png" loading="lazy" /></figure>

$\chi^2$ 分布的密度函数：

```math
f(x)=\begin{cases} \dfrac{1}{2^{\frac{n}{2}}\Gamma\left( \frac{n}{2} \right)}x^{\frac{n}{2}-1}e^{-\frac{x}{2}}, & x>0 \\0,  & x<0 \end{cases}. \quad \text{其中，} \Gamma\left( \frac{n}{2} \right)=\int_{0}^{+\infty}x^{\frac{n}{2}-1}e^{-x}\mathrm{d}x
```

$\chi^2$ 分布的上 $\alpha$ 分位点：

- 设 $\chi^2\sim \chi^2 (n)$ ，对给定的 $\alpha (0 < \alpha < 1)$ ，若有 $\chi_{\alpha}^{2}(n) > 0$ 满足 $P\{\chi^2 >\chi_\alpha^2 (n)\} = \alpha$ ，则称 $\chi_{\alpha}^{2}(n)$ 为 $\chi^2 (n)$ 分布的上 $\alpha$ 分位点.

$\chi^2$ 分布的性质：

- 可加性：设 $\chi_1^2\sim \chi^2 (n_1),\ \chi_{2}^{2}\sim \chi^{2}(n_{2})$ ，且 $\chi_1^2,\ \chi_2^2$ 独立，则 $\chi_1^2 +\chi_2^2\sim \chi^2 (n_1 + n_2)$；

- 数学期望和方差：若 $\chi^{2}\sim \chi^{2}(n)$，则 $E(\chi^{2})=n,\ D(\chi^{2})=2n$

> ```math
> \begin{array}{l}E(\chi^{2})=\sum_{i=1}^{n}E(X_{i}^{2})=\sum_{i=1}^{n}[D(X_{i})+E^{2}(X_{i})]=n\\ D(\chi^{2})=\sum_{i=1}^{n}D(X_{i}^{2})=\sum_{i=1}^{n}[E(X_{i}^{4})-E^{2}(X_{i}^{2})]=n(3-1)=2n\\ \text{其中，} E(X_{i}^{4})=\int_{-\infty}^{\infty}x^{4} \frac{1}{\sqrt{ 2\pi} }e^{-x^{2}/2}\mathrm{d}x=3 \end{array}
> ```

#### （二）$t$ 分布

::: definition 定义（$t$ 分布）

设 $X \sim N(0,1)$ ， $Y \sim \chi^2(n)$ ，且 $X, Y$ 独立，则称随机变量

```math
t = \frac {X}{\sqrt {Y / n}}
```

服从自由度为 $n$ 的 $t$ 分布，记为 $t \sim t(n)$
:::

<figure class="obsidian-image obsidian-image--center" style="max-width: 407px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261203-101413.png" alt="image.png" loading="lazy" /></figure>

$t$ 分布的密度函数：

```math
h(t)=\frac{\Gamma\left( \frac{n+1}{2} \right)}{\sqrt{ n\pi }\Gamma\left( \frac{n}{2} \right)}\left( 1+\frac{t^{2}}{n} \right)^{- \frac{n+1}{2}}, \quad -\infty<t<+\infty
```

$t$ 分布的上 $\alpha$ 分布点：

- 对于给定的 $\alpha\in (0,1)$ ，称满足 $P\{t > t_{\alpha}(n)\} = \alpha$ 的点 $t_{\alpha}(n)$ 为 $t(n)$ 分布的上 $\alpha$ 分位点

$t$ 分布的性质：

- 数学期望和方差：若 $t\sim t(n)$，则 $E(t)=0,\ D(t)=\dfrac{n}{n-2}$ $(n > 1)$ ；
	- 自由度 $n = 1$ 的 $t$ 分布是标准柯西分布，它的期望不存在.

- 当 $n\to \infty$ 时，$t(n)\to N(0,1)$，即 $t(n)\xrightarrow{d} N(0,1)$；
	- 一般当自由度 $n \geq 30$ 时，$t$ 分布与标准正态分布 $N(0,1)$ 近似.

- $t$ 分布的概率密度 $f(t)$ 图像为偶函数.
	- 易得 $t_{1 - \alpha}(n) = -t_{\alpha}(n)$ .

#### （三）$F$ 分布

::: definition 定义（$F$ 分布）

设 $X \sim \chi^2(n_1)$ , $Y \sim \chi^2(n_2)$ , 且 $X, Y$ 独立, 则称随机变量

```math
F = \frac {X / n _ {1}}{Y / n _ {2}}
```

服从自由度为 $(n_{1},n_{2})$ 的 $F$ 分布，记为 $F\sim F(n_{1},n_{2})$ ， $n_{1}$ 称为第一自由度， $n_{2}$ 称为第二自由度.
:::

<figure class="obsidian-image obsidian-image--center" style="max-width: 328px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261203-103555.png" alt="image.png" loading="lazy" /></figure>

$F$ 分布的密度函数

```math
f(y)=\begin{cases} \dfrac{\Gamma \big(\frac{ n_{1}+n_{2}}{2} \big)\big( \frac{n_{1}}{n_{2}} \big)^{\frac{n_{1}}{2}}y^{\frac{n_{1}}{2}-1} }{\Gamma \big( \frac{n_{1}}{2} \big) \Gamma \big( \frac{n_{2}}{2} \big)\big( 1+\frac{n_{1}}{n_{2}}y \big)^{\frac{n_{1}+n_{2}}{2}} },  & y>0 \\  0, & y\leq 0\end{cases}
```

$F$ 分布的上 $\alpha$ 分位点：

- 对于给定的 $\alpha (0 < \alpha < 1)$ , 称满足条件 $P\{F > F_{\alpha}(n_1, n_2)\} = \alpha$ 的点 $F_{\alpha}(n_1, n_2)$ 为 $F(n_1, n_2)$ 分布的上 $\alpha$ 分位点.

$F$ 分布的性质

- 若 $F \sim F(n_{1}, n_{2})$ ，则 $\frac{1}{F} \sim F(n_{2}, n_{1})$
	- 易得 $F_{1-\alpha}(n_{1},n_{2})F_{\alpha}(n_{2},n_{1})=1$

### 6.3 正态总体的抽样分布

**单个正态总体**

假设 $X_{1}, X_{2}, \cdots, X_{n}$ 是来自正态总体 $X \sim N(\mu, \sigma^{2})$ 的样本，则：

- $\displaystyle \overline{X}\sim N\left( \mu,\frac{\sigma^{2}}{n} \right)$，$\displaystyle\frac{n-1}{\sigma^{2}}S^{2}\sim \chi^{2}(n-1)$，$\displaystyle\frac {\sum_ {i = 1} ^ {n} (X _ {i} - \mu) ^ {2}}{\sigma^ {2}} \sim \chi^ {2} (n)$，$\displaystyle \frac{\overline{X}-\mu}{S/\sqrt{ n }}\sim t(n-1)$
-  $\overline{X}$ 与 $S^{2}$ 独立

> ```math
> \frac{\overline{X}-\mu}{\sigma/\sqrt{ n }}\sim N(0,1),\ \frac{(n-1)S^{2}}{\sigma^{2}}\sim \chi^{2}(n-1)\implies \frac{\overline{X}-\mu}{S/\sqrt{ n }}\sim t(n-1)
> ```

>  注：由 $\displaystyle\sum_{i=1}^{n}(X_{i}-\overline{X})=0$ ，故 $n$ 个偏差 $X_{1}-\overline{X}, X_{2}-\overline{X}, \cdots, X_{n}-\overline{X}$ 中有 $n-1$ 个为自由变量，第 $n$ 个不可自由取值．故自由度为 $n-1$.

**两个正态总体**

设 $X_{1},\cdots,X_{n_{1}}$ 是取自总体 $X\sim(\mu_{1},\sigma_{1}^{2})$ 的一个样本， $Y_{1},\cdots,Y_{n_{2}}$ 是取自总体 $Y\sim(\mu_{2},\sigma_{2}^{2})$ 的一个样本，且这两个样本相互独立，即假定 $X_{1},\cdots,X_{n_{1}}$ ， $Y_{1},\cdots,Y_{n_{2}}$ 是 $n_{1}+n_{2}$ 个相互独立的随机变量，则

- $\displaystyle\frac{(\overline{X}-\overline{Y})-(\mu_{1}-\mu_{2})}{\sqrt{\frac{\sigma_{1}^{2}}{n_{1}}+\frac{\sigma_{2}^{2}}{n_{2}}}}\sim N(0,1)$，$\displaystyle\frac{S_{1}^{2}/\sigma_{1}^{2}}{S_{2}^{2}/\sigma_{2}^{2}}\sim F(n_{1}-1,n_{2}-1)$
- 当 $\sigma_{1}^{2} = \sigma_{2}^{2} = \sigma^{2}$ 时，有 $\dfrac {(\overline {{{X}}} - \overline {{{Y}}}) - (\mu_ {1} - \mu_ {2})}{S _ {w} \cdot \sqrt {\frac {1}{n _ {1}} + \frac {1}{n _ {2}}}} \sim t (n _ {1} + n _ {2} - 2)$，其中
  ```math
  S _ {1} ^ {2} = \frac {1}{n _ {1} - 1} \sum_ {i = 1} ^ {n _ {1}} (X _ {i} - \overline {{{X}}}) ^ {2}, S _ {2} ^ {2} = \frac {1}{n _ {2} - 1} \sum_ {i = 1} ^ {n _ {2}} (Y _ {i} - \overline {{{Y}}}) ^ {2}, S _ {W} ^ {2} = \frac {(n _ {1} - 1) S _ {1} ^ {2} + (n _ {2} - 1) S _ {2} ^ {2}}{n _ {1} + n _ {2} - 2}
  ```

>  $\overline{X}\sim N\left(\mu_{1},\dfrac{\sigma_{1}^{2}}{n_{1}}\right),\overline{Y}\sim N\left(\mu_{2},\dfrac{\sigma_{2}^{2}}{n_{2}}\right),\overline{X}$ 与 $\overline{Y}$ 独立，故 $\overline{X}-\overline{Y}\sim N\left(\mu_{1}-\mu_{2},\dfrac{\sigma_{1}^{2}}{n_{1}}+\dfrac{\sigma_{2}^{2}}{n_{2}}\right)$，即
> ```math
> \dfrac{(\overline{X}-\overline{Y})-(\mu_{1}-\mu_{2})}{\sqrt{\frac{\sigma_{1}^{2}}{n_{1}}+\frac{\sigma_{2}^{2}}{n_{2}}}}\sim N(0,1)
> ```
>  $\dfrac{(n_1 - 1)S_1^2}{\sigma_1^2}\sim \chi^2 (n_1 - 1),\dfrac{(n_2 - 1)S_2^2}{\sigma_2^2}\sim \chi^2 (n_2 - 1)$ ，且它们相互独立，故
> 
> ```math
> \frac {\frac {(n _ {1} - 1) S _ {1} ^ {2}}{\sigma_ {1} ^ {2}} / (n _ {1} - 1)}{\frac {(n _ {2} - 1) S _ {2} ^ {2}}{\sigma_ {2} ^ {2}} / (n _ {2} - 1)} = \frac {S _ {1} ^ {2} / \sigma_ {1} ^ {2}}{S _ {2} ^ {2} / \sigma_ {2} ^ {2}} \sim F (n _ {1} - 1, n _ {2} - 1).
> ```
> 由 $\dfrac{(n_1 - 1)S_1^2}{\sigma^2}\sim \chi^2 (n_1 - 1),\dfrac{(n_2 - 1)S_2^2}{\sigma^2}\sim \chi^2 (n_2 - 1)$ ，且相互独立，根据可加性，
> 
> ```math
> \frac {(n _ {1} - 1) S _ {1} ^ {2}}{\sigma^ {2}} + \frac {(n _ {2} - 1) S _ {2} ^ {2}}{\sigma^ {2}} = \frac {(n _ {1} + n _ {2} - 2) S _ {W} ^ {2}}{\sigma^ {2}} \sim \chi^ {2} (n _ {1} + n _ {2} - 2),
> ```
> 
> 由 $\dfrac{(\overline{X} - \overline{Y}) - (\mu_1 - \mu_2)}{\sigma\sqrt{\frac{1}{n_1} + \frac{1}{n_2}}}\sim N(0,1)$ ，且 $\overline{X} -\overline{Y}$ 与 $S_{W}^{2}$ 相互独立，故
> 
> ```math
> \frac {\frac {(\bar {X} - \bar {Y}) - (\mu_ {1} - \mu_ {2})}{\sigma \sqrt {\frac {1}{n _ {1}} + \frac {1}{n _ {2}}}}}{{\sqrt {\frac {(n _ {1} + n _ {2} - 2) S _ {w} ^ {2}}{\sigma^ {2}} / (n _ {1} + n _ {2} - 2)}}} = \frac {(\bar {X} - \bar {Y}) - (\mu_ {1} - \mu_ {2})}{S _ {w} \cdot \sqrt {\frac {1}{n _ {1}} + \frac {1}{n _ {2}}}} \sim t (n _ {1} + n _ {2} - 2).
> ```

## 7 点估计

### 7.1 点估计

#### （一）点估计

::: definition 定义（点估计）

设总体分布函数 $F(x; \theta)$ 的形式为已知,  但其中 $\theta$ 是待估参数, $X_{1}, X_{2}, \cdots, X_{n}$ 为总体 $X$ 的一个样本, 其样本值为 $x_{1}, x_{2}, \cdots, x_{n}$ . 

点估计即构造一个适当的统计量 $\hat{\theta} = \theta (X_{1}, X_{2}, \cdots, X_{n})$ , 用它的观察值 $\hat{\theta} = \theta (x_{1}, x_{2}, \cdots, x_{n})$ 作为未知参数 $\theta$ 的近似值. 

称 $\hat{\theta} = \theta (X_{1}, X_{2}, \cdots, X_{n})$ 为 $\theta$ 的估计量, $\hat{\theta} = \theta (x_{1}, x_{2}, \cdots, x_{n})$ 为 $\theta$ 的估计值.
:::

::: definition 定义（矩估计）

用样本矩估计同阶的总体矩，用样本矩的函数估计总体矩的函数，这种估计法称为参数的矩估计.
:::

估计 k 个未知参数 $\theta_{1}, \theta_{2}, \cdots, \theta_{n}$ ， $X_{1}, X_{2}, \cdots, X_{n}$ 为来自总体 $X$ 样本，令

```math
\frac {1}{n} \sum_ {i = 1} ^ {n} X _ {i} ^ {l} = E X ^ {l} (l = 1, 2,..., k),
```

解得 $\hat{\theta}_{l}=\theta(X_{1},...,X_{n}),\quad l=1,2,...,k.$  注：

1) 矩估计使用前提是有关的总体矩存在；使用中心矩和原点矩均可.

2) 用样本一阶原点矩 $\overline{X}$ 估计期望 $EX$ ，用样本二阶中心矩 $\displaystyle\frac{1}{n} \sum_{i=1}^{n} (X_i - \overline{X})^2$ 估计方差 $DX$ .

#### （二）最大似然估计

使得当前样本值 $x_{1}, x_{2}, \cdots, x_{n}$ 出现的概率最大的参数值 $\hat{\theta}=\theta(x_{1}, \cdots, x_{n})$ ，作为参数 $\theta$ 的最大似然估计.

::: definition 定义（似然函数）

离散型总体 $X$ 设 $P\{X = a_i\} = p(a_i;\theta), i = 1,2,\dots,\theta \in \Theta$ ，则称下函数为该总体的似然函数.

```math
L (\theta) = L (x _ {1}, \dots , x _ {n}; \theta) = \prod_ {i = 1} ^ {n} p (x _ {i}; \theta)
```

连续型总体 $X$ 设 $X \sim f(x; \theta)$ , $\theta \in \Theta$ , 则称下函数为该总体的似然函数.

```math
L (\theta) = L (x _ {1}, \dots , x _ {n}; \theta) = \prod_ {i = 1} ^ {n} f (x _ {i}; \theta)
```
:::

注：将似然函数 $L(\theta)$ 理解为 “待估函数为 $\theta$ 时，恰好取到样本值 $x_{1},\cdots,x_{n}$ ”的概率.

::: definition 定义（最大似然估计）

固定样本值 $x_{1}, x_{2}, \cdots, x_{n}$ ，在 $\theta \in \Theta$ 内使似然函数 $L(\theta) = L(x_{1}, \cdots, x_{n}; \theta)$ 达到最大的参数值 $\theta(x_{1}, \cdots, x_{n})$ ，作为参数 $\theta$ 的估计值.
:::

::: theorem 定理（最大似然估计不变性）

设 $\hat{\theta}$ 是未知参数 $\theta$ 的最大似然估计，函数 $g(\theta)$ 具有单值反函数，则 $g(\hat{\theta})$ 是参数 $g(\theta)$ 的最大似然估计量.
:::

注：设总体 $X \sim N\left(\mu, \sigma^2\right)$ （$\mu, \sigma^2$ 都未知），则 $EX = \mu$ 最大似然估计为 $\overline{X}$ ，$DX = \sigma^2$ 的最大似然估计为 $\displaystyle\frac{1}{n} \sum_{i=1}^{n} (X_i - \overline{X})^2$ 。

**步骤（以连续型总体 $X \sim f(x; \theta)$ 为例）**

1) 构造似然函数 $\displaystyle L(\theta)=L(x_{1},\cdots,x_{n};\theta)=\prod_{i=1}^{n}f(x_{i};\theta)$ ;

2) 取对数 $\displaystyle \ln L(\theta)=L(x_{1},\cdots,x_{n};\theta)=\sum_{i=1}^{n}\ln f(x_{i};\theta)$ ;

3) 解似然方程 $\displaystyle \frac{d[\ln L(\theta)]}{d\theta} = 0$ ，得驻点即为最大似然估计 $\hat{\theta}$ .

多个参数即解似然方程 $\displaystyle\frac{\partial\ln L(\theta_{1},\dots,\theta_{k})}{\partial(\theta_{1},\dots,\theta_{k})}=0$ ，得驻点即为最大似然估计 $(\hat{\theta}_{1},\dots,\hat{\theta}_{k})$ .

### 7.2 估计量的评选标准

1. 无偏性: 设 $\hat{\theta} = \theta (X_{1}, X_{2}, \cdots, X_{n})$ 是未知参数 $\theta$ 的估计量，若 $E(\hat{\theta})$ 存在，且对 $\forall \theta \in \Theta$ 有 $E(\hat{\theta}) = \theta$，则称 $\hat{\theta}$ 是 $\theta$ 的渐进无偏估计量，称 $\hat{\theta}$ 具有无偏性.

2. 有效性: 设 $\hat{\theta}_{1} = \theta_{1}(X_{1}, X_{2}, \cdots, X_{n})$ 与 $\hat{\theta}_{2} = \theta_{2}(X_{1}, X_{2}, \cdots, X_{n})$ 都是 $\theta$ 的无偏估计量，若有 $D(\hat{\theta}_{1}) < D(\hat{\theta}_{2})$，则称 $\hat{\theta}_{1}$ 比 $\hat{\theta}_{2}$ 更有效.

3. 一致性：设 $\hat{\theta}_{n}=\hat{\theta}(x_{1},x_{2},\dots,x_{n})$ 是 $\theta$ 的估计量，若对 $\forall \theta \in \Theta$，有 $\displaystyle\lim_{n\to \infty}P\left\{\left|\hat{\theta}_{n} -\theta \right| < \varepsilon \right\} = 1$，即 $\hat{\theta}_{n}\xrightarrow{P}\theta$ ，则称 $\hat{\theta}$ 是 $\theta$ 的一致估计量.

注：若 $E(\hat{\theta}_{n})\to \theta$，$D(\hat{\theta}_{n})\to 0$（当 $n\to \infty$）时，则称 $\hat{\theta}_{n}$ 为 $\theta$ 的一直估计.

### 7.3 区间估计

::: definition 定义（置信区间）

设总体 X 的分布中含有一个未知参数 $\theta$ 。若对于给定的概率 $1 - \alpha (0 < \alpha < 1)$ ，存在两个统计量 $\hat{\theta}_{1} = \hat{\theta}_{1}(X_{1}, X_{2}, \cdots, X_{n})$ 与 $\hat{\theta}_{2} = \hat{\theta}_{2}(X_{1}, X_{2}, \cdots, X_{n})$ ，使得

```math
P \left\{\hat {\theta} _ {1} \leq \theta \leq \hat {\theta} _ {2} \right\} = 1 - \alpha
```

则随机区间 $\left(\hat{\theta}_1, \hat{\theta}_2\right)$ 称为参数 $\theta$ 的置信水平(或置信度)为 $1 - \alpha$ 的置信区间（或区间估计）， $\hat{\theta}_1$ 称为置信下限， $\hat{\theta}_2$ 称为置信上限， $1 - \alpha$ 称为置信水平.
:::

注：

1. 置信区间的含义：$(\hat{\theta}_{1},\hat{\theta}_{2})$ 包含真值 $\theta$ 的概率为 $1-α$.

2. 在一些实际问题中，人们只关心未知参数的一个下限或上限。当 $P\{\theta > \hat{\theta}\} = 1 - \alpha$ 时，称 $\hat{\theta}$ 为 $\theta$ 置信水平为 $1 - \alpha$ 的单侧置信下限。同理有单侧置信上限。

#### （一）枢轴量法

**步骤（枢轴量法解单未知函数问题）：**

1) 构造样本 $X_{1},X_{2},\dots,X_{n}$ 和未知参数 $\theta$ 的函数 $J=J(X_{1},X_{2},\dots,X_{n}; \theta)$，且枢轴量 $J$ 的分布已知；

2) 对于给定的置信水平 $1-\alpha$，利用 $J$ 的分布，确定两个常数 $a,b$ 使得 $P\left\{ a<J<b \right\}=1-\alpha$

3) 由 $a<J(X_{1},X_{2},\dots ,X_{n}; \theta)<b$ 解得 $\theta$ 的范围 $(\hat{\theta}_{1},\hat{\theta}_{2})$ 即为 $\theta$ 的 $1-\alpha$ 置信区间

注：枢轴量只能含有一个未知参数 $\theta$ .

#### （二）一个正态总体参数的区间估计

**一个正态总体 $X\sim N(\mu,\sigma^{2})$ 的待估参数的置信区间**

| 待估参数          | 条件            | 统计量（枢轴量）                                                | 双侧置信区间                                                                                                                               |
| ------------- | ------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 均值 $\mu$      | $\sigma^2$ 已知 | $$\frac{\overline{X}-\mu}{\sigma/\sqrt{n}}\sim N(0,1)$$ | $$\left(\overline{X}-u_{\frac{\alpha}{2}}\frac{\sigma}{\sqrt{n}},\;\overline{X}+u_{\frac{\alpha}{2}}\frac{\sigma}{\sqrt{n}}\right)$$ |
| ^             | $\sigma^2$ 未知 | $$\frac{\overline{X}-\mu}{S/\sqrt{n}}\sim t(n-1)$$      | $$\left(\overline{X}-t_{\frac{\alpha}{2}}(n-1)\frac{S}{\sqrt{n}},\;\overline{X}+t_{\frac{\alpha}{2}}(n-1)\frac{S}{\sqrt{n}}\right)$$ |
| 方差 $\sigma^2$ | $\mu$ 未知      | $$\frac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$$            | $$\left(\frac{(n-1)S^2}{\chi_{\frac{\alpha}{2}}^2(n-1)},\;\frac{(n-1)S^2}{\chi_{1-\frac{\alpha}{2}}^2(n-1)}\right)$$                 |

> 当均值 $\mu$ 未知，方差 $\sigma^{2}$ 已知时，均值 $\mu$ 的置信区间
> 
> 1. 构造枢轴量 $J=(X_{1},\dots,X_{n};\mu)=\dfrac{\overline{X}-\mu}{\sigma/\sqrt{ n }}\sim N(0,1)$ 
> 2. 对于置信水平 $1-\alpha$，由于 $J\sim N(0,1)$，得 $P\left\{ -u_{\frac{\alpha}{2}}<J<u_{\frac{\alpha}{2}} \right\}=1-\alpha$
> 3. $\displaystyle-u_{\frac{\alpha}{2}}<\dfrac{\overline{X}-\mu}{\sigma/\sqrt{ n }}<u_{\frac{\alpha}{2}}\implies \overline{X}-\frac{\sigma}{\sqrt{ n }}u_{\frac{\alpha}{2}}<\mu<\overline{X}+\frac{\sigma}{\sqrt{ n }}u_{\frac{\alpha}{2}}$ 
> 4. 记作 $\mu\in\left( \overline{X}\pm \dfrac{\sigma}{\sqrt{ n }}u_{\frac{\alpha}{2}} \right)$
> 
> 当均值 $\mu$ 未知，方差 $\sigma^{2}$ 未知时，均值 $\mu$ 的置信区间
> 
> 1. 构造枢轴量 $J=(X_{1},\dots,X_{n};\mu)=\dfrac{\overline{X}-\mu}{S/\sqrt{ n }}\sim t(n-1)$ 
> 2. 对于置信水平 $1-\alpha$，得 $P\left\{ -t_{\frac{\alpha}{2}}(n-1)<J<t_{\frac{\alpha}{2}}(n-1) \right\}=1-\alpha$
> 3. $\displaystyle-t_{\frac{\alpha}{2}}(n-1)<\dfrac{\overline{X}-\mu}{S/\sqrt{ n }}<t_{\frac{\alpha}{2}}(n-1)\implies \overline{X}-\frac{S}{\sqrt{ n }}t_{\frac{\alpha}{2}}(n-1)<\mu<\overline{X}+\frac{S}{\sqrt{ n }}t_{\frac{\alpha}{2}}(n-1)$ 
> 4. 记作 $\mu\in\left( \overline{X}\pm \dfrac{S}{\sqrt{ n }}t_{\frac{\alpha}{2}}(n-1) \right)$
> 
> 当均值 $\mu$ 未知，方差 $\sigma^{2}$ 未知时，方差 $\sigma^{2}$  的置信区间
> 
> 1. 构造枢轴量 $J=(X_{1},\dots,X_{n};\mu)=\dfrac{(n-1)S^2}{\sigma^{2}}\sim X^{2}(n-1)$ 
> 2. 对于置信水平 $1-\alpha$，得 $P\left\{ \chi^{2}_{1-\frac{\alpha}{2}}(n-1)<J<\chi^{2}_{\frac{\alpha}{2}}(n-1) \right\}=1-\alpha$
> 3. $\displaystyle\chi^{2}_{1-\frac{\alpha}{2}}(n-1)<\dfrac{(n-1)S^2}{\sigma^{2}}<\chi^{2}_{\frac{\alpha}{2}}(n-1)\implies \frac{(n-1)S^{2}}{\chi^{2}_{\frac{\alpha}{2}}(n-1)}<\sigma^{2}<\frac{(n-1)S^{2}}{\chi^{2}_{1-\frac{\alpha}{2}}(n-1)}$ 
> 4. 记作 $\displaystyle\sigma^{2}\in\left( \frac{(n-1)S^{2}}{\chi^{2}_{\frac{\alpha}{2}}(n-1)},\frac{(n-1)S^{2}}{\chi^{2}_{1-\frac{\alpha}{2}}(n-1)} \right)$
> 
#### （三）两个正态总体参数的区间估计

**两个正态总体 $X\sim N(\mu_{1},\sigma^{2}_{1}),\ Y\sim N(\mu_{2},\sigma^{2}_{2})$ 的待估参数的置信区间**

| 待估参数                                       | 条件                                                   | 统计量（枢轴量）                                                                                                            | 双侧置信区间                                                                                                                                    |
| ------------------------------------------ | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 均值差<br>$$\mu_1-\mu_2$$                     | $\sigma_1^2,\sigma_2^2$ 已知                           | $$\frac{\overline{X}-\overline{Y}-(\mu_1-\mu_2)}{\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}}\sim N(0,1)$$ | $$\left((\overline{X}-\overline{Y})\pm u_{\alpha/2}\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}},\right)$$                         |
| ^                                          | $\sigma_1^2,\sigma_2^2$ 未知,但 $\sigma_1^2=\sigma_2^2$ | $$\frac{\overline{X}-\overline{Y}-(\mu_1-\mu_2)}{S_w\sqrt{\frac{1}{n_1}+\frac{1}{n_2}}}\sim t(\nu)$$                | $$\left((\overline{X}-\overline{Y})\pm t_{\alpha/2}(\nu)S_w\sqrt{\frac{1}{n_1}+ \frac{1}{n_2}},\right)$$                                  |
| 方差比 <br>$$\dfrac{\sigma_1^2}{\sigma_2^2}$$ | $\mu_1,\mu_2$ 均未知                                    | $$\frac{S_1^2/\sigma_1^2}{S_2^2/\sigma_2^2}\sim F(n-1,m-1)$$                                                        | $$\left( \frac{S_{1}^{2}/S_{2}^{2}}{F_{\frac{\alpha}{2}}(n-1,m-1)} ,\frac{S_{1}^{2}/S_{2}^{2}}{F_{1-\frac{\alpha}{2}}(n-1,m-1)} \right)$$ |

> $S_{w}^{2}=\dfrac{(n_{1}-1)S_{1}^{2}+(n_{2}-1)S_{2}^{2}}{(n_{1}-1)+(n_{2}-1)},\ \nu=(n_{1}-1)+(n_{2}-1)$ .  不再做证明

## 8 假设检验

### 8.1 假设检验

假设检验的基本思想：

“小概率事件原理”，即小概率事件在一次试验中几乎不可能发生，如果发生，则有理由认为假设不成立，从而拒绝假设.

::: definition 定义（假设检验）

先对总体分布中某些未知参数作某种假设, 然后由所抽取的样本构造合适的统计量, 对假设的真伪进行判断, 并作出接受或拒绝决定的问题, 称为假设检验. 提出的假设称为原假设, 记作 $H_{0}$ , 与原假设对立的假设称为备择假设, 记作 $H_{1}$ .
:::

下表给出显著性水平 $\alpha$ 下的检验。每个单元格内的三行依次对应**双侧检验、右侧检验、左侧检验**，原假设、备择假设和拒绝域逐行对应。

采用**上侧分位数**约定：$u_p$、$t_p(k)$、$\chi_p^2(k)$、$F_p(k_1,k_2)$ 的右尾概率均为 $p$。各样本均为来自相应正态总体的简单随机样本，两个总体的样本相互独立；统计量所列分布均在原假设的等号边界处成立。$S^2,S_1^2,S_2^2$ 为以样本容量减一为分母的样本方差。

### 8.2 正态总体的假设检验

#### （一）一个正态总体假设检验

| 条件            | 原假设 $H_0$                                                                                             | 备择假设 $H_1$                                                                                         | 检验统计量                                                                | 拒绝域                                                                                                                                              |
| ------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| $\sigma^2$ 已知 | $$\begin{gathered}\mu=\mu_0\\\mu\leq\mu_0\\\mu\geq\mu_0\end{gathered}$$                               | $$\begin{gathered}\mu\neq\mu_0\\\mu>\mu_0\\\mu<\mu_0\end{gathered}$$                               | $$U=\frac{\overline{X}-\mu_0}{\sigma/\sqrt{n}}\\ \\ \sim N(0,1)$$    | $$\begin{gathered}\lvert U\rvert>u_{\alpha/2}\\U>u_\alpha\\U<-u_\alpha\end{gathered}$$                                                           |
| $\sigma^2$ 未知 | $$\begin{gathered}\mu=\mu_0\\\mu\leq\mu_0\\\mu\geq\mu_0\end{gathered}$$                               | $$\begin{gathered}\mu\neq\mu_0\\\mu>\mu_0\\\mu<\mu_0\end{gathered}$$                               | $$T=\frac{\overline{X}-\mu_0}{S/\sqrt{n}}\\ \\\sim t(n-1)$$          | $$\begin{gathered}\lvert T\rvert>t_{\alpha/2}(n-1)\\T>t_\alpha(n-1)\\T<-t_\alpha(n-1)\end{gathered}$$                                            |
| $\mu$ 已知      | $$\begin{gathered}\sigma^2=\sigma_0^2\\\sigma^2\leq\sigma_0^2\\\sigma^2\geq\sigma_0^2\end{gathered}$$ | $$\begin{gathered}\sigma^2\neq\sigma_0^2\\\sigma^2>\sigma_0^2\\\sigma^2<\sigma_0^2\end{gathered}$$ | $$Q=\frac{\sum_{i=1}^{n}(X_i-\mu)^2}{\sigma_0^2}\\ \\\sim\chi^2(n)$$ | $$\begin{gathered}Q<\chi_{1-\alpha/2}^2(n)\;\text{或}\;Q>\chi_{\alpha/2}^2(n)\\Q>\chi_\alpha^2(n)\\Q<\chi_{1-\alpha}^2(n)\end{gathered}$$         |
| $\mu$ 未知      | $$\begin{gathered}\sigma^2=\sigma_0^2\\\sigma^2\leq\sigma_0^2\\\sigma^2\geq\sigma_0^2\end{gathered}$$ | $$\begin{gathered}\sigma^2\neq\sigma_0^2\\\sigma^2>\sigma_0^2\\\sigma^2<\sigma_0^2\end{gathered}$$ | $$Q=\frac{(n-1)S^2}{\sigma_0^2}\\ \\\sim\chi^2(n-1)$$                | $$\begin{gathered}Q<\chi_{1-\alpha/2}^2(n-1)\;\text{或}\;Q>\chi_{\alpha/2}^2(n-1)\\Q>\chi_\alpha^2(n-1)\\Q<\chi_{1-\alpha}^2(n-1)\end{gathered}$$ |

> **对于正态总体下均值 $\mu$ 的检验**（$U$ 检验、$T$ 检验）
> 
> 1) 提出假设：$H_{0}:\mu=\mu_{0},\ H_{1}:\mu\neq \mu_{0}$
> 
> 2) 选择检验统计量：$\begin{cases}当 \sigma^{2}已知，选 \dfrac{\overline{X}-\mu_{0}}{\sigma/\sqrt{ n }}\sim N(0,1)\ (U检验)\\ 当\sigma^{2}未知，选 \dfrac{\overline{X}-\mu_{0}}{S/\sqrt{ n }}\sim t(n-1)\ (T检验)\end{cases}$
> 
> 3) 得到拒绝域 $\begin{cases}当 \sigma^{2}已知，W=(-\infty,-u_{\frac{\alpha}{2}}) \cup(u_{\frac{\alpha}{2}},+\infty)\\ 当\sigma^{2}未知，W=(-\infty,-t_{\frac{\alpha}{2}}(n-1)) \cup(t_{\frac{\alpha}{2}}(n-1),+\infty)\end{cases}$
> 
> 4) 做出检验.  代入 $\overline{X}, S$ 得到统计量的值，若该值 $\in W$，则拒绝 $H_{0}$
> 
> **正态总体下方差 $\sigma^{2}$ 的检验（$\chi^{2}$ 检验）**
> 
> 1) 提出假设：$H_{0}:\sigma=\sigma_{0},\ H_{1}:\sigma\neq \sigma_{0}$
> 
> 2) 选择检验统计量：$\displaystyle \chi^{2}=\frac{(n-1)S^{2}}{\sigma_{0}^{2}}\sim \chi^{2}(n-1)\ (\chi^{2} 检验)$
> 
> 3) 得到拒绝域 $W=(0,\chi^{2}_{1-\frac{\alpha}{2}}(n-1)) \cup(\chi^{2}_{\frac{\alpha}{2}}(n-1),+\infty)$
> 
> 4) 做出检验.  代入 $S$ 得到统计量的值，若该值 $\in W$，则拒绝 $H_{0}$

#### （二）两个正态总体假设检验

| 条件                             | 原假设 $H_0$                                                                                                   | 备择假设 $H_1$                                                                                               | 检验统计量                                                                                                        | 拒绝域                                                                                                                                                           |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| $\sigma_1^2,\sigma_2^2$ 均已知    | $$\begin{gathered}\mu_1=\mu_2\\\mu_1\leq\mu_2\\\mu_1\geq\mu_2\end{gathered}$$                               | $$\begin{gathered}\mu_1\neq\mu_2\\\mu_1>\mu_2\\\mu_1<\mu_2\end{gathered}$$                               | $$U=\frac{\overline{X}-\overline{Y}}{\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}}\\ \\\sim N(0,1)$$ | $$\begin{gathered}\lvert U\rvert>u_{\alpha/2}\\U>u_\alpha\\U<-u_\alpha\end{gathered}$$                                                                        |
| $\sigma_1^2=\sigma_2^2$ 共同方差未知 | $$\begin{gathered}\mu_1=\mu_2\\\mu_1\leq\mu_2\\\mu_1\geq\mu_2\end{gathered}$$                               | $$\begin{gathered}\mu_1\neq\mu_2\\\mu_1>\mu_2\\\mu_1<\mu_2\end{gathered}$$                               | $$T=\frac{\overline{X}-\overline{Y}}{S_w\sqrt{\frac{1}{n_1}+\frac{1}{n_2}}}\\ \\\sim t(n_1+n_2-2)$$          | $$\begin{gathered}\lvert T\rvert>t_{\alpha/2}(n_1+n_2-2)\\T>t_\alpha(n_1+n_2-2)\\T<-t_\alpha(n_1+n_2-2)\end{gathered}$$                                       |
| $\mu_1,\mu_2$ 均未知              | $$\begin{gathered}\sigma_1^2=\sigma_2^2\\\sigma_1^2\leq\sigma_2^2\\\sigma_1^2\geq\sigma_2^2\end{gathered}$$ | $$\begin{gathered}\sigma_1^2\neq\sigma_2^2\\\sigma_1^2>\sigma_2^2\\\sigma_1^2<\sigma_2^2\end{gathered}$$ | $$F=\frac{S_1^2}{S_2^2}\\ \\\sim F(n_1-1,n_2-1)$$                                                            | $$\begin{gathered}F<F_{1-\alpha/2}(n_1-1,n_2-1)\\\text{或}\;F>F_{\alpha/2}(n_1-1,n_2-1);\\F>F_\alpha(n_1-1,n_2-1)\\F<F_{1-\alpha}(n_1-1,n_2-1)\end{gathered}$$ |

注：其中 $\displaystyle S_{w} = \sqrt{\frac{(n_{1} - 1)S_{1}^{2} + (n_{2} - 1)S_{2}^{2}}{n_{1} + n_{2} - 2}}$

## 9 方差分析与回归分析

### 9.
