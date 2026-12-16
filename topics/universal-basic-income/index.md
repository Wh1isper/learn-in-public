---
title: 无条件全民基本收入（UBI）：理论公理、普发等价性与大衰退辨析
description: 从四大底层理论假设出发，拆解全民普发与定向救济的无摩擦等价定理、道德风险与内生社会规范摩擦、大衰退下的宏观传导边界，以及对立方案各自在数学上成立的前提分叉。
order: 0
---

讨论无条件全民基本收入（Universal Basic Income, UBI）时，大量争论之所以陷入鸡同鸭讲，往往源于两处概念混同：一是把来自不同学派、甚至彼此冲突的规范与经验假设混为单一的“UBI 理论基础”；二是把常设税收融资的福利制度与危机期货币或赤字融资的宏观刺激混为一谈。

按国际基本收入地球网络（BIEN，2016 年大会定型定义）与菲利普·范·帕里斯（Philippe Van Parijs, 2004）的标准界定，严格的 UBI 必须同时具备五项制度特征：

1. **定期发放（Periodic）**：按固定周期持续支付，而非成年时的一次性资本赠与。
2. **现金支付（Cash payment）**：以通用购买力货币发放，不限定消费用途，区别于食品券、医疗专款或实物配给。
3. **个体本位（Individual）**：以每个独立个人为核发单位，不按家庭或同居伴侣合并核计。
4. **普遍性（Universal）**：政治共同体全体合资格成员事前（_ex ante_）享有同额给付，不设收入或财产排除线。
5. **无条件性（Unconditional）**：既不进行经济状况调查（means test），也不要求工作、求职打卡或证明劳动意愿。

这一标准定义**不包含“金额本身足以脱贫（足额性）”的承诺**，也不意味着高收入者在算上配套税制后仍是净受益人。厘清这条边界后，围绕 UBI 的核心问题便沿着四步递进展开。

```mermaid
flowchart TD
    DEF["UBI 五要素定义：定期、现金、个人、普遍、无条件"] --> AX["问题一：UBI 的底层理论假设是什么？"]
    AX --> A1["公共遗产与社会资本外部性 (Paine 1797 / Simon 2000)"]
    AX --> A2["非瓦尔拉斯就业租金与实质自由 (Van Parijs 1991, 1995)"]
    AX --> A3["私有产权封闭性与无支配退出权 (Widerquist 2013 / Pettit 2007)"]
    AX --> A4["反福利官僚家长制与自动化替代 (Murray 2006, 2016 / Acemoglu 2019)"]

    A1 & A2 & A3 & A4 --> EQ["问题二：为何全民普发而非只发给穷人？"]
    EQ --> BENCH["无摩擦基准等价定理 (Atkinson 1995 / Mankiw)：普发配比例税 ≡ 定向渐退负所得税"]
    BENCH -->|"引入行政与流动性摩擦"| PRO["支持事前普发：消除高漏保率、审批时滞与家庭连坐审查"]
    BENCH -->|"引入异质性需求与财政算术"| CON["反对纯粹普发：Akerlof 分类瞄准更优 + Martinelli 不可能三角"]

    BENCH --> MH["问题三：为何等价定理反直觉？道德风险与社会影响去哪了？"]
    MH --> M1["静态模型抹掉了自选择甄别门槛 (Nichols & Zeckhauser 1982 / Besley & Coate 1992)"]
    MH --> M2["静态模型冻结了内生工作规范与多重均衡滞后 (Lindbeck et al. 1999, 2003)"]
    MH --> M3["心理账户与税制框架效应 + 局部 RCT 实验的宏观外部效度盲区 (Vivalt et al. 2026)"]

    MH --> REC["问题四：大衰退理论下 UBI 是否是解药？"]
    REC --> R1["资产负债表衰退 (Koo 2008)：负债最小化导致现金转移第一轮高漏出，劣于政府直接采购"]
    REC --> R2["税收融资常设 UBI vs 临时货币融资直升机撒钱 (Turner 2015 / Galí 2020) vs 规则触发器 (Sahm 2019)"]
    R1 & R2 --> DIV["方法论收束：各方案内部数学均自洽，分歧源于摩擦参数设零、社会福利目标函数与政治约束分叉"]
```

---

## 一、UBI 的基础理论假设：四套互异的底层公理

UBI 并非从单一公理推导出的政策，而是四条截然不同的思想脉络在同一制度工具上的交汇。抽掉其中任何一条底层假设，对应流派的论证就会失效。

### 1. 公共遗产与社会资本外部性公理（产权分红论）

这一脉络的底层假设是：**个人在市场中取得的收入，压倒性比例并非个人孤立边际贡献的产物，而是源于全社会共同继承的自然禀赋或世代积累的知识与制度外部性；全民分红不是富人对穷人的慈善施舍，而是全体共同所有人按人头领取的资产股息。**

- **原始土地共有与地租补偿**：托马斯·潘恩在《土地正义》（Thomas Paine, _Agrarian Justice_, 1797）中提出，未经耕作的原始土地是人类的共同自然遗产（natural inheritance）；个人劳动改良创造的增值归私人所有，但土地私有制剥夺了无地者原本享有的自然继承权，因此地产持有人欠全社会一笔“地租（ground-rent）”。潘恩写道：_“It is not charity but a right, not bounty but justice.”_（这不是慈善而是权利，不是恩赐而是正义。）潘恩当年的具体方案是对遗产继承征收约 10% 的税注入国家基金，向满 21 岁公民一次性发放 15 英镑启动资本，并向 50 岁以上者每年发放 10 英镑终身养老金——这构成了现代“基本资本”与“社会分红”的共同思想源头，但尚非全年龄段定期 UBI。当代延续这一逻辑的现实制度样本是**阿拉斯加永久基金分红（Alaska Permanent Fund Dividend, PFD）**：1976 年阿拉斯加州修宪（Art. IX §15）将至少 25% 的特定矿产收入拨入基金本金，1982 年首次向合资格居民派发投资收益分红（设有居住期与特定刑事排除条件，金额随资本市场收益波动，并非足额生存保底）。
- **历史积累的“社会资本”外部性**：赫伯特·西蒙在《UBI 与单一税》（Herbert A. Simon, _"UBI and the Flat Tax"_, 2000/2001）中正面挑战新古典“完全竞争 + 边际生产力决定个人应得报酬 + 无外部性”的联合假定。他指出，相同天资与努力程度的人，生在现代富裕社会比生在贫穷社会收入高出数十倍，根本原因在于富裕社会总收入中按他的粗略估算（_"according to my rough guess"_）**至少 90% 源自世代积累并免费传递下来的“社会资本（social capital）”**——包括存储的科学知识、工程技术、组织治理能力与法治信任秩序。在这条经验判断之上，西蒙明确叠加了一条独立的规范公理：这份历史知识与制度外部性归社会成员共同所有，私人并无独占全部外部性收益的自然权利。由此，对所有市场收入按高比例单一税课征并向全民均分（西蒙文中给出的预算示范为 70% 比例税配每人每年约 8,000 美元 UBI），在产权逻辑上就是向全体股东派发公共知识资本的红利。

### 2. 非瓦尔拉斯劳动力市场与“就业租金”公理（实质自由论）

如果没有足够丰厚的自然资源地租，凭什么对在职工作者的劳动所得征税，去供养一个四肢健全却整天在海滩冲浪的不工作者（Malibu surfer）？

约翰·罗尔斯（John Rawls, 1988, p. 257 n.7）曾针对“马里布冲浪者”提出明确反驳：应当把“全天 24 小时减去标准工作日之外的闲暇”纳入“基本善（primary goods）”指数；自愿不工作的冲浪者已经拿走了额外一整天的闲暇，折算基本善等同于最不利全职工人，因此无权要求公共津贴。

范·帕里斯在《为什么应该供养冲浪者》（1991）与《所有人的真实自由》（_Real Freedom for All_, 1995, 第 4 章 _"Jobs as Assets"_）中给出了两条严密的回应公理：

1. **自由主义善观念中立与词典序最大化最不利者实质自由（Leximin Real Freedom）**：国家不应偏袒“高工作—高消费”的生活偏好而惩罚“低消费—高闲暇”的偏好。范·帕里斯指出，罗尔斯的闲暇记账法在外生共同财富增加（例如新发现一处矿藏）时会导出荒谬结果：全职工人工资因新矿藏而上涨，自愿不工作者的闲暇小时数毫无变化，却仅因闲暇记账单价随工人工资上调而被宣布“基本善指标改善了”，实则未分到任何新增共同收益。
2. **稀缺岗位附带“就业租金（Employment Rents）”的非瓦尔拉斯假设**：这是常被通俗转述遗漏的核心经济学前提。范·帕里斯承认，若劳动力市场完全竞争出清，同技能求职者随时能按出清工资获得岗位，则工资中不含租金。**但现代劳动力市场是非瓦尔拉斯（non-Walrasian）不出清的**：由于效率工资（雇主主动支付高于出清水平的工资以防偷懒、提升生产率）与内部人—外部人摩擦（招募、培训与解雇成本），**在岗者实际获得的薪酬与非货币福利显著高于同等技能、愿意接替该职位的求职者的保留报酬**。这意味着好工作本身成了类似稀缺土地的外部资产（job assets），在职者独占了巨额“就业租金”。对工资征税并发放无条件基本收入，本质上是将在职者占有的稀缺岗位租金按竞争性价值向全体社会成员（包括放弃占用稀缺岗位的冲浪者）平摊。
   - **可证伪边界**：若所有岗位均无进入壁垒且完全按出清条件自由可得（岗位租金归零），范·帕里斯为高额 UBI 辩护的这一核心融资支柱便随之消失。

### 3. 私有产权封闭性与“无支配退出权”公理（新共和主义与地位自由论）

卡尔·怀德奎斯特（Karl Widerquist, _Independence, Propertylessness, and Basic Income_, 2013）与菲利普·佩蒂特（Philip Pettit, 1997, 2007）从另一条完全不同的公理出发，不依赖“就业租金”是否存在：

- **底层假设**：契约真正自愿的前提是签约人具备**实质退出权（the power to say no / exit option）**。当土地与生产资料已被私有产权制度封闭、无产者无法独立在市场外获取维生资料时，**“可以在雇主 A 与雇主 B 之间更换老板”并不等于“可以拒绝为一切雇主工作”**。哪怕劳动力市场完美竞争、毫无就业租金，只要不打工就会丧失基本生存条件，无产者就缺乏“有效控制自我所有权（ECSO）”；在职场上对雇主、无收入照料者在家庭内对控制型伴侣、申领者在窗口前对自由裁量官僚，都会暴露于他人的**任意支配（arbitrary domination）**之下。
- **制度推论**：这一公理要求 UBI **必须达到足以维持最低体面生存的足额水平（adequacy），且严格按个人无条件发放**——就连政府“就业保障计划（Job Guarantee）”也被怀德奎斯特排除，因为它依然强制要求个人服从劳动指令。若 UBI 金额过低不足以维生，退出权假设的规范目标便无法兑现。

### 4. 反福利家长制公理与自动化任务替代假说（兼两处一手文献纠偏）

在市场自由主义与技术冲击讨论中，有两处广泛流传的二手误读需要回到原文校准：

- **纠偏一：弗里德曼与哈耶克并非标准 UBI 的主张者**。
  米尔顿·弗里德曼在《资本主义与自由》（_Capitalism and Freedom_, 1962, ch. 12）与 1966 年论文中，基于减贫具有“邻里效应”（私人慈善存在公共品搭便车）以及“个人比官僚更了解自身效用、专项补贴扭曲价格机制”的反家长制假设，主张以现金转移取代繁杂的分类福利；但他设计的是**以报税家庭为单位、仅向免税线以下按比例补差额的“负所得税（Negative Income Tax, NIT）”**，而非默认事前不验收入的全民普发。直到 2000 年 4 月致爱德华多·苏普利西（Eduardo Suplicy）的复信（刊于 BIEN _NewsFlash_ 3, pp. 9–10）中，弗里德曼才明确指出“无免征额的 20% 正税配 1,000 美元基本收入”与“5,000 美元免税线、上下 20% 税率的 NIT”在代数上等价。同样，哈耶克在《法律、立法与自由》（第 2 卷 1976 pp. 86–88；第 3 卷 1979 pp. 54–56）中主张的也是：开放流动的大社会瓦解了传统宗族互助，政府应在市场价格机制之外，为*“因任何原因无法在市场中赚取足够生计的人”*提供统一最低底线保障，以防针对性干预扭曲工资与价格信号——这属于针对无法自给者的安全网，而非向全体成员按期同额派现。
- **纠偏二：“反官僚小政府”与“AI 自动化替代劳动”是两条正交轴，而非对立假设**。
  凯恩斯在 1930 年提出“技术性失业（technological unemployment）”时明确界定其为*“暂时的失调阶段”*；当代任务模型（Daron Acemoglu & Pascual Restrepo, 2019, _JEP_）将其刻画为自动化排挤旧劳动的**替代效应（displacement effect）**与创造新任务的**复归效应（reinstatement effect）**及劳动力技能适配速度之间的赛跑。以技术冲击论证 UBI，必须同时假设净替代与再就业摩擦长期持续、劳动收入份额结构性下滑，且自动化产出了足以课税再分配的总生产率盈余。现实思想史中，小政府右翼学者查尔斯·默里（Charles Murray）在《In Our Hands》(2006) 与 2016 年《华尔街日报》文章中**同时持这两条假设**：既认为无人驾驶与 AI 将使传统再就业机制不再充分，又主张向 21 岁以上成人公民按月发放定额资金（2016 版为每年 13,000 美元，但其中 3,000 美元强制指定购买医疗保险，并在 3 万至 6 万美元收入段附征 20% 税率回收最高 6,500 美元），以此彻底撤除社保、医保与既有福利官僚体系。

---

## 二、为什么主张“全民发钱”而非“只给一部分人发钱”？

### 1. 无摩擦基准下的“阿特金森—曼昆等价定理”

直觉上，反对普发者认为“给富人发钱浪费财政资源”，支持普发者常宣传“定向福利退坡会制造高边际税率（贫困陷阱），换成全民发钱就能消除高边际税率”。在无信息摩擦、无时间滞后、同一计税与发放单位、同一结算周期的静态基准模型下（Anthony Atkinson, 1995; N. Gregory Mankiw, pp. 4–5），**这两种直觉在数学上都是错觉**。

设零收入保底可退还现金为 $B > 0$，个人市场税前收入为 $Y \ge 0$，线性税率（及补贴扣减率）为 $0 < t < 1$：

- **方案甲（全民发钱 UBI + 首元起征比例税）**：每人无条件先领 $B$，所有市场收入从第一元起按税率 $t$ 纳税 $tY$。净转移支付为 $N_{\text{UBI}}(Y) = B - tY$，税后可支配收入为：

$$
C_{\text{UBI}}(Y) = Y + B - tY = B + (1 - t)Y
$$

- **方案乙（只给低收入者发钱的负所得税 NIT / 线性渐退补贴）**：设免税盈亏平衡点 $E = B/t$。仅当 $Y < B/t$ 时发放定向补贴 $(B - tY)_+$；当 $Y \ge B/t$ 时补贴为零，仅对超额收入征收正税 $t(Y - B/t)_+ = (tY - B)_+$。分两段写出税后可支配收入：
  - 当 $Y < B/t$ 时：$C_{\text{NIT}}(Y) = Y + (B - tY) = B + (1 - t)Y$；
  - 当 $Y \ge B/t$ 时：$C_{\text{NIT}}(Y) = Y - (tY - B) = B + (1 - t)Y$。

两相对照，立刻得到三条严格推论：

1. **净收入、净财政成本与边际激励完全恒等**：在任意收入水平 $Y$（含临界点 $B/t$），$C_{\text{UBI}}(Y) \equiv C_{\text{NIT}}(Y)$，边际有效税率（METR）与就业参与税率均恒为 $t$。政府的财政净支出同为 $NB - t\sum Y$，净受益人拿到的净转移合计同为 $\sum (B - tY)_+$。UBI 的账面毛支出与毛税收只是比 NIT 各多记了一笔 $\sum \min(B, tY)$——即把高收入者原本在免税额中直接抵扣掉的 $B$，改记为“先打款 $B$、再在税单中收回 $B$”。更一般地，任意非线性净税表 $T(Y)$ 都可恒等改写为“全民先发 $B$ + 新税表 $T(Y) + B$”，**单靠改变发放标签不会改变任何边际工作激励**。
2. **算术具体校验**：令 $B = 2000$ 元/月，$t = 25\%$（免税线 $E = 8000$ 元/月）。月薪 $3000$ 元者若辞职不干（$Y = 0$），在两方案下均到手 $2000$ 元；若继续工作，在 UBI 下到手 $3000 + 2000 - 750 = 4250$ 元，在 NIT 下到手 $3000 + 25\% \times (8000 - 3000) = 4250$ 元。月薪 $20000$ 元者在 UBI 下月初领 $2000$ 元、月底首元起征缴税 $5000$ 元（净缴税 $3000$ 元，到手 $17000$ 元），在 NIT 下不领补贴、超额缴税 $25\% \times (20000 - 8000) = 3000$ 元（到手仍是 $17000$ 元），并未因“全民发钱”获得任何额外正财富效应。
3. **边际有效税率的分布加权守恒**：纯补差型最低收入保障（狭义 GMI，$C = \max(B, Y)$）在 $Y < B$ 区间有 $100\%$ 的边际撤回率（赚 1 元扣 1 元救济）。若保持固定收入分布、相同零收入保底 $B$ 且预算中性，将连续分段税表的边际有效税率调整 $\Delta\text{METR}(y)$，对每人税负变化 $\Delta T(Y) = \int_0^Y \Delta\text{METR}(y)\,dy$ 取总体均值并交换积分次序，必满足：

$$
\int_{0}^{\infty} \Pr(Y > y)\,\Delta\text{METR}(y)\,dy = 0
$$

高边际税率无法凭空消灭：压低低收入段的福利退坡率，必然要求在更高收入区段上调所有收入越过该区段人群（权重为 $\Pr(Y > y)$）的边际税率。伊曼纽尔·萨伊兹（Emmanuel Saez, 2002, _QJE_）在最优转移支付模型中证明：若劳动供给反应以在职增减工时（集约边际）为主，可支持较高保底配较快退坡；若以是否进入就业市场（广延边际）为主，最优结构反而是较低的零收入保底配底部负边际税率的在职补贴（如美国 EITC）。

### 2. 走出无摩擦黑板：支持“事前全民普发”真正依赖的四重现实摩擦

既然静态无摩擦下“普发 + 征税”与“定向渐退补贴”数学等价，严肃研究依然主张**事前全民无条件打款（ex-ante universal payout）**，真正立论于家计调查在现实中难以消除的四项制度摩擦：

1. **信息不对称、高漏保率（Non-take-up）与污名损失**：
   阿马蒂亚·森在《目标瞄准的政治经济学》（Amartya Sen, 1995, pp. 12–14）中归纳了定向瞄准的五重内生代价：**信息操纵与两类瞄准错误（第 I 类错误漏掉真穷人、第 II 类错误纳入非穷人）、劳动与储蓄激励扭曲、贫困标签引发的污名与自尊受损（stigma）、行政核查成本与隐私侵入（invasive losses）、政治可持续性脆弱**。
   在行政能力成熟的西欧福利国家，定向福利的漏领率依然惊人：英国就业与养老金部（DWP, FYE 2023 官方估算）数据显示，大不列颠老年养老金抵免（Pension Credit）与老年住房补贴按合资格个案漏领率分别达 **35%** 与 **17%**（按金额漏领 22% 与 14%）；法国卫生与社会事务统计局（DREES, 2021Q4）测算其积极团结收入（RSA 低保）合资格户漏领率达 **33%–37%**（按金额 29%–32%）。
   - _边界辨析_：漏领并非只能靠全民普发解决。Finkelstein & Notowidigdo (2019, _QJE_) 对美国食品券（SNAP）约 3 万名合资格未领老人的随机实验发现，9 个月内对照组登记率为 6%，仅寄送告知信即升至 11%，叠加申请协助升至 18%，证明降低信息与合规摩擦本身就能有效提升申领；但事前全民自动打款（事后由税制静默调节）仍是唯一能将申领端合规门槛与贫困标签污名直接压至零的极限机制。
2. **核查时间滞后与当期现金流流动性危机**：
   年度净收入相等不代表月度流动性相等。家计调查与年度报税天然滞后，而低储蓄家庭的房租违约与生计中断发生在当期。英国国家审计署（NAO, 2020, §1.8）核查显示，英国通用信贷（Universal Credit）正常首笔款项至少需等待 **5 周**（期间申请预支属借款性质，需从后续救济中扣还）；按周领薪的工人在恰逢 5 次发薪日的日历月还会被系统判定当月高收入而少领或停领次月补贴。虽然按月预估预付的 NIT（Tobin, Pechman & Mieszkowski, 1967, _Yale Law Journal_）也能改善时效，但年内收入剧烈波动者会在年终汇算时面临政府追缴超发补贴的债务压力；事前无条件定期发放的 UBI 则提供了零审批延迟的流动性底垫。
3. **核定单位摩擦：家庭合并审查 vs 个人独立权利**：
   现行家计审查福利（及弗里德曼 1966 年版 NIT 示例）普遍以家庭或同居伴侣合并收入核定，而双人标准通常低于单人两倍，由此产生“同居损失/婚姻惩罚”（IFS _Mirrlees Review_, ch. 3/5），同时使家庭内无市场收入的照料者因配偶有收入而丧失独立领取资格，削弱其在家庭内部的反支配议价权。（“按个人核计”与“全民普发”在理论上虽属正交维度，但若定向低保改为按个人收入核定而不查配偶家产，高收入家庭的全职配偶也会领到低保，在现实政治中极易迫使制度退回家庭合并审查。）
4. **政治经济学联盟与“再分配悖论”的一手文献纠偏**：
   支持普发最常被引用的政治学命题是“只给穷人的项目终将沦为寒酸的项目”，常归于沃尔特·科尔皮与约阿希姆·帕尔默的《再分配的悖论》（Walter Korpi & Joakim Palme, 1998, _American Sociological Review_）。
   - **一手原文校勘**：核对 Korpi & Palme (1998, 图 1 及 pp. 672–673) 原文可知，**拿该文直接为定额 UBI 背书属于典型误引**。作者对比了家计审查定向模式（Targeted）、**平等待遇定额基本保障模式（Basic Security，人人领相同定额 flat-rate）**与**全面吸纳模式（Encompassing，全民覆盖 + 与经济活动者过往收入挂钩的阶梯式社会保险 earnings-related）**。原文结论恰恰指出：不仅定向模式再分配效果弱，依赖“人人同额定额给付”的 Basic Security 模式同样会使中产阶级因公共底线偏低而转向私人商业保险，削弱公共预算联盟；原文真正推崇的是锁住中产选票与高缴费意愿的**收入关联型社会保险**，绝非定额 UBI。
   - **后续跨国实证交锋**：2010 年代以来的比较福利国家研究对该悖论本身也给出了双向修正。Kenworthy (2011, ch. 6) 未发现 1980 年代中期至 2000 年代中期瞄准程度与再分配变化存在稳健负相关；Marx, Salanauskaite & Verbist (2013; 2016 _Social Forces_) 发现高支出水平下亲贫瞄准反而关联更大的再分配，强调“普遍制度框架内的有力瞄准（targeting within universalism）”；Brady & Bostic (2015, _ASR_, p. 268) 区分转移收入占比、普遍性与低收入瞄准后，发现瞄准虽与再分配政治支持度负相关，但并未伴随更小的总转移份额或更高的贫困率（反向支持悖论的新制度指标证据则见 Jacques & Noël, 2018, 2020）。上述文献均聚焦既有福利国家制度组合，不能作为纯粹 UBI 的直接因果证据。

### 3. 主流公共经济学的两大硬核反驳

1. **阿克洛夫“分类瞄准定理（Tagging）”**：
   乔治·阿克洛夫（George Akerlof, 1978, _AER_）在最优非线性所得税框架下证明：按“可操纵的收入”瞄准会受制于高能力者模仿低收入者的激励相容约束；**但若存在低成本可观测、难以人为伪造且与低挣钱能力或高刚性需求强相关的客观特征标签（Tag，如重度残障、高龄、抚养幼童）**，只要标签无成本且不可操纵，引入基于标签的差异化税表与定额津贴（如无条件儿童津贴、残障津贴）至少弱优于单一全民税表；一旦标签能有效区分低产能者与高能力模仿者并松弛绑定的激励约束，就能在相同财政预算下**严格增进社会福利函数最大值**（注：这是社会福利改进而非帕累托改进，且若观测与行政成本过高或标签可被操纵，最优标签量也可退化为零）。纯粹无差别 UBI 主动放弃了这些非操纵性信息，将重度残障者与健康无负担成人的生存成本强行抹平。
2. **马丁内利“基本收入不可能三角”与预算中性洗牌**：
   卢卡·马丁内利（Luke Martinelli, 2017, 2020 _Journal of Social Policy_）指出，纯粹 UBI 在以下三个目标间面临不可兼得的三难困境（Trilemma）：**待遇充足（Adequacy，足以脱贫）**、**财政可负担（Affordability，不引发惩罚性税率飙升）**、**彻底简化福利（完全取消家计审查与专项分类补助）**。
   - 若要求充足且彻底取消审查，则财政成本失控；若要求可负担且彻底取消既有定向福利作预算中性转换，金额必然不足——OECD 跨国微观模拟（Browne & Immervoll, 2018）显示，英国预算中性 UBI 金额比既有最低收入保障底线**低 28%**；希拉里·霍伊恩斯与杰西·罗斯坦（Hilary Hoynes & Jesse Rothstein, 2019, _Annual Review of Economics_）对美国的评估同样表明，用预算中性 UBI 替代既有定向项目，会使毛转移资金从有特殊需求的贫困户（残障、老年、带孩贫困家庭）大幅流向无子女、非老非残群体及部分中等收入家庭，反而加剧底层贫困（不过在意大利等原有福利体系偏向正式部门养老金、基线本就不太亲贫的国家，该微观模拟显示预算中性转换也可能呈现从富向穷的净再分配，因此不能脱离一国基线体系泛称必然累退）。若为了保住弱势群体既有待遇而保留家计审查福利在 UBI 之上补差，则直接牺牲了“彻底消除审查与贫困陷阱”的第三角。

---

## 三、对等价定理的反直觉追问：道德风险与社会影响去哪了？

初看阿特金森—曼昆等价定理，一个强烈的直觉质疑是：**全民无条件发钱难道不会产生比定向救济大得多的道德风险与社会风气冲击吗？**

前文的算术已经证明：如果对比双方都是“只看收入数字、不设任何行为要求”的纯公式转移，两者的静态金钱道德风险确实分毫不差。直觉之所以强烈抗拒等价定理，是因为静态无摩擦模型在列式时**抽掉了现实人类社会约束道德风险的三根支柱**。

### 1. 自选择甄别门槛：现实定向福利靠“行为条件与摩擦”防道德风险

现实中的定向救济几乎从不是无条件纯公式 NIT，而是附带了求职义务、职业培训、以工代赈（Workfare）或排队核查摩擦（Ordeals）：

- **摩擦甄别原理**：阿尔伯特·尼科尔斯与理查德·泽克豪泽（Albert Nichols & Richard Zeckhauser, 1982, _AER Papers and Proceedings_）证明，即便某项申领限制或非现金不便对真穷人与高收入模仿者造成相同的绝对负效用（如 11 单位），只要转移支付对真穷人的边际效用收益（如 100）远高于模仿者（如 10），该摩擦就能迫使模仿者自我退出，从而把有限资金精准留给真穷人（原文未计入执行限制本身的行政成本）。
- **以工代赈的目标函数边界**：蒂莫西·贝斯利与斯蒂芬·科特（Timothy Besley & Stephen Coate, 1992 _AER_; 1995 _Review of Economic Studies_）进一步区分了筛选当前穷人的**甄别机制（screening）**与促使个人事前投资技能避免落贫的**威慑机制（deterrence）**。高工资能力者在市场上时间机会成本高，不愿为领救济去从事低回报公共劳动，从而实现自选择分离。但作者也严格证明了其边界：**以工代赈在“以最小财政成本将穷人收入拉过贫困线（poverty alleviation）”的目标下可优于纯现金；若政府最大化的是计入受助者闲暇损失的传统效用福利函数（welfarist utility），强制劳动耗散的闲暇效用未必使以工代赈成为最优。**
- **防盗门两难**：审查摩擦与求职义务在信息经济学中充当了遏制道德风险的“防盗门”。UBI 的“无条件性”为了不把门外 35% 漏保的真穷人挡住，选择直接拆掉这扇防盗门。

### 2. 内生工作规范与动态滞后效应（林德贝克模型）

静态等价定理假定个人的“工作伦理”与“吃救济的心理耻感”是外生固定常数，与制度如何命名无关。

阿萨尔·林德贝克、斯滕·尼伯格与约尔根·韦布尔在《福利国家中的社会规范与经济激励》（Assar Lindbeck, Sten Nyberg & Jörgen W. Weibull, 1999 _QJE_; 以及动态扩展 2003 _JEEA_）中建立了**内生社会规范模型**：

- 模型假设社会存在一条“应当靠自身劳动谋生”的工作规范；违反规范依赖公共转移度日所承受的耻感效用损失，**是全社会依赖转移支付人口比例的递减函数**——吃福利的人越少，违规心理压力越强；吃福利的人越多，耻感越淡。
- 在**给定税率与转移水平**下，这种同伴反馈即可产生**多重就业选择均衡**（高就业—强工作规范均衡 vs 低就业—弱工作规范均衡）；在多数投票决定税率的政治均衡中，外部经济参数的连续渐变越过临界点时，会触发均衡税率与受助人口比例的**不连续跳跃**。
- 在世代交叠动态模型（Lindbeck et al., 2003）中，由于社会规范演化存在滞后（inertia），一次暂时的宏观失业冲击就可能因削弱工作规范而演化为长期持续的高福利依赖。当制度从“临时救济少数不幸者”改写为“全体公民无条件领取基本收入的普遍权利”时，公共叙事对互惠工作规范的长期重塑，在静态预算线 $C = B + (1-t)Y$ 中完全隐形。

### 3. 心理账户、税制框架效应与随机对照实验的方法论盲区

在行为经济学层面，代数等价的“月初打款 $+B$、月底工资首元扣税 $-tY$”与“净额免税抵扣 NIT”是否产生相同的劳动激励，实验室证据呈现出**双向张力**：

- 一方面，**显性税负厌恶（Tax Aversion）**真实存在：Kessler & Norton (2016, _JEBO_) 的真实努力实验发现，在净到手工资完全相同时，“显性扣税”比“等额直接降薪”引发了更大幅度的劳动供给下降——支持了“高名义边际税率具有额外心理刺痛”的担忧。
- 另一方面，直接将**代数完全等价的 UBI+比例税与 NIT** 放入实验室对比时，Toshiji Kawagoe (2019) 却观察到受试者在 UBI 框架下的解题劳动供给反而高于等价 NIT（NIT 下每多挣一笔钱就眼看着补贴被扣减的损失感同样强烈）。因此，不能单凭商品消费税含税标价抑制需求的显著性文献（如 Chetty, Looney & Kroft, 2009 _AER_）单向断言 UBI 的框架效应必然比等价 NIT 更伤就业。

那么真实田野实验测出的道德风险究竟有多大？迄今设计最严谨的大规模随机对照试验之一是 **OpenResearch 无条件收入研究（ORUS）**（Eva Vivalt, Elizabeth Rhodes, Alexander Bartik, David Broockman, Patrick Krause & Sarah Miller, _Quarterly Journal of Economics_, Nov 2026，初稿 NBER w32719, 2024）：在美国两州随机抽取 1,000 名低收入者连续 3 年每月无条件发放 1,000 美元，对照组 2,000 人每月领 50 美元（月净差额 950 美元）：

- **微观个体实测反应温和但统计显著**：处理组未发生大规模退市，但合并调查与行政记录的就业参与率（广延边际）比对照组下降 **4.2 个百分点**；含未就业者的每周平均工时减少 **1.3 至 1.5 小时**（问卷 -1.3、手机日记 -1.4、时间日记 -1.5）；每发放 1 美元无条件转移，个人与家庭扣除实验给付后的非转移总收入分别下降约 **0.16 美元与 0.28 美元**（调整后年额约 -1,900 美元与 -3,200 美元）。时间用途上增幅最大的是休闲，整体正规学位取得未见显著提升。
- **局部 RCT 无法测出宏观社会影响的三大盲区**：
  1. **缺失加税端替代效应**：实验资金来自外部募集，受试者与当地纳税人并未承受全民普发所需的边际所得税率大幅上调；
  2. **三年期限截断**：受试者明知 3 年后停发，不会像面对终生永久制度那样做出彻底退出职业轨道的长期决策；
  3. **无法触发一般均衡规范漂移**：全县仅零星受试者领款、周围 99.9% 居民仍按原有工作规范生活，林德贝克模型中的全社会规范弱化与同伴传染效应在局部样本中不会被激活。

---

## 四、大衰退理论下，UBI 是否是一种解决方式？

将视角切入宏观危机——无论是辜朝明（Richard C. Koo）的**资产负债表衰退**，还是 2007–2009 年大衰退（The Great Recession）凸显的**家庭高杠杆债务衰退与零利率下限（ZLB）流动性陷阱**——**常设性的全民基本收入 UBI 都不是对症解药**。流行讨论常把“常设税收融资 UBI”与“危机期货币或赤字融资的直升机撒钱”混为一谈。

### 1. 辜朝明“资产负债表衰退”框架：第一轮支出漏出废掉广谱发钱乘数

辜朝明在《大衰退》（_The Holy Grail of Macroeconomics_, 2008/2009）中指出，当全国性资产泡沫破灭后，资产价格暴跌而名义负债刚性留存，大批私人主体陷入技术性资不抵债，微观目标函数从“利润或效用最大化”切换为**“负债最小化（debt minimization）”**。即便利率降至零，私人部门仍拒绝借贷，全力将现金流用于还债修表，合成谬误导致总需求萎缩。

在这一机制下，政府发债吸纳私人闲置储蓄后的支出方式决定了第一轮需求漏出（辜朝明原著直接对比了政府采购与减税，广谱无条件现金转移遵循同一资产负债表修复逻辑）：

- **政府直接采购与公共投资（$\Delta G$）**：第一轮支出 **100% 转化为当期商品服务订单与 GDP**，强行托住国民收入循环，直至私人资产负债表修复完成。
- **减税或无差别全民现金转移**：处于缩表与预防性储蓄状态的企业与家庭收到资金后，在第一轮即大量用于偿债或留存现金，导致总需求乘数严重衰减。

美日疫情期间的两次大规模广谱发钱为这一第一轮漏出提供了多源微观实证：

- **日本 2020 年全员无条件发放 10 万日元“特别定额给付金”**：三类独立数据源一致表明大部分资金沉淀为储蓄——Hattori, Komura & Unayama (2021, RIETI DP 21-E-043) 基于官方家计调查识别出到账当月基准边际消费倾向（MPC）约为 **10%–11%**；Kaneda, Kubota & Tanaka (2021, _Japanese Economic Review_) 基于 23.26 万记账软件用户测得 6 周内明确记录的消费支出响应约 **0.06**（加净提现为 **0.16**，再加其他未分类交易约 **0.27**）；Kubota, Onishi & Toyama (2021, _JEBO_) 基于 280 万瑞穗银行账户测得 0–5 周账户**总资金流出（含转账，作者界定为消费响应上界）为 0.487**（其中提现 0.313）。三套口径共同证实：消费拉动高度集中于活期流动性受限家庭，无差别普发的大量资金直接沉淀在非受限家庭账上。
- **美国 2020 年《CARES 法案》广谱刺激支票**：Coibion, Gorodnichenko & Weber (2020, NBER w27693) 对 9,966 名已收款受访者的调查显示，按主要用途划分，仅 **15.04%** 主要用于消费，**32.80%** 主要存蓄，**52.17%** 主要用于还债；按个人资金分配比例均值计，平均约 **42% 消费、27% 储蓄、31% 还债**。

### 2. 家庭债务衰退框架：预算中性税收融资 UBI 稀释总需求乘数

在阿蒂夫·米安与阿米尔·苏菲的《债居时代》（Atif Mian & Amir Sufi, _House of Debt_, 2014；实证基础见 Mian, Rao & Sufi, 2013 _QJE_ 对美国邮编地区住房财富冲击 MPC 的估计）中，高杠杆低净值家庭遭遇房价下跌时的边际消费倾向远高于富裕债权家庭。

若严格按常设 UBI 定义采用**税收融资（预算中性，$\Delta TR = \Delta T$）**，其对宏观消费的净拉动仅来自净受益人与净纳税人的边际消费倾向差额 $\Delta C = \sum_i \text{MPC}_i (B - tY_i)$。无差别全民普发将大量现金发回低 MPC 的高资产人群与忙于缩表还贷的中产，同时衰退期上调税率 $t$ 直接抑制私人投资与雇佣——论单位财政资源撬动总需求的效率，远不及精准面向失业者与底层流动性枯竭家庭的救济，或针对水下按揭的直接债务重组。

### 3. 常设 UBI vs 临时“直升机撒钱”与规则触发式发钱

零利率流动性陷阱下真正具备宏观破局逻辑的，并非税收融资的常设 UBI，而是阿代尔·特纳（Adair Turner, _Between Debt and the Devil_, 2015/2016）倡导、乔迪·加利（Jordi Galí, 2020, _Journal of Monetary Economics_）在新凯恩斯黏性价格模型中形式化分析的**临时性“货币融资财政刺激（直升机撒钱 Helicopter Money）”**：

- **传导优势与模型精确边界**：当央行永久扩表直接为财政减税或现金转移买单（不发行付息国债、不产生未来加税偿债的李嘉图等价挤出）时，资金绕开惜贷的商业银行直达居民账户；哪怕居民将过半资金用于还债，也相当于用零成本基础货币直接修复私人受损资产负债表。需注意加利（Galí, 2020）模型的精确结论：在常规非零利率下限区间，若货币政策予以配合，货币融资的产出乘数大幅高于国债融资；而在零利率下限（ZLB）严格绑定期间，国债融资本身的乘数已显著放大，货币融资与国债融资的乘数差距反而缩小，此时货币融资的核心优势在于不累积未来主权债务负担与直接修复私人部门净值。
- **为何绝不能固化为永久 UBI**：直升机撒钱通胀温和的前提，是**刺激严格属于临时应急（temporary）且经济存在闲置产能缺口**。一旦将其固化为永久、定期、无周期差别的常设 UBI，在选举政治的棘轮效应下极难关停；待私人部门资产负债表修复完毕、产出缺口闭合后，持续的无税基货币注入撞上真实产能上限，便会直接转化为结构性高通胀，最终以累退性的“通胀税”侵蚀定额 UBI 的真实购买力。
- **状态依存型折中方案**：为兼顾快速直达与防通胀退出，克劳迪娅·萨姆（Claudia Sahm, 2019, pp. 77–85）提出了挂钩宏观指标的**规则触发式现金刺激**：当全国失业率 3 个月移动均值较过去 12 个月该均值低点上升 $\ge 0.50$ 个百分点时，无需立法博弈，自动向全体成年人（不论是否应税，未成年受扶养人减半）一次性发放总额相当于衰退前 GDP 0.7% 的支票；若一年后失业率较初次触发时仍高出 2 个百分点以上则按规则续发，待失业率过峰回落至阈值内即自动递减关停。这本质上是**装有算法断路器的逆周期应急刺激**，而非跨周期常设 UBI。

| 比较维度           | 常设税收融资 UBI                             | 危机期政府直接采购 ($\Delta G$，辜朝明处方) | 临时货币融资发钱 (直升机撒钱，Turner / Galí) | 规则触发式现金支票 (萨姆规则，Sahm 2019)             |
| :----------------- | :------------------------------------------- | :------------------------------------------ | :------------------------------------------- | :--------------------------------------------------- |
| **资金来源**       | 永久性提高所得税或消费税基                   | 政府发债吸纳私人闲置储蓄                    | 央行永久扩表创造基础货币                     | 衰退期财政赤字自动融资                               |
| **发放对象与周期** | 全民、个人、按月/定期永久发放                | 公共工程与商品服务供应商、逆周期            | 居民部门、严格临时一次性或分批               | 全体成人（未成年减半）、跨过失业率阈值触发           |
| **第一轮需求漏出** | 高（高收入与缩表家庭存蓄还债，加税压抑供给） | **极低（第一轮 100% 形成订单与当期 GDP）**  | 高（过半转储蓄或还债），但无痛修复私人净值   | 中高，依靠快速到账托底受困家庭现金流                 |
| **核心风险边界**   | 高边际税率长期扭曲、不可能三角与规范滑坡     | 公共工程寻租、审批迟缓与低效基建错配        | 若政治棘轮阻碍退出，复苏后引发持续高通胀     | 若资产负债表衰退中企业保岗压低失业率，触发器可能迟钝 |

---

## 五、方法论收束：为什么相互冲突的方案在数学上各自成立？

回顾整场推演，从纯粹 UBI、负所得税 NIT、以工代赈 Workfare、阿克洛夫分类标签 Tagging，到辜朝明公共投资与特纳直升机撒钱，每一种方案在各自的论文里都有一套严丝合缝的数学证明。数学在经济学中只是**保真演绎机器**：推导出不同药方，并非谁算错了导数，而是写下模型第一行时在三个前提路口做出了不同选择：

1. **经验摩擦参数的取舍（把哪项摩擦设为零）**：把信息审查摩擦与 35% 漏保痛苦设为无穷大、道德风险设为次要项，最优解就是事前无条件普发；把装穷搭便车与内生工作规范弱化设为主导项，最优解就必须引入求职门槛与以工代赈；把私人部门 MPC 设为接近零（全员缩表还债），政府直接采购 $\Delta G$ 就严格碾压现金发放。参数孰轻孰重不由数学决定，取决于特定国家与历史阶段的实证结构。
2. **社会福利目标函数的分叉（最大化什么价值）**：哪怕共享同一套实证参数，功利主义福利函数（$\max \sum \omega_i U_i$，追求有限预算下减贫与效率最优）必然推导出“老幼病残分类高保障 + 健全人在职补贴”，因为给健康冲浪者分钱在效用权重上绝对低效；左翼自由至上主义与共和主义将“最大化最底层个体对雇主、伴侣和官僚说不的退出权”且“不偏袒工作偏好”设为刚性公理，一切附带劳动或审查条件的方案在约束关口即被淘汰，只剩足额无条件 UBI；小政府自由市场派将“裁撤福利家长制官僚机器”赋予极高权重，则导向用统一现金公式（NIT 或简版保底）替换全部专项福利。
3. **政治执行力假设（精密温控器还是选票棘轮）**：假设政府能像温控器一样按产出缺口精准开闭货币阀门，状态依存型直升机撒钱就是极佳的宏观稳定器；假设选举政治存在“发钱容易收钱难”的刚性棘轮，开启货币融资发钱就会滑向长期通胀失控。

---

## 六、尚未合拢的开放问题

沿着上述边界，仍有三个具体问题留待后续继续推演：

1. **“防盗门两难”的制度拼装**：如果用阿克洛夫“不可伪造分类标签”（对重度残障、高龄、育儿给予无条件高定额津贴）兜住无劳动能力者的零漏保底线，同时对健全成年人采用“自动按月预付的在职负税率补贴（EITC）或保底公共岗位”，是否仍会漏掉“健康但因隐性心理创伤、非正规照料或结构性错配而暂时无法就业”的夹层人群？
2. **资产负债表衰退下的触发器失灵风险**：萨姆规则依赖失业率跳升作为自动发钱开关；但在日本式资产负债表衰退中，企业往往通过终身雇佣或削减奖金硬扛着不裁员（失业率长期维持低位），同时全社会在长达十余年里静默缩表还债。面对这种“低失业、高缩表、慢通缩”的慢性衰退，状态依存触发器该如何设计观测指标与退出阈值？
3. **AI 时代“就业租金”与税基的迁移**：范·帕里斯的高额 UBI 融资建立在“广大在职者占有稀缺好岗位的就业租金（从而可对劳动所得课重税）”之上；若通用人工智能与自动化大幅压缩普通白领与蓝领的岗位租金，将租金集中推向算力基础设施、专有数据与资本所有权，UBI 的可行税基将发生怎样的重构，又会遭遇何种跨境资本流动约束？

---

## 七、一手文献与交叉核查索引

### 定义边界、思想史与规范公理

- Basic Income Earth Network (BIEN). _About Basic Income_ (2016 Seoul General Assembly definition: periodic, cash payment, individual, universal, unconditional). https://basicincome.org/about-basic-income/
- Van Parijs, Philippe (2004). "Basic Income: A Simple and Powerful Idea for the Twenty-First Century." _Politics & Society_, 32(1), 7–39.
- Paine, Thomas (1797). _Agrarian Justice, Opposed to Agrarian Law, and to Agrarian Monopoly_.
- Simon, Herbert A. (2000/2001). "UBI and the Flat Tax." _Boston Review_, 25(5), 9–10; reprinted in Joshua Cohen & Joel Rogers (eds.), _What's Wrong with a Free Lunch?_ (Beacon Press, 2001), pp. 34–38.
- Barnes, Peter (2014). _With Liberty and Dividends for All: How to Save Our Middle Class When Jobs Don't Pay Enough_. Berrett-Koehler. (对照 Alaska Permanent Fund Corporation 宪制档案：1976 年 Alaska Const. art. IX, § 15 设基金，1982 年首次派发 PFD。)
- Van Parijs, Philippe (1991). "Why Surfers Should Be Fed: The Liberal Case for an Unconditional Basic Income." _Philosophy & Public Affairs_, 20(2), 101–131.
- Van Parijs, Philippe (1995). _Real Freedom for All: What (if Anything) Can Justify Capitalism?_ Clarendon Press / Oxford University Press (ch. 4, "Jobs as Assets", pp. 89–132).
- Rawls, John (1988). "The Priority of Right and Ideas of the Good." _Philosophy & Public Affairs_, 17(4), 251–276 (esp. p. 257 n.7).
- Widerquist, Karl (2013). _Independence, Propertylessness, and Basic Income: A Theory of Freedom as the Power to Say No_. Palgrave Macmillan (pp. 107–120).
- Pettit, Philip (2007). "A Republican Right to Basic Income?" _Basic Income Studies_, 2(2), Article 10. https://doi.org/10.2202/1932-0183.1082
- Friedman, Milton (1962). _Capitalism and Freedom_. University of Chicago Press (ch. 12, "The Alleviation of Poverty", pp. 190–195); (1966) "The Case for the Negative Income Tax: A View from the Right"; (2000) Reply to Eduardo Suplicy, BIEN _NewsFlash_ 3, pp. 9–10.
- Hayek, Friedrich A. (1976, 1979). _Law, Legislation and Liberty_, Vol. 2 (_The Mirage of Social Justice_, ch. 9, pp. 86–88) & Vol. 3 (_The Political Order of a Free People_, ch. 14, pp. 54–56). University of Chicago Press.
- Murray, Charles (2006). _In Our Hands: A Plan to Replace the Welfare State_. AEI Press; (2016) "A Guaranteed Income for Every American", _The Wall Street Journal_, June 3, 2016.
- Keynes, John Maynard (1930). "Economic Possibilities for our Grandchildren."
- Acemoglu, Daron & Pascual Restrepo (2019). "Automation and New Tasks: How Technology Displaces and Reinstates Labor." _Journal of Economic Perspectives_, 33(2), 3–30. https://doi.org/10.1257/jep.33.2.3

### 最优税收等价性、目标瞄准摩擦与比较福利政治

- Atkinson, Anthony B. (1995). _Public Economics in Action: The Basic Income/Flat Tax Proposal_. Clarendon Press / Oxford University Press.
- Mankiw, N. Gregory (2016). "How to Increase Taxes on the Rich (If You Must)." Harvard University working manuscript, pp. 4–5.
- Tobin, James, Joseph A. Pechman & Peter M. Mieszkowski (1967). "Is a Negative Income Tax Practical?" _Yale Law Journal_, 77(1), 1–27.
- Saez, Emmanuel (2002). "Optimal Income Transfer Programs: Intensive versus Extensive Labor Supply Responses." _Quarterly Journal of Economics_, 117(3), 1039–1073.
- Sen, Amartya (1995). "The Political Economy of Targeting." In Dominique van de Walle & Kimberly Nead (eds.), _Public Spending and the Poor: Theory and Evidence_ (Johns Hopkins University Press / World Bank), pp. 11–24.
- UK Department for Work and Pensions (DWP) (2024). _Income-related benefits: estimates of take-up: financial year ending 2023_; UK National Audit Office (NAO) (2020), _Universal Credit: getting to first payment_ (§1.8).
- DREES (France) (2025). _Études et Résultats_ No. 1370 (2021Q4 RSA non-recours estimates).
- Finkelstein, Amy & Matthew J. Notowidigdo (2019). "Take-Up and Targeting: Experimental Evidence from SNAP." _Quarterly Journal of Economics_, 134(3), 1505–1556.
- Korpi, Walter & Joakim Palme (1998). "The Paradox of Redistribution and Strategies of Equality: Welfare State Institutions, Inequality, and Poverty in the Western Countries." _American Sociological Review_, 63(5), 661–687.
- Kenworthy, Lane (2011). _Progress for the Poor_. Oxford University Press (ch. 6).
- Marx, Ive, Lina Salanauskaite & Gerlinde Verbist (2016). "For the Poor, but Not Only the Poor: On Optimal Pro-Poorness in Redistributive Policies." _Social Forces_, 95(1), 1–24. https://doi.org/10.1093/sf/sow058
- Brady, David & Amie Bostic (2015). "Paradoxes of Social Policy: Welfare Transfers, Relative Poverty, and Redistribution Preferences." _American Sociological Review_, 80(2), 268–298. https://doi.org/10.1177/0003122415573049
- Jacques, Olivier & Alain Noël (2018). "The Case for Welfare State Universalism, or the Lasting Relevance of the Paradox of Redistribution." _Journal of European Social Policy_, 28(1), 70–85. https://doi.org/10.1177/0958928717700564
- Akerlof, George A. (1978). "The Economics of 'Tagging' as Applied to the Optimal Income Tax, Welfare Programs, and Manpower Planning." _American Economic Review_, 68(1), 8–19.
- Martinelli, Luke (2017). _Assessing the Case for a Universal Basic Income in the UK_. IPR Policy Brief, University of Bath; (2020) "A Basic Income Trilemma: Affordability, Adequacy, and the Advantages of Radically Simplified Welfare." _Journal of Social Policy_, 49(3), 461–482. https://doi.org/10.1017/S0047279419000424
- Hoynes, Hilary & Jesse Rothstein (2019). "Universal Basic Income in the United States and Advanced Countries." _Annual Review of Economics_, 11, 929–958. https://doi.org/10.1146/annurev-economics-080218-030237
- Browne, James & Herwig Immervoll (2018). "Mechanics of replacing benefits systems with a basic income: Comparative results from a microsimulation approach." _OECD Social, Employment and Migration Working Papers_, No. 201. https://doi.org/10.1787/ec38a279-en

### 道德风险、内生社会规范、框架效应与现金实验

- Nichols, Albert L. & Richard J. Zeckhauser (1982). "Targeting Transfers through Restrictions on Recipients." _American Economic Review_, 72(2), 372–377.
- Besley, Timothy & Stephen Coate (1992). "Workfare versus Welfare: Incentive Arguments for Work Requirements in Poverty-Alleviation Programs." _American Economic Review_, 82(1), 249–261; (1995) "The Design of Income Maintenance Programmes." _Review of Economic Studies_, 62(2), 187–221.
- Lindbeck, Assar, Sten Nyberg & Jörgen W. Weibull (1999). "Social Norms and Economic Incentives in the Welfare State." _Quarterly Journal of Economics_, 114(1), 1–35. https://doi.org/10.1162/003355399555936; (2003) "Social Norms and Welfare State Dynamics." _Journal of the European Economic Association_, 1(2–3), 533–542.
- Kessler, Judd B. & Michael I. Norton (2016). "Tax Aversion in Labor Supply." _Journal of Economic Behavior & Organization_, 124, 15–28.
- Kawagoe, Toshiji (2019). "An Experimental Study of Basic Income Guarantee." In _Behavioral Economics of Preferences, Choices, and Happiness_ / Springer chapter. https://doi.org/10.1007/978-3-030-30044-9_8
- Vivalt, Eva, Elizabeth Rhodes, Alexander W. Bartik, David E. Broockman, Patrick Krause & Sarah Miller (2026). "The Employment Effects of a Guaranteed Income: Experimental Evidence from Two U.S. States." _Quarterly Journal of Economics_, 141(4), 2675–2734 (earlier version: NBER Working Paper No. 32719, July 2024). https://doi.org/10.1093/qje/qjag042

### 大衰退、资产负债表修复与逆周期货币财政机制

- Koo, Richard C. (2008/2009). _The Holy Grail of Macroeconomics: Lessons from Japan's Great Recession_. John Wiley & Sons.
- Hattori, Takahiro, Mizuki Komura & Takashi Unayama (2021). _The Impact of COVID-19 Cash Payments on Household Consumption: Evidence from Survey Data_. RIETI Discussion Paper 21-E-043.
- Kaneda, Michiru, So Kubota & Satoshi Tanaka (2021). "Who Spent Their COVID-19 Stimulus Payment? Evidence from Personal Finance Software in Japan." _Japanese Economic Review_, 72, 409–437. https://doi.org/10.1007/s42973-021-00080-0
- Kubota, So, Koichiro Onishi & Yuta Toyama (2021). "Consumption Responses to COVID-19 Payments: Evidence from a Natural Experiment and Bank Account Data." _Journal of Economic Behavior & Organization_, 188, 1–17. https://doi.org/10.1016/j.jebo.2021.05.006
- Coibion, Olivier, Yuriy Gorodnichenko & Michael Weber (2020). "How Did U.S. Consumers Use Their Stimulus Payments?" NBER Working Paper No. 27693.
- Mian, Atif, Kamalesh Rao & Amir Sufi (2013). "Household Balance Sheets, Consumption, and the Economic Slump." _Quarterly Journal of Economics_, 128(4), 1687–1726. https://doi.org/10.1093/qje/qjt020
- Mian, Atif & Amir Sufi (2014). _House of Debt: How They (and You) Caused the Great Recession, and How We Can Prevent It from Happening Again_. University of Chicago Press.
- Turner, Adair (2015). _Between Debt and the Devil: Money, Credit, and Fixing Global Finance_. Princeton University Press.
- Galí, Jordi (2020). "The Effects of a Money-Financed Fiscal Stimulus." _Journal of Monetary Economics_, 115, 1–19.
- Sahm, Claudia (2019). "Direct Stimulus Payments to Individuals." In Heather Boushey, Ryan Nunn & Jay Shambaugh (eds.), _Recession Ready: Fiscal Policies to Stabilize the American Economy_ (The Hamilton Project / Brookings Institution), pp. 67–92.
