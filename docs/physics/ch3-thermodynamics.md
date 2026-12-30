---
title: "「大学物理」Chapter 3 热学"
---

# 「大学物理」Chapter 3 热学

## 6 气体动理论

### 6.1 理想气体

#### （一）热力学系统基本假设

**系统**

热学的研究对象是大量微观粒子构成的体积有限的物体，称为热力学系统，简称系统.

注意：在热学中，构成物质的最小微粒统称为分子.

**气体动理论**

- 宏观物体由大量分子构成，分子之间存在空隙；
- 分子永不停息地作无规则运动；
- 分子间有一定相互作用力.

**理想气体的微观假设**

- 忽略分子本身的形状和大小；
- 不考虑分子间除碰撞外的其他相互作用；
- 分子行为服从牛顿运动定律，所有碰撞均为弹性碰撞.

#### （二）理想气体物态方程

```math
pV=\nu RT,  \qquad p=nkT
```
其中，
- 物质的量 $\nu=\dfrac{m}{M}$，气体常数 $R=8.314 J/(mol·K)$；
- 分子数密度 $n=\dfrac{N}{V}$，玻尔兹曼常数 $k=\dfrac{R}{N_{A}}=1.38\times{1}0^{-23}J/K$；
- 热力学温标 $T=t+273.25 K$ .

### 6.2 温度与压强

#### （一）气体分子的无规则运动

- 气体分子无时无刻不在做无规则运动，达到平衡态时，气体的性质与方向无关；
- 分子出现在各处的概率相等；
- 各个方向上的速度分布完全相同，因此各个方向上的平均速度都是零；
- 各个方向上速率的平方平均值相等，都等于总平均值的 $1/3$ .

```math
\overline{v_{x}}=\overline{v_{y}}=\overline{v_{z}}=0, \quad \overline{v_{x}^{2}}=\overline{v_{y}^{2}}=\overline{v_{z}^{2}}=\frac{1}{3}\overline{v^{2}}
```
其中，$\sqrt{ \overline{v^{2}} }$ 称为方均根速率.

#### （二）气体的压强微观表达式

```math
p=\frac{2}{3}n \overline{\varepsilon_{t}}
```
其中，
- $n$ 表示分子数密度，$\overline{\varepsilon_{k}}$ 表示分子平均平动动能；
- 设每个分子质量为 $m_{0}$，则 $\overline{\varepsilon_{k}}=\dfrac{1}{2}m_{0}\overline{v^{2}}$.

> (\*)**压强微观表达式的推导**
> 

<figure class="obsidian-image obsidian-image--center" style="max-width: 250px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261116-154959.png" alt="image.png" loading="lazy" /></figure>

> 
> 
> 取面积为 $A$，垂直于 $x$ 轴的容器壁，分析 $x$ 方向速率为 $v_{x}$ 的分子数密度为 $n(v_{x})$.
> 
> 在 $\mathrm{d}t$ 时间内，撞到容器壁 $A$ 上的分子数为 $v_{x}\cdot\mathrm{d}t \cdot A\cdot n(v_{x})/2$. 假设分子与容器壁的碰撞为弹性碰撞，上述分子产生的总冲量为
> 
> ```math
> \mathrm{d}I(v_{x})=2m_{0}v_{x}\cdot(v_{x}\cdot\mathrm{d}t \cdot A\cdot n(v_{x})/2)=Am_{0}v_{x}^{2}n(v_{x})\mathrm{d}t.
> ```
> 
> 则在 $\mathrm{d}t$ 时间内，所有速率的分子产生的总冲量为
> 
> ```math
> \mathrm{d}I=\int_{0}^{+\infty}\mathrm{d}I(v_{x})\mathrm{d}v_{x}=Am_{0}\mathrm{d}t\cdot\int_{0}^{+\infty}v_{x}^{2}n(v_{x})\mathrm{d}v_{x}.
> ```
> 
> 不难发现，$n(v_{x})=n\cdot f(v_{x})$，代入可得 $\displaystyle \int_{0}^{+\infty}v_{x}^{2}n(v_{x})\mathrm{d}v_{x}=n\int_{0}^{+\infty}v^{2}_{x}f(v_{x})\mathrm{d}v_{x}=n\overline{v^{2}_{x}}$，即
> 
> ```math
> \mathrm{d}I=Am_{0}n \overline{v_{x}^{2}}\mathrm{d}t.
> ```
> 结合 $\mathrm{d}I=F\cdot\mathrm{d}t=pA\cdot \mathrm{d}t$，可得该面压强 $p$ 为
> 
> ```math
> p=\frac{Am_{0}n \overline{v_{x}^{2}}\mathrm{d}t}{A\cdot \mathrm{d}t}=m_{0}n \overline{v_{x}^{2}}.
> ```
> 
> 考虑分子在 $x,y,z$ 方向的运动完全随机，可以得到 $\overline{v_{x}^{2}}=\dfrac{1}{3}\overline{v_{y}^{2}}$，进而得到压强公式
> 
> ```math
> p=\frac{1}{3}nm_{0}\overline{v^{2}}=\frac{2}{3}n \overline{\varepsilon_{t}}.
> ```
> 
#### （三）温度

**平衡态**：一个系统的各种性质不随时间改变的状态称为平衡态，应理解为动态平衡.

**热平衡定律**：若 A 和 B 都与 C 达到同一个平衡态，则 A 和 B 放在一起也必然处于平衡态. 处于平衡态的物体具有的共同性质称为温度.

**温度** $T$：温度与分子平均平动动能成正比

```math
\overline{\varepsilon_{t}}=\frac{3}{2}kT
```

其中，玻尔兹曼常数 $k=\dfrac{R}{N_{A}}=1.38\times{1}0^{23}J/K$.

温度是统计概念，只有大量分子组成的系统才有温度，单个分子没有温度的概念.

### 6.3 内能

#### （一）能量均分定理

**运动自由度**：决定物体空间位置的独立坐标数.

在温度适中的情况下，认为总自由度 $i$ 可分为平动自由度 $t$ 和转动自由度 $r$.

| 分子类型  | 平动自由度 $t$ | 转动自由度 $r$ | 总自由度 $i$ |
| :---: | :-------: | :-------: | :------: |
| 单原子分子 |     3     |     0     |    3     |
| 双原子分子 |     3     |     2     |    5     |
| 多原子分子 |     3     |     3     |    6     |

**能量均分定理**：在温度 $T$ 的平衡态，无论是平动还是转动，每个自由度的平均能量都是 $\dfrac{1}{2}kT$. 每个分子的平均总动能为
```math
\overline{\varepsilon}=\frac{i}{2}kT
```

#### （二）气体内能公式

气体内能：气体的分子动能与分子势能之和.

理想气体忽略相互作用，即分子势能为零。内能记为所有分子动能之和，由温度决定：

```math
E=\frac{i}{2}\nu RT=\frac{i}{2}pV
```

注：分子内能只计入分子无规则运动的动能，共同定向机械运动的动能不计入在内.

### 6.4 速率分布

#### （一）速率分布函数

**速率分布函数** $f(v)$ ： 速率的概率密度函数

- 某区间内图像下方的面积表示气体分子所占比例；
- 归一化条件：图像下方总面积为 1.

```math
P(v_{1}<v<v_{2})=\int_{v_{1}}^{v_{2}}f(v)\mathrm{d}v, \qquad \int_{0}^{\infty}f(v)\mathrm{d}v=1
```

<figure class="obsidian-image obsidian-image--center" style="max-width: 500px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261116-151542.png" alt="image.png" loading="lazy" /></figure>

**三种统计速率**

- 最概然速率 $v_{p}$：$f(v)$ 取最大值的速率；

- 平均速率 $\bar{v}$：速率的平均值；

- 方均根速率 $\sqrt{ \overline{v^{2}} }$：速率平方的平均值的开方.

```math
\overline{v}=\int_{0}^{\infty}vf(v)\mathrm{d}v, \qquad \overline{v^{2}}=\int_{0}^{\infty}v^{2}f(v)\mathrm{d}v
```

#### （二）麦克斯韦速率分布

**麦克斯韦速率分布**：平衡状态理想气体的速率分布.

对同一种气体，温度越高，速率占比较大的分子占比增加，曲线整体右下偏移.

<figure class="obsidian-image obsidian-image--center" style="max-width: 500px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261116-152828.png" alt="image.png" loading="lazy" /></figure>

此速率分布下三种统计速率的计算公式：

```math
v_{p}=\sqrt{ \frac{2RT}{M} }=\sqrt{ \frac{2kT}{m_{0}} }, \quad \overline{v}=\sqrt{ \frac{8RT}{\pi M} }=\sqrt{ \frac{8kT}{\pi m_{0}} }, \quad \sqrt{ \overline{v^{2}} }=\sqrt{ \frac{3RT}{M} }=\sqrt{ \frac{3kT}{m_{0}} }
```

其中 $M$ 为气体的摩尔质量，$m_{0}$ 为单个气体分子的质量.

#### （三）平均自由程

**平均碰撞频率** $\overline{z}$：若将气体分子式为直径为 $d$ 的球体，推导可得

```math
\overline{z}=\sqrt{ 2 }\pi d^{2}\overline{v}n
```

**平均自由程** $\overline{\lambda}$：一个气体分子在两次碰撞间的平均距离：

```math
\overline{\lambda}=\frac{\overline{v}}{\overline{z}}=\frac{1}{\sqrt{ 2 }\pi d^{2}n}
```

结合 $p=nkT$，可得 $\displaystyle \overline{\lambda}=\frac{kT}{\sqrt{ 2 }\pi d^{2}p}\propto \frac{T}{p}$，与体积 $V$ 无直接关系.

#### （四）\* 玻尔兹曼分布

在温度为 $T$ 的平衡态下，任何某一状态的粒子数，与粒子能量 $E$ 有关，与 $e^{-E/kT}$ 成正比.

例如在重力场中压强与高度的关系为

```math
p=p_{0}e^{\displaystyle-\frac{Mgh}{RT}}
```

## 7 热力学定律

**过程与途径**

- 途径：完成一个过程的具体方式称为途径；
- 过程：系统从一个状态变化到另一个状态，称为一个过程；
- 准静态过程：系统的变化非常缓慢，任意状态都可近似看作平衡态.

**状态量与过程量**

- 状态量：与具体途径无关，$p,V,T, E$ 都是状态量，其变化只与系统的始末状态有关；
- 过程量：过程量与具体途径有关，$A,Q$ 是过程量，具体途径不同就可能不同.

### 7.1 热力学第一定律

#### （一）热力学第一定律

```math
Q=\Delta E+A
```
其中，
- $\Delta E$ 为系统内能变化量；
- $Q$ 为系统所吸收的热量，规定吸热为正，放热为负；
- $A$ 为系统对外界的做功，规定体积膨胀为正，体积收缩为负.

**内能** $E$ 是状态参量，只需考虑始末状态。利用公式 $E=\dfrac{i}{2}\nu RT=\dfrac{i}{2}pV$，可以计算 $\Delta E$：
- 如果已知温度变化：$\displaystyle \Delta E=\frac{i}{2}\nu R\Delta T$；
- 如果体积 $V$ 不变：$\displaystyle \Delta E=\frac{i}{2}V\Delta p$；
- 如果压强 $p$ 不变：$\displaystyle \Delta E=\frac{i}{2}p\Delta V$.

**系统对外界的做功** $A$ 可以利用公式积分 $\displaystyle A=\int_{V_{1}}^{V_{2}}p\mathrm{d}V$ 求解：
- 在 $p-V$ 图像中，$A$ 的绝对值就等于曲线与横轴围成的面积，以 $V$ 正半轴方向为正.
- <img class="obsidian-image obsidian-image--list-inline" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261116-180832.png" alt="image.png" loading="lazy" style="max-width: min(100%, 400px); height: auto;" />

**系统所吸收的热量** $Q$ 可以利用摩尔热容计算：$\displaystyle Q=\nu C_{m}\Delta T$

- 摩尔热容 $C_{m}$：$1mol$ 物质吸收的热量与升高温度之比.

- 顶替摩尔热容 $C_{V,m}$ 与定压摩尔热容 $C_{p,m}$ 的表达式如下：
  ```math
  C_{V,m}=\frac{i}{2}R, \quad C_{p,m}=\frac{i+2}{2}R, \quad \text{即}C_{p,m}-C_{V,m}=R.
  ```
  定压摩尔热容较大，这是因为等压条件下，气体受热膨胀，对外做功，升温更难.

- 两个热容之比称为比热比 $\displaystyle \gamma=\frac{i+2}{i}$.

#### （二）等值过程

**等体过程**

在等体过程中，体积 $V$ 不变，因此 $A=0$，此时有

```math
Q=\Delta E+A \quad \implies  \quad Q=\Delta E=\frac{i}{2}\nu R\Delta T
```

**等压过程**

在等压过程中，压强 $p$ 不变，因此 $A=p\Delta V$，此时有

```math
Q=\Delta E+A \quad \implies  \quad Q=\Delta E+p\Delta V=\frac{i+2}{2}\nu R\Delta T
```

**等温过程**

在等温过程中，温度 $T$ 不变，因此 $\Delta E=0$，且 $pV$ 为定值，此时有

```math
Q=\Delta E+A \quad \implies  \quad Q=A=\int_{V_{1}}^{V_{2}} \frac{\nu RT}{V}\mathrm{d}V=\nu RT\ln \frac{V_{2}}{V_{1}}
```
注意等温过程中有热量的吸收和释放，但不能用摩尔热容进行计算.

**绝热过程**

在绝热过程中，没有热量的吸收和释放，因此 $Q=0$，且 $pV^{\gamma}$ 为定值，此时有

```math
Q=\Delta E+A \quad \implies  \quad -\Delta E=A=\int_{V_{1}}^{V_{2}} \frac{p_{1}V_{1}^{\gamma}}{V^{\gamma}}\mathrm{d}V=\frac{p_{1}V_{1}-p_{2}V_{2}}{\gamma-1}
```

**气体向真空的绝热自由膨胀**

气体向真空的绝热自由膨胀不是准静态过程，不能用 $p-V$ 图上表示.

该过程不吸热、不做功、内能不变、温度不变.

#### （三）循环过程

**循环过程**：可以用 $p-V$ 图上的一个闭合曲线表示，循环一周系统内能不变，即 $\Delta E=0$.

| **热循环**：                                                                                                                                                                                                                        | <                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 顺时针方向称为热循环，每循环一周，系统吸热并对外做功.<br><br>循环曲线所围面积就是系统对外做的净功 $A$ .<br><br>设循环一圈，系统从高温热源吸热 $Q_{1}$，向低温热源放热 $\|Q_{2}\|$，则定义热循环效率 $\mu$：<br><br>$$\mu=\frac{A}{Q_{1}}=1-\frac{\|Q_{2}\|}{Q_{1}}$$                                         | <img class="obsidian-image obsidian-image--table" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261116-193713.png" alt="image.png" loading="lazy" />$$\begin{align}Q_{1}+Q_{2}&=A\\Q_{1}-\|Q_{2}\|&=A\end{align}$$      |
| **制冷循环**：                                                                                                                                                                                                                       | <                                                                                                                                                                           |
| 逆时针方向称为制冷循环，每循环一周，外界对系统做功使其对外界放热.<br><br>设循环一周，外界对系统做功 $\|A\|$ ，系统从低温热源吸热 $Q_{2}$，向高温热源放热 $\|Q_{1}\|$ ，则定义制冷系数 $\omega$：<br><br>$$\omega =\frac{Q_{2}}{\|A\|}=\frac{Q_{2}}{\|Q_{1}\|-Q_{2}}$$<br>注意热循环效率一定在 0~1 之间，但制冷系数可以大于 1. | <img class="obsidian-image obsidian-image--table" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261116-194100.png" alt="image.png" loading="lazy" /> $$\begin{align}Q_{1}+Q_{2}&=A\\\|Q_{1}\|-Q_{2}&=\|A\|\end{align}$$ |

#### （四）卡诺热机

**卡诺循环**

- 卡诺循环是工质只和两个恒温热源交换热量的无摩擦的准静态循环；
- 卡诺循环由等温过程和绝热过程组成.

<figure class="obsidian-image obsidian-image--center" style="max-width: 400px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261116-201651.png" alt="image.png" loading="lazy" /></figure>

**卡诺热机**

- 卡诺热机是按卡诺循环工作的热机；
- 卡诺热机的效率是热循环效率的上限，只与两个热源的温度有关；
- 卡诺热机按逆向循环就是卡诺制冷机，其制冷系数也是上限：

```math
\eta_{c}=1-\frac{T_{2}}{T_{1}}, \quad \omega_{c}=\frac{T_{2}}{T_{1}-T_{2}}
```

### 7.2 热力学第二定律

#### （一）熵增原理

**宏观描述**

热力学第二定律是关于自然过程方向性的一条基本定律，有两种等价的表述：

- 开尔文表述：其**唯一效果**是热量全部转变为功的过程是不可能的；
	- 第二类永动机不可制成.

- 克劳修斯表述：热量不能**自动地**从低温物体传向高温物体.

**可逆过程**

- 系统和外界的变化可完全被消除的过程，例如卡诺循环；
- 不然可以沿着原路径的反向进行，结果是系统和外界同时复原；
- 一切与热现象有关的实际宏观过程（自然过程/自发过程）都不可逆.

**熵增原理**

- 熵（$S$）是描述系统“混乱程度”的物理量；
- 孤立系统内的自然过程总是沿着熵增加的方向进行；
- 对于孤立系统中进行的过程，$\Delta S\geq0$，当且仅当可逆绝热过程取等号；
- 实际宏观过程（自然过程/自发过程）的 $\Delta S>0$.

#### （二）\* 熵的定量表达

**热力学概率**

- 系统的同一个宏观状态实际上可能对应于非常多微观状态，孤立系统的各个微观状态出现的概率相等；
- 任一宏观态所对应的微观态数称为该宏观态的热力学概率 $\Omega$；
- 一个孤立系统其内部自发进行的过程，总是由热力学概率小的宏观态向热力学概率大的宏观态过渡.

**玻尔兹曼熵公式**

玻耳兹曼引入熵 $S$ 表示平衡态系统无序性的大小，熵是系统状态的函数

```math
S=k\ln \Omega
```
**克劳修斯熵公式**

一个系统进行可逆过程时，熵变的计算公式为

```math
\mathrm{d}S=\frac{\mathrm{d}Q}{T}, \quad \mathrm{d}S=\int_{1}^{2} \frac{\mathrm{d}Q}{T}
```
其中 $Q$ 代表系统吸收的热，熵的单位为 $J/K$ .

由于熵是状态函数，熵变只与始末状态有关，而与变化过程无关.  因此要求变化前后的熵变，不需要考虑实际的变化过程，而只需要设计一个可逆过程，依此进行计算即可.

例如，对于 $\nu\ mol$ 理想气体而言，利用理想气体状态方程，可得

```math
\Delta S=\nu \left(   C_{V}\ln \frac{T_{2}}{T_{1}}+R\ln \frac{V_{2}}{V_{1}} \right)
```

> 计算过程：
> ```math
> \begin{align}\Delta S \ &=\int_{1}^{2} \frac{\mathrm{d}Q}{T}=\int_{1}^{2} \frac{\mathrm{d}A+\mathrm{d}E}{T} \  =\int_{1}^{2} \frac{p}{T}\mathrm{d}V+\int_{1}^{2}\frac{\frac{i}{2}\nu R }{T}\mathrm{d}T\\&=\int_{1}^{2} \frac{\nu R}{V}\mathrm{d}V+\int_{1}^{2}\frac{\nu C_{V}}{T}\mathrm{d}T \  =\nu \left(   C_{V}\ln \frac{T_{2}}{T_{1}}+R\ln \frac{V_{2}}{V_{1}} \right)\end{align}
> ```
> 其中，利用 $pV=\nu RT$，可得 $\displaystyle\frac{p}{T}=\frac{\nu R}{V}$；利用 $\displaystyle \Delta E=\frac{i}{2}\nu R\Delta T$，代入定体摩尔热容 $C_{V}=\dfrac{i}{2}R$ 可得 $\mathrm{d}E=\nu C_{V}\mathrm{d}T$.
