/* Curated engineering English Redline rewrite cases (20 pairs across 4 scenes). */
window.PEH_REDLINE_CASES = [
  // === 1. Code Review (5) ===
  {
    id: "cr-01",
    cat: "review",
    catLabel: "Code Review",
    title: "把指责式反问改成聚焦边界条件的技术问题",
    pitfalls: ["语气偏冲", "针对个人"],
    before: "Why did you write this loop like this? It's obviously going to OOM when the payload is large.",
    after: "Could we stream this batch instead of loading it into memory? With large payloads, accumulating all rows here may hit the memory limit.",
    why: "把 \"Why did you\" 和 \"obviously\" 换成 \"Could we\" + 具体触发条件，讨论立刻从「质疑人」回到「解决 OOM 风险」。",
    chapter: "../02-commits-prs-and-code-review/"
  },
  {
    id: "cr-02",
    cat: "review",
    catLabel: "Code Review",
    title: "把居高临下的「Just do X」改成带权衡理由的建议",
    pitfalls: ["命令口吻", "轻视工作量"],
    before: "This is way too complicated. Just use a hash map here and delete the helper class.",
    after: "Would a plain map be simpler here? Dropping the helper class would cut ~40 lines of indirection unless we expect more state fields soon.",
    why: "英文评审里 \"Just\" 暗含「这么简单你都没想到」；先提简化收益，再留一个 \"unless\" 给作者补充你没看到的上下文。",
    chapter: "../02-commits-prs-and-code-review/"
  },
  {
    id: "cr-03",
    cat: "review",
    catLabel: "Code Review",
    title: "区分阻塞缺陷与非阻塞细枝末节（Blocking vs Nit）",
    pitfalls: ["轻重不分", "容易引发摩擦"],
    before: "Rename this variable, the naming is bad. Also you forgot to check for nil on line 84.",
    after: "Blocking: line 84 can panic when `resp.Body` is nil—could we guard against that before decoding? Nit (non-blocking): renaming `d` to `retryDelay` would make the unit clearer.",
    why: "显式标注 `Blocking:` 和 `Nit:` 能让作者一眼知道哪些必须改、哪些可留可改，大幅减少反复来回的评审轮次。",
    chapter: "../02-commits-prs-and-code-review/"
  },
  {
    id: "cr-04",
    cat: "review",
    catLabel: "Code Review",
    title: "指出空指针/并发隐患时直接给最小修复方向",
    pitfalls: ["只否定不给解法", "指责语气"],
    before: "You didn't think about concurrency at all. Two goroutines will race on this cache.",
    after: "Heads-up on concurrency: `cache[key]` is read and written from multiple request handlers without a lock. Wrapping it in a `sync.RWMutex` (or `sync.Map`) should prevent the data race.",
    why: "去掉 \"You didn't think\"，直接点明共享变量和读写路径并附 1–2 个可行修法，作者几乎都会秒改并致谢。",
    chapter: "../02-commits-prs-and-code-review/"
  },
  {
    id: "cr-05",
    cat: "review",
    catLabel: "Code Review",
    title: "礼貌要求补充单测，而不是生硬打回",
    pitfalls: ["命令式打回", "缺验证范围"],
    before: "No tests. Please add unit tests before I can approve this.",
    after: "Logic looks solid! Could we add a unit test covering the expired-token fallback path before merging? Happy to approve right after.",
    why: "先肯定已通过审查的主体逻辑，再精确指定要补哪条边界用例，同时承诺补完即 approve，协作体验截然不同。",
    chapter: "../02-commits-prs-and-code-review/"
  },

  // === 2. PR 协作 (5) ===
  {
    id: "pr-01",
    cat: "pr",
    catLabel: "PR 协作",
    title: "把一句话模糊 PR 改成自包含的 Why / What / How Tested",
    pitfalls: ["缺背景", "评审成本高"],
    before: "Fix bug in timeout config and refactor retry logic.",
    after: "Why: checkout calls timed out under 5% packet loss because retries reused a depleted context deadline. What: assign a fresh 300ms per-attempt timeout capped at 2 retries. Tested: added unit tests for retry budget exhaustion and verified in staging (P99 dropped from 1.8s to 420ms).",
    why: "Reviewer 打开 PR 最怕猜「为什么要改、改了多大范围、测过没有」；三段短句把背景和实测数字摊平，审批速度翻倍。",
    chapter: "../02-commits-prs-and-code-review/"
  },
  {
    id: "pr-02",
    cat: "pr",
    catLabel: "PR 协作",
    title: "不同意 Reviewer 建议时，体面陈述取舍而非硬顶",
    pitfalls: ["防御性强", "缺乏共同目标"],
    before: "I don't agree with changing this. Making it generic is over-engineering and wastes time.",
    after: "Good point on future extensibility. Since we only have one storage backend planned this quarter, keeping the concrete struct avoids an extra abstraction layer for now. If a second backend lands, refactoring it should be straightforward—does that trade-off sound reasonable?",
    why: "先接住对方的真实关切（可扩展性），再用当下事实（单后端）说明取舍，最后以开放式征询收尾，不伤和气也不丢立场。",
    chapter: "../02-commits-prs-and-code-review/"
  },
  {
    id: "pr-03",
    cat: "pr",
    catLabel: "PR 协作",
    title: "礼貌把顺手提出的范围外需求拆到 Follow-up PR",
    pitfalls: ["被动塞需求", "或生硬拒绝"],
    before: "That's out of scope, I won't do it in this PR.",
    after: "Agree that unifying the error codes makes sense. To keep this diff small and easy to revert, I'd prefer to track that in a follow-up issue (#418) and keep this PR focused on the retry fix. Sound good?",
    why: "给出工程理由（小 diff、易回滚）+ 落地的 issue 编号，让「暂不在这里改」显得专业且有兜底。",
    chapter: "../02-commits-prs-and-code-review/"
  },
  {
    id: "pr-04",
    cat: "pr",
    catLabel: "PR 协作",
    title: "催评审时不尴尬：标明改动规模、重点与期望时间",
    pitfalls: ["纯催促", "无优先级信息"],
    before: "Hi, please review my PR ASAP, it's urgent.",
    after: "Hi @alex, could you take a quick look at PR #312 (~90 lines, mostly in `retry.go`) before Thursday EOD? It unblocks the v2.4 release cut; feel free to focus on the backoff cap logic.",
    why: "告诉对方「只需看 90 行、重点在哪个文件、为什么卡周四下班前」，比一句 \"ASAP\" 更容易排进别人的日程。",
    chapter: "../03-engineering-emails-and-async-chat/"
  },
  {
    id: "pr-05",
    cat: "pr",
    catLabel: "PR 协作",
    title: "改完评审意见后的精准回复，帮对方省去重读全篇",
    pitfalls: ["信息量过低", "复审成本高"],
    before: "Done, please check again.",
    after: "Updated in `a4f91c2`: added the nil guard on `resp.Body`, renamed `d` to `retryDelay`, and added a table-driven test for expired tokens. Ready for another look!",
    why: "贴上 commit 短哈希并逐项对账改了什么，Reviewer 点开单个 commit 10 秒就能点 Approve。",
    chapter: "../02-commits-prs-and-code-review/"
  },

  // === 3. 邮件与异步沟通 (5) ===
  {
    id: "msg-01",
    cat: "async",
    catLabel: "邮件与异步",
    title: "消灭「Hi, are you there?」，一条消息带全上下文",
    pitfalls: ["空打招呼", "跨时区多等一天"],
    before: "Hi Sarah, are you free? I have a quick question about the billing API.",
    after: "Hi Sarah, quick question on `POST /v2/invoices`: when `currency` is omitted, should the API default to `USD` or return `400`? The OpenAPI spec says optional, but staging returned `400`. No rush—whenever you're online!",
    why: "跨时区异步沟通里，发一句 \"are you free?\" 等于白白浪费一整轮往返；把问题、现象和预期写进第一条消息即可直接拿到答案。",
    chapter: "../03-engineering-emails-and-async-chat/"
  },
  {
    id: "msg-02",
    cat: "async",
    catLabel: "邮件与异步",
    title: "邮件 BLUF 结论前置，不要铺垫两段才亮诉求",
    pitfalls: ["铺垫太长", "核心动作被埋没"],
    before: "Last week we noticed latency spikes on the search cluster and tried tuning GC flags and connection pools, which helped a bit, though peak load still hits 90% CPU, so we are wondering if we could maybe add 2 nodes.",
    after: "Request: approve adding 2 search nodes (~$640/mo) before Friday's campaign. Context: GC and pool tuning lowered median latency, but peak CPU still saturates at 90%. Adding 2 nodes restores 35% headroom; please reply if you have any concerns by Wednesday noon.",
    why: "第一行亮明 `Request:`（要批什么、多少钱、何时截止），背景压缩成两句证据，并给出「无异议即推进」的明确时限。",
    chapter: "../03-engineering-emails-and-async-chat/"
  },
  {
    id: "msg-03",
    cat: "async",
    catLabel: "邮件与异步",
    title: "跨团队追进度：用事实和截止时间代替「Any update?」",
    pitfalls: ["像拷问", "没说清卡什么"],
    before: "Any update on the firewall ticket? We've been waiting for days.",
    after: "Following up on ticket NET-804 (staging Redis egress rule). Our load test is scheduled for Thursday morning—is this still on track for Wednesday, or should we plan a fallback window?",
    why: "把抱怨 \"waiting for days\" 换成「周四压测依赖它，周三能好还是我们需要改期」，既给紧迫感又留足体面和选择空间。",
    chapter: "../03-engineering-emails-and-async-chat/"
  },
  {
    id: "msg-04",
    cat: "async",
    catLabel: "邮件与异步",
    title: "排期已满时透明暴露取舍，而不是生硬说「没空」",
    pitfalls: ["直接拒人", "缺乏替代选项"],
    before: "Sorry, I'm too busy this sprint and can't take this task.",
    after: "My current sprint is committed to the Kafka migration (due Friday). I can either pick up the CSV export next Monday, or swap it with the schema cleanup if CSV is higher priority—which works better for you?",
    why: "亮出当前占用项和两个可选项（下周一接，或置换优先级），把「我不想做」变成「我们一起做优先级决策」。",
    chapter: "../03-engineering-emails-and-async-chat/"
  },
  {
    id: "msg-05",
    cat: "async",
    catLabel: "邮件与异步",
    title: "会后 30 秒异步纪要：Decision / Owner / Next Step",
    pitfalls: ["流于形式", "无人认领"],
    before: "Thanks everyone for the great discussion today! We talked about caching and rate limits and will keep working on it.",
    after: "Quick recap from today's sync: (1) Decision: roll out per-tenant token bucket at the gateway layer. (2) Action: @lin to open the RFC by Wed; @chen to benchmark Redis Lua overhead by Thu. (3) Open question: confirm burst quota with Product before Friday.",
    why: "删掉客套话，只留决策、带人名和日期的动作项、以及未决问题，缺席同事 15 秒就能完全对齐。",
    chapter: "../03-engineering-emails-and-async-chat/"
  },

  // === 4. 故障同步与无指责复盘 (5) ===
  {
    id: "inc-01",
    cat: "incident",
    catLabel: "故障与复盘",
    title: "故障通道标准更新：现状 + 影响面 + 动作 + 下次同步 ETA",
    pitfalls: ["只说在修", "引发反复追问"],
    before: "We know the API is down and we are looking into it right now, will update later.",
    after: "[Update 14:20 UTC] Impact: ~18% of EU checkout requests returning 503 since 14:08 UTC. Cause: connection pool exhaustion after config push `cfg-992`. Action: rolling back `cfg-992` now (~5 min). Next update at 14:30 UTC or upon recovery.",
    why: "值班室里最怕「在看了、稍后更新」；固定四要素（影响面、根因假设、正在执行的止血动作、下次精确播报时间）能瞬间稳住全局。",
    chapter: "../05-meetings-design-reviews-and-incident-calls/"
  },
  {
    id: "inc-02",
    cat: "incident",
    catLabel: "故障与复盘",
    title: "无指责复盘（Blameless）：把「谁操作失误」改成「系统缺少什么护栏」",
    pitfalls: ["指责个人", "阻碍真相暴露"],
    before: "Root cause: Dave ran the migration script on production by mistake without double-checking the environment flag.",
    after: "Contributing factor: the migration CLI defaulted to the production endpoint when `--env` was omitted, and did not require interactive confirmation for destructive DDL statements.",
    why: "人是靠不住的，系统护栏才靠得住；把主语从人名换成 CLI 默认值和缺失的确认门禁，才能导出真正防复发的改动。",
    chapter: "../04-design-docs-adrs-and-postmortems/"
  },
  {
    id: "inc-03",
    cat: "incident",
    catLabel: "故障与复盘",
    title: "把空洞的复盘改进项「以后更小心」改成可验收工程机制",
    pitfalls: ["口号式 AI", "无法验收"],
    before: "Action item: Engineers should be more careful when changing timeouts and review configs thoroughly.",
    after: "Action item (Owner: @maya, Due: Jan 15): add a CI schema check rejecting any downstream timeout greater than 50% of its caller's deadline, with unit tests covering retry multiplication.",
    why: "「更小心」永远无法防止下一次事故；可落地的 Action Item 必须包含具体负责人、截止日期和机器可执行门禁。",
    chapter: "../04-design-docs-adrs-and-postmortems/"
  },
  {
    id: "inc-04",
    cat: "incident",
    catLabel: "故障与复盘",
    title: "复盘中客观陈述时间线，去掉事后诸葛亮与情绪词",
    pitfalls: ["事后诸葛亮", "情绪化措辞"],
    before: "Unfortunately, nobody noticed the obvious memory leak for 3 hours, which caused a terrible outage.",
    after: "Between 09:00 and 12:10 UTC, RSS grew steadily from 1.2 GB to 3.8 GB without triggering alerts because the memory threshold was set at 95% (OOM occurred at 12:14 UTC).",
    why: "删掉 \"unfortunately / obvious / terrible\"，只摆时间戳、指标轨迹和告警阈值差距，问题本质一眼就清晰。",
    chapter: "../04-design-docs-adrs-and-postmortems/"
  },
  {
    id: "inc-05",
    cat: "incident",
    catLabel: "故障与复盘",
    title: "跨时区值班交接：交代现状、已排除项与下一步",
    pitfalls: ["信息零散", "接班重复踩坑"],
    before: "Passing this on to US team, latency is still a bit high, maybe check the DB.",
    after: "Handoff to US on-call: (1) Current state: mitigated via 20% traffic shed; P99 steady at 380ms. (2) Ruled out: primary DB CPU (<35%) and DNS latency are normal. (3) Next step: inspect Redis shard-04 hot keys (dashboard linked below) before lifting the shed.",
    why: "写明「已止血状态 + 已排除的嫌疑 + 下一步检查点」，接班人不会从零再查一遍已经排除的数据库。",
    chapter: "../05-meetings-design-reviews-and-incident-calls/"
  }
];
