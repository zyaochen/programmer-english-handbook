# ENG-12｜程序员工程读写实战｜技术方案、ADR 与无指责故障复盘英文写作

> 跨国工程团队里，高级工程师与初级开发在英文写作上的分水岭，在于能否把高风险的架构权衡与复杂的故障因果写得客观、透明、可扫读、可拍板。优秀的英文技术长文无需华丽辞藻，却能让跨时区评委在三分钟内看清边界、代价与回滚路径，让复盘跳过追责扯皮、直接沉淀为自动化护栏。

## 核心结论

- **英文 RFC 靠“先划边界，再亮代价”赢得拍板**：用量化现状定义问题，用 `Non-Goals` 挡住范围蔓延，并列真实备选与 `Trade-offs`，评审才能聚焦决策。
- **无指责故障复盘（Blameless Postmortem）是一套可检查的语言契约**：在触发、多因归因、量化影响与自动化整改项四个模块里，把个人追责系统改写为工程护栏缺口。
- **轻量 ADR 是代码仓里的 300 词架构时间胶囊**：一页 Markdown 封存 Context、Decision、Consequences 与 Rejected Alternatives，诚实写清负向后果与重评边界，防止团队一年后重踩旧坑。
- **时间线靠 UTC 与过去时保真，长文靠首屏与版式提效**：严格区分 `Detected`、`Mitigated`、`Resolved` 并隔离事实与推论；全篇贯彻结论前置（BLUF）与可扫读性（Scannability）设计。

## 英文技术方案（RFC / Design Doc）五段骨架：先对齐边界，再谈取舍

许多程序员第一次写英文技术设计文档（RFC 或 Design Doc），习惯直接贴类图与接口定义，全文只强调所选方案的优点，绝口不提缺陷与备选。在跨国架构评审里，这种写法会让评委反复打断追问“为何现在改”“备选方案呢”“灰度怎么回滚”，把决策会拖成答辩战。

国际工程团队通行的 RFC 结构，本质上是英文议论文逻辑（Problem → Scope → Proposal & Counter-arguments → Risk Mitigation → Decision）的工程化落地。按下面五段骨架组织全文，评委三分钟就能抓住核心权衡。

![英文技术方案（RFC/Design Doc）五段骨架：先对齐问题边界，再谈方案取舍](assets/12-design-docs-adrs-and-postmortems/fig-01.svg)

### 第 1–2 段：Context、Goals 与 Non-Goals 锁死讨论半径

前两节不急于展示实现细节，而是用可验证数据对齐“做什么”与“不做什么”：

- **Context（量化现状）**：用延迟、错误率、故障频次陈述痛点，克制不在背景里提前剧透单一实现。常用起手句：`Currently, local heap sessions cause 12–18% drops during rolling deploys and block autoscaling.`
- **Goals（用 RFC 2119 标明硬度）**：借用 IETF RFC 2119[[3]](https://datatracker.ietf.org/doc/html/rfc2119) 与 RFC 8174[[4]](https://datatracker.ietf.org/doc/html/rfc8174) 规范，用全大写 `MUST`（硬约束）、`SHOULD`（强推荐）、`MAY`（可选）清晰界定上线门槛。按 RFC 8174 约定，只有全大写表达规范级别，小写只作普通词义。
- **Non-Goals（防范围蔓延护盾）**：资深评委最常先看这一节。开篇写明 `Out of scope for this RFC: multi-region active-active writes (tracked in Q3).`，评审时一句即可挡住发散需求，省下 40 分钟跑题争论。

### 第 3 段：Proposed Design、Alternatives Considered 与 Trade-offs

Erin Meyer 在《文化地图》中指出，英语技术圈普遍偏好低语境、原则先行与直面权衡的沟通方式[[9]](https://erinmeyer.com/books/the-culture-map/)。只给单一方案像在硬推销；诚实呈现至少两个真实备选与取舍，反而最容易赢得信任。Google 工程实践指南也强调，用共享的客观指标替代个人偏好，是解决技术分歧的基石[[8]](https://google.github.io/eng-practices/review/reviewer/comments.html)。

写 `Alternatives Considered` 须守住三条底线：第一，拒绝草人靶子，备选必须真实可行，常把“Option 0: Do nothing / tuning”列作基线；第二，说清放弃的量化原因，例如 `We ruled out signed JWT cookies because payloads average 6.8 KB (exceeding the 4 KB cookie cap) and require instant server-side revocation.`；第三，用 4 到 5 个维度（延迟、一致性、改造成本、运维负担）拉 `Trade-offs` 对照表，避免大段散文缠斗。

### 第 4–5 段：Risks、Rollout & Rollback 与 Open Questions

高风险方案常卡死在上线切流与回滚。第四节必须写透失败模式与降级行为（`fail open / fail closed`）、灰度节奏（shadow → 1% → 25% → 100%）及熔断指标，以及无需发版的一键回滚开关（`Flipping flag X reverts traffic within 30 seconds.`）。第五节集中列出 2 到 3 个待拍板问题，写明责任评审团队与截止日期。

下面是一份精简可复用的英文 RFC 实战片段：

```markdown
# RFC-042: Move Session State from Sticky Memory to Distributed Cache
- **Status:** In Review | **Reviewers:** @platform-arch, @sre-oncall | **Decision Due:** 2026-05-20

## 1. Executive Summary
Web nodes store sessions in local heap with sticky routing, causing 12–18% session drops during deploys.
We propose moving sessions to managed Redis behind a feature flag.
**Decision needed:** Approve Option A and confirm the 7-day TTL budget.

## 2. Goals & Non-Goals
- **Goals:** Stateless web pods MUST survive restarts with zero forced logouts; session reads SHOULD stay < 5 ms (p99); rollback MUST finish within 1 minute without redeploy.
- **Non-Goals:** Out of scope for this RFC: multi-region active-active writes and OAuth token redesign.

## 3. Proposed Design & Alternatives Considered
| Dimension | Option A: Managed Redis (Rec.) | Option B: Signed JWT Cookies | Option 0: Sticky Memory |
| --- | --- | --- | --- |
| Instant Revocation | Yes (< 10 ms key delete) | No (needs denylist) | Yes (node-local) |
| Read p99 Latency | ~2.5 ms over VPC | < 0.5 ms (local verify) | < 0.2 ms |
| Payload Limit | Up to 64 KB | 4 KB cap (too tight) | Unbounded |
| Ops Overhead | Medium (cache tier) | Low (stateless) | High (deploy friction) |

We ruled out Option B due to the 4 KB cookie limit (our average session is 6.8 KB) and revocation needs.
We accept the trade-off of adding one VPC hop (~2.5 ms p99) and managing Redis failover.

## 4. Risks, Rollout & Rollback
- **Risk:** Redis outage. **Mitigation:** 50 ms client timeout; fail back to re-auth instead of blocking workers.
- **Rollout:** 48h shadow write -> 1% canary (24h) -> 25% -> 100%. Abort if 5xx > 0.1% or p99 > 10 ms for 5m.
- **Rollback:** Set `session_store_mode=local` via dynamic config (effective within 30 seconds).

## 5. Open Questions
1. @security: Does 7-day sliding TTL meet current session compliance?
2. @sre: Can `cache-prod-us` absorb +40k QPS, or do we need a dedicated shard?
```

## 无指责故障复盘（Blameless Postmortem）的英文语用契约

Google SRE Book 确立了现代运维复盘的基石原则：假设每位参与者在当时的信息与压力下都出于善意做了合理判断[[5]](https://sre.google/sre-book/postmortem-culture/)。如果一行误配置就能击垮全站，问题在于系统缺乏校验与隔离护栏。公开指责个人只会迫使团队隐藏错误、推迟上报。

落实到英文写作，无指责是一套精准的四大模块改写规范：

![无指责故障复盘（Blameless Postmortem）英文措辞改写表](assets/12-design-docs-adrs-and-postmortems/fig-02.svg)

1. **Trigger（触发事件：去人化陈述事实）**：禁用 `Bob carelessly pushed a bad config.`，改写为 `A malformed config change was deployed without schema validation.`。尽管 Google Technical Writing 总体提倡主动语态[[1]](https://developers.google.com/tech-writing)，但在复盘 Trigger 里把变更产物或系统状态作主语（甚至适度使用被动语态），是一种有意识的去人化保护，引导读者聚焦缺失的校验门禁。高频动词：`triggered`、`surfaced`、`exposed`、`introduced`。
2. **Contributing Factors（根因分析：多因视角，禁用人错论）**：禁用单因归罪的 `Human error caused the outage.`。分布式故障几乎都是多重防线同时失守的结果，推荐用复数 `Contributing factors` 还原链条：`Two contributing factors: (1) missing CI dry-run gate, and (2) silent fallback to an empty allowlist.` 高频动词：`compounded`、`allowed`、`lacked`、`masked`。
3. **User Impact（影响评估：量化比例 + 状态码 + UTC 时间窗）**：禁用 `broke terribly for a long time` 等情绪形容词。硬性标准是受影响比例、错误码或延迟增幅、精确 UTC 起止窗与业务后果：`3.4% of checkout requests returned HTTP 503 for 18 minutes (04:12–04:30 UTC), impacting ~14,200 sessions.` 高频动词：`experienced`、`degraded`、`elevated`、`timed out`。
4. **Action Items（整改项：自动化护栏 + Owner + Due Date）**：禁用 `Be more careful next time` 或 `Remind devs to double-check`。人类在凌晨三点必然犯错，整改必须按 Prevent（事前拦截）、Detect（事中早告警）、Mitigate（事后快止血）落成可验收工程项，绑定单一 Owner、工单号与截止日：`Add CI schema check blocking invalid config merges (Owner: @infra-ci, Due: May 15).` 高频动词：`enforce`、`automate`、`block`、`alert on`。

下表汇总五组高频踩坑句的即查即改对照，方便定稿前自检：

| 踩坑英文（指责 / 模糊 / 空话） | 无指责专业改写（客观 / 量化 / 可验收） |
| --- | --- |
| Alice forgot to run the migration before deploying. | The deploy pipeline rolled out code without verifying pending schema migrations. |
| The team failed to notice the alert for half an hour. | Alerts routed to a low-priority email channel instead of paging on-call, delaying detection by 28m. |
| Obviously, we should have tested this edge case. | Integration tests did not cover empty-payload responses from upstream. |
| DB load was crazy high and killed the service. | Primary DB CPU reached 98%, causing connection pool exhaustion across API pods. |
| Engineers must double-check flags before flipping. | Enforce two-person approval and automatic 1% canary bake for production flag flips. |

## 轻量 ADR（Architecture Decision Record）四格写法：300 词封存架构上下文

长篇 RFC 归档后，常因后续迭代与代码脱节；半年后新人发问“当初为何不用 X”，团队又要重新开会踩一遍坑。Michael Nygard 提出的 ADR（Architecture Decision Record）[[6]](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) 及社区标准 MADR（Markdown Architectural Decision Records）[[7]](https://adr.github.io/madr/) 给出了极简解法：每次重要拍板后，用不到 300 词的一页 Markdown 存进代码仓 `docs/adr/` 随源码演进。若未来推翻旧方案，绝不原地删改旧文档，而是新建 `ADR-0029` 并将旧件状态改标为 `Superseded by ADR-0029`。

![轻量 ADR（架构决策记录）四格模板：一页纸封存为什么这样选](assets/12-design-docs-adrs-and-postmortems/fig-03.svg)

ADR 头部只需编号、日期与状态（`Proposed` / `Accepted` / `Deprecated` / `Superseded by ...`），正文严格锁定四格：

- **1. Context（现状约束）**：3 到 4 句客观陈述驱动力，不带偏向（`We need to...`、`Currently, ... creates a dual-write gap...`）。
- **2. Decision（拍板结论）**：一句主动短句明示选择（`We will adopt...`、`We decided to...`）。
- **3. Consequences（正负后果与技术债边界）**：最关键一格，必须诚实拆成 `Positive` 与 `Negative / Tech-Debt Boundaries`，写清新增延迟、运维成本与适用上限（`This simplifies...`、`On the downside, we accept...`）。
- **4. Rejected Alternatives（排除备选与重评条件）**：记下为何排除其他方案以及何时值得重评（`We ruled out ... because ...`、`Revisit if throughput exceeds...`）。

下面是一份可直接入库的英文 ADR-0012 完整范文（约 240 词）：

```markdown
# ADR-0012: Adopt Transactional Outbox Pattern for Order Events

- **Date:** 2026-05-14 | **Status:** Accepted

## 1. Context
When an order transitions to `PAID`, the Order Service updates `orders` in PostgreSQL and publishes
an `OrderPaid` event to Kafka. Performing two separate network writes causes ~0.08% of paid orders
to miss events during broker timeouts or pod restarts, leading to silent fulfillment delays.

## 2. Decision
We will adopt the transactional outbox pattern. Within the same PostgreSQL transaction updating
`orders`, the service inserts a row into `outbox_events`. A relay worker polls unpublished rows,
emits them to Kafka with idempotent keys, and marks them published.

## 3. Consequences
### Positive
- Eliminates the dual-write inconsistency window between PostgreSQL and Kafka.
- Decouples checkout latency from transient Kafka broker hiccups.

### Negative & Tech-Debt Boundaries
- Adds 200–500 ms propagation latency due to the polling interval.
- Downstream consumers MUST handle at-least-once delivery and deduplicate by `event_id`.
- Requires a daily cleanup job purging rows older than 7 days. (Boundary: polling scales to
  ~5,000 events/sec; revisit and migrate to Debezium CDC if volume exceeds this threshold.)

## 4. Rejected Alternatives
- **Two-Phase Commit (XA):** Ruled out because Kafka does not support XA and coordinator locks
  degrade checkout throughput.
- **In-Memory Retry Queue:** Ruled out because buffered events are lost on pod OOM kills.
```

由于句式高度固定且篇幅短小，每周花 20 分钟为团队一个小选型写一篇纯英文 ADR，是工程师成本最低、回报最高的长效写作训练。

## 故障复盘时间线写作规范：UTC、过去时与事实推论隔离

跨时区复盘会上，混乱的时间线往往耗掉半小时核对细节：本地时区混用、模糊词满天飞、时态乱跳，甚至把排障时的错误猜测当成事实写进日志。守住下面四条规范，任何时区的审阅者都能五分钟无歧义还原全局。

![故障复盘时间线写作规范：统一 UTC、动词精准、事实与推论分离](assets/12-design-docs-adrs-and-postmortems/fig-04.svg)

1. **统一 24 小时制 UTC，清零模糊副词**：全篇一律写 `2026-05-10 04:12 UTC`（同日内简写 `04:12 UTC`），彻底禁用 `soon`、`later`、`shortly after`。缺乏精确日志时诚实注明 `~04:15 UTC (estimated from chat)`。
2. **通篇一般过去时 + 精准状态动词**：切忌现在时、进行时、完成时混跳。监测触发用 `deployed` / `spiked` / `crossed` / `fired` / `paged`；响应定位用 `acknowledged` / `isolated` / `ruled out` / `identified`；止血收敛用 `initiated` / `rolled back` / `drained` / `stabilized` / `mitigated` / `resolved`。
3. **严格区分 Detected、Mitigated 与 Resolved**：`Detected`（$`t_{\text{detected}}`$）是首次感知异常；`Mitigated`（$`t_{\text{mitigated}}`$）是用户侧错误率与延迟回落至基线、止血完成；`Resolved`（$`t_{\text{resolved}}`$）是应急开关清理完毕或永久修复生效。三者直接决定核心可靠性指标：

$$
\text{TTD} = t_{\text{detected}} - t_{\text{start}}, \quad \text{TTM} = t_{\text{mitigated}} - t_{\text{detected}}, \quad \text{TTR} = t_{\text{resolved}} - t_{\text{start}}
$$

绝不可把回滚止血误写成 `Issue resolved`，以免团队误以为根因已除。

4. **严格隔离客观遥测（Telemetry）与事后推论（Hypothesis）**：时间线只记可从监控、告警、审计日志核验的客观事件；当时排查假设或事后推导必须显式加前缀（如 `Initial hypothesis:`、`Determined post-incident:`），或全部移入 `Contributing Factors`。

标准英文时间线示范：

```markdown
## Timeline (All times in UTC, 2026-05-10)
- **04:08 UTC** — Pipeline deployed routing config `rev-884` to `eu-west-1`.
- **04:09 UTC** — *(Start of impact, determined post-incident)* Checkout 5xx rose from 0.03% to 3.4%.
- **04:12 UTC** — **[Detected]** Alert `Checkout5xxHigh` fired; primary on-call acknowledged within 90s.
- **04:16 UTC** — On-call checked payment gateway *(initial hypothesis: external PSP outage)* and ruled it out after confirming normal latency in `us-east-1`.
- **04:20 UTC** — On-call correlated spike with `rev-884` and initiated rollback to `rev-883`.
- **04:30 UTC** — **[Mitigated]** Error rate and p99 latency returned to baseline (< 0.05%, 140 ms).
- **05:10 UTC** — **[Resolved]** Deploy freeze lifted after 40m stability soak and schema-gate tickets filed.
```

## 长文档起笔决策与可扫读性（Scannability）设计

掌握了四类文体骨架后，写英文长文最容易卡在第一段。PlainLanguage.gov 将结论前置（BLUF，Bottom Line Up Front）列为实用文档第一原则[[2]](https://www.plainlanguage.gov/guidelines/)；Google Technical Writing 同样强调，工程读者从不把技术文档当小说逐字精读，而是像扫日志一样高速检索答案[[1]](https://developers.google.com/tech-writing)。

![写长篇英文技术文档卡在起笔？按受众决定开篇第一段写什么](assets/12-design-docs-adrs-and-postmortems/fig-05.svg)

### 按文档目标决定第一屏写什么

- **技术提案（RFC）**：首段放 `Executive Summary`，用 3 句话亮明量化痛点、推荐方案与待拍板问题。
- **故障复盘（Postmortem）**：首段放 `Incident Summary`，30 秒内交代影响比例、UTC 持续时长、止血结论与最高优先级整改项。
- **使用手册（Guide / README）**：首段写清能做什么与适用边界，紧跟 10 行以内可复制跑通的最小示例，再展开原理。

反模式是用两页篇幅铺垫 `In today's rapidly evolving cloud-native landscape...` 之类宏观趋势——忙于评审的工程师第一屏就会关掉标签页。把它改写成 `Rolling deploys drop 12–18% of sessions; this RFC proposes moving session state to Redis behind a flag. Approve Option A by May 20.`，信息密度立竿见影。

### 英文工程长文四条可扫读性排版守则

1. **判断句小标题（Assertion Headings）**：把空洞名词标题 `## Database` 改成带结论的短句 `## Redis cuts session read p99 below 5 ms`。读者只扫一遍左侧目录就能复述整套论证主线。
2. **段落硬上限 4 行**：每段控制在 40 到 60 词以内、只讲一个独立论点，段首即主题句（Topic Sentence），彻底消灭十几行不换行的文字砖块。
3. **默认主动语态，精准短句**：遵循 Google Technical Writing 原则让动作执行者作主语[[1]](https://developers.google.com/tech-writing)，把 `A timeout error will be returned by the gateway if the response is not received within 50 ms.` 压成 `The gateway returns HTTP 504 if upstream exceeds 50 ms.`。仅在无指责复盘去人化场景下有意保留被动语态。
4. **对照表优先 + 机器校对收尾**：多方案权衡、状态迁移与整改清单优先做成表格或带标签列表。定稿前可用 Grammarly[[10]](https://www.grammarly.com/) 快速扫描冗长从句、意外被动语态与冠词疏漏，重在消除阅读噪音而非堆砌生僻大词，让评审者把全部精力留给你的架构判断。

## 工程英语落地 Runbook

按顺序执行以下 8 项练习，在两周内把 RFC、无指责复盘与 ADR 英文写作固化为日常交付习惯：

- [ ] **建好 3 份个人英文 Markdown 模板（20 分钟）**：在笔记仓新建 `rfc-template.md`、`postmortem-template.md` 与 `adr-template.md`，预填好 `Executive Summary`、`Non-Goals`、`Contributing Factors`、UTC 时间线与 ADR 四格骨架。
- [ ] **给旧方案补写英文 `Non-Goals` 与 `Trade-offs` 表（25 分钟）**：选一份近半年写过的技术方案，压缩出 3 句 `Executive Summary`，用 RFC 2119 大写关键字写 3 条 `Goals / Non-Goals`，并补一张含 `Option 0` 的 3 方案对比表。
- [ ] **做一次复盘“指责去毒”改写（20 分钟）**：挑一篇公开故障复盘或脱敏的个人排障笔记，划出所有人名主语、情绪副词和 `human error`，逐条按四模块对照表改写成客观无指责英文。
- [ ] **写出仓库第一篇 300 词英文 ADR（25 分钟）**：围绕近期一次真实技术选型，按 MADR 四格写出一篇不超过 300 词的 `ADR-0001`，强制要求 `Negative & Tech-Debt Boundaries` 至少写出 2 条代价与 1 条重评阈值。
- [ ] **按四铁律重写一份 UTC 过去时时间线（15 分钟）**：取一次真实线上告警记录，全部换算为 24 小时制 UTC，统一一般过去时动词，显式标出 `[Detected]`、`[Mitigated]`、`[Resolved]`，并给排障猜想加上 `initial hypothesis` 标注。
- [ ] **执行“第一屏 30 秒盲测”（15 分钟）**：把英文 RFC 或复盘草稿发给同事（或隔天自测），限时 30 秒只看首屏，检验能否直接答出痛点、方案与待拍板项，答不出即重写首段。
- [ ] **完成“判断句标题 + 4 行段落”瘦身（15 分钟）**：逐条把文档里的名词小标题改成判断句，把超过 4 行的文字砖块拆分为短段或对照表，并用 Grammarly 扫一遍多余被动语态与冗长从句。
- [ ] **坚持每月 2 篇英文 ADR 固定练手（持续 3 个月）**：将“每做完一次关键架构选型，顺手提 PR 补一篇 250 词英文 ADR”纳入交付节奏，积累 6 篇后回头对照首篇复盘进步。

## 参考文献

[1] Google Technical Writing Courses — Technical Writing One & Two (Active Voice, Short Sentences, Clarity) (https://developers.google.com/tech-writing)
[2] PlainLanguage.gov — Federal Plain Language Guidelines (Short Sentences & BLUF) (https://www.plainlanguage.gov/guidelines/)
[3] IETF RFC 2119 — Key words for use in RFCs to Indicate Requirement Levels (https://datatracker.ietf.org/doc/html/rfc2119)
[4] IETF RFC 8174 — Ambiguity of Uppercase vs Lowercase in RFC 2119 Key Words (https://datatracker.ietf.org/doc/html/rfc8174)
[5] Google SRE Book — Postmortem Culture: Learning from Failure (Blameless Postmortems) (https://sre.google/sre-book/postmortem-culture/)
[6] Michael Nygard — Documenting Architecture Decisions (ADR) (https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)
[7] Markdown Architectural Decision Records (MADR) (https://adr.github.io/madr/)
[8] Google Engineering Practices — How to Do a Code Review & Respectful Comments (https://google.github.io/eng-practices/review/reviewer/comments.html)
[9] Erin Meyer — The Culture Map (Cross-Cultural Communication Scales) (https://erinmeyer.com/books/the-culture-map/)
[10] Grammarly — Writing Clarity & Tone Assistant (https://www.grammarly.com/)

---

[上一篇：ENG-11 工程邮件、异步消息与跨时区书面沟通指南](./11-engineering-emails-and-async-chat.md) · [目录](./README.md) · [下一篇：ENG-13 跨时区站会、技术评审与故障桥接会的即用句块](./13-meetings-design-reviews-and-incident-calls.md)
