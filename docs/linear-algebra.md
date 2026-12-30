---
title: "「线性代数」复习笔记"
---

# 「线性代数」复习笔记

| 模块  | 常考题型                                             |
| --- | ------------------------------------------------ |
| 行列式 | 低阶行列式的计算、特殊行列式的计算、范德蒙德行列式、分块行列式、行列式展开定理          |
| 矩阵  | 矩阵的乘法、逆矩阵与伴随矩阵、矩阵的高次幂、矩阵的秩、矩阵方程                  |
| 向量  | 判断向量组线性相关性、向量的线性表示、极大线性无关组                       |
| 方程组 | 方程组解的情况、方程组基础解系求法、方程组通解求法                        |
| 相似  | 特征值与特征向量、相似对角化、相似的性质、对称矩阵相似对角化                   |
| 二次型 | 二次性的矩阵形式、二次型的秩、正交变换化为标准型、配方法化为标准型、惯性定理和规范形、正定二次型 |

## 1 行列式常考题型

### 1.1 一二三阶行列式的计算

```math
\begin{vmatrix}
1 & 2 & 3 \\
4 & 5 & 6 \\
7 & 9 & 8
\end{vmatrix} = 9
```

使用对角线法则

### 1.2 特殊行列式计算

```math
\begin{vmatrix}
a & b & \dots & b \\
b & a & \dots & b \\
\vdots & \vdots & \ddots & \vdots \\
b & b & \dots & a
\end{vmatrix} = \begin{vmatrix}
a + (n-1)b & b & \dots & b \\
a + (n-1)b & a & \dots & b \\
\vdots & \vdots & \ddots & \vdots \\
a + (n-1)b & b & \dots & a
\end{vmatrix} =[a+(n-1)b]\begin{vmatrix}
1 & b & \dots & b \\
1 & a & \dots & b \\
\vdots & \vdots & \ddots & \vdots \\
1 & b & \dots & a
\end{vmatrix}
```

```math
=[a+(n-1)b]\begin{vmatrix}
1 & 0 &\dots & 0 \\
1 & a-b & \dots & 0 \\
\vdots & \vdots & \ddots & \vdots \\
1 & 0 & \dots & a-b
\end{vmatrix} =[a+(n-1)b](a-b)^{n-1}
```

行和相等行列式：先统一加到第一列，提取第一列公因子，再用第一列减去其他列，化为主对角形行列式

```math
\begin{vmatrix}
1 & -1 & -1 & \dots & -1 \\
1 & a_1 \\
2 &  & a_2 \\
\vdots &  &  & \ddots \\
n &  &  &  & a_{n}
\end{vmatrix} = \begin{vmatrix}
\displaystyle1+\sum_{i=1}^{n} \frac{i}{a_{i}} & 0 & 0 & \dots & 0 \\
1 & a_1 \\
2 &  & a_2 \\
\vdots &  &  & \ddots \\
n &  &  &  & a_{n}
\end{vmatrix} = \left( 1 +\sum_{i=1}^{n} \frac{i}{a_{i}}\right) \prod_{i=1}^{n}a_{i}
```

爪型行列式：用每一行分别减去第一行，化成三角形行列式

### 1.3 范德蒙德行列式

```math
\begin{vmatrix}
1 & 1 & 1 & 1 \\
a_{1} & a_{2} & a_{3} & a_{4} \\
a_{1} ^{2} & a_{2}^{2} & a_{3}^{2} & a_{4}^{2} \\
a_{1} ^{3} & a_{2}^{3} & a_{3}^{3} & a_{4}^{3}
\end{vmatrix}=\prod_{1\leq i<j\leq 4}(a_{j}-a_{i})
```

化为范德蒙德行列式解题

```math
D = \begin{vmatrix}
a & b & c \\
b+c & a+c & a+b \\
a^2f & b^2f & c^2f
\end{vmatrix} =  \begin{vmatrix}
a & b & c \\
a+b+c & a+b+c & a+b+c \\
a^2f & b^2f & c^2f
\end{vmatrix}
```
```math
=-(a+b+c)f \begin{vmatrix}
1 & 1 & 1 \\
a & b & c \\
a^2 & b^2 & c^2
\end{vmatrix} = -(a+b+c)f(b-a)(c-a)(c-b)
```

### 1.4 分块行列式

```math
\begin{vmatrix}
A & O \\
O & B
\end{vmatrix} = \begin{vmatrix}
A & C \\
O & B
\end{vmatrix} = \begin{vmatrix}
A & O \\
D & B
\end{vmatrix} =|A||B|
```

```math
\begin{vmatrix}
O & A \\
B & O
\end{vmatrix} =\begin{vmatrix}
C & A \\
B & O
\end{vmatrix} =\begin{vmatrix}
O & A \\
B & D
\end{vmatrix}=(-1)^{mn}|A| |B|
```

```math
\begin{vmatrix}
A & B \\
C & D
\end{vmatrix} = |A| |D| - |B| |C|(当A可逆时)
```

拉普拉斯公式

```math
\left( \begin{array}{cc}

O & A \\

B & O

\end{array} \right)^* = \left| \begin{array}{cc}

O & A \\

B & O

\end{array} \right| \left( \begin{array}{cc}

O & A \\

B & O

\end{array} \right)^{-1} = |A||B| \left( \begin{array}{cc}

O & B^{-1} \\

A^{-1} & O

\end{array} \right) = \left( \begin{array}{cc}

O & |A|B^* \\

|B|A^{*} & O

\end{array} \right)
```

### 1.5 行列式展开定理

```math
A=\sum_{i=1}^{n}a_{1i}A_{1i}
```

替换法则：$M_{ij}=(-1)^{i+j}A_{ij}$；$A_{ij}=(-1)^{i+j}M_{ij}$

```math
当\ A=\begin{vmatrix}
a_{11} & a_{12} & a_{13} \\
a_{21} & a_{22} & a_{23} \\
a_{31} & a_{32} & a_{33}
\end{vmatrix} \ 时，\sum_{i=1}^{j} b_{i} A_{1i} = \begin{vmatrix}
b_{1} & b_{2} & b_{3} \\
a_{21} & a_{22} & a_{23} \\
a_{31} & a_{32} & a_{33}
\end{vmatrix}
```

## 2 矩阵常考题型

### 2.1 矩阵的乘法

```math
(a_{ij})_{m\times r}\times(b_{ij})_{r\times n} = (c_{ij})_{m\times n}，其中\ 
c_{ij} = \sum_{k=1}^{n} a_{ik} b_{kj} = a_{i1} b_{1j} + a_{i2} b_{2j} + \cdots + a_{in} b_{nj}
```

注意：左边列数=右边行数；一般不具备交换律 $AB\neq BA$

### 2.2 逆矩阵与伴随矩阵

逆矩阵求法：
```math
(A|E)\xrightarrow{r} (E|A^{-1})
```

伴随矩阵有如下性质：$A^{*}=|A|A^{-1}$

```math
A^* = \begin{pmatrix}
A_{11} & A_{21} & \cdots & A_{n1} \\
A_{12} & A_{22} & \cdots & A_{n2} \\
\vdots & \vdots & \ddots & \vdots \\
A_{1n} & A_{2n} & \cdots & A_{nn}
\end{pmatrix}
```

### 2.3 矩阵的高次幂

使用[相似对角化](#_5-%E7%9F%A9%E9%98%B5%E7%9B%B8%E4%BC%BC%E5%B8%B8%E8%80%83%E9%A2%98%E5%9E%8B)，求得可逆矩阵 $P$ 使得 $P^{-1}AP=\Lambda$，此时$A^{n}=P\Lambda^{n}P^{-1}$

秩1矩阵（如$r(A)=1$）可化为$A=\alpha \beta^{T}$，此时$A^{n}=\alpha \beta^{T} \alpha \dots\beta^{T}\alpha\beta^{T}=\alpha(\alpha,\beta)^{n-1}\beta^{T}=(\alpha,\beta)^{n-1}A$

### 2.4 矩阵的秩

```math
\begin{pmatrix} 
    ~ \\ ~ 
\end{pmatrix} 
\xrightarrow{r} 
\begin{pmatrix} 
    ~ \\ ~ 
\end{pmatrix}
```

通过初等行变换化为阶梯型矩阵，届时非零行数即为矩阵的秩

左乘列满秩矩阵不改变矩阵的秩：可用于坐标变换专题 

若 $\beta_{1},\beta_{2},\dots,\beta_{s}$ 在基 $\alpha_{1},\alpha_{2},\dots,\alpha_{t}$ 下的表示为 $\gamma_{1},\gamma_{2},\dots,\gamma _s$，即$\beta_{i}=(\alpha_{1},\alpha_{2},\dots,\alpha_{t})\gamma_{i},\ i=1,2,\dots,s$，则$(\beta_{1},\beta_{2},\dots,\beta_{s})=(\alpha_{1},\alpha_{2},\dots,\alpha_{t})(\gamma_{1},\gamma_{2},\dots,\gamma_{s})$
此时若 $(\gamma_{1},\gamma_{2},\dots,\gamma_{s})$ 列满秩，即 $\gamma_{1},\gamma_{2},\dots,\gamma_{s}$ 线性无关，则$r(\beta_{1},\beta_{2},\dots,\beta_{s})=r(\alpha_{1},\alpha_{2},\dots,\alpha_{t})$. <span id="block-77b832"></span>

### 2.5 矩阵方程

```math
\begin{cases}

AX = B \\

XA = B \\

AXB=C

\end{cases}
```

$AX=B$ 问题：

- $A$可逆时，可化为$X=A^{-1}B$，再通过$(A|B)\xrightarrow{r}(E|A^{-1}B)$求得；

- $A$不可逆时，可通过列分块的方式，化为$A(x_{1},x_{2},\dots,x_{s})=(b_{1},b_{2},\dots ,b_{s})$，分别求解$Ax_{i}=b_{i},\ i=1,2,\dots,s$，最后表示出$X=(x_{1},x_{2},\dots,x_{s})$

$XA=B$ 问题：

- $A$可逆时，可化为$X=BA^{-1}$
- $A$不可逆时，进行转置操作，化为$(XA)^{T}=B^{T}$，即$A^{T}X^{T}=B^{T}$，再通过上文方法求得$X^{T}$，进而求得$X$

$AXB=C$ 问题：

- $A$、$B$均可逆时，可化为$X=A^{-1}BC^{-1}$
- $A$、$B$均不可逆时，先设$Y=XB$，通过上文方法求得$AY=C$的解，再将解代入$XB=Y$用上文方法求得$X$的解

## 3 向量常考题型

### 3.1 判断向量组线性相关性

通过行秩判断：一般用于具体向量
- 线性相关：$r(\alpha_{1},\alpha_{2},\dots,\alpha_{m})<m$
- 线性无关：$r(\alpha_{1},\alpha_{2},\dots,\alpha_{m})=m$
- 矩阵的秩=矩阵的行秩

通过定义判断：一般用于抽象向量
- 线性相关：存在不全为零的数 $k_{1},k_{2},\dots,k_{m}$，使得 $k_{1}\alpha_{1}+k_{2}\alpha_{2}+\dots+k_{m}\alpha_{m}=0$.
- 线性无关：$k_{1}\alpha_{1}+k_{2}\alpha_{2}+\dots+k_{m}\alpha_{m}=0$，当且仅当$k_{1}=k_{2}=\dots=k_{m}=0$.

### 3.2 向量的线性表示

求 $k_{1},k_{2},\dots ,k_{m}$ 使得 $k_{1}\alpha_{1}+k_{2}\alpha_{2}+\dots+k_{m}\alpha_{m}=\beta$. 也即求 $Ax=\beta$，其中$A=(\alpha_{1},\alpha_{2},\dots,\alpha_{m})$，$x=(x_{1},x_{2},\dots,x_{m})^{T}$

### 3.3 极大线性无关组

将向量拼成矩阵$A=(\alpha_{1},\alpha_{2},\dots,\alpha_{m})$，再通过初等行变换化为阶梯型。主元所在列对应原向量组成极大线性无关组 $(\alpha_{i_{1}},\alpha_{i_{2}},\dots,\alpha_{i_{r}})$

之后对矩阵进行初等行变换 $(\alpha_{i_{1}},\alpha_{i_{2}},\dots,\alpha_{i_{r}}|\alpha_{j})\xrightarrow{r} (E_{r}|\gamma_{j}),\ 1\leq j\leq m$ 可以将 $a_{j}$ 在基 $(\alpha_{i_{1}},\alpha_{i_{2}},\dots,\alpha_{i_{r}})$ 下的坐标 $\gamma_{j}$.

## 4 方程组常考题型

### 4.1 线性方程组解的情况

```math
Carmer法则，对\ Ax=0： \begin{cases}
|A| \neq 0 & 即\ r(A) = n & \text{仅有零解} \\
|A| = 0 & 即\ r(A) < n & \text{无穷多解} \\
\end{cases}
```

```math
非齐次线性方程组 \ Ax=b \ 解的情况： \begin{cases}
r(A) = r(A | b) = n & \text{仅有唯一解} \\
r(A) = r(A | b) < n & \text{无穷多解} \\
r(A) < r(A | b) & \text{无解}
\end{cases}
```

### 4.2 方程组基础解系求法

对增广矩阵 $(A|b)$ 进行初等行变换化为阶梯型矩阵，此时每个非零行第一个非零元素所在列 $(i_{1},i_{2},\dots,i_{r})$ 对应的未知元 $(x_{i_{1}},x_{i_{2}},\dots,x_{i_{r}})$ 称为主元，除了主元之外的未知元称为自由变量。令自由变量为任意常数，即可写出通解。

对其导出组 $Ax=0$，令自由未知量其中一个为 1，其余为 0，可以依此求出所有主元在此情况下的解。

依次令 $n-r$ 个自由未知量分别为 1，可以求出  $n-r$ 个线性无关的导出组的解。此时这  $n-r$ 个解便构成了 $Ax=0$ 的一组基础解系。

基础解系的判定：
- 若向量组 $\xi_{1},\xi_{2},\dots,\xi_{n}$ 满足以下三个条件，则q其为该齐次方程组的基础解系
	- ①均是 $Ax=0$ 的解；②向量组线性无关(不存在多余向量）；③共有 $n-r(A)$ 个
- 故任意 $n-r(A)$ 个线性无关的解向量，都可以组成 $Ax=0$ 的基础解系，基础解系并不唯一。
- 可以通过 [左乘列满秩矩阵不改变矩阵的秩](/linear-algebra#block-77b832) 快速判断一组基础解系的线性组合是否仍为其基础解系。

### 4.3 方程组通解求法

方程组 $Ax=0$ 的任意解的线性组合也为 $Ax=0$ 的解，如 $\xi_{1},\xi_{2},\dots,\xi_{s}$ 是 $Ax=0$ 的基础解系，则 $\displaystyle\left\{ \left.\sum_{i=1}^{s}k_{i}\xi_{i} \right| k_{i} \in \mathbb{F},\ i=1,2,\dots,s\right\}$ 为 $Ax=0$ 的解集.

方程组 $Ax=b$ 的任意特解与其导出组 $Ax=0$ 的任意解的和也是 $Ax=b$ 的解，如 $\eta$ 是 $Ax=b$ 的特解，则 $\displaystyle\left\{ \eta+\left.\sum_{i=1}^{s}k_{i}\xi_{i} \right| k_{i} \in \mathbb{F},\ i=1,2,\dots,s\right\}$ 为 $Ax=0$ 的解集.

通解的判定：
- 不难发现，$Ax=b$ 的任意解的系数和为 1 的线性组合也为 $Ax=b$ 的解；系数和为 0 的线性组合总为 $Ax=0$ 的解。如 $\eta_{1},\eta_{2},\dots,\eta_{n}$ 是 $Ax=b$ 的解，则 $\displaystyle\sum_{i=1}^{n}k_{i}\eta_{i},\ \left( \sum_{i=1}^{n}k_{i}=1 \right)$ 也为 $Ax=b$ 的解，$\displaystyle\sum_{i=1}^{n}k_{i}\eta_{i},\ \left( \sum_{i=1}^{n}k_{i}=0 \right)$ 总为 $Ax=0$ 的解.

```text

@startuml
!theme plain


start

:增广矩阵;
->初等行变换;
:阶梯型矩阵;
->;
if (r(A) = r(A, b)) then (否)
  :无解;
  stop
else (是)
  ->是：初等行变换;
  :行最简矩阵;
  
  if (r(A) = r(A,b) = n?) then (是)
    :有唯一解;
    stop
  else (否)
    :有无穷多解;
    ->令自由变量为 k;
    :写出通解;
    stop
  endif
endif

@enduml
```

## 5 矩阵相似常考题型

### 5.1 求特征值/特征向量、相似对角化梗概

```math
A\xi=\lambda \xi
```
求特征值：令$|\lambda E-A|=0$求得特征值$\lambda_{1},\lambda_{2},\dots,\lambda_{n}$

求特征向量：将每一个特征值代入$(\lambda_{i} E-A)x=0,\ i=1,2,\dots,n$，求得$\xi_{1},\xi_{2},\dots,\xi_{n}$

相似对角化：写出 $P = (\xi_{1},\xi_{2},\dots,\xi_{n})$，$\Lambda = \begin{pmatrix} \lambda_{1} \\ & \lambda_{2} \\ & & \ddots \\ & & & \lambda_{n} \end{pmatrix}$

### 5.2 特征值、特征向量性质

```math
\begin{cases}
\lambda_1 \lambda_2 \cdots \lambda_n = |A| \\
\lambda_1 + \lambda_2 + \cdots + \lambda_n = trA
\end{cases}
```

```math
A可逆\Longleftrightarrow|A|\neq 0\Longleftrightarrow A不存在0特征值
```
相关矩阵的特征值与特征向量：
```math
\begin{array}{|c|c|c|c|c|c|c|}
\hline
\text{矩阵} & A & aA + bE & A^n & A^{-1} & A^* & A^T  & f(A)\\
\hline
\text{特征值} & \lambda & a\lambda + b & \lambda^n & \frac{1}{\lambda} & \frac{|A|}{\lambda} & \lambda & f(\lambda) \\
\hline
\text{特征向量} & \xi & \xi & \xi & \xi & \xi & -  & \xi\\
\hline
\end{array}
```

### 5.3 相似对角化

矩阵 $A$ 可以相似对角化的充要条件：$A$ 有 $n$ 个线性无关的特征向量

特殊的一定可以相似对角化的矩阵：

- 实对称矩阵
- 秩一矩阵，且$tr(A)\neq0$
- 三角矩阵，且对角线上元素各不相等
- 特征值无重根的矩阵

```mermaid
graph LR
    subgraph 特征值
        L1($$λ_1$$)
        L2("$$λ_2$$")
        Li("$$λ_i  \cdots λ_{i+k}$$")
        Ln("$$λ_n$$")
    end

    subgraph 回代
        S1["$$(A-λ_1E)x=0$$"]
        S2["$$(A-λ_2E)x=0$$"]
        Si["$$(A-λ_iE)x=0$$"]
        Sn["$$(A-λ_nE)x=0$$"]
    end

    subgraph 特征向量
        X1["$$ξ_1$$"]
        X2["$$ξ_2$$"]
        Xi["$$ξ_i \cdots ξ_{i+k}$$"]
        Xn["$$ξ_n$$"]
    end

    L1 --> S1 --> X1
    L2 --> S2 --> X2
    Li --> Si --> Xi
    Ln --> Sn --> Xn
```

### 5.4 相似的性质

相似的定义：设 $A,\ B$ 都是 $n$ 阶矩阵，若存在可逆矩阵 $P$ 使得$P^{-1}AP=B$, 则称矩阵$A$与$B$相似.

相似矩阵的数值型性质相等：当 $A \sim B$ 时，有

```math
\begin{cases}
tr(A) = tr(B) \\
|A| = |B| \\
r(A) = r(B) \\
\lambda_A = \lambda_B \\
|A - \lambda E| = |B - \lambda E|
\end{cases}
```

### 5.5 对称矩阵的相似对角化

对称矩阵 $A$ 必定可相似对角化

```mermaid
graph LR
    A[λ₁] --> B["$$(A−λ_1E)x=0$$"] --> I[ξ₁] --"单位化"--> M[e₁]
    C[λ₂] --> CB["$$(A−λ_2E)x=0$$"] --> CI[ξ₂] --"单位化"--> CM[e₂]
    E["$$λ_i \cdots λ_{i+k}$$"] --> F["$$(A−λ_{i}E)x=0$$"] --> J["$$ξ_i \cdots ξ_{i+k}$$"] --"正交化单位化"--> O["$$e_i \cdots e_{i+k}$$"]
    G["$$λ_n$$"] --> H["$$(A−λ_nE)x=0$$"] --> K["$$ξ_n$$"] --"单位化"--> S["$$e_n$$"]

    subgraph 特征值
        A
        C
        
        E
        G
        
        
        
    end

    subgraph 特征向量
        I
        J
        K
        CI
    end

    
```

此时令 $Q=(e_{1},e_{2},\dots,e_{n})$ 即为正交矩阵，$\Lambda= \begin{pmatrix} \lambda_{1} \\ & \lambda_{2} \\ & & \ddots \\ & & & \lambda_{n} \end{pmatrix}$，则有 $Q^{-1}AQ=\Lambda$

## 6 二次型常考题型

### 6.1 二次型的矩阵形式

```math
f(x_{1},x_{2},\dots,x_{n})=\sum_{1\leq i\leq j\leq n}^{}a_{ij}x_{i}x_{j}
```

```math
\begin{array}{c|cccc}
 & x_1 & x_2 & \dots & x_n \\
\hline
x_1 & a_{11} & \dfrac{a_{12}}{2} & \dots & \dfrac{a_{1n}}{2} \\
x_2 & \dfrac{a_{12}}{2} & a_{22} & \dots & \dfrac{a_{2n}}{2} \\
\vdots  & \vdots  & \vdots  & \ddots & \vdots \\
x_n & \dfrac{a_{1n}}{2} & \dfrac{a_{2n}}{2} & \dots  & a_{nn}
\end{array}
```

### 6.2 二次型的秩

```math
\begin{pmatrix} 
    ~ \\ ~ 
\end{pmatrix} 
\xrightarrow{r} 
\begin{pmatrix} 
    ~ \\ ~ 
\end{pmatrix}
```

### 6.3 正交变换为标准型

将 $A$ 正交相似对角化，之后令 $x=Qy$ 化为标准型 $f=\lambda_{1}y_{1}+\lambda_{2}y_{2}+\dots+\lambda_{n}y_{n}$

### 6.4 配方法化为标准型

当 $f$ 为含有交叉项的二次型时，可化为标准型$f=k_{1}(x_{1}-?x_{2}-\dots-?x_{n})^{2}+k_{2}(x_{2}-?x_{3}-\dots-?x_{n})+\dots+k_{n}x_{n}^{2}$

### 6.5 惯性定理/规范形

规范型：将标准型前的系数全部化为1/-1/0

经过可逆线性变换之后（如配方法、正交变换）
- 秩不变
- 正负惯性指数恒不变
- 正负特征值个数不变

惯性指数：
- 正惯性指数 $p$ =标准形正平方项的个数=正特征值的个数=规范形“1”的个数
- 负惯性指数 $q$ =标准形负平方项的个数=负特征值的个数=规范形“－1”的个数

二次型矩阵的秩：$r(A)=p+q$
### 6.6 正定二次型

设二次型 $f=x^{T}Ax$ 为正定二次型，若 $f>0,\ \forall x\neq0$.

用顺序主子式均$>0$判断是否为正定二次型

```math
\text{对称矩阵} A \text{正定} \iff
\begin{cases}
1. f = x^T A x \geq 0, \text{当且仅当 } x = 0, f = 0 \\
2. 顺序主子式均 > 0 \\
3. 正惯性指数 = n (或 \lambda_i 均 > 0) \\
4. A \text{与 } E \text{合同} \left\{
\begin{aligned}
P^T A P &= E \\
C^T E C &= A \Rightarrow A = C^T C
\end{aligned}
\right.
\end{cases}
```

对于矩阵$A = \begin{pmatrix}a_{11} & a_{12} & \cdots & a_{1n} \\a_{21} & a_{22} & \cdots & a_{2n} \\\vdots & \vdots & \ddots & \vdots \\a_{n1} & a_{n2} & \cdots & a_{nn}\end{pmatrix}$，其顺序主子式
```math
a_{11} > 0, \left| \begin{array}{ccc}
a_{11} & a_{12} & \cdots \\
a_{21} & a_{22} & \cdots \\
\vdots & \vdots & \ddots \\
a_{n1} & a_{n2} & \cdots \\
\end{array} \right| > 0, \ldots, \left| \begin{array}{ccccc}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{n1} & a_{n2} & \cdots & a_{nn} \\
\end{array} \right| > 0
```
