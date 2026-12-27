# ENG-08｜输入引擎与词汇流动｜语言是流动的：用英文释义、画面直觉与间隔复习重构词库

> 英国作家 Virginia Woolf 在小说《海浪》里写过一句切中语言本质的话：*"I am rooted, but I flow."*（我扎根于土，却自在流动。）成年程序员背单词反复受挫，往往源于把词汇当成静态的中英键值表，强行用一对一中文标签把活生生的词义钉死。高效积累词库的底层逻辑恰恰相反：先让每个核心词扎根（Root）于一个具体可感的物理画面，再顺着这个画面让语义在不同生活与工程语境里自然流动（Flow），最后把记忆留存交给科学的间隔复习调度器，彻底斩断死板的中英绑定。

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
- **主动提取效应（Testing Effect）**：反复用眼扫读单词表只会制造“眼熟”的流畅错觉；唯有遮住答案、强迫大脑费力检索目标词（Active Recall），才能真正加固神经通路[[3]](https://en.wikipedia.org/wiki/Testing_effect)。

![艾宾浩斯遗忘曲线与间隔复习调度：在即将遗忘前精准触发提取](assets/08-root-and-flow-vocabulary/fig-03.svg)

如上图所示，间隔复习系统（SRS）在类似第 1、3、7、14、30 天的递增节点上自动弹窗，只在快忘掉前触发提取，用最少的总刷卡次数把长期留存稳在 85% 以上。

落地工具首选开源的 Anki[[8]](https://apps.ankiweb.net/)，并在牌组选项里直接开启新一代开源调度算法 FSRS（Free Spaced Repetition Scheduler）[[9]](https://github.com/open-spaced-repetition/fsrs4anki)。相比老旧的 SM-2 算法，FSRS 基于难度（Difficulty）、稳定性（Stability）与可提取度（Retrievability）三参数模型，允许你像定服务 SLO 一样设定目标留存率（推荐 0.85–0.88），还能按你自己的历史刷卡日志拟合专属遗忘曲线，省下 20%–30% 的冗余复习量。若偏好更轻量的网页端卡片测验，也可以配合 Quizlet 建立小型主题词卡集[[10]](https://quizlet.com/)。算法负责算时机，大脑只负责做主动提取。

## 高留存程序员闪卡四步工艺

多数人用 Anki 不到两周就放弃，往往栽在第一步：直接导入网上流传的“5000 程序员词汇共享牌组”。那种正面只写孤立英文单词、背面堆两三个中文释义的干瘪卡片，没有语境、没有声音、没有画面，刷三天就会沦为机械点击。亲手打造 100 张带着个人工作语境的活卡，产出效果远胜刷完 3000 张死卡。

![一张高留存程序员闪卡的四要素：场景原句与根画面远胜干瘪词表](assets/08-root-and-flow-vocabulary/fig-04.svg)

一张高留存程序员闪卡严格包含四个要素：

1. **正面（触发器）——真实语境原句挖空**：把你在 RFC、PR 评审、源码注释或技术播客里亲眼遇见的原句直接贴进正面，对目标词或词块做挖空（Cloze），必要时用极短英文标注意图提示。原句务必裁减到 15 词以内，保证单卡 5–8 秒过关，避免 40 词长句拖垮刷卡节奏。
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

这一步先挡掉 70% 的低频噪音。技术文章里偶尔出现的冷僻文学词、偏门法律短语或跨领域冷门专有名词，查完英英释义看懂当前句即可放手，绝不占每日宝贵的主动提取预算。

### 第二问：我只需要“看懂它”，还是需要“自己说出/写出它”？

区分阅读识别词（Passive Vocabulary）与口语写作产出词（Active Vocabulary），能直接把复习负荷砍半：

- **阅读识别词（Passive）**：读论文、RFC 或开源长贴时扫一眼懂大意即可，无需自己主动写出来（例如 `idiosyncratic`、`ubiquitous`、`ephemeral`）。这类高频阅读词只需放进轻量识别卡——正面展示完整英文句并高亮目标词（不挖空），背面放英英简释与根画面，2 秒闪过画面即算通过。
- **口语写作产出词（Active）**：能直接提升站会、PR 评审与设计文档精准度的高复用动词与工程词块（例如 `mitigate impact`、`narrow down the root cause`、`roll out incrementally`）。只有它们才配享受完整的四步工艺，做成挖空回填、音频跟读与第 3 轮造句卡。

在 Anki 中拆分为 `Eng::Passive` 与 `Eng::Active` 两个子牌组，就能让阅读广度与表达精度各走各的节奏。

### 第三问：今天的新卡触顶了吗？旧队列里有“无感死卡”该删吗？

两条流量控制阀决定 SRS 能否安稳跑满一年：

- **严守每日新卡上限不超过 15 张**：按 FSRS 85%–88% 目标留存率的稳态比例估算，长期每日复习总量大约是每日新卡数的 6 到 8 倍。每天新增 10 张，稳态复习量在 60–80 张（约 10 分钟）；若一时兴起每天塞进 50 张，一个月后就要面对 350 张复习轰炸。好词太多时先存进临时收集箱，每天只挑最有共鸣的 5–10 条精制成活卡。
- **每周清理“无感死卡”（Leech Pruning）**：Anki 会自动给连续忘掉超过 4 次的卡片打上 `leech` 标签。别因沉没成本舍不得删——每周花 5 分钟巡检，冲动收藏、毫无使用冲动的冷词果断删除；确实核心却总记不住的词，说明原句太干或画面没立住，直接重写成贴近当下项目的完整词块卡。

## 工程英语落地 Runbook

按顺序勾选以下 9 项动作，本周即可把“英英释义 + Root & Flow + 间隔复习”接入日常工程流：

- [ ] **切换日常查词默认源为英英学习词典（5 分钟）**：把浏览器划词与手机词典首选源设为 Oxford Learner's Dictionaries、Longman 或 Cambridge 英英模式，养成先读两行简明英文释义、实在卡壳再核中文的习惯。
- [ ] **建立六组易混工程近义词写作自检条（10 分钟）**：把 `mitigate/resolve`、`stale/expired`、`deprecate/remove`、`authenticate/authorize`、`concurrency/parallelism`、`crash/hang` 写入个人工程速查笔记，本周发 PR、回 Issue 和写故障同步前逐条自检。
- [ ] **口述八个高频多义词的 Root 根画面（15 分钟）**：合上本篇，看着 `flush`、`yield`、`drain`、`fork`、`throttle`、`graceful`、`pool`、`pin` 八个词，逐一大声讲出其物理动作画面，并各举一个你所在系统的真实用法。
- [ ] **配置 Anki + FSRS 双子牌组（10 分钟）**：新建 `Eng::Active` 与 `Eng::Passive` 两个子牌组，在选项里开启 FSRS，将目标留存率设为 0.85–0.88，每日新卡上限硬锁在 10–15 张以内。
- [ ] **按四步工艺亲手制作首批 10 张活卡（20 分钟）**：从本周实际读过的文档、源码注释或播客里挑 10 个高复用词块，裁剪原句至 15 词以内做成挖空正面，背面配齐英英简释、一句 Root 画面与发音音频，绝不批量导入现成中英词表。
- [ ] **绑定固定碎片刷卡时段并强制出声跟读（每日 10 分钟）**：把刷卡固定在通勤、午休散步或睡前，每次翻卡跟着音频把整句读两遍；遇到第 3 轮复习的卡片，停 15 秒口头造一句描述本周真实工作的短句。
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

---

[上一篇：ENG-07 化繁为简：3000 核心词、小词活用与口语脱壳四法](./07-3000-core-words-and-shell-shedding.md) · [目录](./README.md) · [下一篇：ENG-09 RFC、技术文档、论文与源码注释的结构化快读](./09-reading-rfcs-docs-and-source-comments.md)
