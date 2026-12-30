---
title: "「理论力学」复习笔记"
---

# 「理论力学」复习笔记

## 1 静力学

### 1.1 力系的等效与简化

#### （一）力与力矩

**力对点之矩** $\vec{M}= \vec{r}\times\vec{F}$，其中 $\vec{r}$ 是从点 $O$ 指向力 $\vec{F}$ 作用点的向量

**力对轴支距** 为力对点之矩在该轴上的投影.

- 特别地，如果力平行于轴线、过轴线，力对轴之矩都为零，因为对绕这个转轴的运动无作用。

#### （二）力系的简化

**力系**：作用在对象上的一组力 $\left\{ F_{1},F_{2},\dots,F_{n} \right\}$。等效力系是对同一**刚体**产生同样作用效果的力系

**力偶**：两个大小相等、方向相反，作用点平行但不共线的力组成的力系（$F,-F$）其力偶矩 $M=Fd$

<figure class="obsidian-image obsidian-image--center" style="max-width: 300px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261026-171047.png" alt="image.png" loading="lazy" /></figure>

- 对于刚体而言，力偶可以任意平移；力偶不能被一个力抵消。

- **力的平移**：作用于刚体上的力可平移到任一点，但需附加一个力偶，等于原来的力对现在点之矩.

**主矢与主矩**：简化中心不同，则主矢的结果相同，但主矩的结果不同

- 力系的主矢就是所有力的矢量和
- 力系的主矩就是所有力对简化中心之矩的矢量和

**基本力系**：作用在刚体上的任何力系都可简化为由一个力和一个力偶组成的新力系。
```math
\left\{ F_{1},F_{2},\dots ,F_{n} \right\}\iff \left\{ F_{R},M_{O} \right\}
```

- 对于平面力系，必定可以简化为至多一个主矢 $\left\{ F_{R} \right\}$ 或一个主矩 $\left\{ F_{O} \right\}$ 组成的新力系。

- 对于空间力系，必定可以简化为一个主矢和主距平行的新力系**力螺旋** $\left\{ F_{R},M_{O} \right\},F_{R}//M_{O}$。

**平行分布力系的简化**：在受力分析时，分布力可以等效为集中力，以方便求出支座反力。

- 均匀分布力的合力在中点处，三角分布力的合力在底边的 2/3 处。

**重心**：对一般均质物体，重心、质心与形心重合

```math
\vec{r}_{C}=\frac{\sum m_{i}\vec{r}_{i}}{m}=\frac{1}{m}\int \vec{r}\mathrm{d}m
```

### 1.2 刚体的平衡条件

#### （一）约束力

**二力杆**：仅受两个外力+处于静力平衡条件。二力杆的两个力沿杆两端连线、等大反向

**三里平衡定理**：作用于刚体上的三个力若为平衡力系，则这三个力的作用线共面且汇交于一点或平行。

**作用力与反作用力**：两个物体之间作用力与反作用力大小相等、方向相反，作用于同一直线上。

**常见约束力**（光滑表面、柔性约束、固定支座、固定铰支座/圆柱铰链、活动支座）

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261209-165550.png" alt="image.png" loading="lazy" /></figure>

**做题步骤**：分解整体 → 判断二力杆 → 分辨约束力类型 → 作用力与反作用力

#### （二）力系简化与平衡条件

**刚体的平衡要求**：作用在刚体上全部力组成的力系，其主矢、主矩均为零

**力系分解**（正交分解法）

- 力的分解：将所有力沿 x 轴和 y 轴分解，汇总成 $\displaystyle\sum_{i}^{}F_{ix}$ 和 $\displaystyle\sum_{i}^{}F_{iy}$

- 力偶矩的分解：将各个力对平面内任取一点取矩，逆时针为正。

**平面力系的简化和平衡条件**（平面汇交力系、平面力偶力系、平面任意力系）

- 平面汇交力系：平面力系中各力作用点汇交于一点。平衡条件：合力为零
  ```math
  \sum_{i}^{}F_{i}=0 \implies \sum_{i}^{}F_{ix}=0且\sum_{i}^{}F_{iy}=0
  ```
- 平面力偶力系：作用在刚体上多个力偶组成的系统。平衡条件：合力偶矩为零
  ```math
  \sum_{i}^{}M_{i}=0
  ```
- 平面任意力系：所有力的作用线都位于同一平面，包含任意分布的力和力偶。平衡条件：
  ```math
  \sum_{i}^{}F_{ix}=0,\ \sum_{i}^{}F_{iy}=0,\ \sum_{i}^{}M_{i}=0
  ```

**空间力系**：空间任意力系向任意点 $O$ 可以化简为作用在 $O$ 点的一个力 $F_{R}$ 和作用在刚体上的一个力偶 $M_{O}$

- 主矢 $\displaystyle F_{R}=\sum_{i}^{}F_{i}$ 与点 $O$ 的选取无关，但主矩  $\displaystyle M_{O}=\sum_{i}^{}r_{i}\times F_{i}$ 与点 $O$ 的选取相关。
- 可以 通过平移点 $O$ 将力系简化为一对主矢 $F_R$ 和主距 $M_{O}$，使得 $F_{R}//M_{O}$（力螺旋）
$\quad$
- 平面任意力系的平衡条件： 

```math
\begin{matrix}
一矩式 \\
(x轴\nparallel y轴)
\end{matrix}:\begin{cases}
\sum F_{x}=0 \\
\sum_{}^{} F_{y}=0 \\
\sum_{}^{} M_{O}(\boldsymbol F)=0
\end{cases}\quad \begin{matrix}
二矩式 \\
(AB\not\perp x轴)
\end{matrix}:\begin{cases}
\sum_{}^{}M_{A}(\boldsymbol F)=0 \\
\sum_{}^{}M_{B}(\boldsymbol F)=0 \\
\sum_{}^{}F_{x}=0
\end{cases}\quad \begin{matrix}
三矩式 \\
(AB\not\perp BC)
\end{matrix}:\begin{cases}
\sum_{}^{}M_{A}(\boldsymbol F)=0 \\
\sum_{}^{}M_{B}(\boldsymbol F)=0 \\
\sum_{}^{}M_{C}(\boldsymbol F)=0
\end{cases}
```

- 任意空间力系的平衡条件：

```math
\begin{cases}
\sum F_{x}=0 \\
\sum_{}^{} F_{y}=0 \\
\sum_{}^{} F_{z}=0
\end{cases} \ 且\ \begin{cases}
\sum M_{x}(\boldsymbol F)=0\\
\sum M_{y}(\boldsymbol F)=0 \\
\sum M_{z}(\boldsymbol F)=0
\end{cases}
```

**做题步骤**：画出各个力 → 寻找 x 和 y 方向的合力 → 对平面内取一点取矩，计算力矩 → 列平衡方程

### 1.3 刚体系与结构平衡

#### （一）刚体系平衡

- 静不定问题：未知量数目＞独立平衡方程的数目。可以通过解除系统中多余的约束，使其变为静定结构。 <img class="obsidian-image obsidian-image--list-inline" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261026-190609.png" alt="image.png" loading="lazy" style="max-width: min(100%, 600px); height: auto;" />
 - 刚化：变形体在某一力系作用下处于平衡，若将处于平衡状态时的变形体换成刚体，平衡状态不变。

#### （二）桁架

- 理想桁架：各直线杆件都用光滑铰链相连、所有外力都作用在节点上 <img class="obsidian-image obsidian-image--list-inline" src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261026-191132.png" alt="image.png" loading="lazy" style="max-width: min(100%, 400px); height: auto;" />
- 理想桁架的每根杆均为二力杆，内力为轴向力（受拉/受压）。可先通过节点法分析零力杆

- 节点法分析：以节点为研究对象（汇交力系）逐个建立平衡方程、计算杆件内力

- 截面法分析：以桁架的一部分为研究对象计算杆件内力的方法。选取截面 → 画受力图 → 建立方程
#### （三）摩擦

**滑动摩擦** $F_{f}$（静滑动摩擦、动滑动摩擦）

- 静滑动摩擦：$\displaystyle |F_{s}|\leq F_{s·max}=\mu_{s}F_{N}$，其中 $\mu_{s}$ 为静滑动摩擦系数，$F_{N}$ 为接触面的正压力 
$\quad$
- 动滑动摩擦：$F_{k}=-\mu_{k}F_{N}\ sgn(v)$，其中 $\mu_{k}<\mu_{s}$ 为动滑动摩擦系数，

**摩擦角** $\varphi_{max}$ （全反力、摩擦角、自锁现象）

- 全反力：$\boldsymbol {F_{R}}=\boldsymbol{F_{f}}+\boldsymbol{F_{N}}\implies F_{R}=\sqrt{ F_{f}+F_{N} }$，$\tan \varphi=\displaystyle \frac{F_{f}}{F_{N}}$

- $0\leq F_{f}\leq F_{f·max} \implies \tan \varphi\leq\tan \varphi_{max}=\displaystyle \frac{F_{f·max}}{F_{N}}=\frac{\mu_{s}\cdot F_{N}}{F_{N}}=\mu_s$

- $F_{R}$ 作用线不会在摩擦角 $\varphi_{max}$ 之外，只要全反力作用线在摩擦角内，物体就无相对滑动

<figure class="obsidian-image obsidian-image--center" style="max-width: 200px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261026-184710.png" alt="image.png" loading="lazy" /></figure>

**滚动摩擦** $M_{f}$ （滚动摩阻力偶）

- 基本假设：圆盘为非刚体，地面为非刚体

- 滚动摩阻力偶：$M_{f}\leq M_{f·max}=\delta F_{N}$，其中 $\delta$ 为滚动摩阻系数，$F_{N}$ 为接触面的正压力 

<figure class="obsidian-image obsidian-image--center" style="max-width: 400px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261026-190207.png" alt="image.png" loading="lazy" /></figure>

## 2 运动学

### 2.1 简单运动

#### （一）点的简单运动

**质点的速度和加速度**

由极坐标系 $\displaystyle \begin{cases} \dot{\hat{r}}=\dot{\theta}\hat{\theta}\\\dot{\hat{\theta}}=-\dot{\theta}\hat{r}\end{cases}$，自然坐标系 $\displaystyle \begin{cases}\dot{\hat{\tau}}=(v/\rho)\hat{n}\\ \dot{\hat{n}}=-(v/\rho)\hat{\tau}\end{cases}$.  可依此得到如下关系：

|               一般形式                |             位矢 $\vec{r}$              |               速度 $\vec{v}=\dot{\vec{x}}$               |                             加速度 $\vec{a}=\dot{\vec{v}}=\ddot{\vec{x}}$                             |
| :-------------------------------: | :-----------------------------------: | :----------------------------------------------------: | :------------------------------------------------------------------------------------------------: |
| 直角坐标系 $(\hat{i},\hat{j},\hat{k})$ | $\vec{r}=x \hat{i}+y\hat{j}+z\hat{k}$ | $\vec{v}=\dot{x}\hat{i}+\dot{y}\hat{j}+\dot{z}\hat{k}$ |                     $\vec{a}=\ddot{x}\hat{i}+\ddot{y}\hat{j}+\ddot{z}\hat{k}$                      |
|   极坐标系 $(\hat{r},\hat{\theta})$   |          $\vec{r}=r\hat{r}$           |  $\vec{v}=\dot{r}\hat{r}+r \dot{\theta}\hat{\theta}$   | $\vec{a}=( \ddot{r}-r \dot{\theta}^{2})\hat{r}+(r \ddot{\theta}+2\dot{r}\dot{\theta})\hat{\theta}$ |
|   自然坐标系 $(\hat{\tau},\hat{n})$    |                  $-$                  |                 $\vec{v}=v\hat{\tau}$                  |                       $\vec{a}=\dot{v}\hat{\tau}+\dfrac{v^{2}}{\rho}\hat{n}$                       |

**自然坐标系** 的加速度 $\vec{a}$ 可分为切向加速度 $\vec{a}_{\tau}=\dot{v}\hat{\tau}$ 与径向加速度 $\vec{a}_{n}=\dfrac{v^{2}}{\rho}\hat{n}$ .
其中 $v$ 为质点速度大小，$\rho$ 为曲率半径.  $\vec{a}_{\tau}$ 控制速度大小变化；$\vec{a}_{n}$ 控制速度方向变化.

<figure class="obsidian-image obsidian-image--center" style="max-width: 280px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261208-180221.png" alt="image.png" loading="lazy" /></figure>

**质点系运动定理**

```math
\vec{r} _{c}=\frac{\displaystyle\sum_{i}m_{i}\vec{r} _{i}}{m}, \quad \vec{v} _{c}=\frac{\displaystyle\sum_{i}m_{i}\vec{v} _{i}}{m}, \quad \vec{a} _{c}=\frac{\displaystyle\sum_{i}m_{i}\vec{a} _{i}}{m}, \quad m=\sum_{i}m_{i}
```

#### （二）刚体定轴转动

刚体的平面运动可以分解为：1. 刚体整体的平动；2. 刚体绕某一基点的转动.

**质点的角速度和角加速度**

| 一般形式 | 角度 $\vec{\varphi}$ | 角速度 $\vec{\omega}=\dot{\vec{\varphi}}$ | 角加速度 $\vec{\beta}=\dot{\vec{\omega}}=\ddot{\vec{\varphi}}$ |
| :--: | :----------------: | :------------------------------------: | :--------------------------------------------------------: |

角速度 $\vec{\omega}$、角加速度 $\vec{\alpha}$ 依右手螺旋定则确定方向.

**定轴转动刚体上点的运动**

取转轴上一点 $O$ 为基点，目标点的径矢为 $\vec{r}$，则该点的速度与加速度为

```math
\vec{v}=\vec{\omega}\times \vec{r}, \quad  \quad \vec{a}=\vec{\beta}\times \vec{r}+\vec{\omega}\times \vec{v}.
```
若只关心其大小，取目标点和转轴的距离 $R$ 则有

```math
v=\omega R, \quad  \quad a_{\tau}=\beta R, \quad  \quad a_{n}=\omega^{2}R=\frac{v^{2}}{R}.
```

### 2.2 点的复合运动

固定在地球上的坐标系称为**定系**；固定在相对于地球运动的参考体上的坐标系称为**动系**.

**动点**必须是一个真实的点，动系和动线不能在同一刚体上.

设**动系**原点的实际速度 $\vec{v}_{f}$、加速度 $\vec{a}_{f}$ .  动系转动时，设其实际角速度 $\vec{\omega}_{f}$、加速度 $\vec{\beta}_{f}$ . 

取**动点**的实际速度 $\vec{v}$ 、加速度 $\vec{a}$，与动点相对动系的相对速度 $\vec{c}'$、相对加速度 $\vec{a}'$ .

由于动点实际位移 $\vec{r}$ = 动系原点实际位移 $\vec{r}_{f}$ + 动点相对动系位移 $\vec{r}'$，可以推导得到

```math
\vec{r}=\vec{r}_{f}+\vec{r}'
```

对时间求导得到

```math
\vec{v}=\vec{v}_{f}+\vec{\omega}_{f}\times \vec{r}'+\vec{v}'
```

```math
\vec{a}=\vec{a}_{f}+2\vec{\omega}_{f}\times \vec{v}'+\vec{\omega}_{f}\times(\vec{\omega}_{f}\times \vec{r}')+\vec{\beta}_{f}\times \vec{r}'+\vec{a}'
```
下面对于所得速度和加速度式进行分析：
#### （一）速度分析

对于任一动点与任一动系，有绝对速度 $\vec{v}$ = 牵连速度 $\vec{v}_{e}$ + 相对速度 $\vec{v}'$，即
```math
\vec{v}=\vec{v}_{e}+\vec{v}'
```
其中 $\vec{v}$ 为动点实际速度，$\vec{v}_{e}$ 为动系在该点的实际速度，$\vec{v}'$ 为动点相对于动系的速度.

```math
\vec{v}_{e}=\vec{v}_{f}+\vec{\omega_{f}}\times  \vec{r}'
```
#### （二）加速度分析

绝对加速度 $\vec{a}$ = 牵连加速度 $\vec{a_{f}}$ + 相对加速度 $\vec{a}'$ + 科氏加速度 $\vec{a}_{c}$，即

```math
\vec{a}=\vec{a}_{e}+\vec{a}'+\vec{a}_{c}
```
其中 $\vec{a}$ 为动点实际加速度，$\vec{a}_{f}$ 为动系在动点处的加速度，$\vec{a}'$ 为动点相对于动系的加速度.

**牵连加速度** $\vec{a}_{e}$ = 平动加速度 $\vec{a}_{f}$ + 离心加速度 $\vec{a}_{r}^{n}$ + 欧拉加速度 $\vec{a}_{r}^{\tau}$ .
 
- 当牵连运动是平动的情况：此时只有 $\Sigma'$ 平动引发的平动加速度，
  ```math
  \vec{a}=\vec{a}_{f}+\vec{a}'
  ```
- 当牵连运动是转动的情况：此时还需考虑 $\Sigma'$ 转动在动点引发的径向和切向加速度 $\vec{a}_{r}^{n}$ 、$\vec{a}_{r}^{\tau}$，与科氏加速度 $\vec{a}_{c}$，
  ```math
  \vec{a}=\vec{a}_{f}+\vec{a}'+\vec{a}_{r}^{n}+\vec{a}_{r}^{\tau}+\vec{a}_{c}
  ```
  其中离心加速度 $\vec{a}_{r}^{n}=\vec{\omega}_{f}\times(\vec{\omega}_{f}\times \vec{r}')$，欧拉加速度 $\vec{a}_{r}^{\tau}=\vec{\beta}_{f}\times \vec{r}'$，科氏加速度 $\vec{a}_{c}=2\vec{\omega}_{f}\times \vec{v}'$.

### 2.3 刚体的平面运动

刚体：任意量质元之间距离保持不变的物体

线密度 $\displaystyle\lambda=\frac{\mathrm{d}m }{\mathrm{d} l}$，面密度 $\displaystyle \sigma=\frac{\mathrm{d}m }{\mathrm{d} S}$，体密度 $\displaystyle\rho=\frac{\mathrm{d}m }{\mathrm{d} V}$

#### （一）速度分析

**基点法**：刚体在某一瞬间的平面运动总可以分解为：1. 刚体整体的平动；2. 刚体绕任一基点的转动

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 161px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261209-135935.png" alt="image.png" loading="lazy" /></figure>

可以证明，选择任意基点，刚体体转动的角速度 $\omega$ 都相同，因此只需选择最方便的基点进行计算。

```math
\vec{v}_{P}=\vec{v}_{O}+\vec{v}_{PO}=\vec{v}_{O}+\vec{\omega} \times \vec{r}
```

**速度投影定理**：刚体上任意两点的速度在其连线上的投影相等.  这是由于 $(\vec{\omega}\times \vec{r})\bot \vec{r}$.

**瞬时转动中心**：在刚体平面运动的每个瞬间，各点速度都如同绕着某一个点（瞬心）旋转.

<figure class="obsidian-image obsidian-image--center" style="max-width: 591px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261209-140347.png" alt="image.png" loading="lazy" /></figure>

#### （二）加速度分析

**基点法**：刚体在某一瞬间的平面运动总可以分解为：1. 刚体整体的平动；2. 刚体绕任一基点的转动

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 176px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261209-140821.png" alt="image.png" loading="lazy" /></figure>

可以证明，选择任意基点，杆体转动的角加速度 $\beta$ 也相同。

```math
\vec{a}_{P}=\vec{a}_{O}+\vec{a}_{PO}^{\tau}+\vec{a}_{PO}^{n}=\vec{a}_{O}+\vec{\beta}\times \vec{r}-\omega^{2}\vec{r}
```

**瞬心法**：加速度瞬心和速度瞬心一般不相同，不用瞬心法分析加速度.

### 2.4 刚体系综合问题

当一个物体在另一个物体上**纯滚动**时：

- 两个物体的接触点速度相等、加速度在共切线上的投影相等

当刚体间均**由铰链连接**时，用**刚体平面运动**的方法研究其运动学问题。

当刚体间有**非铰链连接/约束**时，用**点的复合运动**方法求其运动学问题

## 3 动力学

**质点动力学基本方程**

- **惯性系**：$m\vec{a}=\sum \vec{F}$

- **非惯性系（动系）**：$m\vec{a}'=\sum \vec{F}+\vec{F}_{平}+\vec{F}_{离}+\vec{F}_{欧}+\vec{F}_{c}$

其中 $\vec{F}_{\text{平}}=-m\vec{a}_{f}$，$\vec{F}_{\text{离}}=-m\vec{\omega}_{f}\times(\vec{\omega}_{f}\times\vec{r}')$，$\vec{F}_{\text{欧}}=-m\vec{\beta}_{f}\times\vec{r}'$，$\vec{F}_{c}=-2m\vec{\omega}_{f}\times\vec{v}'$.

### 3.1 动量定理

冲量 $\displaystyle I=\int \vec{F}\mathrm{d}t$.  质点系的动量，就是各质点动量的矢量和，也等于质心速度×总质量

```math
\vec{p}=\int\mathrm{d}p=\int \vec{v}\mathrm{d}m=m\vec{v}_{C}+\int \vec{v}'\mathrm{d}m=m\vec{v}_{C}
```

#### （一）动量定理

**质点系动量定理**：质点系动量的改变量，等于外力冲量的矢量和

|                                      积分形式                                      |                                        微分形式                                         |
| :----------------------------------------------------------------------------: | :---------------------------------------------------------------------------------: |
| $$\Delta \vec{p}= m\Delta \vec{v}_{C}=\sum \int \vec{F}_{i}^{(e)}\mathrm{d}t$$ | $$\frac{ \mathrm{d} \vec{p} }{ \mathrm{d} t }=m\vec{a}_{C}=\sum \vec{F}_{i}^{(e)}$$ |

- 利用**质心运动定理** $\displaystyle m\vec{a}_{C}=\sum\vec{F}^{(e)}_{i}$，可快速判断质心的运动情况，另外也常用于求约束力。

**质点系动量守恒**

- 若作用于质点系外力主矢恒为零，则质点系动量不变。
- 若外力主矢的某个分量恒为零，则质点系该方向的动量不变。

### 3.2 动量矩定理

#### （一）转动惯量

转动惯量 $J$ 是刚体转动惯性的度量，等于质量与到转轴距离平方的乘积

```math
J=\sum_{i}m_{i}r_{i}^{2}=\int r^{2}\mathrm{d}m
```
惯性半径（回转半径）$\rho$ 定义为 $\displaystyle \rho=\sqrt{ \frac{J}{m} }$

**平行轴定理**：对于任意转动轴 $J_{o}$，设其与质心轴 $J_{c}$ 的距离为 $d$，则有 $J_{o}=J_{c}+md^{2}$

**垂直轴定理**：对于 $xOy$ 平面上的薄板，有 $J_{z}=J_{x}+J_y$.

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261209-155622.png" alt="image.png" loading="lazy" /></figure>

**惯性积**：度量刚体质量分布相对坐标平面的不对称程度，可正、可负、可为零：

```math
J_{xy}=\int xy\,\mathrm{d}m, \quad J_{yz}=\int yz\,\mathrm{d}m, \quad J_{zx}=\int zx\,\mathrm{d}m
```

- 若某坐标面（如 $xOy$ 面）为刚体的质量对称面，或 $z$ 轴为质量对称轴，则 $J_{xz}=J_{yz}=0$。

**惯量主轴与中心惯量主轴**：

- 若过点 $O$ 的某根轴（如 $z$ 轴）满足 $J_{xz}=J_{yz}=0$，则称该轴为刚体在 $O$ 点的**惯量主轴**。
- 通过质心 $C$ 的惯量主轴称为**中心惯量主轴**。
#### （二）动量矩

**质点的动量矩**：对固定点 O 而言，质点的动量矩大小，等于动量乘以动量臂

```math
\vec{L}=\vec{r}\times \vec{p}
```
对于平面问题，只需考虑其大小，区分顺时针/逆时针方向即可

**刚体的动量矩**：

```math
\vec{L}=\vec{r}_{C}\times m\vec{v}_{C}+\int \vec{r}'\times \vec{v}'\mathrm{d}m=\vec{r}_{C}\times m\vec{v}_{C}+\vec{L}_{C}
```

- 平动刚体：假定把所有质量集中于质心，当做质点处理，
  ```math
  \vec{L}=\vec{r}_{C}\times m\vec{v}_{C}
  ```
  .
- 定轴转动刚体：相对转轴的转动惯量 $J_{P}$ 乘以角速度，
  ```math
  \vec{L}_{P}=J_{P}\cdot\vec{\omega}
  ```
- 平面运动刚体：对质心 C 的动量矩，加随质心平移时对 O 的动量矩，
  ```math
  \vec{L}_{O}=\vec{L}_{C}+\vec{r}_{C}\times m\vec{v}_{C}
  ```
#### （三）动量矩定理

**动量矩定理**：质点系对参考点 $O$ 的动量矩对时间的导数，等于外力对点 $O$ 之矩的矢量和，加上参考点加速度带来的惯性力矩修正项.  外力的主矩，内力对质点系的动量矩无影响。

|                            积分形式                             |                                                             微分形式                                                             |
| :---------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------------------: |
| $$\Delta \vec{L}= \int\vec{M}^{(e)}\mathrm{d}t+\vec{M}'$$ | $$\frac{ \mathrm{d} \vec{L} _{O}}{ \mathrm{d} t }=\sum \vec{r}_{i}\times\vec{F}^{(e)}_{i}+\vec{r}_{C}\times(-m\vec{a}_{O})$$ |

- 当参考点 $O$ 是固定点 $A$ 或为质心 $C$ 时，动量矩定理化为如下形式
  ```math
  \displaystyle \frac{ \mathrm{d} \vec{L}_{A} }{ \mathrm{d} t }=\sum \vec{r}_{i}\times\vec{F}^{(e)}_{i}, \quad \displaystyle \frac{ \mathrm{d} \vec{L}_{C} }{ \mathrm{d} t }=\sum \vec{r}_{i}\times\vec{F}^{(e)}_{i}
  ```

- 对于定轴转动的刚体，有**定轴转动方程** $\displaystyle\vec{M}^{(e)}=J\vec{\beta}$

**动量矩守恒定律**：若外力对固定点 O 的主矩为零，则质点系对该点的动量矩守恒。

### 3.3 动能定理

#### （一）动能

**质点系动能**：质点系动能 $T$ = 质心动能 $T_{C}$ + 资用能 $T'$

```math
T=T_{C}+T'=\frac{1}{2}mv_{C}^{2}+\frac{1}{2}\sum m_{i}v_{i}'^{2}
```

- 质点系动量守恒时，$T_{C}$ 为常值.

**刚体动能**：平面运动刚体的动能 $T$ = 平动动能 $T_{tran}$ + 转动动能 $T_{rot}$

```math
T=T_{tran}+T_{rot}=\frac{1}{2}mv_{C}^{2}+\frac{1}{2}J_{C}\omega^{2}
```

- 对于定轴转动刚体的动能：$\displaystyle T=\frac{1}{2}J_{O}\omega^{2}$.  对于瞬心 $O'$ 同样有 $T=\dfrac{1}{2}J_{O'}\omega^{2}$

#### （二）功与功率

**元功**：$\delta W=\vec{F}\cdot\vec{v}\,\mathrm{d}t=\vec{F}\cdot\mathrm{d}\vec{r}$；

**力的功**：力在空间上的累积效应

```math
W=\int\mathrm{\delta}W=\int \vec{F}\cdot\mathrm{d}\vec{r}
```

**力偶的功**：力偶对角度的累积效应

```math
W=\int M_{z}\mathrm{d}\theta
```

**保守力**：保守力性质 $\displaystyle\oint_{L}\vec{F}\cdot d\vec{r}\equiv0$，势能 $W=-\Delta V$.  势能曲线 $\delta W=\vec{F}\cdot d\vec{r}$，$\vec{F}=-\nabla V$.  常见保守力

| **重力（势能）** | **弹性（势能）**              | **引力（势能）**                |
| ---------- | ----------------------- | ------------------------- |
| $$F=mg$$   | $$F=-kx$$               | $$F=-G\frac{mm'}{r^{2}}$$ |
| $$V=mgh$$  | $$V=\frac{1}{2}kx^{2}$$ | $$V=-G \frac{mm'}{r}$$    |

**其他常见力的做功**：

- 力偶对定轴转动刚体所做的功为 $\displaystyle W=\int M\mathrm{d}\theta$

- 固定支座、固定铰支座、光滑水平面是理想约束，约束力不做功。

- 物体做纯滚动时，静摩擦力不做功。

- 作用力与反作用力对两物体做功之和，等于力乘以相对位移，不一定能相互抵消。

**功率**：做功对时间的导数 $\displaystyle P=\frac{ \delta W }{ dt }$

- 力的功率 $\displaystyle P=\vec{F}\cdot \vec{v}$；力偶的功率 $\displaystyle P=M_{z}\omega$

#### （三）动能定理

**动能定理**：质点系在某一运动过程中的动能改变量，等于作用于质点系的全部力在这一过程中做功之和。内力做功对于动能有影响。

|              积分形式              |                  微分形式                  |
| :----------------------------: | :------------------------------------: |
| $$T_{2}-T_{1}=\sum W_{1\to2}$$ | $$\mathrm{d}T=\sum \mathrm{\delta} W$$ |

- 对于平动刚体，有 $\displaystyle\frac{1}{2}mv_{c}^{2}(t)-\frac{1}{2}mv_{c}^{2}(t_{0})=\int_{\vec{r} _{0}}^{\vec{r} }\vec{F}^{ext}\mathrm{d}r$

- 对于定轴转动刚体，有 $\displaystyle\frac{1}{2}I_{z}\omega^{2}(t)-\frac{1}{2}I_{z}\omega^{2}(t_{0})=\int_{\vec{\theta} _{0}}^{\vec{\theta} }M_{z}\mathrm{d}\theta$

- 对于一般空间运动刚体，有
  ```math
  T(t)-T(t_{0})=W=\int_{\vec{r} _{0}}^{\vec{r} }\vec{F}^{(e)}\cdot\mathrm{d}\vec{r}_{c}+\int_{\vec{\theta} _{0}}^{\vec{\theta} }M_{z}\mathrm{d}\theta
  ```

**机械能守恒定律**：质点系仅在保守力（有势力）作用下运动时，机械能守恒

|        积分形式         |                                          微分形式                                           |
| :-----------------: | :-------------------------------------------------------------------------------------: |
| $$T+V\equiv Const$$ | $$\frac{ \mathrm{d} T }{ \mathrm{d} t }+\frac{ \mathrm{d} V }{ \mathrm{d} t }\equiv 0$$ |

**质点系功能关系**：
```math
A_{e}+A_{id}=\Delta E_{k}+\Delta E_{p}
```
其中外力 $A_{e}$ 与非保守内力 $A_{id}$，保守内力做功化为势能损耗 $A_{ic}=-\Delta E_{p}$

### 3.4 刚体运动方程

#### （一）刚体平面运动的微分方程

对于平面运动的单个刚体而言，平面运动微分方程包括

```math
m\vec{a}_{C}= \vec{F}^{(e)},  \quad  \quad J_{C}\vec{\beta}= \vec{M}^{(e)}_{C}
```

其物理含义为

- 合外力的主矢，等于质量乘以质心的加速度
- 合外力对质心的主矩，等于转动惯量乘以角加速度

其中，第一式可以进行分解，可分解到水平和竖直方向，或切向与法向。

#### （二）\* 碰撞

在碰撞问题中，我们假设
- 碰撞时间极短，因此位移可忽略不计，
- 碰撞力极大，因此无需考虑重力等常规力
- 在碰撞过程中，机械能不一定守恒。

**碰撞问题**：两质点 $m_{1},\ m_{2}$ 构成质点组，撞后绝对速度 $\vec{v}_{1},\ \vec{v}_{2}$，相对质心速度 $\vec{v}_{1}',\ \vec{v}_{2}'$，两质点相对速度 $\vec{u}=\vec{v}_{1}-\vec{v}_{2}=\vec{v}_{1}'-\vec{v}_{2}'$。

- 质心系中 $m_{1}\vec{v}_{1}'+m_{2}\vec{v}_{2}'=0$ 得到 $\displaystyle \vec{v}_{1}'=\frac{m_{2}}{m_{1}+m_{2}}\vec{u},\quad \vec{v}_{2}'=-\frac{m_{1}}{m_{1}+m_{2}}\vec{u}$。

- 资用能 $\displaystyle T'=\frac{1}{2}m_{1}v_{1}^{2}+\frac{1}{2}m_{2}v_{2}^{2}=\frac{1}{2}\mu \vec{u}^{2}$，其中约化质量 $\mu=\dfrac{m_{1}m_{2}}{m_{1}+m_{2}}$.

定义**恢复系数** $e=\dfrac{v_{2}-v_{1}}{v_{10}-v_{20}}$，有 $e=\sqrt{ \dfrac{T'}{T_{0}'} }\in[0,1]$.

- 若 $e = 0$，称为完全非弹性碰撞，或塑性碰撞，碰撞后法向速度相同；
- 若 $e = 1$，称为完全弹性碰撞，碰撞过程无能量损失。

**火箭反冲**：质量 $m_{0}\to m$，喷出气体相对火箭速度 $u$，则推力 $F=-u\dfrac{\mathrm{d}m }{\mathrm{d} t}$，最终速度 $v=u\ln \dfrac{m_{0}}{m}$。

**平面运动刚体的碰撞方程**

刚体在碰撞前后，动量与动量矩的变化规律为

| 冲量定理                                                   | 冲量矩定理                                                             |
| ------------------------------------------------------ | ----------------------------------------------------------------- |
| $$\vec{p}_{2}-\vec{p}_{1}=\sum I_{i}^{(*)}$$           | $$\vec{L}_{O_{2}}-\vec{L}_{O_{1}}=\sum \vec{M}_{O}(I_{i}^{(*)})$$ |
| $$m\vec{v}_{C_{2}}-m\vec{v}_{C_{1}}=\sum I_{i}^{(*)}$$ | $$\vec{L}_{C_{2}}-\vec{L}_{C_{1}}=\sum \vec{M}_{C}(I_{i}^{(*)})$$ |

**打击中心**：

对于具有质量对称平面的定轴转动刚体（转轴 $O$ 垂直于对称面），当外碰撞冲量 $\vec{I}$ 作用在质量对称面内且垂直于 $OC$ 连线时，若使**转轴轴承处不产生附加碰撞约束冲量**（$\vec{I}_{Ox}=\vec{I}_{Oy}=\vec{0}$），冲量作用线与 $OC$ 延长线的交点 $K$ 称为**打击中心**。

由 $I=m l_{C}\Delta\omega$ 与 $J_{O}\Delta\omega=I\cdot l_{K}$ 联立，得打击中心到转轴 $O$ 的距离为：

```math
l_{K}=\frac{J_{O}}{m l_{C}}=l_{C}+\frac{J_{C}}{m l_{C}}=\frac{\rho_{O}^{2}}{l_{C}}
```

其中 $l_{C}=OC$ 为质心到转轴距离，$\rho_{O}=\sqrt{J_{O}/m}$ 为刚体对转轴 $O$ 的回转半径（例如均质细杆绕端点转动时，$l_{K}=\frac{2}{3}L$）。

### 3.5 达朗贝尔原理

#### （一）惯性力

质点**惯性力** $\vec{F}'=-m\vec{a}$

平面运动刚体的**惯性力**，以质心为简化中心，则主矢和主矩为 $\vec{F}_{IR}=-m\vec{a}_{C}, \quad \vec{M}_{IC}=-J_{C}\vec{\beta}$

定轴转动刚体的**惯性力**，可对固定轴轴取矩，则主矢和主矩为 $\vec{F}_{IR}=-m\vec{a}_{C}, \quad \vec{M}_{IC}=-J_{O}\vec{\beta}$

**空间定轴转动刚体的惯性力系简化**（绕固定 $z$ 轴转动，向转轴上一点 $O$ 简化）：

- **主矢**：$\vec{F}_{IR}=-m\vec{a}_{C}$，其坐标分量为
  ```math
  F_{IRx}=m(\omega^{2}x_{C}+\beta y_{C}), \quad F_{IRy}=m(\omega^{2}y_{C}-\beta x_{C}), \quad F_{IRz}=0
  ```
- **主矩**：
  ```math
  M_{IOx}=-\omega^{2}J_{yz}+\beta J_{xz}, \quad M_{IOy}=\omega^{2}J_{xz}+\beta J_{yz}, \quad M_{IOz}=-J_{z}\beta
  ```

#### （二）动静法

**达朗贝尔原理**：作用于质点系上的所有外力与所有质点的惯性力系，在形式上组成平衡力系。

```math
\left\{ F_{1},F_{2},\dots,F_{n},F_{IR} ,M_{IC}\right\}\iff \left\{ 0 \right\}
```

**动静法**：假想在质系的每个质点加上惯性力，则质系在主动力、约束力和惯性力的作用下保持平衡。这种用静 力学手段解决动力学问题的方法，称为动静法。

#### （三）定轴转动刚体的动反力与动静平衡

定轴转动刚体的**轴承总反力** = 静约束反力（由主动力引起） + **附加动反力**（由惯性力系 $\vec{F}_{IR}, \vec{M}_{IO}$ 引起）。

- **静平衡**：刚体质心在转轴上（$x_{C}=y_{C}=0 \implies \vec{F}_{IR}=\vec{0}$），刚体在任意转角静止时均平衡。但静平衡**不保证**动反力为零（若 $J_{xz}, J_{yz}\neq 0$，仍会产生附加动反力偶）。

- **动平衡（附加动反力恒为零的充要条件）**：转轴必须为刚体的**中心惯量主轴**，即同时满足

```math
\begin{cases} x_{C}=y_{C}=0 & (\text{质心在转轴上，静平衡，}\vec{F}_{IR}=\vec{0}) \\ J_{xz}=J_{yz}=0 & (\text{转轴为惯量主轴，}M_{IOx}=M_{IOy}=0) \end{cases}
```

## 4 分析力学

### 4.1 分析静力学

#### （一）约束及分类

在牛顿力学中，力是改变物体运动状态的唯一原因，约束需处理为约束力。但在分析力学中，

- **约束**和力都是改变物体运动状态的原因，约束不需替换成力。
- 物体在主动力的作用下，在约束限制的范围内运动。
- 受力分析时，也只需画出主动力，不画约束力。

根据不同的分类标准，约束可进行如下分类：

- 约束表达式为等式的是**双面约束**，不等式的是**单面约束**
- 约束表达式不显含时间的是**定常约束**，显含时间的是**非定常约束**
- 约束表达式不含速度的是**几何约束**，含速度的是**运动约束**
- 几何约束和可积分成几何约束的运动约束，统称为**完整约束**，否则为**非完整约束**

理论力学主要研究双面、定常、完整约束

#### （二）虚位移与虚功

**虚位移**：在给定瞬时，约束所容许的可能微小位移，称为虚位移，用 $\delta \vec{r}$ 表示。

- 在定常约束下，真实位移一定是虚位移之一

**虚功**：力在虚位移上所做的功 $\delta W=\vec{F}\cdot\delta\vec{r}$；力偶在虚角位移上所做的虚功 $\delta W=\vec{M}\cdot\delta\vec{\varphi}$。

**等效力系作功定理**：若作用于**同一刚体**上的力系等效，即 $\{\vec{F}_{1},\dots,\vec{F}_{n}\}\Leftrightarrow\{\vec{P}_{1},\dots,\vec{P}_{m}\}\Leftrightarrow\{\vec{F}_{R},\vec{M}_{O}\}$，则它们在刚体的任意位移（或虚位移）上所做的功相等：

```math
\sum_{i=1}^{n}W(\vec{F}_{i})=\sum_{j=1}^{m}W(\vec{P}_{j})=W(\vec{F}_{R})+W(\vec{M}_{O})
```

**理想约束**：若质点系中所有约束力在任何虚位移上所作虚功之和恒为零，则该约束称为理想约束：

```math
\sum_{i=1}^{n}\vec{F}_{Ni}\cdot\delta\vec{r}_{i}=0
```

- 常见理想约束：光滑接触面、固定端、光滑铰链（含刚体间内铰链）、不可伸长轻绳/刚性连杆、刚体内部内力、纯滚动接触点的静摩擦力。
#### （三）虚位移原理

**虚位移原理**：对于具有理想约束的质点系，其平衡的充要条件是，作用于质点系的所有主动力 $\left\{ F_{1},\dots,F_{n} \right\}\iff \left\{ F_{R},M_{O} \right\}$ 在任何虚位移上所做的虚功之和为零。这一原理称为虚位移原理，或虚功原理。

```math
\delta W=\sum \vec{F}_{i}\cdot \delta \vec{r}_{i}=W(\vec{F}_{R})+W(\vec{M}_{O})=0
```

- 在使用虚位移原理时，一般只需画出一组虚位移，求出虚功，令虚功之和为零即可。

**动力学普遍方程**：若利用达朗贝尔原理，考虑惯性力，则虚功原理也可以用于解决动力学问题。

```math
\delta W=\sum(\vec{F}-m_{i}\ddot{\vec{r}}_{i})\cdot \delta \vec{r}_{i}=0
```

一般选择无穷小的虚位移，此时各处虚位移的关系与各点速度的关系一致。 

**建立虚位移关系的三种常用方法**（无穷小虚位移与瞬时速度成正比，$\delta\vec{r}_{i}\propto\vec{v}_{i},\ \delta\varphi\propto\omega$）：

1. **解析法（几何变分法）**：建立各力作用点坐标与广义坐标的几何函数 $x=x(q),\,y=y(q)$，直接取变分 $\delta x=\dfrac{\mathrm{d}x}{\mathrm{d}q}\delta q$；

2. **刚体平面运动法（瞬心法 / 投影法）**：找刚体速度瞬心或利用两点虚位移在连线上的投影相等（$[\delta\vec{r}_{B}]_{AB}=[\delta\vec{r}_{A}]_{AB}$），快速确定虚位移比例；

3. **点的复合运动法**：当刚体间存在滑动接触（如滑块在槽道内滑动）时，利用 $\delta\vec{r}_{a}=\delta\vec{r}_{e}+\delta\vec{r}_{r}$ 建立虚位移矢量关系。
#### （四）广义坐标

**广义坐标**

- **广义坐标**：能够唯一确定质系可能位置的独立参数，称为广义坐标 $\boldsymbol{q}=q_{k}$

- **自由度**：独立的虚位移数量称为质系的自由度，如果只有完整约束，广义坐标数等于自由度。

- **广义力**：将主动力的虚功 $δW$ 用广义坐标的变分 $δq_{k}$ 表达，则各广义坐标变分的系数 $Q_{k}$ 就称为广义力。
  ```math
  \delta W=\sum Q_{k}\delta q_{k}
  ```

**虚位移原理的广义坐标形式**：具有完整理想约束的质系平衡的充要条件是，所有的广义力 $Q_{k}$ 都等于零
```math
\delta W=\sum Q_{k}\delta q_{k}=0 \Longleftrightarrow Q_{k}=0,\ \forall k.
```

- 这一方法与虚位原理的一般形式并无实质不同，只是不同的表达形式。

**保守系统的平衡条件**：

对于具有完整理想约束力的质系，如果所有主动力均有势，

- 则广义力等于势能 $V$ 对广义坐标偏导的相反数
  ```math
  Q_{k=}=-\frac{ \partial V }{ \partial q_{k} }
  ```
- 势能在平衡位置取驻值（$\delta V=0$），势能对每个广义坐标的偏导数为零
  ```math
  \frac{ \partial V }{ \partial q_{k} }=0
  ```

### 4.2 分析动力学

#### （一）第二类 Lagrange 方程

基于系统的动能 $T$ 和广义力 $Q$，通过广义坐标描述系统运动的微分方程

```math
\frac{ \mathrm{d}  }{ \mathrm{d} t }\frac{ \partial T }{ \partial \dot{q_{k}} }-\frac{ \partial T }{ \partial q_{k} }=Q_{k}
```
系统由几个自由度，就有几个广义坐标，就能列出几个微分方程。 

若所有主动力有势，记拉格朗日函数（动势）$L=T-V$，可化为

```math
\frac{ \mathrm{d}  }{ \mathrm{d} t }\frac{ \partial L }{ \partial \dot{q_{k}} }-\frac{ \partial L }{ \partial q_{k} }=0
```

其中，$\dot{q_{k}}$ 称为广义速度。

#### （二）第二类 Lagrange 方程的第一积分

**循环积分**：

若主动力都有势，且拉格朗日函数 $L$ 不显含某广义坐标 $q_{k}$ $\left( \dfrac{ \partial L }{ \partial q_{k} }\equiv0 \right)$，则该坐标称为循环坐标。 

下式称为拉格朗日方程的循环积分，可定义为该广义坐标对应的广义动量。对于循环坐标，**广义动量守恒**。

```math
\frac{ \partial L }{ \partial \dot{q_{k}} }=\frac{ \partial T }{ \partial \dot{q_{k}} }=p_{k}\equiv const
```

**广义能量积分**：

若主动力都有势，且拉格朗日函数 $L$ 不显含时间 $t$，则下式称为广义能量积分，**广义能量守恒**。

```math
E=\sum_{k} \frac{ \partial L }{ \partial \dot{q_{k}} }\dot{q_{k}}-L\equiv const
```
若系统受到的约束均为定常约束，则上式可化为

```math
E=T+V\equiv const
```
