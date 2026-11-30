---
title: 数学：自底向上的探索
description: 顺着历史问题与逻辑危机的脉络，从高中数学出发，一步步理清极限、实数、集合与微积分的底层根基。
order: 0
---

## 当前探索地图

下面这张图只记录我们已经实际走过的推理主线，以及在 1872 年这个历史节点上自然展开的两条分叉路径。远处尚未讨论的内容留待进入时再展开。

```mermaid
flowchart TD
    A["1734 贝克莱危机\n无穷小：已逝量的幽灵"] --> B["1820s–1860s 极限与连续\nLimit & Continuity (ε-δ 精度挑战)"]
    B --> C["边界检验与反例\n逻辑取反 · 双路径 · 阻尼震荡 · 有界/收敛/发散"]
    C --> D["1817–1872 有理数的针孔\n单调有界序列在 Q 中踩空"]
    D --> E["1872 实数集 R 的严格构造\nCauchy Sequence · Dedekind Cut · 完备有序域"]
    E --> F["分叉 A（向地下深挖 · 待探索）\n1874 康托尔集合论：不同大小的无穷"]
    E --> G["分叉 B（回地面盖楼 · 下一步）\n微积分：Derivative · Differential · Integral"]

    style A fill:#f2efe7,stroke:#5e5a51,color:#1c1b18
    style B fill:#f2efe7,stroke:#1d4e5f,color:#1c1b18
    style C fill:#f2efe7,stroke:#1d4e5f,color:#1c1b18
    style D fill:#f2efe7,stroke:#1d4e5f,color:#1c1b18
    style E fill:#e6eff2,stroke:#1d4e5f,stroke-width:2px,color:#1c1b18
    style F fill:#fbf9f4,stroke:#a84a28,stroke-dasharray: 5 4,color:#5e5a51
    style G fill:#fbf9f4,stroke:#1d4e5f,stroke-width:2px,stroke-dasharray: 5 4,color:#1d4e5f
```

## 已走过的路径

- [从“已逝量的幽灵”到实数地基](/mathematics/from-ghosts-to-reals/)：记录从 1734 年对导数约分漏洞的质疑出发，一路经由 $\varepsilon$-$\delta$ 极限、逻辑取反、震荡收敛反例，直至 1872 年用集合构造完备实数集 $\mathbb{R}$ 并证明不存在非零无穷小的完整推理。

## 站在 1872 年的两条分叉

把实数地基补牢之后，历史在眼前裂出两条同样重要的路：

### 分叉 A：向地下继续深挖（待探索）

为了避免循环定义，1872 年的康托尔（Georg Cantor）和戴德金（Richard Dedekind）被迫把**无穷多个有理数**打包成集合，当作单个实数来运算。两年后（1874 年），康托尔顺势创立**集合论（Set Theory）**，提出了一个震撼当时数学界的问题：

> 自然数集 $\mathbb{N}$、有理数集 $\mathbb{Q}$、实数集 $\mathbb{R}$ 都有无穷多个元素——**这些“无穷（infinity）”是一样大的吗？**

### 分叉 B：回到地面搭建微积分（下一步进入）

既然实数集 $\mathbb{R}$ 已经严丝合缝、没有针孔，极限也已经严格定义，我们可以回到最初的起点，重新自底向上搭起微积分的大厦：

> 先从英文原名的来历切入，理清**导数（derivative）**、**微分（differential）**与**积分（integral）**各自在命名什么动作，再一路推演到微积分基本定理、多元函数与偏微分方程。

## 当前悬留的思考题

以下两个问题在讨论中提出，尚未一起展开作答，留作随时回看的检验点：

1. 将衰减震荡函数 $g(h) = h \sin\!\left(\dfrac{1}{h}\right)$（$h \neq 0$）在零点补上 $g(0) = 0$ 后，它在 $0$ 处连续；它在 $0$ 处**有没有导数（derivative）**？
2. 1960 年代允许非零无穷小存在的**超实数（hyperreal numbers）**仍然满足加减乘除（Field）和比大小（Ordered）；对照阿基米德性质的 4 行反证法，它必然放弃了实数三条地基中的哪一条？
