---
title: "「复变函数」复习笔记"
---

# 「复变函数」复习笔记

## 2 初等函数

### 2.1 幂指对函数

利用欧拉公式 

```math
e^{i\theta}=\cos \theta+i\sin \theta
```

我们可以延拓出复数域的指数函数，进一步延拓出复数域的对数函数、幂函数。

**指数函数**

```math
e^{z}=e^{x+iy}=e^{x}(\cos y+i\sin y)
```
指数函数的性质：

```math
e^{z_{1}+z_{2}}=e^{zi}e^{z_{2}},  \quad  e^{z_{1}-z_{2}}=e^{z_{1}}/e^{z_{2}}, \quad \left( e^{z} \right)^{k}=e^{kz}
```

复数的指数函数具有周期性，周期为 $2\pi i$

```math
e_{z}=e^{z+2k\pi i},k\in \mathbb{Z}
```

特别地， $1=e^{0}=e^{2k\pi i},k\in \mathbb{Z}$

**对数函数**

```math
\operatorname{Ln} z = \ln|z| + \mathrm{i}\operatorname{Arg}(z) \quad \ln z=\ln |z|+i\arg z
```

$\ln z$ 的实部有 $z$ 的模长决定，虚部等于辐角，$z$ 不能为零.

辐角 $\operatorname{Arg}(z)$ 是多值函数，所以 $\operatorname{Ln} z$ 也是多值函数。辐角取主值 $\arg z$ 时，对数函数也取主值 $\ln z$，所以

```math
\operatorname{Ln} z=\ln z+2k\pi i,k\in \mathbb{Z}
```
对数函数的性质：

```math
\operatorname{Ln}(z_{1}z_{2})=\operatorname{Ln}z_{1}+\operatorname{Ln}z_{2}, \quad \operatorname{Ln}(z_{1}/z_{2})=\operatorname{Ln}z_{1}-\operatorname{Ln}z_{2}
```

但是注意 $\operatorname{Ln}z^{n}\neq n\operatorname{Ln}z$，这是由于 $\displaystyle n\operatorname{Ln}z\subsetneq\underbrace{\operatorname{Ln}z+\dots+\operatorname{Ln}z}_{n 个\operatorname{Ln}z}=\operatorname{Ln}z^{n}$，其中相差虚部取值的大量分支.

**幂函数**

幂函数应当转化为指数和对数进行计算

```math
z^{w}=e^{w\operatorname{Ln}z}
```

因为 $\operatorname{Ln}z$ 是多值的，因此幂函数通常也是多值的。仅当 $w$ 为整数时，幂函数是单值的.

### 2.2 三角函数

**三角函数**

利用欧拉公式，可以得到三角函数的定义

```math
\cos z=\frac{e^{iz}+e^{-iz}}{2}, \quad \sin z=\frac{e^{iz}-e^{-iz}}{2i}, \quad \tan z=\frac{\sin z}{\cos z}
```

三角函数的性质：

```math
\cos (z+2k\pi)=\cos z,k\in \mathbb{Z} \quad \sin (z+2k\pi)=\sin z, k\in \mathbb{Z},  \quad \cos ^{2}z+\sin ^{2}z=1
```

和角公式对于复数也成立，但是复数的三角函数的二范数值可以大于 1：

```math
|\cos z|^2=\cos^2 x+\sinh^2 y,\quad |\sin z|^2=\sin^2 x+\sinh^2 y
```

**反三角函数**

```math
\operatorname{Arccos}z=-i\operatorname{Ln}\left( z+\sqrt{ z^{2}-1 } \right) ,  \quad  \operatorname{Arcsin}z=-i\operatorname{Ln}\left( iz+\sqrt{ 1-z^{2} } \right)
```

**双曲函数**

```math
\cosh z=\frac{e^{z}+e^{-z}}{2} ,  \quad \sinh z=\frac{e^{z}-e^{-z}}{2}
```

双曲函数的性质：

```math
\cosh (z+2k\pi i)=\cosh z,k\in \mathbb{Z} \quad \sinh (z+2k\pi i)=\sinh z, k\in \mathbb{Z},  \quad\cosh^{2} z_{1}-\sinh^{2}z=1
```

由此可写出实虚分解，对 $z=x+iy$：

```math
\begin{matrix}
\cos(x+iy)=\cos x\cosh y-i\sin x\sinh y,   &  \sin(x+iy)=\sin x\cosh y+i\cos x\sinh y \\
\cosh(x+iy)=\cosh x\cos y+i\sinh x\sin y,   &  \sinh(x+iy)=\sinh x\cos y+i\cosh x\sin y
\end{matrix}
```

## 3 导数与解析

### 3.1 极限与连续

**复变函数** $f$

```math
f:\ D\subseteq\mathbb{C}\to \mathbb{C},\qquad z\mapsto w=f(z)
```

用 $z=x_{iy}$ 表示复数，复变函数可也视为两个二元实函数 $u(x,y)$ 和 $v(x,y)$ 的组合：

```math
f(z)=f(x+iy)=u(x,y)+iv(x,y)
```

**复变函数的极限**

若 $z$ 以任何方式趋近于 $\alpha$，$f(z)$ 都趋近于一个确定的值 $A$，则极限存在

```math
\lim_{ z \to \alpha } f(z)=A
```

若写作 $f(z)=u+iv$ 的形式，则 $f(z)$ 极限存在 $\Longleftrightarrow u,v$ 极限同时存在.

```math
\lim_{z\to\alpha}f\left(z\right)=\lim_{\left(x,y\right)\to\left(x_0,y_0\right)}f\left(x+iy\right)=\lim_{\left(x,y\right)\to\left(x_0,y_0\right)}u\left(x+iy\right)+i\cdot\lim_{\left(x,y\right)\to\left(x_0,y_0\right)}v\left(x+iy\right)
```

如果 $f(z),g(z)$ 的极限都存在，则他们的有限次四则运算的极限也存在。极限做相同运算即可.

**复变函数的连续**

$f(z)$ 在 $\alpha$ 处连续，等价于

```math
\lim_{ z \to \alpha } f(z)=f(\alpha)
```

若写作 $f(z)=u+iv$ 的形式，则 $f(z)$ 连续 $\Longleftrightarrow u,v$ 同时连续.

初等函数在定义处均连续（$\ln z$ 在除去原点和负半轴处连续）.

### 3.2 导数与解析

**区域**

- 一个不含边界的范围，称为一个区域，区域和边界合称为闭域；
	
	- 到复数 $\alpha$ 的距离小于 $\delta$ 的范围，称为 $\alpha$ 的邻域。

- 如果区域内部没有洞，称为单连通域，否则为多连通域；

- 如果能用一个图形把区域包起来，则称有界，否则无界.

**可导与解析**

$f(z)$ 在 $\alpha$ 处可导，等价于下列极限存在，且这一极限就是导数 $f'(\alpha)$

```math
f'(\alpha)=\lim_{ z \to \alpha } \frac{f(z)-f(\alpha)}{z-\alpha}
```

- $f(z)$ 在 $\alpha$ 及其邻域处处可导，则称其在 $\alpha$ 处解析；

- 若 $f(z)$ 在一个区域处处可导，则称其为在该区域内的解析函数.

- 若 $f(z)$ 在 $\alpha$ 处不可导，则称 $\alpha$ 为 $f(z)$ 的奇点.

解析函数经有限次的四则、求导运算得到的函数还是解析函数.

由此可知（反向不成立）：
```math
\text{解析}\implies \text{可导}\implies \text{连续}
```

**柯西-黎曼方程（C-R）条件**

$f(z)=u(x,y)+iv(x,y)$ 可导的充要条件是 $u,v$ 可导，且满足 C-R 方程：

```math
\begin{cases}
\displaystyle\frac{ \partial u }{ \partial x }=\frac{ \partial v }{ \partial y } \\
\displaystyle\frac{ \partial u }{ \partial y }=-\frac{ \partial v }{ \partial x }
\end{cases}
 \quad \text{或写作}  \quad 
 \begin{cases}
 u_{x}'=v'_{y} \\
 u'_{y}=-v'_{x}
 \end{cases}
```

若在某点满足，则在该点可导；若在区域内处处满足，则在区域内解析.

同时，若函数可导，则导函数为

```math
f'(z)=\frac{ \partial u }{ \partial x }+i\frac{ \partial v }{ \partial x }=\frac{ \partial v }{ \partial y }-i\frac{ \partial u }{ \partial y }
```

**C-R 条件的复形式**

若将 $f(z)$ 看作 $z$ 和 $\bar{z}$ 的函数，则 C-R 条件可化为

```math
\frac{ \partial f }{ \partial \bar{z} }= 0
```

这说明，如果想让 $f(z)$ 解析，则表达式中不能出现 $\bar{z}$. 

若写作 $f(z)$ 的形式，则复变函数的求导法则和实函数相同.

### 3.3 确定解析函数

**调和函数**

解析函数的实部 $u(x,y)$ 和虚部 $v(x,y)$ 都是调和函数，满足 Laplace 方程

```math
\frac{ \partial ^{2}\varphi }{ \partial x^{2} }+\frac{ \partial ^{2}\varphi }{ \partial y^{2} }=0, \quad  \varphi=u,v
```

另外，$u,v$ 还要满足 C-R 方程，此时称 $v$ 是 $u$ 的共轭调和函数.

注意不能反过来说 $u$ 是 $v$ 的共轭调和函数.

**确定解析函数**

- 对 $u$ 做偏导，得到 $\displaystyle \frac{ \partial u }{ \partial x },\frac{ \partial u }{ \partial v }$；
- 利用条件 $\displaystyle \frac{ \partial u }{ \partial x }=\frac{ \partial v }{ \partial y }$，对 $y$ 求积分，得到 $v$ 的表达式 $\displaystyle v=\int \frac{ \partial u }{ \partial x }\mathrm{d}y+C(x)$；
- 对 $v$ 求偏导，利用条件 $\displaystyle \frac{ \partial u }{ \partial y }=-\frac{ \partial v }{ \partial x }$ 确定 $C(x)$ 的条件；
- 对 $x$ 求积分，代入边界条件后得到最终结果.

事实上，对于结果 $f(z)=u+iv$ ，令 $x=z,y=0$ 即可得到用 $z$ 表示的函数解析式.

## 4 复级数

### 4.1 复数项级数

**复数列的极限**

对于复数列 $\left\{ z_{n} \right\}$， 前 $n$ 项和在 $n\to \infty$ 时的极限就是级数 $\displaystyle \sum_{n=1}^{\infty}z_{n}$. 若极限存在，则称级数收敛，否则称级数发散.

- 等价条件：复数项级数 $\displaystyle \sum_{n=1}^{\infty}z_{n}$ 收敛 $\Longleftrightarrow$ 其实部 $\displaystyle \sum_{n=1}^{\infty}\mathrm{Re}(z_{n})$ 和虚部 $\displaystyle \sum_{n=1}^{\infty}\mathrm{Im}(z_{n})$ 都收敛；
- 必要条件：复数项级数 $\displaystyle \sum_{n=1}^{\infty}z_{n}$ 收敛 $\Longrightarrow$ 复数列 $\left\{ z_{n} \right\}$ 的极限为零，$\displaystyle \lim_{ n \to \infty }z_{n}=0$；
- 充分条件：复数项级数 $\displaystyle \sum_{n=1}^{\infty}z_{n}$ 收敛 $\Longleftarrow$ 实数项级数 $\displaystyle \sum_{i=1}^{\infty}|z_{n}|$ 收敛；
	- 复数项级数 $\displaystyle \sum_{n=1}^{\infty}z_{n}$ 绝对收敛：$\displaystyle \sum_{i=1}^{\infty}|z_{n}|$ 收敛，自然 $\displaystyle \sum_{n=1}^{\infty}z_{n}$ 也收敛；
	- 复数项级数 $\displaystyle \sum_{n=1}^{\infty}z_{n}$ 条件收敛：$\displaystyle \sum_{i=1}^{\infty}|z_{n}|$ 不收敛，但是 $\displaystyle \sum_{n=1}^{\infty}z_{n}$ 收敛.

**实数项级数的判敛法则**

正项级数的判敛法则：

1. 借助 p-级数 $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{p}}$ 判别：$p>1$ 时收敛，$p\leq1$ 时发散；
2. 借助等比级数 $\displaystyle \sum_{n=1}^{\infty}q^{n}$ 判别： $0<q<1$ 时收敛，$q\geq1$ 时发散；

3. 比值判别法：若 $\displaystyle \lim_{ n \to \infty } \frac{a_{n+1}}{a_{n}}=\rho$，$\rho<1$ 时收敛，$\rho > 1$ 时发散；

4. 根植判别法：若 $\displaystyle\lim_{ n \to \infty }\sqrt[n]{ a_{n} }=\rho$，$\rho<1$ 时收敛，$\rho > 1$ 时发散.

交错级数的判敛法则：

1. 若 $a_{n}$ 单调递减且极限为零，则 $\displaystyle \sum_{n=1}^{\infty}(-1)^{n}a_{n}$ 收敛

### 4.2 幂级数

**复变函数项级数**

对于复变函数列 $\left\{ f_{n}(z) \right\}$，也可以定义复变函数项级数 $\displaystyle \sum_{n=1}^{\infty}f_{n}(z)$

代入 $z=\alpha$ 就转化为复数项级数，使其收敛的 $z$ 取值范围，称为收敛域

**幂级数**

下列形式的级数称为幂级数

```math
\sum_{n=0}^{\infty}c_{n}z^{n}=c_{0}+c_{1}z+c_{2}z^{2}+\dots+c_{n}z^{n}+\dots
```

或者更一般的，

```math
\sum_{n=0}^{\infty}c_{n}(z-\alpha)^{n}=c_{0}+c_{1}(z-\alpha)+c_{2}(z-\alpha)^{2}+\dots+c_{n}(z-\alpha)^{n}+\dots
```

**幂级数的收敛域**

幂级数 $\displaystyle\sum_{n=0}^{\infty}c_{n}z^{n}=c_{0}+c_{1}z+c_{2}z^{2}+\dots+c_{n}z^{n}+\dots$ 的收敛域一定是以原点为圆心的“圆”（即 $|z|<R$），此圆的半径 $R$ 称为收敛半径.

- $R=0$：只在原点收敛；
- $0<R<+\infty$：在半径为 $R$ 的圆内绝对收敛，在圆外发散，在边界不一定；
- $R=+\infty$：在整个复平面上绝对收敛.

若两个级数相加减，则所得结果也进行相应的运算，收敛半径取二者较小者。

**阿贝尔定理**

- 若幂级数在 $z=\alpha$ 处发散，则在 $|z|>|\alpha|$ 处一定发散；
- 若幂级数在 $z=\alpha$ 处收敛，则在 $|z|<|\alpha|$ 处一定绝对收敛；
- 若幂级数在 $z=\alpha$ 处条件收敛，则其收敛半径必定为 $|\alpha|$.

**幂级数的收敛半径求解法则**

1. 比值法：若 $\displaystyle\lim_{ n \to \infty }\left| \frac{c_{n+1}}{c_{n}} \right|=\rho$，则收敛半径 $R=\dfrac{1}{\rho}$；

2. 根值法：若 $\displaystyle\lim_{ n \to \infty }\sqrt[n]{ c_{n} }=\rho$，则收敛半径 $R=\dfrac{1}{\rho}$.

## 5 幂级数展开

### 5.1 Taylor 级数

**Taylor 级数**

若 $f(z)$ 在 $z=\alpha$ 处解析，则可在其邻域内展开为 Taylor 级数，且可证明展开方式是唯一的

```math
f(z)=\sum_{n=1}^{\infty} \frac{f^{(n)}(\alpha)}{n!}(z-\alpha)^{n}=f(\alpha)+f'(\alpha)(z-\alpha)+\frac{f''(\alpha)}{2}(z-\alpha)^{2}+\dots
```

Taylor 级数的收敛半径，就是 $\alpha$ 到最近奇点的距离.

**常见 Taylor 级数展开**

```math
\begin{align}
\frac{1}{1-z} & = \sum_{n=1}^{\infty}z^{n}=1+z+z^{2}+\dots & (|z|<1) \\
e^{z} & = \sum_{n=1}^{\infty} \frac{z^{n}}{n!}=1+z+\frac{z^{2}}{2}+\dots & (z\in \mathbb{C}) \\
\sin z & =\sum_{n=1}^{\infty} \frac{(-1)^{n}}{(2n+1)!}z^{2n+1}=z-\frac{z^{3}}{3!}+\frac{z^{5}}{5!}-\dots & (z\in \mathbb{C}) \\
\cos z & =\sum_{n=1}^{\infty} \frac{(-1)^{n}}{(2n)!}z^{2n}=1-\frac{z^{2}}{2}+\frac{z^{4}}{4!}-\dots & (z\in \mathbb{C})
\end{align}
```

**幂级数的运算性质**

- 在共同收敛半径内，两个级数可加减

```math
\sum_{n=1}^{\infty}a_{n}z^{n}+\sum_{n=1}^{\infty}b_{n}z^{n}=\sum_{n=1}^{\infty}(a_{n}+b_{n})z^{n}
```

- 在收敛半径内，可逐项求导或积分，即对于 $\displaystyle f(z)=\sum_{n=1}^{\infty}c_{n}z^{n}$，有

```math
\frac{ \mathrm{d}  }{ \mathrm{d} z }f(z)=\sum_{n=1}^{\infty}\frac{ \mathrm{d}  }{ \mathrm{d} z }(c_{n}z^{n}),  \quad \int f(z) \mathrm{d}z=\sum_{n=1}^{\infty}\int (c_{n}z^{n})\mathrm{d}z
```

### 5.2 Laurent 级数

**Laurent 级数**

若 $f(z)$ 在圆环域 $R_{1}<|z-\alpha|<R_{2}$ 解析，则可将其展开为含有负幂次项的级数，称为洛朗（Laurent）级数

```math
f(z)=\sum_{n=-\infty}^{+\infty}c_{n}(z-\alpha)^{n}=\dots+\frac{c_{-2}}{(z-\alpha)^{2}}+\frac{c_{-1}}{z-\alpha}+c_{0}+c_{1}(z-\alpha)+c_{2}(z-\alpha)^{2}+\dots
```

Laurent 级数展开系数为

```math
c_{n}=\frac{1}{2\pi i}\oint_{C} \frac{f(z)}{(z-\alpha)^{n+1}}\mathrm{d}z
```

若在孤立奇点 $\alpha$ 的去心邻域中展开，则 $c_{-1}$ 称为留数，记作 $\mathrm{Res}[f(z),\alpha]$.

**Laurent 级数的展开技巧**

利用 $\displaystyle\frac{1}{1-z}=\sum_{n=0}^{\infty}z^{n}=1+z+z^{2}+\dots \quad(|z|<1)$

针对 $\displaystyle \frac{1}{z-\alpha}$ 型因子：

- 当 $|z|<|\alpha|$ 时：$\displaystyle \frac{1}{z-\alpha}=-\frac{1}{\alpha}\cdot \frac{1}{1-\frac{z}{\alpha}}=-\sum_{n=0}^{\infty} \frac{z^{n}}{\alpha^{n+1}}$
- 当 $|z|>|\alpha|$ 时：$\displaystyle \frac{1}{z-\alpha}=\frac{1}{z}\cdot \frac{1}{1-\frac{\alpha}{z}}=\sum_{n=0}^{+\infty} \frac{\alpha^{n}}{z^{n+1}}$ 
## 6 留数

### 6.1 奇点的分类

**孤立奇点**

- 奇点：$f(z)$ 不解析的点

- 孤立奇点：$f(z)$ 仅在该处不解析，而在其邻域内处处解析

孤立奇点的分类：

|         |  洛朗级数中的负幂次项  | 函数在该点处的极限 |
| :-----: | :----------: | :-------: |
|  可去奇点   |    不含负幂项     |   存在且有限   |
| $m$ 级极点 | 最多含 $-m$ 次方项 |    为无穷    |
|  本性奇点   |   涵无穷个负幂项    | 不存在，也不为无穷 |

**零点**

零点：$f(z)=0$ 的点

- $m$ 级零点：最早在 $m$ 阶导数不为零的零点

- 例如，$f(z)=(z-\alpha)^{m}g(z)$ 是 $m$ 级零点（$g(z)$ 在 $z=\alpha$ 处解析且 $g(\alpha) \neq 0$）

**零点与奇点的关系**

如果 $\alpha$ 是 $f(z)$ 的 $m$ 级零点、$g(z)$ 的 $n$ 级零点，则 $\alpha$ 是 $\displaystyle \frac{g(z)}{f(z)}$ 的 $m-n$ 级极点（$m>n$）

### 6.2 留数的计算

**留数**

将 $f(z)$ 在孤立奇点 $\alpha$ 的去心领域中展开，系数 $c_{-1}$ 称为留数，记为 $\mathrm{Res}[f(z),\alpha]$

- 可去奇点：留数为零

- $m$ 级极点： $\displaystyle \mathrm{Res}\big[f(z),\alpha\big]=\frac{1}{(m-1)!}\lim_{ z \to \alpha }\left( \frac{ \mathrm{d} ^{m-1} }{ \mathrm{d} z^{m-1} }\big[(z-\alpha)^{m}f(z)\big] \right)$

- 本性奇点：只能做洛朗级数展开

对于一级极点，若 $\displaystyle f(z)=\frac{P(z)}{Q(z)}$，且满足 $P(\alpha)\neq 0,\ Q(\alpha)=0,\ Q'(\alpha)\neq 0$，则有简便公式

```math
\mathrm{Res}[f(z),\alpha]=\frac{P(\alpha)}{Q'(\alpha)}
```

**无穷远点的留数**

无穷远点的留数用下式计算

```math
\mathrm{Res}[f(z),\infty]=-\mathrm{Res}\left[ \frac{1}{z^{2}}f\left( \frac{1}{z} \right) ,0 \right]
```

若奇点数量有限，则包含无穷远点在内，所有奇点的留数之和为零

## 7 复变函数积分

### 7.1 非环路积分

**原函数法**

对于解析函数 $f(z)$，若写作 $\displaystyle\int_{\alpha}^{\beta}f(z)\mathrm{d}z$ 的形式，一般可直接找原函数 $F(x)$ 进行计算

```math
\int_{\alpha}^{\beta}f(z)\mathrm{d}z=F(x)\bigg|_{\alpha}^{\beta}=F(\beta)-F(\alpha)
```

**参数方程法**

对于非解析函数 $f(z)$ 的线积分 $\displaystyle \int_{C}f(z)\mathrm{d}z$，通常使用参数方程法.

将自变量写成 $z=x+iy$ 的形式，然后用参数方程形式表达：$C:\begin{cases}x=x(\theta) \\y=y(\theta)\end{cases},\theta\in[0,1]$

```math
\int_{C}f(z)\,\mathrm{d}z
=\int_{0}^{1}f(z(\theta))z'(\theta)\,\mathrm{d}\theta
=\int_{0}^{1}\Bigl[\bigl(u x'-v y'\bigr)+i\bigl(u y'+v x'\bigr)\Bigr]\mathrm{d}\theta
```

### 7.2 环路积分

**留数定理**

若 $f(z)$ 在闭曲线 $C$ 及其内部仅有有限个孤立奇点 $\alpha_{k}$，其余部分处处解析，则

```math
\oint_{C}f(z)\mathrm{d}z=2\pi i\sum_{k}\mathrm{Res}[f(z),\alpha_{k}]
```

留数定理可以替代的的一大堆结论

| 柯西-古萨基本定理（$C$ 内部解析）                                                                                     | 柯西积分公式（对于一级奇点）                                                                          |
| ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| $$\oint_{C}f(z)\mathrm{d}z=0$$                                                                          | $$\oint_{C} \frac{f(z)}{z-\alpha}\mathrm{d}z=2\pi if(\alpha)$$                          |
| **明星公式（$C$ 为环绕 $\alpha$ 的环路）**                                                                          | **高阶导数公式（对于 $m$ 级极点）**                                                                  |
| $$\oint _{C} \frac{1}{(z-\alpha)^{n}}\mathrm{d}z=\begin{cases}2\pi i, & n=1 \\0, & n\neq 1\end{cases}$$ | $$\oint_{C} \frac{f(z)}{(z-\alpha)^{n+1}}\mathrm{d}z=\frac{2\pi i}{n!}f^{(n)}(\alpha)$$ |
| **符合闭路定理：如果 $C$ 内有多个奇点，**                                                                               | **等于环绕每个奇点的环路积分相加**                                                                     |

### 7.3 实函数中的应用

**有理函数积分**

计算 $\displaystyle \int_{-\infty}^{+\infty}R(x)\mathrm{d}x$，其中 $\displaystyle R(x)=\frac{P(x)}{Q(x)}$ 在实轴上解析，分母比分子至少高两次

```math
\int_{-\infty}^{+\infty}R(x)\mathrm{d}x=2\pi i\sum_{上半平面}\mathrm{Res}[R(z),\alpha_{k}]
```

计算 $a_{n}=\displaystyle \int_{-\infty}^{+\infty}R(x)\cos nx \mathrm{d}x$ 或 $\displaystyle b_{n}=\int_{-\infty}^{+\infty}R(x)\sin ax\mathrm{d}x$，其中 $\displaystyle R(x)=\frac{P(x)}{Q(x)}$ 在实轴上解析，分母比分子至少高一次

```math
\int_{-\infty}^{+\infty}R(x)e^{nix}\mathrm{d}x=2\pi i\sum_{上半平面}\mathrm{Res}[R(z)e^{niz},\alpha_{k}]
```

结果的实部对应前者 $a_{n}$ 型，虚部对应后者 $b_{n}$ 型

## 8 共形映射

### 8.1 基本概念

**函数映射**

函数 $w=f(z)$ 创建了自变量 $z$ 与因变量 $w$ 之间的映射

```math
f:\ D\subseteq\mathbb{C}\to \mathbb{C},\qquad z\mapsto w=f(z)
```
- 一个点会被映射为另一个点
- 一条曲线会被映射为另一条曲线
- 一个区域会被映射为另一个区域

对于单叶解析函数，可以只考虑边界的映射关系，然后用特殊点判断待求区域位于哪一侧

<figure class="obsidian-image obsidian-image--center" style="max-width: 351px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261115-121526.png" alt="20261115-121526.png" loading="lazy" /></figure>

**导数的几何意义**

考虑曲线的映射关系，对于解析函数，若在 $z=z_{0}$ 处导数不为零，则

- 伸长率是导数的模长
- 转动角是导数的辐角

这一关系与曲线的形状和方向无关

<figure class="obsidian-image obsidian-image--center" style="max-width: 340px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261115-131507.png" alt="20261115-131507.png" loading="lazy" /></figure>

**共形映射**

如果函数 $f(z)$ 在 $z=z_{0}$ 处是共形映射的条件是：

- 在这一点解析
- 导数不为零
- 在其领域内一一映射

如果在整个区域内都符合这三个条件，则称为整个区域的共形映射.

::: definition 定义（共形映射）

设 $f:D\subseteq\mathbb C\to\mathbb C$ 为在 $z_0\in D$ 的邻域内解析的函数，且 $f'(z_0)\ne 0$。

对任意经过 $z_0$ 的正则光滑曲线 $\gamma(t)$，若 $\gamma(t_0)=z_0$，则其像曲线 $\widetilde{\gamma}(t)=f(\gamma(t))$ 在 $w_0=f(z_0)$ 处的切向量满足

```math
{\widetilde{\gamma}'(t_0)=f'(z_0)\gamma'(t_0)=ae^{i\varphi}\gamma'(t_0)}
```

其中 $a=|f'(z_0)|>0$，$\varphi=\arg f'(z_0)$。

因此，经过 $z_0$ 的所有曲线的切向量均旋转相同角度 $\varphi$，并缩放相同比例 $a$，从而保持曲线之间的有向夹角不变。称 $f$ 在 $z_0$ 处为共形映射（保角映射）。
:::

### 8.2 分式线性映射

**分式线性映射**

```math
f(z)=\frac{az+b}{cz+d} \quad \left( \left| \begin{matrix}a&b\\c&d\end{matrix} \right|\neq0  \right)
```

规定：
- 若 $c=0$，则 $f(\infty)=\infty$
- 若 $c\neq0$，则 $\displaystyle f(\infty)=\frac{a}{c},\ f\left( -\frac{d}{c} \right)=\infty$

分式线性映射的复合和逆，都仍是线性映射

**分式线性映射的分解**

分式线性映射可分解为四种基本映射的复合

|                                                          平移                                                          |                                                        旋转                                                         |                                                        相似                                                        |                                                         反演                                                         |
| :------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------: |
|                                                       $w=z+b$                                                        |                                                 $w=e^{i\theta}z$                                                  |                                                $w=rz \quad(r>0)$                                                 |                                                      $w=1/z$                                                       |
| <img class="obsidian-image obsidian-image--table" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261115-154227.gif" alt="white-translation.gif" loading="lazy" /> | <img class="obsidian-image obsidian-image--table" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261115-154242.gif" alt="white-rotation.gif" loading="lazy" /> | <img class="obsidian-image obsidian-image--table" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261115-154252.gif" alt="white-scaling.gif" loading="lazy" /> | <img class="obsidian-image obsidian-image--table" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261115-154259.gif" alt="white-inversion.gif" loading="lazy" /> |

**分式线性映射的特性**

- 保角性：分式线性映射是共形映射

- 保圆性：分式线性映射将圆周映射为圆周
	- 直线可看成半径无穷大的圆周
	- 直线包含无穷远点；圆周则不会包含
	- 三点确定一个圆

- 保对称性：关于圆周的对称点，在映射后也是相曲线的对称点

**分式线性映射的确定——交比法**

只要已知三组对应点 $z_{1},z_{2},z_{3}\mapsto w_{1},w_{2},w_{3}$，就可以唯一确定分式线性映射

```math
\frac{w-w_{1}}{w-w_{2}}\cdot \frac{w_{3}-w_{2}}{w_{3}-w_{1}}=\frac{z-z_{1}}{z-z_{2}}\cdot \frac{z_{3}-z_{2}}{z_3-z_{1}}
```

**分式线性映射的确定——标准映射**

| 将上半平面→单位圆，且 $\alpha$ 映射为原点                                                                                    | 分式线性映射的通式为                                              |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| <img class="obsidian-image obsidian-image--table" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261115-150623.png" alt="image.png" loading="lazy" style="max-width: min(100%, 305px); height: auto;" /> | $$w=e^{i\theta} \cdot\frac{z-\alpha}{z-\bar{\alpha}}$$  |
| **将单位圆→单位圆，且 $\alpha$ 映射为原点**                                                                                 | **分式线性映射的通式为**                                          |
| <img class="obsidian-image obsidian-image--table" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261115-150631.png" alt="image.png" loading="lazy" style="max-width: min(100%, 301px); height: auto;" /> | $$w=e^{i\theta}\cdot \frac{z-\alpha}{1-\bar{\alpha}z}$$ |

### 8.3 其他初等函数的映射

**幂函数**

幂函数 $w=z^{n}$ 可以将原点为顶点的角形域（开区域），张角扩大 $n$ 倍，模长扩大 $r^{n}$ 倍 $(r=|z|)$.

张角为 180° 的角形域就是半个平面，但张角为 360° 的角形域不是整个平面（缺少一条原点起始的射线）

<figure class="obsidian-image obsidian-image--wrap-block obsidian-image--gap-0" style="max-width: 250px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261115-153113.gif" alt="power-polar-grid.gif" loading="lazy" /></figure>

**指数函数**

指数函数 $w=e^{z}$ 可以将 $0<\mathrm{Im}(z)<a$ 的带状域，变换为 $0<\arg w<a$ 的角形域.

若带状域长度优先，对于 $\begin{cases}0<\mathrm{Im}(z)<a \\ b<\mathrm{Re}(z)<c\end{cases}$ 的部分，则变换为 $\begin{cases}0<\arg w <a \\e^{b}<r<e^{c}\end{cases}$ 的圆环.

<figure class="obsidian-image obsidian-image--center" style="max-width: 250px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261115-153708.gif" alt="exponential-strip.gif" loading="lazy" /></figure>

**典型区域的映射**

```text
@startuml
skinparam backgroundColor white


rectangle "带形域" as strip
rectangle "角形域" as angle
rectangle "上半平面" as upper
rectangle "单位圆" as disk

strip -[hidden]right-> angle

angle -up-> angle : 幂函数
strip -right-> angle : 指数函数

angle -down-> upper : 幂函数
strip -down-> upper : 指数函数

upper <-down-> disk : 分式线性映射
disk -down-> disk : 分式线性映射
@enduml
```

## 9 Fourier 变换

### 9.1 Fourier 变换的概念

**Fourier 变换的定义**

在用时间 $t$ 表示和用频率 $\omega$ 表示的函数之间进行转换

```math
\begin{array}{ccc}
\boxed{\displaystyle f(t)}
&
\begin{array}{c}
\displaystyle \xrightarrow{\displaystyle\qquad \text{正变换 }\mathcal{F}\qquad}
\\[-0.2em]
\displaystyle \xleftarrow[\displaystyle\qquad \text{逆变换 }\mathcal{F}^{-1}\quad]{}
\end{array}
&
\boxed{\displaystyle \hat{f}(\omega)}
\\[0.8em]
\text{像原函数} & & \text{像函数}
\end{array}
```

Fourier 变换要求函数满足 Dirichlet 条件且绝对可积

```math
\begin{array}{c}
\displaystyle\hat{f}(\omega)=\mathcal{F}[ f ] (t)=\int_{-\infty}^{+\infty}f(t)e^{-j\omega t}\mathrm{d}t \\
\displaystyle f(t)=\mathcal{F}^{-1}[ \hat{f} ] (\omega)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}\hat{f}(\omega)e^{j\omega t}\mathrm{d}\omega
\end{array}
```

其中 $j$ 为虚数单位.

**单位冲激函数**

<figure class="obsidian-image obsidian-image--center" style="max-width: 500px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261115-161037.png" alt="image.png" loading="lazy" /></figure>

单位冲激函数也称 $\delta$ 函数

```math
\delta(t)=\begin{cases}
+\infty & t=0 \\
0 & t\neq0
\end{cases}, \quad \text{使得} \int_{-\infty}^{+\infty}\delta(t)\mathrm{d}t=1
```

- $\delta(t-t_{0})$ 就是将其向右平移 $t_{0}$ 的距离

$\delta$ 函数具有筛选性质

```math
\delta(t-t_{0})f(t)=\delta(t-t_{0})f(t_{0}),  \qquad \int_{-\infty}^{+\infty}\delta(t-t_{0})f(t)\mathrm{d}t=f(t_{0})
```

$\delta$ 函数的积分称为单位跃迁函数 $u(t)$

```math
u(t)=\int_{-\infty}^{t}\delta(t)\mathrm{d}t=\begin{cases}0, &t<0 \\ 1,  & t>0\end{cases}
```

**常见的 Fourier 变换**

| $$\quad  \quad  \quad \quad  \quad  \quad f(t)\quad  \quad  \quad \quad  \quad  \quad$$ | $$\quad  \quad  \quad \quad  \quad  \quad \hat{f}(\omega)\quad  \quad  \quad \quad  \quad  \quad$$ |
| :--------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------: |
|                                      $$\delta(t)$$                                       |                                                $$1$$                                                |
|                                          $$1$$                                           |                                       $$2\pi\delta(\omega)$$                                        |
|                                         $$u(t)$$                                         |                              $$\dfrac{1}{j\omega}+\pi\delta(\omega)$$                               |
|                                    $$\cos\omega_0 t$$                                    |                 $$\pi\left[\delta(\omega+\omega_0)+\delta(\omega-\omega_0)\right]$$                 |
|                                    $$\sin\omega_0 t$$                                    |                $$j\pi\left[\delta(\omega+\omega_0)-\delta(\omega-\omega_0)\right]$$                 |

### 9.2 Fourier 变换的性质

**Fourier 变换的性质**

- 线性性质
  ```math
  \mathcal{F}[\alpha f+\beta g](t)=[\alpha \hat{f}+\beta \hat{g}](\omega),  \qquad \mathcal{F}^{-1}[\alpha \hat{f}+\beta \hat{g}](\omega)=[\alpha f+\beta g](t)
  ```
- 位移性质
  ```math
  \mathcal{F}[f](t-t_{0})=e^{-j\omega t_{0}}\hat{f}(\omega), \qquad \mathcal{F}[e^{j\omega t_{0}}f](t)=\hat{f}(\omega-\omega_{0})
  ```
- 相似性质
  ```math
  \mathcal{F}[f](at)=\frac{1}{|a|}\hat{f}\left( \frac{\omega}{a} \right)
  ```
- 微分性质
  ```math
  \mathcal{F}\left[ \frac{ \mathrm{d}  }{ \mathrm{d} t }f(t) \right] =j\omega \hat{f}(\omega), \qquad \mathcal{F}[t f(t)]=j\cdot \frac{ \mathrm{d}  }{ \mathrm{d} \omega }\hat{f}(\omega)
  ```
- 积分性质
  ```math
  \mathcal{F}\left[ \int_{-\infty}^{t}f(t)\mathrm{d}t \right] =\frac{1}{j\omega}\hat{f}(\omega), \qquad \mathcal{F}\left[ \frac{1}{t}f(t) \right]= \frac{1}{j}\int_{-\infty}^{\omega}\hat{f}(\omega)\mathrm{d}\omega
  ```
- 对偶性质
  ```math
  \mathcal{F}\left[ \hat{f}(t) \right] =2\pi f(-\omega)
  ```
### 9.3 卷积

**卷积的性质**

函数 $f(t)$ 和 $g(t)$ 的卷积定义为

```math
[f*g](t)=\int_{-\infty}^{+\infty}f(\tau)g(t-\tau)\mathrm{d}\tau
```

利用 Fourier 变换可较为轻松的求卷积

```math
\mathcal{F}[f*g](t)=[\hat{f}\cdot \hat{g}](\omega), \qquad \mathcal{F}[f\cdot g](t)=\frac{1}{2\pi}[\hat{f}*\hat{g}](\omega)
```

**帕塞瓦尔等式(\*)**

能量密度函数 $|\hat{f}(\omega)|^{2}$ 的积分就是 $f(t)$ 的总能量

```math
\int_{-\infty}^{+\infty}f^{2}(t)\mathrm{d}t=\frac{1}{2\pi}\int_{-\infty}^{+\infty}|\hat{f}(\omega)|^{2}\mathrm{d}\omega
```

## 10 Laplace 变换

### 10.1 Laplace 变换的概念

在用时间 $t$ 表示和用复数 $s$ 表示的函数之间进行转换

```math
\begin{array}{ccc}
\boxed{\displaystyle f(t)}
&
\begin{array}{c}
\displaystyle \xrightarrow{\displaystyle\qquad \text{正变换 }\mathcal{L}\qquad}
\\[-0.2em]
\displaystyle \xleftarrow[\displaystyle\qquad \text{逆变换 }\mathcal{L}^{-1}\quad]{}
\end{array}
&
\boxed{\displaystyle \hat{f}(s)}
\\[0.8em]
\text{像原函数} & & \text{像函数}
\end{array}
```

Laplace 变换要求函数 $f(t)$ 在 $t\geq0$ 上有定义，且在一定范围内收敛

```math
\hat{f}(s)=\mathcal{L}[f](t)=\int_{0}^{+\infty}f(t)e^{-st}\mathrm{d}t
```

注：Laplace 变换仅在收敛时有意义

**常见的 Laplace 变换**

| $$\quad  \quad  \quad \quad  \quad  \quad f(t)\quad  \quad  \quad \quad  \quad  \quad$$ | $$\quad  \quad  \quad \quad  \quad  \quad \hat{f}(s)\quad  \quad  \quad \quad  \quad  \quad$$ |
| :----------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------: |
|                                       $$\delta(t)$$                                        |                                             $$1$$                                              |
|                                   $$1 \text{ 或 } u(t)$$                                    |                                        $$\dfrac{1}{s}$$                                        |
|                                         $$e^{at}$$                                         |                                       $$\dfrac{1}{s-a}$$                                       |
|                                          $$t^m$$                                           |                                    $$\dfrac{m!}{s^{m+1}}$$                                     |
|                                        $$\cos at$$                                         |                                     $$\dfrac{s}{s^2+a^2}$$                                     |
|                                        $$\sin at$$                                         |                                     $$\dfrac{a}{s^2+a^2}$$                                     |

### 10.2 Laplace 变换的性质

- 线性性质
  ```math
  \mathcal{L}[\alpha f+\beta g](t)=[\alpha \hat{f}+\beta \hat{g}](s), \qquad \mathcal{L}^{-1}[\alpha \hat{f}+\beta \hat{g}](s)=[\alpha f+\beta g](t)
  ```
- 位移性质
  ```math
  \mathcal{L}[f](t-a)=e^{-as}\hat{f}(s)\ (f(t)=0,\forall t<0),  \qquad \mathcal{L}[e^{at}f](t)=\hat{f}(s-a)
  ```
- 相似性质
  ```math
  \mathcal{L}[f](at)=\frac{1}{a}\hat{f}\left( \frac{s}{a} \right) \ (a>0)
  ```
- 微分形式
  ```math
  \begin{array}{l}\displaystyle\mathcal{L}\left[ \frac{ \mathrm{d}  }{ \mathrm{d} t }f(t) \right] =s\hat{f}(s)-f(0),  \qquad \mathcal{L}[tf(t)]=-\frac{ \mathrm{d}  }{ \mathrm{d} s }\hat{f}(s) \\ \displaystyle\mathcal{L}\left[ \frac{ \mathrm{d} ^{2} }{ \mathrm{d} t^{2} }f(t) \right] =s^{2}\hat{f}(s)-sf(0)-\frac{ \mathrm{d}  }{ \mathrm{d}  t}f(0) \\ \displaystyle\mathcal{L}\left[ \frac{ \mathrm{d} ^{n} }{ \mathrm{d} t^{n} } f(t)\right]=s^{n}\hat{f}(s)-s^{n-1}f(0)-s^{n-2}\frac{ \mathrm{d}  }{ \mathrm{d} t }f(0)-\dots-\frac{ \mathrm{d} ^{n-1} }{ \mathrm{d}t ^{n-1} }f(0) \end{array}
  ```
- 积分性质
  ```math
  \mathcal{L}\left[ \int_{0}^{t}f(t)\mathrm{d}t \right]=\frac{1}{s}\hat{f}(s), \qquad \mathcal{L}\left[ \frac{1}{t}f(t) \right] =\int_{s}^{+\infty}\hat{f}(s)\mathrm{d}s
  ```
- 卷积性质
  ```math
  \mathcal{L}[f*g](t)=[\hat{f}\cdot \hat{g}](s)
  ```

### 10.3 Laplace 逆变换

方法一：部分分式分解

- 将分式型的 $\hat{f}(s)$ 分解为若干简单式之和，再与常用函数的变换结果做对照.

方法二：留数法

- 若 $\hat{f}(s)\xrightarrow{\displaystyle s\to \infty}0$，且 $\hat{f}(s)$ 所有奇点的实部有限，则

```math
f(t)=\sum \mathrm{Res}[\hat{f}(s)e^{st},s_{k}]
```

方法三：卷积法

- 将 $\hat{f}(s)$ 分解为两个简单函数的乘积，分别求出像原函数，再做卷积.

### 10.4 利用 Laplace 变换求解微积分方程

```text
@startuml


rectangle "微分方程" as A
rectangle "代数方程" as B
rectangle "微分方程的解" as C
rectangle "代数方程的解" as D

A -right-> B : 拉普拉斯变换
A -down-> C : 难
B -down-> D : 易
D -left-> C : 拉普拉斯逆变换
@enduml
```

主要利用 Laplace 变换的微分和积分性质求解

- 微分性质
  ```math
  \begin{array}{l}\displaystyle\mathcal{L}\left[ \frac{ \mathrm{d}  }{ \mathrm{d} t }f(t) \right] =s\hat{f}(s)-f(0),  \qquad \mathcal{L}[tf(t)]=-\frac{ \mathrm{d}  }{ \mathrm{d} s }\hat{f}(s) \\ \displaystyle\mathcal{L}\left[ \frac{ \mathrm{d} ^{2} }{ \mathrm{d} t^{2} }f(t) \right] =s^{2}\hat{f}(s)-sf(0)-\frac{ \mathrm{d}  }{ \mathrm{d}  t}f(0) \\ \displaystyle\mathcal{L}\left[ \frac{ \mathrm{d} ^{n} }{ \mathrm{d} t^{n} } f(t)\right]=s^{n}\hat{f}(s)-s^{n-1}f(0)-s^{n-2}\frac{ \mathrm{d}  }{ \mathrm{d} t }f(0)-\dots-\frac{ \mathrm{d} ^{n-1} }{ \mathrm{d}t ^{n-1} }f(0) \end{array}
  ```
- 积分性质
  ```math
  \mathcal{L}\left[ \int_{0}^{t}f(t)\mathrm{d}t \right]=\frac{1}{s}\hat{f}(s), \qquad \mathcal{L}\left[ \frac{1}{t}f(t) \right] =\int_{s}^{+\infty}\hat{f}(s)\mathrm{d}s
  ```
- 卷积性质
  ```math
  \mathcal{L}[f*g](t)=[\hat{f}\cdot \hat{g}](s)
  ```
