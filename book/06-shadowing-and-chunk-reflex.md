# ENG-06｜输入引擎与词汇流动｜影子跟读与词块肌肉反射：告别脑内逐词翻译

> 很多工程师开英文技术会都有同一种挫败：代码逻辑在脑子里清清楚楚，架构权衡也能用中文讲透，可一打开麦克风，出口却变成断断续续的“uh... I think... maybe we can...”。这种卡壳往往不是词汇贫乏，而是实时口语把有限的工作记忆全耗在了“中文构思 → 逐词查表 → 拼接时态介词”的串行翻译上。打通流利表达的关键有两条：用影子跟读把听觉流直连口腔肌肉以旁路中文翻译，再把高频沟通短语预制成整块缓存直接命中。

## 核心结论

- **影子跟读的本质是物理旁路中文翻译器**：在原声刚落 0.5–1 秒时不停机同步大声跟出，占满听觉工作记忆，让母语翻译模块失去介入窗口，直接训练“耳到口出”的声学反射与语调肌肉记忆。
- **单段 90 秒精磨四步，远胜泛泛跟读一整集播客**：盲听抓节奏、看稿用斜杠 `/` 标气口与实词重音、合稿全速同频配音、提炼三个词块立刻造当日工程新句，全程 10–15 分钟，兼顾口腔惯性与场景迁移。
- **流利度的分水岭在词块预取，不在语法熟练度**：母语者在实时对话中极少逐词编译句子，而是把高频搭配打包成整块（Chunk）存在 L1 缓存里直接调用，把注意力留给技术逻辑本身。
- **六大功能词块家族配合每日 5 分钟即兴速答，打通自由输出**：掌握开场定向、依据引用、委婉反驳、争取思考、补充过渡与收口落责共 31 组可替换槽位模板，再用无稿限时录音把被动跟读兑现成真实表达。

## 1. 影子跟读的神经与工程机制：不停机同步如何断开中译英

在 ENG-04 打通语音编解码、在 ENG-05 搭起泛听与精听双引擎后，耳朵已经能拆开真实会议里的连读音团。可不少人依然停在“听懂八成、开口只剩三成”的断层里。原因很直接：听觉解码是输入链路，口腔发声是运动输出链路，中间一旦横着中文翻译层，实时对话就会在毫秒级时限下频繁超时。

### 1.1 逐词翻译为何必然引发口语阻塞

自然英文技术发言的语速约为每分钟 130–160 词，平均每 0.4 秒吐出一个词、每 1.5–2 秒完成一个意群。走传统的串行编译路径，大脑在 2 秒内必须依次完成：中文构思技术论点 → 拆词查英文 → 校对介词与时态 → 审查用词是否地道 → 下发陌生的口腔运动指令。只要任意一步耗时超过 0.5 秒（例如卡在“回滚窗口”怎么搭配），整条流水线立刻阻塞，外在表现就是冷场与密集的 `uh... um...`。会议室的社交压力还会进一步挤压工作记忆，形成越紧张越结巴的负反馈。

### 1.2 0.5–1 秒延迟的高并发旁路原理

影子跟读（Speech Shadowing）源自认知心理学实验与同声传译核心训练[[1]](https://en.wikipedia.org/wiki/Speech_shadowing)。它的操作定义十分干脆：播放常速真实英文音频，绝不按暂停键，也不等对方说完一整句，而是在原声出口 0.5–1 秒后，像回声一样压低半拍、同步大声跟出听到的每个音节、重音、连读与停顿。

![影子跟读 0.5 秒延迟机制：绕开中文翻译器直连口腔肌肉](assets/06-shadowing-and-chunk-reflex/fig-01.svg)

从时序并发的角度看，设跟读滞后窗口为 $`T_{\text{lag}} \in [0.5, 1.0]\text{ s}`$，而完成一次“英译中 → 确认语义 → 中译英”的完整往返延迟 $`T_{\text{trans}}`$ 通常需要 1.5–3 秒。当耳朵接收 `trade-offs before we ship.` 的同时，嘴巴正复现半秒前传来的 `Let's align on the...`，由于 $`T_{\text{lag}} < T_{\text{trans}}`$，听觉工作记忆被原生声学流完全占满，中文翻译模块抢不到时间片，被迫进入挂起旁路状态。大脑为了不掉队，只能将听觉皮层收到的音素序列直连运动皮层，把 ENG-04 拆解的连读、失爆、弱读 `/ə/` 与重音计时节拍[[3]](https://en.wikipedia.org/wiki/Connected_speech)[[4]](https://en.wikipedia.org/wiki/Isochrony)直接刻进舌唇肌肉动作。

### 1.3 影子跟读 vs 传统“听一句停一下”

| 对比维度 | Pause-and-Repeat（听一句按暂停） | 标准 Shadowing（0.5–1 秒不停机同步） |
| --- | --- | --- |
| 时间窗口 | 暂停空隙长达 3–5 秒，中文翻译立刻插队 | 窗口锁死 0.5–1 秒，翻译模块无暇介入 |
| 记忆介质 | 易退化为看字面短时背诵 | 强制依赖听觉语音回路直接驱动口腔 |
| 韵律留存 | 复述时常恢复中式平调与逐词重读 | 被原声节拍牵引，对齐升降调与停顿气口 |
| 适用分工 | 精听拆解陌生词句结构（见 ENG-05） | 建立实时流利度、语速耐力与肌肉反射 |

精听负责校准解码精度，影子跟读负责把解码模式固化为高速运动反射；拆懂句子后如果不切入不停机同步跟出，嘴巴永远不会适应真实语流。

## 2. 影子跟读四步进阶协议：10–15 分钟把 90 秒语料榨干

跟读最常见的误区，是拉一段 30 分钟播客从头含糊跟到尾，累到口干却留不下任何可用表达。口腔肌肉记忆遵循窄深重复规律：同一段 60–90 秒高密度语料按四步跑满 7 遍，迁移效果远高于走马观花跟读二十段。

![影子跟读四步进阶：从盲跟找节奏到脱稿速答形成肌肉记忆](assets/06-shadowing-and-chunk-reflex/fig-02.svg)

整套四步控制在 10–15 分钟，适合放在午休或晚间作为固定口语热身。以这段 60 秒架构评审开场白为例演示全流程：

```text
Before we dive into the implementation details, let's quickly align on the core trade-offs.
Based on the latency spikes we've been seeing in staging, pushing this straight to production carries too much risk.
That's a fair concern, though rolling out behind a feature flag gives us an instant kill switch.
To make sure we're on the same page, I'll own the canary metrics and share an update before tomorrow's stand-up.
```

### 2.1 第 1 步：盲听同步跟读（2 遍，约 2.5 分钟）

不看文稿，戴单侧或半开放耳机（同时听清原声与自己的发音），原声落地半秒后直接跟。核心纪律是“保节奏、弃完美”：遇到糊成一片的词绝不暂停，顺着拍子含糊哼过去，立刻咬住下一个重读词。这一步既强迫耳朵在无文字拐杖下捕捉整体起伏，也暴露连读盲区（如 `we've been seeing` 压缩成 `wiv-bin-seeing`）。

### 2.2 第 2 步：看稿标注意群气口与实词重音（2 遍，约 4 分钟）

打开文稿，花一分钟做声学标注：单斜杠 `/` 标半拍意群气口，双斜杠 `//` 标句间换气，大写（纸质稿用下划线）标重读实词，`‿` 标卡壳连读点：

```text
Before we DIVE‿into / the implemenTAtion details, // let's QUICKly aLIGN / on the CORE TRADE-offs. //
Based‿on the LAtency spikes / we've been SEEing‿in STAGing, // PUSHing this STRAIGHT / to proDUCtion / CARries TOO much RISK. //
That's‿a FAIR conCERN, // though ROLLing‿out / beHIND‿a FEAture flag / GIVES‿us‿an INstant KILL switch. //
To make SURE / we're‿on the SAME PAGE, // I'll OWN the caNAry METrics / and SHARE‿an UPdate / beFORE toMORrow's STAND-up. //
```

看着标注稿同步跟读 2 遍：在 `/` 处借原声气口快速换气，在大写重音处拉足时长，虚词（`on the`, `behind a`, `us an`）轻滑弱读。口腔一旦分清哪里用力、哪里放松，打结的舌头会迅速松开。

### 2.3 第 3 步：合稿全速同频配音模仿（3 遍，约 4 分钟）

关掉文稿，以 1.0x 原速连续同频跟读 3 遍，把自己当成配音演员复刻情绪与声学包络：注意 `That's a fair concern,` 尾部微扬预告转折 `though`，`instant kill switch` 放慢半拍突出安全兜底，`OWN` 重读传递担责的笃定感。三遍过后，高频音节组合已初步形成口腔惯性。

### 2.4 第 4 步：挑出 3 个高复用词块造当日工程新句（约 3 分钟）

只模仿不迁移，三天就会流失。合上音频，挑 3 个词块套进今日研发任务，当场大声脱口说出两遍：

- `Before we dive into [X], let's quickly align on [Y].` → “Before we dive into the schema migration, let's quickly align on the downtime budget.”
- `Based on [signal], pushing [action] straight to [env] carries too much risk.` → “Based on last night's retry rate, pushing the new parser straight to all regions carries too much risk.”
- `To make sure we're on the same page, I'll own [A] and share an update before [time].` → “To make sure we're on the same page, I'll own the load test script and share an update before Friday's release cut.”

每周 5 个工作日即可沉淀 15 个真实词块，一个月滚到 60 个，足以托起日常跨国协作的衔接骨架。

## 3. 词块预取 vs 逐词编译：用缓存架构重构口语流利度

影子跟读拉高了通道带宽，但如果内存里存的仍是孤立单词，离开原声进入自由发言时，逐词拼接习惯就会回潮。要真正实现低延迟输出，必须把词汇存储粒度从“单词”升维为“词块（Lexical Chunk）”。

### 3.1 心理学组块原理与大脑 L1 缓存

认知心理学表明，人类工作记忆同时稳妥持有的独立信息单元极为有限，通常只有 4 到 7 个组块（Chunk）[[2]](https://en.wikipedia.org/wiki/Chunking_%28psychology%29)。组块的关键特性是按“打包单元”而非“原子数量”计费——12 位数字 `192168001001` 极易记错，按 IPv4 打包成 `192.168.1.1` 后立刻坍缩为 4 个低负载槽位。

实时口语受限于完全相同的硬件边界。表达“先快速同步一下当前阻塞点”时，两种大脑执行路径的延迟差距如下：

![词块预取 vs 逐词拼接：口语卡壳是因为实时 CPU 算力全耗在语法组装上](assets/06-shadowing-and-chunk-reflex/fig-03.svg)

逐词编译路径要现场处理选动词、配介词、定冠词和算时态十余个微决策，算力瞬间耗尽；词块预取路径则直接命中 3 个预制 L1 缓存块——`Let me quickly walk you through`、`the main blocker`、`we're seeing`——仅占 3 个槽位，零语法犹豫。更关键的是，当嘴巴自动滑出前导词块的 1.2 秒内，后台算力已经提前开始组织下一句真正的技术指标与因果判断。

### 3.2 口语生成延迟公式与 CEFR B1/B2 分水岭

欧洲语言共同参考框架（CEFR）将 B2（职场胜任线）的核心口语特征界定为“能够以接近常规的流畅度互动，双方均无需吃力停顿”[[5]](https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale)。把一句话的实时生成耗时记为：

$$
T_{\text{utterance}} = \sum_{i=1}^{k} \left( T_{\text{retrieve}}(c_i) + T_{\text{assemble}}(c_i) \right)
$$

其中 $`k`$ 为独立检索单元数，$`T_{\text{retrieve}}`$ 为调取耗时，$`T_{\text{assemble}}`$ 为语法接缝拼装耗时。12 词的工程发言若逐词组装，对应 $`k = 12`$ 与 11 处接缝计算，极易突破 1.5–2 秒的异常停顿红线；若按词块预取，只剩 $`k = 3`$ 个预编译块，块内 $`T_{\text{assemble}} = 0`$，总延迟直接下降一个量级。值得录入个人 L1 缓存的词块应同时满足三条标准：跨项目可复用的强功能性、自带可替换槽位接口、自带固定连读与重音包络。

## 4. 程序员高频词块六大功能家族（31 组模板与反例对照）

英文站会、技术评审与故障桥接会里，需要现场发挥的只是具体数据与模块名，占据八成衔接的框架句高度固定。按沟通功能归纳为六大家族，吃透这 31 组带插槽的模板，相当于为口语装上一套高频指令集。

![程序员高频词块六大功能家族：记 60 个整块覆盖八成会议衔接](assets/06-shadowing-and-chunk-reflex/fig-04.svg)

### 4.1 开场定向（Framing）：三秒立住主线

| 词块模板（含槽位） | 研发场景完整例句 | 中式直译反例 |
| --- | --- | --- |
| Let me quickly summarize [X]. | Let me quickly summarize the root cause and next steps. | I want to say something about it. |
| Quick context on [issue]... | To give quick context on the timeout, traffic doubled at 2 PM. | Tell you some background of bug. |
| The main thing to align on is [X]. | The main thing to align on today is the rollback threshold. | Today I mainly discuss with you... |
| Let me walk you through [X]. | Let me walk you through the updated architecture diagram. | I will introduce this picture. |
| We have [N] options on the table. | Just to frame this, we have two migration options on the table. | There are two ways here. |
| Quick update from my side... | Quick update from my side on Redis sharding: benchmarks are green. | My progress is Redis is done. |

### 4.2 依据引用（Evidence）：用指标与日志立住判断

| 词块模板（含槽位） | 研发场景完整例句 | 中式直译反例 |
| --- | --- | --- |
| Based on the metrics... | Based on the metrics we're seeing, P99 latency spiked after deploy. | According to my look at data... |
| Looking at the trace logs... | Looking at the trace logs, it looks like the pool filled up. | When I saw log, pool is full. |
| The numbers point to [A]... | The numbers point to a memory leak rather than a CPU bottleneck. | Data tells us memory, not CPU. |
| From what we observed in [env]... | From what we observed in staging, retries spike under burst load. | In test env we found retry bug. |
| We benchmarked this, and [res]. | We benchmarked this, and batching cut write latency by 40%. | We tested before, it is faster. |

### 4.3 委婉反驳（Pushback）：技术博弈防摩擦护甲

英文评审里直接说 `Your design is wrong` 极易触发防御；标准结构是“先肯定局部合理性 + 轻转折 + 抛系统约束”。

| 词块模板（含槽位） | 研发场景完整例句 | 中式直译反例 |
| --- | --- | --- |
| That's a fair point, though... | That's a fair point, though we might hit a bottleneck under load. | No, your design is wrong. |
| I see where you're coming from... | I see where you're coming from, but a new queue doubles on-call load. | I understand, but I disagree. |
| I'm slightly concerned that [X]... | I'm slightly concerned that cache invalidation might lag async. | If we do this, cache breaks. |
| Could we challenge the assumption... | Could we challenge the assumption that all clients upgrade fast? | Your assumption isn't realistic. |
| To play devil's advocate... | Just to play devil's advocate, what if the primary region goes dark? | What if it fails? You missed it. |

### 4.4 争取思考（Buying Time）：突袭追问合法缓冲

| 词块模板（含槽位） | 研发场景完整例句 | 中式直译反例 |
| --- | --- | --- |
| Great question — let me think... | Great question — let me think a second about failover impact. | Wait a minute, let me think... |
| Off the top of my head... | Off the top of my head, timeout defaults to 5s, though I'll verify. | Not sure, maybe 5 seconds. |
| Let me double-check and... | Let me double-check the quota limits and get back to you today. | I don't know, tell you later. |
| Can I take that offline in [X]? | Can I take that offline and follow up in the design doc thread? | Don't talk now, I'll message you. |
| Just to make sure I got it... | Just to make sure I got it, are you asking about read throughput? | Didn't hear clearly, say again? |

### 4.5 补充与过渡（Bridging）：自然接话与拉回主线

| 词块模板（含槽位） | 研发场景完整例句 | 中式直译反例 |
| --- | --- | --- |
| Building on what [name] said... | Building on what Alex just said, we should cap retry backoff. | I add one thing after Alex. |
| On a related note... | On a related note, have we considered downstream consumers? | By the way, how about downstream? |
| Coming back to [topic]... | Coming back to the migration timeline, do we need a freeze? | Go back to talk about time. |
| To put that in concrete terms... | To put that in concrete terms, one bad query stalls 64 workers. | For example, bad query is bad. |
| In the interest of time... | In the interest of time, let's park UI cleanup and finish the API. | No time, don't talk about UI. |

### 4.6 收口落责（Action Items）：把讨论落成可追踪交付

| 词块模板（含槽位） | 研发场景完整例句 | 中式直译反例 |
| --- | --- | --- |
| To make sure we're aligned... | To make sure we're aligned, let's recap the action items now. | Review what to do after meeting. |
| I'll own [A], and [name] will... | I'll own the benchmark script, and Sam will follow up on the ticket. | I do A, Sam does B, okay? |
| Just to confirm owner and ETA... | Just to confirm owner and ETA for the hotfix — 4 PM UTC? | Who does this and when finish? |
| I'll drop a summary in [X]... | I'll drop a summary in the project channel right after this call. | I will send meeting note to all. |
| Sounds solid — let's check back... | Sounds solid — let's check back in on Wednesday after canary soak. | Good, we finish here, bye. |

### 4.7 用主动提取卡把词块焊进肌肉缓存

通读表格只会制造“我都看懂了”的识别错觉。认知心理学中的测试效应（Testing Effect）证明，无提示条件下的主动提取记忆固着率远超反复阅读[[6]](https://en.wikipedia.org/wiki/Testing_effect)。制作间隔复习卡片时，切忌“英文 → 中文”，务必做成“中文场景意图 → 整块英文脱口说出”：

```text
[正面：意图提示] 评审会委婉指出同事方案在高并发下有瓶颈风险（先肯定再转折，大声整句说出）
[背面：目标词块] That's a FAIR point, // though we might HIT a BOTtleneck / under PEAK load.
```

翻卡前强制开口读出整句，停顿超过 2 秒即判定提取失败重新排期；能在 1 秒内顺滑出口，才算真正写入 L1 缓存。

## 5. 选材调参、排错避坑与 5 分钟即兴速答闭环

前两周放弃影子跟读的工程师，绝大多数败在选材超速导致舌头连续打结。每次拿到新素材，先盲跟 30 秒，立刻按两层决策树调参，拒绝硬扛挫败感。

![影子跟读选材与节奏排错：跟不上就降速还是换稿？](assets/06-shadowing-and-chunk-reflex/fig-05.svg)

### 5.1 两层调参规则与分级语料推荐

- **第一层（看懂文稿前提下，1.0x 原速能否跟上七成）**：能跟上七成则锁定 1.0x 原速，只切最精彩的 60–90 秒走完四步，重点打磨语调与气口。
- **第二层（原速跟不上时，调至 0.85x 是否顺畅）**：降到 0.85x 能跟顺，说明瓶颈在口腔熟练度，先 0.85x 练顺 3 遍再拉回 1.0x 冲刺；若 0.85x 依然大面积卡壳，说明生词或语速底盘超标，立刻换稿。降速下限守在 0.8x–0.85x，更低倍速会破坏重音计时节奏。

按当前阶段选用带文字稿的公开音频，且同一阶段固定跟 1–2 位声音清晰的主播练满两周再换口音：

| 适配阶段 | 推荐公开语料 | 声学与内容特征 | 截取策略 |
| --- | --- | --- | --- |
| 启动期（A2–B1） | BBC 6 Minute English[[7]](https://www.bbc.co.uk/learningenglish/english/features/6-minute-english) | 吐字清晰、节奏稳、双人自然对话 | 截取中段 90 秒核心问答 |
| 过渡期（B1） | TED-Ed 短科普[[8]](https://ed.ted.com/) | 结构紧凑、配精准英文字幕 | 截取转折密集的 60–90 秒解释段 |
| 职场期（B1+–B2） | Business English Pod[[9]](https://www.businessenglishpod.com/) | 聚焦会议、汇报与职场衔接词块 | 专攻模拟会议 90 秒对话片段 |
| 工程期（B2+） | Software Engineering Daily[[10]](https://softwareengineeringdaily.com/) | 真实架构权衡与工程术语访谈 | 挑嘉宾语速适中的 90 秒设计拆解 |

### 5.2 四个必须避开的反模式

1. **默读不出声**：心里默跟完全绕开了口腔运动皮层，练不到舌尖弹跳也听不见自身瑕疵。不便出声的通勤时段请切回 ENG-05 泛听，把影子跟读留给能出声的 10 分钟。
2. **拿快嘴脱口秀或情景喜剧入门**：密集双关梗、抢话重叠与俚语离工程语域太远，词块复用率低且极易击穿信心。
3. **合稿阶段偷瞄字幕**：视觉文字一介入，大脑立刻退回“看字拼读”，第 3 步务必锁屏或最小化窗口。
4. **漏一词就倒带重来**：真实会议没有倒带键，练就“漏半拍立刻借下一个重读词无缝接回”的容错力，与跟准每个音同等重要。

### 5.3 每天 5 分钟即兴速答：把肌肉记忆兑现到自由表达

影子跟读是“有轨加速”，真进站会时耳机里没有原声带跑。在每天 10 分钟四步跟读结束后，立刻衔接 5 分钟无轨即兴速答（手机录音即可）：

1. **抽题限时 90 秒连续说（1.5 分钟）**：从下方工程题库任选 1 题，不打草稿不查词典，强行塞入今天刚练的 2 个词块，允许用词简单但绝不停顿超过 3 秒。
2. **回听抓 2 个卡壳点配词块（2 分钟）**：只盯录音里最长的 2 处 `uh...` 卡顿，从第 4 节六大家族挑对应词块填缝并念顺两遍。
3. **重录同一题 90 秒验收（1.5 分钟）**：立刻重说一遍嵌入补好的词块，对比两遍停顿密度，当场拿到可听见的正反馈。

日常滚动工程速答题库（每周替换为真实任务）：

1. Walk me through the trickiest bug you fixed recently.
2. Explain a recent architecture trade-off under a tight deadline.
3. Why did your service pick a relational or NoSQL database?
4. P99 latency doubled after deploy — your first three checks?
5. Push back politely on skipping load testing before launch.
6. Give a 60-second stand-up: yesterday, today, one blocker.
7. Explain horizontal vs. vertical scaling to a junior dev.
8. Summarize a past outage without blaming any individual.
9. Convince a teammate to avoid adding a new microservice.
10. Wrap up a design review with two owners and ETAs.

连续三周跑通“10 分钟四步跟读 + 5 分钟即兴速答”，中文翻译的内心旁白会明显退潮，高频词块会在语法意识介入之前抢先滑出嘴唇。打通流畅反射通道后，下一篇 ENG-07 将解决“遇到冷门专业词卡壳怎么绕过去”的表达韧性——用 3000 核心词、小词活用与口语脱壳四法，把有限词库撬出成倍的工程表达力。

## 工程英语落地 Runbook

- [ ] **备好单耳跟读环境与首段 90 秒靶材**：按 5.1 节选定 1 集匹配当前水平的公开播客或视频，裁出语速清晰的 90 秒片段并备好原文稿。
- [ ] **跑完首轮四步影子跟读**：严格执行“盲跟 2 遍 → `/` 气口与重音大写标注后跟 2 遍 → 合稿全速配音 3 遍 → 挑 3 个词块造当日工程新句”，全程控制在 15 分钟内。
- [ ] **完成两层调参自检**：1.0x 跟不上七成时切至 0.85x 验证；顺畅则慢速跑 3 遍再提速，依然卡壳则果断更换更清晰的分级素材。
- [ ] **圈定首批 12 个高频词块**：从第 4 节 31 组模板中为六大功能家族各挑 2 个最贴合本周会议的模板，置顶在工作便签中。
- [ ] **录入 12 张场景主动提取卡**：正面写中文沟通意图、背面写带重音标注的英文整块，复习时必须出声脱口，卡顿超 2 秒重排复习。
- [ ] **连续 5 个工作日执行 5 分钟即兴速答**：每天跟读后抽 1 道 5.3 节工程题无稿录音 90 秒，回听找 2 处卡顿配词块，立即重录第二遍对比流畅度。
- [ ] **在真实技术会议中实战投放**：下次英文站会或评审前预设 1 个开场词块、1 个依据或反驳词块、1 个收口词块，实战用出至少 2 个。
- [ ] **第 14 天跨周录音复盘**：对比第 1 天与第 14 天的 90 秒速答录音，统计每分钟 `uh/um` 与超过 2 秒的停顿次数，迭代下一批 12 个新词块。

## 参考文献

[1] Wikipedia — Speech shadowing (https://en.wikipedia.org/wiki/Speech_shadowing)
[2] Wikipedia — Lexical chunk (Collocations & Formulaic Language) (https://en.wikipedia.org/wiki/Chunking_%28psychology%29)
[3] Wikipedia — Connected speech (Linking, Elision, Assimilation, Weak Forms) (https://en.wikipedia.org/wiki/Connected_speech)
[4] Wikipedia — Stress-timed vs Syllable-timed languages (Isochrony) (https://en.wikipedia.org/wiki/Isochrony)
[5] Council of Europe — Common European Framework of Reference for Languages (CEFR) Global Scale (https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale)
[6] Wikipedia — Testing effect (Active Recall) (https://en.wikipedia.org/wiki/Testing_effect)
[7] BBC Learning English — 6 Minute English (https://www.bbc.co.uk/learningenglish/english/features/6-minute-english)
[8] TED-Ed — Short Educational Talks with Transcripts (https://ed.ted.com/)
[9] Business English Pod — Meetings, Presentations & Workplace Audio (https://www.businessenglishpod.com/)
[10] Software Engineering Daily — Technical Engineering Podcast (https://softwareengineeringdaily.com/)

---

[上一篇：ENG-05 垃圾时间无脑循环泛听与精听复述双引擎](./05-mindless-loop-listening.md) · [目录](./README.md) · [下一篇：ENG-07 化繁为简：3000 核心词、小词活用与口语脱壳四法](./07-3000-core-words-and-shell-shedding.md)
