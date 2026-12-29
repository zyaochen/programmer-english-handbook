# ENG-08｜输入引擎与词汇流动｜语言是流动的：用英文释义、画面直觉与间隔复习重构词库

> 英国作家 Virginia Woolf 在小说《海浪》里写过一句切中语言本质的话：*"I am rooted, but I flow."*（我扎根于土，却自在流动。）成年程序员背单词反复受挫，往往源于把词汇当成静态的中英键值表，强行用一对一中文标签把活生生的词义钉死。真正高效的记词路径恰恰相反：先让每个核心词扎根（Root）于一个具体可感的物理画面，再顺着这个画面让语义在不同生活与工程语境里自然流动（Flow），最后把记忆留存交给科学的间隔复习调度器，彻底斩断死板的中英绑定。

## 核心结论

- **只背中文释义本质上是有损压缩，必然制造近义词语义碰撞**：中文粗译常把两个在感官质感或工程契约上边界分明的英文词压成同一个汉字，唯有直读简明英英释义、建立画面直觉，才能精准区分 `mitigate` 与 `resolve`、`stale` 与 `expired` 等决定协作精度的微差。
- **一词多义无需逐条背诵编号释义，抓住物理根画面即可整簇打包**：无论是日常词 `burst`、`bark`、`spring`，还是程序员高频词 `flush`、`yield`、`drain`、`fork`、`throttle`，分散的义项都从同一个物理或感官意象辐射而出。
- **词根词缀解决“首次解码”，间隔复习（SRS / FSRS）解决“长期留存”**：拉丁与希腊词素能把 RFC 和论文里的长词串成家族，而基于艾宾浩斯遗忘曲线与主动提取效应的间隔调度，能在即将遗忘前精准触发回忆，把 7 天跌剩约 20% 的瞬时记忆稳在 85% 以上。
- **高留存词库的核心在收词克制，不在收藏总量**：亲手做 100 张带真实原句、英英根画面与原生音频的活卡，远胜批量导入 3000 张中英死卡；拆分阅读识别词与产出词、严守每日新卡不超过 15 张并定期清理死卡，才能防止队列雪崩。

## 为什么只背中文释义属于“无效背单词”

多数工程师的手机里都曾装过背单词软件，也都有过相同体验：地铁上对着拼写选对四条中文释义，以为自己已经记住；一周后在英文评审会上听见同事念出这个词却毫无反应，轮到自己写故障通报或设计文档时，更是拿不准该用两个近义词里的哪一个。

从信息编码看，自然语言之间的语义边界很少严格对齐。把英文单词粗暴压成两三个汉字，相当于对高维的感官、动作与场景特征做不可逆的哈希压缩——不同英文词在中文空间里发生碰撞后，原本清晰的边界瞬间糊成一团。

### 日常微差：中文译成同一个字，英文世界里边界分明

先看三组日常高频词对，感受中文标签带来的失真：

- **`crunchy` vs `crispy`**：简明英汉词典常把两者都译成“脆的”，但声音与质感截然不同。`crunchy` 指向厚硬耐嚼、咬下去发出低沉咔嚓声的质地，例如烤坚果（`crunchy nuts`）和生胡萝卜（`crunchy carrots`）；`crispy` 指向轻薄干脆、表层一碰即碎、发出高频脆响的质感，例如薯片（`crispy potato chips`）和炸洋葱圈。
- **`lamb` vs `mutton`**：中文常统称“羊肉”，英文按肉龄与风味划得一清二楚。`lamb` 指一岁以内的羔羊肉，肉色浅红、细嫩清淡；`mutton` 指成年羊肉，肉色深红、脂肪多、风味浓重，适合慢炖。
- **`jacket` vs `coat`**：两者常被统译为“外套”，但长度与厚薄有明确分水岭。`jacket` 是短薄及腰的夹克（如牛仔夹克、运动防风衣）；`coat` 是长厚过腰甚至及膝的大衣或风衣（如 `wool coat`、`raincoat`）。

母语者选词调用的是质感、声音、轮廓等具象信号，中文翻译只是事后贴上去的粗糙标签。绕过画面只背汉字，语感永远隔着一层毛玻璃。

### 程序员高频踩坑：六组工程近义词的精确边界

日常分不清 `crunchy` 和 `crispy` 顶多引人一笑，而在软件工程协作里混用近义词，会直接影响故障响应、版本契约与安全边界。

![只背中文必踩的近义词陷阱：从生活微差到程序员高频辨析](assets/08-root-and-flow-vocabulary/fig-02.svg)

对照上图并补齐工程现场最容易栽跟头的六组词对：

1. **`mitigate` vs `resolve`（止血降影响 vs 彻底消除根因）**：中文常统称“解决”，但在 SRE 故障响应里界限严苛。`mitigate` 指先止血、压低用户影响（如回滚发布、切流、开启限流），此时根因可能尚未查明；`resolve` 指根除缺陷源、恢复正常基线并关闭故障。没找到根因就发 *"The issue is resolved"* 会误导值班团队提前撤防。标准表述应区分阶段：*"We mitigated impact via rollback; still investigating to resolve the root cause."*
2. **`stale` vs `expired`（状态落后变陈旧 vs 跨过显式截止点而失效）**：中文常混译为“过期的”。`stale` 原意是不新鲜的面包，引申指缓存或副本落后于上游最新状态——即便没到过期时间，只要源数据已改写，旧副本就是 `stale`；`expired` 强调显式跨过 TTL 或有效期时间戳（如令牌到期、租约失效）。HTTP 的 `stale-while-revalidate` 正是利用这层差别：TTL 刚到（`expired`）时先返回略陈旧（`stale`）的副本顶住延迟，后台异步回源刷新。
3. **`deprecate` vs `remove`（标记弃用但保兼容 vs 从代码库彻底删除）**：API 生命周期中，`deprecate` 表示官方宣告不再推荐使用、未来会清理，但短期仍兼容保留；`remove` 则是物理删掉函数或端点，调用方直接报错。规范的版本说明总是成对使用：*"Deprecated in v2.1; will be removed in v3.0."*
4. **`authenticate` vs `authorize`（验明你是谁 vs 验明你能干啥）**：中文常合称“鉴权”，导致不少开发者混淆 HTTP 401 与 403。`authenticate`（AuthN）校验凭证以确认身份真伪；`authorize`（AuthZ）在确认身份后核查角色与策略，决定是否放行操作。未通过认证返回 401（Unauthenticated），权限不足返回 403（Unauthorized）。
5. **`concurrency` vs `parallelism`（并发结构 vs 并行执行）**：`concurrency` 关乎调度结构——单核 CPU 借由时间片轮转、事件循环或协程切换，也能交替应对多个任务（dealing with many things at once）；`parallelism` 关乎物理执行——必须依赖多核或多机，在同一时刻真正同时跑多路计算（doing many things at once）。
6. **`crash` vs `hang`（异常退出崩溃 vs 活着却卡死无响应）**：排障时笼统把“服务挂了”说成 `crash` 会误导定位方向。`crash` 是进程触发段错误、未捕获异常或被 OOM 强杀后直接退出；`hang` 是进程依然存活、端口仍在监听，却因死锁、连接池耗尽或慢 I/O 阻塞而彻底停止响应。分清两者，才能立刻决定去抓 Core Dump 还是打线程栈。

### 切到英英学习词典，直接拉通英文语义回路

切断中文中转站最省力的办法，是把日常查词工具全面切换为英英学习词典。主流学习词典专为非母语者限定了极简的释义词表：牛津学习词典使用精选的 Oxford 3000 高频词编写释义[[4]](https://www.oxfordlearnersdictionaries.com/about/wordlists/oxford3000-5000)；朗文当代英语词典仅用 2000 个基础词构成的 Longman Defining Vocabulary 解释全书词条[[5]](https://www.ldoceonline.com/)；剑桥词典则在简明英文解释外附带 CEFR 等级与自然例句[[6]](https://dictionary.cambridge.org/)。

以 `mitigate` 为例，朗文释义只有一句：*"to make a situation or the effects of something less unpleasant, harmful, or serious"*。没有一个超纲词，读完瞬间浮现“把伤害压低一截”的画面，完全不必绕回中文猜边界。坚持英英查词四周，大脑阅读和听会时的转译卡顿会显著减轻。

## Root & Flow 画面记忆法：把一词多义打包成一个物理意象

解决近义词微差后，第二道难关是一词多义。传统词典把一个高频词拆成 8 条编号中文释义，逼人死背 8 组孤立键值对；而 Root & Flow 的做法是先找回这个词最底层的物理或感官意象（Root），再看它如何向生活、金融和计算机领域自然流动（Flow）。

![Root & Flow 画面记忆法：抓一个物理意象，串起全部一词多义](assets/08-root-and-flow-vocabulary/fig-01.svg)

### 三个经典日常词：一帧动图打包全部义项

- **`burst`（根画面：内部压力攒到临界点，由中心向外骤然炸裂喷涌）**：气球撑爆是 `burst a balloon`，情绪绷不住大笑是 `burst into laughter`，推门冲入房间是 `burst into the room`。流到网络与后端工程里，瞬时冲破基线的流量尖峰叫 `traffic burst`，令牌桶算法里允许短时突发的容量上限就是 `burst size`。
- **`bark`（根画面：粗粝、突兀、刮擦感官的刺激）**：看似毫不相干的三个义项共享同一种粗糙刺耳的质感——树干外层皴裂粗糙的表皮是 `tree bark`，狗发出的短促刺耳吠叫是 `a dog's bark`，上司缺乏耐心、生硬粗暴地厉声下令则是 `bark orders`。
- **`spring`（根画面：积蓄力量，从底部猛然向上弹涌）**：受压弹起的金属卷是弹簧 `spring`，地下水破岩涌出是泉水 `hot spring`，万物蓄势破土的季节是春季 `spring`，用作动词形容新工具如雨后春笋冒出来就是 `spring up`。

### 八个程序员高频多义核心词的物理根画面

早期操作系统、网络协议与分布式架构的发明者几乎全在英语日常隐喻里取材。把下面八个核心多义词按 Root & Flow 拆开，源码注释与 RFC 里的大量术语会瞬间变得直白：

1. **`flush`（根画面：猛放一股大水流，把管道或容器里的存量一次性冲刷干净）**：日常里是冲马桶（`flush the toilet`）和血液猛涌上脸涨红（`flush with excitement`）；工程里则是 `flush the disk buffer`（把内存脏页一次性刷盘）、`flush stdout`（推送输出缓冲）和 `flush the cache`（一次性清空旧缓存）。核心都是“把憋在缓冲区的存货猛冲干净”。
2. **`yield`（根画面：受力柔和弯曲，主动让渡控制权并随之产出回报）**：日常里是路口的 `YIELD` 让行标志、农田的 `crop yield`（收成）与金融的 `bond yield`（收益率）；工程里则是协程与生成器中的 `yield`——交出当前计算值，同时主动把 CPU 执行权让回给调度器或其他任务。
3. **`drain`（根画面：拔掉池底塞子、关上进水口，让存量慢慢排干引流）**：日常里是水槽排水口（`sink drain`）与电池耗干（`battery drain`）；工程里则是微服务与 Kubernetes 中的 `drain traffic`、`drain a node` 与 `drain in-flight requests`——不再接新流量，耐心等在途请求自然处理排空后再下线节点。
4. **`fork`（根画面：一根主干走到节点，劈开分成两条独立支路）**：日常里是前端分叉的餐叉（`fork`）与岔路口（`a fork in the road`）；工程里则是 Unix `fork()` 派生独立子进程、Git `fork a repository` 复刻仓库分叉演进，以及协议不兼容时分裂出两条独立链条的 `hard fork`。
5. **`throttle`（根画面：掐住喉咙或旋紧阀门，强行收窄通过速率）**：日常里是扼喉与控制进气量的汽车油门/节气门（`full throttle` 全速推进）；工程里则是 API 网关保护下游不被打垮的限流（`throttle requests`），以及芯片过热时自动降频保命的热节流（`thermal throttling`）。
6. **`graceful`（根画面：舞者落地顺势缓冲，体面从容收尾而不狼狈摔倒）**：日常里形容体态优雅或输得体面（`graceful in defeat`）；工程里对应两条黄金架构模式——`graceful shutdown`（优雅停机，收到终止信号后拒新请求、放完在途请求再退出）与 `graceful degradation`（优雅降级，高压或依赖异常时关掉非核心功能保住主链路）。
7. **`pool`（根画面：一洼预先蓄好的水潭，随用随舀、用完归还，免得每次现挖井）**：日常里是游泳池、雨水潭、资金池与拼车（`carpool`）；工程里对应高初始化开销资源的预分配复用——`connection pool`（连接池）、`thread pool`（线程池）和 `memory pool`（内存池），顺带连 `pool exhaustion`（池耗尽）也能一眼看懂。
8. **`pin`（根画面：用一枚大头针把活页死死钉在固定位置，禁止滑动漂移）**：日常里是胸针、图钉（`pushpin`）与保龄球瓶；工程里则是锁死依赖版本防构建漂移的 `pin dependencies`、把线程绑在特定物理核的 `CPU pinning`、防止物理内存页被换出或对象移动的 `memory pinning` / Rust `Pin`，以及群聊里置顶公告的 `pin a message`。

每次查新词多花 10 秒追问“它最原始的物理动作长什么样”，就能把繁杂的术语表折叠成几十个鲜活的感官原型。

## 词根词缀、艾宾浩斯遗忘曲线与间隔复习（SRS / FSRS）

Root & Flow 极其擅长打包具体的日耳曼高频词，而在读 RFC 规范、数据库论文与大型开源项目文档时，还会密集遇到偏抽象的拉丁与希腊词源长词（其中许多收录于 Averil Coxhead 整理的学术词表 Academic Word List[[7]](https://www.wgtn.ac.nz/lals/resources/academicwordlist)）。对这类长词，词根词缀是最省力的首次解码工具；而把新词真正固化进长期记忆，则必须依靠间隔复习系统。

### 程序员高频拉丁与希腊词根词缀速查表

英语构词类似代码的模块化拼装：前缀管方向与逆转，词根管核心动作，后缀管词性。下面 9 组高频词素能直接串起大量工程词族：

| 词素 | 核心意象 | 物理直觉 | 程序员高频词族 |
| :--- | :--- | :--- | :--- |
| `de-` | 向下、剥离、逆转 | 拆掉原有状态或拉低 | `deprecate`、`degrade`、`deserialize`、`decouple`、`debug` |
| `re-` | 再次、退回、重新 | 回头重跑或恢复原状 | `retry`、`replay`、`reconcile`、`revert`、`replicate` |
| `pre-` | 在前、预先 | 提前一步占坑备妥 | `preallocate`、`prefetch`、`preempt`、`prerequisite` |
| `trans-` | 跨越、穿透、转换 | 从一侧边界穿到另一侧 | `transaction`、`transport`、`transient`、`transform` |
| `inter-` | 在两者之间、互相 | 跨边界交互或穿插其间 | `interface`、`intermittent`、`interleave`、`interoperable` |
| `-duct` | 引导、拉拽 | 像管道把水流引过去 | `deduct`、`induce`、`conduct`、`reproduce` |
| `-port` | 搬运、承载 | 像港口把货物运往对岸 | `transport`、`import`、`export`、`portable`、`report` |
| `-spect` | 观看、审视 | 凑近打量内部细节 | `inspect`、`introspect`、`perspective`、`retrospective` |
| `-rupt` | 破裂、打断 | 把连续体突然炸开 | `corrupt`、`interrupt`、`disrupt`、`abrupt` |

熟悉这 9 块积木后，首次在告警说明里见到 `intermittent transient failure` 或 `abrupt disruption`，不用查词典也能瞬间拆解：`inter-` 表示时断时续、`trans-` 表示穿过即逝、`abrupt` 表示突然破裂而非优雅收尾。

### 遗忘曲线、主动提取效应与 SRS 调度原理

读懂不等于记住。德国心理学家 Hermann Ebbinghaus 的遗忘曲线实验表明，人在无复习干预时遗忘呈前陡后缓的指数衰减：24 小时内流失过半，7 天内遗忘约 80%[[1]](https://en.wikipedia.org/wiki/Forgetting_curve)。单条记忆的提取概率（Retrievability）可用简化的指数衰减式近似刻画：

$$
R(t) = e^{-t / S}
$$

其中 $`t`$ 为距上次成功回忆的天数，$`S`$ 为该条记忆的稳定性（Stability）。新学词汇的 $`S`$ 很小，几天内 $`R(t)`$ 就会跌穿回忆阈值。

扭转衰减靠认知心理学验证的两大引擎：

- **间隔效应（Spacing Effect）**：把复习分散到逐步拉长的窗口，留存远胜当晚集中死背[[2]](https://en.wikipedia.org/wiki/Spaced_repetition)。每当 $`R(t)`$ 跌到 80%–90% 边缘时成功回忆一次，大脑便显著放大稳定性 $`S`$，使后续遗忘曲线大幅变缓。
- **主动提取效应（Testing Effect）**：反复用眼扫读单词表只会制造“眼熟”的流畅错觉；只有遮住答案、让大脑主动提取目标词（Active Recall），才能真正加固神经通路[[3]](https://en.wikipedia.org/wiki/Testing_effect)。

![艾宾浩斯遗忘曲线与间隔复习调度：在即将遗忘前精准触发提取](assets/08-root-and-flow-vocabulary/fig-03.svg)

如上图所示，间隔复习系统（SRS）在类似第 1、3、7、14、30 天的递增节点上自动弹窗，只在快忘掉前触发提取，用最少的总刷卡次数把长期留存稳在 85% 以上。

落地工具首选开源的 Anki[[8]](https://apps.ankiweb.net/)，并在牌组选项里直接开启新一代开源调度算法 FSRS（Free Spaced Repetition Scheduler）[[9]](https://github.com/open-spaced-repetition/fsrs4anki)。

相比老旧的 SM-2 算法，FSRS 基于难度（Difficulty）、稳定性（Stability）与可提取度（Retrievability）三参数模型，允许你像定服务 SLO 一样设定目标留存率（推荐 0.85–0.88），还能按你自己的历史刷卡日志拟合专属遗忘曲线，省下 20%–30% 的冗余复习量。若偏好更轻量的网页端卡片测验，也可以配合 Quizlet 建立小型主题词卡集[[10]](https://quizlet.com/)。算法负责算时机，大脑只负责做主动提取。

## 高留存程序员闪卡四步工艺

多数人用 Anki 不到两周就放弃，往往栽在第一步：直接导入网上流传的“5000 程序员词汇共享牌组”。那种正面只写孤立英文单词、背面堆两三个中文释义的干瘪卡片，没有语境、没有声音、没有画面，刷三天就会沦为机械点击。亲手打造 100 张带着个人工作语境的活卡，产出效果远胜刷完 3000 张死卡。

![一张高留存程序员闪卡的四要素：场景原句与根画面远胜干瘪词表](assets/08-root-and-flow-vocabulary/fig-04.svg)

一张高留存程序员闪卡严格包含四个要素：

1. **正面（触发器）——真实语境原句挖空**：把你在 RFC、PR 评审、源码注释或技术播客里亲眼遇见的原句直接贴进正面，对目标词或词块做挖空（Cloze），必要时用极短英文标注意图提示。原句尽量精简到 15 词以内，保证单卡 5–8 秒过关，避免 40 词长句拖垮刷卡节奏。
2. **背面（语义根）——简明英英释义加一句根画面**：只放两行高信噪比内容——一句来自牛津、朗文或剑桥学习词典的简明英英释义，加一句点破物理动作的 Root 联想。初期提炼画面较慢时，可让大语言模型协助起草初稿，再对照学习词典例句核准。
3. **听觉锚点——绑定原生发音与重音标**：只记拼写不记声音，开会听见依然认不出。每张卡附上词典音频或通过 YouGlish 检索真实语境母语发音片段[[11]](https://youglish.com/)，标清主重音（如 `de-PRE-cate`、`mi-TI-gate`、`in-ter-MIT-tent`），养成“每次翻卡必出声跟读整句两遍”的习惯。安静办公区不便开口时，把刷卡固定挪到通勤或午休散步时段。
4. **激活检验——第 3 轮复习时造自己工作的真句子**：单靠填对挖空只能验证被动识别。卡片流转到第 3 轮复习（约第 4–7 天）时，停下来 15 秒，口头用它造一句描述你本周真实迭代、线上 Bug 或架构权衡的短句。如果造不出来，往往说明卡片切得太碎，应立即把孤立单词改存成带搭配的完整工程词块。

对比下面两张针对 `drain` 的卡片，就能直观感受到工艺差距：

```text
【干瘪死卡（批量导入型）】
正面：drain
背面：v. 排水；排空；耗尽  n. 排水管

【高留存活卡（四步工艺型）】
正面：We need to {{c1::drain in-flight requests}} before restarting the node.
      (hint: let ongoing traffic finish emptying out safely)
背面：
  [EN] to let liquid or active load flow out gradually until empty
  [Root] 拔掉池底塞子、关上进水口，等管子里存量水流干再拆管
  [Audio] /dreɪn/（整句出声跟读两遍）
  [R3 激活造句] "Let's drain the Canary pod first so we don't drop live WebSocket connections."
```

前者刷十遍仍只会生硬地说 *"stop traffic slowly"*；后者刷满三轮，下次发布评审时 `drain in-flight requests` 会自然滑到嘴边。

## 防词库垃圾化的三问收词漏斗

掌握造卡工艺后，最常见的反模式是“见词就收”：装上浏览器一键划词插件，读两篇文档顺手收进 60 个生词，两周攒出 800 张待复习堆积。一旦每日待刷队列越过 150 张，轻松的 10 分钟微习惯会瞬间恶化成令人焦虑的苦差，漏刷三天直接弃坑。

词库和生产系统一样，必须有入口准入和定期垃圾回收。按下“加入闪卡”前，先过一遍三问收词漏斗：

![遇到生词到底收不收进闪卡？三问防词库膨胀垃圾化](assets/08-root-and-flow-vocabulary/fig-05.svg)

### 第一问：未来三个月内，我会在技术领域或日常沟通里再遇见它吗？

这一步先挡掉 70% 的低频噪音。技术文章里偶尔出现的冷僻文学词、偏门法律短语或跨领域冷门专有名词，查完英英释义看懂当前句即可放手，不用挤占每天的主动提取配额。

### 第二问：我只需要“看懂它”，还是需要“自己说出/写出它”？

区分阅读识别词（Passive Vocabulary）与口语写作产出词（Active Vocabulary），能直接把复习负荷砍半：

- **阅读识别词（Passive）**：读论文、RFC 或开源长贴时扫一眼懂大意即可，无需自己主动写出来（例如 `idiosyncratic`、`ubiquitous`、`ephemeral`）。这类高频阅读词只需放进轻量识别卡——正面展示完整英文句并高亮目标词（不挖空），背面放英英简释与根画面，2 秒闪过画面即算通过。
- **口语写作产出词（Active）**：能直接提升站会、PR 评审与设计文档精准度的高复用动词与工程词块（例如 `mitigate impact`、`narrow down the root cause`、`roll out incrementally`）。只有它们才配享受完整的四步工艺，做成挖空回填、音频跟读与第 3 轮造句卡。

在 Anki 中拆分为 `Eng::Passive` 与 `Eng::Active` 两个子牌组，就能让阅读广度与表达精度各走各的节奏。

### 第三问：今天的新卡触顶了吗？旧队列里有“无感死卡”该删吗？

两条流量控制阀决定 SRS 能否安稳跑满一年：

- **严守每日新卡上限不超过 15 张**：按 FSRS 85%–88% 目标留存率的稳态比例估算，长期每日复习总量大约是每日新卡数的 6 到 8 倍。每天新增 10 张，稳态复习量在 60–80 张（约 10 分钟）；若一时兴起每天塞进 50 张，一个月后就要面对 350 张复习轰炸。好词太多时先存进临时收集箱，每天只挑最有共鸣的 5–10 条精制成活卡。
- **每周清理“无感死卡”（Leech Pruning）**：Anki 会自动给连续忘掉超过 4 次的卡片打上 `leech` 标签。别因沉没成本舍不得删——每周花 5 分钟巡检，冲动收藏、毫无使用冲动的冷词果断删除；确实核心却总记不住的词，说明原句太干或画面没立住，直接重写成贴近当下项目的完整词块卡。

## 深度工程实战 Case Study

前文搭好了“英英释义 → Root & Flow 画面 → 词根解码 → FSRS 活卡”的方法论，真正的检验在高压工程现场。下面四个脱敏实战 Case 分别覆盖近义词排雷、多义词画面打通、Anki 词库重构与论文长词现场破译。

### Case 1：一场因用错近义词引发的跨国故障沟通乌龙——`mitigated` 错说成 `resolved`、`deprecated` 错写成 `removed` 的两起现场复盘

【示意】中文工程口语常把“回滚止血”和“根因消除”统称“解决了”，把“弃用但兼容”和“彻底删除”统称“下线了”。直译进跨时区值班频道或版本邮件，极易引发真实事故。

#### 事故 A：刚完成回滚就发 `Incident resolved`，触发状态页误关与二次雪崩

某跨区域支付网关在 UTC 09:14 爆发 502 报错飙升。值班研发（On-call Dev）于 09:28 完成回滚，见曲线回落便顺手发出消息：

```text
[09:29 UTC] @oncall-dev:
Rollback is done and 502 rate is back to 0.1%. Incident resolved!
Heading out for lunch.

[09:31 UTC] @status-page-coord:
Copy that. Marking status page "Resolved" and closing the P1 war room.

[09:33 UTC] @sre-handoff (EU):
Saw resolved. Cancelling heap dump job and releasing canary pod-7f9b.

[12:41 UTC] @alert-bot:
[CRITICAL] payment-gateway 502 > 18% in eu-west-1. OOMKilled: 14 pods.
```

翻车解剖：值班研发本意是“先止血稳住了”，但 SRE 状态机里 `resolved` 是强契约信号，代表影响归零、根因已除且不会复发。该词直接触发状态页误标绿、值班接力撤防，并导致留存现场的堆快照被取消。三小时后定时结算任务再次触发同一内存泄漏，全区二次雪崩且现场证据已丢。

专业修正版必须把“止血状态”与“根因调查”硬拆开：

```text
[09:29 UTC] @oncall-dev (修正版):
Rollback done; 502 rate back to baseline (0.1%).
Impact is mitigated, NOT resolved yet.
- Keeping canary pod-7f9b cordoned for heap dump analysis.
- Status page: set to "Monitoring", keep war room open for @sre-handoff
  until root cause investigation confirms no leak recurs.
```

#### 事故 B：对外版本邮件把 `deprecated` 错写成 `removed`，合作方深夜拉响 P0 警报

开放平台计划在 v2.4 将旧版签名接口标记弃用、留出 180 天兼容窗口并于 v3.0 删除。撰稿人把“下线旧接口”误译成了 `removed`：

```text
Subject: [Action Required] Platform API v2.4 Release Notes
Hi Partners,
The legacy webhook endpoint (/v1/hooks/verify-sha1) has been removed
in v2.4, effective Friday 00:00 UTC. Please switch to /v2 immediately.
```

邮件发出 22 分钟后，北美核心合作方在凌晨紧急升级回信：

```text
Subject: URGENT P0 — Breaking change with 48h notice?!
Our settlement pipeline depends on /v1/hooks/verify-sha1 and we never
received the 180-day SLA notice. We paged our payments team and froze
our Q4 release. Will traffic hard-fail on Friday?
```

翻车解剖：`removed` 意味着代码路径物理删除、请求立即 404/410，属于破坏性变更；真实动作是 `deprecated`（官方宣告不再推荐但继续全量兼容）。专业修正版须把状态、兼容承诺、删除排期写清：

```text
Subject: [Deprecation Notice] /v1/hooks/verify-sha1
Starting in v2.4 (Friday 00:00 UTC), /v1/hooks/verify-sha1 is officially
deprecated.
- No breaking change: fully supported across v2.x, zero error impact.
- Scheduled removal: slated to be removed in v3.0 (180-day window).
- Action: migrate to /v2/hooks/verify-sha256 using the attached guide.
```

#### 六组高频易混工程近义词对照表

| 近义词组 | 中文常混译 | 英文工程边界 | 误用后果 | 规范句式 |
| :--- | :--- | :--- | :--- | :--- |
| `mitigated` / `resolved` | 解决了 | 仅止血降影响 vs 根因彻底消除 | 状态页误关、现场销毁 | `Impact is mitigated; root cause not resolved yet.` |
| `deprecated` / `removed` | 下线了 | 标弃用仍兼容 vs 物理删除报错 | 合作方误判中断拉 P0 | `Deprecated in v2.4; scheduled for removal in v3.0.` |
| `degraded` / `down` | 挂了 | 降级变慢尚可用 vs 完全不可用 | 误触发整区切流 | `Service is degraded with high p99, not down.` |
| `workaround` / `fix` | 修好了 | 临时绕过症状 vs 改代码除根因 | 临时配置被遗忘留债 | `Applied a config workaround; permanent fix in PR.` |
| `stale` / `expired` | 过期了 | 落后于源状态 vs 越过显式 TTL | 混淆一致缺陷与超时 | `Cache served stale data before the TTL expired.` |
| `timeout` / `refused` | 连不上 | 无回音等到超时 vs 对端 RST 拒连 | 丢包与端口未听查反 | `Connections are timing out, not refused.` |

### Case 2：用 Root & Flow 画面一次打通 6 个分布式与内核高频多义词家族

传统词典把 `spill`、`starve`、`saturate`、`evict`、`taint`、`preempt` 割裂译成溢写、饥饿、饱和、驱逐、污点、抢占。抓住它们的物理根画面（Root），语义在 OS、Kubernetes、数据库与缓存间的流动（Flow）就能一眼打通。

1. **`spill`（Root：水满漫出杯沿，洒到旁边桌面上）**
   - **语义流动**：凡是“高速小容器塞满，多余临时数据卸往慢速大空间”，都用 `spill`。编译器寄存器不够把变量挪到内存栈帧叫 `register spilling`；Spark/PostgreSQL 内存装不下排序或哈希中间结果、写往本地盘防 OOM 叫 `spill to disk`。
   - **工程原句**：
     - `When hash aggregation exceeds work_mem, PostgreSQL spills buckets to temp disk files.`（`work_mem` 这个小杯子满了，中间桶顺着杯沿溢写到临时文件。）
     - `Excessive register spilling in the hot loop added 18% CPU overhead.`（热点循环活跃变量挤爆寄存器，频繁溢回栈内存拖慢执行。）
2. **`starve`（Root：排在餐桌末尾长期分不到口粮，活活饿僵）**
   - **语义流动**：共享资源竞争中，弱势任务长期抢不到配额而停滞即 `starve`。OS 线程拿不到 CPU 时间片是 `thread starvation`；读多写少下写锁永远排队是 `writer starvation`；阻塞 I/O 霸占协程事件循环也会 `starve concurrent tasks`。
   - **工程原句**：
     - `Under heavy reads, the non-fair RWLock starved incoming writers for 40 seconds.`（读者源源不断吃饱，写者在队尾断粮整整 40 秒。）
     - `Avoid blocking file I/O on async workers, or you will starve network tasks.`（同步阻塞占死工作线程，同池网络协程瞬间饿僵。）
3. **`saturate`（Root：海绵吸满最后一滴水，再滴一滴立刻外溢）**
   - **语义流动**：刻画资源利用率触顶并进入排队恶化拐点。打满网卡带宽是 `saturate the NIC`；并发随机写吃穿磁盘吞吐上限是 `saturate disk IOPS`；线程池全员满载导致队列堆积是 `thread pool saturation`。
   - **工程原句**：
     - `The backfill job saturated primary write IOPS, pushing p99 latency past 2 seconds.`（回填任务把主库写 IOPS 这块海绵彻底灌透，交易请求在外积水排队。）
     - `Traffic doubled without saturating CPU, pointing to downstream lock contention.`（CPU 海绵尚未吸满，直接排除算力瓶颈。）
4. **`evict`（Root：房东发驱逐令，把租客连同物件请出公寓腾房）**
   - **语义流动**：区别于主动销毁数据的 `delete`，`evict` 指容量触顶时按策略把现存对象请出当前层。Redis/CPU 按 LRU 赶走冷键叫 `cache eviction`；内核内存吃紧回收页叫 `page eviction`；K8s 节点磁盘或内存告急赶走低等级 Pod 叫 `pod eviction`。
   - **工程原句**：
     - `Large session spikes triggered aggressive LRU eviction, cutting hit ratio to 71%.`（大对象涌入内存公寓，房东被迫批量驱逐老住户。）
     - `Kubelet evicted three BestEffort pods once node disk usage crossed 85%.`（节点磁盘告急，kubelet 先请出保障等级最低的租客保命。）
5. **`taint`（Root：清水滴入一滴墨汁，打上“生人勿近”的沾染标记）**
   - **语义流动**：K8s 给 GPU 或维护节点打 `taint`（污点），排斥没声明 `toleration`（容忍）的普通 Pod；安全静态分析给不可信输入打标记并追踪其流向 SQL/Shell，叫 `taint analysis`（污点分析）；Linux 加载闭源模块后也会置位 `tainted` 标志。
   - **工程原句**：
     - `We tainted A100 nodes with gpu=true:NoSchedule to block general stateless pods.`（给算力节点贴排斥印记，没带通行证的服务自动绕行。）
     - `Static taint analysis caught an unsanitized query parameter reaching raw SQL.`（输入刚进门就被滴墨追踪，在落入原生 SQL 前当场拦截。）
6. **`preempt`（Root：急诊室里危重伤员直接接管正在使用的手术台）**
   - **语义流动**：`pre-`（提前）+ `empt`（买断拿走），在系统里指高优角色中途打断低优任务、强行接管资源。OS 时钟中断剥夺线程是 `preemptive scheduling`；K8s 高优 Pod 踢走离线批处理 Pod 是 `pod preemption`；云厂商随时可回收的廉价机器是 `preemptible VM`。
   - **工程原句**：
     - `High-priority inference pods preempted batch training jobs during evening peak.`（晚高峰到来，在线推理像急诊病人直接接管离线训练台位。）
     - `Workers checkpoint every 60s to recover cleanly when a preemptible VM is reclaimed.`（抢占式实例随时可能被收回，每分钟落检查点以便续跑。）

| 核心词 | 物理根画面 | 操作系统 / 内核层 | Kubernetes / 云基建层 | 数据库 / 缓存 / 分布式层 |
| :--- | :--- | :--- | :--- | :--- |
| `spill` | 水满漫出杯沿 | 寄存器溢写栈帧 | 内存超限溢写临时卷 | 排序 / 聚合 `spill to disk` |
| `starve` | 队尾长期断粮 | 线程 / 锁饥饿 | 低优任务拿不到调度 | 读写锁写者饥饿、协程饿死 |
| `saturate` | 海绵吸饱外溢 | CPU / NIC 带宽吃满 | 节点算力或连接池饱和 | 主库 IOPS 饱和引发排队飙升 |
| `evict` | 房东贴驱逐令 | 内存压力触发页回收 | 节点告急 `pod eviction` | Redis / CPU 缓存 LRU 淘汰 |
| `taint` | 清水滴墨标记 | 非主线模块 `tainted` | 节点污点排斥普通 Pod | 安全 `taint analysis` 追踪 |
| `preempt` | 急诊接管手术 | 内核抢占式调度 | 高优 Pod 抢占 / 抢占 VM | 事务锁抢占与高优查询插队 |

### Case 3：从 800 张“雪崩死卡”到 120 张“高命中活卡”——一位工程师重做 Anki FSRS 词库的完整手术实录

【示意】后端工程师陈工曾导入“5000 技术高频词”共享包并配了划词自动入库。六周后词库膨胀到 800 张，每日到期卡达 214 张，单卡发呆 14 秒、重来率高达 38%，出差漏刷三天后几乎弃坑。他用“四步造卡工艺 + 三问收词漏斗”完成了一次彻底手术。

#### 诊断：五张让人一看到就想跳过的“中英死绑卡”

他抽出遗忘次数最多的五张 `leech` 死卡：

```text
【死卡 1】backpressure  -> n. 背压；反压力
【死卡 2】idempotent    -> adj. 幂等的
【死卡 3】debounce      -> v. 防抖；去抖动
【死卡 4】converge      -> v. 收敛；汇聚
【死卡 5】overhead      -> n. 开销；管理费用
```

这五张卡失败在同四点：正面孤立拼写缺乏搭配触发器（不知配 `apply` 还是 `converge on`）；中文术语比英文更抽象，缺少物理画面；没有重音与音频，开会听见依然卡壳；产出词与阅读词混堆，拖垮每日复盘预算。

#### 手术：逐张改造成四步工艺活卡（完整可导入格式）

陈工拆出 `Eng::Active` 与 `Eng::Passive`，开启 FSRS（目标留存率 0.86、每日新卡上限 8 张），把最近评审里亲历的短句裁到 14 词内，重铸出五张高命中活卡：

```text
--- Card 1 (Deck: Eng::Active) ---
Front: When downstream slows, the broker {{c1::applies backpressure}} to producers.
       (hint: push resistance upstream so queues do not blow up)
Back:  [EN] resistance pushed back against incoming flow to prevent overload
       [Root] 下游水管变细憋住水流，水压倒顶逼上游拧小龙头
       [Audio] /ˈbækˌpreʃ.ər/ (BACK-pres-sure) — 整句跟读 2 遍
       [R3] "Our Kafka consumer applies backpressure instead of dropping batches."

--- Card 2 (Deck: Eng::Active) ---
Front: Make the payment retry endpoint {{c1::idempotent}} with a request key.
       (hint: repeating the same call produces the exact same result)
Back:  [EN] yielding the same effect whether run once or repeated many times
       [Root] 电梯按钮按一次亮灯，连按十次结果一样，不会多叫来九部梯
       [Audio] /ˌaɪ.demˈpoʊ.tənt/ (eye-DEM-poh-tent) — 整句跟读 2 遍
       [R3] "Because the billing webhook is idempotent, retries never double-charge."

--- Card 3 (Deck: Eng::Active) ---
Front: We {{c1::debounced}} search input by 300 ms to cut redundant queries.
       (hint: wait until rapid triggers settle before firing once)
Back:  [EN] to ignore rapid repeated triggers and run only after a brief pause
       [Root] 按键金属簧片按下会微颤几下，滤掉抖动只认稳住那一次
       [Audio] /diːˈbaʊns/ (dee-BOUNCE) — 整句跟读 2 遍
       [R3] "Let's debounce file-watcher events so one save triggers one build."

--- Card 4 (Deck: Eng::Active) ---
Front: After the partition heals, replicas {{c1::converge on}} one shared state.
       (hint: move from different paths toward a single final point)
Back:  [EN] to gradually move closer and arrive at the same state or value
       [Root] 几条分散山溪顺谷底汇拢，最终合成同一股水流
       [Audio] /kənˈvɜːrdʒ/ (kun-VERJ) — 整句跟读 2 遍
       [R3] "The gossip ring took 12 seconds to converge after node rejoin."

--- Card 5 (Deck: Eng::Active) ---
Front: Full trace sampling adds noticeable CPU {{c1::overhead}} on hot paths.
       (hint: indirect cost spent on management rather than core work)
Back:  [EN] extra resources spent running or managing a task beyond core work
       [Root] 开店除进货外，头顶那层房租水电照明都算额外固定花销
       [Audio] /ˈoʊ.vər.hed/ (OH-ver-hed) — 整句跟读 2 遍
       [R3] "Zero-copy parsing cut our gateway memory overhead by a third."
```

#### 清洗分流与 30 天 FSRS 队列负载压降对照表

过完三问漏斗，800 张旧卡被彻底分流：删除 520 张低频词、过熟词与无感死卡；将 35 张仅需认得的论文高频词（如 `ephemeral`、`orthogonal`）降级进 `Eng::Passive` 做 2 秒不挖空识别卡；只留 85 张真实工作高频词块精铸进 `Eng::Active`，合计 120 张活卡。30 天实测对比如下：

| 观察节点 | 总卡数 | 每日新卡限额 | 每日到期量 | 单日总耗时 | 平均单卡耗时 | 重来率（Again） | 本周工作主动复用次数 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Day 1（手术前） | 800 张死卡 | 未限流 | 214 张 | 50 分钟 | 14.0 秒 | 38% | 1 次（需查翻译） |
| Day 7（清洗完） | 120 张活卡 | 8 张 | 74 张 | 9.5 分钟 | 7.7 秒 | 19% | 4 次 |
| Day 14（拟合后） | 120 张活卡 | 6 张 | 58 张 | 6.8 分钟 | 7.0 秒 | 14% | 7 次 |
| Day 21（过渡期） | 120 张活卡 | 5 张 | 43 张 | 4.8 分钟 | 6.7 秒 | 11% | 11 次 |
| Day 30（稳态） | 120 张活卡 | 5 张 | 34 张 | 3.6 分钟 | 6.3 秒 | 9% | 15 次（口头脱口而出） |

砍掉 85% 的冗余死卡后，刷卡从 50 分钟苦役缩成通勤 4 分钟不到的轻习惯，重来率压到 9%，而 PR 与站会里的真实调用频次翻了十倍以上。

### Case 4：词根词缀现场破译实战——不查词典读懂一段含 8 个陌生学术与系统长词的数据库论文摘要

读分布式存储论文或 RFC 时，每遇到长词就切出查词典会彻底打碎阅读心流。演练目标很简单：零查词典，仅凭词素切分与上下文物理画面，一口气啃下下面这段 140 词分布式日志存储英文摘要（【示意】）。

#### 待破译原文（含 8 个标注长词）

```text
Modern cloud storage engines operate across `heterogeneous` hardware tiers,
where `transient` network glitches frequently trigger duplicate RPC retries.
Without strict `idempotency` guarantees, replayed writes can silently corrupt
metadata state. In this paper, we present AtlasLog, a replicated write-ahead
log designed to `propagate` commits reliably across geo-distributed shards.
AtlasLog assigns `monotonically` increasing epoch numbers to every batch so
that recovery follows a `deterministic` replay order regardless of packet
reordering. Under bursty workloads, small random updates typically suffer
from severe lock `contention` on the shared index tree. To eliminate this
bottleneck, AtlasLog introduces a staging ring that `coalesces` adjacent
dirty pages before flushing them sequentially to NVMe devices. Our evaluation
on a 64-node cluster shows 2.4x higher write throughput and 47% lower p99
tail latency than baseline Raft-backed stores.
```

#### 八个陌生长词现场破译实录

按“剥前后缀抓核心词根 → 还原物理动作 → 代回系统因果链验真”三步，逐个现场拆解：

1. **`heterogeneous`（`hetero-` 不同 + `gen` 种属 + `-eous` 形容词）**：出身与规格各不相同的组合。修饰 `hardware tiers`，即混用多种 SSD/HDD/机型的“异构硬件层级”。
2. **`transient`（`trans-` 穿过 + `i` 行走 + `-ent` 形容词）**：一阵风穿堂而过、不会停留。修饰引发重试而非永久宕机的 `network glitches`，即“短暂的、瞬态的网络抖动”。
3. **`idempotency`（`idem-` 相同 + `pot` 效力 + `-ency` 名词）**：无论施加几次，效力都与首次相同。若无此保护，`replayed writes`（重放写）会写坏元数据，锁定为“幂等性”。
4. **`propagate`（`pro-` 向前 + `pag` 插枝固定 + `-ate` 动词）**：像园丁压条繁殖般把枝条一节节铺满田地。放在 `across geo-distributed shards` 中，指把提交可靠地“传播同步”至各远端分片。
5. **`monotonically`（`mono-` 单一 + `ton` 音调走向 + `-ically` 副词）**：音调朝单一方向走、不再折返。修饰 `increasing epoch numbers`，即纪元号只进不退的“单调递增”。
6. **`deterministic`（`de-` 彻底 + `termin` 边界终点 + `-istic` 形容词）**：终点边界从起点即被钉死、无随机漂移。无论收包如何乱序，恢复都按唯一可复现顺序回放，即“确定性的”。
7. **`contention`（`con-` 共同 + `tent` 拉紧绷直 + `-tion` 名词）**：多方同时死拽同一根绳子互不相让。落在 `lock` 与 `shared index tree` 之间，正是多线程抢锁的“锁争用”。
8. **`coalesce`（`co-` 共同 + `al` 滋养生长 + `-esce` 渐变成某状态）**：几滴水珠或组织逐渐长到一块儿融成整体。结合 `adjacent dirty pages` 与 `flushing sequentially`，指把零散相邻脏页“聚并合并”成大块顺序刷盘。

#### 破译核验与同族词扩张对照表

通读完毕后再核对英英词典，既验证推演零偏差，又顺手收割整片同源词族：

| 目标长词 | 词素结构 | 现场盲猜义 | 简明英英词典核验 | 顺手带出同族词 |
| :--- | :--- | :--- | :--- | :--- |
| `heterogeneous` | `hetero-` + `gen` + `-eous` | 规格不一的、异构的 | consisting of different kinds of parts | `homogeneous`、`generate` |
| `transient` | `trans-` + `i` + `-ent` | 穿堂即逝的、瞬态的 | lasting for only a short time | `transit`、`transition` |
| `idempotency` | `idem-` + `pot` + `-ency` | 重复调用效果不变 | property where repeated ops match one op | `idempotent`、`potential` |
| `propagate` | `pro-` + `pag` + `-ate` | 向外扩散传播同步 | to spread or transmit through a medium | `propagation`、`backpropagation` |
| `monotonically` | `mono-` + `ton` + `-ically` | 单向持续不折返地 | varying in one direction without reversal | `monotonic`、`monolith` |
| `deterministic` | `de-` + `termin` + `-istic` | 结果唯一可复现的 | fully determined with no randomness | `determine`、`terminate` |
| `contention` | `con-` + `tent` + `-tion` | 多方争抢共享资源 | competition over a shared resource | `contend`、`tension`、`extend` |
| `coalesce` | `co-` + `al` + `-esce` | 零散块融合成整块 | to come together and merge into one mass | `coalescing`、`adolescent` |

回看整段 140 词摘要，不用查一次词典即可提炼出完整系统逻辑：AtlasLog 针对异构硬件下的瞬态抖动重放与共享索引锁争用，靠单调纪元号保障跨分片传播后的确定性恢复，靠暂存环聚并相邻脏页再顺序刷盘，在 64 节点集群上将写吞吐提升 2.4 倍、p99 尾延迟压低 47%。读论文与 RFC 时，先用词根加系统常识一气读穿，只有整节读完仍反复出现的高价值词，再放进三问漏斗决定是否入库。

### Case 5：跨时代词义偏移与双词典选型——当高阶学习词典查不到老义项时

读现代工程文档与近百年英文文章，Oxford Learner's Dictionaries 与 Longman 这类学习词典最省力，因为它们用两三千核心词解释当代最常用义项。但一旦顺着兴趣去读百年以上的经典英文散文（例如培根、兰姆或十九世纪的科学随笔），或者读老牌系统论文里的传统用法，学习词典常常会把某些旧义项裁掉，让你误以为自己看错了句子。

此时值得在案头或电子词典库里补一本承袭《牛津英语大辞典》（OED）谱系的简明案头词典，例如 *Concise Oxford Dictionary* 第九版（COD9，1995，Della Thompson 主编）[[12]](https://en.wikipedia.org/wiki/Concise_Oxford_English_Dictionary)；若偏爱中英对照查阅经典文献，《英汉大辞典》第三版轻便本也是顺手的替代工具。下表用四个跨越数百年的高频词，看“一词随年代流动”怎样直接打通技术英语与经典阅读：

| 英文词 | 现代高阶词典常见义 | 经典散文 / 传统义项（COD9 常见） | 现代工程语境里的血缘延续 |
|---|---|---|---|
| `presently` | 过一会儿、目前 | 立刻、马上（如培根散文用法） | 提醒读者按年代而非单一中文标签判断副词紧迫度 |
| `nice` | 友好的、不错的 | 精确的、挑剔微细的（a nice distinction） | 技术评审里 `a nice distinction` 指“极其细微准确的区分”，并非“好听的区分” |
| `sound` | 声音、听起来 | 稳固无懈可击的、逻辑完备的 | 类型系统与形式化验证里的 `soundness`（可靠性）正是此义的直系后代 |
| `trivial` | 微不足道的 | 平凡显然的、无需额外推导的 | 数学与内核注释中的 `non-trivial` 指“暗藏边界与复杂度”，绝非“挺重要”这么模糊 |

把这两类词典按文本年代分工，查词就不再卡壳：日常看 API 文档、RFC 与近百年散文，开 OALD / LDOCE；翻经典文选遇到“每个词都认识、连起来却费解”的句子，立刻切到 COD9 或历史义项词典核对旧义。看清一个词如何跨越四个世纪演进，根画面会比孤立背词表牢固得多。

配套练习：直接打开 [在线练习台 · 词义与画面闪卡](./playground/index.html?tab=flash) 刷 50 张高频多义词与易混词对卡片。

## 工程英语落地 Runbook

下面几步可以按需挑着用，把“英英释义 + Root & Flow + 间隔复习”慢慢揉进日常查词里：

- [ ] **切换日常查词默认源为英英学习词典（5 分钟）**：把浏览器划词与手机词典首选源设为 Oxford Learner's Dictionaries、Longman 或 Cambridge 英英模式，养成先读两行简明英文释义、实在卡壳再核中文的习惯。
- [ ] **建立六组易混工程近义词写作自检条（10 分钟）**：把 `mitigate/resolve`、`stale/expired`、`deprecate/remove`、`authenticate/authorize`、`concurrency/parallelism`、`crash/hang` 写入个人工程速查笔记，本周发 PR、回 Issue 和写故障同步前逐条自检。
- [ ] **口述八个高频多义词的 Root 根画面（15 分钟）**：合上本篇，看着 `flush`、`yield`、`drain`、`fork`、`throttle`、`graceful`、`pool`、`pin` 八个词，逐一大声讲出其物理动作画面，并各举一个你所在系统的真实用法。
- [ ] **配置 Anki + FSRS 双子牌组（10 分钟）**：新建 `Eng::Active` 与 `Eng::Passive` 两个子牌组，在选项里开启 FSRS，将目标留存率设为 0.85–0.88，每日新卡上限硬锁在 10–15 张以内。
- [ ] **按四步工艺亲手制作首批 10 张活卡（20 分钟）**：从本周实际读过的文档、源码注释或播客里挑 10 个高复用词块，裁剪原句至 15 词以内做成挖空正面，背面配齐英英简释、一句 Root 画面与发音音频，避免批量导入现成中英词表。
- [ ] **绑定固定碎片刷卡时段并出声跟读（每日 10 分钟）**：把刷卡固定在通勤、午休散步或睡前，每次翻卡跟着音频把整句读两遍；遇到第 3 轮复习的卡片，停 15 秒口头造一句描述本周真实工作的短句。
- [ ] **启用三问收词漏斗拦截低频词（立即生效）**：阅读遇生词先过“三个月内会再见吗 / 只需认得还是主动用 / 今日新卡超 15 张了吗”三问，冷僻词看懂即放过，超额好词先留收集箱不灌主队列。
- [ ] **用九组高频词根拆解一篇英文技术文档（15 分钟）**：打开一篇 RFC、架构博客或版本发布说明，圈出带 `de-`、`re-`、`pre-`、`trans-`、`inter-`、`-duct`、`-port`、`-spect`、`-rupt` 的 8–10 个长词，先靠词素推演再查英英词典核验。
- [ ] **执行每周五 5 分钟死卡垃圾回收（每周一次）**：筛选连续答错超 4 次或毫无共鸣的滞留卡片，删除冲动收藏的冷词，或把过碎的单词卡改写成完整工程词块，保持每日复习总量稳态在 100 张以内。

## 参考文献

[1] Wikipedia — Forgetting curve (Hermann Ebbinghaus) (https://en.wikipedia.org/wiki/Forgetting_curve)
[2] Wikipedia — Spaced repetition & Spacing effect (https://en.wikipedia.org/wiki/Spaced_repetition)
[3] Wikipedia — Testing effect (Active Recall) (https://en.wikipedia.org/wiki/Testing_effect)
[4] Oxford Learner's Dictionaries — About the Oxford 3000 and 5000 (https://www.oxfordlearnersdictionaries.com/about/wordlists/oxford3000-5000)
[5] Longman Dictionary of Contemporary English — Longman Defining Vocabulary (2000 words) (https://www.ldoceonline.com/)
[6] Cambridge Dictionary — English-English Learner's Dictionary (https://dictionary.cambridge.org/)
[7] Victoria University of Wellington — Academic Word List (Averil Coxhead) (https://www.wgtn.ac.nz/lals/resources/academicwordlist)
[8] Anki — Open-Source Spaced Repetition Flashcards (https://apps.ankiweb.net/)
[9] Open Spaced Repetition — FSRS (Free Spaced Repetition Scheduler) Algorithm (https://github.com/open-spaced-repetition/fsrs4anki)
[10] Quizlet — Flashcards and Study Sets (https://quizlet.com/)
[11] YouGlish — Real-World English Pronunciation in Context (US/UK/AUS) (https://youglish.com/)
[12] Wikipedia — Concise Oxford English Dictionary (COD9 Heritage & Historical Senses) (https://en.wikipedia.org/wiki/Concise_Oxford_English_Dictionary)

---

[上一篇：ENG-07 化繁为简：3000 核心词、小词活用与口语脱壳四法](./07-3000-core-words-and-shell-shedding.md) · [目录](./README.md) · [下一篇：ENG-09 RFC、技术文档、论文与源码注释的结构化快读](./09-reading-rfcs-docs-and-source-comments.md)
