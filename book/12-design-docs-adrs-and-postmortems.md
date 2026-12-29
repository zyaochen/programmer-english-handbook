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

高风险方案常卡死在上线切流与回滚。风险与灰度部分必须写透失败模式与降级行为（`fail open / fail closed`）、灰度节奏（shadow → 1% → 25% → 100%）及熔断指标，以及无需发版的一键回滚开关（`Flipping flag X reverts traffic within 30 seconds.`）。开放问题部分集中列出 2 到 3 个待拍板问题，写明责任评审团队与截止日期。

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

## 深度工程实战 Case Study

真实跨国研发里，工程师常卡在“懂规则、落笔仍跑偏”：复盘写成人名追责，RFC 评审陷入辩解，推翻旧方案含糊其辞，或把中文值班群流水直翻给海外高管。下面四个脱敏实战案例覆盖四类高频交付场景，均给出可照搬的英文成稿与改造解剖。

### Case 1：一份被评审打回的“追责式故障复盘”完整手术

欧洲区促销券服务出现 22 分钟 HTTP 429 抖动后，值班开发交了下面这份约 220 词的英文复盘初稿，因人名追责、模糊时间与口号整改被直接打回。

#### 翻车初稿（约 220 词【示意】）

```markdown
# Incident Report: Coupon Service Outage

Around 9 AM local time on April 18, we had a terrible outage in the Europe region. Dave
carelessly pushed a broken rate-limit config file to production without paying enough
attention. Because he forgot to check the staging environment first, the coupon API
completely broke and rejected tons of customer orders for quite a while. It created a
huge mess for customer support and frustrated many angry buyers across several countries.

This outage was obviously caused by human error. Dave edited the YAML file manually and
left out a required field, which made the service drop traffic right away. Shortly after,
alerts started firing, but Sarah took way too long to notice them because she was busy
in another meeting. A while later, someone from support pinged our chat channel and
finally woke the team up. After scrambling around for a bit, we rolled back the bad file
and permanently fixed the issue around 9:36 AM.

To make sure this never happens again, everyone on the team needs to be more careful when
touching production configs. Developers must double-check their YAML changes and remember
to test in staging before merging. Also, on-call engineers should pay closer attention to
alerts during business hours and respond faster next time.
```

#### 高分重构版：Google SRE 标准英文 Blameless Postmortem

按无指责原则[[5]](https://sre.google/sre-book/postmortem-culture/) 手术后，主语由人名转为变更产物与门禁缺口，单因人错拆成多因防线失守，整改项全部绑定自动护栏、单人负责人与截止日：

```markdown
# Postmortem: INC-2026-0418 — EU Checkout HTTP 429 Spike
- **Date:** 2026-04-18 | **Sev:** SEV-2 | **Owner:** Checkout SRE | **Status:** Reviewed

## Summary
A rate-limit YAML update omitting `burst_limit` pushed to `eu-west-1` without schema
checks. The parser defaulted it to `0 req/s`, returning HTTP 429 on 4.8% of checkouts
for 22m (07:14–07:36 UTC). Reverting to `rev-412` restored baseline.

## User Impact
4.8% of `/v2/coupons/apply` and checkout calls in `eu-west-1` hit HTTP 429 (07:14–07:36
UTC), blocking ~19,400 orders (~USD 410k GMV); zero duplicate charges.

## Contributing Factors
1. **No CI schema gate:** Repo merged YAML without required-key validation.
2. **Unsafe fallback:** Omitted `burst_limit` decoded as `0` instead of rejecting payload.
3. **Global push:** Config bypassed canary bake and hit 100% of edge nodes in 45s.
4. **Misrouted alert:** `Coupon429RatioHigh` posted to a muted channel instead of paging.

## Timeline (UTC, 2026-04-18)
- **07:13** — Pipeline pushed `rev-413` to `eu-west-1`.
- **07:14** — *(Impact start, post-incident)* 429s jumped from 0.02% to 4.8%.
- **07:16** — `Coupon429RatioHigh` fired to `#alerts-low-pri` (no page).
- **07:25** — **[Detected]** Support escalated; on-call acked in 60s.
- **07:28** — Checked QPS *(initial hypothesis: bot surge)*; ruled out.
- **07:32** — Correlated 429s with `rev-413`; initiated rollback to `rev-412`.
- **07:36** — **[Mitigated]** 429 ratio returned < 0.05%.
- **08:15** — **[Resolved]** Freeze lifted after 39m soak; schema-gate PR opened.

## Action Items
| Type | Action | Ticket | Owner | Due |
| --- | --- | --- | --- | --- |
| Prevent | Block YAML failing JSON Schema (`burst_limit >= 10`) | PLAT-812 | @infra-ci | 2026-04-24 |
| Prevent | Reject partial YAML; keep last valid snapshot | GW-309 | @edge-core | 2026-04-28 |
| Detect | Route `Coupon429RatioHigh` (> 0.5%, 2m) to PagerDuty | OBS-441 | @sre-oncall | 2026-04-21 |
| Mitigate | Add 1% canary bake (10m) with auto-rollback | PLAT-819 | @deploy-eng | 2026-05-05 |
```

#### 逐句无指责语用改造解剖表（7 组对照）

| 翻车原句 | 病灶 | 无指责重构句 | 改写原则 |
| --- | --- | --- | --- |
| Dave carelessly pushed a broken config. | 人名主语 + `carelessly` | A YAML update omitting `burst_limit` pushed without checks. | 产物作主语，指向缺失门禁 |
| Obviously caused by human error. | 单因人错论 | Contributing factors: no CI gate, zero fallback, global push. | 多因拆解失效防线链 |
| Forgot to check staging first. | 漏洞归咎个人记忆 | Config bypassed canary bake and hit 100% of edge nodes. | `bypassed` 暴露流程缺口 |
| Around 9 AM / A while later. | 本地时区 + 模糊词 | 07:14–07:36 UTC (22m). | 24 小时制 UTC + 精确时长 |
| Terrible outage / huge mess. | 情绪形容词 | 4.8% HTTP 429, blocking ~19,400 orders (~USD 410k GMV). | 比例 + 错误码 + 业务量级 |
| Sarah took too long to notice. | 指责响应慢 | Alert posted to a muted channel instead of paging (+9m TTD). | 归因告警路由与 TTD |
| Everyone needs to be more careful. | 口号无法验收 | Block YAML failing Schema (`PLAT-812`, `@infra-ci`, 04-24). | 自动护栏 + Owner + 截止日 |

### Case 2：核心订单查询迁至带读取保鲜只读副本的英文 RFC 与 6 条评审问答

下面给出订单查询迁至异步只读副本（配签名 LSN 令牌保鲜写后立读 RYOW）的英文 RFC 关键节，以及 6 条资深架构师英文批注与作者客观回复实录。

#### 英文 RFC 关键章节（RFC-087【示意】）

```markdown
# RFC-087: Route Order Queries to Read Replicas with RYOW Freshness
- **Status:** In Review | **Author:** @order-core | **Decision Due:** 2026-06-12

## 1. Executive Summary
Order reads (`GET /v2/orders/{id}` and lists) drive 78% of primary PostgreSQL QPS (62k
peak), pushing CPU to 84% ahead of Q3 peak. We propose routing reads to async replicas
with a signed write-LSN token (`ryow_lsn`) for 30s read-your-own-writes freshness.
**Decision needed:** Approve Option A and the 500 ms lag fallback bound.

## 2. Goals & Non-Goals
- **Goals:** Primary CPU MUST drop < 45% at 65k QPS; reads within 30s of writes MUST see
  latest state; read p99 SHOULD stay <= 35 ms (now 28 ms); rollback MUST finish < 30s.
- **Non-Goals:** Multi-region active-active writes, inventory deduction reads (primary),
  and archive queries > 180 days.

## 3. Proposed Design & Alternatives
Writes capture `pg_current_wal_lsn()`, sign an HMAC-SHA256 token (30s TTL), and emit it
via header and `HttpOnly` cookie. Reads check replica `pg_last_wal_replay_lsn()` (<= 25 ms
wait), falling back to primary on lag.

| Dimension | Option A: Replicas + LSN (Rec.) | Option B: Redis Cache | Option 0: Scale Primary |
| --- | --- | --- | --- |
| CPU Relief | -55% to -60% read load | -65% read load | None (~4m headroom) |
| Freshness | Exact RYOW via WAL LSN | Eventual; races | Strict linearizable |
| Read p99 | ~30 ms (+2 ms check) | ~12 ms hit / 45 ms miss | ~28 ms until cap |
| Cost / Risk | 3w build; low ops risk | 7w build; stampede | Low build; single-node cap |

Ruled out Option 0 (max NVMe class; fails 2.1x Q4 growth) and Option B (orders mutate
across 9 services, causing invalidation races). Trade-off: +2 ms routing check and rare
primary fallbacks during lag spikes.

## 4. Rollout & Rollback
- **Rollout:** 48h 5% shadow diff (gate: stale < 0.005%) -> 5% -> 25% -> 100%. Auto-bypass
  replicas if lag > 500 ms (2m) or p99 > 60 ms (3m).
- **Rollback:** Set `order_read_route=primary` via dynamic config (< 15s globally).
```

#### 6 条资深架构师英文文档批注与作者客观回复

按低语境直球评审习惯[[9]](https://erinmeyer.com/books/the-culture-map/)，作者回复三步走：短句接球、量化作答、明确改稿或守住 `Non-Goals`。

```markdown
1. **@staff-db:** If a replica hits 3s lag during batch jobs, won't fallbacks herd primary?
   **@order-core:** Valid concern. Router caches lag (1s refresh) and skips replicas > 250 ms
   immediately. 30s RYOW covers ~9% of reads (~5.5k QPS max, not 62k). Adding math to Sec 4.

2. **@security-eng:** Raw LSNs leak DB internals; forged future LSNs enable primary DoS.
   **@order-core:** Good catch. Wrapping LSN in an opaque HMAC-SHA256 token (KMS rotation);
   invalid or future LSNs route to replicas and increment `ryow_token_invalid_total`. Updating Sec 3.

3. **@principal-arch:** Catalog and risk want < 15 ms reads; revisit Redis (Option B)?
   **@order-core:** Risk fraud flags need strict consistency (in Non-Goals); shared cache
   adds 4+ weeks, missing Q3 peak. Ship Option A now; evaluate risk read-model in Q4.

4. **@sre-lead:** Replaced replicas have cold buffer pools and will breach 35 ms p99.
   **@order-core:** Agreed. New replicas run 10m `pg_prewarm` and ramp weight 1% -> 10% ->
   50% -> 100% over 15m, auto-ejecting if p99 > 40 ms for 60s. Added to Sec 4.

5. **@product-eng:** Mobile < 4.18 drops custom headers; will users see stale orders?
   **@order-core:** No upgrade needed. Gateway sets header and `HttpOnly` cookie; cookie-less
   clients use a 15s `user_id -> primary` LRU map (< 40 MB/pod).

6. **@perf-eng:** Concurrent writes diverge shadow JSON; how to avoid false stale alarms?
   **@order-core:** Shadow runner compares monotonic `orders.version` vs `token.min_version`;
   only `replica.version < token.min_version` counts as stale.
```

### Case 3：两份跨度六个月的配对英文 ADR 实录（选型落地与体面推翻）

按 ADR 与 MADR 规范[[6]](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)[[7]](https://adr.github.io/madr/)，成熟团队不删改旧决策：先在 ADR-0018 写死重评红线，半年后规模翻 5 倍触发红线，再用 ADR-0029 客观 `Supersedes`，肯定历史合理性并诚实列出新债。

#### 第一份：ADR-0018（六个月前落地，现标为 Superseded【示意】）

```markdown
# ADR-0018: Use PostgreSQL SKIP LOCKED as the Async Notification Queue
- **Date:** 2026-01-12 | **Status:** Superseded by ADR-0029 (2026-07-18)

## 1. Context
Fulfillment sends webhooks and shipment emails after order updates (350 peak / 180 avg
jobs/sec). Our 4-person team lacks messaging SREs, and jobs MUST enqueue atomically.

## 2. Decision
Store jobs in PostgreSQL `job_queue`, polled via `SELECT ... FOR UPDATE SKIP LOCKED`.

## 3. Consequences
- **Positive:** Zero new stateful infra; ACID enqueue prevents dual writes; shipped in 4d.
- **Negative & Boundary:** Churn adds dead tuples and 100–300 ms poll lag. **Revisit:**
  Extract if sustained load > 1,500 jobs/sec, p95 wait > 2s, or queue WAL > 25% of primary.

## 4. Rejected Alternatives
- **Kafka:** Ops and delayed-retry scaffolding exceed 4-person budget.
- **Redis Streams:** No PostgreSQL transactional atomicity; failover risks drops.
```

#### 第二份：ADR-0029（六个月后规模翻 5 倍，正式 Supersedes【示意】）

```markdown
# ADR-0029: Migrate Async Notification Queue from PostgreSQL to NATS JetStream
- **Date:** 2026-07-18 | **Status:** Accepted | **Supersedes:** ADR-0018

## 1. Context
ADR-0018 delivered zero-broker simplicity for six months under 600 jobs/sec. Q2 partner
growth pushed load 5x to 1,900 avg (2,900 peak) jobs/sec, crossing all three ADR-0018
boundaries: `job_queue` drives 41% of primary WAL (checkout p99 rose 19 -> 54 ms),
autovacuum lags (p95 wait 6.8s), and polling holds 64 primary connections.

## 2. Decision
Migrate notifications to a managed 3-node NATS JetStream cluster. Critical order events
bridge via `outbox_events`; routine emails/webhooks publish directly.

## 3. Consequences
- **Positive:** Cuts ~38% primary WAL (checkout p99 < 22 ms); p95 wait < 120 ms; native
  acks and DLQ replay.
- **Negative & Boundary:** Adds stateful ops (~USD 1,800/month, upgrades, TLS); consumers
  MUST deduplicate on `job_id` (at-least-once); 4-week dual-consumer migration + DLQ CLI.
  **Revisit:** Evaluate Kafka if retention > 14d or volume > 30k/sec.

## 4. Rejected Alternatives
- **Dedicated Queue DB:** Isolates WAL but retains vacuum bloat and polling at 3,000+/sec.
- **Kafka:** Heavy topic scaffolding for per-message delayed retries on ephemeral jobs.
```

#### “体面推翻旧决定”的 5 组英文演进范式

| 环节 | 避免的自贬表达 | 客观演进范式 |
| --- | --- | --- |
| 肯定历史价值 | ADR-0018 was a mistake. | ADR-0018 delivered zero-broker simplicity under 600 jobs/sec. |
| 宣告前提失效 | Postgres got too slow. | Load grew 5x to 1,900 jobs/sec, crossing all three ADR-0018 boundaries. |
| 坦承新方案代价 | JetStream solves everything. | Adds stateful ops (~USD 1,800/month) and `job_id` idempotency. |
| 量化过渡窗口 | Switch over next week. | 4-week dual-consumer migration plus DLQ triage CLI. |
| 标记旧件状态 | 删除 `ADR-0018.md` | 保留原件，头部改为 `Status: Superseded by ADR-0029 (2026-07-18)` |

### Case 4：把 800 词中文运维故障聊天记录提炼为 220 词英文高管简报

故障止血后 30 分钟，海外业务负责人与技术高管需要 1 分钟扫完的英文简报（Executive Incident Brief）。切忌直译群聊流水——高管只看四件事：是否恢复、伤了多少业务、确认的原因、下一步交付时刻。

#### 原始材料：约 800 词杂乱中文运维故障群流水片段【示意】

```text
[群聊 #prod-incident-live | 2026-08-14 | 本地时间 UTC+8]
14:06 客服小周：各位快看，北美和欧洲工单全爆了，好多买家点提交支付一直转圈超时，三分钟涌进来四十多条投诉，电话线也打满了。
14:07 后端小李：不会是前端两点发版把支付按钮参数改坏了吧，上午在测试环境测支付接口都好好的，一点报错都没有。
14:08 前端小王：别乱扣帽子，两点上线只改了商详页字体间距和圆角，没碰支付页一行代码，要查先看你们网关日志。
14:09 SRE 老陈：别吵了，监控网关 504 飙到 11.2%，集中在北美和欧洲入口，亚太完全正常。我先查外部支付渠道状态页，怀疑第三方抽风。
14:12 运营琳达：欧洲早高峰促销刚开场，老板私聊问是不是大面积挂了，什么时候好，我要不要先把广告投放全停掉止损。
14:15 SRE 老陈：外部支付渠道状态页全绿，测试单直连返回 180 毫秒，不是第三方问题。顺眼看到风控延迟也在飘，在查是不是风控 Redis 内存满触发淘汰。
14:18 风控小赵：刚查监控，风控 Redis 内存才 58%，CPU 也不高，我们收到的请求量反而少了一截，流量像是在前面被截断了。
14:19 DBA 老马：数据库平稳，主库 CPU 36% 无慢查询。但翻发布审计看到 14:03 有笔网关配置热更新 gw-cfg-512 推到北美和欧洲集群，把上游支付超时从 2000 毫秒改成 200 毫秒，最大空闲连接缩到了 20。
14:22 后端小李：完了，那笔是我下午急着合的，本来只想调灰度开关，复制模板少敲了个零，评审人也直接点了通过，不好意思添麻烦了。
14:23 SRE 老陈：别自责，止血第一。我执行一键回滚到 gw-cfg-511，预计两分钟生效。
14:24 SRE 老陈：回滚已下发，北美和欧洲边缘节点正在拉取旧配置。
14:28 SRE 老陈：曲线掉下来了，504 回到 0.04% 基线，p99 延迟恢复到 165 毫秒，再观察十分钟确认稳定。
14:35 运营琳达：太好了，到底影响多少笔订单，有没有重复扣款，海外大客户经理等着要英文说明邮件。
14:38 SRE 老陈：刚核过支付流水，网关层超时拦截，确认无重复扣款无资金损坏。粗估 22 分钟内受阻支付尝试约 6,800 次，精确未成交流失单数数据同学正在拉，两小时内出准数，明天发完整复盘和配置校验方案。
```

#### 成品输出：220 词高扫读性英文高管简报（Executive Incident Brief）

按 BLUF 原则[[2]](https://www.plainlanguage.gov/guidelines/) 净化后，220 词英文成稿统一换算 UTC、砍掉争执与排障死胡同、去除人名自责，并严格隔离已确认结论与待核数据：

```markdown
Subject: [MITIGATED] SEV-2 Checkout Timeout Incident — NA & EU Regions (2026-08-14)

**Bottom Line**
Checkout services in North America and Europe are fully recovered following a 22-minute
timeout spike (06:06–06:28 UTC). Traffic returned to normal baseline immediately after a
gateway configuration rollback. Confirmed: zero duplicate charges and zero payment data
loss occurred during the window.

**Business Impact**
- **Scope:** Peak 11.2% HTTP 504 error rate on checkout submissions across North America
  and Europe (APAC remained unaffected throughout).
- **Volume:** Roughly 6,800 checkout attempts were blocked during the EU morning campaign
  launch. Exact unrecovered order loss is being calculated by Data Analytics, with final
  validated numbers expected by 09:00 UTC today.

**Confirmed Cause & Mitigation**
At 06:03 UTC, a gateway configuration update (`gw-cfg-512`) inadvertently lowered the
upstream payment timeout from 2,000 ms to 200 ms and reduced idle connection pools across
NA and EU clusters. On-call isolated the regression at 06:19 UTC and rolled back to
`gw-cfg-511` at 06:24 UTC; error rates dropped below 0.05% by 06:28 UTC.

**Next Steps**
- **By 09:00 UTC today (@analytics-lead):** Share final revenue impact and affected buyer
  counts for Account Management client outreach.
- **By 2026-08-16 (@edge-sre):** Deliver the full blameless postmortem and enforce CI
  bounds checks blocking gateway timeout configs below 1,000 ms.
```

#### 信息压缩解剖表：从 800 词群聊噪音到 220 词高管视角

| 原始群聊片段 | 提炼动作 | 高管简报落点 | 写作逻辑 |
| --- | --- | --- | --- |
| 前后端甩锅、小李自责道歉 | 彻底剔除 | 零人名，仅留 `gw-cfg-512` 回退事实 | 对焦系统风险，不传播情绪与个人失误 |
| 怀疑外部通道、查风控 Redis | 彻底剔除 | 正文不提两条排障死胡同 | 死胡同留给技术复盘 Timeline，不占高管时间 |
| 本地时间 14:06 / 14:28 (UTC+8) | 统一换算 | 06:06–06:28 UTC 与 09:00 UTC | 消除跨洲收件人的时区换算误差 |
| 无重复扣款 + 约 6,800 次 + 核算中 | 隔离事实与待核项 | `Confirmed: zero duplicate charges` + `expected by 09:00 UTC` | 守住诚实边界，切开确定结论与估算口径 |
| 问停不停广告、客户经理要说明 | 转为决策输入 | 首行 `[MITIGATED]` 与 `fully recovered`，附交付时刻 | 15 秒即可拍板投放与外发节奏 |
| 明天发复盘与配置校验 | 硬化为承诺 | `By 2026-08-16 (@edge-sre): enforce CI bounds checks` | 避免沦为流水通报，直接建立管理层信任 |

### Case 5：从“语法没错”到“耐读有说服力”——把散文家的节制搬进架构长文

许多英文 RFC 并非语法有错，而是读完三段就让人眼皮打架。毛病往往出在同一种官僚腔：满纸抽象名词、躲在被动语态后面不写主语、用三倍长度的套话包装一个简单的架构取舍。William Strunk 与 E.B. White 在 *The Elements of Style*[[11]](https://en.wikipedia.org/wiki/The_Elements_of_Style) 里写下的几条百年铁律——“删掉多余的词（Omit needless words）”“用具体而非笼统的语言”“让主动动词干活”——以及 George Orwell 在 *Politics and the English Language*[[12]](https://en.wikipedia.org/wiki/Politics_and_the_English_Language) 中对空洞大词的解剖，放到今天的英文设计文档里依然刀刀见血。

【示意】下面对比同一段“为何放弃自研分布式调度器、改用成熟队列”的 RFC 立论段落。左版语法全对但雾气重重，右版吸收了现代散文“先坦诚承认反方最强论点、再用具体动词收口”的写法：

**官僚腔原稿（91 词，读完仍抓不住真正原因）**：

```text
In consideration of the ongoing operational complexities and substantial
maintenance overhead that have been increasingly observed in connection
with our custom-built distributed task scheduler, an architectural
evaluation was conducted by the platform group. It is the determination
of the team that the continued investment of engineering resources into
maintaining bespoke scheduling infrastructure is no longer justifiable
from a strategic perspective, and therefore a migration toward an
established open-source message queue is hereby proposed for adoption
in the upcoming quarter in order to achieve enhanced reliability.
```

**散文节制改写版（63 词，减少 31% 字数，信息密度翻倍）**：

```text
Our custom scheduler gave us sub-millisecond dispatch, which mattered
when we ran ten services. Today we run ninety, and keeping that bespoke
engine alive eats two engineers every sprint—mostly chasing edge cases
that mature queues solved years ago. We propose retiring it in Q3 and
moving to NATS JetStream, trading 2 ms of dispatch latency for boring,
predictable operations.
```

逐条拆解右版为何在跨国评审会上更容易一轮过关：

| 修辞手法 | 官僚腔败笔 | 散文节制改写 | 工程评审效果 |
|---|---|---|---|
| 先认领反方长处 | 直接否定旧系统，刺痛原作者 | `gave us sub-millisecond dispatch, which mattered when...` | 类似《50 Essays》常见的让步立论，先肯定历史合理性，彻底解除原作者戒心 |
| 具象名词换抽象空词 | `substantial maintenance overhead` | `eats two engineers every sprint` | 把模糊形容词换成所有人都能瞬间心算的人力成本 |
| 主动短动词替代被动 | `an evaluation was conducted by...` | `gave / run / eats / propose / trading` | 全段零被动语态，读起来像真人面对面交底 |
| 克制收尾与量化权衡 | `achieve enhanced reliability` | `trading 2 ms ... for boring, predictable operations` | 坦白付出 2 ms 代价，用 `boring` 这种轻微幽默传递成熟工程师的笃定 |

写完一份重要英文 RFC 或团队备忘录后，不要立刻点分享。把前两段轻声念一遍：凡是念到一半需要换气的长句，劈成两半；凡是找不到具体行动者的被动句，补回主语。这几分钟的朗读自检，比背两百个高级连接词更能让文字立住。

### Case 6：别把排障猜测说成铁案——时态与情态动词的工程精度矩阵

写复盘报告、排障进展和架构方案时，中文习惯靠上下文猜时间和确定度，英文却把这两件事直接焊在动词时态和情态动词里。一个时态用歪，同事就会误以为“已上线”“还在测”或“你在指责某人”。

先对齐四类高频工程时态的真实边界：

- **一般现在时（固定职责与常态）**：`I handle weekly release checks.`（这是长期固定职责，而非这周临时接手。）
- **现在进行时（当前阶段临时推进、尚未收尾）**：`I'm testing the canary dashboard this week.`（听众立刻明白这是本周阶段性任务。）
- **一般过去时（明确落在过去的动作）**：`We migrated the ledger table last quarter.`（状态已翻篇。）
- **现在完成时（过去做过且结果/经验影响当下）**：`We have mitigated the timeout spike.` 或 `I've worked on similar migrations before.`（前者强调此刻已止血，后者强调当前能派上用场的过往经验。）

表达未来排期同样按“确定度”分三档，计划越定死越贴近事实：未敲定细节的意图用 `be going to`（`We are going to revisit the TTL next quarter.`）；日历与参与方均已约死的安排用现在进行时（`We're meeting the storage team on Friday afternoon.`）；不可随个人意志更改的公共时刻表才用一般现在时（`The code freeze starts on Wednesday at 00:00 UTC.`）。

进入故障排障与无指责复盘，情态动词加 `have done` 六连招能把“推测、排除、反思”切得干干净净：

| 工程动作 | 精准结构 | 实战例句 | 避坑提醒 |
|---|---|---|---|
| 强证据推测根因 | `must have done` | `The connection leak must have exhausted the pool.` | 仍是高把握推测，查实前不写为已确认根因 |
| 弱推测、保留余地 | `might have done` | `The latest deploy might have caused the spike.` | 排障初期最安全，避免把初步猜想说死 |
| 拿时间线排除嫌疑 | `can't have done` | `This morning's patch can't have caused it, because errors started yesterday.` | 排除法务必跟 `because` 证据，不用 `mustn't have done` |
| 无指责复盘漏项 | `We should have done` | `We should have gated the rollout on a load test.` | 用 `We` 替 `You`，把“本来应该”落到流程护栏而非个人追责 |
| 回顾备选方案 | `We could have done` | `We could have shipped a feature flag first.` | 客观呈现当时存在另一条更稳路径，不带指责情绪 |
| 反事实条件复盘 | `would have done if...` | `The circuit breaker would have tripped if the threshold had been set to 5%.` | 用于定量验证改进护栏的有效性 |

配套即时练习：直达 [语气与时态排雷诊所（时态与情态专题）](./playground/index.html?tab=clinic&cat=%E6%97%B6%E6%80%81%E4%B8%8E%E6%83%85%E6%80%81) 与 [点读精读馆：生产 P1 故障桥接](./playground/index.html?tab=reader&lesson=r08) 做逐句点读与纠偏。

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
[11] Wikipedia — The Elements of Style (William Strunk Jr. & E. B. White) (https://en.wikipedia.org/wiki/The_Elements_of_Style)
[12] Wikipedia — Politics and the English Language (George Orwell) (https://en.wikipedia.org/wiki/Politics_and_the_English_Language)

---

[上一篇：ENG-11 工程邮件、异步消息与跨时区书面沟通指南](./11-engineering-emails-and-async-chat.md) · [目录](./README.md) · [下一篇：ENG-13 跨时区站会、技术评审与故障桥接会的即用句块](./13-meetings-design-reviews-and-incident-calls.md)
