---
title: "「大学物理」Chapter 1 动力学"
---

# 「大学物理」Chapter 1 动力学

## 1 质点动力学

### 1.1 质点运动描述

#### （一）物体的速度和加速度

|                      | 位移                                       | 速度                                                     | 加速度                                                                                                  |
| -------------------- | ---------------------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| **一般形式**             | $$\vec{r}$$                              | $$\vec{v} =\frac{\mathrm{d} \vec{r} }{\mathrm{d} t}$$ | $$\vec{a} =\frac{\mathrm{d}\vec{v}  }{\mathrm{d} t}$$                                               |
| **极坐标系**$(r,\theta)$ | $$\vec{r}=r\hat{r}+\theta \hat{\theta}$$ | $$\vec{v} =\dot{r}\hat{r}+r \dot{\theta}\hat{\theta}$$ | $$\vec{a} =(\ddot{r}-r \dot{\theta}^{2})\hat{r}+(r \ddot{\theta}+2\dot{r}\dot{\theta})\hat{\theta}$$ |
| **自然坐标系**$(\tau,n)$  | $$-$$                                    | $$\vec{v}=v \hat{\tau}$$                               | $$\vec{a} =\frac{\mathrm{d}v }{\mathrm{d} t}\hat{\tau}+\frac{v^{2}}{R}\hat{n}$$                     |

#### （二）非惯性系与非惯性力

设非惯性系相对惯性系位移$\vec{r}_{f}$，速度$\vec{v}_{f}$，加速度$\vec{a}_{f}$，角速度$\vec{\omega}_{f}$，角加速度$\vec{\beta}_{f}$.

```math
\vec{r} '=\vec{r} =\vec{r} _{f}
```
```math
\vec{v} '=\vec{v} -\vec{v} _{f}-\vec{\omega}_{f}\times \vec{r}'
```
```math
\vec{a} '=\vec{a} -2\vec{\omega}_{f}\times \vec{v} '-\vec{\omega}_{f}\times(\vec{\omega}_{f}\times \vec{r} ') -\vec{\beta}_{f}\times \vec{r} '
```

平动惯性力$\vec{F}'_{trans}=-m\vec{a}_{f}$、科里奥利力$\vec{F}'_{cor}=-2m\vec{\omega}_{f}\times \vec{v} '$、
离心力$\vec{F}'_{cent}=-m\vec{\omega}_{f}\times(\vec{\omega}_{f}\times \vec{r} ')$、欧拉力$\vec{F}'_{euler}=-m\vec{\beta}_{f}\times \vec{r}$.

### 1.2 牛顿运动规律

#### （一）牛顿运动定理

| **动量定理**                                                                          | **角动量定理**                                                                  | **动能定理**                                                       |
| --------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------- |
| 动量$\vec{p}=m \vec{v}$                                                             | 角动量$\vec{L}=\vec{r}\times \vec{p}$                                         | 动能$E_{k}=\dfrac{1}{2}mv^{2}$                                   |
| 受力$\vec{F}=\dfrac{\mathrm{d}\vec{p} }{\mathrm{d} t}=m\vec{a}$                     | 力矩$\vec{M}=\dfrac{\mathrm{d}\vec{L} }{\mathrm{d} t}=\vec{r}\times \vec{F}$ | 功率$P=\vec{F} \cdot \vec{v}$                                    |
| 冲量$I=\displaystyle\int_{t_{1}}^{t_{2}}F\mathrm{d}t=\vec{p}(t_{2})-\vec{p}(t_{1})$ |                                                                            | 做功$A=\displaystyle\int_{L}\vec{F} \cdot d\vec{r}=\Delta E_{k}$ |

**火箭反冲**：质量$m_{0}\to m$，喷出气体相对火箭速度$u$，则推力$F=-u\dfrac{\mathrm{d}m }{\mathrm{d} t}$，最终速度$v=u\ln \dfrac{m_{0}}{m}$。

#### （二）保守力

保守力性质$\displaystyle\oint_{L}\vec{F}\cdot d\vec{r}\equiv0$，势能$A=\Delta E_{p}$。势能曲线$dA=\vec{F}\cdot d\vec{r}$，$\vec{F}=-\nabla E_{p}$。常见保守力

| **重力（势能）**    | **弹性（势能）**                  | **引力（势能）**                 |
| ------------- | --------------------------- | -------------------------- |
| $$F=mg$$      | $$F=-kx$$                   | $$F=-G\frac{mm'}{r^{2}}$$  |
| $$E_{p}=mgh$$ | $$E_{p}=\frac{1}{2}kx^{2}$$ | $$E_{p}=-G \frac{mm'}{r}$$ |

### 1.3 质点系

#### （一）质点系运动定理

```math
\vec{r} _{c}=\frac{\displaystyle\sum_{i}m_{i}\vec{r} _{i}}{M}, \quad \vec{v} _{c}=\frac{\displaystyle\sum_{i}m_{i}\vec{v} _{i}}{M}, \quad \vec{a} _{c}=\frac{\displaystyle\sum_{i}m_{i}\vec{a} _{i}}{M}, \quad M=\sum_{i}m_{i}
```

| **质点系动量定理**                                                                                                                    | **质点系角动量定理**                                                                                                                                                                                                                                 | **柯尼希定理**                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| $$\begin{align}\vec{p} &=M \vec{v}_{c}+\sum_{i}m_{i}\vec{v} _{i}'\\&=\vec{p} _{c}\end{align}$$其中质心动量$\vec{p}_{c}=M\vec{v}_{c}$ | $$\begin{align}\vec{L}&=M\left( \vec{r}_{c}\times \vec{v}_{c} \right)+\displaystyle\sum_{i}m_{i}\vec{r}_{i}'\times \vec{v}_{i}' \\&=\vec{L}_{c}+\sum_{i}m_{i}L_{i}'\end{align}$$其中质心角动量$L_{c}=M\left( \vec{r}_{c}\times \vec{v}_{c} \right)$ | $$E_{k}=E_{kc}+E_{k}'$$其中质心动能$E_{kc}=\dfrac{1}{2}Mv_{c}^{2}$，资用能$E_{k}'=\displaystyle\sum_{i} \frac{1}{2}m_{i}v_{i}'^{2}$。<br>质点系动量守恒时，$E_{kc}$为常值。 |
| **质点系动量守恒**                                                                                                                    | **孤立体系角动量守恒**                                                                                                                                                                                                                                | **质点系功能关系**                                                                                                                                         |
| 合外力$\displaystyle \sum_{i}\vec{F}_{i} =0$时，$$\vec{p}=\displaystyle \sum_{i}m_{i}\vec{v}_{i}\equiv \mathbb{C}$$                 | 合外力矩$\displaystyle \sum_{i}\vec{M}_{i} =0$时，$$\vec{L}=\displaystyle \sum_{i}\vec{r}_{i}\times \vec{p}_{i}\equiv \mathbb{C}$$                                                                                                                 | $$A_{e}+A_{id}=\Delta E_{k}+\Delta E_{p}$$其中外力$A_{e}$与非保守内力$A_{id}$。<br>保守内力做功化为势能损耗$A_{ic}=-\Delta E_{p}$                                          |

#### （二）碰撞问题

**碰撞问题**：两质点$m_{1},\ m_{2}$构成质点组，撞后绝对速度$\vec{v}_{1},\ \vec{v}_{2}$，相对质心速度$\vec{v}_{1}',\ \vec{v}_{2}'$，两质点相对速度$\vec{u}=\vec{v}_{1}-\vec{v}_{2}=\vec{v}_{1}'-\vec{v}_{2}'$。

- 质心系中$m_{1}\vec{v}_{1}'+m_{2}\vec{v}_{2}'=0$ 得到$\displaystyle \vec{v}_{1}'=\frac{m_{1}}{m_{1}+m_{2}}\vec{u},\quad \vec{v}_{2}'=\frac{-m_{2}}{m_{1}+m_{2}}\vec{u}$。

- 资用能$\displaystyle E_{k}'=\frac{1}{2}m_{1}v_{1}^{2}+\frac{1}{2}m_{2}v_{2}^{2}=\frac{1}{2}\mu \vec{u}^{2}$，其中约化质量$\mu=\dfrac{m_{1}m_{2}}{m_{1}+m_{2}}$.

- 定义恢复系数$e=\dfrac{v_{2}-v_{1}}{v_{20}-v_{10}}$，有$e=\sqrt{ \dfrac{E_{k}'}{E_{k_{0}}'} }\in[0,1]$.

---

## 2 刚体力学

刚体：任意量质元之间距离保持不变的物体

线密度 $\displaystyle\lambda=\frac{\mathrm{d}m }{\mathrm{d} l}$，面密度 $\displaystyle \sigma=\frac{\mathrm{d}m }{\mathrm{d} S}$，体密度 $\displaystyle\rho=\frac{\mathrm{d}m }{\mathrm{d} V}$

### 2.1 刚体定轴转动

```math
\vec{\beta} =\frac{\mathrm{d}\vec{\omega}  }{\mathrm{d} t}, \quad \vec{\omega}=\frac{\mathrm{d}\vec{\theta}  }{\mathrm{d} t} . \quad  均与轴平行，右手定则决定方向. \quad \vec{v} =\vec{\omega}\times \vec{r}
```

#### （一）转动惯量

| **刚体的转动定律**                                                                                   | **功能关系**                                                                                                                      |
| --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 沿轴向的合外力矩 $$\vec{M}_{z}=\displaystyle\sum_{i}\vec{r}_{i}\times \vec{F}_{i}=I_{z} \vec{\beta}$$ | 对有限角位移，外力做功$A$与功率$P$：$$A=\int_{\theta_{0}}^{\theta}M_{z}\mathrm{d}\theta,\ P=M_{z}\omega$$                                    |
| 转动惯量$I=\displaystyle\int r_{\perp}^{2}\mathrm{d}m$，$r_{\perp}$为$dm$与转动轴的距离。                   | 刚体转动动能$T=\dfrac{1}{2}I_{c}\omega^{2}$，$I_{c}$为刚体一个过质心的转轴。                                                                     |
| **刚体角动量守恒**                                                                                   | **刚体动能**（柯尼希定理）                                                                                                               |
| 合外力矩$\vec{M}_{z}=0$时，$$I_{z}\vec{\omega}\equiv \mathbb{C}$$                                   | 平动动能$\frac{1}{2}Mv_{c}^{2}$，转动动能$\frac{1}{2}I_{c}\omega^{2}$，则刚体总动能$$E_{k}=\frac{1}{2}Mv_{c}^{2}+\frac{1}{2}I_{c}\omega^{2}$$ |

刚体沿定轴$I_{z}$转动时，其总动能为$E_{k}=\dfrac{1}{2}I_{z}\omega^{2}$。

#### （二）平行轴定理和垂直轴定理

**平行轴定理**：对于任意转动轴$I_{o}$，设其与质心轴$I_{c}$的距离为$d$，则有$I_{o}=I_{c}+md^{2}$

**垂直轴定理**：对于$xOy$平面上的薄板，有$I_{z}=I_{x}+I_y$
#### （三）常见刚体的转动惯量

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261210-100849.webp" alt="2 刚体力学-1781499351153.webp" loading="lazy" /></figure>

### 2.2 刚体的一般运动

#### （一）瞬时转动中心

**瞬时转动中心**：任一时刻，空间内存在一点$O'$，刚体在此瞬间绕$O'_{z}$轴转动。

在此时刻，任选一基点A，其速度$\vec{v}_{A}$，同时刚体绕$A_{z}$轴以$\vec{\omega}$旋转，取$\overrightarrow{OO'}=\vec{r}_{O'},\ \overrightarrow{OA}=\vec{r}_{A}$则
```math
\vec{r} _{O'}=\vec{r} _{A}+\frac{1}{\omega^{2}}\vec{\omega}\times \vec{v} _{A}, \quad 有\vec{v} _{O'}=0
```
对于该瞬轴，
```math
E_{k}=\frac{1}{2}Mv_{c}^{2}+\frac{1}{2}I_{c}\omega^{2}=\frac{1}{2}I_{O'}\omega^{2}
```

#### （二）动能定理

| 质心运动定理                                                                                                           | 质心系角动量定理                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| $$\vec{F}^{ext} =m\vec{a} _{c}$$                                                                                 | $$\vec{M} _{z}=I_{z}\vec{\beta}$$                                                                                                |
| $$\frac{1}{2}mv_{c}^{2}(t)-\frac{1}{2}mv_{v}^{2}(t_{0})=\int_{\vec{r} _{0}}^{\vec{r} }\vec{F}^{ext}\mathrm{d}r$$ | $$\frac{1}{2}I_{z}\omega^{2}(t)-\frac{1}{2}I_{z}\omega^{2}(t_{0})=\int_{\vec{\theta} _{0}}^{\vec{\theta} }M_{z}\mathrm{d}\theta$$ |

```math
E_{k}(t)-E_{k}(t_{0})=W=\int_{\vec{r} _{0}}^{\vec{r} }\vec{F}^{ext}\mathrm{d}t-\int_{\vec{\theta} _{0}}^{\vec{\theta} }M_{z}\mathrm{d}\theta
```

外力仅有保守力时，有机械能守恒

```math
\frac{1}{2}mv_{c}^{2}+\frac{1}{2}I_{z}\omega^{2}+E_{p}\equiv \mathbb{C}
```
