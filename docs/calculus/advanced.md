---
title: "Chapter 4 微分方程与傅里叶分析初步"
---

# Chapter 4 微分方程与傅里叶分析初步

## 22 微分方程

### 22.1 变量分离方程

变量分离方程：形如 $\displaystyle\frac{dy}{dx}=\frac{g(y)}{f(x)}.$

```math
\frac{dy}{dx}=\frac{g(y)}{f(x)} \xrightarrow{变量分离}f(x)dx=g(y)dy \xrightarrow{积分}\int f(x)dx=\int g(y)dy
```

齐次方程：形如 $\displaystyle \frac{dy}{dx}=f\left( \frac{y}{x} \right)$，可令 $\displaystyle u=\frac{u}{x}$，则 $\displaystyle y=xu,\ \frac{dy}{dx}=u+\frac{du}{dx}.$

```math
\frac{dy}{dx}=f\left( \frac{y}{x} \right) \xrightarrow{变量代换} u+ x\frac{du}{dx}=g(u) \xrightarrow{} \frac{du}{g(u)-u}=\frac{dx}{x} \xrightarrow{积分} \int \frac{du}{g(u)-u}=\ln |x|+\mathbb{C}
```

可化为齐次方程的类型：形如 $\displaystyle \frac{dy}{dx}=f\left( \frac{a_{1}x+b_{1}y+c_{1}}{a_{2}x+b_{2}y+c_{2}} \right).$

（1）$c_{1}=c_{2}=0$ 时，

```math
\frac{dy}{dx}=f\left( \frac{a_{1}x+b_{1}y}{a_{2}x+b_{2}y} \right)=f\left( \frac{a_{1}+b_{1} \frac{y}{x}}{a_{2}+b_{2} \frac{y}{x}} \right)\equiv \varphi\left( \frac{y}{x} \right) 为齐次方程.
```

（2）$c_{1}^{2}+c_{2}^{2}\neq0$ 但 $\begin{vmatrix} a_1 & b_{1}\\a_{2} &b_{2} \end{vmatrix}=0$ $\left( 即\displaystyle \frac{a_{1}}{a_{2}}=\frac{b_{1}}{b_{2}}=k \right)$ 时，令 $u=a_{2}x+b_{2}y$，则 $\displaystyle\frac{du}{dx}=a_{2}+b_{2}\frac{dy}{dx}$.

```math
\frac{dy}{dx}=f\left( \frac{k(a_{2}x+b_{2}y)+c_{1}}{(a_{2}x+b_{2}y)+c_{2}} \right)=a_{2}+f\left( \frac{ku+c_{1}}{u+c_2} \right) 为u,x变量分离方程.
```

（3）$c_{1}^{2}+c_{2}^{2}\neq0$ 且 $\begin{vmatrix} a_1 & b_{1}\\a_{2} &b_{2} \end{vmatrix}\neq0$ 时，$\displaystyle \left\{\begin{matrix} a_1x+b_{1}y+c_{1} =0 \\ a_{2}x+b_{2}y+c_{2}=0\end{matrix}\right.$ 有非零解 $(x,y)=(\alpha,\beta)$. 令$\displaystyle \left\{\begin{matrix} X=x-\alpha \\ Y=y-\beta\end{matrix}\right.$.

```math
\displaystyle \frac{dy}{dx}=f\left( \frac{a_{1}x+b_{1}y+c_{1}}{a_{2}x+b_{2}y+c_{2}} \right)=f\left( \frac{a_{1}(x-\alpha)+b_{1}(y-\beta)}{a_{2}(x-\alpha)+b_{2}(y-\beta)} \right)\xrightarrow{变量代换} \frac{dY}{dX}=f\left( \frac{a_{1}X+b_{1}Y}{a_{2}X+b_{2}Y} \right)为(1)形式.
```

### 22.2 一阶线性微分方程

```math
\frac{dy}{dx}=p(x)y+q(x)，为

\left\{\begin{matrix}
其次的 ，& 当q(x)\equiv 0时\\
非齐次的，& 当q(x)\neq0时
\end{matrix}\right. .
```

一阶线性齐次方程：形如 $\displaystyle\frac{dy}{dx}=p(x)y.$

```math
\frac{dy}{dx}=p(x)y \xrightarrow{变量分离} \frac{dy}{y}=p(x)dx \xrightarrow{积分} \ln |y|=\int p(x)dx+\mathbb{C} \xrightarrow{变形} y=\mathbb{C}e^{\displaystyle\int p(x)dx}
```

非齐次方程：形如 $\displaystyle \frac{dy}{dx}=p(x)y+q(x).$

- 一阶线性方程通解
  ```math
  y=e^{\displaystyle\int p(x)dx}\left( \int q(x) e^{-\displaystyle \int p(x)dx}dx+\bar{\mathbb{C}}\right)
  ```

- 变上限积分形式
  ```math
  y=e^{\displaystyle\int_{x_{0}}^{x} p(t)dt}\left( \int_{x_{0}}^{x} q(s) e^{-\displaystyle \int_{x_{0}}^{s} p(t)dt}ds+\bar{\mathbb{C}}\right)
  ```

### 22.3 伯努利方程

伯努利方程：形如 $\displaystyle \frac{dy}{dx}=p(x)y+q(x)y^{\lambda},\ \lambda\neq 0,1.$

```math
y^{1-\lambda}=e^{\displaystyle-\int (1-\lambda)p(x)dx}\left( \int (1-\lambda)q(x)e^{\displaystyle\int (1-\lambda)p(x)dx} dx+\mathbb{C}\right)
```

### 22.4 二阶常系数线性微分方程

二阶常系数线性微分方程：$\displaystyle y''+py'+qy=f(x),\ p,q\in \mathbb{R},\ f(x)是在区间I的连续函数.$

二阶常系数线性齐次微分方程：$\displaystyle y''+py'+qy=0$，特征方程 $\displaystyle \lambda^{2}+p\lambda+q=0$

|                        特征根情况                         |                                   方程通解                                    |
| :--------------------------------------------------: | :-----------------------------------------------------------------------: |
| $$△>0,\ \lambda_{1}\neq \lambda_{2} \quad  \quad$$ |    $$y=\mathbb{C}_{1}e^{\lambda_{1}x}+\mathbb{C}_{2}e^{\lambda_{2}x}$$    |
|      $$△=0,\ \lambda_{1}=\lambda_{2}=\lambda$$       |            $$y=e^{\lambda x}(\mathbb{C}_{1}+\mathbb{C}_2 x)$$             |
|       $$△<0,\ \lambda=\alpha\pm i\beta$$        | $$y=e^{\alpha x}(\mathbb{C}_{1}\cos \beta x+\mathbb{C}_{2}\sin \beta x)$$ |

二阶常系数线性微分方程：$\displaystyle y''+py'+qy=f(x)$

|                                                                                     $f(x)$对应特解形式                                                                                      |                                                                                   注释                                                                                    |
| :-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|                                              $$\begin{matrix} f(x)=P_{m}(x)e^{\mu x} \\ \\   y^{*}=x^{k}e^{\mu x}Q_{m}(x) \end{matrix}$$                                              |                              $$其中 k=\left\{ \begin{matrix}  0,& \mu 不是特征根 \\  1,& \mu 是1重特征根 \\  2,& \mu 是2重特征根\end{matrix} \right.$$                              |
| $$\begin{matrix} f(x)=e^{\alpha x}\left( P_{m}(x)\cos \beta x+P_{l}(x)\sin \beta x \right) \\ \\   y^{*}=x^{k}e^{\alpha x}(A_{s}(x)\cos \beta x+B_{s}(x)\sin \beta x) \end{matrix}$$ | $$\begin{matrix}\\ \\ \\\end{matrix}其中s=\max \{m,l\},\ k=\left\{ \begin{matrix}  0,& \alpha \pm i\beta 不是特征根  \\ 1,& \alpha \pm i\beta 是特征根\end{matrix} \right.$$ |

### 22.5 二阶齐次线性方程-降阶法

若二阶齐次线性方程 $\displaystyle y''+p(x)y'+q(x)y=0$ 的一个特解 $y_{1} \neq0$，

则可通过刘维尔公式得到另一个特解
```math
\displaystyle y_{2}=y_{1}\int \frac{1}{y_{1}^{2}}e^{\displaystyle-\int p(x)dx}dx,
```
以及原方程通解
```math
y=y_{1}\left( \mathbb{C}_{1}+\mathbb{C}_{2}\int \frac{1}{y_{1}^{2}}e^{\displaystyle-\int p(x)dx}dx  \right).
```
考虑一些特殊情况的特解 $\displaystyle y''+p(x)y'+q(x)y=0$ .

（1）若 $p(x)+xq(x)=0$，则 $y_{1}=x$.

（2）若 $1+p(x)+q(x)=0$，则 $y_{1}=e^{x}$.

（3）若 $1-p(x)+q(x)=0$，则 $y_{1}=e^{-x}$.

## 23 Fourier 级数

### 23.1周期函数的 Fourier 级数展开

**以 $2\pi$ 为周期的 Fourier 级数展开：**

```math
f(x)\sim \frac{a_{0}}{2}+\sum_{n=1}^{\infty}(a_{n}\cos nx+b_{n}\sin nx)\tag{1}
```
其中 $\displaystyle a_{0}=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x) \mathrm{d}x$，$\displaystyle a_{n}=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\cos nx \mathrm{d}x$，$\displaystyle b_{n}=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\sin nx \mathrm{d}x$.

**以 $2l$ 为周期的 Fourier 级数展开：**

令 $F(t)=f(x)$，其中 $t=\dfrac{\pi x}{l}$，代入式 $(1)$

```math
f(x)\sim \frac{a_{0}}{2}+\sum_{n=1}^{\infty}(a_{n}\cos \frac{n\pi x}{l}+b_{n}\sin \frac{n\pi x}{l})\tag{2}
```
其中 $\displaystyle a_{0}=\frac{1}{l}\int_{-l}^{l}f(x) \mathrm{d}x$，$\displaystyle a_{n}=\frac{1}{l}\int_{-l}^{l}f(x)\cos \frac{n\pi x}{l} \mathrm{d}x$，$\displaystyle b_{n}=\frac{1}{l}\int_{-l}^{l}f(x)\sin \frac{n\pi x}{l} \mathrm{d}x$.

**正弦级数与余弦级数：**

$f(x)$ 以 $2l$ 为周期偶函数时，$b_{n}=0$
```math
f(x)\sim \frac{a_{0}}{2}+\sum_{n=1}^{\infty}a_{n}\cos \frac{n\pi x}{l}\mathrm{d}x \quad 余弦级数\tag{3}
```
其中 $\displaystyle a_{0}=\frac{2}{l}\int_{0}^{l}f(x) \mathrm{d}x$，$\displaystyle a_{n}=\frac{2}{l}\int_{0}^{l}f(x)\cos \frac{n\pi x}{l} \mathrm{d}x$.

$f(x)$ 以 $2l$ 为周期奇函数时，$a_{n}=0$
```math
f(x)\sim \sum_{n=1}^{\infty}b_{n}\sin  \frac{n\pi x}{l}\mathrm{d}x \quad 正弦级数\tag{4}
```

其中 $\displaystyle b_{n}=\frac{2}{l}\int_{0}^{l}f(x)\sin \frac{n\pi x}{l} \mathrm{d}x$.

### 23.2 Fourier 变换及其逆变换

将 $\displaystyle\hat {f} (\omega) = \int_ {- \infty} ^ {+ \infty} f (t) \mathrm {e} ^ {- \mathrm {i} \omega t} \mathrm {d} t$ 称为 $f$ 的 <font color="#ff0000">Fourier 变换（或像函数）</font> ，记为 $\mathcal F[f]$，即
 
```math
\mathcal F [ f ] (\omega) = \hat {f} (\omega) = \int_ {- \infty} ^ {+ \infty} f (x) e ^ {- i \omega x} d x,
```
 
 将 $\displaystyle\frac {1}{2 \pi} \int_ {- \infty} ^ {+ \infty} \hat {f} (\omega) {\mathrm {e} ^ {\mathrm {i} \omega x}} \mathrm {d} \omega$ 称为 $f$ 的 <font color="#ff0000">Fourier 逆变换（或像原函数）</font> ，记为 $\mathcal F^{-1}[\hat{f}]$，即
 
```math
\mathcal F ^ {- 1} [ \hat {f} ] (x) = f(x)= \frac {1}{2 \pi} \int_ {- \infty} ^ {+ \infty} \hat {f} (\omega) e ^ {i \omega x} d \omega .
```

将 $\mathcal F^{-1}[\hat{f}]$ 称为 $f$ 的 <font color="#ff0000">Fourier 积分</font>，即

```math
f (x) \sim \frac {1}{2 \pi} \int_ {- \infty} ^ {+ \infty} \left[ \int_ {- \infty} ^ {+ \infty} f (t) e ^ {- i \omega t} d t \right] e ^ {i \omega x} d \omega = \frac {1}{2 \pi} \int_ {- \infty} ^ {+ \infty} d \omega \int_ {- \infty} ^ {+ \infty} f (t) e ^ {i \omega (x - t)} d t
```
 
  

在一定条件下，$\mathcal F^{-1}[\hat{f}]$ 应与 $f(x)$ 相等，即

::: theorem 定理

设函数 $f$ 在 $(- \infty, +\infty)$ 上绝对可积，且在 $(- \infty, +\infty)$ 中的任何闭区间上分段可导。则 $f$ 的 Fourier 积分满足：对于任意 $x \in (-\infty, +\infty)$ 成立。 

```math
\frac {1}{2 \pi} \int_ {- \infty} ^ {+ \infty} d \omega \int_ {- \infty} ^ {+ \infty} f (t) e ^ {i \omega (x - t)} d t = \frac {f (x +) + f (x -)}{2}.
```
:::

 

设 $f(x)$ 在 $(- \infty, +\infty)$ 上连续且满足定理的条件，则将 $f$ 的 Fourier 积分的实部和虚部分开，可以得到 $f$ 的 <font color="#ff0000">Fourier 积分的三角形式</font>：

```math
f (x) = \frac {1}{\pi} \int_ {0} ^ {+ \infty} d \omega \int_ {- \infty} ^ {+ \infty} f (t) \cos \omega (x - t) d t.
```

| Fourier 余弦变换                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Fourier 正弦变换                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 当 $f(x)$ 本身是偶函数时，其 Fourier 积分的三角形式又可化成 $$f (x) = \frac {2}{\pi} \int_ {0} ^ {+ \infty} \left[ \int_ {0} ^ {+ \infty} f (t) \cos \omega t d t \right] \cos \omega x d \omega .$$ 它可以看成是由 Fourier 余弦变换 $\displaystyle \mathcal F _ {c} [ f ] = \hat {f} _ {c} (\omega) = \int_ {0} ^ {+ \infty} f (x) \cos \omega x d x$ 及其逆变换 $\displaystyle \mathcal F _ {c} ^ {- 1} [ \hat {f} _ {c} ] = \frac {2}{\pi} \int_ {0} ^ {+ \infty} \hat {f} _ {c} (\omega) \cos \omega x d \omega$ 复合而成. | 当 $f(x)$ 本身是奇函数时，其 Fourier 积分的三角形式又可化成 $$f (x) = \frac {2}{\pi} \int_ {0} ^ {+ \infty} \left[ \int_ {0} ^ {+ \infty} f (t) \sin \omega t d t \right] \sin \omega x d \omega$$ 它可以看成是由 Fourier 正弦变换 $\displaystyle \mathcal F _ {s} [ f ] = \hat {f} _ {s} (\omega) = \int_ {0} ^ {+ \infty} f (x) \sin \omega x d x$ 及其逆变换 $\displaystyle \mathcal F _ {s} ^ {- 1} [ \hat {f} _ {s} ] = \frac {2}{\pi} \int_ {0} ^ {+ \infty} \hat {f} _ {s} (\omega) \sin \omega x d \omega$ 复合而成. |

### 23.3 Fourier 变换的性质

::: info 性质 1（线性性质）

设是 $c_{1}, c_{2}$ 常数。若 $f, g$ 的 Fourier 变换存在，则 

```math
\mathcal F \left[ c _ {1} f + c _ {2} g \right] = c _ {1} \mathcal F [ f ] + c _ {2} \mathcal F [ g ]
```

若 $\hat{f} = \mathcal F[f], | \hat{g} = \mathcal F[g]$ 的 Fourier 逆变换存在，则 

```math
\mathcal F ^ {- 1} \left[ c _ {1} \hat {f} + c _ {2} \hat {g} \right] = c _ {1} \mathcal F ^ {- 1} \left[ \hat {f} \right] + c _ {2} \mathcal F ^ {- 1} \left[ \hat {g} \right]
```
:::

::: info 性质 2（位移性质）

若 $f$ 函数的 Fourier 变换存在，则 

```math
\mathcal F [ f (x \pm x _ {0}) ] (\omega) = \mathcal F [ f ] (\omega) e ^ {\pm i \omega x _ {0}}
```

若 $\hat{f} = \mathcal F[f]$ 的 Fourier 逆变换存在，则 

```math
\mathcal F ^ {- 1} [ \hat {f} (\omega \pm \omega_ {0}) ] (x) = \mathcal F ^ {- 1} [ \hat {f} ] (x) e ^ {\mp i \omega_ {0} x}
```
:::

::: info 性质 3（时间/频率尺度性质）

时间尺度性质 

```math
\mathcal F [ f (a x) ] = \frac {1}{| a |} \hat {f} (\frac {\omega}{a})
```

频率尺度性 

```math
\mathcal F [ \frac {1}{a} f (\frac {x}{a}) ] = \hat {f} (a \omega)
```
:::

::: info 性质 4（微分性质）

设函数 $f(x)$ 在 $(- \infty, +\infty)$ 上连续可导，且绝对可积。 若 $\lim_{x \to +\infty} f(x) = 0$ ，则 

```math
\mathcal F \left[ f ^ {\prime} \right] = \mathrm {i} \omega \cdot \mathcal F [ f ]
```

若 $f(x)$ 和 $x f(x)$ 在上绝对可积, 则 

```math
\mathcal F [ - i x \cdot f ] = (\mathcal F [ f ]) ^ {\prime}
```
:::

::: info 性质 5（积分性质）

设函数 $f(x)$ 和 $\int_{-\infty}^{x} f(t) dt$ 在 $(- \infty, +\infty)$ 上绝对可积，则 

```math
\mathcal F \left[ \int_ {- \infty} ^ {x} f (t) \mathrm {d} t \right] = \frac {1}{\mathrm {i} \omega} \mathcal F [ f ]
```
:::

### 23.4 卷积

::: definition 定义（卷积）

设函数 $f$ 和 $g$ 在 $(- \infty, +\infty)$ 上定义，且积分 

```math
(f * g) (x) = \int_ {- \infty} ^ {+ \infty} f (t) g (x - t) d t
```

存在，则称函数 $f * g$ 为 $f$ 和 $g$ 的<font color="#ff0000">卷积</font>
:::

显然，卷积具有对称性，即 $f * g = g * f$ 

关于卷积有下述两个重要的定理 

::: theorem 定理 2（卷积的 $Fourier$ 变换）

设函数 $f$ 和 $g$ 在 $(- \infty, +\infty)$ 上绝对可积，则有 

```math
\mathcal F [ f * g ] = \mathcal F [ f ] \cdot \mathcal F [ g ]
```
:::

::: theorem 定理 3（$Parseval$ 等式）

设函数 $f$ 在 $(- \infty, +\infty)$ 上绝对可积，且 $\displaystyle\int_{-\infty}^{+\infty}[f(x)]^2 dx$ 收敛，记 $f$ 的 Fourier 变换为 $\hat{f}$ ，则 

```math
\int_ {- \infty} ^ {+ \infty} |f (x)| ^ {2} d x = \frac {1}{2 \pi} \int_ {- \infty} ^ {+ \infty} | \hat {f} (\omega) | ^ {2} d \omega
```
:::
