# ENG-07｜输入引擎与词汇流动｜化繁为简：3000 核心词、小词活用与口语脱壳四法

> 高中毕业大纲覆盖 3500 词，大学英语四六级覆盖 4500 到 6000 词——绝大多数程序员手里早就有了一张足以流利开口的入场券。可一旦在英文会议里卡壳，许多人的第一反应却是打开单词软件狂刷两万生僻词。真实语言规律恰恰相反：决定口语流畅度和沟通效率的，是用 3000 核心词化繁为简的能力，以及在某个精确术语突然断片时，0.5 秒内用基础词兜底讲清技术意图的降级本事。

## 核心结论

- **词汇量存在清晰的边际收益甜点区**：850 词的极简方案过于局促，强行拆解复杂意象会显得生硬滑稽；盲目死背两万生僻词则投入产出比极低。2000 到 3000 个高频核心词叠加 500 到 800 个研发高频术语，已足以覆盖日常与技术协作。
- **母语者口语的核心武器是“万能小词”，而非书面长词**：熟练调遣 `place`、`thing`、`bit`、`run`、`get`、`handle`、`break`、`ship`、`hit`、`cut` 等基础词，比强行检索多音节大词更地道，也能大幅压低实时开口的脑力负载。
- **把口语忘词当作本地缓存未命中（cache miss），用“脱壳四法”零中断降级**：借助替身词、词典式展开描述、转换词性与战略性模糊四条 Fallback 路由，搭配扎实的基础定语从句与稳健的“信念感”心态，既能零卡顿传达技术判断，还能自然诱导同事替你补全精准术语。
- **把每天查生词改成“英英释义优先”**：每次查阅 Oxford、Longman 或 Cambridge 学习词典的纯英文解释，都是在免费观摩并练习“用 3000 核心词讲透复杂概念”。

## 为什么是 2000–3000 词，而不是 850 词或 20000 词

程序员做性能优化时，总是先盯热点路径和缓存命中率，不会一上来就为极低频长尾请求堆资源。英语词汇的使用分布同样服从长尾规律：极少数高频词承载了日常对话与工程讨论里九成以上的表达流量，排在词频表尾部的数万生僻词，可能整个季度在评审会里都听不到一次。

想验证“2000 到 3000 词到底够不够用”，最直接的证据就写在权威英英学习词典的编纂原则里。牛津学习词典体系构建了著名的 Oxford 3000 核心词表[[1]](https://www.oxfordlearnersdictionaries.com/wordlist/american_english/oxford3000/)，官方明确指出这份经语料库频次与专家筛选出的 3000 词清单，正是全书撰写释义与例句的骨架[[2]](https://www.oxfordlearnersdictionaries.com/about/wordlists/oxford3000-5000)。朗文当代高级词典（LDOCE）甚至更克制：仅靠一份约 2000 词的朗文释义词汇表（Longman Defining Vocabulary），就清晰解释了全书几十万词条[[3]](https://www.ldoceonline.com/)。

随手翻开词典里工程师高频接触的三个词，就能看出基础核心词的组合表达力：

- `optimize`：*to make something as good as possible*（只用 7 个中学基础词，就把“调优至最佳状态”的核心动作说得一清二楚）。
- `reliability`：*the quality of being able to be trusted to work well or behave in the way you want*（不靠任何抽象大词，仅用 `trust`、`work well`、`behave` 就把系统可靠性的本质刻画完整）。
- `collaborative`：*involving, or done by, several people or groups of people working together*（拆解为“几个人或团队一起干活”，远比背诵中文“协作性的”直观）。

既然 2000 到 3000 词就能解释整个英文世界，能不能把词表再砍一半、压到 1000 词以内？语言学史上真有人做过这场极限实验，结果成了最好的边界反例。

20 世纪 30 年代，英国语言学家 Charles Kay Ogden 提出 Basic English（基础英语），试图用严格限制在 850 词以内的极简词表覆盖全部日常与科普表达[[4]](https://simple.wikipedia.org/wiki/Wikipedia:BASIC_English_alphabetical_wordlist)，全表甚至只留了 18 个基础动词算子。理论上讲，这套最小指令集像图灵完备的汇编语言一样能描述万物，可一旦进入真实沟通，表达立刻滑向怪异费解。语言学界常引用的演示，是把丘吉尔 1940 年的名言 *"I have nothing to offer but blood, toil, tears, and sweat"* 硬压进 850 词框架：由于 `toil`、`tears`、`sweat` 全在词表之外，名句被迫改写成 *"blood, hard work, drops from eyes, and body water"*。把眼泪说成“眼睛里掉的水滴”、把汗水说成“身体里的水”，虽然勉强能猜出意思，却充满了滑稽违和感。

850 词是过窄的左边界，而盲目背两万生僻词则是效率崩塌的右边界。花几个月去啃 `obfuscate`、`ephemeral`、`perspicacious` 这类冷门书面词，在实时口语里检索延迟太高，在工程文档里也会直接违背美国联邦简明语言指南与 Google 技术写作规范倡导的“优先用常用词和直白短句”原则[[9]](https://www.plainlanguage.gov/guidelines/)[[10]](https://developers.google.com/tech-writing)，平白给跨国协作者增加解码负担。

![词汇规模的甜蜜点：850 词太局促，2000 到 3000 词已覆盖九成表达](assets/07-3000-core-words-and-shell-shedding/fig-01.svg)

按上图的三段区间拆解，程序员的工作词汇架构可以写成一个清晰的双层组合：

$$
V_{\text{active}} = V_{\text{core}}(2000\text{–}3000) + V_{\text{domain}}(500\text{–}800)
$$

其中 $`V_{\text{core}}`$ 是能随口组合的 2000 到 3000 通用核心词（大致对应 Oxford 3000 以及 Averil Coxhead 整理的学术通用高频词子集[[6]](https://www.wgtn.ac.nz/lals/resources/academicwordlist)），相当于编程语言的标准库；$`V_{\text{domain}}`$ 则是 500 到 800 个研发日常抬头就见的领域词（如 `latency`、`rollback`、`schema`、`canary`），相当于业务 SDK。大多数程序员真正欠缺的并非把冷存储扩到两万词，而是把早已认识的 3000 核心词从“被动阅读词”热加载成“随时可写的主动口语缓存”。

## 巧用“万能小词”，让口语地道又省脑力

只要多听几期真实英文技术播客或观察几场跨国评审会，就会注意到一个反直觉的现象：英语母语者在口语里极少堆砌拉丁语源长词，反而最擅长把屈指可数的几个“万能小词”用活。用系统视角看，这些小词就像高度多态的通用接口——音节极短、发音省力、大脑几乎零检索耗时，听众的解码成本也趋近于零。吃透它们，等于用 10 个老熟词顶替上百个既难记又生硬的书面词。

![高频“小词”的一词多用辐射网：一个通用动词顶十个生僻词](assets/07-3000-core-words-and-shell-shedding/fig-02.svg)

### 日常沟通三件套：place、thing、bit

许多工程师能聊架构却怕会议开场前两分钟的寒暄，其实日常闲聊与轻量衔接里最省脑力的三个万能名词小词，就是 `place`、`thing` 和 `bit`：

- **place（家、餐馆、位置与就位状态）**：邀同事去家里做客，自然说法是 *"Come over to my place."*，不必刻意说 `apartment` 或 `residence`。推荐一家拉面店，说 *"I know a great ramen place nearby."* 比硬找 `restaurant` 轻快得多。放到工程里同样顺手：监控已配齐叫 *"We have alerts in place."*；吐槽校验逻辑散落各处叫 *"The validation logic is all over the place."*。
- **thing（爱好、物件、要点与常见现象）**：表达自己不擅长某方向，说 *"CSS isn't really my thing."*；会议收尾补一句关键点，用 *"One more thing..."* 或 *"The thing is, we're short on buffer."*；问某种新做法是不是行业常态，直接问 *"Is that a thing now?"*；一时叫不出屏幕里某个小按钮名字，指着说 *"Click that little gear thing."* 对方一样秒懂。
- **bit（一点、片段与片刻）**：委婉指出性能问题时，`a bit` 是极佳缓冲垫——*"This query is a bit slow under peak load."* 远比直说 *"This query is slow."* 柔和；指代方案里最棘手的那一截叫 *"That's the tricky bit."*；会议中途暂离两分钟留一句 *"I'll be back in a bit."* 自然得体。

### 程序员高频小词动词：run、get、handle、break、ship、hit、cut

进入站会、Code Review 与排障现场，真正消除中式翻译腔的是下面七个高频短动词，它们几乎包揽了软件工程全生命周期的日常动作：

- **run（运行、遇到、执行与过审）**：碰上问题说 *"We ran into an issue in staging."*；跑数据迁移说 *"We'll run a migration tonight."*；进度滞后说 *"We're running behind schedule."*；找团队过方案说 *"Let me run this design by infra first."*。
- **get（理解、卡住、对齐与清理）**：确认听懂没有直接问 *"Did you get that?"*；同步阻塞说 *"I got stuck on the auth token refresh."*；拉齐共识说 *"Let's get on the same page."*；清掉旧开关说 *"Let's get rid of that legacy flag."*。
- **handle（承接、处理与兜底）**：聊抗压能力说 *"Can the cache handle a 3x traffic spike?"*；聊异常兜底说 *"The wrapper handles transient retries."*；主动担责说 *"I'll handle the rollback."*。
- **break（破坏兼容、故障与拆解）**：发布前常问 *"Will this break backward compatibility?"*；线上出事直接说 *"Something broke right after the deploy."*；拆任务用 *"Let's break this down into smaller PRs."*。
- **ship（发布交付）**：软件团队极少说 `deliver to production`，而是干脆地说 *"Let's ship the fix behind a feature flag."* 或 *"We shipped v2 last week."*。
- **hit（触发上限、撞瓶颈与遇阻）**：*"We hit the upstream rate limit."*（触发限流）、*"The DB hit a CPU bottleneck."*（撞上 CPU 瓶颈）、*"We hit a small snag during cutover."*（切流遇阻）。
- **cut（削减、切换与拉分支）**：*"That index cut p99 latency in half."*（延迟砍半）、*"Ready to cut over to the new cluster."*（切流到新集群）、*"Let's cut a release branch on Thursday."*（拉发布分支）。

把常见的中式书面大词与母语工程师小词表达并排对照，脑力减负的效果一目了然：

| 工程沟通意图 | 书面大词表达（检索慢、语气僵） | 工程师小词表达（低负荷、更地道） |
| --- | --- | --- |
| 遇到怪异边界问题 | We encountered an anomalous boundary condition. | We ran into a weird edge case. |
| 是否破坏向后兼容 | Will this modification compromise backward compatibility? | Will this change break backward compatibility? |
| 先对齐目标理解 | We must synchronize our comprehension of the objectives. | Let's get on the same page about the goal. |
| 高峰期查询偏慢 | This query exhibits suboptimal performance at peak. | This query gets a bit slow under peak load. |
| 撞上上游限流 | The service exceeded the upstream frequency threshold. | We hit the upstream rate limit. |
| 尾延迟降低一半 | This optimization diminished tail latency by fifty percent. | This fix cut tail latency in half. |
| 逻辑分散混乱 | The validation logic is excessively fragmented. | The validation logic is all over the place. |
| 先拿方案给团队看 | I will present this proposal to infra for review. | I'll run this design by infra first. |

右列几乎没有超出中学课本的词汇，却每一句都能直接放进跨国技术评审会里自然流通。

## 口语卡壳急救“脱壳四法”：系统级 Fallback 容错路由

哪怕把核心词和小词搭配练得很熟，在真实语音会议或高压排障时，依然难免出现突然断片的瞬间：话说一半，最关键的那个术语明明昨晚刚看过，舌尖却突然一片空白。

多数学习者此刻会直接阻塞主线程：猛地停住，皱眉重复 *"Uh... how do you say..."*，然后低头翻词典。沉默三五秒后，思路全断，焦虑爆表。用高可用系统的容错眼光来看，忘词只是一次本地缓存未命中（cache miss）——健壮的服务绝不会因为一次 cache miss 就挂死请求，而是立刻触发 Fallback 降级路由，用稍微多几步的通用计算返回等价结果。放到英语口语里，这套 0.5 秒不停机降级机制就是“脱壳四法”：脱掉卡住你的精准词外壳，保留语义内核，换路把话讲完。

![口语卡壳急救“脱壳四法”：忘词不停机，四条降级路由照样讲清楚](assets/07-3000-core-words-and-shell-shedding/fig-03.svg)

### 路由一：找替身词（近义、反义否定与上下位词）

触发延迟最低的救场路径。精准词召回失败时，立刻从周边词群抓一个替身补位：

- **同义替换**：忘了 `mitigate`（缓解），换 `reduce` 或 `ease`；忘了 `intermittent`（间歇性的），换 `on and off` 或 `happens from time to time`。
- **反义否定**：忘了 `deterministic`（确定性的），说 `not random` 或 `always gives the same output`；忘了 `scarce`（稀缺的），直接说 `not enough`。
- **上下位替换**：忘了精确下位词，就退回上位大类词加特征。忘了 `semaphore`（信号量），说 `a counter that controls access`；忘了具体配置项名称，先说 `the deployment config`。

### 路由二：词典式展开描述（定语从句说清功能）

一时找不到替身词时，立刻切换到英英学习词典编者视角：用最简单的定语从句（`a ... that ...` / `a mechanism where ...`）白描它的作用或触发条件。每个工程术语背后都有清晰机理，极好展开。比如忘了 `circuit breaker`（熔断器），顺口说 *"a safety switch that stops requests when errors spike"*；忘了 `dead-letter queue`（死信队列），说 *"a separate queue where we put failed messages so they don't block the main flow"*，听者瞬间就能对齐。

### 路由三：转换词性（名词卡壳，改动词或形容词重起）

中文技术表达偏爱堆砌抽象名词（“提升可观测性、可扩展性与容错性”），一旦某个长尾名词想不起，整句话就被卡死。解套方式很干脆：丢弃名词结构，换动词或形容词句重起。忘了 `observability`，改成 *"We need to see what's happening inside the service."*；忘了 `redundancy`，改成 *"We need a backup node so it keeps running if one machine dies."*；忘了 `compatibility`，改成 *"The new version has to work with older clients."* 换成动词句后，表达往往比堆名词更有行动力[[9]](https://www.plainlanguage.gov/guidelines/)。

### 路由四：战略性模糊（先保主干，细节后置）

如果卡住的词只是外围组件全称或非焦点细节，切忌为了它打断核心论证。果断用指代词与缓冲语（`roughly`、`sort of`、`that upstream service that handles auth`）先稳住对话流，把最关键的因果判断和行动提议完整交付。对方若关心具体服务名，自然会追问，你再在聊天框或共享屏幕里贴出即可。

### 8 组程序员高频卡壳术语的脱壳对照

以下 8 个术语在系统设计与故障会议里最容易瞬间断片。建议先遮住右两列，试着 3 秒内用基础英文讲清楚左列词，再对照改写示例：

| 卡壳目标术语 | 优先触发路由 | 脱壳改写实战句（零生僻词版） | 覆盖的核心工程语义 |
| --- | --- | --- | --- |
| idempotent（幂等） | 替身词 + 功能描述 | Running the same request twice gives the exact same result without side effects. | 重复执行结果一致、无副作用 |
| circuit breaker（熔断器） | 词典式展开 | A safety switch that cuts off calls to a failing service when errors spike. | 错误飙升时主动切断下游调用 |
| observability（可观测性） | 转换词性（名转动） | We need better ways to see what's going on inside the service via logs and metrics. | 靠日志指标看清系统内部状态 |
| backpressure（背压） | 词典式展开 | A signal that tells the upstream producer to slow down when our queue gets full. | 下游队列满时通知上游降速 |
| throttling（限流） | 转换词性 + 描述 | We should slow down or cap incoming requests per user so the server stays healthy. | 按维度限制流入速率防过载 |
| race condition（竞态条件） | 词典式展开 | A bug where two threads update the same data at once and the result depends on who finishes first. | 并发读写顺序决定结果的不确定缺陷 |
| cold start（冷启动） | 词典式展开 + 模糊 | The extra delay you see the very first time a function spins up from idle. | 空闲实例首次拉起的初始化延迟 |
| graceful degradation（优雅降级） | 转换词性（名转动） | When a non-critical dependency fails, the app drops extra features instead of crashing the whole page. | 非核心依赖故障时砍次要功能保主干 |

在包含产品、前端、后端的跨职能会议里，右列的脱壳描述甚至比单甩一个抽象术语更有穿透力，因为每个人脑子里立刻浮现出相同的运行画面。

## 会议现场脱壳演练与“信念感”心态

把镜头拉进一场真实的跨时区容量评审会，逐帧看一次 0.5 秒脱壳如何把潜在的冷场变成高质量互动。

![会议现场脱壳演练：忘词 0.5 秒内触发降级，对话零中断](assets/07-3000-core-words-and-shell-shedding/fig-04.svg)

背景是某次流量洪峰后网关队列打满，你发现缺按用户维度的限流保护。话说到 *"To protect checkout during a spike, we should add..."*，大脑突然 cache miss——`throttling` 和 `rate limiting` 同时卡死。

如果沿用应试完美主义，你大概会猛地停顿、尴尬道歉 *"Sorry, I forgot the word..."* 然后低头查翻译，整场节奏瞬间冻结。而走脱壳路由的时间线则完全不同：

1. **T + 0.0 s（缓存未命中）**：察觉 `throttling` 检索失败，不原地重试，立刻切换 Fallback 路由二（展开功能）。
2. **T + 0.5 s（降级输出）**：语速不变、神态自然，顺畅接完后半句：*"...we should slow down incoming requests per user when the queue builds up, so one noisy client can't take down the whole service."*
3. **T + 3.0 s（接收并反向补词）**：海外同事立刻听懂你的工程判断，顺口点头接话：*"Right, per-user rate limiting or throttling — good call. Let's put that in the gateway."*

注意第三步附带的复利效应：脱壳不仅零停顿地送达了技术主张，还自然诱导母语同事替你补出了最贴合场景的精准术语。二语习得里的互动假说（Interaction Hypothesis）指出，学习者在真实意义协商中遇到表达缺口、通过解释获得对话伙伴即时反馈重铸（recast）时，大脑对该词的记忆锚定远胜过死背词表十遍[[7]](https://en.wikipedia.org/wiki/Interaction_hypothesis)。你既救了场，又顺手完成了一次高质量习得。

要在真实会议里稳定跑通这套动作，底层只需要两项扎实基建：

### 基建一：把“简单句 + 基础定语从句”练成条件反射

脱壳不需要倒装句或复杂虚拟语气，全靠四条初中级语法胶水把 3000 核心词粘在一起：

- **功能定义骨架**：`a [tool/switch/check] that [does X] when [condition Y]`
- **因果动作骨架**：`When [X happens], [Y does Z] so [result]`
- **主语简化骨架**：拿 `we`、`it`、`this change`、`the service` 作主语，直接跟短动词，不在主语里堆长定语
- **模糊占位骨架**：`that [service/doc] we mentioned earlier`、`roughly around [number]`、`sort of like [X]`

### 基建二：稳住语速与神态的“信念感”心态

同样的简单英文，带“愧疚感”说和带“信念感”说，听感截然不同。如果一用简单词就开始心虚、声音压低、频频自我贬低 *"Sorry for my poor English"*，按照 Stephen Krashen 的情感过滤假说，焦虑会瞬间抬高过滤屏障，把原本可用的语言调度带宽进一步锁死[[8]](https://www.sdkrashen.com/content/books/principles_and_practice.pdf)。相反，带着工程师解决问题的“信念感”——语速平稳、停顿清晰、神态坦然地用简单词把因果和风险讲完，跨国团队没人会挑剔你没用生僻词，只会认可你逻辑清、好沟通。用最朴素的词把复杂系统讲明白，本来就是高阶工程英语的标志。

## 重塑查词习惯：把每天查生词变成免费脱壳训练

走出会议室后，怎样在平时读文档、看源码注释的碎片时间里，持续打磨“用 3000 核心词解释复杂世界”的本事？秘诀就在每天重复十几次的微小动作——查词。

多数程序员读英文网页时习惯鼠标划词，扫一眼双语弹窗里排第一的两个汉字就关掉。这是最亏的反模式：既丢掉了词义边界与常见搭配，又白白错过了每天送上门的英英脱壳示范课。

![查词习惯重塑：用英英释义激活你的 3000 词武器库](assets/07-3000-core-words-and-shell-shedding/fig-05.svg)

按上图的决策路由，把查词习惯重塑成三步，几乎不增加耗时，却能日复一日盘活你的 3000 核心词库：

1. **默认先查英英学习词典**：务必选用专为学习者设计的词典——Oxford Learner's Dictionaries[[1]](https://www.oxfordlearnersdictionaries.com/wordlist/american_english/oxford3000/)、Longman（LDOCE）[[3]](https://www.ldoceonline.com/) 或 Cambridge Dictionary[[5]](https://dictionary.cambridge.org/)，而非面向母语学者、用生僻词解释生僻词的传统大词典。学习词典的释义严格受控于 2000 到 3000 核心词，每读一条释义都是在偷师母语编辑的脱壳句型。例如查 `workaround`，中文弹窗只写“变通办法”，而学习词典写成 *"a way of dealing with a problem or making a computer system work without fixing the main cause of the problem"*——下次开会忘了 `workaround`，脑子里立刻能弹出这套现成白描。再比如查 `bottleneck`，英文释义 *"a narrow or busy section of road where the traffic often gets slower and stops; anything that delays development or progress"* 直接给你一幅堵车画面和 `delays progress` 这类好用短语。
2. **画面清晰就直存英文，不再补写中文**：读完纯英文释义，若脑海里已经形成清晰无歧义的画面，直接记录“原句 + 英文释义”，刻意不写中文翻译，切断“英文 → 中文 → 概念”的双跳代理。
3. **仍有疑虑再用中文校验，立刻回到英文例句**：遇到抽象术语拿不准时，扫一眼中文义确认没有理解跑偏，验证完马上折返回英英例句里看它的动词与介词搭配，让中文只当一次性校验断言，绝不占据记忆主位。

在浏览器地址栏给 Oxford、Longman、Cambridge 分别绑定自定义搜索引擎短码（如 `ox`、`ld`、`cam`），单次查询耗时能压到 1 秒以内。坚持一个月，你会发现沉睡在脑海里的 3000 老熟词开始经由英英释义彼此联通、真正流动起来——下一篇会顺着这条线索，展开用画面直觉与间隔复习重构整座词库的方法。

## 工程英语落地 Runbook

按顺序执行以下 8 项练习，在 1 到 2 周内把 3000 核心词与脱壳路由练进肌肉记忆：

- [ ] **给浏览器绑定 3 个英英学习词典快捷键（5 分钟）**：在浏览器自定义搜索引擎里添加 Oxford Learner's Dictionaries、Longman（LDOCE）与 Cambridge Dictionary 短码，并把划词插件设为“英英释义置顶、中文折叠”，用工具默认值倒逼习惯切换。
- [ ] **完成一次 Oxford 3000 “冷热盘点”（20 分钟）**：从 Oxford 3000 词表随机抽 50 个你以为绝对认识的高频基础词（优先挑动词与介词短语），遮住例句试着 3 秒内口头造一个研发工作句，把卡壳的词标出来，摸清被动认知与主动输出的真实落差。
- [ ] **建立 10 个“万能小词”工程短语卡（25 分钟）**：以 `place`、`thing`、`bit`、`run`、`get`、`handle`、`break`、`ship`、`hit`、`cut` 为索引，每个词从技术播客、开源 Issue 或文档里摘 3 条真实短句贴在笔记顶部，本周写 PR 评论和群消息时每天刻意用出至少 3 条。
- [ ] **降维改写 5 句自己的书面大词旧表达（15 分钟）**：翻出近期写过的英文邮件或文档，挑出 5 句含 `utilize`、`encounter`、`facilitate`、`compromise`、`suboptimal` 等书面长词的句子，全部用小词与主动短句重写并大声朗读对比。
- [ ] **连做 3 天“禁忌词”脱壳独白录音（每天 5 分钟）**：选 10 个日常高频技术术语（如 `idempotent`、`circuit breaker`、`backpressure`、`cold start`、`graceful degradation`），禁止说出术语本身，开录音用 15 秒内基础英文解释清楚，回听检查是否在 0.5 秒内平滑起手。
- [ ] **背熟并套用 4 条基础定语从句脱壳骨架（10 分钟）**：拿本章四条语法胶水骨架（功能定义、因果动作、主语简化、模糊占位），分别套入你当前负责的线上服务各造 2 句，大声连读至不假思索。
- [ ] **在真实英语交流中完成 1 次“零停顿脱壳”（本周执行）**：立下硬规则——下次口语忘词绝不中断说 `how do you say` 去查词典，必须立刻触发四条 Fallback 路由之一讲完，会后记录对方是否秒懂以及替你补出了哪个精准术语。
- [ ] **坚持 7 天“纯英英查词”打卡（持续 1 周）**：每天读技术文档或 RFC 遇到生词先完整读英英学习词典释义与 1 条例句，仅在存疑时扫中文校验，每天摘录 2 条最精妙的词典白描释义句。

## 参考文献

[1] Oxford Learner's Dictionaries — The Oxford 3000 Wordlist (American English) (https://www.oxfordlearnersdictionaries.com/wordlist/american_english/oxford3000/)
[2] Oxford Learner's Dictionaries — About the Oxford 3000 and 5000 (https://www.oxfordlearnersdictionaries.com/about/wordlists/oxford3000-5000)
[3] Longman Dictionary of Contemporary English — Longman Defining Vocabulary (2000 words) (https://www.ldoceonline.com/)
[4] Simple English Wikipedia — Basic English 850 Alphabetical Wordlist (Charles Kay Ogden) (https://simple.wikipedia.org/wiki/Wikipedia:BASIC_English_alphabetical_wordlist)
[5] Cambridge Dictionary — English-English Learner's Dictionary (https://dictionary.cambridge.org/)
[6] Victoria University of Wellington — Academic Word List (Averil Coxhead) (https://www.wgtn.ac.nz/lals/resources/academicwordlist)
[7] Wikipedia — Interaction hypothesis (Michael Long) (https://en.wikipedia.org/wiki/Interaction_hypothesis)
[8] Stephen Krashen — Principles and Practice in Second Language Acquisition (Official Free Edition) (https://www.sdkrashen.com/content/books/principles_and_practice.pdf)
[9] PlainLanguage.gov — Federal Plain Language Guidelines (Short Sentences & BLUF) (https://www.plainlanguage.gov/guidelines/)
[10] Google Technical Writing Courses — Technical Writing One & Two (Active Voice, Short Sentences, Clarity) (https://developers.google.com/tech-writing)

---

[上一篇：ENG-06 影子跟读与词块肌肉反射：告别脑内逐词翻译](./06-shadowing-and-chunk-reflex.md) · [目录](./README.md) · [下一篇：ENG-08 语言是流动的：用英文释义、画面直觉与间隔复习重构词库](./08-root-and-flow-vocabulary.md)
