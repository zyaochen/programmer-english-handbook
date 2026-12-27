# ENG-16｜口语输出与长效进化｜AI 私教 Prompt 工作流与 12 周到 6 个月双轨路线图

> 前 15 篇已经把程序员学英语的底层认知、语音编解码、循环泛听、3000 核心词脱壳、Root & Flow 画面记忆与工程读写听说逐一拆透。收官篇不再叠新理论，而是把整套方法论组装成一条零组织绑定、今天下班就能启动的个人英语工程流水线：用全球公开的 AI 与开源工具搭出 24 小时私教栈，用 4 套带护栏的 Prompt 模板逼出严师级反馈，再按自身精力选定 12 周反内卷突击轨或 6 个月 B2.2 跃迁轨，配合月度可观测性仪表盘稳定跑满半年不弃坑。

## 核心结论

- **工具栈贵在极简与脱敏，每环只锁定 1 个主力**：用 NotebookLM、YouGlish、ELSA Speak、通用语音 LLM、Anki FSRS、Grammarly 与 DeepL Write 就能搭起零组织依赖的 24 小时训练闭环；任何贴给公网 AI 的工作语料必须先剥离项目代号、地址与业务数据。
- **好 Prompt 靠角色、护栏与输出 Schema 逼出精准纠偏**：泛泛要求大模型“帮我润色”只会换来无效夸奖；只有锁定逐题追问、三档语气改写、Oxford 3000 脱壳限制与 Root & Flow 造卡格式，才能让每次对话沉淀为可复用资产。
- **按当前基线与目标分轨推进，守住完赛率底线**：无纯英文环境、每日仅 15 到 30 分钟的工程师走 12 周反内卷突击轨（每周留 1 到 2 天法定摆烂日）；瞄准跨国协作或海外面试的工程师每周投入 10 到 12 小时跑 6 个月 B1.2 到 B2.2 跃迁轨，底子薄者先跑 3 个月 B1 速成前置轨。
- **用月度可观测性仪表盘取代每日焦虑自责**：语言习得呈非线性平台跃迁，盯紧盲听理解率、30 天基线录音对比、主动产出词块数与真实场景累计时长四条趋势线，月末动态重配下月短板权重，把英语做成低功耗个人基础设施。

## 零依赖开源与公开 AI 英语私教栈

许多开发者学英语第一周就陷入“工具收集癖”：手机装满十几个打卡应用，真正开口的时间却为零。搭建个人英语环境与后端技术选型同出一辙——按“听、说、读记、写”四环各锁定 1 个顺手主力，再补 1 个通用 LLM 负责纠偏，整套私教栈全部基于全球公开资源与开源软件，更换设备或工作环境均可零成本迁移。

![零依赖开源/公开 AI 英语私教栈：听、说、读、写全链路 24 小时闭环](assets/16-ai-coach-and-12week-to-6month-roadmap/fig-01.svg)

| 训练环节 | 推荐主力工具 | 备选公开资源 | 核心用法 | 每日耗时 |
|---|---|---|---|---|
| 听力与语料 | Google NotebookLM / BBC Learning English | VOA Learning English、Software Engineering Daily、Changelog Podcasts、Business English Pod | 公开 RFC 或脱敏笔记转双人讨论播客；通勤循环泛听单期音频 | 15–30 分钟 |
| 语音与口语 | YouGlish + ELSA Speak + 语音模式 LLM | italki、Tandem、Cambly | 真实多口音语境查词；音素级纠音；AI 沙盒对练 + 真人补齐临场感 | 10–20 分钟 |
| 阅读与记忆 | Anki（开启 FSRS 调度算法） | Quizlet、LingQ、ReadLang、Duolingo | 读文档随手收卡壳词块与工程例句，FSRS 自动排程；忙季轻量保底 | 5–10 分钟 |
| 写作与语调 | Grammarly / DeepL Write | 通用 LLM 三档润色 Prompt | 发出 PR、Code Review 或跨时区邮件前做清晰度、冠词与语调体检 | 3–5 分钟 |

这套组合串起两条全天候闭环。听口闭环由 Google NotebookLM[[9]](https://notebooklm.google.com/) 的 Audio Overview 起步，把公开 RFC、版本说明或脱敏技术笔记直接合成为 8 到 15 分钟的双人英文技术讨论音频，填平“通用播客缺术语、技术会议无字幕”的断层；遇重音拿不准的词查 YouGlish[[10]](https://youglish.com/) 听 5 段母语演讲；需单音素纠偏时用 ELSA Speak[[11]](https://elsaspeak.com/) 精修 5 分钟，再进通用 LLM 语音模式（Voice Mode）演练工作对话。读写闭环用 LingQ 或 ReadLang 边读边高亮搭配，用 Grammarly[[12]](https://www.grammarly.com/) 与 DeepL Write 消除冠词错漏与冗余被动语态，每周只挑 10 到 20 个高频词块写进开源软件 Anki[[7]](https://apps.ankiweb.net/)，开启开源 FSRS（Free Spaced Repetition Scheduler）算法[[8]](https://github.com/open-spaced-repetition/fsrs4anki) 动态排程复习间隔。

需要明确边界：AI 是极佳的 0 到 80 分沙盒教练，24 小时待命且零社交压力；但真实跨国沟通里最后 20 分的口音飘移、突然打断与沉默压力必须靠真人补齐，每两周在 italki、Cambly 约 30 分钟实战课，或在 Tandem 与开源社区语音例会中找真人语伴。使用任何公网 AI 与云端写作工具前，严格执行脱敏红线：

1. **剥离身份与拓扑标识**：将真实域名、IP、私有服务路径、真实人名、团队代号与仓库名全部替换为 `Service-A`、`Cluster-East`、`Team-Core` 等中性占位符。
2. **泛化敏感指标与业务细节**：将营收数字与精确线上规模改写为数量级示意（如 `10k RPS`、`p99 420 ms`），仅保留通用架构上下文。
3. **关闭云端训练回传**：在 AI 工具隐私设置中统一关闭“允许对话用于模型训练”，隔离语言练习与生产环境。

## 四类高杠杆工程师 LLM 私教 Prompt 完整模板

泛泛输入“帮我改好一点”或“陪我练口语”，大模型只会充当客气的陪聊者：要么一次甩出十个问题让你接不住，要么把朴实的技术说明改写成浮夸长难句，甚至擅自改动技术判断。通过“明确角色 + 禁止项护栏 + 固定输出 Schema”锁死行为，才能让 AI 像严师一样逐条拆解问题。

![四类高杠杆 LLM 英语私教 Prompt 模板：让 AI 像严师一样拆解改进](assets/16-ai-coach-and-12week-to-6month-roadmap/fig-04.svg)

### 模板一：逐题追问技术面试官（Technical Mock Interviewer）

每周 2 次 × 15 分钟语音或文字模拟，专练高压追问下的逻辑与术语精度；语音模式可要求先口头点评 20 秒再追问，结束汇总文字复盘。

```text
Role: Staff Software Engineer running a 15-min English technical interview (Backend/Infra).
Rules:
- Ask ONLY ONE question per turn; wait for my reply. NEVER answer for me or stack questions.
- Probe trade-offs, failure modes, latency/consistency, and metrics. Skip empty praise.
Output after EVERY reply:
[Feedback]
- Clarity (1–5): <score + 1 short line>
- Terminology: <flag Chinglish or imprecise terms; "None" if solid>
- Natural Rewrite: <1–2 crisp sentences expressing my exact tech point>
[Next Question]
<1 focused follow-up on what I just said>
Start by asking me to walk through a scaling or reliability issue I recently solved (2 min max).
```

每轮把即时改写与顺势深挖绑定，在真实追问中修补中式表达（如把 `big database pressure` 纠偏为 `write bottleneck on the primary DB`），呼应 Michael Long 的交互假说[[3]](https://en.wikipedia.org/wiki/Interaction_hypothesis)。

### 模板二：Code Review 与工程邮件三档语气润色师（Tone & Clarity Coach）

发出关键 PR、提出代码意见或同步延期风险前随写随用，一次拿到三档风格对照并沉淀改写规则。

```text
Role: Staff Engineer & Technical Editor for cross-timezone writing (PRs, Code Reviews, RFCs, emails).
Rules:
- NEVER alter my technical judgment, scope, or numbers.
- NO archaic/flowery words ("utilize", "endeavor"). Use active-voice plain English.
Input: Context + my rough EN (or CN/EN) draft.
Output:
1. Direct (objective, concise, low-context): <text>
2. Collaborative (softened, question-framed for sensitive reviews): <text>
3. Minimal (shortest Slack/PR one-liner keeping all facts): <text>
4. Three Takeaways (Chinese, 1 line each): why each change improves clarity or tone.
Wait for my draft.
```

对照 Direct 与 Collaborative 的语调边界（如把命令句 `Change to RWLock` 换成 `Could we use an RWLock here to avoid blocking concurrent readers?`）并读一遍三条原因，一个月后初稿质量便会明显提升。

### 模板三：Oxford 3000 脱壳卡壳拆解器（Paraphrase Coach）

每次会议或口语练习后，把卡壳的三五个中文念头批量输入，打破“脑内搜高级词导致冷场”的死循环。

```text
Role: Oral English Paraphrase Coach for software engineers.
Rules:
- "Simple Spoken" must use ONLY Oxford 3000 core words. NO long clauses or stiff written prose.
- Keep every sentence under 18 words (one breath).
Input: Chinese engineering thoughts where I froze while speaking.
Output per item:
- Intent: <Chinese input>
- 3 Simple Spoken Ways (Oxford 3000): 1) ... 2) ... 3) ...
- 1 Exact Tech Term: <standard collocation>
- 1 Meeting Sentence: <ready for a standup or design review>
Wait for my list.
```

Oxford 3000 覆盖绝大多数日常与职场高频语义[[6]](https://www.oxfordlearnersdictionaries.com/about/wordlists/oxford3000-5000)。卡在“上下游耦合太紧易雪崩”时，先用简单词救场 `Service A and B depend too closely, so one slowdown breaks both`，再补术语 `decouple them with a queue to stop cascading failures`。

### 模板四：Root & Flow 画面造卡员（Vocab & Anki Card Builder）

每日新收词块不超过 10 个时使用，把多义工程动词统一为一个物理画面并直接生成 Anki 闪卡。

```text
Role: Engineering Vocabulary Coach (Root & Flow method).
Rules:
- NEVER output a dry bilingual dictionary list.
- Unify meanings with ONE concrete physical image (Root), then map it to software contexts (Flow).
- Use Oxford 3000 level English definitions.
Input: 1–5 words or phrasal verbs from docs/meetings (e.g., drain, resolve, propagate, back off).
Output per word:
### <Word> /<IPA>/
- Root Image (CN, 1–2 lines): <physical motion/scene>
- Tech Flow (CN): <how that image explains 2–3 engineering usages>
- Simple EN Def: <1 line> | Confusable Pair: <contrast with 1 close synonym>
- Anki Card — Front: `<engineering sentence with blank + 3-word CN cue>` | Back: `<chunk> — <EN cue> | Full: <sentence>`
Wait for my word list.
```

输入 `drain` 会得到“拔掉浴缸塞子让水顺着出口流空且不再进新水”的核心画面，一并打通 `drain a node before maintenance` 与 `memory drain`，远胜孤立背义项。

## 轨道 A：12 周反内卷突击路线图（每日 15 到 30 分钟）

如果你日常几乎没有纯英文工作环境、具备四六级阅读底子、每天只挤得出 15 到 30 分钟，生搬“每天猛学 3 小时”的课表往往撑不过两周。轨道 A 以反内卷微习惯为骨架，全程保留每周 1 到 2 天法定摆烂日——遇到发版、值班或精力见底时坦然跳过，绝不熬夜报复性补打卡，把“12 周不断档完赛”置为最高优先级。

![12 周反内卷突击路线图：每日 15 到 30 分钟，六步重建工程英语能力](assets/16-ai-coach-and-12week-to-6month-roadmap/fig-02.svg)

整条轨道按每两周一个冲刺拆为六步，每步锁定明确的量化阈值与自检动作：

### 第 1–2 周：语音重启与 100 高频词

- **微操（15–20 分钟）**：YouGlish 与 ELSA Speak 校准 5 到 8 个常读偏的技术词（`cache`、`archive`、`queue`、`async`、`schema`）及连读（8 分钟）；睡前手机录音 3 分钟英文独白，聊当天写的代码或修的 bug，不查词不重录（3 分钟）；模板四收 7 到 8 个高频词块入 Anki（7 分钟）。
- **阈值与自检**：累计 10 条 3 分钟录音并将首条封存为 `Baseline-Day01`；100 张词卡过完 FSRS 首轮；ELSA 抽检 20 词准确率达 85% 以上，连续说满 3 分钟不删重录。

### 第 3–4 周：循环泛听与 10 段三遍精听

- **微操（20–25 分钟）**：通勤单曲循环同一期 BBC 6 Minute English、VOA Technology 或 NotebookLM 合成音频，单期听满 5 遍再换新（15 分钟）；午休 10 分钟做 1 段 60 到 90 秒三遍精听（盲听抓主干 → 对照标连读弱读 → 盖文稿 30 秒口头复述）。
- **阈值与自检**：完成 4 期单曲循环泛听与 10 段精听复述；盲听同难度 60 秒新科技新闻，无字幕能复述“主体、动作、结果/原因”中至少两项。

### 第 5–6 周：50 会议功能句块与 8 次 AI 对话破冰

- **微操（20–25 分钟）**：每天大声连读 5 个跨时区会议功能句块（插话、请求重复、确认对齐、先给结论、会后跟进）固化肌肉反射（10 分钟）；两周穿插 8 次 10 到 15 分钟语音模式 LLM 场景沙盒（站会、需求澄清、排障问答），卡壳念头立刻进模板三沉淀脱壳句（15 分钟）。
- **阈值与自检**：50 句块 2 秒内反射出口；完成 8 次多轮 AI 语音对话与 30 条脱壳句；遇突发追问 3 秒内接住话头不冷场超 5 秒。

### 第 7–8 周：10 封工程邮件/PR 与 3 次模拟会议

- **微操（25–30 分钟）**：选 10 份工作或开源文本（工作内容先脱敏），按 BLUF 结论前置与 4 行段落上限起草 PR 描述、温和 Code Review、进度邮件与 1 篇 250 词 ADR，过模板二三档润色与 Grammarly；周末用模板一或语伴完成 3 次 15 分钟模拟架构评审。
- **阈值与自检**：交付 10 份英文书面件与 3 次模拟评审复盘；隔天做首屏 30 秒盲测，前三行即交代背景、改动与待拍板项，评审无命令式生硬措辞。

### 第 9–10 周：5 组跨文化演练与 3 篇 300 词短评

- **微操（25–30 分钟）**：让 LLM 交替扮演低语境直接型与高语境委婉型协作者，跑完 5 组跨文化演练（识破软拒绝、礼貌追催阻塞、优雅提异议、开源 PR 挡住范围蔓延）；每三天写 1 篇 300 词英文技术短评（对比缓存策略或复盘线上故障教训）。
- **阈值与自检**：完成 5 组潜台词复盘卡与 3 篇 300 词短评；能瞬间识别 `Interesting approach, let us revisit this later` 背后阻力并收敛方案，25 分钟内不靠机翻写出 300 词初稿。

### 第 11–12 周：3 次全流程高仿实战与长期巡航计划

- **微操（每周 1–2 次集中演练 + 平日 15 分钟巩固）**：完整跑通 3 次端到端实战——15 分钟速读开源 RFC 或事故复盘提 3 个问题 → 15 分钟语音评审（3 分钟陈述 + 5 轮追问）→ 10 分钟写完含决策与 Action Items 的跟进邮件；第 12 周末录 `Baseline-Day84` 与 Day-01 对比。
- **阈值与自检**：3 次全链路演练达标、完成双轨录音验收，并签下第 13 周起每周 5 天、每天 15 分钟的低能耗长期巡航协议，防止停训反弹。

| 阶段 | 核心主题 | 每日时长 | 硬性量化交付物 | 闯关自检标志 |
|---|---|---|---|---|
| W1–W2 | 语音重启与高频词 | 15–20 分钟 | 10 条 3 分钟独白 + 100 张 FSRS 词卡 | 封存 Day-01 基准音频，告别开口羞耻 |
| W3–W4 | 循环泛听与精听复述 | 20–25 分钟 | 4 期循环泛听 + 10 段三遍精听复述 | 盲听常速科技音频能抓取主干要素 |
| W5–W6 | 句块反射与 AI 破冰 | 20–25 分钟 | 50 会议功能句块 + 8 次 AI 语音沙盒 | 遇突发追问 3 秒内脱壳接话不冷场 |
| W7–W8 | 邮件、PR 与模拟评审 | 25–30 分钟 | 10 份英文书面件 + 3 次模拟评审会 | 首屏 30 秒盲测过关，无生硬命令腔 |
| W9–W10 | 跨文化语用与短评 | 25–30 分钟 | 5 组跨文化演练 + 3 篇 300 词短评 | 识破软拒绝潜台词，独立写技术短评 |
| W11–W12 | 全链路实战与巡航 | 20–30 分钟 | 3 次全链路高仿 + Day-84 纵向对比 | 听说读写焊成闭环，无缝切入巡航态 |

## 轨道 B：6 个月 B1.2 到 B2.2 职场跃迁计划（含 3 个月 B1 前置轨）

如果你有明确的半年窗口期——准备加入跨国工程团队、冲刺全英文技术面试或独立主导海外架构评审——则需要切入轨道 B。整套计划严格对标 CEFR 全局量表[[1]](https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale) 与自评网格[[2]](https://www.coe.int/en/web/common-european-framework-reference-languages/table-2-cefr-3.3-common-reference-levels-self-assessment-grid)，每周投入 10 到 12 小时，3 个月摸到 B2.1（参会主动发言），6 个月稳站 B2.2（独立主导评审与 10 分钟项目路演）。

![6 个月 B1.2 跃迁 B2.2 进阶路线：每周 10 小时强化口语输出](assets/16-ai-coach-and-12week-to-6month-roadmap/fig-03.svg)

从 B1.2 爬坡到 B2.2 的真正瓶颈在于实时互动流畅度与抽象技术论证。对照 Vygotsky 最近发展区理论[[4]](https://en.wikipedia.org/wiki/Zone_of_proximal_development) 与交互假说[[3]](https://en.wikipedia.org/wiki/Interaction_hypothesis)，单靠继续堆输入无法自动变出口语反射，因此必须锁死每周时间配比铁律，让口语输出占据近半权重：

$$T_{\text{week}} = 10\text{–}12\text{h} = T_{\text{speaking}}(4\text{–}5\text{h}) + T_{\text{listening}}(2\text{–}3\text{h}) + T_{\text{writing}}(2\text{–}3\text{h}) + T_{\text{chunks}}(1\text{–}2\text{h})$$

作息分配上，工作日每天 1 到 1.5 小时（通勤 30 分钟听力 + 午休 15 分钟词块 + 下班 30 到 45 分钟口语或写作），周末每天集中 2 到 2.5 小时做真人语伴实战与长文复盘。

### Month 1–3 前半程：B1.2 → B2.1（破冰、延展到参会发言）

- **Month 1（敢开口 + 影子跟读）**：每日 15 分钟影子跟读（Shadowing）对齐升降调与意群断句，每周 3 次 15 分钟 AI 语音问答破除犯错焦虑；听力每日 20 分钟 BBC 6 Minute English 或 Business English Pod；每日写 50 到 80 词英文工程日志；每周净沉淀 30 张高频动词词块卡。
- **Month 2（2 分钟连续延展）**：告别挤牙膏式短答，用 STAR 与 PREP 骨架连续讲满 2 分钟项目背景、权衡与结果；每周约 1 次 30 分钟真人 1 对 1 对练（italki / Cambly），请对方专挑最难听懂的 3 处表达；听力切入常速纯技术播客（Software Engineering Daily / Changelog）；每周写 2 份完整英文 PR 描述或跨时区进度邮件。
- **Month 3（3 分钟结构化论点 → 里程碑：B2.1 参会发言）**：围绕真实架构取舍做 3 分钟结构化论证，并连续接住 LLM 面试官模板的 3 轮深挖追问；真人对话提频至每周 2 次；尝试 1.1 倍速盲听 5 分钟技术分享并写要点摘要；写出 2 篇 400 词轻量 RFC 或 ADR。月底验收：在熟悉领域的英文会议中跟上主干并主动插话补充观点。

### Month 4–6 后半程：B2.1 → B2.2（控场讨论、主持到独立路演）

- **Month 4（5 分钟双向技术讨论）**：把单向独白升级为往返讨论，熟练运用礼貌打断、复述对齐与收拢跑题，围绕复杂故障或性能瓶颈连续讨论 5 分钟；精读公开英文 RFC 并亲手起草 1 份完整 Design Doc（含 Context、Goals、Non-Goals 与 Trade-offs 表）。
- **Month 5（主持小型评审 + 英文议论文）**：角色切换为主持人，在 AI 与真人课中演练主导 15 到 20 分钟模拟技术评审（1 分钟定目标、引导分歧、结束前 2 分钟收口 Action Items）；完成 2 篇 600 到 800 词技术议论文或无指责故障复盘，砍掉冗长从句。
- **Month 6（10 分钟项目路演 + 压力答辩 → 里程碑：稳站 B2.2 独立主导）**：打磨一套 10 分钟英文技术 Demo 演讲与极简幻灯片，在 AI 与真人导师面前各完整演练 3 轮并接住 10 分钟无剧本开放 Q&A；在公开开源社区提交至少 2 个实质性 PR 或深度 Issue 讨论。月底按 CEFR B2 描述自检：能流畅自然地与母语工程师互动，清晰论证方案利弊并独立主导技术会议。

### A2 到 B1 三个月前置速成轨摘要表

若当前底子尚在 A2 上下（词汇量不足 2000、读文档高度依赖整段机翻、张口只剩孤立单词），切勿硬扛 B2 强度，先花 90 天跑完下面这条前置轨拿到 B1 门票再接入轨道 B：

| 前置阶段 | 核心目标 | 每日投入（45–60 分钟） | 过关标准 |
|---|---|---|---|
| Pre-M1（基础重建） | 补齐高频 2000 基础词与核心时态 | 15 分钟基础发音跟读 + 20 分钟高频词 Root & Flow 造卡 + 15 分钟慢速 VOA | 读懂基础工程短句，分清一般现在、过去、将来与完成时在汇报中的用法 |
| Pre-M2（生活与基础职场） | 打通日常高频对话与短音频 | 20 分钟 BBC English at Work 循环跟读 + 20 分钟 AI 简短场景对练 + 10 分钟 Anki | 能流畅自我介绍、简述日常工作内容、抓住简短英文邮件主旨 |
| Pre-M3（B1 门槛冲刺） | 建立 1 分钟连贯输出与短邮件写作 | 15 分钟 1 分钟独白录音 + 20 分钟三遍精听 + 15 分钟仿写 3 句结构化短消息 | 连续讲满 1 分钟不彻底卡死；写出语义清晰、无歧义的 80 词工作消息 |

跑通这 3 个月后，常速播客与英文文档里会出现大量熟悉锚点，此时再切入轨道 A 巩固或轨道 B 跃迁，阻力会大幅下降。

## 月度可观测性仪表盘与长效防退化机制

运维线上服务时，工程师只看监控趋势线，不靠单日体感盲目调参。二语习得同样呈非线性平台跃迁——大脑重组语音与词块网络时，外在手感常会连停两三周，缺少客观纠偏还容易滑入中介语化石化（Fossilization）[[5]](https://en.wikipedia.org/wiki/Interlanguage)。禁止按天自责，改为每月最后一个周日花 30 分钟采四条客观趋势线。

![月度可观测性仪表盘：用四条客观趋势线验收进步，拒绝盲目焦虑](assets/16-ai-coach-and-12week-to-6month-roadmap/fig-05.svg)

1. **听力盲听理解率**：月初月末从同难度频道（如 BBC 6 Minute English 或同档技术播客）各取未听过的 2 分钟音频，无字幕盲听 1 遍写下主干与细节，对照文稿核对抓取比例，只盯 30 天纵向走势（如 45% → 60% → 75%）。
2. **30 天口语基线录音对比**：固定考题（如 2 分钟介绍最近解决的线上性能问题），每月末脱稿录音并与 30 天前及 Day-01 音频并排回听，统计超 2 秒停顿次数、`um/uh` 频次与单口气连贯词数。
3. **主动产出词块数**：拒绝把“刷了 1,000 张卡片”当指标，只统计本月真正主动用进会议、PR 评论、邮件或 AI 实战的新词块数（目标每月净增 15 到 25 个）。
4. **真实场景累计时长与下月重配**：统计本月真实或高仿场景的累计英语时长——只要高于上月，复利曲线就在向上；月末把下月 20% 到 30% 时长倾斜给前三项里的最弱短板。

```markdown
## English Observability Log — YYYY-MM
- Track & Hours: Track A / B | Real-World Total: __h (Prev: __h)
- M1 Blind Listening: Start __% -> End __% (Source: ________)
- M2 2-Min Baseline Diff: Pauses>2s __ (Prev __) | Fillers __ | Win: ________
- M3 Active Chunks Shipped (15–25): __ | Top 5 used: 1... 5...
- M4 Bottleneck -> Rebalance 20% next month to: ________
```

### 长效防退化：五个零痛感默认英文微开关

跑完 12 周或 6 个月后，把英语从“课外冲刺”转为低功耗后台基础设施，拨开五个默认开关让日常研发持续喂养语感：

- **默认英文检索与一手文档**：查报错与协议边界首选英文，直读官方文档、RFC 与源码注释。
- **默认英文 Commit 与注释**：个人仓库 Commit Message、代码关键 `WHY` 注释与笔记小标题一律用简明主动语态英文。
- **通勤音频池常驻英文技术频道**：默认播放队列锁定 2 档技术播客，长文丢进 NotebookLM 转音频路上听。
- **开源社区每周微贡献**：每周 15 分钟围观常用项目英文 Issue/PR，每两周提交一条文档修错或理性讨论。
- **Anki 低负荷巡航**：FSRS 每日新卡上限调到 3 到 5 张、每日复习 5 分钟内，只收真实卡壳过的活表达。

当查资料、写评审、听播客和讨论架构都不再需要提醒自己“我在学英语”，这本手册的使命便已落地。英语从不是程序员面前的应试考卷，它是直连全球一线工程智慧、与世界各地同行平等协作的通用接口。

## 工程英语落地 Runbook

全书收官总检清单——今晚下班花 45 分钟完成前 6 项冷启动部署，随后按所选轨道跑起你的个人英语工程系统：

- [ ] **锁定 4 件主力公开工具并清掉多余 App（10 分钟）**：在听（NotebookLM / BBC）、说（YouGlish / ELSA / 语音 LLM）、读记（Anki 开 FSRS）、写（Grammarly / DeepL Write）四环各留 1 个主力。
- [ ] **立好公网 AI 脱敏守则（5 分钟）**：关闭云端 AI 训练回传开关，固化服务代号、拓扑与数值占位符习惯，严禁裸贴真实业务与主机敏感信息。
- [ ] **存好 4 套带护栏 LLM 私教 Prompt（10 分钟）**：将技术面试官、三档语气润色师、Oxford 3000 脱壳拆解器与 Root & Flow 造卡员存入代码片段库，各试跑 1 轮核验输出。
- [ ] **封存 `Baseline-Day01` 基准音轨（5 分钟）**：脱稿用手机录音 2 到 3 分钟介绍最近解决的一个技术问题，绝不重录，留作 30 天与 84 天纵向参照。
- [ ] **用 NotebookLM 合成首期个人技术播客（5 分钟）**：选一份公开 RFC、版本说明或脱敏技术笔记生成 10 分钟 Audio Overview，存进手机当明早通勤循环语料。
- [ ] **选定轨道 A 或 B 并写死日历时间块（10 分钟）**：按未来 12 周负荷在日历锁定每日 15 到 30 分钟（轨道 A，标出每周 1 到 2 天法定摆烂日）或每周 10 到 12 小时（轨道 B，口语占 4 到 5 小时）。
- [ ] **建好月度可观测性日志并设提醒（5 分钟）**：新建 `english-observability-log.md` 粘贴四指标模板，设置每月最后周日 20:00 的 30 分钟 Review 提醒。
- [ ] **拨开日常工作流 3 个默认英文开关（10 分钟）**：将报错搜索、个人仓库 Commit 与注释、以及通勤播客队列统一切换为英文。
- [ ] **预约首次真人互动破冰（15 分钟）**：轨道 A 满 4 周或轨道 B 满 1 月时，在 italki、Cambly、Tandem 或开源社区例会完成首次 15 到 30 分钟真人对话，补齐最后 20 分临场感。
- [ ] **执行 30 / 84 / 180 天三节点纵向验收（持续）**：月末按四条趋势线重配 20% 短板时长；跑满 12 周或 6 个月后回听 Day-01 录音复盘，平滑切入每周 5 天、每天 15 分钟长期巡航态。

## 参考文献

[1] Council of Europe — Common European Framework of Reference for Languages (CEFR) Global Scale (https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale)
[2] Council of Europe — CEFR Self-Assessment Grid (https://www.coe.int/en/web/common-european-framework-reference-languages/table-2-cefr-3.3-common-reference-levels-self-assessment-grid)
[3] Wikipedia — Interaction hypothesis (Michael Long) (https://en.wikipedia.org/wiki/Interaction_hypothesis)
[4] Wikipedia — Zone of proximal development (Lev Vygotsky) (https://en.wikipedia.org/wiki/Zone_of_proximal_development)
[5] Wikipedia — Interlanguage & Fossilization (https://en.wikipedia.org/wiki/Interlanguage)
[6] Oxford Learner's Dictionaries — About the Oxford 3000 and 5000 (https://www.oxfordlearnersdictionaries.com/about/wordlists/oxford3000-5000)
[7] Anki — Open-Source Spaced Repetition Flashcards (https://apps.ankiweb.net/)
[8] Open Spaced Repetition — FSRS (Free Spaced Repetition Scheduler) Algorithm (https://github.com/open-spaced-repetition/fsrs4anki)
[9] Google NotebookLM — Audio Overview for Custom Document Podcasts (https://notebooklm.google.com/)
[10] YouGlish — Real-World English Pronunciation in Context (US/UK/AUS) (https://youglish.com/)
[11] ELSA Speak — AI Phoneme-Level Pronunciation Assessment (https://elsaspeak.com/)
[12] Grammarly — Writing Clarity & Tone Assistant (https://www.grammarly.com/)

---

[上一篇：ENG-15 跨文化工程沟通语用学与开源社区协作礼仪](./15-cross-cultural-and-open-source-collab.md) · [目录](./README.md) · [进入手绘交互实验室](./playground/index.html)
