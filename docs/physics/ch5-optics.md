---
title: "「大学物理」Chapter 5 光学"
---

# 「大学物理」Chapter 5 光学

## 11 光的干涉

### 11.1 几何光学简介

#### （一）光的传播定律

**几何光学三定律**

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 166px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-173704.png" alt="image.png" loading="lazy" /></figure>

- 光在均匀介质中沿直线传播
- 反射光在入射面内，反射角等于入射角
- 折射光在入射面内，入射角与折射角的正弦值比等于相对折射率

```math
i'=i, \quad n_{1}\sin \theta_{1}=n_{2}\sin \theta_{2}
```

**全反射**

当光线从光密介质斜射向光疏介质，且入射角大于临界角 $i_{c}$，将发生全反射.

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 168px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-173845.png" alt="image.png" loading="lazy" /></figure>

```math
\sin i_{c}=\frac{n_{2}}{n_{1}}, \quad (n_{1}>n_{2})
```

**光的可逆性原理**：当光线的方向反转时，它将逆着同一路径传播.

#### （二）球面反射镜与薄透镜

**焦距**：球面镜的焦距是半径的一半，凸镜取正号，凹镜取负号，平镜取 $\infty$.

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 244px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-174121.png" alt="image.png" loading="lazy" /></figure>

```math
f=\pm \frac{r}{2}
```

记薄透镜两个表面的半径分别为 $r_{1},r_{2}$（凸起取正，凹进取负），折射率为 $n_{L}$，则焦距 $f$ 满足

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 243px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-174129.png" alt="image.png" loading="lazy" /></figure>

```math
\frac{1}{f}=(n_{L}-1)\left( \frac{1}{r_{1}}+\frac{1}{r_{2}} \right)
```
凸透镜的焦距为正值，凹透镜的焦距为负值.

**作图方法**：球面反射镜和薄透镜对光线的作用是

- 凸透镜和凹镜有会聚作用，平行光能会聚到焦点
- 凹透镜有发散作用，平行光反射后的反向延长线过焦点

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-174457.png" alt="image.png" loading="lazy" /></figure>

因此在作图时，应考虑三条主光线：通过球心/光心的光线、平行于光轴的光线、通过焦点的光线。

**成像公式**

记像距为 $s$，物距为 $s'$，则他们与焦距的关系为

```math
\frac{1}{s}+\frac{1}{s'}=\frac{1}{f}
```

当 $s'>0$ 时为实像，$s'<0$ 时为虚像，放大倍数就是 $\dfrac{|s'|}{s}$.

**成像规律**

- 在焦距外，凹镜和凸透镜成倒立的实像（凹镜一定是缩小的实像，凸透镜不一定）
- 在焦距内，凹镜和凸透镜成正立放大的虚像 
- 凸镜和凹透镜总是成正立缩小的虚像
### 11.2 干涉原理

#### （一）相干光

光是电磁波，要想发生干涉，就要满足波的**相干条件**：
- 振动方向相同、频率相同、相位差恒定。

要想利用普通光源获得相干光，就要把同一发光原子的同一次发光分成两部分，具体方法有： 
- 分波阵面法：用于双缝干涉 
- 分振幅法：用于薄膜干涉

相干光叠加时产生干涉现象
- 相长干涉：$∆φ = 2 kπ (k ∈ Z)$（同相），表现为“明纹”
- 相消干涉：$∆φ = (2 k − 1)π (k ∈ Z)$（反相），表现为“暗纹”

**光的强度** $I$ 与振幅 $A$ 的平方成正比。 
- 若两束光的强度 $I$ 相同，则相长干涉后的强度将变为 $4 I$，而相消干涉则完全黑暗. 
- 若两束光的强度 $I_{1},I_{2}$ 不同，则相长和相消干涉后的强度将变为 $I_{1}+I_{2}\pm_{2}\sqrt{ I_{1}I_{2} }$.

#### （二）光在介质中的传播

可见光在真空中的波长约在 $400 nm ∼ 760 nm$，红光波长最长，紫光波长最短。

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261122-212202.png" alt="image.png" loading="lazy" /></figure>

光学介质的折射率 $n$，是光在真空中的传播速度与光在介质中传播速度之比.  光进入光学介质，频率不变，但波长会变为原来的 $1/n$.

```math
n=\frac{c}{v}=\frac{\lambda_{\text{真空}}}{\lambda_{\text{介质}}}
```

光在真空中传播速度最快，所以折射率不会小于 $1$. 

两种介质相比，折射率 $n$ 较大的称为**光密介质**，折射率较小的称为**光疏介质**.

#### （三）光程与光程差

折射率 $n$ 与光在介质中的路程 $r$ 的乘积 $nr$ 称为**光程**，就是在相同的时间内，能在真空中传播的路程.

光程也可以看作按相位变化折算到真空中的路程，利用光程差可以直接得到相位差.

```math
\Delta\varphi=\frac{2\pi}{\lambda_{\text{真空}}}\cdot \Delta(nr)
```

若光源同相，根据光程差能更容易得到**干涉条件**

- 相长干涉（明纹）：光程差 $δ = kλ (k ∈ Z)$
- 相消干涉（暗纹）：光程差 $δ = \left( k − \dfrac{1}{2} \right)λ (k ∈ Z)$ 

- 与 k 的取值对应，相应的明纹/暗纹常称为 $k$ 级明纹/暗纹
- 相邻明纹或暗纹所对应的光程差相差一个波长。

#### （四）相干长度

当两光路之间的波程差超过**最大波程差** $\delta_{max}$ 时就不再发生干涉.  此时**相干长度**

```math
L=\frac{\lambda^{2}}{\Delta \lambda}
```
其中，$\Delta \lambda$ 是该光源的谱线长度.  这表明光源的单色性越好，光源的相干长度越长.
### 11.3 双缝干涉

#### （一）杨氏双缝干涉

<figure class="obsidian-image obsidian-image--center" style="max-width: 528px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261122-214927.png" alt="image.png" loading="lazy" /></figure>

光源 $S$ 发出的波长为 $\lambda$ 的单色光，到狭缝 $S_{1},S_{2}$ 距离相等，则 $S_{1},S_{2}$ 可视为相干光源.  若狭缝间距为 $d$，到屏幕距离为 $D$ $(d\ll D)$，则在屏幕上到中心距离为 $x$ 的点，光程差 $\delta$ 为

```math
\delta \approx d \sin \theta\approx \frac{d}{D}x
```

干涉条纹间距（相邻明纹或暗纹的间距）为

```math
\Delta x=\frac{D}{d}\lambda
```

条纹间距处处相等，但与波长有关，若用白色光将出现彩色条纹.  在干涉现象中，各明纹的亮度都相同，不会从中间向两侧衰减.

**干涉条纹的位置**

相长干涉（明纹）：光程差 $\delta=\dfrac{d}{D}x=\pm k\lambda,\ k=0,1,2,\dots$
- 两侧 $x=k\Delta x$ 处称为 $k$ 级明纹 
- 特殊地，$k=0$ 对应中心点 $O$，称为中央明纹，或零级明纹

相消干涉（暗纹）：光程差 $\delta=\dfrac{d}{D}x=\pm\left( k-\dfrac{1}{2} \right)\lambda,\ k=1,2,\dots$
- 两侧 $x=(k-1/2)\Delta x$ 处称为 $k$ 级暗纹

**干涉条纹的强度**

两光波相干叠加后的光强为

```math
I=4I_{0}\cos ^{2} \frac{\Delta\varphi}{2}, \quad \Delta\varphi=\frac{2\pi \delta}{\lambda}=\frac{2\pi d}{\lambda}\sin \theta
```

也恰好分别在上文明纹和暗纹的位置取最大光强 $4I_{0}$ 和最小光强 $0$.

#### （二）劳埃德镜

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 295px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-173000.png" alt="image.png" loading="lazy" /></figure>

劳埃德镜用一个平面镜模拟杨氏双缝干涉，分析方法完全相同， 但要注意反射光出现半波损失，因此亮暗判断刚好相反。

```math
\delta=\frac{d}{D}x+\frac{\lambda}{2}
```

### 11.4 薄膜干涉

#### （一）薄膜干涉原理

同一束光在薄膜的上下表面反射后叠加，将产生干涉现象.

注意，光从光疏介质达到光密介质的界面处发生反射，将发生半波损失，需要附加光程差 $\dfrac{\lambda}{2}$.

<figure class="obsidian-image obsidian-image--center"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261122-220332.png" alt="image.png" loading="lazy" /></figure>

记薄膜厚度为 $h$，则薄膜两表面反射的两束光的光程差 $\delta$ 为

```math
\delta=2nh+\text{附加光程差}
```

若薄膜的折射率比两侧都小，或者比两侧都大，则有附加光程差 $\dfrac{\lambda_{\text{真空}}}{2}$ ，否则没有.

#### （二）等倾干涉条纹

<figure class="obsidian-image obsidian-image--center" style="max-width: 471px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261124-151914.png" alt="image.png" loading="lazy" /></figure>

若薄膜等厚，但光线以入射角 $i$ 射入，折射角为 $r$，则在薄膜上下表面反射后的光程差为

```math
\delta=2nd\cos r+附加光程差
```

特殊地，当薄膜上下两方介质折射率均为 $n_{1}$ 时，反射光 $a$ 和 $b$ 有光程差
```math
\delta=2nd\cos r+\frac{\lambda}{2}=2d\sqrt{ n^{2}-n_{1}^{2}\sin^{2}i }+\frac{\lambda}{2}
```
同样的，由于透射光 $a'$ 和 $b'$ 都有偶数次半波损失，故也有光程差

```math
\delta=2nd\cos r=2d \sqrt{ n^{2}-n_{1}^{2}\sin ^{2}i }
```

可见，反射光互相加强时，折射光相互减弱，反之同理，两者是互补的.   从能量角度来说，干涉现象引起了光能的重新分布.

观察上述光程差公式可得，光程差与波模的材质、厚度与光线的倾角有关.

对于固定入射角的光波，通过合适设计薄膜材质与厚度，可以起到“**增透膜**”和“**增反膜**”的效果.

若采用点光源，在不同波模不同位置光波的入射角不同，观察反射光可以观察到干涉环.

- 明环的光程差条件为 $\displaystyle \delta=2d\sqrt{ n^{2}-n_{1}^{2}\sin^{2}i }+\frac{\lambda}{2}=k\lambda, \quad k=1,2,3,\dots$

- 暗环的光程差条件为 $\displaystyle \delta=2d\sqrt{ n^{2}-n_{1}^{2}\sin^{2}i }+\frac{\lambda}{2}=\left( k+\frac{1}{2} \right)\lambda, \quad k=1,2,3,\dots$

#### （三）等厚干涉条纹-劈尖干涉

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 272px;"><img src="https://raw.githubusercontent.com/shenbourne/Image-Hosting-Service/refs/heads/main/note/20261123-170439.png" alt="image.png" loading="lazy" /></figure>

若劈形薄膜厚度变化均匀，则形成的干涉条纹是等间距的。

```math
\delta=2nh+\text{附加光程差}
```

相邻明纹或暗纹所对应空气膜的厚度之差为 $\dfrac{\lambda}{2}$，**条纹间距**为 $L=\dfrac{\lambda}{2n\theta}$.

若有附加光程差，则棱边处为零级暗纹，否则为零级明纹.

- 在薄膜干涉中，条纹相差 $1$ 级，间距为 $L=\dfrac{\lambda}{2n\theta}$ ，光程相差 $\lambda$，薄膜厚度相差 $\dfrac{\lambda}{2n}$.

劈尖干涉的条纹可看作**等高线**，据此可检查平整度

- 向棱边突出，说明薄膜异常变厚
- 远离棱边突出，说明薄膜异常变薄

记条纹间距为 $b$，条纹弯曲深度为 $a$，则**纹路深度**为 $H=\dfrac{\lambda a}{2b}$.

#### （四）等厚干涉条纹-牛顿环

在平玻璃上放一块半径为 $R$ 的凸透镜，中间形成的空气层可产生薄膜干涉，干涉图样称为牛顿环。牛顿环是不等间距的同心圆环，中间疏、外面密

<figure class="obsidian-image obsidian-image--center" style="max-width: 388px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-172137.png" alt="image.png" loading="lazy" /></figure>

在半径为 $r$ 处，空气层的厚度 $h$ 满足 $r^{2}=2Rh$

```math
\delta=n \frac{r^2}{R}+附加光程差
```

若有附加光程差，则中心为暗斑；暗环半径为 $\displaystyle r=\sqrt{ \frac{kR\lambda}{n} }$，亮环半径为 $\displaystyle r=\sqrt{ \frac{(k-1/2)R\lambda}{n} }$.

若无附加光程差，则中心为亮斑.

#### （五）迈克尔孙干涉仪

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 242px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-172725.png" alt="image.png" loading="lazy" /></figure>

迈克尔孙干涉仪利用反射，将薄膜干涉的上下表面拆分到不同位置，两个反射镜的移动就相当于薄膜 上下表面的移动。

一个反射镜移动距离 $d$，相当于薄膜厚度变化 $d$，光程变化 $2d$，此时干涉条纹将移动的条数 $N$ 为

```math
N=\frac{2d}{\lambda}
```

## 12 光的衍射

### 12.1 衍射原理

#### （一）\* 惠更斯-菲涅耳原理

波阵面上各点都可以当成子波波源，其后波场中各点波的强度，由各子波在该点的相干叠加决定.

在给定波阵面 $S$ 上，每一面元 $\mathrm{d}S$ 发出的子波，在波阵面前距离面源 $r$ 的 $P$ 点引发的光振动振幅，大小与面元面积 $\mathrm{d}S$ 成正比，与距离 $r$ 成反比，与面元法线 $\hat{e}_{r}$ 和 $\boldsymbol{r}$ 的夹角 $\theta$ 呈负相关.  其关系式为

```math
\mathrm{d}E=C \frac{a(S_{i})K(\theta)}{r}\cos \left[ \left( \omega t-\frac{2\pi r}{x} \right)+\varphi \right]
```

其中，
- $C$ 为比例系数；
- $K(\theta)$ 为倾斜因子，满足 $\displaystyle K(0)=\max_{\theta}\left[ K(\theta) \right]$，$K(\theta)=0\ \left( \forall \theta \geq \dfrac{\pi}{2} \right)$
- $a(S_{i})$ 为波阵面上各点振幅的分布函数

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 257px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261124-152545.png" alt="image.png" loading="lazy" /></figure>

#### （二）菲涅尔衍射和夫琅禾费衍射

- （a）菲涅尔衍射：点光源经衍射屏形成的衍射现象，衍射后的光波汇聚于一点；

- （b）夫琅禾费衍射：平行光源经衍射屏形成的衍射现象，衍射后的光波还是平行光.

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 274px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-174955.png" alt="image.png" loading="lazy" /></figure>

### 12.2 夫琅禾费单缝衍射

单缝前方的凸透镜是为了产生平行光，后面的透镜是为了将衍射后的平行光会聚到屏幕上。

一般记缝宽为 $a$，后面的透镜焦距为 $f$.

#### （一）半波带法作图

记衍射角是 $\theta$，则单缝边缘两处衍射光线的光程差为 $a sin θ$.

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 280px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-175206.png" alt="image.png" loading="lazy" /></figure>

- 若 $θ = 0$，称为中央条纹中心

- 若光程差为 $k$ 个波长，则为暗条纹中心：
  
  $a sin θ = kλ (k \neq0)$，可划分为 $2 k$ 个半波带

- 若光程差为 $k + 0.5$ 个波长，则为亮条纹中心：
  
   $a sin θ = (k + 0.5)λ$，可划分为 $(2 k + 1)$ 个半波带

注意在衍射中，整数个波长为暗纹中心，整数加半个波长为亮纹中心，与干涉规律相反.

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 293px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-183231.png" alt="image.png" loading="lazy" /></figure>

单缝衍射的光强分布如右图所示，其特点有：

- 中央明纹的光强最强，宽度为 $2f\dfrac{\lambda}{a}$
- 其余明纹的光强迅速减弱，宽度为 $\displaystyle f \frac{\lambda}{a}$
- 各级暗纹中心的位置是 $\displaystyle x=\pm kf \frac{\lambda}{a}\ (k\neq0)$

```math
中央明纹宽度=2f \frac{\lambda}{a}, \quad 其余明纹宽度=f \frac{\lambda}{a}
```

衍射角乘以焦距 $f$ 就是对应的位置，角宽度乘以 $f$ 就是线宽度。

#### （二）夫琅禾费圆孔衍射

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 152px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-191206.png" alt="image.png" loading="lazy" /></figure>

**光学仪器的分辨率（分辨本领）**

在圆孔衍射中，单色光垂直到直径为 $D$ 的小孔，后面的透镜焦距为 $f$，则中央亮斑的直径 $d$ 和角半径 $\theta_{R}$ 满足

```math
\theta_{R}\approx \sin \theta_{R}=\frac{1.22\lambda}{D}=\frac{d}{2f}
```
对于直径为 $D$ 的光学仪器，这个角半径 $\theta_{R}$ 就是**最小分辨角**，其倒数 $R=\dfrac{1}{\theta_{R}}$ 称为**分辨率**.  若两束光的入射角度之差小于 $\theta_{R}$，则光屏上两个中央亮斑重叠.

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 323px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261124-160615.png" alt="image.png" loading="lazy" /></figure>

**显微镜的分辨率（分辨本领）**

显微镜的分辨极限常用**最小分辨距离**标识.  

对于物方折射率为 $n$，孔径对物点的半张角 $u$ 的显微镜，其**最小分辨距离**为

```math
\Delta y=\frac{0.61\lambda}{n\sin u}
```

其中 $n\sin u$ 常称为**数值孔径**，用符号 $N.A.$ 表示.  因此，显微镜的**分辨本领**
```math
R=\frac{1}{\Delta y}=\frac{n\sin u}{0.61\lambda}
```

#### （三）\* 矢量振幅法计算光强

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 274px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261124-180622.png" alt="image.png" loading="lazy" /></figure>

把单缝处的波阵面分为 $N$ 个等宽细窄条面元，在 $P$ 点各面元发出的子波的振幅近似相等，均等于 $\Delta A$.  

由于单缝上下边缘光线到达 $P$ 点的光程差 $BC=a\sin \theta$，故相邻面元到 $P$ 点光程差 $\delta_{1}$ 和相位差 $\phi_{1}$ 为
```math
\delta_{1}=\frac{a\sin \theta}{N} \implies \varphi_{1}=\frac{2\pi a\sin \theta}{N\lambda}
```

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 142px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261124-180632.png" alt="image.png" loading="lazy" /></figure>

因此，单缝衍射问题就转化为求 $N$ 个大小相等、相邻相位差恒定的振幅矢量之和.  可以得到，衍射角为 $\theta$ 处的 $P$ 点合振幅为

```math
A=\Delta A \frac{\sin \dfrac{N\varphi_{1}}{2}}{\sin \dfrac{\varphi_{1}}{2}}\approx N\Delta A \frac{\sin \dfrac{N\varphi_{1}}{2}}{\dfrac{N\varphi_{1}}{2}}
```

其中 $\displaystyle\sin \frac{\varphi_{1}}{2}\approx \frac{\varphi_{1}}{2}$.  令 $\displaystyle u=\frac{N\varphi_{1}}{2}=\frac{\pi a\sin \theta}{\lambda}$，$\displaystyle A_{0}=N\Delta A$，$I_{0}=A_{0}^{2}$ 则 $P$ 点合振幅与光强为

```math
A=A_{0} \frac{\sin u}{u} \implies I=I_{0}\left( \frac{\sin u}{u} \right)^{2}
```

其中 $A_{0}$，$I_{0}$ 为中央明纹中心 $O$ 点处的合振幅与光强.

各级暗纹位置为 $I=0 \implies u=\pm k\pi\implies a\sin \theta=\pm k\lambda$ .这与半波带法所得结果相同.

各级明纹的位置可以由 $\displaystyle \frac{ \mathrm{d} }{ \mathrm{d} u }\left( \frac{\sin i}{u} \right)^{2}=0 \implies \tan u = u$ 求解得到.  求得该超越方程数值解 

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 314px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261124-181844.png" alt="image.png" loading="lazy" /></figure>

```math
\sin \theta=\frac{\lambda u}{\pi a}=0,\pm 1.43 \frac{\lambda}{a},\pm 2.46 \frac{\lambda}{a},\pm 3.47 \frac{\lambda}{a},\dots
```
这与半波带法所得结果非常接近，可见半波带法可以较好的近似拟合真实情况.

对应的各级明纹中心处的光强为
```math
I=I_{0},\ 0.0471I_{0},\ 0.0165 I_{0},\ 0.00834I_{0},\dots
```

可见各级明纹的光强随着 $k$ 值增加迅速减小.

### 12.3 光栅衍射

**光栅**：等宽的狭缝等距离排列起来的光学元件，记每条透光区域宽度为 $a$，不透光区域宽度为 $b$，定义光栅常量 $d = a + b$.

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 272px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-184047.png" alt="image.png" loading="lazy" /></figure>

#### （一）光栅方程

光透过光栅之后，会同时出现干涉和衍射的现象，屏幕上会出现 一系列明条纹，称为**光谱线**.

- 缝的数量 $N$ 越多，则明条纹越细、越亮.

明条纹光强的极大值称为**主极大**，位置由干涉条件决定，称为光栅方程

```math
d \sin  \theta=(a+b)\sin \theta=k\lambda, \quad (k\in \mathbb{Z})
```

- $k$ 取 $\pm1,\pm2,\dots$ 分别称为一级、二级、……主极大.

光栅的衍射条纹是单缝衍射和多缝干涉的综合效果，干涉条纹的光强要受到单缝衍射的调制.

<figure class="obsidian-image obsidian-image--center" style="max-width: 444px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261124-184729.png" alt="image.png" loading="lazy" /></figure>

由于光栅缝数很多，$N$ 条缝的光栅在屏幕 $P$ 点的合振幅是对应单缝光振幅的 $N$ 倍，光强则是对应的 $N^{2}$ 倍，所以光栅条纹是很亮的. 

#### （二）缺级现象

若主极大刚好出现在衍射的暗纹处，则会出现缺级现象

- 干涉加强的条件是 $\displaystyle d \sin \theta= k\lambda$；
- 衍射暗纹的条件是 $a\sin \theta= k'\lambda$.

令二者相等，可得 $k$ 级主极大缺级的条件是

```math
k=\pm \frac{d}{a}k'= \frac{a+b}{a}k', \quad ( k'\in \mathbb{Z})
```

#### （三）\* 光栅衍射的光强分布

设光栅有 $N$ 条狭缝，每条缝射出的衍射角为 $\theta$ 的光在 $P$ 点引起的光振动振幅为

```math
A_{\theta 0}=A_{10} \frac{\sin \alpha}{\alpha}, \quad \alpha=\frac{\pi a \sin \theta}{\lambda}
```

$N$ 条狭缝的衍射角为 $\theta$ 的光在 $P$ 点叠加时，相邻两条衍射光的的相位差为 $\Delta\varphi$，通过矢量振幅法可得合振幅为

```math
A_{\theta}=A_{\theta 0} \frac{\sin N \dfrac{\Delta\varphi}{2}}{\sin \dfrac{\Delta\varphi}{2}},  \quad \Delta\varphi=\frac{2\pi d\sin \theta}{\lambda}=\frac{2\pi(a+b)\sin \theta}{\lambda}
```
令 $\displaystyle \beta=\frac{\Delta\varphi}{2}$，$P$ 点合振幅与**光栅衍射光强公式**为 $\left( \displaystyle \alpha=\frac{\pi a}{\lambda}\sin \theta,\ \beta=\frac{\pi d}{\lambda}\sin \theta=\frac{\pi (a+b)}{\lambda}\sin \theta \right)$

```math
A_{\theta}=A_{10} \frac{\sin \alpha}{\alpha}\cdot \frac{\sin N\beta}{\sin \beta} ,  \quad I_{\theta}=I_{1 0}\left( \frac{\sin \alpha}{\alpha}  \right)^{2}\left( \frac{\sin N\beta}{\sin \beta}  \right)^{2}
```

式中 $\displaystyle\left( \frac{\sin \alpha}{\alpha} \right)^{2}$ 为**单缝衍射因子**，$\displaystyle\left( \frac{\sin N\beta}{\sin \beta} \right)^{2}$ 为**多缝干涉因子**.  

由干涉因子可得，相邻两个主极大 $(d \sin \theta=k\lambda)$ 之间有 $N-1$ 个极小，$N-2$ 个主极大；同样可以解释缺级现象.

#### （四）\* 光栅的分辨本领

把恰能分辨的两条谱线的平均波长 $\lambda$ 与这两条谱线的波长差 $\Delta \lambda$ 之比称为光栅的**分辨本领**. 有

```math
R=\frac{\lambda}{\Delta \lambda}=kN
```

光栅的分辨能力取决于光栅的缝数和光谱的级次 $k$ .

### 12.4 \* $X$ 射线衍射

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 277px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-191250.png" alt="image.png" loading="lazy" /></figure>

用 $X$ 射线照射晶体时，每个微粒都是发射子波的衍射中心，从而形成衍射图样。 

相邻两个晶面反射的干涉加强条件称为**布拉格公式**

```math
2d \sin \varphi=k\lambda, \quad (k\in \mathbb{N}^{*})
```

## 13 光的偏振

### 13.1 光的偏振状态

光是电磁波，主要由电场矢量起光作用，也称为光矢量。光矢量与光的传播方向垂直，但可能有不同的方向.

- 非偏振光（自然光）：沿各方向振动的光矢量都有，且分布均匀
- 完全偏振光（线偏振光）：光矢量只沿一个固定的方向振动
- 部分偏振光：沿各方向振动的光矢量都有，但分布不均匀

### 13.2 马吕斯定律

<figure class="obsidian-image obsidian-image--center" style="max-width: 316px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-190422.png" alt="image.png" loading="lazy" /></figure>

偏振片可以筛选某一振动方向的偏振光，与之成角度的则要分解。产生和检验偏振光的偏振片，分别称为起偏器和检偏器.

- 自然光透过偏振片后，将变为线偏振光，偏振方向与偏振片的偏振化方向相同，光强只有入射光强的一半，变为 $\dfrac{l_{0}}{2}$.
- 线偏振光透过偏振片后，设振动方向与检偏器的偏振化方向成角 $\alpha$ ，则透过后光强 $I$ 与原光强 $I_{0}$ 的关系为
  ```math
  I=I_{0}\cos ^{2}\alpha
  ```
### 13.3 布儒斯特定律

<figure class="obsidian-image obsidian-image--wrap-right" style="--image-wrap-width: 197px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261123-190724.png" alt="image.png" loading="lazy" /></figure>

反射光和折射光都是偏振光，且偏振化程度与入射角有关. 

当入射角等于起偏振角 $i_{b}$（也称为布儒斯特角）时，反射光与折射光相互垂直，此时

- 反射光是完全偏振光，光振动垂直于入射面
- 折射光是部分偏振光，平行反射面的振动占优势

```math
i_{b}+r=\frac{\pi}{2}, \quad \tan i_{b}=\frac{n_{2}}{n_{1}}
```

在这种条件下，反射光很弱。若经多次折射，则折射光也近似称为完全偏振光.

<figure class="obsidian-image obsidian-image--center" style="max-width: 469px;"><img src="https://cdn.jsdelivr.net/gh/shenbourne/Image-Hosting-Service@main/note/20261124-193204.png" alt="image.png" loading="lazy" /></figure>
