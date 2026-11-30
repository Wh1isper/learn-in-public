---
title: 从“已逝量的幽灵”到实数地基
description: 沿 1734–1872 年的历史脉络，走过无穷小危机、极限与连续的严格化、震荡反例，直到用集合补满有理数的缝隙。
order: 10
---

## 一、1734 年的逻辑危机：已逝量的幽灵

高中计算 $f(x) = x^2$ 在 $x = 1$ 处的瞬时变化率——也就是**导数（derivative）**——时，先给自变量一个很小的增量 $h$，写出平均变化率（**差商，difference quotient**）：

$$
\frac{f(1+h) - f(1)}{h} = \frac{(1+h)^2 - 1^2}{h} = \frac{2h + h^2}{h} = 2 + h.
$$

随后常常顺手“令 $h = 0$”，得到 $2$。

1734 年，乔治·贝克莱（George Berkeley）在 *The Analyst*（《分析学家》）中，针对牛顿用类似手法求 $x^n$ 变化率的推导，指出了一个尖锐的自相矛盾：

1. 把 $\dfrac{2h + h^2}{h}$ 约分变成 $2 + h$ 时，**必须要求 $h \neq 0$**，否则分母为零，除法非法；
2. 把 $2 + h$ 变成 $2$ 时，又**让 $h = 0$**，将增量扔掉。

贝克莱称这种既非零、又被当成零处理的**无穷小（infinitesimal）**为 *"the Ghosts of departed Quantities"*（已逝量的幽灵）。

### 我们的第一直觉与两条路线

面对这个质问，最诚实的直觉是：**只要 $h \neq 0$，表达式 $2 + h$ 就永远不等于 $2$，它就是 $2 + \delta$。**

这条直觉并非错误：

- 莱布尼茨（Leibniz）正是沿着无穷小的直觉思考的；
- 1960 年代，亚伯拉罕·罗宾逊（Abraham Robinson）构造出比实数更庞大的**超实数（hyperreal numbers）**，建立了严谨的**非标准分析（Non-standard Analysis）**——在超实数中，算式确实严格等于 $2 + \delta$，再通过取标准部分（standard part）得到 $2$。

但在普通**实数（real numbers, $\mathbb{R}$）**中，不存在“比 $0$ 大、又比一切正实数都小”的数。因此，19 世纪的柯西（Cauchy）与魏尔斯特拉斯（Weierstrass）选择了**换题**。

---

## 二、精度挑战游戏：极限（Limit）与逻辑取反

### 1. ε-δ 定义：不再代入 h = 0

承认只要 $h \neq 0$，$2 + h$ 就不等于 $2$。我们不再问“代入某个神秘值后等于几”，而是改成一场**精度挑战游戏**：

> 判定 $\lim_{h \to 0} E(h) = L$ 的规则：
> - **挑战者**任选一个正的误差门槛 $\varepsilon > 0$（epsilon）；
> - **防守者**必须给出一个安全半径 $\delta > 0$（delta），使得**只要 $0 < |h| < \delta$**（始终不取 $h = 0$），就全部满足 $|E(h) - L| < \varepsilon$。

用这个规则检验 $2 + h$：

- **候选 $L = 2.0001$ 被淘汰**：挑战者取 $\varepsilon = 0.00001$。无论防守者把 $\delta$ 缩得多小，取 $h = \min(\delta/2, 0.00001)$ 后，$2 + h$ 距离 $2.0001$ 仍在 $0.00009$ 左右，超出误差门槛。
- **候选 $L = 2$ 永远必胜**：对任意 $\varepsilon > 0$，防守者只需取 $\delta = \varepsilon$。只要 $0 < |h| < \varepsilon$，就有 $|(2+h) - 2| = |h| < \varepsilon$。

整个过程里 $h$ 从未等于 $0$，也未含糊舍弃误差，却唯一锁死了目标值 $2$。这个唯一经受住全部精度挑战的实数 $L$，称为**极限（limit）**。

### 2. “极限不存在”的严格定义

数学上不为“不存在”另造概念，而是对“极限存在”的量词陈述做**逻辑取反（logical negation）**：

- **极限存在（exists）**：
  $$
  \exists L \in \mathbb{R},\ \forall \varepsilon > 0,\ \exists \delta > 0,\ \forall h\ \bigl(0 < |h| < \delta \implies |E(h) - L| < \varepsilon\bigr).
  $$
- **极限不存在（does not exist）**（$\exists$ 与 $\forall$ 逐项互换，结论取反）：
  $$
  \forall L \in \mathbb{R},\ \exists \varepsilon > 0,\ \forall \delta > 0,\ \exists h\ \bigl(0 < |h| < \delta \text{ 且 } |E(h) - L| \ge \varepsilon\bigr).
  $$

以 $E(h) = \dfrac{|h|}{h}$ 为例（$h > 0$ 时取 $1$，$h < 0$ 时取 $-1$）：无论防守者选哪个实数 $L$，挑战者固定取 $\varepsilon = 0.5$。对任意 $\delta > 0$，区间 $0 < |h| < \delta$ 内同时包含 $h_1 = +\delta/2$（值为 $1$）和 $h_2 = -\delta/2$（值为 $-1$）。因为 $1$ 与 $-1$ 相距 $2$，两者不可能同时离 $L$ 小于 $0.5$，必有一个超标。故极限不存在。

### 3. 找反例的实用技巧：双路径检验

直接用定义跟所有实数 $L$ 逐一搏斗往往很繁琐。更省力的办法是找**两条都走向 $0$ 的非零序列**，让它们对应的输出走向两个不同的值：

例如 $f(h) = \sin\!\left(\dfrac{1}{h}\right)$ 在 $h \to 0$ 时：

- 沿 $h_n = \dfrac{1}{\frac{\pi}{2} + 2n\pi} \to 0$，输出恒为 $1$；
- 沿 $h_n' = \dfrac{1}{-\frac{\pi}{2} + 2n\pi} \to 0$，输出恒为 $-1$。

两条路径结果不同，无需分类讨论 $L$，直接判定极限不存在。

---

## 三、校准直觉：连续、震荡与三个易混术语

### 1. 极限不以连续为前提

看一个在零点“挖洞并挪走”的函数：

$$
g(h) =
\begin{cases}
2 + h, & h \neq 0, \\
999, & h = 0.
\end{cases}
$$

它在 $h = 0$ 处明显不连续（discontinuous），但因为极限只看 $0 < |h| < \delta$、完全不看 $h = 0$ 的取值，它的极限依然是 $2$。

因此正确的因果顺序是：**先定义极限（limit），再用极限定义连续（continuity）**——函数在 $a$ 点连续，指 $\lim_{x \to a} f(x)$ 存在，**且**恰好等于 $f(a)$。

### 2. 日常“逼近”直觉的两个盲区

- **“越来越近”不等于“极限是它”**：数列 $1.1,\ 1.01,\ 1.001,\ 1.0001,\ \dots$ 每一步都离 $0$ 更近，但它离 $0$ 的距离永远超过 $1$，无法进入 $0$ 周围任意小的误差圈；它的极限是 $1$，不是 $0$。
- **不要求单调靠近，也允许原地不动**：常函数 $f(x) = 5$ 误差恒为 $0 < \varepsilon$，极限是 $5$；交错数列 $1, -\frac{1}{2}, +\frac{1}{3}, -\frac{1}{4}, \dots$ 左右横跳，同样收敛到 $0$。

### 3. 震荡也能收敛：阻尼波与三种边界情形

给震荡函数 $\sin\!\left(\dfrac{1}{h}\right)$ 乘上趋近于 $0$ 的系数 $h$，得到**阻尼震荡（damped oscillation）**：

$$
g(h) = h \cdot \sin\!\left(\frac{1}{h}\right).
$$

因为 $\left|\sin\!\left(\dfrac{1}{h}\right)\right| \le 1$，它被夹在两条直线之间：

$$
-|h| \le h \cdot \sin\!\left(\frac{1}{h}\right) \le |h|.
$$

对任意 $\varepsilon > 0$，取 $\delta = \varepsilon$ 即可把波彻底关进 $(-\varepsilon, +\varepsilon)$ 内，因此 $\lim_{h \to 0} h\sin\!\left(\dfrac{1}{h}\right) = 0$。这种上下夹压的方法称为**夹逼定理（Squeeze Theorem）**。

如果震荡中途“有时变大、有时缩小”，分三种情形判定：

1. **前期剧烈变大，但从某一步后彻底缩小**（如 $1, 10, 1000, -99999, \frac{1}{5}, -\frac{1}{6}, \dots$）：极限只看**最终（eventually）**表现，**有极限**。
2. **一路无数次反弹变大，但每次反弹的波峰本身缩向 $0$**（如 $\frac{1}{2}, \mathbf{1}, \frac{1}{4}, \mathbf{\frac{1}{2}}, \frac{1}{8}, \mathbf{\frac{1}{4}}, \dots$）：一旦波峰落入误差圈，后续再也冲不出去，**有极限**。
3. **无论走多远，偶尔还会弹回某个固定高度**（例如平时为 $0$，但每到第 $10, 100, 1000, \dots$ 项跳一下到 $0.001$）：只要误差圈取 $\varepsilon = 0.0005$ 就永远关不住，**没有极限**。

### 4. 修正误解：有界、收敛与发散

此前我们曾把有极限直觉地概括为“在某个区间里稳定”。把“某个固定区间”拧紧为“任意小的区间”后，三个易混英文词的边界彻底清楚：

| 英文术语 | 中文译名 | 准确含义 | 例子 |
| --- | --- | --- | --- |
| **Bounded** | 有界 | 能被关在**某一个固定大小**的区间内，不冲向无穷 | $1, -1, 1, -1, \dots$（关在 $[-1, 1]$ 内） |
| **Convergent** | 收敛 | 有极限：对目标 $L$ 周围**任意小**的区间，最终都完全落入其中 | $\frac{1}{2}, 1, \frac{1}{4}, \frac{1}{2}, \dots \to 0$ |
| **Divergent** | 发散 | **不收敛**（没有极限）：包括冲向无穷，也包括有界却停不下来的震荡 | $1, -1, 1, -1, \dots$ 以及稀疏跳到 $0.001$ 的数列 |

---

## 四、1817–1872 年：历史顺序、有理数的针孔与实数构造

### 1. 历史发明顺序 vs 现代逻辑顺序

数学大厦并不是从最底层按图纸盖起来的，而是**先盖了二楼，发现地板晃动，再钻到地下室补浇地基**：

```mermaid
flowchart LR
    S["集合论\nSet Theory (1874)"] --> R["实数构造\nReal Numbers (1872)"]
    R --> L["极限与连续\nLimit (1820s–1860s)"]
    L --> C["微积分\nCalculus (17 世纪末)"]
```

历史上是从右往左倒着补地基；现代自底向上的逻辑体系则是从左往右逐层建造。

### 2. 有理数 ℚ 里的踩空

1817 年，波尔查诺（Bernard Bolzano）在试图不靠画图直觉严格证明**介值定理（Intermediate Value Theorem）**时发现：函数 $f(x) = x^2 - 2$ 满足 $f(1) = -1 < 0$、$f(2) = 2 > 0$，且在有理数 $\mathbb{Q}$ 上处处连续，但在 $\mathbb{Q}$ 里根本没有满足 $f(c) = 0$ 的点（因为 $\sqrt{2} \notin \mathbb{Q}$）。

换一个更直接的视角看：把 $\sqrt{2}$ 的小数一位一位写下来：

$$
1,\quad 1.4,\quad 1.41,\quad 1.414,\quad 1.4142,\quad 1.41421,\ \dots
$$

这串数的每一项都是有理数，它**有界（bounded）**（永远不超过 $2$），且**单调递增（monotonically increasing）**（绝不震荡）。可在有理数 $\mathbb{Q}$ 里，它奔向的极限根本不存在——有理数轴满是看不见的针孔。

### 3. 1872 年的破局：绕开循环定义

如果还没有造出 $\sqrt{2}$，就不能说“$\sqrt{2}$ 是这串数的极限”，否则属于**循环定义（circular definition）**。

1872 年，两位德国数学家分别只用有理数 $\mathbb{Q}$ 和集合，硬生生把实数“造”了出来：

- **康托尔（Georg Cantor）的柯西序列构造**：
  1. 先只看数列内部：如果往后任意两项的间距 $|a_m - a_n|$ 都能小于任意 $\varepsilon > 0$，称为**柯西序列（Cauchy sequence）**，这不依赖任何未知极限；
  2. 直接把“逼近同一个位置的柯西序列”打包成一个对象：若两条序列对应项之差 $a_n - b_n \to 0$（注意 $0 \in \mathbb{Q}$ 早就存在，不循环），就把它们归入同一个**等价类（equivalence class）**；
  3. 每一个这样的等价类，就是一个**实数（real number）**。
- **戴德金（Richard Dedekind）的分割构造**：
  把 $\mathbb{Q}$ 切成左右两个集合，要求左边每个数都小于右边每个数（**戴德金分割，Dedekind cut**）；比如把所有满足 $x \le 0$ 或 $x^2 < 2$ 的有理数放左边，其余放右边，这把“切口”本身就定义为 $\sqrt{2}$。

为了让实数与极限摆脱循环，数学家不得不把**无穷集合（infinite set）**当作独立对象来操作——这直接催生了两年后（1874 年）康托尔的集合论。

### 4. 0.999... = 1：朴素过程与数学等号

比较两条有理数柯西序列：
- 序列 $A$：$1,\ 1,\ 1,\ 1,\ \dots$
- 序列 $B$：$0.9,\ 0.99,\ 0.999,\ 0.9999,\ \dots$

它们的对应项之差为 $0.1,\ 0.01,\ 0.001,\ 0.0001,\ \dots \to 0$，因此在康托尔构造中落入同一个等价类。

- **朴素地看**，人们把 $0.999\dots$ 想象成不断往后添 $9$ 的动态过程，它每一步都比 $1$ 少一点；
- **在实数定义上**，$0.999\dots$ 并非动态过程，而是指向那个唯一锁定的实数对象。

这里的等号并非无意义的强行规定，而是与小学分数的 $\dfrac{1}{2} = \dfrac{2}{4}$ 完全相同的机制：$(1, 2)$ 与 $(2, 4)$ 作为整数对并不同，但按**等价关系（equivalence relation）**打包后，它们满足**良定义（well-defined）**——无论拿哪一个代表去做加减乘除与比大小，结果都落在同一个目标等价类中，没有任何算术规则能区分两者。

---

## 五、“既然没有缝隙”：完备性与 4 行反证法

从公理化视角看，**实数集 $\mathbb{R}$** 可以由三条地基唯一确定（称为**完备有序域，complete ordered field**）：

1. **域（Field）**：可做加、减、乘及非零除法；
2. **有序（Ordered）**：任意两数可比大小，且与加乘法相容；
3. **完备性（Completeness）**：任何有上界（upper bound）的非空实数子集，都存在**最小上界（least upper bound / supremum）**。

有理数 $\mathbb{Q}$ 已经满足前两条；第 3 条完备性才是 $\mathbb{R}$ 真正“没有缝隙”的原因。仅靠第 3 条，4 行就能严格证明**阿基米德性质（Archimedean property）**——实数中绝不存在非零无穷小：

1. **假设反面成立**：存在正实数 $\delta > 0$，对所有自然数 $n \in \mathbb{N}$ 均有 $\delta < \dfrac{1}{n}$；
2. 取倒数，得对所有 $n \in \mathbb{N}$ 均有 $n < \dfrac{1}{\delta}$，即自然数集 $\mathbb{N}$ 在 $\mathbb{R}$ 中有上界 $\dfrac{1}{\delta}$；
3. 由**完备性**，$\mathbb{N}$ 必有一个**最小上界** $M$（所有自然数都 $\le M$）；
4. 因 $M$ 最小，$M - 1$ 不是上界，故存在某个自然数 $k > M - 1$，两边加 $1$ 得
   $$
   k + 1 > M.
   $$
   但 $k + 1 \in \mathbb{N}$，冲破了上界 $M$，**矛盾**。

因此，在实数集 $\mathbb{R}$ 中，$1 - 0.999\dots$ 既然非负又小于一切 $\dfrac{1}{10^n}$（从而小于一切 $\dfrac{1}{n}$），就不可能是正数，只能严格等于 $0$。

---

## 六、留下的问题与两条分叉

### 尚待共同解答的两个检验题

1. 补洞后的衰减波 $g(h) = h \sin\!\left(\dfrac{1}{h}\right)$（$h \neq 0$）、$g(0) = 0$ 在零点连续；按差商 $\dfrac{g(h) - g(0)}{h}$ 计算，它在零点有没有导数？
2. 1960 年代允许非零无穷小存在的**超实数（hyperreal numbers）**仍然满足域（Field）与有序（Ordered）两条性质；结合上面的 4 行反证法，它必然放弃了三条地基中的哪一条？

### 接下来的两条路径分叉

- **分叉 A（向地下深挖 · 待探索）**：顺着 1874 年康托尔集合论，比较自然数 $\mathbb{N}$、有理数 $\mathbb{Q}$ 与实数 $\mathbb{R}$ 的无穷大小。
- **分叉 B（回地面盖楼 · 下一步）**：从英文词源出发理解**导数（derivative）**、**微分（differential）**与**积分（integral）**，自底向上重建微积分。

---

## 参考与历史出处

本笔记依据下列历史原典的脉络整理，其中的例子（如 $f(x) = x^2$ 在 $x = 1$ 处的特例、精度挑战游戏比喻、三种震荡边界对比）属于帮助理解的教学重构与本次对话中的实际推导：

1. George Berkeley, *The Analyst: or, a Discourse Addressed to an Infidel Mathematician* (1734)：对牛顿流数法与增量消失（"ghosts of departed quantities"）的批判。
2. Bernard Bolzano, *Rein analytischer Beweis des Lehrsatzes, dass zwischen je zwey Werthen, die ein entgegengesetzes Resultat gewähren, wenigstens eine reelle Wurzel der Gleichung liege* (1817)：不依赖几何直觉的介值定理纯分析证明尝试。
3. Augustin-Louis Cauchy, *Cours d'Analyse* (1821)：以极限为基础重建分析学的开端。
4. Richard Dedekind, *Stetigkeit und irrationale Zahlen* (1872)：以分割（Dedekind cuts）严格定义无理数与实数连续性。
5. Georg Cantor, *Über die Ausdehnung eines Satzes aus der Theorie der trigonometrischen Reihen* (1872) 及 1874 年关于实数不可数性的首篇集合论论文。
6. Abraham Robinson, *Non-standard Analysis* (1966)：以超实数严格重建无穷小微积分。
