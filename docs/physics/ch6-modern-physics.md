---
title: "「大学物理」Chapter 6 近代物理"
---

# 「大学物理」Chapter 6 近代物理

## 14 相对论基础

惯性参考系 $\Sigma'$ 相对 $\Sigma$ 以速度 $\vec{u}$ 运动时（$\vec{u}//Ox$ 轴），常记
```math
\beta=\frac{u}{c}, \quad \gamma=\frac{1}{\sqrt{ 1-\beta^{2} }}=\frac{1}{\sqrt{ 1-u^2/c^{2} }}
```

狭义相对论基本假设：
- 爱因斯坦相对性原理：一切物理规律在所有惯性系中形式相同
- 光速不变原理：任何参考系中，真空中光的速率都是 $c$.

### 14.1 洛伦兹变换

#### （一）洛伦兹变换

在相对论的观点下，质点在参考系中的时间、坐标具有如下关系

```math
x^{\prime}=\dfrac{x-u t}{\sqrt{1-u^{2} / c^{2}}}=\gamma(x-ut), \quad y^{\prime}=y, \quad z^{\prime}=z, \quad t^{\prime}=\dfrac{t-\dfrac{u}{c^{2}} x}{\sqrt{1-u^{2} / c^{2}}}=\gamma\left( t-\frac{\beta}{c}x \right)
```
沿同一质点的运动轨迹，对洛伦兹变换求微分，得到速度和加速度变换

```math
\begin{cases}
v_{x}^{\prime}  =\dfrac{v_{x}-u}{1- uv_{x} /c^{2} } \\ \\v_{y}^{\prime}  =\dfrac{v_{y} \sqrt{1-u^{2} / c^{2}}}{1-uv_{x} /c^{2}} \\ \\ v_{z}^{\prime}  =\dfrac{v_{z} \sqrt{1-u^{2} / c^{2}}}{1-uv_{x} /c^{2}}
\end{cases}  \quad   \quad 
\begin{cases}
a_{x}'=\dfrac{\left( 1-u^{2} / c^{2} \right)^{3/2}}{\left( 1-uv_{x} / c^{2} \right)^{3}}a_{x}\\ \\ a_{y}'=\dfrac{\left( 1-u^{2} / c^{2} \right)}{\left( 1-uv_{x} / c^{2} \right)^{2}}\left( a_{y}+\dfrac{uv_{y}\cdot a_{x}}{c^{2}-uv_{x}} \right)\\ \\ a_{z}'=\dfrac{\left( 1-u^{2} / c^{2} \right)}{\left( 1-uv_{x} / c^{2} \right)^{2}}\left( a_{z}+\dfrac{uv_{z}\cdot a_{x}}{c^{2}-uv_{x}} \right)
\end{cases}
```
#### （二）\* 洛伦兹变换的推导

**间隔不变性**： $\Sigma'$ 相对 $\Sigma$ 以速度 $\vec{u}$ 运动时，

设在 $\Sigma$ 中发生两个无限接近的时间，其时空坐标差为 $(dx,dy,dz,dt)$，定义微元时空间隔为

```math
ds^{2}=dx^{2}+dy^{2}+dz^{2}-c^{2}dt^{2}
```

- 如果这两个事件是由**一束光信号**连接的，则在 $\Sigma$ 系中 $dx^{2}+dy^{2}+dz^{2}=c^{2}dt^{2} \implies ds^{2}=0.$

- 根据**光速不变原理**，在 $\Sigma'$ 系中同样有 $dx'^{2}+dy'^{2}+dz'^{2}=c^{2}dt'^{2} \implies ds'^{2}=0.$  可见

```math
ds^{2}=0 \Longleftrightarrow ds'^{2}=0
```

由于 $\Sigma$ 系 $\to$ $\Sigma'$ 系为线性变换，联系两事件的二项式之间至多差一个系数 $A$.

```math
ds'^{2}=A\cdot ds^{2}
```

由时空均匀性，参数 $A$ 与时间坐标均不相干；由坐标各向同性，参数 $A$ 与相对速度 $\vec{u}$ 方向无关。因此参数 $A$ 只能与相对速率相关 $A=A(u)$.

同样的， $\Sigma$ 相对 $\Sigma'$ 运动速度为 $-\vec{u}$，相对速率同样为 $u$ .  此时有 $ds^{2}=A\cdot ds'^{2}$

可见 $A^{2}=1 \quad\implies \quad A=\pm1$

当相对速度 $u\to0$ 时，两个参考系重合，$ds'^{2}$ 必须连续地趋近于 $ds^{2}$，因此排除 -1，最终唯一确定
```math
A=1,  \quad ds'^{2}=ds^{2}
```

**闵可夫斯基空间**：由 $(x_{1},x_{2},x_{3},x_{4})=(z,y,z,ict)$ 组成的空间叫做闵可夫斯基空间.

- 由间隔不变性可得 $\displaystyle\sum_{i=1}^{4}x_{i}\cdot x_{i}\equiv Const$. 
- 在此空间内洛伦兹变换可视为 $\mathcal{J}:\Sigma\to \Sigma'$ 所表征的四维旋转操作.

**洛伦兹变换**：设 $\displaystyle \left( \begin{matrix}x_{1} '\\x_{2} '\\ x_{3}' \\ x_{4'}\end{matrix} \right)=\mathcal{J}\left( \begin{matrix}x_{1} \\x_{2} \\ x_{3} \\ x_{4}\end{matrix} \right)=A\left( \begin{matrix}x_{1} \\x_{2} \\ x_{3} \\ x_{4}\end{matrix} \right)$，其中 $A=(a_{ij})_{4\times 4}$

洛伦兹变换中内积不变 $\alpha'^{T}\beta'=\alpha^{T}A^{T}A\beta=\alpha^{T}\beta(\forall \alpha,\beta)$ 可见变换系数满足正交条件

```math
A^{T}A=1, \quad a_{u\tau}a_{u\sigma}=\delta_{\tau \sigma}=\begin{cases}
1, & \tau=\sigma \\
0,  & \tau \neq \sigma
\end{cases}
```
当 $\vec{u}//x$ 轴，变换关系 $\alpha'=A\alpha$ 可简化为

```math
\begin{cases}
x' = a_{11}x + (\mathrm{i}a_{14})ct, \\
y' = y, \\
z' = z, \\
ct' = (-\mathrm{i}a_{41})x + a_{44}ct
\end{cases}
\quad
\xrightarrow{\displaystyle
  \text{取}\;
  \begin{pmatrix}
    b_{11} & b_{12} \\
    b_{21} & b_{22}
  \end{pmatrix}
  =
  \begin{pmatrix}
    a_{11} & \mathrm{i}a_{14} \\
    -\mathrm{i}a_{41} & a_{44}
  \end{pmatrix}
}
\quad
\begin{cases}
x' = b_{11}x + b_{12}ct, \\
y' = y, \\
z' = z, \\
ct' = b_{21}x + b_{22}ct.
\end{cases}
```

由于 $x$ 轴与 $x'$ 轴同向，$t$ 与 $t'$ 正向相同，有 $b_{11}>0,\ b_{22}>0$，代入  $ds'^{2}=ds^{2}$

```math
(b_{11}dx+b_{12}cdt)^{2}+dy^{2}+dz^{2}-(b_{21}dx+b_{22}cdt)^{2}=dx^{2}+dy^{2}+dz^{2}=c^{2}dt^{2} \\ \\ \implies \begin{cases}
b_{11}^{2}-b_{21}^{2}=b_{12}^{2}-b_{22}^{2}=1 \\
b_{11}b_{12}-b_{21}b_{22}=0
\end{cases}
```

观察 $O'$ 点坐标 $x'=0, \ x=ut$，代入 $x'=b_{11}x+b_{12}ct$ 得

```math
b_{11}ut+b_{12}ct = 0 \implies b_{11}u+b_{12}c=0
```

可得 $\displaystyle b_{11}=b_{22}=\frac{1}{\sqrt{ 1-u^{2} /c^{2} }},\ b_{21}=b_{12}=\frac{-u /c}{\sqrt{ 1-u^{2} /c^{2} }}$.  带回 $\alpha'=A\alpha$ 可得 Lorentz 变换式

```math
\begin{cases}
x' = \dfrac{x-ut}{\sqrt{1-u^{2} /c^{2}}}
   = \gamma(x-ut), \\[8pt]
y' = y,  \quad 
z' = z, \\[4pt]
t' = \dfrac{t-\frac{u}{c^2}x}{\sqrt{1-u^{2} /c^{2}}}
   = \gamma\left(t-\dfrac{\beta}{c}x\right).
\end{cases}
\qquad
\begin{gathered}
\text{矩阵形式} \\
(\alpha' = A\alpha)
\end{gathered}
\quad
\begin{pmatrix}
x_1' \\
x_2' \\
x_3' \\
x_4'
\end{pmatrix}
=
\begin{pmatrix}
\gamma & 0 & 0 & \mathrm{i}\beta\gamma \\
0 & 1 & 0 & 0 \\
0 & 0 & 1 & 0 \\
-\mathrm{i}\beta\gamma & 0 & 0 & \gamma
\end{pmatrix}
\begin{pmatrix}
x_1 \\
x_2 \\
x_3 \\
x_4
\end{pmatrix}
```

其中，$\displaystyle\beta=\frac{u}{c}, \quad \gamma=\frac{1}{\sqrt{ 1-\beta^{2} }}=\frac{1}{\sqrt{ 1-u^2/c^{2} }}$.  通过正交矩阵 $A^{-1}=A^{T}$ 可以轻松得到其逆变换.

### 14.2 狭义相对论的时空观

同时的相对性

- 在 $\Sigma$ 系中同时发生的两件事 $\Delta t=0$，在 $\Sigma'$ 系中不同时发生 $\Delta t'=\dfrac{\Delta t-\dfrac{u}{c^{2}}\Delta x}{\sqrt{ 1-u^{2} / c^{2} }}$

时间延缓效应

- 在 $\Sigma'$ 系中**同一地点**先后发生的两个事件，其时间间隔 $\Delta t'$ 称为固有时
- 在 $\Sigma$ 系中两事件不发生在同一地点，且时间间隔变长 $\Delta t=\dfrac{\Delta t'}{\sqrt{ 1-u^{2} /c^{2} }}>\Delta t'$

长度收缩效应

- 在 $\Sigma'$ 系中一根**静止**的木棍沿 $x$ 轴放置，其长度测量结果 $L'$ 称为固有长度
-  在 $\Sigma$ 系中的长度测量结果会缩短 $L=x_{2}-x_{1}=L'\sqrt{ 1-\dfrac{u^{2}}{c^{2}} }<L_{0}$ 
- 长度收缩小样只发生在参考系相对运动方向，其他方向长度不变

### 14.3 狭义相对论动力学基础

| **相对论质量**                                                | **相对论动量**                                                           |
| -------------------------------------------------------- | ------------------------------------------------------------------- |
| $$m(\vec{v}  )=\frac{m_{0}}{\sqrt{ 1-v^{2}/c^{2} }}$$    | $$\vec{p} (\vec{v} )=\frac{m_{0}\vec{v} }{\sqrt{ 1-v^{2}/c^{2} }}$$ |
| **相对论能量**                                                | **相对论动能**                                                           |
| $$E(\vec{v} )=m(\vec{v} )c^{2}$$ 静止能量 $E_{0}=m_{0}c^{2}$ | $$E_{k}=mc^{2}-m_{0}c^{2}$$ 能量动量关系 $E^{2}=E_{0}^{2}+p^{2}c^{2}$     |

对于 $m_{0}=0$ 的粒子，没有静止状态，其速率总为 $c$，且 $E=E_{k}=pc$

相对论动力学基本方程：
```math
\vec{F} =\frac{\mathrm{d}\vec{p}  }{\mathrm{d} t}=\frac{\mathrm{d} }{\mathrm{d} t}\left( \frac{m_{0}\vec{v} }{\sqrt{ 1-v^{2}/c^{2} }} \right)
```

相对论动力学能量守恒：
```math
\sum_{i}E_{i}=\sum_{i}m_{i}c^{2}\equiv \mathbb{C}
```

对于高速运动的物体，切向和法向加速度公式为

```math
F_{n}=\frac{m_{0}a_{n}}{( 1-v^{2}/c^{2} )^{1/2}}, \quad F_{\tau}=\frac{m_{0}a_{\tau}}{(1-v^{2}/c^{2})^{3/2}}
```

相对论动量和能量不可分割，其变换关系为

```math
p_{x}'=\frac{p_{x}-\dfrac{u}{c^{2}}E}{\sqrt{ 1-u^2 /c^{2} }}, \quad p_{y}'=p_{y}, \quad p_{z}'=p_{z},  \quad E'=\frac{E-up_{x}}{\sqrt{ 1-u^2 /c^{2} }}
```

## 15 量子物理基础

### 15.1 波粒二象性

#### （一）黑体辐射

黑体能向外辐射各种波长的电磁波，且只与温度有关。

**斯忒潘-玻尔兹曼定律**：黑体单位面积辐射功率称为辐射出射度 $M_{B}$，可认为是是曲线下的面积，与温度的四次方成正比。

```math
M_{B}=\sigma T^{4}
```

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 212px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261210-110407.png" alt="image.png" loading="lazy" /></figure>

- 其中，斯忒潘-玻尔兹曼常数 $σ = 5.67 × 10^{-8} W/(m^{2} ·K^{4} )$

**维恩位移定律**：各温度下，黑体辐射强度最大的波长 $λ_{m}$（峰值波长）与温度成反比

```math
T\lambda_{m}=b
```

- 其中，维恩常数 $b = 2.898 × 10−3 m · K$
- 随温度增加，曲线整体升高，但峰值波长减小，峰值频率增大。

**能量量子化**：黑体辐射现象表明，能量是量子化的，频率为 $\nu$ 的谐振子的能量为“能量子”的整数倍.

```math
E=nh\nu,\ n=1,2,\dots
```
- 其中，$ε = hν$ 称为能量子，$n$ 称为量子数，普朗克常量 $h = 6.63 × 10^{−34} J · s$

#### （二）光电效应

每个频率为 $\nu$ 的光子具有能量和动量

```math
E=h\nu, \quad p=\frac{E}{c}=\frac{h}{\lambda}
```

光子的速度总为 $c$，因此静质量为 $0$，相对论质量 $m=\dfrac{E}{c^{2}}=\dfrac{h\nu}{c^{2}}$

**光电效应方程**：光射到金属表面，将有电子逸出，电子的最大初动能就是光子能量减该重金属的逸出功 $W$.

$E_{k,max}=h\nu-W$

- 存在截止频率（红限频率）：当 $hν − W < 0$ 时，无论光多强，都不会有电子逸出
- 存在饱和电流：增大光强，能提高饱和电流
- 存在遏止电压：遏止电压满足 $eU_{C} = hν − W$，只与光的频率有关
- 弛豫时间极短

<figure class="obsidian-image obsidian-image--center" style="max-width: 499px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261210-111108.png" alt="image.png" loading="lazy" /></figure>

#### （三）德布罗意波

**康普顿散射**：$X$ 射线被轻物质散射后，出现波长较长的成分。这是光子与电子碰撞的结果，光子把能量传给电子，能量减小，频率降低，波长变长。

记散射角为 $\varphi$，电子的静质量为 $m_{0}$，则波长增加量为

```math
\Delta \lambda=\frac{h}{m_{0}c^{2}}(1-\cos \varphi)
```

- 其中，$λ_{c} = \dfrac{h}{m_{0}c} = 2.43 × 10^{-3} nm$ 称为电子的康普顿波长（物质波波长）。

<figure class="obsidian-image obsidian-image--center" style="max-width: 350px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261210-111306.png" alt="image.png" loading="lazy" /></figure>

**粒子的波动性**：德布罗意提出，实物粒子也具有波动性，频率与波长为

```math
\nu=\frac{E}{h}=\frac{mc^{2}}{h}, \quad \lambda=\frac{h}{p}=\frac{h}{mv}
```

- 实物粒子的能量可通过动量能量三角形求出：$E^{2}=(pc)^{2}+(m_{0}c^{2})^{2}$
- 电子可以发生干涉和衍射的现象，体现了粒子的波动性。

**不确定性关系**：在任意方向上，粒子位置的不确定性 $∆x$ 与动量的不确定性 $∆p_{x}$ 具有下列关系，能量和时间也具有类似的不确定关系。

```math
\Delta x\Delta p_{x}\geq \frac{\hbar}{2}=\frac{h}{4\pi}, \quad \Delta E\Delta t\geq \frac{h}{4\pi}
```
- 其中，约化普朗克常数 $\hbar=\dfrac{h}{2\pi}$
- 能量和时间的不确定性关系常用于求解粒子寿命

### 15.2 波函数

**波函数**：量子力学使用波函数 $\Psi$ 描述微观粒子的状态。波函数的标准条件要求，波函数满足单值、有限、连续的条件，几个波函数的叠加仍然是波函数。

#### （一）薛定谔方程

波函数可以将时间和位置因素拆分，若只考虑一维情况，则有 $\Psi(x,t)=\psi(x)e^{-iEt/\hbar}$

粒子的概率密度为 $|ψ(x)|^{2}$，需要满足归一化条件

```math
\int |\psi(x)|^{2}\mathrm{d}x=1
```

定态波函数应满足薛定谔方程（其中 $U$ 是势能函数，$E$ 表示粒子能量）

```math
-\frac{\hbar}{2m}\frac{ \partial ^{2}\psi }{ \partial x^{2} }+U\psi=E\psi
```

#### （二）一位无限深方势阱

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 268px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261210-132752.png" alt="image.png" loading="lazy" /></figure>

在一维无限深方势阱中，所有满足条件的波函数和相应的粒子能量为

```math
\psi=\sqrt{ \frac{2}{a} }\sin \frac{n\pi}{a}x, \quad E=\frac{\pi^{2}\hbar^{2}}{2ma^{2}n^{2}}, \ (n=1,2,3,\dots)
```

- 束缚在势阱中的粒子能量只能取离散的值，且不能为零
- 势阱中粒子出现的概率与位置有关
- 粒子的物质波在势阱中形成驻波

<figure class="obsidian-image obsidian-image--center" style="max-width: 627px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261210-133551.png" alt="image.png" loading="lazy" /></figure>

### 15.3 原子中的电子

#### （一）电子的运动状态

- 主量子数 $n$（能层）：决定原子中电子的能量
- 角量子数 $l$（能级）：决定电子的角动量（也称为轨道量子数、副量子数）
- 磁量子数 $m_{l}$（朝向）：决定角动量的朝向
- 自旋磁量子数 $m_{s}$（自旋）：决定电子的自旋状态

四个量子数的取值范围如下：

```math
n=1,2,3,\dots  \quad l=0,1,\dots,n-1 \quad m_{l=}=0,\pm 1,\dots,\pm l \quad m_{s}=\pm \frac{1}{2}
```

对于多电子原子而言

- $n$ 相同的状态组成一个壳层（能层），最多容纳 $2n^{2}$ 个电子
- $n,l$ 相同的状态组成一个次壳层（能级），最多容纳 $2(2l+1)$ 个电子

基态原子的电子排布规律

- 能量最低原理：电子总处于最低可能的能级
- 泡利不相容原理：同一状态不可能有多个电子存在

#### （二）氢原子理论

**玻尔氢原子理论** 

- 定态假设：原子中的电子只能在一定的轨道上做圆周运动，能量不连续 
- 频率假设：电子跃迁时以光子形式吸收或放出能量，光子能量 $h_{\nu}$ 等于能量差
- 角动量量子化假设：角动量必须是 $\hbar$ 的整数倍

```math
E=-\frac{13.58}{n^{2}}eV
```

**氢原子的电子**

对于氢原子，能量的表达式与玻尔理论相同，轨道角动量和在 z 轴上的投影如下

```math
E=-\frac{m_{e}e^{4}}{32\pi^{2}\varepsilon_{0}^{2}\hbar^{2}n^{2}}=-\frac{13.6}{n^{2}}eV\\ \\ L=\sqrt{ l(l+1) }\hbar, \quad L_{z}=m_{l}\hbar
```

- 其他原子的角量子数也会影响能量。

电子自旋角动量及其投影如下，其中自旋量子数 $s$ 只能取 $\dfrac{1}{2}$，$m_{s}$ 只能取 $\pm \dfrac{1}{2}$.

```math
S=\sqrt{ s(s+1) }\hbar=\sqrt{ \frac{3}{4} }\hbar, \quad S_{z}=m_{l}\hbar
```

#### （三）能带理论

在晶体内部，各个原子的基态能级受到周围临近原子的作用而发生能级分裂。由于能级数量非常多且紧密相连，不再呈现清晰的能级，而是形成一些能量连续的区域，称为**能带**。

- 晶体的能带中，有电子存在的最高能带称为**价带**；
- 自由电子形成的能量空间称为**导带**；
- 能带之间没有可能量子态的能量区域称为**禁带**，禁带中不可能有电子存在。

<figure class="obsidian-image obsidian-image--center" style="max-width: 436px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261210-161810.png" alt="image.png" loading="lazy" /></figure>

不同物质的能带特点：

- **导体**的价带未填满，价带就是导带
- **绝缘体**的价带填满，导带为空，且与导带之间的禁带宽度很大
- **半导体**的价带填满，导带为空，但价带与导带之间的禁带宽度较小

### 15.4 核物理简介

#### （一）核的一般性质

原子核由中子和质子组成，统称核子，质量数 $A$ =质子数 $Z$ +中子数 $N$。
核力是强短程力，与电荷无关。核子存在自旋，核力就与核子的自旋取向有关。

**核的结合能**：使一个核的核子完全分开所需要做的功，可用质量亏损算出。

#### （二）衰变规律

放射性核的衰变速率不受外界条件影响，其规律为

```math
-\mathrm{d}N=\lambda N\mathrm{d}t, \quad N=N_{0}e^{-\lambda t}=N_{0}e^{-t/\tau}
```

其中，$\lambda$ 为衰变常量，$\tau=1/\lambda$ 为平均寿命，半衰期 $t_{0.5}=0.693\tau$ 

- $\alpha$ 衰变是核内 $\alpha$ 粒子穿透势垒而逸出的现象，逸出的 $\alpha$ 粒子能量越大，半衰期越短
- $\beta$ 衰变是核内质子和中子相互转变的结果，包括正、负电子衰变和电子捕获
- $\alpha$ 衰变和 $\beta$ 衰变都常伴随 $\gamma$ 射线的发射

#### （三）核反应

核反应一般指一个入射的高能粒子轰击一靶核时引起的变化。

- 入射粒子流强 $I$： 单位时间通过单位面积的入射粒子数
- 反应截面 $\sigma$：单位时间内一个靶粒子的反应次数与 $I$ 的比值

反应截面 $\sigma$ 与反应速率 $R$、入射粒子流中的靶核数 $N$ 的关系为

```math
\sigma=\frac{R}{NI}
```

核反应释放的能量称为 $Q$ 值，可通过质量亏损算出，$Q > 0$ 为放能反应，$Q < 0$ 为吸能反应。

对于吸能反应，能引发反应的入射粒子的最小能量称为阈能 $E_{th}$

```math
E_{th}=\left( 1+\frac{m_{x}}{m_{X}} \right)|Q|
```
其中，$m_{x},m_{X}$ 分别表示入射粒子和靶粒子的质量。
