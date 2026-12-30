---
title: "Chapter 2 一元积分学与函数项级数"
---

# Chapter 2 一元积分学与函数项级数

## 8 不定积分

| 考点                   | 题型       | 知识点概括                              |
| -------------------- | -------- | ---------------------------------- |
| 8.1不定积分概念与基本积分公式     | 选择、计算    | 不定积分的概念、基本积分表（背诵）                  |
| 8.2换元积分法与分部积分法       | 选择、填空、计算 | 两类换元积分法 、分部积分法                     |
| 8.3有理函数和可化为有理函数的不定积分 | 选择、填空、计算 | 有理函数的不定积分、三角函数有理式的不定积分、某些无理根式的不定积分 |

### 8.1 不定积分概念与基本积分公式

- 原函数概念

  - 设函数 $f$ 与 $F$ 在区间 $I$ 上都有定义，若 $F'(x)=f(x)$ ，则 $F$ 称为 $f$ 在区间 $I$ 上的原函数
- 不定积分概念

  - 函数 $f(x)$ 在区间 I 上的全体原函数称为在 $I$ 上的不定积分，记作
    ```math
    \int f (x) d x = F (x) + C.
    ```
  - 其中称 $\int$ 为积分号， $f(x)$ 为被积函数， $f(x)dx$ 为被积表达式， $x$ 为积分变量；
  - $F(x)$ 为 $f(x)$ 的原函数，满足 $F^{\prime}(x) = f(x)$ ，其中 $\mathbf{C}$ 为任意常数。
- 原函数存在定理

  - 概念
    - 若函数 $f$ 在区间 $I$ 上连续，则 $f$ 在 $I$ 上存在原函数 $F$ ，即 $F ^ {\prime} (x) = f (x), x \in I$
  - 定理1
    - 若函数 $f$ 和 $g$ 在区间 $I$ 上都存在原函数， $k_{1}$ 、 $k_{2}$ 为两个任意常数，则 $k_{1}f + k_{2}g$ 在 $I$ 上也存在原函数，且
      ```math
      \int \left[ k _ {1} f (x) + k _ {2} g (x) \right] d x = k _ {1} \int f (x) d x + k _ {2} \int g (x) d x
      ```
  - 定理2
    ```math
    \left[ \int f (x) d x \right] ^ {\prime} = f (x)
    ```
- 必备公式（背诵）

  - 幂函数

    ```math
    \begin{aligned} (1) \int x^{\alpha} d x &=\frac{x^{\alpha+1}}{\alpha+1}+C(\alpha \neq-1, x>0) & (5) \int \frac{1}{1+x^{2}} d x &=\arctan x+C \\ (2) \int \frac{1}{x} d x &=\ln |x|+C(x \neq 0) & (6) \int \frac{1}{\sqrt{1-x^{2}}} d x &=\arcsin x+C \\ (3) \int e^{x} d x &=e^{x}+C & (7) \int \frac{1}{\sqrt{x^{2}-a^{2}}} d x &=\ln \left|x+\sqrt{x^{2}-a^{2}}\right|+C \\ (4) \int a^{x} d x &=\frac{a^{x}}{\ln a}+C(a>0 \text { 且 } a \neq 1) & (8) \int \frac{1}{\sqrt{x^{2}+a^{2}}} d x &=\ln \left|x+\sqrt{x^{2}+a^{2}}\right|+C\end{aligned}
    ```
  - 三角函数

    ```math
    \begin{aligned} (1) \int \sin x d x &= -\cos x + C & (6) \int \csc x d x &= \ln |\csc x - \cot x| + C \\ (2) \int \cos x d x &= \sin x + C & (7) \int \frac{1}{\cos^2 x} d x &= \int \sec ^{2} x dx = \tan x + C \\ (3) \int \tan x d x &= -\ln |\cos x| + C & (8) \int \frac{1}{\sin^2 x} d x &= \int \csc ^{2} x dx =-\cot x + C \\ (4) \int \cot x d x &= \ln |\sin x| + C & (9) \int \sec x \tan x d x &= \sec x + C \\ (5) \int \sec x d x &= \ln |\sec x + \tan x| + C & (10) \int \csc x \cot x d x &= -\csc x + C \end{aligned}
    ```

### 8.2 换元积分法与分部积分法

- 换元积分法

  - 设函数 $f(x)$ 在区间 I 上有定义, $\phi(t)$ 在区间 I 上可导, 且 $\phi(J) \subseteq I$
- 第一换元积分法（凑微分法）

  - 如果不定积分 $\int f(x)dx = F(x) + C$ 在I上存在，则不定积分 $\int f(\varphi (t))\varphi '(t)dt$ 在J上也存在，且
    ```math
    \int f (\varphi (t)) \varphi^ {\prime} (t) d t = F (\varphi (t)) + C
    ```
  - 也即已知 $\displaystyle\int f(x)dx = F(x) + C$ ，且 $\varphi(t)=x$ 时，$\varphi'(t)dt=dx$，故原积分有
    ```math
    \int f (\varphi (t)) \varphi^ {\prime} (t) d t =\int f(x)dx = F(x)+ C= F (\varphi (t)) + C
    ```
- 第二换元积分法（代入换元法）

  - 如果 $x = \phi (t)$ 在J上存在反函数 $t = \phi^{-1}(x)$ ， $x\in I$ ，且不定积分 $\int f(x)dx$ 在I上存在，则当不定积分 $\int f(\varphi (t))\varphi^{\prime}(t)dt = G(t) + C$ 在J上存在时，在I上有
    ```math
    \int f (x) d x = G (\varphi^ {- 1} (x)) + C
    ```
  - 也即已知$\displaystyle\int f(\varphi (t))\varphi^{\prime}(t)dt = G(t) + C$，且 $x=\phi(t)$ 时，$dx=\phi'(t)dt$，故原积分有
    ```math
    \int f(x)dx=\int f (\phi (t)) \phi^ {\prime} (t) d t =G(t)+C=g(\phi^{-1}(x))+C
    ```
- 分部积分法

  - 若 $u(x) 、 v(x)$ 可导，不定积分 $\int u'(x)v(x) dx$ 存在，则 $\int u(x)v'(x) dx$ 也存在，并有
    ```math
    \int u (x) v ^ {\prime} (x) d x = u (x) v (x) - \int u ^ {\prime} (x) v (x) d x
    ```
  - 分部积分法常用于：
    - （1）对数函数、指数函数、三角函数、反三角函数等与多项式函数之积；
    - （2）三角函数与指数函数之积.
- 常见根式向三角函数代换的示例

  - 以下三种形式：$\sqrt{a^2-x^2}、\sqrt{a^2+x^2}、\sqrt{x^2-a^2}$

  + 分别可以使用以下三种形式的 x 来带入，进而消掉根号：$x=a\sin t(a\cos t)、x=a\tan t、x=a\sec t$

### 8.3  有理函数和可化为有理函数的不定积分

- 有理函数 $\displaystyle R(x)= \frac{P(x)}{Q(x)}不定积分$
  - 分解部分分式$Q(x) = (x - a_1)^{\lambda_1} \cdots (x - a_s)^{\lambda_s} \left( x^2 + p_1 x + q_1 \right)^{\mu_1} \cdots \left( x^2 + p_t x + q_t \right)^{\mu_t}.$
  - 待定部分分式
    - 分母$(x-a)^k \longleftrightarrow \frac{A_k}{x-a} + \cdots + \frac{A_1}{(x-a)}.$
    - 分母$(x^2 + px + q)^k \longleftrightarrow \frac{B_1 x + C_1}{x^2 + px + q} + \cdots + \frac{B_k x + C_k}{(x^2 + px + q)^k}.$
  - 列等式求出所有待定系数，再解出不定积分
- 三角函数有理式$R(\sin x,\cos x)$的不定积分（万能代换）
  - 令$\displaystyle t=\tan \frac{x}{2}$，则 $x=2\arctan t$，$\displaystyle dx=\frac{2}{1+t^{2}}dt$，$\displaystyle\sin x=\frac{2t}{1+t^{2}}$，$\displaystyle\cos x=\frac{1-t^{2}}{1+t^{2}}$.
  - 即$\displaystyle \int R(\sin x,\cos x)dx=\int R\left( \frac{2t}{1+t^{2}}, \frac{1-t^{2}}{1+t^{2}} \right) \frac{2}{1+t^{2}}dt$ 可华为有理函数求解
- 某些无理根式$\displaystyle R\left( x, \sqrt[n]{ \frac{ax+b}{cx+d} } \right)$的不定积分
  - 令 $\displaystyle t=\varphi^{-1}(x)=\sqrt[n]{\frac{ax+b}{cx+d} }$
  - 则$\displaystyle \int R\left( x, \sqrt[n]{ \frac{ax+b}{cx+d} } \right)dx=\int R(\varphi (t),t)\varphi'(t)dt$ 也可化为有理函数求解

## 9 定积分

| 考点                | 题型             | 知识点概括                                      |
| ------------------- | ---------------- | ----------------------------------------------- |
| 9.1定积分的概念     | 计算、证明       | 定积分的概念                                    |
| 9.2可积条件         | 证明             | 可积的必要、充分条件                            |
| 9.3定积分的性质     | 证明             | 定积分基本性质、积分中值定理、Schwarz 不等式    |
| 9.4微积分学基本定理 | 计算             | 变限函数积分、微积分学基本定理                  |
| 9.5定积分的计算     | 选择、填空、计算 | Newton - Leibinz 公式、定积分换元法、分部积分法 |

### 9.1 定积分概念

- 定积分概念
  - 函数在区间$[a，b]$上的一个函数，$J$是一个确定的实数，对任给定的 $\varepsilon >0$ ，总存在 $\delta >0$ ，使得对$[a，b]$的任何满足 $||T||=\underset{1\leq i\leq n}{max}\{ \Delta x_{i} \}<\delta$ 的分割 $T$ 和任意选取的点集 $\{\xi_{\mathrm{i}}\}$ ，有
    ```math
    \lim_{ ||T|| \to 0 } \sum_ {\mathrm {i} = 1} ^ {\mathrm {n}} \mathrm {f} (\xi_ {\mathrm {i}}) \Delta \mathrm {x} _ {\mathrm {i}} = \int_ {\mathrm {a}} ^ {\mathrm {b}} \mathrm {f} (\mathrm {x}) \mathrm {d x}
    ```
- 定积分的几何意义
  - 对于连续函数 $f(x)$
    - $\mathrm{f(x)}\geq 0$ ， $\mathbf{x}\in [a,b]$ ，曲边梯形的面积
    - $\mathrm{f(x)}\leq 0$ ， $\mathbf{x}\in [\mathbf{a},\mathbf{b}]$ ，位于 $\mathbf{x}$ 轴下方的曲边梯形的相反数
  - 注：定积分作为积分和的极限只与被积函数和积分区间有关，与积分变量符号无关

### 9.2 可积条件

- 可积的必要条件
  - 若函数 $f(x)$ 在区间 $[a, b]$ 上可积，则 $f(x)$ 在 $[a, b]$ 上必有界。
- 可积的充分条件
  - 若函数 $f(x)$ 在区间 $[a, b]$ 上连续，则 $f(x)$ 在 $[a, b]$ 上可积。
  - 若函数 $f(x)$ 在区间 $[a, b]$ 上只有有限个间断点的有界函数，则 $f(x)$ 在 $[a, b]$ 上可积。
  - 若函数 $f(x)$ 在区间 $[a, b]$ 上单调，则 $f(x)$ 在 $[a, b]$ 上可积。

### 9.3 定积分的性质

- 定积分的基本性质

  - 性质1（定积分的数乘）
    - 若 $f(x)$ 在区间 $[a, b]$ 上可积， $k$ 为常数，则 $kf(x)$ 在 $[a, b]$ 上也可积，且
      ```math
      \int_ {a} ^ {b} k f (x) d x = k \int_ {a} ^ {b} f (x) d x.
      ```
  - 性质2（线性性质）
    - 若 $f(x)$ 、 $g(x)$ 在区间 $[a, b]$ 上可积，则 $f(x) \pm g(x)$ 在 $[a, b]$ 上也可积，且
      ```math
      \int_ {a} ^ {b} [ f (x) \pm g (x) ] d x = \int_ {a} ^ {b} f (x) d x \pm \int_ {a} ^ {b} g (x) d x.
      ```
  - 性质3（乘积可积性）
    - 若 $f(x)$ 、 $g(x)$ 在区间 $[a, b]$ 上可积，则 $f(x) \cdot g(x)$ 在 $[a, b]$ 上也可积。
      <br>
  - 性质4（区间可加性）
    - 若 $f(x)$ 在区间 $[a, b]$ 上可积的 $\Longleftrightarrow$ 任给 $c \in (a, b)$ ， $f$ 在 $[a, c]$ 与 $[c, b]$ 上都可积。
    - 此时又有等式
      ```math
      \int_ {a} ^ {b} f (x) d x = \int_ {a} ^ {c} f (x) d x + \int_ {c} ^ {b} f (x) d x
      ```
  - 性质5（保号性）
    - 若 $f(x)$ 在区间 $[a, b]$ 上的可积函数，若 $f(x) \geq 0$ ， $x \in (a, b)$ ，则
      ```math
      \int_ {a} ^ {b} f (x) d x \geq 0
      ```
  - 推论1（保序性）
    - 若 $f(x)$ 、 $g(x)$ 在区间 $[a, b]$ 上可积，且 $f(x) \leq g(x)$ ， $x \in (a, b)$ ，则
      ```math
      \int_ {a} ^ {b} f (x) d x \leq \int_ {a} ^ {b} g (x) d x
      ```
  - 推论2（估值不等式）
    - 若 $f(x)$ 在区间 $[a, b]$ 上的可积函数，若在区间 $[a, b]$ 上有最大值 $M$ 和最小值 $m$，则
      ```math
      m(b-a)\leq \int_{a}^{b}f(x)dx\leq M(b-a)
      ```
  - 性质6（绝对可积性）
    - 若 $f(x)$ 在区间 $[a, b]$ 上的可积函数，则 $|f(x)|$ 在 $[a, b]$ 上也可积，且
      ```math
      \left| \int_ {a} ^ {b} f (x) d x \right| \leq \int_ {a} ^ {b} | f (x) | d x
      ```
- 积分中值定理

  - 积分第一中值定理
    - 若 $f(x)$ 在 $[a, b]$ 上连续，则至少存在一点 $\xi \in [a, b]$ ，使得
      ```math
      \int_ {a} ^ {b} f (x) d x = f (\xi) (b - a)
      ```
    - 若 $f(x)$ 、 $g(x)$ 在 $[a, b]$ 上连续，且 $g(x)$ 在 $[a, b]$ 上不变号，则至少存在一点 $\xi \in [a, b]$ ，使得
      ```math
      \int_ {a} ^ {b} f (x) g (x) d x = f (\xi) \int_ {a} ^ {b} g (x) d x
      ```
  - 积分第二中值定理
    - 若 $f(x)$ 在 $[a, b]$ 上可积，$g(x)$ 在 $[a,b]$ 上非负的减函数，则存在 $\xi \in [a, b]$ ，使得
      ```math
      \int_{a}^{b}f(x)g(x)dx=g(a)\int_{a}^{\xi}f(x)dx
      ```
    - 若 $f(x)$ 在 $[a, b]$ 上可积，$g(x)$ 在 $[a,b]$ 上非负的增函数，则存在 $\mu \in [a, b]$ ，使得
      ```math
      \int_{a}^{b}f(x)g(x)dx=g(b)\int_{\mu}^{b}f(x)dx
      ```
  - 积分第三中值定理
    - 若 $f(x)$ 在 $[a, b]$ 上可积，$g(x)$ 在 $[a,b]$ 上单调，则存在 $\xi \in [a, b]$ ，使得
      ```math
      \int_{a}^{b}f(x)g(x)dx=g(a)\int_{a}^{\xi}f(x)dx+g(b)\int_{\xi}^{b}f(x)dx
      ```
- Schwarz 不等式

  - Schwarz 不等式
    - 若$f$和$g$在$[a，b]$上可积，则
      ```math
      \left(\int_ {a} ^ {b} f (x) g (x) d x\right) ^ {2} \leq \int_ {a} ^ {b} f ^ {2} (x) d x \cdot \int_ {a} ^ {b} g ^ {2} (x) d x.
      ```
  - Schwarz 不等式的证明
    - 记 $\displaystyle A=\int_{a}^{b}f^{2}(x)dx$，$\displaystyle B=\int_{a}^{b}f(x)g(x)dx$，$\displaystyle C=\int_{a}^{b}g^{2}(x)dx$. 考察积分

      ```math
      \int_{a}^{b}[tf(x)-g(x)]^{2}dx=At^{2}-2Bt+C
      ```

      对一切 $t\in \mathbb{R}$ 非负，所以有判别式 $\Delta=(2B)^{2}-4AC\leq0$，也即$B^{2}\leq AC$.

### 9.4 微积分学基本定理

- 变限函数积分
  - 设函数 $f(x)$ 在 $[a, b]$ 上可积，对任何 $x \in [a, b]$ ， $f(x)$ 在 $[a, x]$ 上也可积，于是，由

    ```math
    \Phi (\mathrm {x}) = \int_ {\mathrm {a}} ^ {\mathrm {x}} \mathrm {f} (\mathrm {t}) \mathrm {d t}, \mathrm {x} \in [ \mathrm {a}, \mathrm {b} ]
    ```

    定义了一个以积分上限x为自变量的函数，称为变上限的定积分，变上限的定积分和变下限的定积分统称为变限积分。
- 微积分学基本定理
  - 函数$f(x)$在$[a，b]$上连续， $\Phi$ 在$[a，b]$上处处可导，则有
    ```math
    \Phi^ {\prime} (x) = \frac {d}{d x} \int_ {a} ^ {x} f (t) d t = f (x), x \in [ a, b ]
    ```
  - 通过微积分学基本定理可以轻松证明 Newton - Leibinz 公式。

### 9.5 定积分的计算

- Newton - Leibinz 公式
  - 若 $f(x)$ 在区间 $[a, b]$ 上连续，且存在原函数 $F(x)$ ，即 $F'(x) = f(x)$ ， $x \in (a, b)$ ，则 $f(x)$ 在 $[a, b]$ 上可积，且
    ```math
    \int_ {a} ^ {b} f (x) d x = F (x) \bigg| _ {a} ^ {b}= F (b) - F (a).
    ```
- 换元积分法
  - 若 $f(x)$ 在区间 $[a, b]$ 上连续， $\varphi'$ 在 $[\alpha, \beta]$ 上可积，且满足

    ```math
    \varphi (\alpha) = a, \varphi (\beta) = b, \varphi \big ([ \alpha , \beta ] \big) \subseteq [ a, b ]
    ```

    定积分换元公式

    ```math
    \int_ {a} ^ {b} f (x) d x = \int_ {\alpha} ^ {\beta} f (\varphi (t)) \varphi^ {\prime} (t) d t
    ```
- 分部积分法
  - 若 $u(x)$ ， $v(x)$ 在区间$[a，b]$上连续， $\varphi^{\prime}$ 在 $[\alpha ,\beta ]$ 上可积，且满足 $u'(x)$ ， $v'(x)$都$[a，b]$上可积，则有定积分分部积分公式：
    ```math
    \int_ {a} ^ {b} u (x) v ^ {\prime} (x) \mathrm {d} x = u (x) v (x) \bigg|_{a} ^ {b} - \int_ {a} ^ {b} u ^ {\prime} (x) v (x) \mathrm {d} x
    ```

## 10 定积分的应用

| 考点                     | 题型 | 知识点概括                               |
| ------------------------ | ---- | ---------------------------------------- |
| 10.1pingmi图形的面积计算 | 计算 | 求曲边梯形、曲边扇形面积、求旋转曲面面积 |
| 10.2立体的体积计算       | 计算 | 由截面面积求体积、求旋转体体积           |
| 10.3平面曲线的弧长与曲率 | 计算 | 平面曲线的弧长、曲率、曲率圆计算         |
| 10.4定积分物理应用       | -    | -                                        |

### 10.1 平面图形的面积计算

- 平面图形面积计算
  - （X型）由上、下两条连续曲线 $y=f_{1}(x)$ 与 $y = f_{2}(x)$ 以及两条直线 $x = a$ 与 $x = b$，且 $f_{1}(x)>f_{2}(x)$ 所围的平面图形的面积计算公式为
    ```math
    \mathrm {A} = \int_ {a} ^ {b} [ f _ {1} (\mathbf {x}) - f _ {2} (\mathbf {x}) ] d \mathbf {x}.
    ```
  - （Y型）由上、下两条连续曲线 $x = \varphi_{1}(y)$ 线与 $x = \varphi_{2}(y)$ 以及两条直线 $y = a$ 与 $y = b$ 所围的平面图形它的面积计算公式为
    ```math
    A = \int_ {a} ^ {b} [ \varphi_ {1} (y) - \varphi_ {2} (y) ] d y.
    ```
  - （曲边扇形）曲线 $r = r(\theta)$ , $\alpha \leq \theta \leq \beta$ , 曲线扇形的面积为
    ```math
    \mathrm {A} = \frac {1}{2} \int_ {\alpha} ^ {\beta} \mathrm {r} ^ {2} (\theta) \mathrm {d} \theta .
    ```
- 旋转曲面面积计算
  - （直角坐标）设平面光滑曲线C的方程为$y=f(x),x\in[a,b]$（不妨设 $f(x)\geq0$），这段曲面绕 $x$ 轴旋转一周得到的旋转曲面
    ```math
    S = 2 \pi \int_ {a} ^ {b} f (x) \sqrt {1 + f ^ {\prime 2} (x)} d x.
    ```
  - （极坐标）设平面光滑曲线C的方程为 ${r} = {r}(\theta)$ ， $\alpha \leq \theta \leq \beta$ ，绕x轴旋转一周得到旋转曲面公式为
    ```math
    S = 2 \pi \int_ {\alpha} ^ {\beta} r (\theta) \sqrt {r ^ {2} (\theta) + [ r ^ {\prime} (\theta) ] ^ {2}} d \theta .
    ```
  - （参数方程）如果光滑曲线 $C$ 由参数方程 ${x} = {x(t)}$ ， ${y} = {y(t)}$ ， ${t}\in [\alpha ,\beta ]$ 给出，且 $y(t)\geqslant 0$ ，那么由弧微分知识推知曲线 $C$ 绕 $x$ 轴旋转所得旋转曲面的面积为
    ```math
    S = 2 \pi \int_ {\alpha} ^ {\beta} y (t) \sqrt {x ^ {\prime 2} (t) + y ^ {\prime 2} (t)} d t.
    ```

### 10.2 立体的体积计算

- 旋转体的体积计算
  - （由截面面积求体积）物体位于 $x = a$ ， $x = b$ 之间，任一垂直于 $\mathbf{x}$ 轴平面与物体相交的截面积为 $A(x),x\epsilon [a,b]$ ，则物体体积为
    ```math
    V = \int_{a}^{b} A(x) \, \mathrm{d}x
    ```
  - （绕 $x$ 轴旋转）函数 $y = f(x)$ 为 $[a,b]$ 上单值连续函数， $a\leq x\leq b$ ， $0\leq y\leq f(x)$ 曲线 $y = f(x)$ 绕 $\mathrm{Ox}$ 轴旋转成旋转体的体积
    ```math
    V_{x} = \pi \int_{a}^{b} f^{2}(x) \, dx
    ```
  - （绕 $y$ 轴旋转）函数 $x = \varphi(y)$ 为 $[c, d]$ 上单值连续函数, $c \leq y \leq d$ , $0 \leq x \leq \varphi(y)$ , 曲线 $x = \varphi(y)$ 绕 Ox 轴旋转成旋转体的体积
    ```math
    V_{y} = \pi \int_{c}^{d}\varphi^{2}(y)\mathrm{d}y
    ```

### 10.3 平面曲线的弧长与曲率

- 曲线弧长计算
  - （直角坐标）若曲线 $y = f(x)$ 为光滑曲线，则在 $[a, b]$ 段上弧长为
    ```math
    l =\displaystyle \int_{a}^{b} \sqrt{1 + [f'(x)]^2} \, {d}x
    ```
  - （极坐标）设 ${r} = {r}(\theta)$ ，且 ${r}'(\theta)$ 在 $[\alpha, \beta]$ 上连续，则其弧长为
    ```math
    S = \displaystyle\int_{\alpha}^{\beta} \sqrt{{r}^2(\theta) + [{r}'(\theta)]^2} \, {d}{\theta}
    ```
  - （参数方程）光滑曲线段 $x = {x(t)}$ ， ${y} = {y(t)}$ ，$t∈[α，β]$ 的弧长计算公式为
    ```math
    S= \displaystyle\int_{\alpha}^{\beta}\sqrt{x^{\prime 2}(\mathrm{t}) + y^{\prime 2}(t)}dt
    ```
- 曲线曲率计算
  - 曲率定义：取曲线 $L$ 上一定点 $P$ 和一动点 $Q$， $P$ 点处曲线切线倾角 $\varphi_{1}$， $Q$ 点处曲线切线倾角 $\varphi_{2}$，记 $\Delta \phi=\varphi_{2}-\varphi_{1}$，$\Delta s$ 为$\overset{\frown}{PQ}$ 的弧长。若极限 $\displaystyle\lim_{ \Delta s \to 0 } \frac{\Delta \varphi}{\Delta s}$存在，则记次极限为曲线 $L$ 在 $P$ 点的曲率。<br><br>
  - （参数方程）光滑曲线段 $x = {x(t)}$ ， ${y} = {y(t)}$ ，$t∈[α，β]$ ，切 $x(t),\ y(t)$ 二阶可导，则在 $(x(t),y(t))$处曲线斜率满足
    ```math
    k=\left| \frac{y''(t)x'(t)-y'(t)x''(t)}{[(x'(t))^{2}+(y'(t))^{2}]^{\frac{3}{2}}} \right|=\left| \frac{y''x'-y'x''}{[(x')^{2}+(y')^{2}]^{\frac{3}{2}}} \right|
    ```
  - （直角坐标）特别的，若曲线 $L:y = f(x)$ 为光滑曲线，$x∈[α，β]$ ，则在 $(x,y)$处曲线斜率满足
    ```math
    k=\frac{|y''|}{[1+(y')^{2}]^{\frac{3}{2}}}
    ```
  - 上半圆周 $y=\sqrt{ a^{2}-x^{2} }$ 的曲率为
    ```math
    k=\frac{|y''|}{[1+(y')^{2}]^{\frac{3}{2}}}=\frac{\left| \displaystyle \frac{-a^{2}}{(a^{2}-x^{2})^{3/2}} \right| }{\left[1+\left( \displaystyle\frac{-x}{\sqrt{ a^{2}-x^{2} }} \right) ^{2}\right]^{\frac{3}{2}}}=\frac{ \displaystyle \frac{a^{2}}{(a^{2}-x^{2})^{3/2}}  }{\left[1+\displaystyle\frac{x^{2}}{a^{2}-x^{2 }}\right]^{\frac{3}{2}}}=\frac{1}{a}
    ```
- 曲率圆和曲率半径
  - 若曲线 $L$ 在点 $P$ 处的曲率为 $k≠0$，在点 $P$ 处曲线 $L$ 的法线上(凹的一侧)取一点 $D$ ,使得 $DP=\dfrac{1}{k}$,以 $D$ 为圆心 $\displaystyle \frac{1}{k}$ 为半径做圆，称此圆为曲线在 $P$ 处的曲率圆，曲率圆的半径 $\displaystyle \frac{1}{k}$ 称为曲率半径.
  - 不难验证曲线在P点处的曲率圆在点P处与曲线L有相同的切线,且在P点附近与曲线位于切线的同侧.

## 11 反常积分

| 考点                        | 题型             | 知识点概括                     |
| --------------------------- | ---------------- | ------------------------------ |
| 11.1 反常积分的概念         | 简答、计算、证明 | 两类反常积分                   |
| 11.2 无穷限反常积分收敛判定 | 简答             | 无穷限反常积分的性质、收敛判定 |
| 11.3 瑕积分的收敛判定       | 简答             | 瑕积分的性质、收敛判定         |

### 11.1 反常积分的概念

- 无穷限反常积分
  - 设函数 $f$ 定义在无穷区间 $[a, +\infty)$ 上，且在任何有限区间 $[a, u]$ 上可积。如果存在极限$\displaystyle\lim _ { {u} \to + \infty} \int_ { {a}} ^ { {u}} {f} ( {x}) {d x} = {J},$ 则称此极限 $J$ 为函数 $f$ 在 $[a, +\infty)$ 上的无穷限反常积分(简称无穷积分)，记作

    ```math
    J =\lim _ { {u} \to + \infty} \int_ { {a}} ^ { {u}}  {f} ( {x})  {d x}= \int_ {a} ^ {+ \infty} f (x) d x,
    ```

    并称 $\displaystyle\int_{{a}}^{+\infty}{f}({x}){d}{x}$ 收敛，如果极限不存在，为方便起见，亦称 $\displaystyle\int_{{a}}^{+\infty}{f}({x}){d}{x}$ 发散。
  - 称极限 $\displaystyle\int_{-\infty}^{+\infty}f(x)dx$ 收敛，当且仅当对任取实数 $a$，$\displaystyle\int_{-\infty}^{a}f(x)dx$ 和$\displaystyle\int_{a}^{+\infty}f(x)dx$ 均收敛，此时记

    ```math
    \displaystyle\int_{-\infty}^{+\infty}f(x)dx=\int_{-\infty}^{a}f(x)dx+\int_{a}^{+\infty}f(x)dx.
    ```
  - 例1：讨论无穷积分 $\displaystyle\int_{1}^{+\infty}\frac{{d}{x}}{{x}^{{p}}}$ 的敛散性

    - ```math
      \int_ {1} ^ { {u}}  \frac { {d x}}{ {x} ^ { {p}}} = \left\{ \begin{array}{l l} \frac {1}{1 -  {p}} ( {u} ^ {1 -  {p}} - 1),&  {p} \neq 1, \\ \ln  {u},&  {p} = 1, \end{array} \right.(u>1), \quad \lim _ { {u} \to + \infty} \int_ {1} ^ { {u}} \frac { {d x}}{ {x} ^ { {P}}} = \left\{ \begin{array}{l l} \frac {1}{ {p} - 1}, &  {p} > 1, \\ + \infty , &  {p} \leqslant 1. \end{array} \right.
      ```
- 暇积分
  - 设函数 $f$ 定义在区间 $(a，b]$ 上，在点 $a$ 的任一右邻域上无界，但在任何内闭区间 $[u, b] \subset (a, b]$ 上有界且可积. 如果存在极限$\displaystyle\lim _ {u \rightarrow a ^ {+}} \int_ {u} ^ {b} f (x) d x = J,$ 则称此极限 $J$ 为无界函数 $f$ 在 $(a, b]$ 上的反常积分(又称瑕积分)，记作

    ```math
    J =\lim _ {u \rightarrow a ^ {+}} \int_ {u} ^ {b} f (x) d x = \int_ {a} ^ {b} f (x) d x,
    ```

    并称反常积分 $\displaystyle\int_{a}^{b} f(x) \, dx$ 收敛. 如果极限不存在，为方便起见，亦称 $\displaystyle\int_{a}^{b} f(x) \, dx$ 发散。
  - 当函数 $f(x)$ 存在瑕点 $c\in(a,b)$时，称极限$\displaystyle\int_{a}^{b}f(x)dx$ 收敛，当且仅当$\displaystyle\int_{a}^{c}f(x)dx$ 和$\displaystyle\int_{c}^{b}f(x)dx$ 均收敛，此时记

    ```math
    \int_{a}^{b}f(x)dx=\int_{a}^{c}f(x)dx+\int_{c}^{b}f(x)dx.
    ```
  - 例2：讨论无穷积分 $\displaystyle\int_{0}^{1}\frac{{d}{x}}{{x}^{{q}}}$ 的敛散性

    - 观察可知 $x = 0$ 为瑕点，讨论参数 $q$
      ```math
      \int_ { {u}} ^ {1} \frac { {d x}}{ {x} ^ { {q}}} = \left\{ \begin{array}{l l} \frac {1}{1 -  {q}} (1 -  {u} ^ {1 -  {q}}), &  {q} \neq 1, \\ - \ln  {u}, &  {q} = 1 \end{array} \right. (0 <  {u} < 1), \quad \lim_{ u \to 0^+ }\int_{u}^{1} \frac{dx}{x^{q}}=\left\{ \begin{array}{l l} \frac {1}{1 -  {q}}, &  0<q<1, \\ +\infty, &  {q} \geq  1 \end{array} \right.
      ```

### 11.2 无穷积分的性质与判定

- 无穷积分的性质
  - （柯西准则） $\displaystyle\int_{a}^{+\infty} f(x) dx$ 收敛 $\Longleftrightarrow$ 任给 $\varepsilon > 0$ ，存在 $G \geqslant a$ ，只要 $u_{1}, u_{2} > G$ ，便有
    ```math
    \left| \int_ {a} ^ {u _ {2}} f (x) d x - \int_ {a} ^ {u _ {1}} f (x) d x \right| = \left| \int_ {u _ {1}} ^ {u _ {2}} f (x) d x \right| < \varepsilon .
    ```
  - （线性性质）若 $\displaystyle\int_{{a}}^{+\infty} f_1(x) \, {d}x =$ 与 $\displaystyle\int_{{a}}^{+\infty} f_2(x) \, {d}x$ 都收敛， $k_1, k_2$ 为任意常数，则 $\displaystyle\int_{{a}}^{+\infty} [k_1 f_1(x) + k_2 f_2(x)] \, {d}x$ 也收敛，且
    ```math
    \int_ {a} ^ {+ \infty} [ k _ {1} f _ {1} (x) + k _ {2} f _ {2} (x) ] d x = k _ {1} \int_ {a} ^ {+ \infty} f _ {1} (x) d x + k _ {2} \int_ {a} ^ {+ \infty} f _ {2} (x) d x.
    ```
  - （区间可加性）若$f$在任何有限区间$[a，u]$上可积，$a<b$，则 $\displaystyle\int_{{a}}^{+\infty}{f}({x}){d}{x}$ 与 $\displaystyle\int_{{b}}^{+\infty}{f}({x}){d}{x}$ 同敛散，且有
    ```math
    \int_ {a} ^ {+ \infty} f (x) d x = \int_ {a} ^ {b} f (x) d x + \int_ {b} ^ {+ \infty} f (x) d x,
    ```
  - （绝对值性质）若 $f$ 在任何有限区间 $[a, u]$ 上可积，且有 $\displaystyle\int_{a}^{+\infty} |f(x)| {d}x$ 收敛，则 $\displaystyle\int_{a}^{+\infty} f(x) {d}x$ 必收敛，并有
    ```math
    \left| \int_ {a} ^ {+ \infty} f (x) d x \right| \leqslant \int_ {a} ^ {+ \infty} | f (x) | d x.
    ```
- 绝对收敛、条件收敛
  - 当 $\displaystyle\int_{a}^{+\infty} |f(x)| {d}x$ 收敛时，称 $\displaystyle\int_{a}^{+\infty} f(x) {d}x$ 为绝对收敛。我们称收敛而不绝对收敛者为条件收敛。<br><br>
- 非负无穷积分收敛性判别
  - （比较判别法——比较法则）设定义在 $[a, +\infty)$ 上的两个非负函数 $f$ 和 $g$ 都在任何有限区间 $[a, u]$ 上可积，且满足 $f(x) \leq g(x), x \in [a, +\infty)$ ；
    1. 当$\displaystyle\int_{{a}}^{+\infty}{g}({x}){d}{x}$ 收敛时，$\displaystyle\int_{{a}}^{+\infty}{f}({x}){d}{x}$ 必收敛；
    2. 当$\displaystyle\int_{{a}}^{+\infty}{f}({x}){d}{x}$ 发散时，$\displaystyle\int_{{a}}^{+\infty}{g}({x}){d}{x}$ 必发散。<br><br>
  - （比较判别法——比较法则的极限形式）若 $f$ 和 $g$ 都在任何有限区间 $[a, u]$ 上可积，当 $x \in [a, +\infty)$ 时， $f(x) \geqslant 0$ ， $g(x) > 0$ ，且 $\displaystyle\lim_{x \to +\infty} \frac{f(x)}{g(x)} = c$ ，则有：
    1. 当 $0 < c < +\infty$ 时， $\displaystyle\int_{a}^{+\infty}f(x)d x$ 与 $\displaystyle\int_{a}^{+\infty}g(x)d x$ 同敛散；
    2. 当 $c = 0$ 时, 由 $\displaystyle\int_{a}^{+\infty} g(x) {d} x$ 收敛可推知 $\displaystyle\int_{a}^{+\infty} f(x) {d} x$ 也收敛；
    3. 当 $c = +\infty$ 时, 由 $\displaystyle\int_{a}^{+\infty} g(x) {d} x$ 发散可推知 $\displaystyle\int_{a}^{+\infty} f(x) {d} x$ 也发散。<br><br>
  - （比较判别法——柯西判别法）设 $f$ 定义于 $[a, +\infty)(a > 0)$ ，且在任何有限区间 $[a, u]$ 上可积，则有
    1. 当 $\displaystyle0 \leq f(x) \leq \frac{1}{x^p}$ , $x \in [a, +\infty)$ , 且 $p > 1$ 时, $\displaystyle\int_{a}^{+\infty} f(x) {d}x$ 收敛。
    2. 当 $\displaystyle f(x) \geq \frac{1}{x^p}$ ， $x \in [a, +\infty)$ ，且 $p \leqslant 1$ 时， $\displaystyle\int_{a}^{+\infty} f(x) \, {d}x$ 发散<br><br>
  - （比较判别法——柯西判别法）设 $f$ 是定义于 $[a, +\infty)$ 上的非负函数，在任何有限区间 $[a, u]$ 上可积，且$\displaystyle\lim _ { {x} \rightarrow + \infty} {x} ^ { {p}} {f} ( {x}) = \lambda$，则有
    1. 当 $p > 1$， $0 \leqslant \lambda < +\infty$ 时， $\displaystyle\int_{a}^{+\infty} f(x) \, {d}x$ 收敛；
    2. 当 $p \leqslant 1$， $0 < \lambda \leqslant +\infty$ 时, $\displaystyle\int_{a}^{+\infty} f(x) {d} x$ 发散。<br><br>
- 一般无穷积分收敛性判别
  - （狄利克雷判别法）若 $\displaystyle{F}({u}) = \int_{{a}}^{{u}} {f}({x}) \, {d}{x}$ 在 $[a, +\infty)$ 上有界， ${g}({x})$ 在 $[a, +\infty)$ 上当 $x \to +\infty$ 时单调趋于 $0$，则 $\displaystyle\int_{a}^{+\infty} {f}(x) \, {d}x$ 收敛。<br><br>
  - （阿贝尔判别法）若 $\displaystyle\int_{{a}}^{+\infty}{f}({x}){d}{x}$ 收敛， ${g}({x})$ 在 $[a, + \infty)$ 上单调有界，则 $\displaystyle\int_{{a}}^{+\infty}{f}({x}){g}({x}){d}{x}$ 收敛。

### 11.3 暇积分的性质与判定

- 暇积分的性质
  - （柯西准则）瑕积分 $\displaystyle\int_{a}^{b} f(x) dx$ (瑕点为 $a$ ) 收敛的充要条件是: 任给 $\varepsilon > 0$ , 存在 $\delta > 0$ , 只要 $u_{1}, u_{2} \in (a, a + \delta)$ , 总有
    ```math
    \left|\int_{u_1}^b f(x)dx - \int_{u_2}^b f(x)dx\right| = \left|\int_{u_1}^{u_2}f(x)dx\right| < \varepsilon.
    ```
  - （线性性质）设函数 $f_1$ 与 $f_2$ 的瑕点同为 $c$， $k_1$ ， $k_2$ 为常数，则当瑕积分 $\displaystyle\int_{a}^{b} f_1(x) dx$ 与 $\displaystyle\int_{a}^{b} f_2(x) dx$ 都收敛时，瑕积分 $\displaystyle\int_{a}^{b} [k f_1(x) + k_2 f_2(x)] dx$ 必定收敛，并有：
    ```math
    \int_{a}^{b} [k_{1} f_{1}(x) + k_{2} f_{2}(x)] {d} x = k_{1} \int_{a}^{b} f_{1}(x) {d} x + k_{2} \int_{a}^{b} f_{2}(x) {d} x
    ```
  - （区间可拆）设函数 $f$ 的瑕点为 $x = a$ ， $c \in (a, b)$ 为任一常数。则瑕积分 $\displaystyle\int_{a}^{b} f(x) \, dx$ 与 $\displaystyle\int_{a}^{c} f(x) \, dx$ 同敛散，并有
    ```math
    \int_ {a} ^ {b} f (x) d x = \int_ {a} ^ {c} f (x) d x + \int_ {c} ^ {b} f (x) d x, 其中\int_{c}^{b}f(x)dx为定积分.
    ```
  - （绝对值性质）设函数 $f$ 的瑕点为 $x = a$ ， $f$ 在 $(a, b]$ 的任一内闭区间 $[u, b]$ 上可积。则当 $\displaystyle\int_{a}^{b} |f(x)| dx$ 收敛时， $\displaystyle\int_{a}^{b} f(x) dx$ 也必定收敛，并有
    ```math
    \left| \int_ {a} ^ {b} f (x) d x \right| \leqslant \int_ {a} ^ {b} | f (x) | d x
    ```
- 绝对收敛、条件收敛
  - 同样地，当 $\displaystyle\int_{{a}}^{{b}}|{f}({x})|{d}{x}$ 收敛时，称 $\displaystyle\int_{{a}}^{{b}}{f}({x}){d}{x}$ 为绝对收敛。又称收敛而不绝对收敛的瑕积分是条件收敛的。<br><br>
- 非负暇积分收敛判定
  - （比较原则）设定义在(a，b]上的两个函数f与g，瑕点同为 $x = a$ ，在任何[u，b]C(a,b]上都可积，且满足$0 \leqslant f (x) \leqslant g (x), x \in (a, b ]$，
    1. 当 $\displaystyle\int_{{a}}^{{b}}{g}({x}){dx}$ 收敛时， $\displaystyle\int_{{a}}^{{b}}{f}({x}){dx}$ 必定收敛；
    2. 当 $\displaystyle\int_{{a}}^{{b}}{f}({x}){dx}$ 发散时， $\displaystyle\int_{{a}}^{{b}}{g}({x}){dx}$ 亦必发散。<br><br>
  - （比较判别法——比较法则的极限形式）又若 ${f}({x}) \geq 0$ ， ${g}({x}) > 0$ ，且 $\displaystyle\lim_{{x} \to {a}^{+}} \frac{{f}({x})}{{g}({x})} = {c}$ ，则有
    1. 当 $0 < c < +\infty$ 时, $\displaystyle\int_{a}^{b} f(x) d x$ 与 $\displaystyle\int_{a}^{b} g(x) d x$ 同敛散;
    2. 当 $c = 0$ 时, 由 $\displaystyle\int_{a}^{b} g(x) {d} x$ 收敛可推知 $\displaystyle\int_{a}^{b} f(x) {d} x$ 也收敛;
    3. 当 $c = +\infty$ 时, 由 $\displaystyle\int_{a}^{b} g(x) {d} x$ 发散可推知 $\displaystyle\int_{a}^{b} f(x) {d} x$ 也发散。<br><br>
  - （比较判别法——柯西判别法）设 $f$ 定义在 $(a, b]$ 上， $a$ 为其瑕点，且在任何 $[u, b] \subset (a, b]$ 上可积，则有：
    1. 当 $\displaystyle0 \leqslant f(x) \leqslant \frac{1}{(x - a)^p}$ ，且 $0 < p < 1$ 时， $\displaystyle\int_{a}^{b} f(x) dx$ 收敛；
    2. 当 $\displaystyle f(x) \geqslant \frac{1}{(x - a)^p}$ ，且 $p \geqslant 1$ 时， $\displaystyle\int_{a}^{b} f(x) \, {d}x$ 发散.<br><br>
  - （比较判别法——柯西判别法）设 $f$ 定义在 $(a, b]$ 上， $a$ 为其瑕点，且在任何 $[u, b]\subset(a, b]$ 上可积，如果$\displaystyle\lim _ { {x} \to a ^ {+}} \left( {x} - a\right) ^ { {p}} {f} ( {x}) = \lambda$，则有
    1. 当 $p > 1, 0 \leqslant \lambda < +\infty$ 时， $\displaystyle\int_{a}^{b} f(x) {d} x$ 收敛；
    2. 当 $p \leqslant 1, 0 < \lambda \leqslant +\infty$ 时， $\displaystyle\int_{a}^{b} f(x) \, dx$ 发散。<br><br>
- 一般瑕积分收敛性判别
  - （狄利克雷判别法）设 ${a}$ 为 ${f(x)}$ 的瑕点，若 $\displaystyle{F(u)} = \int_{{u}}^{{b}}{f(x)}{dx}$ 在$(a，b]$上有界， ${g}({x})$ 在$(a，b]$上单调且 $\displaystyle\lim_{{x}\to {a}^{+}}{g}({x}) = 0$ ，则瑕积分 $\displaystyle\int_{{a}}^{{b}}{f(x)}{g(x)}{dx}$ 收敛。<br><br>
  - （阿贝尔判别法）设 ${a}$ 为 ${f}({x})$ 的瑕点，瑕积分 $\displaystyle\int_{{a}}^{{b}}{f}({x}){d}{x}$ 收敛， ${g}({x})$ 在 $\left({a},{b}\right]$ 上单调有界，则 $\displaystyle\int_{{a}}^{{b}}{f}({x}){g}({x}){d}{x}$ 收敛。

## 12 数项级数

| 考点              | 题型       | 知识点概括                                                       |
| ----------------- | ---------- | ---------------------------------------------------------------- |
| 12.1 级数的收敛性 | 简答、证明 | 级数的收敛性、级数的基本性质、Cauchy 准则、几种重要的级数        |
| 12.2 正项级数     | 简答、证明 | 收敛准则、比式判别法、根式判别法、积分判别法、比较判别法         |
| 12.3 一般项级数   | 简答、证明 | 莱布尼兹判别法、绝对收敛、柯西定理、阿贝尔判别法、狄利克雷判别法 |

### 12.1 级数的收敛

- 数项级数

  - 数项级数定义

    - 给定一个数列{u }。，对它的各项依次用“+”号连接起来的表达式

      ```math
      {u} _ {1} +  {u} _ {2} + \dots + {u} _ {n} + \dots
      ```

      称为常数项无穷级数或数项级数(也常简称级数)，其中 ${ u _ { n } }$ 称为数项级数的通项或一 般项.也常表示为$\displaystyle\sum_{n=1}^{\infty}u_{n}$ 或者简写为 $\displaystyle\sum { u _ { n } }$ 。 <br><br>
  - 数项级数的部分和

    - 数项级数的前 n 项之和，记为 $S_{n}$，称它为数项级数的第 ${ n }$ 个部分和，也简称部分和.
      ```math
      S _ {n} = \sum_ {k = 1} ^ {n} u _ {k} = u _ {1} + u _ {2} + \dots + u _ {n}
      ```
- 数项级数收敛和发散

  - 若数项级数(1)的部分和数列 $\lvert S _ { { n } } \rvert$ 收敛于 S(即 $\displaystyle\lim_{ n \to \infty } { S _ { n } } = { S } )$ ，则称数项级收敛，称 $S$ 为数项级数的和，记作

    ```math
    S = u _ {1} + u _ {2} + \dots + u _ {n} + \dots \text {或} S = \sum u _ {n} 。
    ```

    若 $\{ { S } _ { { n } } \}$ 是发散数列，则称数项级数 $\displaystyle\sum_{n=1}^{\infty}u_{n}$ 发散。 <br><br>
- 级数的基本性质

  1. 若级数 $\displaystyle \sum_{}^{}u_{n}$ 与 $\displaystyle \sum_{}^{}v_{n}$ 都收敛 ，则对任意常数 $c,\ d$，级数 $\sum_{}^{}(cu_{n}+dv_{n})$ 亦收敛，且

     ```math
     \sum \left(c u _ {n} + d v _ {n}\right) = c \sum u _ {n} + d \sum v _ {n} .
     ```
  2. 去掉、增加或改变级数的*有限个*项并不改变级数的敛散性。
  3. 在收敛级数的项中任意加括号，既不改变级数的收敛性，也不改变它的和。  <br><br>
- 柯西准则：

  - （柯西准则）级数收敛的充要条件是：任给正数 $\epsilon$，总存正整数 $N$，总存在正整数 $n>N$ 和 $p>0$，

    ```math
    | u _ {n + 1} + u _ {n + 2} + \dots + u _ {n + p} | <   \epsilon
    ```
  - （级数收敛的必要条件）若级数 $\displaystyle\sum { u _ { n } }$ 收敛，则$\displaystyle\lim_{ n \to \infty }u_{n}=0$
  - （推广）若通项 $\displaystyle\lim_{ n \to \infty }u_{n}\neq 0$，则级数  $\displaystyle\sum { u _ { n } }$ 必发散。

### 12.2 正项级数

- 收敛准则：

  - 正项级数 $\displaystyle\sum_{}^{}u_{n}$ 收敛的充要条件是：部分和数列 $\{S_{n}\}$ 有界，即存在某正数 $M$，对一切正整数 ${ n }$ ，有 $S_{n}<M$ .  <br><br>
- 比较判别法：

  - （比较判别法）设 $\displaystyle\sum_{}^{}u_{n}$ 和 $\displaystyle\sum_{}^{}v_{n}$ 是两个正项级数，如果存在某正数 $N$，对一切 $n>N$ 都有 $u_{n}\leq v_{n}$，则

    1. 若级数 $\displaystyle\sum_{}^{}v_{n}$ 收敛 ，则级数 $\displaystyle\sum_{}^{}u_{n}$ 也收敛（大的收敛，小的收敛）
    2. 若级数 $\displaystyle\sum_{}^{}u_{n}$ 发散 ，则级数 $\displaystyle\sum_{}^{}v_{n}$ 也发散 （小的发散，大的发散） <br><br>
  - （比较判别法极限形式）设 $\displaystyle\sum_{}^{}u_{n}$ 和 $\displaystyle\sum_{}^{}v_{n}$ 是两个正项级数，若 $\displaystyle\lim_{ n \to \infty } \frac{u_{n}}{v_{n}}=l$ ，则

    1. 当 $0 < l < + \infty$ 时 ，级数 $\displaystyle\sum_{}^{}u_{n}$ , $\displaystyle\sum_{}^{}v_{n}$ 同敛散（同界，同敛散）
    2. 当 $l = 0$ 且级数 $\displaystyle\sum_{}^{}v_{n}$ 收敛时，级数 $\displaystyle\sum_{}^{}u_{n}$ 也收敛（大的收敛，小的收敛）
    3. 当 $l = + \infty$ 且级数 $\displaystyle\sum_{}^{}v_{n}$ 发散时，级数 $\displaystyle\sum_{}^{}u_{n}$ 也发散 （小的发散，大的发散） <br><br>
- 比式判别法（$d'Alembert$ 判别法）：

  - （比式判别法）设 $\displaystyle\sum_{}^{}u_{n}$ 为正项级数，且存在某正整数 $N_{0}$ 及常数 $q\ (0<q<1)$ 。

    1. 若对一切 $n>N_{0}$ 有 $\displaystyle\frac {u _ {n + 1}}{u _ {n}} \leqslant q$，则级数 $\displaystyle\sum_{}^{}u_{n}$  收敛;
    2. 若对一切 $n>N_{0}$ 有 $\dfrac { {u} _ { {n + 1}}}{ {u} _ { {n}}} \geqslant 1$，则级数 $\displaystyle\sum_{}^{}u_{n}$ 发散.<br><br>
  - （比式判别法的极限形式）若 $\displaystyle\sum_{}^{}u_{n}$ 为正项级数，且 $\displaystyle\lim_{ n \to \infty } \frac{u_{n+1}}{u_{n}}=q$ 则

    1. 当 $q { < } 1$ 时，级数 $\displaystyle\sum_{}^{}u_{n}$ 收敛 ;
    2. 当 ${ q } > 1$ 或 ${ { q } } = + \infty$ 时 ，级数  $\displaystyle\sum_{}^{}u_{n}$  发散.
    3. 注：当 $q=1$ 时此方法失效，无法判断.<br><br>
- 比式判别法（ $Cauchy$ 判别法）：

  - （根式判别法）设 $\displaystyle\sum_{}^{}u_{n}$ 为正项级数 ，且存在某正数 $N _ { 0 }$ 及常数 $l>0$

    1. 若对一切 ${ n } > { N } _ { 0 }$ 有 $\sqrt [ n ]{u _ {n}} \leqslant l < 1$，则级数 $\displaystyle\sum_{}^{}u_{n}$ 收敛
    2. 若对一切 ${ n } > { N } _ { 0 }$  有 $\sqrt [ n ] { { u } _ { { n } } } \geqslant 1$ 则级数  $\displaystyle\sum_{}^{}u_{n}$  发散. <br><br>
  - （根式判别法的极限形式）设 $\displaystyle\sum_{}^{}u_{n}$ 为正项级数，且 $\displaystyle\lim_{ n \to \infty } \sqrt [ n ] { { u _ { n } } } = { l }$ ，则

    1. 当 $l < 1$ 时 ，级数  $\displaystyle\sum_{}^{}u_{n}$  收敛。
    2. 当 $l > 1$ 时 ，级数  $\displaystyle\sum_{}^{}u_{n}$  发散。
    3. 注：当 $l=1$ 时此方法失效，无法判断。<br><br>
- 积分判别法

  - （积分判别法）设 $f$ 为 $[ 1 , + \infty )$ 上的减函数，则级数 $\displaystyle\sum _ { { n } = 1 } ^ { \infty }f(n)$ 收敛的充分必要条 件是反常积分 $\displaystyle\int _ { 1 } ^ { + \infty } { f } ( { x } ) { d } { x }$ 收敛。 <br><br>
- $Raabe$ 判别法

  - （拉贝判别法）设 $\displaystyle\sum _ { { n } = 1 } ^ { \infty } { u _ { n } } ( { u _ { n } } \neq 0 )$ 是正项级数， $\displaystyle\lim_{ n \to \infty } { n } \left( \frac { { u _ { n } } } { { u _ { n + 1 } } } - 1 \right) = { r } ,$

    1. 当 ${ r } > 1$ 时， $\displaystyle\sum _ { { n } = 1 } ^ { \infty } { u } _ { { n } }$ 收敛;
    2. 当 ${ r } < 1$ 时， $\displaystyle\sum _ { { n } = 1 } ^ { \infty } { u } _ { { n } }$ 发散;
    3. 注：当 ${ r } = 1$ 时此方法失效，即 $\displaystyle\sum _ { { n } = 1 } ^ { \infty } { u } _ { { n } }$ 可能收敛也可能发散;  <br><br>

### 12.3 一般项级数

- $Leibniz$ 判别法：

  - （交错项级数的概念）交错级数的各项符号正负相间，即表示为

    ```math
    {u} _ {1} -  {u} _ {2} +  {u} _ {3} -  {u} _ {4} + \dots + (- 1) ^ { {n} + 1}  {u} _ { {n}} + \dots ( {u} _ { {n}} > 0,  {n} = 1, 2, \dots)
    ```
  - （莱布尼兹判别法）交错项级数收敛，若其满足如下条件：

    1. 数列 $\{ { u } _ { { n } } \}$ 单调递减
    2. $\displaystyle\lim_{ n \to \infty } { u _ { n } } = 0$ <br><br>
- 绝对收敛

  - 绝对收敛定义：

    - （绝对收敛）级数 $\displaystyle\sum_{}^{}u_{n}$   各项的绝对值所组成的级数 $\displaystyle \sum_{}^{}|u_{n}|$ 收敛，则称原级数为绝对收敛。
    - （条件收敛）若 $\displaystyle \sum_{}^{}|u_{n}|$ 发散但  $\displaystyle\sum_{}^{}u_{n}$  收敛，我们称  $\displaystyle\sum_{}^{}u_{n}$  为条件收敛级数。 <br><br>
  - 绝对收敛相关定理：

    - 定理：绝对收敛级数一定收敛。
    - 定理：设级数 $\displaystyle\sum_{}^{}u_{n}$ 绝对收敛，且其和等于 S，则任意重排后所得到的级数也绝对收敛，且有相同的和数。(条件收敛不一定) <br><br>
- $Cauchy$ 定理：

  - （柯西定理）若级数 $\displaystyle\sum { u _ { n } }$ , $\displaystyle\sum { { { v } } _ { { n } } }$ 都绝对收敛，则所有乘积 ${ u } _ { { i } } { v } _ { { j } }\ (i,j\in \mathbb{N}^{*})$ 按任意顺序排列所得到的级数 $\displaystyle\sum { w _ { n } }$ 也绝对收敛，且其和等于 $\displaystyle\left( \sum u_{n} \right)\left( \sum v_{n} \right)$<br><br>
- $Abel$ 判别法：

  - （阿贝尔判别法）若 $\left\{ a_{n} \right\}$ 为单调有界数列，且级数 $\displaystyle \sum b_{n}$ 收敛，则级数 $\displaystyle\sum a_{n}b_{n}$ 收敛.<br><br>
- $Dirichlet$ 判别法:

  - （狄利克雷判别法）若数列$\left\{ a_{n} \right\}$ 单调递减，且$\displaystyle \lim_{ n \to \infty }a_{n}=0$，又级数 $\displaystyle \sum b_{n}$ 的部分和数列有界，则级数 $\displaystyle\sum a_{n}b_{n}$ 收敛.

## 13 函数列与函数项级数

| 考点                                  | 题型       | 知识点                             |
| ------------------------------------- | ---------- | ---------------------------------- |
| 13.1 一致收敛性                       | 简答、证明 | 函数列一致收敛、函数项级数一致收敛 |
| 13.2 一致收敛函数列与函数项级数的性质 | 简答、证明 | 函数列性质、函数项级数性质         |

### 13.1 一致收敛性

**函数列一致收敛**

- 函数列一致收敛

  - （函数列）设 $f_{1},\ f_{2},\ \dots,\ f_{n},\ \dots$ 是一列定义在同一数集 E 上的函数，称为定义 在 E 上的函数列。也可简单地写作 $\{ f _ { n } \}$ 或 $f _ { n }$ ， $n = 1,\ 2,\ ,\ \dots$ <br><br>
  - （点收敛） 设 $x _ { 0 } \in E$ ，以 $x _ { 0 }$ 代人函数列可得数列 $f_{1}(x_{0}),\ f_{2}(x_{0}),\ \dots,\ f_{n}(x_{0}),\ \dots$ 。 若数列 $f _ { n }$ 收敛，则称函数列 $f _ { n }$ 在点 $x _ { 0 }$ 收敛， $x _ { 0 }$ 称为函数列的收敛点. 若数列 $f _ { n }$ 发散， 则称函数列 $f _ { n }$ 在点 $x _ { 0 }$ 发散. 若函数列 $f _ { n }$ 在数集 $D\in E$ 上每一点都收敛，则称 $f _ { n }$ 在数集 $D$ 上收敛. <br><br>
  - （收敛域）使函数列 $\{ f _ { n } \}$ 收敛的全体收敛点集合，称为函数列 $\{ f _ { n } \}$ 的收敛域. <br><br>
  - （一致收敛性）设函数列号 $\{ f _ { n } \}$ 与函数 $f$ 定义在同一数集 $D$ 上，若对任给的正数 $\epsilon$ ， 总存在某一正整数 $N$ ，使得当 $n > N$ 时 ，对一切 $x \in D$ ，都有 $\left| {f _ {n} (x)} - {f (x)} \right| < \varepsilon ,$ 则称函数列 $\{ f _ { n } \}$ 在 $D$ 上一致收敛于 $f$ ，记作

    ```math
    f _ {n} (x) \rightrightarrows f (x)\ (n \rightarrow \infty) ,\ x \in D \quad
    ```

    ```math
    即\ f_{n}(x)\rightrightarrows f(x):\forall \epsilon>0,\ \exists N\in \mathbb{N}^{*}, \ s.t:\  \ n>N时, \ \forall x\in D,|f_{n}(x)-f(x)|<\epsilon
    ```
- $Cauchy$ 收敛准则

  - 一致收敛：$\{ { f } _ { { n } } ( { x } ) \}$ 在 $I$ 上一致收敛 $\Leftrightarrow \forall \varepsilon > 0,\ \exists N > 0,\ 当n, m >N\ 时,\ \forall x \in I,$ 总有

    ```math
    \left|  {f _ {n} (x)} -  {f _ {m} (x)} \right| <   \varepsilon
    ```
  - 非一致收敛： $\{ f _ { n } ( x ) \}$ 在 $I$ 上非一致收敛 $\Leftrightarrow \exists \varepsilon _ { 0 } > 0,\ \forall N > 0,\ \exists n _ { 0 }, m _ { 0 } > N,\ \exists x _ { 0 } \in I$ 使得

    ```math
    \left| f _ {n _ {0}} (x _ {0}) - f _ {m _ {0}} (x _ {0}) \right| \geqslant \varepsilon_ {0}.
    ```
- $Dini$ 定理

  - 设函数列 $\{ { f } _ { { n } } ( { x } ) \}$ 在闭区间 $[a,b]$ 上逐点收敛于 ${ f } ( { x } )$ ， 若

    1. ${ f _ { n } ( x ) \in C [ a , \ b ] }, \ 且f(x) ∈ C[a，b]$ ，其中 $n=1,2,\dots$；
    2. $\forall x \in [a,b] ,\ \{ { f } _ { { n } } ( { x } ) \}$ 关于 ${ n }$ 单调

    则 $\{ f _ { n } ( x ) \}$ 在闭区间 $[ a , \ b ]$ 上一致收敛于 $f(x)$

**函数项级数一致收敛**

- 函数项级数一致收敛

  - （函数项级数）设 $\{ u _ { n } ( x ) \}$ 是定义在数集 $E$ 上的一个函数列，表达式

    ```math
    {u} _ {1} ( {x}) +  {u} _ {2} ( {x}) + \dots +  {u} _ { {n}} ( {x}) + \dots ,  {x} \in  {E}
    ```

    称为定义在 $E$ 上的函数项级数，简记为 $\displaystyle \sum _ { n = 1 } ^ { \infty } u _ { n } ( x )$ 或 $\displaystyle \sum u _ { n } ( x )$ .
  - （和函数）称

    ```math
    S _ { {n}} ( {x}) = \sum_ { {k} = 1} ^ { {n}} u _ { {k}} ( {x}),  {x} \in  {E},  {n} = 1, 2, \dots
    ```

    为函数项级数的部分和函数列。<br><br>
  - 级数 $\displaystyle \sum _ { n = 1 } ^ { \infty } u _ { n } ( x )$ 在 $D$ 上每一点 $x$ 与其所对应的数项级数 $\displaystyle \sum _ { n = 1 } ^ { \infty }$ $u _ { n } ( x _ { 0 } )$ 的和 ${ S } ( { x_{0} } )$ 构成 一个定义在 $D$ 上的函数，称为级数 $\displaystyle\sum u_{n}(x)$ 的和函数，并写作

    ```math
    \mathsf {u} _ {1} ( {x}) + \mathsf {u} _ {2} ( {x}) + \dots + \mathsf {u} _ {n} ( {x}) + \dots = \mathsf {S} ( {x}),  {x} \in \mathsf {D},
    ```

    即$\displaystyle\lim _ {n \to \infty} S _ {n} (x) = S (x), x \in D.$<br><br>
  - （函数项级数一致收敛）设 $\left\{ S_{n}(x) \right\}$ 是函数项级数 $\displaystyle\sum u _ { n } ( x )$ 的部分和函数列. 若  $\left\{ S_{n}(x) \right\}$ 在数集 $D$ 上一致收敛于 $S ( x )$ ，则称 $\displaystyle\sum u _ { n } ( x )$ 在 $D$ 上一致收敛于 $S(x)$. 即

    ```math
    \forall \epsilon>0,\ \exists N\in \mathbb{N}^{*},\ s.t: \ \ n>N 时,\ \forall x\in D, |\sum_{k=1}^{n}u_{k}(x)-S(x)|=|S_{n}(x)-S(x)|<\epsilon
    ```
  - （内闭一致收敛）若 $\sum u_{n}(x)$ 在任意闭区间 $[ a , \ b ] \subset I$ 上一致收敛，则称 $\textstyle \sum u _ { n } ( x )$ 在 $I$ 上内闭一致收敛 。 <br><br>
- $Cauchy$ 收敛准则

  - $\displaystyle \sum _ { { n } = 1 } ^ { \infty } { { u } } _ { { n } } ( { x } )$ 在 $I$ 上一致收敛  $\Leftrightarrow\forall \varepsilon > 0,\ \exists N > 0,$  当 ${ n } > { N },$  对 $\forall { p } \in \mathbb { N },\ \forall x\in I,$  有

    ```math
    \left|  {u} _ { {n + 1}} ( {x}) +  {u} _ { {n + 2}} ( {x}) + \dots +  {u} _ { {n + p}} ( {x}) \right| <   \varepsilon .
    ```
  - $\displaystyle \sum _ { n = 1 } ^ { \infty } u _ { n } ( x )$ 在 $I$ 非上一致收敛 $\Leftrightarrow \exists \varepsilon _ { 0 } > 0,\ \forall N > 0,\ \exists n _ { 0 } > N,\ \exists x _ { 0 } \in I,\ \exists p _ { 0 } \in \mathbb { N }$ 使得

```math
\left| u _ {n _ {0} + 1} (x _ {0}) + u _ {n _ {0} + 2} (x _ {0}) + \dots + u _ {n _ {0} + p _ {0}} (x _ {0}) \right| \geqslant \varepsilon_ {0}.
```

**常用判别方法**

- 优级数判别法（$Weierstrass$ 判别法、$M-$判别法）

  - 根据 $M-$判别法，要证明级数 $\displaystyle \sum _ { n = 1 } ^ { \infty } u _ { n } ( x )$ 在上一致收敛，只要找到收敛的优级数. 即通项 $u _ { n } ( x )$ 放大， 使 $| u _ { n } ( x ) | \leqslant M _ { n },\ \forall x \in I .$ 若级数 $\displaystyle \sum _ { n = 1 } ^ { \infty } M _ { n }$  收敛，则 $\displaystyle \sum _ { n = 1 } ^ { \infty } u _ { n } ( x )$ 在 $I$ 上一致收敛（其实 $\displaystyle \sum _ { n = 1 } ^ { \infty } \left| u _ { n } ( x ) \right|$ 在 $I$ 上一致收敛）。 <br><br>
- $Abel$ 判别法与 $Dirichlet$ 判别法

  - 根据$Abel$ 判别法与 $Dirichlet$ 判别法，要证明级数 $\displaystyle \sum _ { n = 1 } ^ { \infty } u _ { n } ( x )$ 在 I 上一致收敛，关键是将通项写成两个因子相乘，使之符合判别法的条件，即 $u _ { n } ( x ) = a _ { n } ( x ) b _ { n } ( x )$（其中 $b_{n}(x)$ 单调$,\ \forall x\in I$）。 <br><br>
- $Abel$ 判别法：

  - 函数项级数 $\displaystyle \sum_{n=1}^{\infty} u_{n}(x)=\sum_{n=1}^{\infty} a_{n}(x)b_{n}(x)$ 在 $I$ 上一致收敛，如果：

    1. $\displaystyle \sum _ { n = 1 } ^ { \infty } a _ { n } ( x )$ 在 $I$ 上一致收敛;
    2. $\{ { b } _ { n } ( { x } ) \}$ 单调$,\ \forall x\in I$;
    3. $\{ { b } _ { n } ( { x } ) \}$ 在 $I$ 上一致有界， 即$\exists M > 0,\ s.t: \ \forall n\in \mathbb{N}^{*},\ x\in I,$ 有 $|b_{n}(x)|\leq M$。<br><br>
- $Dirichlet$ 判别法：

  - 函数项级数 $\displaystyle \sum_{n=1}^{\infty} u_{n}(x)=\sum_{n=1}^{\infty} a_{n}(x)b_{n}(x)$ 在 $I$ 上一致收敛，如果：
    1. $\left\{ a_{n}(x) \right\}$ 的和函数 $A _ { n } ( x ) = \displaystyle\sum _ { k = 1 } ^ { n }a_{k}(x)$ 在 $I$ 上一致有界;
    2. $\{ { b } _ { n } ( { x } ) \}$ 单调$,\ \forall x\in I$;
    3. $\{ b _ { n } ( x ) \}$ 在 $I$ 上一致收敛于零。
- $Dini$ 定理

  - 设函数项级数 $\displaystyle \sum_{n=1}^{\infty} u_{n}(x)=\sum_{n=1}^{\infty} a_{n}(x)b_{n}(x)$ 在闭区间 $[a,b]$ 上逐点收敛到 $S(x),$ 如果：

    1. ${ S _ { n } ( x ) \in C [ a , \ b ] }, \ 且S(x) ∈ C[a,\ b]$ ，其中 $n=1,2,\dots$；
    2. $\forall x\in [a, \ b],\ \displaystyle\sum_{n=1}^{\infty}u_{n}(x)$ 是正项级数或负项级数

    则 $\displaystyle\sum _ { n = 1 } ^ { \infty } u _ { n } ( x )$ 在闭区间 $[ a , \ b ]$ 上一致收敛于 ${ S } ( { x } )$ .

### 13.2 一致收敛函数列与函数项级数的性质

- 函数列性质

  - 定理:设函数列 $\left\{ f_{n} \right\}$ 在 $( a , \ x _ { 0 } ) \cup ( x _ { 0 } , \ b )$ 上一致收敛于 $f ( x )$ ，且对每个 $n, \displaystyle\lim_{ x \to x_{0} }f_n(x)=a_{n},$  则 $\displaystyle\lim_{ n \to \infty }a _ { n }$ 和 $\displaystyle\lim_{ x \to x_{0} }f(x)$ 均存在且相等。<br><br>
  - 连续性：若函数列 $\{ f _ { n } \}$ 在区间 $l$上一致收敛，且每一项都连续，则其极限函数 $f$ 在 $l$ 上也连续. <br><br>
  - 可积性：若函数列 $\{ f _ { n } \}$ 在 $\left[ a , \ b \right]$ 上一致收敛，且每一项都连续，则

    ```math
    \displaystyle\int _ { a } ^ { b } \lim_{ n \to \infty } f _ { n } ( x ) d x =\lim_{ n \to \infty }\int_{a}^{b}f_{n}(x)dx
    ```
  - 可微性：设 $\{ f _ { n } \}$ 为定义在 $\left[ a , \ b \right]$ 上的函数列，若 $x _ { 0 } \in \left[ a , \ b \right]$ 为 $\{ f _ { n } \}$ 的收敛点， $\{ f _ { n } \}$ 的每一项在 $[ a , \ b ]$ 上有连续的导数，且  $\{ f' _ { n } \}$ 在 $[ a , \ b ]$ 上一致收敛，则

    ```math
    \frac{\mathrm{d} }{\mathrm{d} x}  \left(\lim  _ {n \rightarrow \infty} f _ {n} (x)\right) = \lim  _ {n \rightarrow \infty} \frac{\mathrm{d} }{\mathrm{d} x}  f _ {n} (x).
    ```
- 函数项级数的性质

  - 连续性：若函数项级数 $\displaystyle\sum u _ { n } ( x )$ 在区间 $\left[ a , \ b \right]$ 上一致收敛，且每一项都连续，则其和函数在 $\left[ a , \ b \right]$上也连续. <br><br>
  - 逐项求积： 若函数项级数 $\displaystyle\sum u _ { n } ( x )$ 在 $[ a , \ b ]$ 上一致收敛，且每一项都连续，则

    ```math
    \sum \int_ {a} ^ {b} u _ {n} (x) d x = \int_ {a} ^ {b} \sum u _ {n} (x) d x.
    ```
  - 逐项求导： 若函数项级数$\displaystyle\sum u _ { n } ( x )$ 在 $[ a , \ b ]$ 上每一项都有连续的导函数，且$\exists x_{0}\in[a,\ b]$ 为 $\displaystyle\sum u _ { n } ( x )$  的收敛点，且 $\displaystyle\sum u _ { n } ^ { \prime } ( x )$ 在 $[ a , \ b ]$ 上一致收敛，则

    ```math
    \displaystyle\sum \left(\frac{\mathrm{d} }{\mathrm{d} x}  u _ { {n}} ( {x})\right) = \frac{\mathrm{d} }{\mathrm{d} x}  \left(\sum u _ { {n}} ( {x})\right).
    ```

## 14 幂级数

| 考点                  | 题型             | 知识点概括                                   |
| --------------------- | ---------------- | -------------------------------------------- |
| 14.1 幂级数           | 简答、证明、计算 | 幂级数的收敛区间、幂级数的性质、幂级数的运算 |
| 14.2 函数的幂级数展开 | 简答、证明       | 泰勒级数、麦克劳林级数、初等函数的幂级数展开 |

### 14.1 幂级数

**幂级数的收敛区间**

- （幂级数概念）由幂函数序列 $\left\{ { a } _ { { n } } ( { x } - { x } _ { 0 } ) ^ { { n } } \right\}$ 所产生的函数项级数

  ```math
  \sum_ {n = 0} ^ {\infty} a _ {n} (x - x _ {0}) ^ {n} = a _ {0} + a _ {1} (x - x _ {0}) + \dots + a _ {n} (x - x _ {0}) ^ {n} + \dots , \tag{1}
  ```

  它是一类最简单的函数项级数。下面将着重讨论 ${ { x } } _ { 0 } = 0$ ，即

  ```math
  \displaystyle \sum _ { { n } = 0 } ^ { \infty }a_{n}x^{n}=a_{0}+a_{1}x+a_{2}x^{2}+\dots+a_{n}x^{n}+\dots \tag{2}
  ```

  的情形，因为只要把 $(2)$ 中的 $x$ 换成 $x − x_0$，就得到 $(1)$.
  <br>
- （$Abel$ 定理）

  - 若幂级数 $(2)$ 在 $x=\bar{x}\neq0$ 处收敛，则对满足不等式 $|x|<|\bar{x}|$ 的任何 $x$，幂级数 $(2)$ 收敛且绝对收敛;
  - 若幂级数 $(2)$ 在 $x=\bar{x}$ 处发散，则对满足不等式 $|x|>|\bar{x}|$ 的任何 $x$， 幂级数 $(2)$ 发散。
    <br>
- （收敛半径的求法）设幂级数 $\displaystyle \sum _ { { n } = 1 } ^ { \infty } { { a _ { n } } } { x } ^ { { n } }$ 的收敛半径为 R.

  1. 若 $\displaystyle\lim_{ n \to \infty }\sqrt[n]{ |a_{n}| }$存在 (可为$+\infty$)，则收敛半径 $R=\dfrac{1}{\displaystyle\lim_{ n \to \infty }\sqrt[n]{|a_{n}| }}$
  2. 设幂级数 $\displaystyle \sum _ { { n } = 1 } ^ { \infty } { { a _ { n } x } ^ { { n } } },\ { a } _ { { n } } \neq 0$ ， 则收敛半径 $\displaystyle{ R } = \lim_{ n \to \infty }\left| \frac { { a } _ { { n } } } { { a } _ { { n } + 1 } } \right|$
     <br>
- （收敛域与收敛区间）

  - 收敛区间：$(-R,R)$
  - 收敛域：除了求出收敛区间外，还要讨论收敛区间的边界点。

**幂级数的性质和运算**

- 幂级数性质
  - ($Abel$ 第二定理) 设幂级数 $\displaystyle{ \sum } { } { { a } } _ { { n } } { { x } } ^ { { n } }$ 的收敛半径为 ${ R } > 0$ ， 则此幂级数在区间 $(-R,R)$内的任何闭区间上一致收敛(即内闭一致收敛).
  - 设幂级数 $\displaystyle \sum _ { { n } = 1 } ^ { \infty } { { a _ { n } x ^ { n } } }$ 的收敛半径为 ${ R } > 0$
    1. 若幂级数 $\displaystyle\sum { { a } } _ { { { n } } } { { x } } ^ { { { n } } }$ 在 ${ x } = { R }$ 收敛，则它在任意闭区间 $[a,R]\subset (-R,R]$ 上 一致收敛；其和函数 $S ( { x } )$ 在 ${ x } = { R }$ 点左连续;
    2. 若幂级数 $\displaystyle\sum { { a } } _ { { { n } } } { { x } } ^ { { { n } } }$ 在 ${ x } = -{ R }$ 收敛，则它在任意闭区间 $[-R,a]\subset [-R,R)$ 上 一致收敛；其和函数 $S ( { x } )$ 在 ${ x } = { -R }$ 点右连续
       <br>
- 幂级数和函数的性质
  - 设幂级数 $\displaystyle\sum { { a } } _ { { { n } } } { x } ^ { { { n } } }$ 的收敛半径为 ${ R } > 0$ ，则和函数 $S(x)$ 在 $(-R,R)$ 上连续. <br>
  - 设幂级数 $\displaystyle\sum { a } _ { { n } } { x } ^ { { n } }$ 的收敛半径为 ${ R } > 0$ ，则它在 $(−R,R)$ 上可以逐项求导， 且求导后所得到的幂级数的收敛半径也为 $R$。 <br>
  - 幂级数在包含于收敛域中的任意闭区间上可以逐项积分.

### 14.2 函数的幂级数展开

- （**泰勒级数**）

  ```math
  {f (x) = f (x _ {0}) + f ^ {\prime} (x _ {0}) (x - x _ {0})  + \dots + \frac {f ^ {(n)} (x _ {0})}{n !} (x - x _ {0}) ^ {n} + R _ {n} (x)}
  ```

  这里 $R_n (x)$ 为拉格朗日型余项

  ```math
  {R _ {n} (x) = \frac {f ^ {(n + 1)} (\xi)}{(n + 1) !} (x - x _ {0}) ^ {n + 1}}
  ```

  如果在泰勒公式中抹去余项 ${ R } _ { { n } } ( { x } )$ ，那么在点 ${ X }$ 附近可用 $(1)$ 式右边的多项式来近似 代替，如果函数 $f$ 在 ${ x }_0$ 处存在任意阶的导数，这时称级数

  ```math
  {f (x _ {0}) + f ^ {\prime} (x _ {0}) (x - x _ {0}) + \frac {f ^ {\prime \prime} (x _ {0})}{2 !} (x - x _ {0}) ^ {2} + \cdots + \frac {f ^ {(n)} (x _ {0})}{n !} (x - x _ {0}) ^ {n} + \cdots}
  ```

  为函数 $f$ 在 $x_{0}$ 处的泰勒级数。
  <br>
- （**麦克劳林级数**）

  在实际应用上，主要讨论函数在 $x_{0} = 0$ 处的展开式，这时泰勒展开式可以写作

  ```math
  {f (0)} + \frac {{f ^ {\prime} (0)}}{1 !} {x} + \frac {{f ^ {\prime \prime} (0)}}{2 !} {x ^ {2}} + \dots + \frac {{f ^ {(n)} (0)}}{{n !}} {x ^ {n}} + \dots ,
  ```

  称为 $f$ 的麦克劳林级数
  <br>
- **初等函数的麦克劳林级数**

  ```math
  \begin{align}\displaystyle{e} ^ {{x}} &= \sum_ {{n} = 0} ^ {\infty} \frac {{x} ^ {{n}}}{{n} !} (- \infty <   {x} <   + \infty) \\\displaystyle \sin x &= \sum_ {n = 0} ^ {\infty} \frac {(- 1) ^ {n} x ^ {2 n + 1}}{(2 n + 1) !} (- \infty <   x <   + \infty) \\ \displaystyle\cos x &= \sum_ {n = 0} ^ {\infty} \frac {(- 1) ^ {n} x ^ {2 n}}{(2 n) !} (- \infty <   x <   + \infty) \\ \displaystyle \frac {1}{1 - x} &= \sum_ {n = 0} ^ {\infty} x ^ {n} (- 1 <   x <   1) \\ \displaystyle\frac {1}{1 + x} &= \sum_ {n = 0} ^ {\infty} (- 1) ^ {n} x ^ {n} (- 1 <   x <   1) \\ \ln (1 + x) &= \displaystyle\sum_ {n = 1} ^ {\infty} \frac {(- 1) ^ {n - 1} x ^ {n}}{n} (- 1 <   x \leqslant 1) \\ - \ln (1 - x) &= \displaystyle\sum_ {n = 1} ^ {\infty} \frac {x ^ {n}}{n} (- 1 \leqslant x <   1)\end{align}
  ```
