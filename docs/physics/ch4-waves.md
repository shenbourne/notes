---
title: "「大学物理」Chapter 4 振动与波"
---

# 「大学物理」Chapter 4 振动与波

## 8 机械振动

### 8.1 简谐振动的描述

#### （一）简谐运动的方程

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 240px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261117-153227.png" alt="image.png" loading="lazy" /></figure>

**简谐振动**：离开平衡位置的位移 $x$ 按照余弦规律随时间变化

```math
x=A\cos (\omega t+\varphi)
```

其中，振幅 $A$，初相位 $\varphi$， 角频率 $\omega$，周期 $T=\dfrac{2\pi}{\omega}$，频率 $\nu =\dfrac{1}{T}$.

对时间求导可以得到简谐运动的速度和加速度

```math
v=\dot{x} =-A\omega \sin (\omega t+\varphi) , \quad a=\dot{v} =-A\omega^{2}\cos (\omega t+\varphi)=-\omega^{2}x
```

可见得，$a=\ddot{x}\propto -x$，这是简谐振动的运动学特征.

**简谐振动的判定**：想要判定一个运动是简谐运动，有以下三种等价方法：

- 受力特征：回复力与位移成正比且反向，即 $F=-kx$

- 振动方程：$\ddot{x}+\omega^{2}x=0$（即 $a=-\omega^{2}x$）

- 能量特征：总能量恒定不变，且势能 $\displaystyle E_{p}=\frac{1}{2}kx^{2}$

#### （二）简谐振动的能量

**简谐运动动力学**：合外力与位移成正比且反向

```math
F=-kx, \ a=-\omega^{2}x  \quad  \implies  \quad \omega=\sqrt{ \frac{k}{m} },\ T=2\pi \sqrt{ \frac{m}{k} }
```

**简谐振动的能量**：系统机械能守恒，只存在动能 $E_{k}$ 和势能的转化 $E_{p}$

动能：
```math
\displaystyle E_{k}=\frac{1}{2}mv^{2}=\frac{1}{2}mA^{2}\omega^{2}\sin^{2}(\omega t+\varphi)
```
势能：
```math
\displaystyle E_{p}=\frac{1}{2}kx^{2}=\frac{1}{2}kA^{2}\cos^{2}(\omega t+\varphi)
```

结合 $\omega=\sqrt{ k/m }$，可以得到总能量

```math
E=E_{k}+E_{p}=\frac{1}{2}kA^{2}=\frac{1}{2}m\omega^{2}A^{2}
```

在平衡位置，动能最大而势能为零；在位移最大处，势能最大而动能为零.

<figure class="obsidian-image obsidian-image--center" style="max-width: 600px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261117-222224.png" alt="image.png" loading="lazy" /></figure>

一个周期内动能与势能的平均值

```math
\overline{E_{k}}=\overline{E_{p}}=\frac{1}{2E}
```

#### （三）简谐振动的旋转矢量法

**旋转矢量法**：可以用定速旋转的矢量表示振动.  对于定速圆周运动的质点，位移 $x$ 的分量就是简谐运动，速度、加速度的 $x$ 分量也与简谐振动相同. 

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261117-214214.png" alt="image.png" loading="lazy" /></figure>

平衡位置的相位为 $\pm \dfrac{\pi}{2}$，最大位移的相位是 $0$ 或 $\pi$.

### 8.2 简谐运动的合成

#### （一）同向同频率振动合成

若两个振动的频率相同，则相位差 $\Delta\varphi=\varphi_{2}-\varphi_{1}$ 不变。对如下两个振动

<figure class="obsidian-image obsidian-image--wrap-right obsidian-image--gap-0" style="--image-wrap-width: 305px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261117-225552.png" alt="image.png" loading="lazy" /></figure>

```math
\begin{cases}
x_{1}=A_{1}\cos (\omega t+\varphi_{1}) \\
x_{2}=A_{2}\cos (\omega t+\varphi_{2})
\end{cases}
```

合成为一个频率为 $\omega$ ​的简谐振动：

```math
x=A\cos (\omega t+\varphi)
```

借助旋转矢量法来计算 $A$ 和 $\varphi$：

```math
A=\sqrt{ A_{1}^{2}+A_{2}^{2}+2A_{1}A_{2}\cos (\varphi_{2}-\varphi_{1}) }, \quad 
\tan \varphi=\displaystyle\frac{A_{1}\sin \varphi_{1}+A_{2}\sin \varphi_{2}}{A_{1}\cos \varphi_{1}+A_{2}\cos \varphi_{2}}
```

特殊的，若
- 两个振动同向，当 $\Delta \varphi=0\ (or \ 2k\pi)$，则振幅加强 $A=A_{1}+A_{2}$；
- 两个振动反向，当 $\Delta\varphi=\pi\ (or\ (2k+1)\pi)$，则振幅减弱 $A=|A_{1}-A_{2}|$.

#### （二）同向相近频率振动合成-拍现象

**拍**：若两个振动的频率较为接近，仅略有差异时，合振动的振幅出现周期性变化的现象.

<figure class="obsidian-image obsidian-image--center" style="max-width: 574px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261118-010333.png" alt="image.png" loading="lazy" /></figure>

对于频率较大而频率之差较小（$|\omega_{2}-\omega_{1}|\ll \omega_{1} \approx\omega_{2}$）的如下两个简谐振动

```math
\begin{cases}
x_{1}=A_{1}\cos (\omega_{1}t+\varphi_{1}) \\
x_{2}=A_{2}\cos (\omega_{2}t+\varphi_{2})
\end{cases}
```

根据运动叠加原理，合运动的位移大小为

```math
x=x_{1}+x_{2}=A_{1}\cos (\omega_{1}t+\varphi_{1}) +A_{2}\cos (\omega_{2}t+\varphi_{2})
```

为方便计算，取 $A_{1}=A_{2}=A$，$\varphi_{1}=\varphi_{2}=\varphi$，则上式可简化成

```math
x=2A\cos \left( \frac{\omega_{2}-\omega_{1}}{2}t \right)\cos \left( \frac{\omega_{2}+\omega_{1}}{2} t+\varphi\right)
```

由于 $|\omega_{2}-\omega_{1}|\ll(\omega_{2}+\omega_{1})/2$，因而式中第一项因子随时间仅缓慢变化，远慢于第二项因子随时间的变化速度.

较短时间内，合运动可看作角频率为 $\displaystyle \frac{\omega_{2}+\omega_{1}}{2}\approx \omega_{2}\approx \omega_{1}$ 、振幅为 $\displaystyle\left| 2A\cos \frac{\omega_{2}-\omega_{1}}{2}t \right|$ 的简谐振动.  

而将时间尺度放大，又能看到合振动的周期按周期性变化，变化周期 $\displaystyle\tau=\frac{2\pi}{|\omega_{2}-\omega_{1}|}$

**拍频**：振幅变化的频率即为拍频

```math
\nu_{拍}=\frac{1}{\tau}=\frac{|w_{2}-w_{1}|}{2\pi}=|\nu_{2}-\nu_{1}|
```

#### （三）相互垂直的简谐振动合成

**李萨如图**：若质点在 $x,y$ 方向的运动都是简谐运动，且频率是简单的整数比（$1:1,\ 2:1,\ 3:1\text{和}3:2$），则质点的和运动的轨迹是一个闭合曲线，称为**李萨如图形**.

<figure class="obsidian-image obsidian-image--center"><img src="https://github.com/shenbourne/Image-Hosting-Service/blob/main/note/20261118-123446.png?raw=true" alt="image.png" loading="lazy" /></figure>

沿着闭合曲线，沿 $x,y$ 方向振动的频率之比，等于与 $y,x$ 轴交点个数之比。若存在图形自身交点也是与  $y,x$ 轴交点的情况，则算两次。

```math
\omega _{x}:\omega_{y}=n_{y}:n_{x}
```

### 8.3 阻尼振动

设自振频率 $\omega_{0}$ 的系统在振动过程中，额外受到**阻力系数**为 $\gamma$ 的阻力 $f=-\gamma v$.

物体 $m$ 在回复力 $F=-kx$ 和阻力 $f=-\gamma v$ 作用下阻尼振动，列出此时的运动方程

```math
m\ddot{x}=-kx-\gamma \dot{x} \quad  \implies  \quad \ddot{x}+2\delta \dot{x}+\omega_{0}^{2}x=0
```
其中，振子固有角频率 $\displaystyle \omega_{0}=\sqrt{ \frac{k}{m} }$，**阻尼系数** $\displaystyle \delta=\frac{\gamma}{2m}$.

- 若 $\delta>\omega_{0}$，称为**过阻尼**，物体缓慢回到平衡位置.  此时运动方程通解为
  ```math
  x=C_{1}e^{\big( -\delta+\sqrt{ \delta^{2}-\omega_{0}^{2} } \big) t}+C_{2}e^{\big(-\delta-\sqrt{ \delta^{2}-\omega_{0}^{2} }\big)t}
  ```
- 若 $\delta=\omega_{0}$，称为**临界阻尼**，物体刚好平滑的回到平衡位置. 此时运动方程通解为
  ```math
  x=(C_{1}+C_{2}t)e^{-\delta t}
  ```
- 若 $\delta<\omega_{0}$，称为**欠阻尼**，物体做振幅逐渐减小的准周期运动. 此时运动方程通解为
  ```math
  x=A_{0}e^{-\delta t}\cos (\omega't+\varphi'), \quad \text{其中}\ \omega'=\sqrt{ \omega_{0}^{2}-\delta^{2} }=\sqrt{ \frac{k}{m}-\frac{\gamma^{2}}{4m^{2}} }
  ```
	- 在阻尼的作用下，振动周期变长 $T'=\dfrac{2\pi}{\omega'}=\dfrac{2\pi}{\sqrt{ \omega_{0}^{2}-\delta^{2} }}$；
	  
	- 振幅和能量逐渐减小 $\displaystyle A=A_{0}e^{-\delta t},\ E=E_{0}e^{-2\delta t}$；
	  
	- 振幅减小到 $\displaystyle \frac{1}{e}A_{0}$ 的时间称为时间常量（鸣响时间）$\tau=\dfrac{1}{2\delta}$ ；
	  
	- 鸣响时间内振动次数的 $2\pi$ 倍称为品质次数（$Q$ 值）$Q=2\pi\dfrac{ \tau}{T}=\omega'\tau=\dfrac{1}{2\delta}\sqrt{ \omega_{0}^{2}-\delta^{2} }$.

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261118-135114.png" alt="image.png" loading="lazy" /></figure>

### 8.4 受迫振动

在周期性驱动力的作用下，系统振动的频率趋近于驱动力的频率，而非自振频率.  同时，系统的振幅与相位也与初始条件无关，而取决于振子的性质、阻尼的大小与驱动力的特征.

设驱动力具有该形式 $F=F_{0}\cos \omega_{d}t$，其中 $F_{0},\ \omega_{d}$ 分别为驱动力的幅值和角频率.

物体 $m$ 在回复力 $F=-kx$ 、阻力 $f=-\gamma v$ 和驱动力 $F=F_{0}\cos \omega_{d}t$ 作用下**受迫振动**，其运动方程为

```math
m\ddot{x}=-kx-\gamma \dot{x}+F_{0}\cos \omega_{d}t \quad  \implies  \quad \ddot{x}+2\delta \dot{x}+\omega_{0}^{2}x=\frac{F_{0}}{m}\cos \omega_{d}t
```

其中，振子固有角频率 $\displaystyle \omega_{0}=\sqrt{ \frac{k}{m} }$，阻尼系数 $\displaystyle \delta=\frac{\gamma}{2m}$.  在 $\delta<\omega_{0}$ 时，方程具有通解

```math
x=A_{0}e^{-\delta t}\cos \left( \sqrt{ \omega_{0}^{2}-\delta^{2} }\ t+\varphi' \right)+A\cos (\omega _{d}t+\varphi)
```
此时合运动可拆解为一个阻尼振动和一个简谐振动，阻尼振动随时间振动逐渐减弱直至忽略不计，因此我们只考虑后者，其振动表达式为

```math
x=A\cos (\omega _{d}t+\varphi)
```

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261118-161931.png" alt="image.png" loading="lazy" /></figure>

计算可得

```math
A=\frac{F_{0}}{m\sqrt{ (\omega_{0}^{2}-\omega_{d}^{2})^{2}+4\delta^{2} \omega_{d}^{2}}}, \quad \tan \varphi=-\frac{2\delta \omega_{d}}{\omega_{0}^{2}-\omega_{d}^{2}}
```

稳态时，外力做功恰好补偿因阻尼而消耗的振动，物体维持等幅振动.  此时振动物体速度为

```math
v=\dot{x}=-v_{m}\sin  \left( \omega_{d}t+\varphi \right) , \quad v_{m}=\frac{\omega_{d}F_{0}}{m\sqrt{ (\omega_{0}^{2}-\omega_{d}^{2})^{2}+4\delta^{2} \omega_{d}^{2}}}
```

#### （一）共振现象

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261118-174414.png" alt="image.png" loading="lazy" /></figure>

**位移共振**：当驱动力的角频率达到某特定值时，位移振幅 $A$ 达到最大值，称为**位移共振**现象.  将振幅 $A$ 对 $\omega_{d}$ 求导数可以轻松得到位移共振角频率：

```math
\frac{ \mathrm{d} A }{ \mathrm{d} \omega_{d} }\bigg|_{\omega_{d}=\omega_{共振}}=0 \quad\implies  \quad\omega_{共振}=\sqrt{ \omega_{0}^{2}-2\delta^{2} }
```

**速度共振**：当驱动力的角频率达到某特定值时，最大速度 $v_{m}$ 达到最大值，称为**速度共振**现象.  将振幅 $v_{m}$ 对 $\omega_{d}$ 求导数可以轻松得到速度共振角频率：

```math
\frac{ \mathrm{d} v_{m} }{ \mathrm{d} \omega_{d} }\bigg|_{\omega_{d}=\omega_{共振}}=0 \quad\implies  \quad\omega_{共振}=\omega_{0}
```

在阻尼很小的情况下，位移共振和速度共振可以不做区分，笼统的称 “驱动力的频率与自振频率越接近，振幅越大.  当二者相等时，振幅都达到最大值，称为共振现象. ”

### 8.5 实例-机械振动模型

#### （一）弹簧振子

簧振子的 $A$，$\varphi$ 由初始条件确定，但角频率和周期只由系统本身决定。 弹簧振子的回复力是弹簧的弹力，满足 $F = −kx$，所以是简谐振动.

若弹簧振子竖直放置，以平衡位置为基准，重力势能与弹性势能之和仍为 $\dfrac{1}{2}kx^{2}$

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 240px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261117-220123.png" alt="image.png" loading="lazy" /></figure>

```math
\omega=\sqrt{ \frac{k}{m} }, \quad T=2\pi \sqrt{ \frac{m}{k} }
```

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 200px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261117-223459.png" alt="image.png" loading="lazy" /></figure>

#### （二）单摆

在摆角较小（$\theta<5°$）时，单摆的恢复力 $F=-mg\sin \theta\approx -mg\theta$，列出动力学方程

```math
ml\ddot{\theta}=-mg\theta  \quad  \implies  \quad \omega=\sqrt{ \frac{g}{l} },\ T=2\pi \sqrt{ \frac{l}{g} }
```

- 最大摆角对应最大位移，相位为 $0$ 和 $\pi$；
- 摆角为 $0$ 对应平衡位置，相位为 $\pm \dfrac{\pi}{2}$.

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 240px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261118-002537.png" alt="image.png" loading="lazy" /></figure>

#### （三）复摆

绕不过质心的水平固定轴转动的刚体，称为复摆.  在摆角很小时，回复力矩 $M=-mgl\sin \theta \propto -mgl\theta$，其中 $l$ 为知心到转轴的距离，列出动力学方程

```math
I\ddot{\theta}=-mgl\theta  \quad \implies  \quad \omega=\sqrt{ \frac{mgl}{I} },\ T=2\pi \sqrt{ \frac{I}{mgl} }
```

### 8.6 实例- $LC$ 振荡电路

#### （一）无阻尼自由振荡

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 214px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261119-082223.png" alt="image.png" loading="lazy" /></figure>

图示电路（**振荡电路**）在充电后，电路中电流和电压会产生周期性变化（**电磁振荡**），下面先研究**无阻尼自由振荡**：

$\displaystyle U_{L}=L\dot{i}=L\ddot{ q}$，$\displaystyle U_{C}=\frac{q}{C}$，结合 $U_{L}+U_{C}=0$ 可得

```math
\ddot{q}=-\frac{1}{LC}q  \quad \implies  \quad \ddot{q}=-\omega^{2}q\quad \implies  \quad q=Q_{0}\cos (\omega t+\varphi)
```

其中，电荷量振幅 $Q_{0}$ 和振荡初相位 $\varphi$ 由初始条件决定，振荡角频率 $\displaystyle \omega=\sqrt{ \frac{1}{LC} }$.  其频率和周期分别为

```math
\nu=\frac{\omega}{2\pi}=\frac{1}{2\pi \sqrt{ LC }},  \quad  T=2\pi \sqrt{ LC }
```

对时间 $t$ 求导可以得到电流

```math
i=\dot{q}=-\omega Q_{0}\sin (\omega t+\varphi)\triangleq-I_{0}\sin (\omega t+\varphi)=I_{0}\cos \left( \omega t+\varphi+\frac{\pi}{2} \right)
```

其中，电流振幅 $I_{0}=\omega Q_{0}$.

<figure class="obsidian-image obsidian-image--center" style="max-width: 590px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261119-084317.png" alt="image.png" loading="lazy" /></figure>

$LC$ **振荡电路中的能量**：包含电场能量 $W_{e}$ 和磁场能量 $W_{m}$

```math
W_{e}=\frac{1}{2} \frac{q^{2}}{C}=\frac{Q_{0}^{2}}{2C}\cos ^{2}(\omega t+\varphi),  \quad W_{m}=\frac{1}{2}Li^{2}=\frac{L\omega^{2}Q_{0}^{2}}{2}\sin ^{2}(\omega t+\varphi)
```

结合 $\displaystyle\omega^{2}=\frac{1}{LC}$，可以得到总能量 $W=W_{e}+W_{m}=L\omega^{2}\dfrac{Q_{0}^{2}}{2}=\dfrac{Q_{0}^{2}}{2C}$

#### （二）受迫振荡-电共振

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 238px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261119-084452.png" alt="image.png" loading="lazy" /></figure>

电阻可视为阻尼，电源可视为周期性的驱动力，使其产生受迫共振：

$\varepsilon=\varepsilon_{0}\cos \omega_{d}t$，$U_{R}=iR=\dot{q}R$， $\displaystyle U_{L}=L\dot{i}=L\ddot{ q}$，$\displaystyle U_{C}=\frac{q}{C}$，

结合 $\varepsilon=U_{R}+U_{L}+U_{C}$ 可得

```math
L\ddot{q}+R\dot{q}+\frac{q}{C}=\varepsilon_{0}\cos \omega_{d}t
```
在稳定状态下其通解为

```math
q=Q_{0}\cos (\omega_{d}t+\varphi)  \quad \implies  \quad i=I_{0}\cos (\omega_{d}t+\varphi')
```

其中 

```math
I_{0}=\omega_{d}Q_{0}=\frac{\varepsilon_{0}}{\sqrt{ R^{2}+\left( \omega_{d}L-\dfrac{1}{\omega _{d}C} \right)^{2}  }},  \quad \tan \varphi'=\tan \left( \varphi+\frac{\pi}{2} \right)=\dfrac{\dfrac{1}{\omega _{d}C}-\omega _{d}L}{R}
```

不难发现，当电路满足条件 $\omega_{d}L=\dfrac{1}{\omega_{d}C}$ 时，电流振幅达到最大.  此时 $\omega_{d}=\sqrt{ \dfrac{1}{LC} }$，$\varphi'=0$.

#### （三）电力类比

|                              机械振动                              |                                          电磁振荡                                           |
| :------------------------------------------------------------: | :-------------------------------------------------------------------------------------: |
|                         位移 $x$，速度 $v$                          |                                      电荷 $q$，电流 $i$                                      |
|                 质量 $m$，劲度系数 $k$，阻力系数 $\gamma$                  |                                电感 $L$，电容倒数 $1 /C$，电阻 $R$                                |
|                            驱动力 $F$                             |                                    电动势 $\varepsilon$                                    |
| 弹性势能 $\dfrac{1}{2}kx^{2}$，动能 $\displaystyle \frac{1}{2}mv^{2}$ | 电场能量 $\displaystyle \frac{1}{2} \frac{q^{2}}{C}$，磁场能量 $\displaystyle \frac{1}{2}Li^{2}$ |

## 9 机械波

### 9.1 机械波的描述

#### （一）机械波的物理量

- 波动是振动状态的传播，机械振动在介质中的传播称为**机械波**.
	- 振动是振动状态的传播，而不是介质本身的传播.

- 机械波的产生要求有做机械振动的物体（**波源**），还要有连续的介质.

- 振动方向与传播方向垂直的称为**横波**，平行的称为**纵波**.

谐振动的传播称为简谐波，是最简单的波.  简谐波特征量之间的关系有

```math
u=\frac{\lambda}{T}=\lambda \nu
```
其中，

- 波速 $u$：振动状态的传播速度，由介质决定；
- 周期 $T$：任意质元简谐振动的周期，也是一个完整波通过某点所需时间；
- 频率 $\nu$：是周期的倒数；
- 波长 $\lambda$：相邻同相质元（相位差为 2π）的距离.

两个特征量相同的波之间相位差、距离差、时间差具有如下比例关系

```math
\frac{\Delta\varphi}{2\pi}=\frac{\Delta x}{\lambda}=\frac{\Delta t}{T}
```

 #### 平面波的波函数

**波函数** $f(\boldsymbol{r},t)$ 描述位置 $\boldsymbol{r}$ 处质元 $t$ 时刻的振动位移，对于其一维形式 $f(x,t)$，有

```math
y=f(x,t)=A\cos (\omega t+\varphi_{0}\mp kx)
```

其中，角波数 $\displaystyle k=\frac{2\pi}{\lambda}$.  若波正向传播，则 ∓ 符号应取负号；反之取正号.

**波函数的求解**：
- 先求出任意一点（例如 $x_{0}$ 处）的振动函数为 $y=A\cos(\omega t+\varphi)$ 
- 出角波数 $y=\dfrac{2\pi}{\lambda}$ ，并判断波的传播方向
- 利用角波数进行调整，得到波函数 $y=A\cos (\omega t+\varphi_{0}\mp kx)$

**波形图**

波函数同时表达了 $y$ 与 $x, t$ 的关系：
- 若固定某一个位置 $x$，则波函数表达了该位置质元振动的位移 $y$ 与时间 $t$ 的关系，可画出振动图像
- 若固定某一个时刻 $t$，则波函数表达了该时刻各质元的振动位移 $y$，可画出波形图

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261119-132450.png" alt="image.png" loading="lazy" /></figure>

在波形图上，可用“微平移”的方法判断波的传播方向

**波函数的其他形式**

利用 $\omega=\dfrac{2\pi}{T}=2\pi \nu$，$uT=\lambda$ k可以得到

```math
\begin{align}
y  \quad & =A\cos (\omega t+\varphi_{0}\mp kx)  & =A\cos \left[ 2\pi\left( \frac{t}{T}\mp \frac{x}{\lambda} \right)+\varphi_{0} \right]  \\
 & =A\cos \left( \omega t+\varphi_{0}\mp \frac{2\pi x}{\lambda} \right)  & = A\cos \left[ 2\pi \left( \nu t\mp \frac{x}{\lambda} \right) +\varphi_{0} \right] 
\end{align}
```

波函数的复数形式

```math
\widetilde{y}=Ae^{i\left[ \omega(t\mp x/u)+\varphi_{0} \right] }=\widetilde{A}e^{i\rho \omega(t\mp k/u)}
```
其中，$\widetilde{A} =Ae^{i\varphi_{0}}$ 称为复振幅.

#### （二）平面波的波动方程

将 $y=f(x,t)=A\cos \left[ \omega\left( t\mp \dfrac{x}{u} \right) +\varphi_{0}\right]$ 分别对 $t$ 和 $x$ 求二阶偏导数，得到

```math
\frac{ \partial ^{2}y }{ \partial t^{2} }=-A\omega^{2}\cos \left[ \omega \left( t\mp \frac{x}{u} \right)+\varphi_{0} \right] ,  \quad \frac{ \partial ^{2}y }{ \partial x^{2} }=-A\frac{\omega^{2}}{u^{2}}\cos \left[ \omega \left( t\mp \frac{x}{u} \right)+\varphi_{0} \right]
```

比较上式，可得平面波的波动方程 

```math
\frac{ \partial ^{2}y }{ \partial x^{2} }=\frac{1}{u^{2}}\frac{ \partial ^{2}y }{ \partial t^{2} }
```

### 9.2 机械波的能量

对于质元 $\mathrm{d}m=\rho \mathrm{d}V$，波函数为 $\displaystyle\xi=A\cos \left[ \omega\left( t-\frac{x}{u} \right)+\varphi_{0} \right]$ ，对时间 $t$ 求导可以得到速度

```math
v=\frac{ \mathrm{d} \xi }{ \mathrm{d} t }=-A\omega \sin \left[ \omega\left( t-\frac{x}{u} \right)+\varphi_{0} \right]
```

则动能和势能为

```math
\mathrm{d}E_{p}=\mathrm{d}E_{k}=\frac{1}{2}(\mathrm{d}m)v^{2}=\frac{1}{2}(\rho \mathrm{d}V)A^{2}\omega^{2}\sin ^{2} \left[ \omega\left( t-\frac{x}{u} \right)+\varphi_{0} \right]
```
总能量为 

```math
\mathrm{d}E=\mathrm{d}E_{p}+\mathrm{d}E_{k}=(\rho\mathrm{d}V)A^{2}\omega^{2}\sin ^{2} \left[ \omega\left( t-\frac{x}{u} \right)+\varphi_{0} \right]
```
#### （一）波的能量密度

能量可以随着波动而传播，在简谐波中，每一质元的动能和势能同时变化，且任意时刻都相等。 

- 在平衡位置，动能、势能都达到最大值
- 在波峰、波谷，动能、势能都为零

介质单位体积内的能量称为波的能量密度 $w$，若介质的密度为 $\rho$，则波的**能量密度**

```math
w=\rho \omega^{2}A^{2}\sin ^{2}\left[ \omega\left( t-\frac{x}{u} \right)+\varphi_{0} \right]
```

在一个周期内，由于 $\displaystyle \frac{1}{T}\int_{0}^{T}\sin^{2}\omega t\mathrm{d}t=\frac{1}{2}$，故**平均能量密度**为

```math
\overline{w}=\frac{1}{2}\rho A^{2}\omega^{2}
```

#### （二）波的能流密度

单位时间通过面积 $S$ 的能量，即体积 $uS$ 中蕴含的能量称为**能流**.  通过垂直于波传播方向上单位面积的平均能流，称为**平均能流密度**，或**波的强度**

```math
I=\overline{w}u=\frac{1}{2}\rho u\omega^{2}A^{2}=\frac{1}{2}Z\omega^{2}A^{2} \quad  (W/m^{2})
```

其中，特性阻抗 $Z=\rho u$ 是表征介质特性的一个常量.  

#### （三）平面波和球面波的振幅

对于机械波，取两个垂直于波传播方向的曲面面 $S_{1}$ 和 $S_{2}$，设机械波在这两个曲面的振幅分别为 $A_{1}$ 和 $A_{2}$，则通过两平面的平均能流分别为

```math
\overline{P}_{1}=\overline{w}_{1}u\cdot S_{1}=\frac{1}{2}\rho A_{1}^{2}\omega^{2}uS_{1},  \quad  \overline{P}_{2}=\overline{w}_{2}u\cdot S_{2}=\frac{1}{2}\rho A_{2}^{2}\omega^{2}uS_{2}
```

可见，$\displaystyle \frac{A_{1}}{A_{2}}=\sqrt{ \frac{S_{1}}{S_{2}} }$.  下面对平面波和球面波两个特殊情况进行讨论：

- 对于平面波的情况，由于 $S_{1}=S_{2}$，故 $A_{1}=A_{2}$，即波传播过程中振幅恒定不变，因此平面波的表达式为
  ```math
  y=A\cos \left[ \omega\left( t-\frac{x}{u} \right)+\varphi_{0} \right]
  ```

- 对于球面波的情况，由于 $\displaystyle \frac{S_{1}}{S_{2}}=\frac{4\pi r_{1}^{2}}{4\pi r_{2}^{2}}=\frac{r_{1}^{2}}{r_{2}^{2}}$，故 $\displaystyle \frac{A_{1}}{A_{2}}=\frac{r_{1}}{r_{2}}$，即波的振幅和离开波源的距离成反比，因此若波在离波源 $r_{0}$ 处的振幅为 $A_{0}$，则球面波的表达式为
  ```math
  \xi=\frac{A_{0}r_{0}}{r}\cos \left[ \omega\left( t-\frac{r}{u} \right)+\varphi_{0} \right]
  ```
### 9.3 波的干涉

满足相干条件的波在传播空间相遇叠加时，在叠加区域产生稳定的振动加强和减弱的分布叫**波的干涉**。

相干条件：1. 频率相同；2. 振动方向相同；3. 相位差恒定（或相位相同）.

#### （一）干涉的合振动

设两相干波源 $S_{1}$ 和 $S_{2}$ 发出的波在空间某点 $P$ 相遇，两列波在该点引起的振动分别为

```math
\begin{cases}
y_{1}=A_{1}\cos \left( \omega t+\varphi_{1}-\dfrac{2\pi r_{1}}{\lambda} \right) \\
y_{2}=A_{2}\cos \left( \omega t+\varphi_{2}-\dfrac{2\pi r_{2}}{\lambda} \right)
\end{cases}
```

合振动表示为

```math
y=y_{1}+y_{2}=A\cos (\omega t+{\varphi})
```
其中，

```math
A=\sqrt{ A_{1}^{2}+A_{2}^{2}+2A_{1}A_{2}\cos \left(\varphi_{2}-\varphi_{1}-2\pi\frac{r_{2}-r_{1}}{\lambda} \right) }
```
```math
\tan \varphi=\frac{A_{1}\sin \left( \varphi_{1}-2\pi\dfrac{ r_{1}}{\lambda} \right)+A_{2}\sin \left( \varphi_{2}-2\pi  \dfrac{r_{2}}{\lambda} \right)}{A_{1}\cos  \left( \varphi_{1}-2\pi\dfrac{ r_{1}}{\lambda} \right)+A_{2}\cos \left( \varphi_{2}-2\pi  \dfrac{r_{2}}{\lambda} \right)}
```

| 相位差                                                                                                                        | 波程差                                                                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 两列相干波在空间任一点的**相位差** $$\Delta\varphi=\varphi_{2}-\varphi_{1}-2\pi  \frac{r_{2}-r_{1}}{\lambda }$$                           | 当两列相干波同相 $\varphi_{1}=\varphi_{2}$ 时，定义**波程差** $$\delta=r_{2}-r_{1}$$                                                                     |
| 若 $\Delta\varphi=2k\pi$，则振幅加强 $$A=A_{max}=A_{1}+A_{2}$$<br>若 $\Delta\varphi=(2k+1)\pi$，则振幅减弱 $$A=A_{min}=\|A_{1}-A_{2}\|$$ | 若 $\delta=k\lambda$，则振幅加强 $$A=A_{max}=A_{1}+A_{2}$$<br>若 $\delta=\left( k+\frac{1}{2} \right)\lambda$，则振幅减弱 $$A=A_{min}=\|A_{1}-A_{2}\|$$ |

在该点的**波强**：由于波强 $I\propto A^{2}$，故可以得到叠加后波的强度为

```math
I=I_{1}^{2}+I_{2}^{2}+2\sqrt{ I_{1}I_{2} }\cos \Delta\varphi
```

特殊的，当 $I_{1}=I_{2}$ 时，叠加后波的强度为

```math
I=2I_{1}(1+\cos \Delta\varphi)=4I_{1}\cos ^{2}\frac{\Delta\varphi}{2}
```

<figure class="obsidian-image obsidian-image--center" style="max-width: 497px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261119-165653.png" alt="image.png" loading="lazy" /></figure>

#### （二）驻波

两列相干的行波沿相反方向传播而叠加时，就形成**驻波**，这是一种重要的干涉现象。

假设两列波的波函数分别为

```math
\begin{cases}
\displaystyle y_{1}=A\cos 2\pi\left( \frac{t}{T}-\frac{x}{\lambda} \right) \\
\displaystyle y_{2}=A\cos 2\pi\left( \frac{t}{T}+\frac{x}{\lambda} \right)
\end{cases}
```

其合成波为

```math
y=y_{1}+y_{2}=\left( 2A\cos \frac{2\pi}{\lambda}x \right)\cos \frac{2\pi}{T}t
```

<figure class="obsidian-image obsidian-image--center" style="max-width: 432px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261119-170718.gif" alt="standing-wave-cropped.gif" loading="lazy" /></figure>

- 可见合成波的振幅为 $\displaystyle\left| 2A\cos\frac{{2}\pi}{\lambda}x \right|$.  
- 在**波腹** $x=k\dfrac{\lambda}{2}$ 处振幅最大 $(2A)$；在**波节** $x=\left( k+\dfrac{1}{2} \right) \dfrac{\lambda}{2}$ 处振幅最小 $(0)$
- 相邻波腹（波节）之间距离 $\Delta x=\dfrac{\lambda}{2}$.

**相位：** 驻波是分段的振动，两相邻波节间为一段，同一段振动相位相同；相邻段振动相位相反。

**驻波的能量**：平均来说没有能量的传播，但各质元间仍有能量的交换，在波节和波腹之间，动能和势能不断转化。

#### （三）弦线上波的反射

<figure class="obsidian-image obsidian-image--center" style="max-width: 427px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261119-133648.png" alt="image.png" loading="lazy" /></figure>

驻波常由反射前后的波叠加形成，波在反射前后，除了传播方向相反，相位也可能会发生变化。

- 波在**固定端**的反射前后，相位会突变 $\pi$，称为半波损失
- 波在**自由端**的反射前后，相位没有变化，没有半波损失的现象。 
- 若反射前后的波叠加形成驻波，在固定端一定是波节，自由端一定是波腹

#### （四）简正频率

驻波系统存在多个特定的振动频率，每个频率对应一个稳定振动方式，称作系统的简正模式，相应频率称作**简正频率**或固有频率.

固有频率完全由驻波系统决定，驻波系统在固定端必须是波节，自由端必须是波腹.

<figure class="obsidian-image obsidian-image--center" style="max-width: 574px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261119-191552.png" alt="image.png" loading="lazy" /></figure>

若将两个波节之间的部分称为一个“段”，则有： 

- 若两端都是自由端，或都是固定端，则中间的长度相当于 $n$ 个“段”，即 $n/2$ 个波长.   此时允许存在的波长或频率满足
  ```math
  \lambda_{n}=\frac{2L}{n}, \quad \nu_{n}=\frac{u}{\lambda}=n  \frac{u}{2L}
  ```
  称为**固有波长**或**固有频率**，其中最低的频率被称作**基频**，$X$ 倍于基频的频率被称作 $X$ **谐频**.

- 若一端是自由端，另一端是固定端，则中间的长度相当于 $n+0.5$ 个“段”，即 $(2n+1)/4$ 个波长.  此时允许存在的波长或频率满足
  ```math
  \lambda_{n}=\frac{4L}{2n+1}, \quad \nu_{n}=\frac{u}{\lambda}=\left( n+\frac{1}{2} \right)  \frac{u}{2L}
  ```

### 9.4 惠更斯原理

**惠更斯原理**：媒质中任意波面上的各点，都可看作是发射子波的波源，其后的任一时刻，这些子波面的包络面就是波在该时刻的新的波面.

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261119-132600.png" alt="image.png" loading="lazy" /></figure>

#### （一）波的衍射

衍射是波传播遇到障碍物时，能绕过障碍物的边缘而偏离直线传播的现象.   相对波长而言，障碍物线度越小，衍射现象越明显.

#### （二）波的反射和折射

- **波密介质**：特性阻抗 $Z=\rho u$ 较大的介质；
- **波疏介质**：特性阻抗 $Z=\rho u$ 较小的介质.

波从一种介质传到另一个介质中，在两介质的分界面上会产生反射和折射现象。

<figure class="obsidian-image obsidian-image--center" style="max-width: 551px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261119-193804.png" alt="image.png" loading="lazy" /></figure>

**对于反射波而言**：

- **反射定律**：入射角等于反射角，即 $i=i'$；

- 若从波密介质传向波疏介质，即 $\rho_{1}u_{1}>\rho_{2}u_{2}$：反射波与入射波同相 $\varphi'=\varphi$；
- 若从波疏介质传向波密介质，即 $\rho_{1}u_{1}<\rho_{2}u_{2}$：反射波存在相位突变 $\varphi'=\varphi-\pi$，称为**半波损失**.

**对于透射波而言**：

- **折射定律**：入射角与折射角正弦之比等于两介质的折射率之比（称为相对折射率 $n_{21}=n_{1}/n_{2}$），也即波在两介质中波速之比
  ```math
  \frac{\sin i}{\sin r}=\frac{u_{1}}{u_{2}}=\frac{n_{1}}{n_{2}}=n_{21}
  ```
- 无论 $\rho_{1}u_{1}>\rho_{2}u_{2}$ 还是 $\rho_{1}u_{1}<\rho_{2}u_{2}$，总有透射波总是与入射波同向 $\varphi'=\varphi$

**反射形成的驻波：**

<figure class="obsidian-image obsidian-image--center" style="max-width: 561px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261119-195241.gif" alt="PhaseAtBoundary.gif" loading="lazy" /></figure>

- 当波从波疏介质垂直入射到波密介质界面上反射时，有半波损失，形成的驻波在界面处为波节；

- 当波从波密介质垂直入射到波疏介质界面上反射时，无半波损失，形成的驻波在界面处为波腹。

### 9.5 多普勒效应

由于波源 $(S)$ 或观察者 $(R)$ 的运动，接收到的频率 $\nu_{R}$ 不同于波源频率 $\nu_{S}$ 的现象，称为多普勒效应。 利用波速 $u$，可推导出 $\nu_{R}$ 与 $\nu_{S}$ 的关系为

```math
\nu_{R}=\frac{u+v_{R}}{u-v_{S}}\nu_{S}
```

波源和观察者的速度 $v_{S}$, $v_{R}$ 的符号规定为，朝着对方的方向为正，背离对方的方向为负。

## 10 电磁波

### 10.1 电磁波及其性质

振荡偶极子发射的电磁波，在离偶极子足够远的某一点 $P$ 处、在 $t$ 时刻的电磁场 $E$、$H$（或 $B$ ）的大小

```math
\begin{cases}
E=E_{\theta}=\dfrac{\omega^{2}p_{0}\sin \theta}{4\pi \varepsilon_{0}c^{2}r}\cos \left[ \omega\left( t-\dfrac{r}{u} \right) +\varphi\right] \\
H=H_{\varphi}=\dfrac{\omega^{2}p_{0}\sin \theta}{4\pi cr}\cos \left[ \omega\left( t-\dfrac{r}{u} \right)+\varphi \right]  
\end{cases}
```

其中 $r$ 是偶极子到 $P$ 点径矢 $\boldsymbol{r}$ 的模长，$\theta$ 是径矢 $\boldsymbol{r}$ 与偶极子轴线（$Oz$ 轴） 之间的夹角.

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261119-210437.png" alt="image.png" loading="lazy" /></figure>

该电磁波是球面波，但在远离偶极子的一小块区域内，$r$ 和 $\theta$ 的变化很小，可以用平面波表示

```math
\begin{cases}
\displaystyle E=E_{0}\cos \omega\left( t-\frac{x}{c} \right)=E_{0}\cos \left[ 2\pi\left( \frac{t}{T}-\frac{x}{\lambda} \right)+\varphi \right]  \\
\displaystyle H=H_{0}\cos \omega\left( t-\frac{x}{c} \right)=H_{0}\cos \left[ 2\pi\left( \frac{t}{T}-\frac{x}{\lambda} \right)+\varphi \right]
\end{cases}
```

将其对 $x$ 和 $t$ 分别求两阶偏导，可以得到**平面电磁波的波动方程**

```math
\frac{ \partial ^{2}E }{ \partial t^{2} }=\frac{1}{\varepsilon \mu}\frac{ \partial ^{2}E }{ \partial x^{2} }, \quad \frac{ \partial ^{2}H }{ \partial t^{2} }=\frac{1}{\varepsilon \mu}\frac{ \partial ^{2}H }{ \partial x^{2} }
```

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 334px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261119-211018.png" alt="image.png" loading="lazy" /></figure>

电磁波的性质：

- 电磁波是横波
- 电磁波具有偏振性
- $E$ 和 $H$ 同相位
- $E$ 和 $H$ 的大小成比例：$\sqrt{ \varepsilon }E=\sqrt{ \mu }H$，或 $E=uB$.
- 电磁波在介质中传播的速度为 $u$，在真空中传播的速度为 $c$：
  ```math
  u=\frac{1}{\sqrt{ \varepsilon \mu }}, \qquad c=\frac{1}{\sqrt{ \varepsilon_{0}\mu_{0} }}=2.9979\times10^{8}m/s
  ```

### 10.2 电磁波的能量

电磁波所携带的能量，常称为**辐射能**.  结合电磁场的能量密度
```math
w_{e}=\frac{1}{2}\varepsilon E^{2}, \quad w_{m}=\frac{1}{2}\mu H^{2},  \quad w=w_{e}+w_{m}=\frac{1}{2}(\varepsilon E^{2}+\mu H^{2})
```
得到电磁场的**能流密度**矢量 $\boldsymbol{S}$

```math
S=wu=\frac{u}{2}(\varepsilon E^{2}+\mu H^{2})
```

代入 $u=\dfrac{1}{\sqrt{ \varepsilon \mu }}$ 和 $\sqrt{ \varepsilon }E=\sqrt{ \mu }H$ 可以得到

```math
S=\frac{1}{2\sqrt{ \varepsilon \mu }}(\sqrt{ \varepsilon }E\sqrt{ \mu }H+\sqrt{ \varepsilon }E\sqrt{ \mu }H)=EH
```

更一般的，有

```math
\boldsymbol{S}=\boldsymbol{E}\times \boldsymbol{H}
```

对于平面余弦电磁波，其能流密度为

```math
S=E_{0}H_{0}\cos ^{2 }\left[ w\left( t-\frac{x}{u} \right)+\varphi_{0} \right], \quad \overline{S}=\frac{1}{2}E_{0}H_{0}=\frac{1}{2}\varepsilon_{0}cE_{0}^{2}=\frac{1}{2}\mu_{0}cH_{0}^{2}
```

对于震荡偶极子辐射的球面电磁波，其能流密度为

```math
S=\frac{\mu_{0}p_{0}^{2}\omega^{4}\sin ^{2}\theta}{(4\pi)^{2}cr^{2}}\cos ^{2}\left[ \omega\left( t-\frac{r}{u} \right)+\varphi_{0} \right], \quad \overline{S}=\frac{\mu_{0}p_{0}^{2}\omega^{4}\sin ^{2}\theta}{32\pi^{2}r^{2}c}
```

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 321px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261121-150259.png" alt="image.png" loading="lazy" /></figure>

可见震荡电偶极子的辐射强度沿偶极子的轴向为 0，而在与轴垂直方向上最大.

### 10.3 电磁波的动量

依狭义相对论，对于真空中的电磁波，在空间电磁能量密度为 $w$ 的某点处的密度相应的是 $\dfrac{w}{c^{2}}$.  真空中电磁波速度为 $c$，因此电磁场的**动量流密度**为

```math
g=\left( \frac{w}{c^{2}} \right)c=\frac{w}{c}=\frac{S}{c^{2}} \quad (\text{其中能流密度}\ S=wc)
```

更一般的，

```math
\boldsymbol{g}=\frac{1}{c^{2}}\boldsymbol{S}
```
### 10.4 电磁波的多普勒效应

计算可得，当波源和观测者在沿线方向有相对速度 $v$ 时（以互相靠近为正），观测者接收到的频率和波源发出的频率的关系为

```math
\nu_{R}=\sqrt{ \frac{c+v}{c-v} }\nu_{S}
```

当 $v>0$ 时，观测者接收到的频率更高，称为**蓝移**；当 $v<0$ 时，观测者接收到的频率更低，称为**红移**.
