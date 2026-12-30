---
title: "「大学物理」Chapter 2 电磁学"
---

# 「大学物理」Chapter 2 电磁学

---
## 3 静电场

线密度 $\displaystyle\lambda=\frac{\mathrm{d}q }{\mathrm{d} l}$，面密度 $\displaystyle \sigma=\frac{\mathrm{d}q }{\mathrm{d} S}$，体密度 $\displaystyle\rho=\frac{\mathrm{d}q }{\mathrm{d} V}$

### 3.1 库仑定律

| 真空中的库仑定律                                                                                                                   | 电介质中的库仑定律                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| $$\vec{F}=k \dfrac{q_{1}q_{2}}{r^{2}}\hat{e_{r}}=\frac{1}{4\pi \varepsilon_{0}} \frac{q_{1}q_{2}}{r^{2}}\hat{e_{r}}$$      | $$\vec{F} =\frac{1}{4\pi \varepsilon} \frac{q_{1}q_{2}}{r^{2}}\hat{e_{r}}=\frac{1}{4\pi \varepsilon_{0} \varepsilon_{r}} \frac{q_{1}q_{2}}{r^{2}}\hat{e_{r}}$$ |
| 静电力常量 $k=9.0×109N⋅m^{2}⋅C^{−2}$<br>真空介电常数 $\varepsilon_0=\dfrac 1 {4\pi k}=8.85\times 10^{-12}C^2\cdot N^{-1}\cdot m^{-2}$ | 电介质的相对介电常数 $\varepsilon_{r}(\geq1)$<br>电介质的介电常数 $\varepsilon=\varepsilon_{0}\varepsilon_{r}$                                                                   |

### 3.2 电场与电势

**电场强度** $\vec{E}=\dfrac{\vec{F}}{q_{0}}$，电势能 $\displaystyle W_{a}=\int_{a}^{^{"}0^{"}}q_{0}\vec{E}\cdot \mathrm{d}\vec{l}$，**电势**$V_{a}=\dfrac{W_{a}}{q_{0}}$，**电势差** $U_{ab}=V_{a}-V_{b}=\displaystyle \int_{a}^{b}\vec{E}\cdot \mathrm{d}\vec{l}$ 。

电势与场强的关系： $V_{a}=\displaystyle \int_{a}^{^{"}0^{"}}\vec{E}\cdot \mathrm{d}\vec{l}$，微分形式为 $\vec{E}=-\nabla V$。

电荷元 $\mathrm{d}q$ 在空间距离 $\vec{r}$ 某点处场强为$\mathrm{d}\vec{E} =\dfrac{1}{4\pi \varepsilon_{0}} \dfrac{\mathrm{d}q}{r^{3}}\vec{r}$，则**带电体产生的场强**为
```math
\vec{E} =\int\mathrm{d}\vec{E} =\int\frac{1}{4\pi \varepsilon_{0}} \frac{\mathrm{d}q}{r^{3}}\vec{r}
```

#### （一）常见带电体电场与电势

均匀带电球壳：$E=\begin{cases}\begin{matrix} \\\ \end{matrix}\quad 0 \quad, &(r<R)\\\dfrac{1}{4\pi \varepsilon_{0}} \dfrac{Q}{r^{2}}, &(r>R)\end{cases}, \quad V=\begin{cases}\dfrac{1}{4\pi \varepsilon_{0}} \dfrac{Q}{R}, &(r<R)\\\dfrac{1}{4\pi \varepsilon_{0}} \dfrac{Q}{r}, &(r>R)\end{cases}$

均匀带电球体：$E=\begin{cases}\dfrac{1}{4\pi \varepsilon_{0}} \dfrac{Qr}{R^{3}}, &(r<R)\\\dfrac{1}{4\pi \varepsilon_{0}} \dfrac{Q}{r^{2}}, &(r>R)\end{cases}, \quad V=\begin{cases} \dfrac{Q(3R^{2}-r^{2})}{4\pi \varepsilon_{0}R^{3}}, &(r<R)\\\dfrac{1}{4\pi \varepsilon_{0}} \dfrac{Q}{r}, &(r>R)\end{cases}$

直导线$\lambda$距离$x$处$\displaystyle\begin{cases}E_{\bot }=\dfrac{\lambda}{4\pi\varepsilon_{0}x}(\cos \alpha_{1}-\cos \alpha_{2}) \\ E_{//}=\dfrac{\lambda}{4\pi\varepsilon_{0}x}(\sin \alpha_{2}-\sin \alpha_{1})\end{cases}$

均匀带电圆环$R$轴线上距离$x$处：$E=\dfrac{1}{4\pi\varepsilon_{0}}\dfrac{Qx}{(R^{2}+x^{2})^{3/2}}, \quad V=\dfrac{1}{4\pi\varepsilon_{0}}\dfrac{Q}{\sqrt{ R^{2}+x^{2} }}$

均匀带电圆盘$R$轴线上距离$x$处：$\displaystyle E=\frac{\sigma}{2\varepsilon_{0}}\left( 1-\frac{x}{\sqrt{ R^{2}+x^{2} }} \right), \quad\displaystyle V=\frac{\sigma}{2\varepsilon_{0}}\left(\sqrt{ R^{2}+ x^{2} }-x\right)$

无限长直导线$\lambda$距离$x$处：$E=\dfrac{\lambda}{2\pi \varepsilon_{0}x}, \quad V=\dfrac{\lambda}{2\pi\varepsilon_{0}}\ln \dfrac{x_{0}}{x}$，其中 $x=x_{0}$ 为零势能点

无限大均匀带电平面$\sigma$距离$x$处：$E=\dfrac{\sigma}{2\varepsilon_{0}}, \quad V=\dfrac{\sigma}{2\varepsilon_{0}}(x_{0}-x)$，其中 $x=x_{0}$ 为零势能点

#### （二）电偶极子

定义**电偶极距** $\vec{p}=q\vec{l}$，方向从$-q$指向$+q$。

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 240px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261210-100914.webp" alt="电磁学-1781615349501.webp" loading="lazy" /></figure>

电偶极子产生的电势与电场分布

```math
\vec{E} =\frac{3(\vec{p} \cdot \vec{r} )\vec{r} }{4\pi\varepsilon_{0}r^{5}}-\frac{\vec{p}}{4\pi \varepsilon_{0}r^{3}}, \quad V=\frac{\vec{p} \cdot \vec{r} }{4\pi\varepsilon_{0}r^{3}}
```
点偶极子在均匀电场$\vec{E}$中受到的力矩为
```math
\vec{M} =\vec{p} \times \vec{E}
```

### 3.3 静电场基本定理

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261210-100916.webp" alt="电磁学-1781617452511.webp" loading="lazy" /></figure>

#### （一）静电场高斯定理

**电通量** $\displaystyle\Phi_{e}=\int_{S}\vec{E}\cdot \mathrm{d}\vec{S}$，**静电场高斯定理**：

| 真空中的静电场高斯定律                                                                                                                                       | 有电介质时的高斯定律                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| $\nabla \cdot \vec{E} =\dfrac{\rho}{\varepsilon_{0}}$，反应电场为有源场$$\oint_{S} \vec{E} \cdot \mathrm{d}\vec{S} =\frac{1}{\varepsilon_{0}}\sum_{Vin}q$$ | $\nabla \cdot \vec{D} =\rho_{0}$，其中$\rho_{0}$为自由电荷密度$$\oint_{S}\vec{D} \cdot \mathrm{d}\vec{S} =\sum_{Vin}q_{0}$$ |

对于电介质，定义**电极化强度**：$\vec{P}=\dfrac{\sum \vec{p}}{\Delta V}$ 为单位体积电解质中电偶极距的矢量和。

| 电极化强度                                                                                     | 电位移矢量                                                                                                                                  |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **电极化率** $\chi_{e}=\varepsilon_{r}-1$，则对各向同性电介质$$\vec{P}=\chi_{e}\varepsilon_{0}\vec{E}$$ | **电位移矢量** $\vec{D} =\varepsilon_{0}\vec{E} +\vec{P}$，则对各向同性电介质$$\vec{D} =\varepsilon_{0}\varepsilon_{r}\vec{E} =\varepsilon \vec{E}$$ |

总结：

|          | 总电荷                                                                                                 | 自由电荷                                                                           | 极化电荷                                                                         |
| -------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| 积分形式     | $$\oint_{S}\vec{E} \cdot \mathrm{d}\vec{S} =\frac{1}{\varepsilon_{0}}\iiint_{V}\rho \ \mathrm{d}V$$ | $$\oint_{S}\vec{D} \cdot \mathrm{d}\vec{S} =\iiint_{V}\rho_{0} \ \mathrm{d}V$$ | $$-\oint_{S}\vec{P} \cdot \mathrm{d}\vec{S} =\iiint_{V}\rho' \ \mathrm{d}V$$ |
| 微分形式     | $$\nabla \cdot \vec{E} =\frac{\rho}{\varepsilon_{0}}$$                                              | $$\nabla \cdot \vec{D} =\rho_{0}$$                                             | $$-\nabla \cdot \vec{P} =\rho'$$                                             |
| 对各向同性电介质 | $$\sigma=\varepsilon_{0}(E_{2n}-E_{1n})$$                                                           | $$\sigma_{0}=D_{2n}-D_{1n}$$                                                   | $$\sigma'=-(P_{2n}-P_{1n})$$                                                 |
| 相关概念     | 电场强度$\vec{E}$（$\chi_{e}=\varepsilon_{r}-1$）                                                         | 电位移矢量$\vec{D}=\varepsilon_{0}\varepsilon_{r}\vec{E}$                           | 极化强度$\vec{P}=\chi_{e}\varepsilon_{0}\vec{E}$                                 |

#### （二）静电场环路定理

**静电场环路定理**：$\nabla \times \vec{E} =\vec{0}$，反应电场为无旋场
```math
\oint_{L}\vec{E} \cdot d\vec{l} =0
```
无论是否存在电介质，该定理形式都不变

### 3.4 电场能量

**电场能量密度** $\displaystyle w_{e}=\frac{1}{2}\vec{D}\cdot \vec{E}=\frac{1}{2}\varepsilon E^{2}$，

**总能量** $\displaystyle W_{e}=\iiint_{V}w_{e}dV=\iiint_{V} \frac{1}{2}\varepsilon E^{2}dV$，其中 $V$ 为电场空间体积

电容器中电场储存的能量 $\displaystyle W_{e}=A=\frac{Q}{2C}=\frac{1}{2}CU^{2}=\frac{1}{2}QU$

---
## 4 稳恒磁场

### 4.1 稳恒电流

电流强度$I=\dfrac{\mathrm{d}q }{\mathrm{d} t}$，电流密度$\vec{j}=\dfrac{\mathrm{d}I }{\mathrm{d} S_{\bot}}\hat{e_{n}}=nq \vec{v}_{e}$，两者满足$I=\displaystyle\int_{S}\vec{j}\cdot \mathrm{d}S$

电流连续性方程 $\displaystyle\oint_{S}\vec{j}\cdot \mathrm{d}\vec{S}=-\frac{\mathrm{d}q }{\mathrm{d} t}=-\frac{\mathrm{d} }{\mathrm{d} t}\iiint_{V}\rho_{e}\mathrm{d}V$,，微分形式为$\nabla \vec{j}+\dfrac{ \partial \rho_{e} }{ \partial t }=0$

### 4.2 毕奥-萨法尔定律

磁感应强度$B=\dfrac{{F}_{max}}{qv}$，满足$\vec{F}=q \vec{v}\times \vec{B}$

**毕奥-萨法尔定律**：电流元 $I\mathrm{d}\vec{l}$  产生的磁感应强度为 $\displaystyle\mathrm{d}\vec{B} =\frac{\mu_{0}I\mathrm{d}\vec{l} \times \vec{r} }{4\pi r^{3}}$，则载流导线$L$产生的磁感应强度为
```math
\vec{B}=\displaystyle\int_{l}\mathrm{d}\vec{B}=\int_{L}\frac{\mu_{0}I\mathrm{d}\vec{l} \times \vec{r} }{4\pi r^{3}}
```
- 真空磁导率$\mu_0=4\pi\times 10^{-7}T\cdot m\cdot A^{-1}$

```math
\nabla
```

#### （一）常见电流的磁场

载流直导线的磁场 $B=\dfrac{\mu_{0}I}{4\pi x}(\cos \alpha_{1}-\cos \alpha_{2})$，无限长直导线的磁场$B=\dfrac{\mu_{0}I}{2\pi x}$.

载流圆形线圈轴线上的磁场 $B=\dfrac{\mu_{0}}{2} \dfrac{R^{2}I}{(R^{2}+x^{2})^{3/2}}$，在圆心处时$x=0,\ B=\dfrac{\mu_{0}}{2R}$.

螺线管密绕在轴线上产生的磁场 $B=\dfrac{\mu_{0}nI}{2}(\cos \theta_{2}-\cos \theta_{1})$

低速运动电荷的电场 $\vec{B}=\dfrac{\mu_{0}}{4\pi} \dfrac{q \vec{v}\times \vec{r}}{r^{3}}$

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261210-100919.webp" alt="电磁学-1781683131386.webp" loading="lazy" /></figure>

|                                       长直螺线管内的磁场                                       |                                                                    环形螺线管内的磁场                                                                     |                                                                                     无限长载流圆柱导体内外的磁场                                                                                     |
| :-----------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
| $$\begin{matrix}\\ \\ \\\end{matrix}\begin{matrix}H=nI\\ \quad B=\mu nI\end{matrix}$$ | $$\begin{matrix}\\ \\ \\\end{matrix}\begin{matrix}H=\dfrac{NI}{2\pi r} \\ B=\dfrac{\mu NI}{2\pi r}\approx \dfrac{\mu NI}{l}=\mu nI\end{matrix}$$ | $$H=\begin{cases}\dfrac{Ir}{2\pi R^{2}},(r<R)\\ \dfrac{I}{2\pi r},(r>R) \end{cases}, \quad B=\begin{cases}\dfrac{\mu Ir}{2\pi R^{2}},(r<R)\\ \dfrac{\mu I}{2\pi r},(r>R) \end{cases}$$ |

#### （二）磁场中的作用力

磁场对电流的作用：**安培力** $\mathrm{d}\vec{F}=I\mathrm{d}\vec{l}\times \vec{B}$

磁场对运动电荷的作用：**洛伦兹力** $\vec{F}=q \vec{v} \times \vec{B}$ 对电荷不做功。

<figure class="obsidian-image obsidian-image--center" style="max-width: 300px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261210-100921.webp" alt="电磁学-1781653104905.webp" loading="lazy" /></figure>

```math
螺旋运动螺距：h=v_{//}T= \frac{2\pi mv \cos\theta}{qB}
```

#### （三）磁偶极子

磁偶极子为一段封闭回路电流。定义其磁距 $\vec{m}=I\vec{S}$，

磁偶极子产生的磁场分布

```math
\vec{B} =\frac{\mu_{0}}{4\pi r^{3}}\left[ \frac{3(\vec{m}  \cdot \vec{r} )\vec{r} }{r^{2}}-\vec{m}  \right]
```
- 在轴线上$\vec{B}=\dfrac{\mu_{0}}{2\pi}\dfrac{\vec{m}}{r^{3}}$，极远处$\vec{B}\approx \dfrac{\mu_{0}}{2\pi} \dfrac{\vec{m}}{x^{3}}$. 

点偶极子在均匀电场$\vec{B}$中受到的磁力矩
```math
\vec{M}=\vec{m}\times \vec{B}
```
### 4.3 静磁场基本定理

#### （一）磁场高斯定理

**磁通量** $\displaystyle\Phi_{m}=\int_{S} \vec{B}\cdot \mathrm{d}\vec{S}$，**磁场的高斯定理**$\nabla \cdot \vec{B}=0$：反应磁场的无源性
```math
\oint_{S}\vec{B} \cdot \mathrm{d}\vec{S} =0
```

#### （二）安培环路定理

**安培环路定理**：沿任意闭合曲线 $L$

| 真空中的安培环路定理                                                                                                      | 有磁介质时的安培环路定理                                                                                              |
| --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| $\nabla \times \vec{B} =\mu_{0}\vec{j}$，反应磁场为有旋场$$\oint_{L}\vec{B}\cdot \mathrm{d}\vec{l} =\mu_{0}\sum_{Sin}I$$ | $\nabla \times \vec{H} =j_{0}$，其中$j_{0}$为电流密度$$\oint_{L}\vec{H}\cdot \mathrm{d}\vec{l} =\sum_{Sin}I_{传}$$ |

对于磁介质，定义**磁化强度**：$\vec{M}=\dfrac{\sum \vec{m}}{\Delta V}$ 为单位体积分子磁距的矢量和。

相对磁导率$\mu_{r}=\dfrac{\mu}{\mu_{0}}$：顺磁质$\mu_{r}>1$，抗磁质$\mu_{r}<1$，铁磁质$\mu_{r}\gg1$.

| 电极化强度磁化率                                                            | 磁场强度                                                                                                           |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **磁化率** $\chi_{m}=\mu_{r}-1$ 则对各向同性磁介质$$\vec{M} =\chi_{m}\vec{H}$$ | **磁场强度** $\vec{H}=\dfrac{\vec{B}}{\mu_{0}}-\vec{M}$，则对各向同性磁介质$$\vec{B} =\mu_{0}\mu_{r}\vec{H} =\mu \vec{H}$$ |

### 4.4 磁场能量

**磁场能量密度** $\displaystyle w_{m}=\frac{1}{2}\vec{B}\cdot \vec{H}=\frac{B^{2}}{2\mu}=\frac{1}{2}\mu H^{2}$，

**总能量** $\displaystyle W_{m}=\iiint_{V}w_{m}dV=\iiint_{V} \frac{1}{2}\mu H^{2}dV=\iiint_{V} \frac{1}{2} \frac{B^{2}}{2\mu}dV$

自感能量：$W_{m}=\dfrac{1}{2}LI^{2}$

---

## 5 电磁感应

### 5.1 法拉第电磁感应定律

**法拉第电磁感应定理：** 通过回路所包围面积的磁通量发生变化时，回路中产生的感应电动势与磁通量对时间变化率的负值成正比，即
```math
\varepsilon=-\frac{\mathrm{d}\Phi  }{\mathrm{d} t} =-\frac{\mathrm{d} }{\mathrm{d} t} \iint_{S}\vec{B} \cdot \mathrm{d}\vec{S} =\underbrace{-\iint_{S}\frac{ \partial \vec{B}  }{ \partial t } \cdot \mathrm{d}\vec{S}}_{感生电动势}\  \ \underbrace{-\oint_{\delta S}(\vec{B} \times \vec{v}  )\cdot \mathrm{d}\vec{l} }_{动生电动势}
```
通过回路中任意截面感应电量为$\displaystyle q=\int_{t_{1}}^{t_{2}}I\mathrm{d}t=\frac{1}{R}\int_{\Phi_{1}}^{\Phi_{2}}\mathrm{d}\Phi=\frac{1}{R}(\Phi_{1}-\Phi_{2})$

**楞次定律**：闭合回路中，感应电流的方向总是使得它自身所产生的磁通量反抗引起感应电流的磁通量变化。

#### （一）动生电动势

**动生电动势**：对于（不闭合）电流导体$L$，电流元$I\mathrm{d}\vec{l}$在此刻速度为$\vec{v}$，则导体动生电动势为
```math
\varepsilon_{动}=\int_{L}(\vec{v}\times \vec{B})\cdot \mathrm{d}\vec{l}
```

常见动生电动势

- 导体垂直于磁场以$v$速度平动$\varepsilon=BLv$
- 导体一端固定，以$\omega$角速度旋转$\varepsilon=\dfrac{1}{2}B\omega^{2}l$

- 交流发电机$\begin{cases}\varepsilon=2BLv\sin \theta=2BLR\omega \sin \omega t \\\displaystyle\overline{\varepsilon}=\frac{\omega}{2T}\int_{0}^{2T}|\varepsilon|\mathrm{d}t=\sqrt{ 2 }BLR\omega=\frac{\sqrt{ 2 }}{2}\varepsilon_{max}\end{cases}$

#### （二）感生电动势

```math
变化的磁场\ \frac{ \partial \vec{B}  }{ \partial t }\implies 涡旋电场\ \vec{E} _{旋}\implies 感生电动势\ \varepsilon_{感}
```

涡旋电场与磁场变化率的关系：
```math
积分形式： \oint_{L}\vec{E} _{旋}\cdot \mathrm{d}\vec{l} =-\iint_{S}\frac{ \partial \vec{B}  }{ \partial t }\cdot \mathrm{d}\vec{S} ,\quad  \quad  微分形式：\nabla \times \vec{E} _{旋}=-\frac{ \partial \vec{B}  }{ \partial t }
```

**感生电动势：** 涡流电场提供了对电荷作用的非静电力，由此产生了感生电动势。

```math
\varepsilon_{感}=\iint_{S}\left( - \frac{ \partial \vec{B}  }{ \partial t } \right)\cdot \mathrm{d}\vec{S} =\oint_{L}\vec{E}_{旋}\cdot \mathrm{d}\vec{l} =\iint_{S}(\nabla \times \vec{E} _{旋})\cdot \mathrm{d}\vec{S}
```

### 5.2 电路中的LCR被动元件

#### （一）电阻（R）

电阻阻碍电流的流动，将电能转化为热能消耗掉。

欧姆定律$I=\dfrac{\varepsilon}{R}$。电阻$R=\displaystyle\int \frac{\rho \mathrm{d}l}{S}$，其中$\rho$为电阻率；电动势$\displaystyle\varepsilon=\frac{W}{q}=\oint_{L}\vec{E}_{k}\cdot \mathrm{d}\vec{l}$，非静电场强$\vec{E}_{k}=\dfrac{\vec{F}_{k}}{q}$

#### （二）电容（C）

电容通过极板间电场储存电荷$q$，电场的存在意味两极板间存在电压$V$

孤立导体的电容 $C=\dfrac{q}{V}$ ，两个导体组成的导体系称为**电容器**，其电容 $C=\displaystyle\frac{q}{\Delta V}=\frac{q}{V_{A}-V_{B}}$为产生单位电压所需要充入的电荷量。

| 平行板电容器                         | 球形电容器                                                 | 柱形电容器                                                   |
| ------------------------------ | ----------------------------------------------------- | ------------------------------------------------------- |
| $$C=\dfrac{\varepsilon S}{d}$$ | $$C=4\pi\varepsilon\dfrac{ R_{1}R_{2}}{R_{1}-R_{2}}$$ | $$C=\dfrac{2\pi\varepsilon L}{\ln ({R_{1}} /{R_{2}})}$$ |

电容器串联 $C=\dfrac{1}{\displaystyle\sum_{i} \frac{1}{C_{i}}}$，电容器并联 $C=\sum_{i}C_{i}$
#### （三）电感（L）

电感通过线圈磁场储存磁场能量，通常为螺线圈

理想螺线圈通过电流会在空间产生磁场。变化的电流导致变化的磁场。
- 变化的磁场会使得线圈本身的磁通量改变，会产生感生电动势，称为**自感现象**。
- 变化的磁场还会导致空间中其他螺线圈磁通量改变，产生感生电动势，称为**互感现象**。

> 线圈1产生的磁场在线圈2的磁通量 $\Phi_{21}=M_{21}I_{1}$，$M_{21}$ 是线圈1对线圈2的互感系数。
> 同理，$\Phi_{12}=M_{12}I_{2}$，可以证明 $M_{12}=M_{21}\triangleq M$。

| 自感                                                                    | 互感                                                                                                                                     |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **自感系数**：$L=\dfrac{\Phi}{I}$，理想螺线圈中 $L=\mu\dfrac{ N^{2}}{l}\pi R^{2}$ | **互感系数**：$M=\dfrac{\Phi_{21}}{I_{1}}=\dfrac{\Phi_{12}}{I_{2}}$<br>                                                                     |
| **自感电动势** $\varepsilon_{L}=-L\dfrac{\mathrm{d}I }{\mathrm{d} t}$      | **互感电动势** $\varepsilon_{21}=-M\dfrac{\mathrm{d}I_{1} }{\mathrm{d} t}, \quad\varepsilon_{12}=-M\dfrac{\mathrm{d}I_{2} }{\mathrm{d} t}$. |

一般地，有 $M=k\sqrt{ L_{1}L_{2} }$，其中$k\in(0,1]$ 为**耦合系数**。

电感串联时$\displaystyle L=\sum L_{i}$，并联时$\displaystyle\frac{1}{L}=\sum \frac{1}{L_{i}}$，$L_{i}$正负取决于其绕行方向

### 5.3 位移电流

电容充、放电时，极板间没有传导电流，但有变化的电场，且 $\mathrm dE$ 方向与外电路的电流同向。为了解决电流不连续的问题，我们人为引入**位移电流** $I_d$ 的概念，使得全电流 $I_{\text{全}}=I_{0}+I_d$.

```math
\vec{j} _{d}=\frac{ \partial \vec{D}  }{ \partial t },  \quad \quad I_{d}=\frac{\mathrm{d}\Phi_{e} }{\mathrm{d} t}=\iint_{S}\frac{ \partial \vec{D} }{ \partial t }\cdot \mathrm{d}\vec{S}​
```

> 位移电流和传导电流在产生磁场方面是等效的，但产生原因不同，且传到电流会产生焦耳热，位移电流不产生焦耳热。

**全电流定理**：该定律适用于非稳恒磁场的情况。
```math
\oint_{L}\vec{H} \cdot \mathrm{d}\vec{l} =\int_{S}\left( \vec{j} _{0}+\frac{ \partial \vec{D}  }{ \partial t } \right) \cdot \mathrm{d}\vec{S} =I全=I_0+I_{d}
```

### 5.4 麦克斯韦方程组

#### （一）真空中的麦克斯韦方程组

|                                                                           |                                                                                                                                                                                                                                                                    积分形式                                                                                                                                                                                                                                                                    |                                                                                                                                                                                                                                  微分形式                                                                                                                                                                                                                                   |
| :-----------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
| <br>**电场的高斯定理**<br><br>**法拉第电磁感应定律**<br><br>**磁场的高斯定理**<br><br>**安培环路定理** | $$\begin{cases}\displaystyle\oint_{S}\vec{E} \cdot d\vec{S} =\frac{1}{\varepsilon_{0}}\sum_{Sin}q_{0}=\frac{1}{\varepsilon_{0}}\iiint_{V} \rho _{0} dV \\\displaystyle\oint_{L}\vec{E} \cdot d\vec{l} =-\frac{\mathrm{d} \Phi }{\mathrm{d} t}=-\iint_{S}\frac{ \partial \vec{B}  }{ \partial t }\cdot d\vec{S} \\\displaystyle\oint_{S}\vec{B} \cdot d\vec{S} =0 \\\displaystyle\oint_{L}\vec{B} \cdot d\vec{l} =\mu_{0}I_{0}+\varepsilon_{0}\mu_{0}\iint_{S}\frac{ \partial \vec{E}  }{ \partial t }\cdot \mathrm{d}\vec{S} \end{cases}$$ | $$\begin{cases}\begin{matrix}\\\ \end{matrix}\displaystyle\nabla \cdot \vec{E} =\frac{\rho_{0}}{\varepsilon_{0}} \\\begin{matrix}\\\ \end{matrix}\displaystyle\nabla \times \vec{E} =-\frac{ \partial \vec{B}  }{ \partial t } \\\begin{matrix}\\\ \end{matrix}\displaystyle\nabla \cdot \vec{B} =0 \\\begin{matrix}\\\ \end{matrix}\displaystyle\nabla \times \vec{B} =\varepsilon_{0}\mu_{0}\frac{ \partial \vec{E}  }{ \partial t }+\mu_{0}\vec{j} _{0}\end{cases}$$ |
其中，$\vec{E}$ 为电场强度，$\vec{H}$ 为磁场强度，$\vec{j}_{0}$ 为传导电流密度，$\varepsilon_{0}$ 为真空磁导率，$\mu_{0}$ 为真空磁导率

#### （二）电介质中的麦克斯韦方程组

|                                                                               |                                                                                                                                                                                                                                         积分形式                                                                                                                                                                                                                                         |                                                                                                                                                                                                        微分形式                                                                                                                                                                                                        |
| :---------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
| <br>**电场的高斯定理**<br><br>**法拉第电磁感应定律**<br><br>**磁场的高斯定理**<br><br>**修正后的安培环路定理** | $$\begin{cases}\displaystyle\oint_{S}\vec{D} \cdot d\vec{S} =\sum_{Sin}q_{0}=\iiint_{V} \rho _{0} dV \\\displaystyle\oint_{L}\vec{E} \cdot d\vec{l} =-\frac{\mathrm{d} \Phi }{\mathrm{d} t}=-\iint_{S}\frac{ \partial \vec{B}  }{ \partial t }\cdot d\vec{S} \\\displaystyle\oint_{S}\vec{B} \cdot d\vec{S} =0 \\\displaystyle\oint_{L}\vec{H} \cdot d\vec{l} =I_{0}+I_{d}=\iint_{S}\left( \vec{j}_{0}+\frac{ \partial \vec{D}  }{ \partial t } \right)  \cdot d\vec{S}\end{cases}$$ | $$\begin{cases}\begin{matrix}\\\ \end{matrix}\displaystyle\nabla \cdot \vec{D} =\rho_{0} \\\begin{matrix}\\\ \end{matrix}\displaystyle\nabla \times \vec{E} =-\frac{ \partial \vec{B}  }{ \partial t } \\\begin{matrix}\\\ \end{matrix}\displaystyle\nabla \cdot \vec{B} =0 \\\begin{matrix}\\\ \end{matrix}\displaystyle\nabla \times \vec{H} =\frac{ \partial \vec{D}  }{ \partial t }+\vec{j} _{0}\end{cases}$$ |

#### （三）电磁介质的本构方程

对于各向同性均匀电磁介质，**有** $\vec{D}=\varepsilon \vec{E}$，$\vec{B}=\mu \vec{H}$，$\vec{j}_{0}=\gamma \vec{E}$（$\vec{j}_{0}$为传导电流密度，$\gamma$为电导率）

| 电位移矢量 $\vec{D}=\varepsilon \vec{E}$，$\vec{E}$ 为电场强度                              | 磁感应强度 $\vec{B}=\mu \vec{H}$，$\vec{H}$ 为磁场强度             |
| -------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 介电常数 $\varepsilon=\varepsilon_{0}\varepsilon_{r}$（$\varepsilon_{0}$ 为真空磁导率）      | 磁导率 $\mu=\mu_{0}\mu_{r}$（$\mu_{0}$ 为真空磁导率）              |
| 电极化率 $\chi_{e}=\varepsilon_{r}-1$，电极化强度 $\vec{P}=\chi_{e}\varepsilon_{0}\vec{E}$ | 磁化率 $\chi_{m}=\mu_{r}-1$，磁化强度 $\vec{M}=\chi_{m}\vec{H}$ |
| 则 $\vec{D}=\varepsilon_{0}\vec{E}+\vec{P}=\varepsilon \vec{E}$                   | 则 $\vec{B}=\mu_{0}(\vec{H}+\vec{M})=\mu \vec{H}$        |

其中$\vec{D}=\varepsilon_{0}\vec{E}+\vec{P}$、$\vec{B}=\mu_{0}(\vec{H}+\vec{M})$是电磁介质中普适成立的关系

### 5.5 电磁场的物质性

电场能量密度 $w_{e}=\dfrac{1}{2}\vec{D}\cdot \vec{E}$，磁场能量密度 $w_{m}=\dfrac{1}{2}\vec{B}\cdot \vec{H}$，则电磁场能量密度为
```math
w=w_{e}+w_{m}=\frac{1}{2}(\vec{D} \cdot \vec{E} +\vec{B} \cdot  \vec{H} )=\frac{1}{2}(\varepsilon \vec{E} ^{2}+\mu \vec{H} ^{2})
```

依据相对论，电磁场由其具有能量，也具有相对论质量。电磁场的质量密度

```math
m=\frac{w}{c^{2}}=\frac{1}{2c^{2}}(\vec{D} \cdot \vec{E} +\vec{B} \cdot  \vec{H} )=\frac{1}{2c^{2}}(\varepsilon \vec{E} ^{2}+\mu \vec{H} ^{2})
```

电磁场的相对论动量密度

```math
p=\frac{w}{c}=\frac{1}{2c}(\vec{D} \cdot \vec{E} +\vec{B} \cdot  \vec{H} )=\frac{1}{2c}(\varepsilon \vec{E} ^{2}+\mu \vec{H} ^{2})
```
