---
title: "Chapter 3 多元微积分与含参变量积分"
---

# Chapter 3 多元微积分与含参变量积分

## 15 多元函数的极限与连续

| 考点             | 知识点概括                       |
| ---------------- | -------------------------------- |
| 二元函 数的极限  | 二元函数极限的求解方式           |
| 累次极限         | 累次极限与重极限的关系           |
| 多元函数的连续性 | 函数连续、可微、偏导之间的关系   |
| 偏导数与全微分★ | 偏导数与全微分的计算、施瓦茨定理 |

### 15.1 二元函数的极限

- 多元函数的极限: $\displaystyle\lim_{\substack{P\to P_{0}\\ P\in D}}f(P)=A$ ，二元函数的极限: $\displaystyle\lim_{(x,y)\to(x_{0},y_{0})}f(x,y)=A$ 。
- 常见$x\to0$时等价无穷小的替换公式 

  ```math
  \begin{cases}
    x \sim \sin x\sim \tan x\sim \arcsin x\sim \arctan x\sim lm(1+x)\sim e^{x}-1 \\
    \sqrt{ 1+x }-1\sim \dfrac{1}{2}x, \quad 1-\cos x\sim \dfrac{1}{2}x^{2}
    \end{cases}
  ```
- 重要极限$\displaystyle\lim_{ x \to \infty }\left( 1+\frac{1}{x} \right)^{x}=e$

### 15.2 累次极限

- 累次极限: $\displaystyle\lim_{x\to x_{0}}\lim_{y\to y_{0}}f(x,y),\ \lim_{y\to y_{0}}\lim_{x\to x_{0}}f(x,y).$
- 重极限与累次极限的关系
  - 重极限： $x,y$ 以任意方式同时趋于 $x_0,y_0$
  - 累次极限：x, y 依一定先后顺序相继趋于 $x_{0}$ 和 $y_{0}$ 。
  - 它们之间一般不存在关系。但是当三者同时存在时，三者一定相等。
- ★ 累次极限存在但不相等时，重极限一定不存在

### 15.3 多元函数的连续性

- 若 $|f(P) - f(P_0)| < \varepsilon$ ，则称 $f$ 在 $P_0$ 处连续.
- 函数偏导、连续、可微的关系

  - <img class="obsidian-image obsidian-image--list-inline" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/blog/image-20260621125043.png" alt="image-20260621125043.png" loading="lazy" />

### 15.4 偏导数和全微分

**偏导数**

- 二元函数 $z = f(x, y)$ 对 $x$ 求导， $y$ 看做常数；对 $y$ 求导，$x$ 看做常数。函数 $z = f(x, y)$ 关于 $x$ 的偏导数，记作
  ```math
  f _ {x} \left(x _ {0}, y _ {0}\right), \text {或} z _ {x} \left(x _ {0}, y _ {0}\right), \frac {\partial f}{\partial x} \Bigg | _ {\left(x _ {0}, y _ {0}\right)}, \frac {\partial z}{\partial x} \Bigg | _ {\left(x _ {0}, y _ {0}\right)}.
  ```
- 施瓦茨定理：若连续函数$f(x,y)$的二阶混合偏导数$\dfrac{\partial^2f}{\partial x\partial y}, \dfrac{\partial^2f}{\partial y\partial x}$ 在区域 $D$ 内连续, 则 $\dfrac{\partial^2f}{\partial x\partial y} = \dfrac{\partial^2f}{\partial y\partial x}$

**全微分**

- 函数 $z = f(x,y)$ 的全微分可以写为 $dz = \dfrac{\partial z}{\partial x} dx + \dfrac{\partial z}{\partial y} dy$

## 16 多元函数微分学

| 考点                   | 知识点概括                               |
| ---------------------- | ---------------------------------------- |
| 复合函数微分法★       | 复合函数求（高阶）偏导、全微分形式不变性 |
| 方向导数与梯度         | 方向导数与梯度的定义                     |
| Taylor公式和极值问题★ | 多元函数的 Hesse 矩阵、Taylor 展开       |

### 16.1 复合函数微分法

**复合函数求偏导**

- 复合函数求偏导的方法：先画出函数关系图，同路相乘，不同相加
- 设 $z = f(u,v)$ 是 $u,v$ 的函数, $u,v$ 又是 $x,y$ 的函数, $u = \varphi(x,y), v = \psi(x,y)$ , 于是 $z = f[\varphi(x,y), \psi(x,y)]$ 的函数关系图如右图，求导公式为

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/blog/image-20260621125131.png" alt="image-20260621125131.png" loading="lazy" /></figure>

```math
\displaystyle{\frac {\partial z}{\partial y}} = {\frac {\partial z}{\partial u}} \cdot {\frac {\partial u}{\partial y}} + {\frac {\partial z}{\partial v}} \cdot {\frac {\partial v}{\partial y}}
```

  - 记号： $\displaystyle\frac{\partial z}{\partial u} = \frac{\partial f}{\partial u} = f_1'$ , $\displaystyle\frac{\partial z}{\partial v} = \frac{\partial f}{\partial v} = f_2'$ 。

**复合函数求高阶偏导**

- 求 $\displaystyle\frac{\partial}{\partial x}\left(\frac{\partial z}{\partial u}\right)$ 或 $\displaystyle\frac{\partial}{\partial x}\left(\frac{\partial z}{\partial v}\right)$ 时，注意函数的偏导函数仍保持原来函数的复合结构关系，即

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/blog/image-20260621125130.png" alt="image-20260621125130.png" loading="lazy" /></figure>

  - 记号： $\displaystyle\frac{\partial^2z}{\partial u^2} = \frac{\partial^2f}{\partial u^2} = f_{11}^{\prime \prime},\ \frac{\partial^2z}{\partial u\partial v} = \frac{\partial^2f}{\partial u\partial v} = f_{12}^{\prime \prime},\ \frac{\partial^2z}{\partial v\partial u} = \frac{\partial^2f}{\partial v\partial u} = f_{21}^{\prime \prime},\ \frac{\partial^2z}{\partial v^2} = \frac{\partial^2f}{\partial v^2} = f_{22}^{\prime \prime}$

**全微分形式不变性**

- 设 $x = \varphi (s,t),y = \psi (s,t)$ 和复合函数 $z = f(\varphi (s,t),\psi (s,t))$ 均可微，则全微分： 
  ```math
  \begin{array}{l} \mathrm{d} z =\displaystyle \frac {\partial z}{\partial s} \mathrm{d} s + \frac {\partial z}{\partial t} \mathrm{d} t \\ = \displaystyle\left(\frac {\partial z}{\partial x} \frac {\partial x}{\partial s} + \frac {\partial z}{\partial y} \frac {\partial y}{\partial s}\right) d s + \left(\frac {\partial z}{\partial x} \frac {\partial x}{\partial t} + \frac {\partial z}{\partial y} \frac {\partial y}{\partial t}\right) d t  \\ \displaystyle= \frac {\partial z}{\partial x} \left(\frac {\partial x}{\partial s} \mathrm{d} s + \frac {\partial x}{\partial t} \mathrm{d} t\right) + \frac {\partial z}{\partial y} \left(\frac {\partial y}{\partial s} \mathrm{d} s + \frac {\partial y}{\partial t} \mathrm{d} t\right)  \\ \displaystyle=\frac {\partial z}{\partial x} d x + \frac {\partial z}{\partial y} d y \\ \end{array}
  ```

  - 其中满足 $\mathrm{dx} = \frac{\partial x}{\partial s}\mathrm{ds} + \frac{\partial x}{\partial t}\mathrm{dt},\mathrm{dy} = \frac{\partial y}{\partial s}\mathrm{ds} + \frac{\partial y}{\partial t}\mathrm{dt}.$

### 16.2 方向导数与梯度

**方向导数**

- $z = f(x, y)$ 在点 $(x_0, y_0)$ 沿方向 $\vec{l}$ 的方向导数的计算公式: 
  ```math
  {\frac {\partial f}{\partial \vec{l} }} = {\frac {\partial f}{\partial x}} \cos \varphi + {\frac {\partial f}{\partial y}} \sin \varphi ,
  ```

  其中 $(\cos \varphi, \sin \varphi)$ 表示与 $\vec{l}$ 同向的单位向量，即 $(\cos \varphi, \sin \varphi) = \frac{\vec{l}}{|\vec{l}|}$ 。

**梯度**

- 二元函数 $z = f(x, y)$ 在点 $P(x_0, y_0)$ 的梯度，记作 $\operatorname{grad} f(x_0, y_0)$ 或 $\nabla f(x_0, y_0)$ . 
  ```math
  \operatorname{grad} f \left(x _ {0}, y _ {0}\right) = f _ {x} ^ {\prime} \left(x _ {0}, y _ {0}\right) \vec {i} + f _ {y} ^ {\prime} \left(x _ {0}, y _ {0}\right) \vec {j}
  ```
- 三元函数 $u = f(x, y, z)$ 在点 $P(x_0, y_0, z_0)$ 的梯度，记作 $\operatorname{grad} f(x_0, y_0, z_0)$ 或 $\nabla f(x_0, y_0, z_0)$ .
  ```math
  \operatorname{grad} f \left(x _ {0}, y _ {0}, z _ {0}\right) = f _ {x} ^ {\prime} \left(x _ {0}, y _ {0}, z _ {0}\right) \vec {i} + f _ {y} ^ {\prime} \left(x _ {0}, y _ {0} z _ {0}\right) \vec {j} + f _ {z} ^ {\prime} \left(x _ {0}, y _ {0}, z _ {0}\right) \vec {k}
  ```

方向导数和梯度的本质都是求偏导数

### 16.3 Taylor公式与极值问题

**极值**

- （极值定义）设 $z = f(x, y)$ 在点 $P_{0}(x_{0}, y_{0})$ 的某邻域 $U(P_{0})$ 内有定义。若 $f(P) \leq f(P_{0})$ (或 $f(P) \geq f(P_{0})$ )，则称 f 在 $P_{0}$ 点取得极大（或极小）值，点 $P_{0}$ 称为 f 的极大（或极小）点。
  - 极大值、极小值统称为极值；极大值、极小值统称为极值点。
    <br>
- （极值必要条件）函数 $f$ 在 $P_{0}$ 处存在偏导数, 且在 $P_{0}$ 处取得极值, 则有 $f_{x}(P_{0}) = f_{y}(P_{0}) = 0$ （驻点）.
  <br>
- （Hesse 矩阵）设二元函数 $f$ 在 $P_0$ 的某邻域上具有二阶连续偏导数，且 $P_0$ 是 $f$ 的驻点，则
  - 当 $H_f(P_0)$ 是正定矩阵时，$f$ 在 $P_0$ 取得极小值；
  - 当 $H_f(P_0)$ 是负定矩阵时，$f$ 在 $P_0$ 取得极大值；
  - $H_f(P_0)$ 不定时不取极值。
  - ```math
    H _ {f} \left(P _ {0}\right) = \left( \begin{array}{c c} f _ {x x} \left(P _ {0}\right) & f _ {x y} \left(P _ {0}\right) \\ f _ {y x} \left(P _ {0}\right) & f _ {y y} \left(P _ {0}\right) \end{array} \right)
    ```
- 注：驻点是取极值点的既不充分也不必要条件.
- 求二元函数 $z = f(x,y)$ 极值的一般方法：
  - 第一步：解方程组 $f_{x}(x,y) = 0, f_{y}(x,y) = 0$ ，求得一切实数解，即可以得到所有的解（即驻点） $(x_0, y_0)$
  - 第二步：对于每一个驻点 $(x_0, y_0)$ ，求出二阶偏导数的值：
    ```math
    A = f _ {x x} \left(x _ {0}, y _ {0}\right), B = f _ {x y} \left(x _ {0}, y _ {0}\right), C = f _ {y y} \left(x _ {0}, y _ {0}\right)
    ```
  - 第三步：对每一个驻点 $(x_0, y_0)$ 进行判断
    - 若$AC - B^{2} > 0$ ，有极值，且 $A\begin{cases}>0, 有极小值 \\< 0 ，有极大值\end{cases}$
    - 若$AC - B^{2} < 0$ ，无极值；
    - 若$AC - B^{2} = 0$ ，不确定。

**Taylor 公式**

- （中值定理）设二元函数 f 在凸开域 $D \subset R^{2}$ 上可微，则对任意两点 $P(a, b)$ 和 $Q(a + h, b + k)$ ，存在实数 $\theta \in (0, 1)$ 成立

  ```math
  f (a + h, b + k) - f (a, b) = f _ {x} (a + \theta h, b + \theta k) h + f _ {y} (a + \theta h, b + \theta k) k
  ```
- （Lagrange 余项的 Taylo 公式）二元函数 f 在 $P_{0} = (x_{0}, y_{0})$ 的某邻域 $U(P_0)$ 上有 $n + 1$ 阶连续偏导数, 则对 $U(P_0)$ 上任意一点 $(x_0 + h, y_0 + k)$ , 存在 $\theta \in (0,1)$ 使得

  ```math
  \begin{array}{l} \displaystyle f \left(x _ {0} + h, y _ {0} + k\right) = f \left(x _ {0} + y _ {0}\right) + \left(h \frac {\partial}{\partial x} + k \frac {\partial}{\partial y}\right) f \left(x _ {0}, y _ {0}\right) \\ \displaystyle+ \frac {1}{2 !} \left(h \frac {\partial}{\partial x} + k \frac {\partial}{\partial y}\right) ^ {2} f \left(x _ {0}, y _ {0}\right) + \dots \dots + \frac {1}{n !} \left(h \frac {\partial}{\partial x} + k \frac {\partial}{\partial y}\right) ^ {n} f \left(x _ {0}, y _ {0}\right) \\\displaystyle + \frac {1}{(n + 1) !} \left(h \frac {\partial}{\partial x} + k \frac {\partial}{\partial y}\right) ^ {n + 1} f \left(x _ {0} + \theta h, y _ {0} + \theta k\right)  \end{array}
  ```

  其中 $\displaystyle\left(h\frac{\partial}{\partial x} + k\frac{\partial}{\partial y}\right)^{m}f(x_0,y_0) = \sum_{i = 0}^{m}\binom {m}{i}\frac{\partial^n f}{\partial x^i\partial y^{m - i}}\Big|_{(x_0,y_0)}h^i k^{m - i}.$

## 17 隐函数定理及应用

| 考点                   | 知识点概括                                         |
| ---------------------- | -------------------------------------------------- |
| 隐函数（组）及其导数★ | 隐函数（组）存在唯一性定理、隐函数（组）偏导数求法 |
| 几何应用               | 空间曲线的切线和法平面、空间曲面的切平面与法线     |
| 条件极值               | Lagrange乘子法                                     |

### 17.1 隐函数（组）的导数

**隐函数**

- 设 $F(x,y,z)=0$ 确定隐函数 $z=f(x,y)$ ，求其偏导数$\displaystyle \frac{ \partial z }{ \partial x },\ \frac{ \partial z }{ \partial y }$：
  - 将 $F\big(x,y,z(x,y)\big)=0$ 两侧分别同时对 $x,y$ 求偏导，注意 $z(x,y)$ 是 $x,y$ 的函数，$x$ 不是 $y$ 的函数，$y$ 也不是 $x$ 的函数。
    ```math
    F_{x}+F_{z}z_{x}=0, \quad F_{y}+F_{z}z_{y}=0
    ```
  - 整理得到偏导数的表达式：$\displaystyle\frac{ \partial z }{ \partial x }=-\frac{F_{x}}{F_{z}}, \quad\frac{ \partial z }{ \partial y }=-\frac{F_{y}}{F_{z}}$.
    <br>
- （多元隐函数存在唯一性定理）若函数 $F(x_{1},x_{2},\dots,x_{n},y)$ 满足：
  - $(i)$ $F(x_{1},x_{2},\ldots ,x_{n},y)$ 在以 $P_0(x_{1}^{0},x_{2}^{0},\dots ,x_{n}^{0},y^{0})$ 为内点的某区域 $D$ 连续
  - $(ii)$ 在$P_{0}$ 点有 $F(x_{1}^{0},x_{2}^{0},\dots ,x_{n}^{0},y^{0}) = 0$
  - $(iii)$ $F$ 在 $D$ 上存在全体连续偏导数
  - $(iv)$ $F_{y}(x_{1}^{0}, x_{2}^{0}, \ldots, y^{0}) \neq 0$ 
    ```math
    \Rightarrow  \text {唯一确定} n \text {元连续隐函数} y = f (x _ {1}, x _ {2}, \dots , x _ {n})   \text {，其有全体连续偏导数}\ f _ {x _ {i}}=\frac{ \partial y }{ \partial x_{i} } = - \frac{F _ {x _ {i}} }{ F _ {y} }.
    ```

**隐函数组**

- 设 $\begin{cases}F(x,y,u,v)=0 \\ G(x,y,u,v)=0\end{cases}$ 确定隐函数组 $\begin{cases}u=f(x,y) \\ v=g(x,y)\end{cases}$ ，求偏导数$\displaystyle \frac{ \partial u }{ \partial x },\ \frac{ \partial u }{ \partial y },\ \frac{ \partial v }{ \partial x },\ \frac{ \partial v }{ \partial y }$：
  - 先对方程组分别对$x,y$求偏导得
    ```math
    \begin{cases} F_{x}+F_{u}u_{x}+F_{v}v_{x}=0 \\ G_{x}+G_{u}u_{x}+G_{v}v_{x}=0 \end{cases}, \quad \begin{cases} F_{y}+F_{u}u_{y}+F_{v}v_{y}=0 \\ G_{y}+G_{u}u_{y}+G_{v}v_{y}=0 \end{cases}
    ```
  - 使用 Cramer 法则或高斯消元法可以得到偏导数的表达式：
    ```math
    \frac{ \partial u }{ \partial x }=-\frac{1}{J}\frac{ \partial (F,G) }{ \partial (x,v) }, \quad \frac{ \partial u }{ \partial y }=-\frac{1}{J}\frac{ \partial (F,G) }{ \partial (y,v) }, \quad \frac{ \partial v }{ \partial x }=-\frac{1}{J}\frac{ \partial (F,G) }{ \partial (u,y) }, \quad \frac{ \partial v }{ \partial y }=-\frac{1}{J}\frac{ \partial (F,G) }{ \partial (u,y) }
    ```

    - 其中 $J$ 为函数 $F,G$ 对变量 $u,v$ 的 $Jacobi$ 行列式 $J=\dfrac{ \partial (F,G) }{ \partial (u,v) }=\begin{vmatrix}F_{u} & F_{v} \\ G_{u}&G_{v} \end{vmatrix}$
    - 分子即为将 $J$ 中处于偏导数分子位置的变量替换为分母位置的变量。
      <br>
- （多元隐函数组存在唯一性定理）若函数 $F(x,y,u,v)$ 与 $G(x,y,u,v)$ 满足：
  - $(i)$ $F,G$ 在以$P_{0}(x_{0},y_{0},u_{0},v_{0})$ 为内点的某区域 $D$ 连续
  - $(ii)$ 在$P_{0}$ 点有 $F(x_{0},y_{0},u_{0},v_{0})=G(x_{0},y_{0},u_{0},v_{0}) = 0$
  - $(iii)$ $F,G$ 在 $D$ 上存在全体连续偏导数
  - $(iv)$ $\dfrac{ \partial (F,G) }{ \partial (u,v) }\Bigg|_{P_{0}}=\begin{vmatrix}F_{u}(P_{0}) & F_{v}(P_{0}) \\ G_{u}(P_{0})&G_{v}(P_{0}) \end{vmatrix} \neq 0$
  - ```math
    \Rightarrow \text {唯一确定连续隐函数} \begin{cases}u=f(x,y) \\ v=g(x,y)\end{cases} \text {，其有全体连续偏导数}\displaystyle \frac{ \partial u }{ \partial x },\ \frac{ \partial u }{ \partial y },\ \frac{ \partial v }{ \partial x },\ \frac{ \partial v }{ \partial y }.
    ```

### 17.2 几何应用

**空间曲线的切线和法平面**

- 设由参数方程给出的空间曲线 $\vec{r}(t)=(x(t),y(t),z(t))$ ，则点 $(x(t_{0}),y(t_{0}),z(t_{0}))$ 处的切线和法平面方程为：
  - ```math
    切线：\frac {x - x _ {0}}{x ^ {\prime} (t _ {0})} = \frac {y - y _ {0}}{y ^ {\prime} (t _ {0})} = \frac {z - z _ {0}}{z ^ {\prime} (t _ {0})}
    ```
  - ```math
    法平面：x ^ {\prime} \left(t _ {0}\right) \left(x - x _ {0}\right) + y ^ {\prime} \left(t _ {0}\right) \left(y - y _ {0}\right) + z ^ {\prime} \left(t _ {0}\right) \left(z - z _ {0}\right) = 0
    ```

**空间曲面的切平面与法线**

- 设由隐式方程给出的空间曲面 $F(x,y,z)=0$ ，则点 $(x_{0},y_{0},z_{0})$ 处的切平面和法线方程为：
  - ```math
    切平面：F _ {x} \left(x _ {0}, y _ {0}, z _ {0}\right) (x - x _ {0}) + F _ {y} \left(x _ {0}, y _ {0}, z _ {0}\right) (y - y _ {0}) + F _ {z} \left(x _ {0}, y _ {0}, z _ {0}\right) (z - z _ {0}) = 0
    ```
  - ```math
    法线：\frac {x - x _ {0}}{F _ {x} \left(x _ {0} , y _ {0} , z _ {0}\right)} = \frac {y - y _ {0}}{F _ {y} \left(x _ {0} , y _ {0} , z _ {0}\right)} = \frac {z - z _ {0}}{F _ {y} \left(x _ {0} , y _ {0} , z _ {0}\right)}
    ```

### 17.3 条件极值

**二元函数条件极值**

- 求目标函数 $z = f(x,y)$ 在约束条件 $\phi (x,y) = 0$ 下的极值：
  - 使用 Lagrange 乘子法，构造辅助函数$F(x,y,\lambda) = f(x,y) + \lambda \phi (x,y)$
  - 对$x,y,\lambda$分别求偏导可以得到方程组: $\left\{ \begin{array}{l} F_x = f_x(x, y) + \lambda \phi_x(x, y) = 0, \\ F_y = f_y(x, y) + \lambda \phi_y(x, y) = 0, \\ F_\lambda = \varphi(x, y) = 0. \end{array} \right.$
  - 解得驻点 $(x_0, y_0)$ , 则 $(x_0, y_0)$ 就是函数 $f(x, y)$ 在条件下 $\phi(x, y) = 0$ 的可能极值点。

<br>

**多元函数条件极值**

- 求目标函数 $y=f(x_{1},x_{2},\dots,x_{m})$ 在 $m$ 个条件约束：$\phi_{k}(x_{1},x_{2},\dots,x_{n})=0,\ k=1,2,\dots,m$ 下的极值
  - 使用 Lagrange 乘子法，构造 Lagrange 函数
    ```math
    L(x_{1},\dots,x_{n},\lambda_{1},\dots,\lambda_{m})=\left( f+\sum_{i=1}^{m}\lambda _{i}\phi_{i} \right)(x_{1},x_{2},\dots,x_{n})
    ```
  - 通过方程组$\displaystyle \frac{ \partial L }{ \partial x_{1} }=\dots=\frac{ \partial L }{ \partial x_{n} }=\frac{ \partial L }{ \partial \lambda_{1} }=\dots=\frac{ \partial L }{ \partial \lambda_{m} }=0$ 解得稳定点$(x_{1}^{0},\dots,x_{n}^{0},\lambda_{1}^{0},\dots,\lambda_{m}^{0})$，
  - 则$(x_{1}^{0},x_{2}^{0},\dots,x_{n}^{0})$ 就是函数 $f(x_{1},x_{2},\dots,x_{m})$ 在约束$\phi_{k}(x_{1},x_{2},\dots,x_{n})=0,\ k=1,2,\dots,m$ 下的可能极值点。

## 18 含参量积分

| 考点             | 知识点概括                                         |
| ---------------- | -------------------------------------------------- |
| 含参量正常积分   | 两类含参量正常积分、其连续性、可微性、可积性       |
| 含参量反常积分★ | 含参量反常积分的一致收敛、其连续性、可微性、可积性 |

### 18.1 含参量正常积分

**含参量正常积分的定义**

- （第I类含参量正常积分）设 $f(x,y)$ 是定义在矩形区域 $R = [a,b]\times [c,d]$ 上的二元函数。

  - 倘若 $f(x,y)$ 这时在 $[c,d]$ 上可积, 则其积分值
    ```math
    \varphi (x) = \int_ {c} ^ {d} f (x, y) d y, x \in [ a, b ]
    ```

    是定义在 $[a, b]$ 上的函数.
    <br>
- （第II类含参量正常积分）一般地, 设 $f(x, y)$ 为定义在区域 $G = \{(x, y) \mid c (x) \leq y \leq d (x), a \leq x \leq b \}$上的二元函数，其中 $c(x), d(x)\in C[a, b]$。

  - 若对于 $[a, b]$ 上每一固定的 $x$ 值，作为 $y$ 的函数在闭区间 $[c(x), d(x)]$ 上可积，则其积分值 
    ```math
    F (x) = \int_ {c (x)} ^ {d (x)} f (x, y) d y, x \in [ a, b ]
    ```

    是定义在 $[a, b]$ 上的函数.

**含参量正常积分的性质**

- （连续性）极限、积分算子可交换

  1. $f$ 连续时， $\displaystyle\lim_{x\to x_0}\int_c^d f(x,y)\mathrm{d}y = \int_c^d\lim_{x\to x_0}f(x,y)\mathrm{d}y$ 成立。
  2. 当 $f(x), a(x), d(x)$ 都连续时， $\displaystyle\lim_{x \to x_0} \int_{c(x)}^{d(x)} f(x, y) \, \mathrm{d}y = \int_{c(x)}^{d(x)} \lim_{x \to x_0} f(x, y) \, \mathrm{d}y$ 成立.
     <br>
- (可微性) 微分、积分算子可交换

  1. 当 $f$ 和 $f_{x}$ 都连续时， $\displaystyle\frac{d}{dx} \int_{c}^{d} f(x, y) \mathrm{d}y = \int_{c}^{d} \frac{\partial}{\partial x} f(x, y) \mathrm{d}y$ 成立。
  2. 当 $f$ 和 $f_{x}$ 都连续时，且 $c(x), d(x)$ 都可微时， $\displaystyle\frac{d}{dx} \int_{c(x)}^{d(x)} f(x, y) \mathrm{d}y = \int_{c(x)}^{d(x)} \frac{\partial}{\partial x} f(x, y) \mathrm{d}y + f\big(x, d(x)\big) d'(x) - f\big(x, c(x)\big) c'(x)$ 成立。
     <br>
- (求积顺序无关)

  1. $f$ 连续时, $\displaystyle\int_{a}^{b}\left[\int_{c}^{d}f(x,y)\mathrm{d}y\right]\mathrm{d}x = \int_{c}^{d}\left[\int_{a}^{b}f(x,y)\mathrm{d}x\right]\mathrm{d}y.$
  2. 注：$\displaystyle\int_{a(x)}^{b(x)}\left[\int_{c}^{d}f(x,y)\mathrm{d}y\right]\mathrm{d}x = \int_{c}^{d}\left[\int_{a(x)}^{b(x)}f(x,y)\mathrm{d}x\right]\mathrm{d}y$ 不会成立，例如 $\displaystyle\int_x^{3x}2x\mathrm{d}x$ 无法积分。

### 18.2 含参量反常积分一致收敛性

**含参量反常积分定义**

- （含参量反常积分）设函数 $f(x,y)$ 定义在无界区域 $R=I\times[c,+\infty)$ 上，其中 I 是任意区间。若 $\forall x\in I$ ，反常积分 
  ```math
  \Phi (x) = \int_ {c} ^ {+ \infty} f (x, y) d y \tag{1}
  ```

  都收敛，则 $\Phi(x)$ 是区间 $I$ 上的函数。称 $(1)$ 为定义在 $I$ 上的含参量 $x$ 的无穷限反常积分，或称含参量反常积分。

<br>

- （含参量反常积分一致收敛性）若含参量反常积分 $(1)$ 与函数 $\Phi(x)$ 有：
  - 对 $\forall \varepsilon > 0, \exists N > c$ ，使得当 $M > N$ 时，对一切 $x \in I$ ，都有 $\displaystyle\left|\int_{c}^{M} f(x, y) dy - \Phi(x)\right| < \varepsilon$ ，即 $\displaystyle\left|\int_{M}^{+\infty} f(x, y) dy\right| < \varepsilon$
  - 则称含参量反常积分 $(1)$ 在 $I$ 上一致收敛于 $\Phi(x)$ 或简单地说含参量积分 $(1)$ 在 $I$ 上一致收敛。 <br>
  - 注：由定义， $\Phi (x) = \int_{c}^{+\infty}f(x,y)dy$ 在 $I$ 上一致收敛于 $\Phi(x)$ 的充要条件是
    ```math
    \eta (A) = \sup _ {x \in I} \left\{\left| \int_ {A} ^ {+ \infty} f (x, y) d y \right|\right\}\rightarrow 0\  (A \rightarrow + \infty)
    ```
  - 注：含参量反常积分的连续性、可微性、可积性，只需在前面加上含参量反常积分一致收敛的条件即可。

## 19 曲线积分

| 考点             | 知识点概括                        |
| ---------------- | --------------------------------- |
| 第I类曲线积分    | 第I类曲线积分的定义及化简         |
| 第II类曲线积分★ | 第II类曲线积分的定义及性质        |
| Green 公式       | Green公式的使用、积分与路径无关性 |

### 19.1 第I类曲线积分

- （标量场的曲线积分）设光滑曲线 $L:\ \left\{\begin{aligned}x&=\varphi(t)\\ y&=\psi(t)\end{aligned}\right.$ $t\in[\alpha,\beta]$ ，则第I类曲线积分计算公式为： 

  ```math
  I = \int_ {L} f (x, y) d s = \int_ {\alpha} ^ {\beta} f [ \varphi (t), \psi (t) ] \sqrt {[ \varphi^ {\prime} (t) ] ^ {2} + [ \psi^ {\prime} (t) ] ^ {2}} d t\quad
    (\alpha <   \beta)
  ```

  其中 $f(x,y)$ 叫做被积函数，$L$ 叫做积分弧，$ds$ 称为弧长元素。
  <br>
- 第I类曲线积分的化简

  - （函数型曲线）曲线表达式为 $L:\ y=\varphi(x), \ x\in[a,b]$ 时
    ```math
    \int_{L}f(x,y)ds=\int_{a}^{b}f\big(x,\varphi(x)\big)\sqrt{ 1+[\varphi'(x)]^{2} }dx.
    ```
  - （奇函数特性）当平面曲线 $L$ 关于 $x$ 轴对称，被积函数 $f(x, y)$ 关于另一个变量 $y$ 是奇函数，即 $f(x, -y) = -f(x, y)$ ，则 $\displaystyle\int_{L} f(x, y) ds = 0$ ;
  - （轮换对称性）若平面曲线 $L$ 关于直线 $y = x$ 对称，（也可说成曲线关于 $x, y$ 轮换对称），则 
    ```math
    \int_ {L} f (x, y) d s = \int_ {L} f (y, x) d s = \frac {1}{2} \int_ {L} [ f (x, y) + f (y, x) ] d s
    ```

    - 特别的, $\displaystyle\int_{L} f(x) ds = \int_{L} f(y) ds = \frac{1}{2} \int_{L} [f(x) + f(y)] ds$ .

### 19.2 第II类曲线积分

- （矢量场的曲线积分）设光滑曲线 $L:\left\{ \begin{array}{ll}x = \varphi (t),\\ y = \psi (t) \end{array} \right.$ $t:\alpha \to \beta$ ，则则第II类曲线积分计算公式为：
  ```math
  \int_{L}\big(P(x,y),Q(x,y)\big)\cdot d\vec{l} =\int_ {L} P (x, y) d x + Q (x, y) d y = \int_ {\alpha} ^ {\beta} \Big[P \big( \varphi (t), \psi (t) \big) \varphi^ {\prime} (t) + Q \big( \varphi (t), \psi (t) \big) \psi^ {\prime} (t) \Big] d t
  ```
- 第II类曲线积分的性质
  - （方向性）设 $L$ 是有向光滑曲线弧， $L^{-}$ 是 $L$ 的相反方向曲线弧，则 
    ```math
    \int_ {L ^ {-}} P d x + Q d y = - \int_ {L} P d x + Q d y
    ```
  - （积分曲线的可加性）若 $L = L_{1} + L_{2}$ ，且 $L_{1}, L_{2}$ 的方向与 L 方向一致，则 
    ```math
    \int_ {L _ {1}} P d x + Q d y = \int_ {L _ {1}} P d x + Q d y + \int_ {L _ {2}} P d x + Q d y
    ```

### 19.3 Green公式

- （Green 公式）设平面闭区域 D 由分段光滑的曲线 $\partial D^{+}$ 围成，函数 $P(x,y)$ ， $Q(x,y)$ 在 D 上具有一阶连续偏导数，则有

  ```math
  \oint_ {\partial D ^ {+}} P (x, y) d x + Q (x, y) d y = \iint_ {D} \left(\frac {\partial Q}{\partial x} - \frac {\partial P}{\partial y}\right) d x d y
  ```

  其中 $\partial D^{+}$ 是 D 的取正向的边界曲线。

  - 边界曲线的正向规定：当一个人站在 $\partial D$ 上，沿着该方向向前行走时，区域 $D$ 中靠近他的那一部分永远在他的左侧。
    <br>
- 使用 Green 注意：

  1. 定理中 $P(x,y)$ , $Q(x,y)$ 在 D 上的一阶偏导数连续, 否则公式不一定成立;
  2. 边界曲线 $\partial D^{+}$ 必须是正向的。（若是负向的 $\partial D^{-}$ ，则右端添加负号）；
  3. $\partial D^{+}$ 是一条或者多条封闭曲线构成，必须封闭，必须是 $D$ 的正向边界
     - 如果曲线不封闭，则应添加一段曲线（为了方便：添加平行于坐标轴的线段或者折线）使之封闭，用格林公式，然后再减去所添加曲线的积分！
       <br>
- （积分与路径无关性）对于单连通区域，$P,\ Q$ 在 $D$ 具有连续一阶偏导数，则下列条件等价：

  - 在 $D$ 内处处成立 $\displaystyle\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}$ .
  - 在 $D$ 内任意按段光滑曲线 $L$，$\displaystyle\int_{L}Pdx + Qdy$ 只与 $L$ 的起点和终点相关
  - 在 $D$ 内任意按段光滑闭合曲线 $L$，$\displaystyle\oint_{L}Pdx + Qdy=0$ .
  - 在 $D$ 内存在势函数 $u(x,y)$ 满足 $du=Pdx+Qdy$.

## 20 重积分

| 考点       | 知识点概括                                   |
| ---------- | -------------------------------------------- |
| 二重积分★ | 直角坐标系、极坐标系下的二重积分             |
| 三重积分★ | 直角坐标系、柱坐标系、球面坐标系下的三重积分 |

### 20.1 二重积分

**二重积分定义**

- （二重积分）设 $f(x,y)$ 是定义在可求面积的有界闭区域 $D$ 上的函数，$J$ 是一个确定的数，若对任给的正数 $\epsilon$ ，总存在某个正数 $\delta$ ，使对于 $D$ 的任何分割 $T$，当它的细度 $\|T\| < \delta$ 时，属于 $T$ 的所有积分和都有

  ```math
  \left| \sum_ {i = 1} ^ {n} f (\xi_ {i}, \eta_ {i}) \Delta \sigma_ {i} - J \right| <   \epsilon
  ```

  则称 $f(x,y)$ 在 $D$ 上可积, 数 $J$ 称为函数 $f(x,y)$ 在 $D$ 上的二重积分, 记作

  ```math
  J = \iint\limits_ {D} f (x, y) \mathrm{d} \sigma
  ```

  其中 $f(x,y)$ 称为二重积分的被积函数， $x,y$ 称为积分变量， $D$ 称为积分区域。
  <br>
- 直角坐标系$(x,y)$下的二重积分

| 公式                                                                                                                                                                                                                                                                                                 |                                                                                                                       图片 |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------: |
| （X-型积分区域）X-型积分区域的积分次序为: 先 y 后 x, 即：<br />$\displaystyle\iint\limits_ {D} f (x, y) d \sigma = \int_ {a} ^ {b} \left[ \int_ {\varphi_ {1} (x)} ^ {\varphi_ {2} (x)} f (x, y) d y \right] d x = \int_ {a} ^ {b} d x \int_ {\varphi_ {1} (x)} ^ {\varphi_ {2} (x)} f (x, y) d y$ | <img class="obsidian-image obsidian-image--table" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/blog/image-20260621124318.png" alt="image-20260621124318.png" loading="lazy" /> |
| （Y-型积分区域）Y-型积分区域的积分次序为：先 x 后 y，即：<br />$\displaystyle\iint\limits_ {D} f (x, y) d \sigma = \int_ {c} ^ {d} \left[ \int_ {\psi_ {1} (y)} ^ {\psi_ {2} (y)} f (x, y) d x \right] d y = \int_ {c} ^ {d} d y \int_ {\psi_ {1} (y)} ^ {\psi_ {2} (y)} f (x, y) d x$             | <img class="obsidian-image obsidian-image--table" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/blog/image-20260621124317.png" alt="image-20260621124317.png" loading="lazy" /> |

**二重积分坐标代换**

- （二重积分的变量代换）设变换$T:\ \begin{cases}x=x(u,v) \\ y =y(u,v)\end{cases}$ 将 $uv$ 平面上按段光滑的闭区域 $\Delta_{uv}$ 一一映射到 $xy$ 平面上按段光滑的闭区域 $D_{xy}$，其中 $x=x(u,v)$，$y =y(u,v)$ 在 $\Delta_{uv}$ 具有一阶连续偏导数，且 $J(u,v)=\dfrac{ \partial (x,y) }{ \partial (u,v) }\neq0$，则有
  ```math
  \iint\limits_{D_{xy}}f(x,y)dxdy=\iint\limits_{\Delta_{uv}}f\big(x(u,v),y(u,v)\big)|J(u,v)|dudv
  ```
- 极坐标系$(r,\theta)$下的二重积分
  - 坐标变换为 $\begin{cases}x = r \cos \theta , & r\in[0,+\infty)\\ y = r \sin \theta, & \theta\in [0,2\pi]\end{cases}$，则$J(r,\theta)=r$，故
    ```math
    I = \iint\limits_ {D} f (x, y) d \sigma = \iint\limits_ {D} f (x, y) d x d y = \iint\limits_ {D} f (r \cos \theta , r \sin \theta) r d r d \theta
    ```

    然后根据积分区域 D 的不同，再分别化为二次积分：
    - $\alpha \leq \theta \leq \beta , r _ {1} (\theta) \leq r \leq r _ {2} (\theta)$时：
      ```math
      I = \iint\limits_ {D} f (r \cos \theta , r \sin \theta) r d r d \theta = \int_ {\alpha} ^ {\beta} d \theta \int_ {r _ {1} (\theta)} ^ {r _ {2} (\theta)} f (r \cos \theta , r \sin \theta) r d r
      ```
    - $0 \leq \theta \leq 2 \pi , 0 \leq r \leq r (\theta)$时：
      ```math
      I = \iint\limits_ {D} f (r \cos \theta , r \sin \theta) r d r d \theta = \int_ {0} ^ {2 \pi} d \theta \int_ {0} ^ {r (\theta)} f (r \cos \theta , r \sin \theta) r d r
      ```

### 20.2 三重积分

**三重积分定义**

- 直角坐标系$(x,y,z)$下的三重积分
  - 区域 $\Omega ={(x,y,z)|x\in[a,b],y\in[y_{1}(x),y_{2}(x)],z\in[z_{1}(x,y),z_{2}(x,y)]}$ 的三重积分表达式为
    ```math
    \iiint \limits_{\Omega}f(x,y,z)d\sigma=\int_{a}^{b}dx \int_{y_{1}(x)}^{y_{2}(x)}dy \int_{z_{1}(x,y)}^{z_{2}(x,y)}f(x,y,z)dz
    ```

**三重积分坐标代换**

- 柱坐标系$(r,\theta,z)$下的三重积分
  - 坐标变换为 $\begin{cases}x = r \cos \theta, &r\in[0,+\infty) \\ y = r \sin \theta, & \theta\in[0,2\pi] \\ z=z, & z\in(-\infty,+\infty)\end{cases}$，则$J(r,\theta,z)=r$，故
    ```math
    \iiint\limits_ {V} f (x, y, z) d x d y d z = \iiint\limits_ {\Omega} f (r \cos \theta , r \sin \theta , z) r d r d \theta d z
    ```
  - $\Omega=\left\{ (r,\theta,z)\big|\alpha\leq \theta\leq\beta],r_{1}(\theta)\leq r\leq r_{2}(\theta),z_{1}(r\cos \theta,r\sin \theta)\leq z \leq z_{2}(r\cos \theta,r\sin \theta) \right\}$ 时，
    ```math
    I= \int_ {\alpha} ^ {\beta} d \theta \int_ {r _ {1} (\theta)} ^ {r _ {2} (\theta)} r d r \int_ {z _ {1} (r \cos \theta , r \sin \theta)} ^ {z _ {2} (r \cos \theta , r \sin \theta)} f (r \cos \theta , r \sin \theta , z) d z
    ```
- 球坐标系$(r,\varphi,\theta)$下的三重积分
  - 坐标变换为 $\begin{cases}x=r\sin\varphi \cos \theta, & r\in[0,+\infty) \\ y=r\sin\varphi \sin \theta, & \varphi\in[0,\pi] \\ z=r\cos\varphi, & \theta\in [0,2\pi]\end{cases}$， 则 $J(r,\varphi,\theta)=r^{2}\sin\varphi$，故
    ```math
    \iiint\limits_{V}f(x,y,z)dxdydz=\iiint\limits_{\Omega}f(r\sin \varphi \cos \theta,r\sin \varphi \sin \theta,r\cos \varphi)r^{2}\sin \varphi drd\varphi d\theta
    ```

## 21 曲面积分

| 考点                       | 知识点概括                                |
| -------------------------- | ----------------------------------------- |
| 第I类曲面积分★            | 第I类曲面积分的定义、性质                 |
| 第II类曲面积分             | 第II类曲面积分的定义、转换                |
| Gauss 公式和 Stokes 公式★ | 使用 Gauss 公式和 Stokes 公式解决积分问题 |

### 21.1 第I类曲面积分

- （标量场的曲面积分）设曲面 $\Sigma$ 的方程为 $z = z(x,y),\Sigma$ 在 $xOy$ 面上的投影为 $D_{xy}$ ，则
  ```math
  \iint_ {\Sigma} f (x, y, z) d S = \iint_ {D _ {x y}} f [ x, y, z (x, y) ] \sqrt {1 + (z _ {x} ^ {\prime}) ^ {2} + (z _ {y} ^ {\prime}) ^ {2}} d \sigma .
  ```

   $\displaystyle\iint_{\Sigma}f(x,y,z)dS,f(x,y,z)$ 称为被积函数, $dS$ 称为曲面的面积元素, $\Sigma$ 称为积分曲面。
  <br>
- 第I类曲面积分的性质
  - （积分曲面的面积） 
    ```math
    \displaystyle\iint_{\Sigma} 1dS = \iint_{\Sigma} dS = S
    ```
  - （对积分曲面的可加性）若 $\Sigma$ 可分为分片光滑的曲面 $\Sigma_{1}$ 及 $\Sigma_{2}$ ，则 
    ```math
    \iint_ {\Sigma} f (x, y, z) d S = \iint_ {\Sigma_ {1}} f (x, y, z) d S + \iint_ {\Sigma_ {2}} f (x, y, z) d S
    ```

### 21.2 第II类曲面积分

- （矢量场的通量）$P,\ Q,\ R$在双侧曲面 $\Sigma$ 上定义

  ```math
  I=\iint_{\Sigma}(P,Q,R)\cdot d\vec{S} =\iint_{\Sigma}P(x,y,z)dydz+Q(x,y,z)dzdx+R(x,y,z)dxdy
  ```
- （函数形式曲面的转换）若 $\Sigma$ 是 $xy$ 型曲面，也即 $\Sigma: z = z(x, y)$ ，其在 $xOy$ 面的投影为 $D_{xy}$ ，则 

  ```math
  \iint_{\Sigma}R(x,y,z)dxdy=\pm\iint_{D_{xy}}R[x,y,z(x,y)]dxdy
  ```

   曲面 $\Sigma$ 法线与 $z$ 轴成锐角一侧为正侧。

  - 类似有（ $\Sigma$ 为光滑曲面，以法线方向与 $x(y)$ 轴正向成锐角一侧为正侧）

    ```math
    \iint_{\Sigma}R(x,y,z)dydz=\pm\iint_{D_{yz}}R[x(y,z),y,z]dydz
    ```

    ```math
    \iint_{\Sigma}R(x,y,z)dxdz=\pm\iint_{D_{xz}}R[x,y(x,z),z]dxdz
    ```
- （参数方程形式曲面的转换）若曲面 $\Sigma:\begin{cases}x=x(u,v) \\ y=y(u,v) \\ z=z(u,v)\end{cases},\quad(u,v)\in D_{uv}$. 则

  ```math
  \begin{array}l \displaystyle \iint_{S}Pdydz=\pm \iint_{D_{uv}}P[x(u,v),y(u,v),z(u,v)]\frac{ \partial (y,z) }{ \partial (u,v) }dudv\\\displaystyle \iint_{S}Qdzdx=\pm \iint_{D_{uv}}Q[x(u,v),y(u,v),z(u,v)]\frac{ \partial (z,x) }{ \partial (u,v) }dudv \\\displaystyle \iint_{S}Rdydz=\pm \iint_{D_{uv}}R[x(u,v),y(u,v),z(u,v)]\frac{ \partial (x,y) }{ \partial (u,v) }dudv\end{array}
  ```

  法向量 $\left( \displaystyle \frac{ \partial (y,z) }{ \partial (u,v) },\frac{ \partial (z,x) }{ \partial (u,v) },\frac{ \partial (x,y) }{ \partial (u,v) } \right)$ 对应 $S$ 选定正向一侧时取正号，否则取负号

### 21.3 Gauss 公式和 Stokes 公式

**Gauss 公式**

- （Gauss 公式）设空间闭区域 $\Omega$ 由分片光滑的闭曲面 $\Sigma$ 围成，函数 $P(x,y,z)$ 、 $Q(x,y,z)$ 、 $R(x,y,z)$ 在 $\Omega$ 上具有一阶连续偏导数，则有公式 

  ```math
  \iint_ {\Sigma^ {+}} P d y d z + Q d z d x + R d x d y = \iiint_ {\Omega} \left(\frac {\partial P}{\partial x} + \frac {\partial Q}{\partial y} + \frac {\partial R}{\partial z}\right) d V
  ```

  这里 $\Sigma^{+}$ 是 $\Omega$ 的整个边界曲面的外侧。
  <br>
- Gauss 公式注意事项

  1. 使用时，要求 $\Sigma^{+}$ 是封闭的，方向是外侧。如果是内侧，则三重积分前面要加负号；
  2. $\Omega$ 是 $\Sigma^{+}$ 所包围的空间区域；

**Stokes 公式**

- （Stokes 公式）设光滑曲面 $S$ 的边界 $L$ 是按段光滑的连续曲线．若函数 $P,Q,R$ 在 $S$ （连同 $L$ ）上连续，且有一阶连续偏导数，则有斯托克斯公式如下： 

  ```math
  \iint_ {S} \left(\frac {\partial R}{\partial y} - \frac {\partial Q}{\partial z}\right) d y d z + \left(\frac {\partial P}{\partial z} - \frac {\partial R}{\partial x}\right) d z d x + \left(\frac {\partial Q}{\partial x} - \frac {\partial P}{\partial y}\right) d x d y
  ```

  ```math
  =\iint_{S}\begin{vmatrix} dydz & xzdx & dxdy \\ \dfrac{ \partial  }{ \partial x } & \dfrac{ \partial  }{ \partial y } & \dfrac{ \partial  }{ \partial z } \\ P & Q & R \end{vmatrix} = \oint_ {L} P d x + Q d y + R d z
  ```

  其中 S 的侧与 L 的方向按右手法则确定。
  <br>
- 对双侧曲面 S 的侧与其边界曲线 L 的方向作如下规定:

  - 设有人站在 S 上指定的一侧，若沿 L 行走，指定的侧总在人的左方，则人前进的方向为边界线 L 的正向；
  - 若沿 L 行走，指定的侧总在人的右方，则人前进的方向为边界线 L 的负向。
  - 也称为右手法则。

| 正向                                                                                                                        | 负向                                                                                                                        |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| <img class="obsidian-image obsidian-image--table" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/blog/image-20260621124148.png" alt="image-20260621124148.png" loading="lazy" />  | <img class="obsidian-image obsidian-image--table" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/blog/image-20260621124149.png" alt="image-20260621124149.png" loading="lazy" />  |
