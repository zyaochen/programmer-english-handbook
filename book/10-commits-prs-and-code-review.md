# ENG-10｜程序员工程读写实战｜Commit、PR 描述、Issue 与高情商 Code Review 英文写作

> 代码仓库里的每一条英文 Commit、PR 描述、Issue 与 Code Review 评论，本质上都是在跨时区纯文本环境里运行的人际与工程协议。剥离了表情、语调与即时追问，一条敷衍的提交会让半年后的故障排查陷入盲猜，一段缺漏背景的 PR 描述会在 12 小时时差下平白多拖两天，而一句生硬的 `You forgot to...` 足以把善意指正放大成三倍敌意。把仓库里的短英文写得精准、克制且自包含，是程序员回报率最高的工程沟通基本功。

## 核心结论

- **Commit Message 坚守祈使句与 Conventional Commits**：标题套进 `If applied, this commit will <subject>` 检验并控制在 50–72 字符，正文解释 Why 而非复述 diff，让 `git log` 直接驱动日志与回溯。
- **高情商 Code Review 靠主语切换与前缀降噪**：把主语从 `You` 换为代码行为，并用 `Blocking:`、`Nit:`、`Suggestion:`、`Question:` 显式区分阻塞边界，对缺陷寸步不让、对作者零冒犯。
- **PR 描述与 Issue 是跨时区上下文容器**：按 Why / What / How Tested / Risk & Rollback 四段交付 PR，Issue 给齐最小复现步骤与环境，把多轮跨夜问询压成一轮合入。
- **工程英文以主动语态、短句与量化事实为标准**：砍掉名物化注水与被动官腔，每句聚焦单一事实且不超 25 词；评论来回超过 3 轮未收敛时，立即切 10 分钟语音对齐并回写结论。

## Git Commit Message 祈使句惯例与 Conventional Commits 实战

本地随手敲下 `fixed bug`、`update code`、`modify logic`、`for review` 省了五秒钟，却会在多人协作、线上回滚与 `git bisect` 定位回归时成倍讨回。面对凌晨三点的一串 `update logic`，维护者除了硬啃几百行 diff 别无选择。工程界对提交信息的共识沉淀为两套互补规范：Chris Beams 的 Git Commit 七条规范[[1]](https://cbea.ms/git-commit/)与 Conventional Commits 1.0.0 规范[[2]](https://www.conventionalcommits.org/en/v1.0.0/)。

### 祈使句惯例与 50/72 字符格式

中文母语者常按“汇报已完成工作”的直觉写过去时（`Fixed null pointer`），但 Git 自动生成的记录始终使用动词原型的祈使句（`Merge branch 'release/v2.4'`、`Revert "..."`）。因为每条 commit 代表一组可被 apply 或 cherry-pick 的补丁指令，应该读作对代码库下达的操作命令。套用 Chris Beams 的检验公式[[1]](https://cbea.ms/git-commit/)——把标题填入 `If applied, this commit will <subject>`，读通才算过关：`prevent token replay on retry` 通顺，而过去时 `fixed`、三单 `prevents`、分词 `fixing` 全都语法断裂。

配套三条常见格式习惯[[1]](https://cbea.ms/git-commit/)：标题理想长度不超过 50 字符、硬上限 72 字符，防列表截断；标题末尾不加句号；标题与正文空一行，正文按 72 字符折行。

### Conventional Commits 1.0.0 与版本联动

祈使句前加上 `<type>[optional scope][!]: <description>` 即构成 Conventional Commits 1.0.0[[2]](https://www.conventionalcommits.org/en/v1.0.0/)：`feat` 新增对外能力（SemVer MINOR）；`fix` 修复缺陷（PATCH）；`refactor` 行为等价重构；`perf` 性能优化；`test` / `docs` / `ci` / `build` / `chore` 覆盖测试与基建；冒号前加 `!` 或页脚写 `BREAKING CHANGE:` 宣告破坏性变更（MAJOR）。

![Commit Message 的祈使句惯例：像给代码库下指令，而不是写过去时日记](assets/10-commits-prs-and-code-review/fig-01.svg)

### 八组低信息量反例与专业 Commit 对照

下表对照日常最高发的八类模糊提交与推荐写法，每条右列均包含“类型 + 作用域 + 精准祈使动词 + 对象或条件”：

| 场景 | 低信息量反例 | 专业 Conventional Commit（推荐） | 改进要点 |
| --- | --- | --- | --- |
| 修复 Bug | `fixed bug` | `fix(auth): prevent token replay on retry` | 写明模块、故障机制与触发场景 |
| 新增能力 | `add new feature` | `feat(search): support prefix filtering on tags` | 交代能力边界，拒绝空洞泛称 |
| 重构整理 | `modify logic` | `refactor(billing): extract tax calculation helper` | 用 `extract` 替代模糊的 `modify` |
| 性能优化 | `optimize code` | `perf(cache): batch profile lookups via MGET` | 点明优化手段，不喊口号 |
| 调整配置 | `change timeout` | `fix(http): raise upstream dial timeout to 3s` | 用 `raise` 指明调整方向与数值 |
| 补充测试 | `add test` | `test(parser): cover malformed UTF-8 payloads` | 标明新增覆盖的边界输入 |
| 依赖升级 | `update deps` | `build(deps): bump openssl from 3.2.1 to 3.2.4` | 用 `bump` 给出版本起止区间 |
| 破坏兼容 | `for review` | `feat(api)!: return ISO-8601 timestamps in orders` | 加 `!` 预警不兼容契约改动 |

### Body 解释 Why，不必复述 Diff

`git diff` 已经逐行展示了 What，Commit Body 必须回答代码本身说不清的三件事：旧实现出了什么问题、为什么放弃了其他备选方案、以及改动依赖什么约束。下面是一条完整多行范本：

```text
fix(auth): prevent token replay on retry

Previously, the HTTP client retried 502 responses with the original
one-time nonce header. When the first attempt reached the identity
provider before timing out at the proxy, the retry triggered a false
replay lockout.

Generate a fresh nonce per attempt in the retry middleware instead of
signing once before dispatch. An upstream idempotency allowlist was
considered, but rejected to avoid cross-service schema coupling.

Fixes #418
```

想敲 `update`、`change`、`modify` 时，优先替换为语义更窄的高频祈使动词：`add` / `remove` / `deprecate`（增删与弃用）、`prevent` / `guard` / `handle`（防线与修补）、`extract` / `inline` / `rename` / `split` / `replace`（结构调整）、`raise` / `lower` / `tighten` / `relax` / `bump` / `pin` / `revert`（阈值与依赖控制）。

## 高情商 Code Review 英文降噪改写

不少技术扎实的工程师在跨时区协作时遇过同一困惑：自己不过是如实指出一处空指针或更优数据结构，海外同事的回复却突然变得防御甚至僵硬。症结往往出在纯文本语用失真。

### 为什么 `You forgot` 与 `Why didn't you` 会把敌意放大三倍

面对面结对时，微笑与语调能缓冲直白意见；切到跨时区纯文本后，副语言信道归零，接收方常按最严厉的口吻补全语气。中文口语直译成的 `You forgot to handle nil here.` 或 `Why didn't you use a map?`，在英语语境里像审讯——前者把作者推上被告席，后者暗含“这么简单你居然没想到”。

Erin Meyer 在《The Culture Map》中对负向反馈直接度的拆解[[8]](https://erinmeyer.com/books/the-culture-map/)与 Edward T. Hall 的高低语境模型[[9]](https://en.wikipedia.org/wiki/High-context_and_low-context_cultures)均说明：跨文化协作中，既不能缺缓和词而显冒犯，也不能太含蓄而模糊边界。

Google Engineering Practices 定下了行业共识：只针对代码讨论，不对开发者个人下判断（Comment on the code, not the developer）[[3]](https://google.github.io/eng-practices/review/reviewer/comments.html)。仿照 IETF RFC 2119 用 `MUST`、`SHOULD`、`MAY` 区分规范等级的思路[[10]](https://datatracker.ietf.org/doc/html/rfc2119)，在评论前显式加严重度前缀即可彻底消除“必不必须改”的猜测。

![高情商 Code Review 改写对照：对代码不留情，对作者不攻击](assets/10-commits-prs-and-code-review/fig-02.svg)

### 四类评审意图与严重度前缀体系

1. **命名与风格微调（`Nit:` / `Optional:`）**：`Nit` 源自 `nitpick`。加上前缀即明示“采纳更好，不改也完全不阻塞合入”。把命令式的 `Rename this variable, it's bad.` 改为 `Nit: consider renaming x to retryCount for clarity.`，既守住了可读性，又把最终决定权体面留给作者。
2. **指出潜在 Bug 与安全隐患（`Blocking:` / `Bug:`）**：原则性缺陷不必绕弯子，关键是把主语从 `You` 换成代码行为。把 `You forgot to handle nil here.` 改写成 `Blocking: what happens if resp is nil on timeout? This line looks like it would panic.`，用故障后果说话，作者会立刻聚焦修复而不是忙着辩解。
3. **建议更优实现路径（`Suggestion:`）**：用开放问句亮出工程收益，取代审讯式反问。把 `Why didn't you use a map?` 改写成 `Suggestion: would a map simplify lookup here and avoid O(n) scans on large batches?` 改动在三行以内时，直接附 GitHub 的 `suggestion` 代码块，让作者一键采纳。
4. **未看懂意图或怀疑存在隐藏约束（`Question:`）**：古怪分支背后常藏着历史兼容或协议特例。尽量避免只扔下一句 `This makes no sense.`，改用先问后判的 `Question: could you help clarify why we skip validation in this branch?` 若对方解释成立，再顺手补一句 `Makes sense — worth a brief inline comment so future readers don't remove it.`

### 六个高频评审场景补充改写

| 场景 | 易引发防御的生硬写法 | 推荐的专业协作写法 |
| --- | --- | --- |
| 缺单元测试 | `Where are the tests?` | `Blocking: could we add a unit test covering empty payloads to lock in this fix?` |
| 吞掉错误 | `Don't ignore the error.` | `Blocking: ignoring err here hides write failures silently. Should we propagate or log it?` |
| PR 体积过大 | `This PR is way too big.` | `Suggestion: mind splitting the refactor into a separate PR so we can review each safely?` |
| 性能回退 | `This will be slow.` | `Blocking: calling Marshal inside the loop allocates per item. Could we hoist it out?` |
| 重复造轮子 | `You duplicated utils code.` | `Suggestion: pkg/timeutil already provides ParseDurationWithDefault — could we reuse it?` |
| 正向认可 | （默不作声点 Approve） | `Clean refactor — state transitions are much easier to trace now. Nice test coverage.` |

Google Engineering Practices 同样强调正向反馈的价值[[3]](https://google.github.io/eng-practices/review/reviewer/comments.html)：看到清晰的抽象或扎实的边界测试时，留一句具体真诚的肯定，能持续降低后续评审的协作摩擦。

记住三条句法降噪杠杆：第一，主语去人化（把 `You` / `Your` 换成 `This function`、`The retry loop` 或 `We`）；第二，用 `Could we...` / `Would it make sense to...` 软化语气，同时靠 `Blocking:` 守住代码质量边界；第三，每条批评都绑定具体失败后果或最小改法，避免只丢出一句空泛的 `This is messy`。

## 跨时区 PR 描述与 GitHub Issue 自包含写作

在东八区与美西之间隔着 12 到 16 小时时差。作者下班前甩出一份只写着 `Fix retry bug` 的 PR，隔海评审者次日打开代码后必然冒出一连串疑问：为什么挑这个阈值、并发压测跑过没有、线上异常怎么回滚。每漏交代一条背景，就要消耗一整轮跨夜往返；漏两条，原本半天合入的改动直接拖满一周。

GitHub 开源协作指南与维护者最佳实践反复指出：把上下文一次性写进 PR 描述与 Issue，是分布式工程团队跑快异步节奏的基石[[6]](https://opensource.guide/how-to-contribute/)[[7]](https://opensource.guide/best-practices/)。

![跨时区 PR 评审异步收敛：把上下文写进描述，省掉三轮来回问询](assets/10-commits-prs-and-code-review/fig-03.svg)

### PR 描述四段结构与可直接套用的英文样板

每一份正式 PR 描述都应自包含地回答四句话——Why（为什么改与影响面）、What（核心改动、取舍与推荐阅读入口）、How Tested（验证命令、边界用例与量化对比）、Risk & Rollback（爆炸半径、开关与回滚步骤）：

```markdown
## Why
Under bursty 502 responses from the identity provider, the HTTP client
retried with the same one-time nonce, causing false replay lockouts
(~0.4% of logins during Tuesday's spike). Fixes #418.

## What
- Moved nonce generation into the per-attempt retry middleware (`pkg/auth/retry.go`).
- Injected a deterministic clock so jitter tests run without sleeping.
- Trade-off: rejected an upstream replay allowlist to avoid cross-service
  schema coupling.
- Review tip: start with `pkg/auth/retry.go`; other files are test fixtures.

## How Tested
- `go test -race ./pkg/auth/...` (28 cases pass, including 3 new 502 tests).
- Staging fault injection (10% synthetic 502 for 15 min): replay lockouts
  dropped from 42/min to 0; P99 login latency +1.2 ms.

## Risk & Rollback
- Blast radius: outbound login and token-refresh requests only.
- No schema or config changes; clean `git revert` restores prior behavior.
```

### 高复现 GitHub Bug Issue 英文样板

提 Bug Issue 最忌讳丢下两句无头案（`Server crashes sometimes, please fix ASAP.`）。按摘要、环境、最小复现步骤、预期与实际行为、错误堆栈、临时规避方案六段写清，维护者两分钟就能完成分诊：

```markdown
### Summary
`sync-worker` panics with `nil pointer dereference` when a webhook
payload omits the optional `metadata` object.

### Environment
- Version: `v1.14.2` (commit `9a3c1f0`)
- Runtime: Go 1.24.1 on Linux amd64 (Ubuntu 24.04)

### Minimal Reproduction
1. Start worker: `./sync-worker --port 8080`
2. Send event without `metadata`:
   `curl -X POST http://localhost:8080/hooks -d '{"id":"evt_1","type":"created"}'`
3. Observe the worker process exiting immediately.

### Expected vs Actual
- Expected: Treat missing `metadata` as an empty map and return `200 OK`.
- Actual: Panics at `internal/hooks/handler.go:84` and drops in-flight jobs.

### Stack Trace
    panic: runtime error: invalid memory address or nil pointer dereference
      internal/hooks/handler.go:84 +0x4c

### Workaround & Offer
Sending `"metadata": {}` avoids the crash. Happy to open a PR adding a
nil guard and regression test if the expected behavior above looks right.
```

末尾那句 `Happy to open a PR ... if the expected behavior above looks right.` 既展现建设性态度，又在动手编码前先和社区维护者对齐口径，避免做无用功[[6]](https://opensource.guide/how-to-contribute/)。

### 作者回复评审意见的六组地道短句

收到评审评论后，无需频频说 `Sorry`，直接、清晰、逐条回应最受团队欢迎：

- **采纳修改**：`Done in a1b2c3d.` / `Good catch — fixed in a1b2c3d and added a regression test.`
- **澄清上下文**：`Good question. We kept the fallback because v1 clients still omit this field during rolling upgrades; added an inline comment to document it.`
- **带数据不同意**：`Fair point, though deep-copying adds ~18 ms on the 10k-item hot path. Given the read-only contract here, I lean toward keeping the slice view — open to revisiting if mutation is added later.`
- **拆分跟进范围**：`Agreed, worth cleaning up. Split into a follow-up PR (#422) to keep this diff focused.`
- **体面保留非阻塞写法**：`Appreciate the suggestion. Kept the current name to match neighboring handlers in this package, happy to revisit if you feel strongly.`
- **请求复审**：`All feedback addressed — ready for another look when you have a moment.`

## 英文工程写作瘦身术：主动语态、短句与量化事实

非母语开发者写 PR 与 Issue 时，常受应试作文惯性拖累：长从句绕弯、滥用被动语态、把动词名物化成臃肿短语。Google Technical Writing 课程[[4]](https://developers.google.com/tech-writing)与美国联邦简明语言指南（PlainLanguage.gov）[[5]](https://www.plainlanguage.gov/guidelines/)给出了统一标尺：短句、主动语态与量化事实才是最高效的工程文风。

![英文技术写作瘦身术：砍掉冗余官腔，用主动语态短句直达语义](assets/10-commits-prs-and-code-review/fig-04.svg)

### 砍掉“僵尸名词”与注水外壳

| 臃肿官腔（僵尸名词 / 冗余连接） | 干净工程写法（强动词） | 词数变化 |
| --- | --- | --- |
| `make an improvement to` | `improve` | 4 → 1 |
| `conduct an investigation into` | `investigate` | 4 → 1 |
| `perform a migration of` | `migrate` | 4 → 1 |
| `give consideration to` | `consider` | 3 → 1 |
| `have an impact on` | `affect` | 4 → 1 |
| `make a modification to` | `modify` / `change` | 4 → 1 |
| `in order to` | `to` | 3 → 1 |
| `due to the fact that` | `because` | 5 → 1 |
| `at this point in time` | `now` | 5 → 1 |
| `is able to handle` | `can handle` / `handles` | 4 → 1–2 |

三步瘦身示范：初稿 `In order to make an improvement to the performance of the system...` 先砍废词为 `To improve system latency...`，再落到主动强动词与量化指标：`Caches user profiles in Redis, cutting P99 lookup from 80 ms to 6 ms.`

### 主动语态、25 词上限与量化事实

- **执行者回到主语**：被动语态隐藏动作主体[[4]](https://developers.google.com/tech-writing)，将 `The config file is reloaded before the pool is drained.` 改为 `The supervisor reloads the config before draining the pool.`，仅在执行者无关紧要时保留被动（`Requests are rate-limited at the edge.`）。
- **结论先行与 25 词上限**：遵循 BLUF 与 15–20 词平均句长[[5]](https://www.plainlanguage.gov/guidelines/)，超 25 词的嵌套长句果断劈成两句（`Fixed a memory leak caused by unclosed HTTP response bodies. Earlier GC tuning only masked peak RSS while leaked goroutines kept accumulating.`）。
- **数字替代主观形容词**：把 `faster`、`better`、`sometimes fails` 换成可验证边界，例如 `Cuts steady-state heap by 38% (1.6 GiB to 990 MiB) at 5,000 RPS` 或 `Times out after 30 s on payloads > 4 MiB`。删掉任意一词若原意不减，那个词就不该留下。

## 发送前十秒情绪自检与评论升级防线

赶版本或刚处理完线上告警时，手指往往比理智快半拍。按下 Comment 或 Request changes 前给自己留十秒过一遍三件事，能挡掉九成跨文化误会。

![写完英文 Issue 或 PR 评论前十秒自检：防歧义、防情绪升级](assets/10-commits-prs-and-code-review/fig-05.svg)

- **第一关（3 秒）排查情绪雷区词**：快速扫描草稿中是否混入连续的 `You` / `Why didn't you`，以及暗含居高临下意味的 `Obviously` / `Simply` / `Just` / `Trivial`。去掉 `Just use a mutex here` 里的 `Just`，改成 `Using a mutex here would prevent concurrent map writes`，立刻回归事实层。
- **第二关（4 秒）显式标明角色预期**：评审者核对每条意见是否挂了 `Blocking:` / `Nit:` / `Follow-up:` 并附具体改法；若只剩非阻塞小建议，直接 Approve 并注明 `LGTM with two minor nits — feel free to merge as-is`，省掉一整天复审等待。作者则逐条回应（`Done`、`Good catch`、`Trade-off`），不在分歧线程里单方面点 Resolve conversation。
- **第三关（3 秒）触发“三轮文字熔断”防线**：纯文本适合传递代码行级细节，却不适合在路线分歧上反复拉锯。同一条 PR 线程来回超过 3 轮仍未收敛时立刻停笔，用下面这句中性短语邀约 10 分钟语音短会，会后再把纪要回写 PR 留档（`Summary from our quick sync: agreed on Option B because ...; tracking cleanup in #430.`）：

```text
We seem to be talking past each other in text — mind jumping on a quick
10-minute call to align on the retry trade-offs? We can post a brief
summary of the decision back on this thread afterward.
```

## 深度工程实战 Case Study

规则背得再熟，一碰上赶发版、跨时差与技术分歧仍易走样。下面四个脱敏案例，逐轮对照真实仓库里的翻车现场与专业收敛写法。

### Case 1：一场差点演变成跨国骂战的 Code Review 8 轮拉锯——翻车版 vs 降噪专业版

场景设定：东八区工程师提交 Go 并发缓存刷新 Diff，美西评审者把关。代码暗藏两处线上隐患（持写锁发 RPC 卡死读请求、吞错用空表覆盖缓存）、一处历史兼容分支（`legacyItems`），以及两处非阻塞细节（map 未预分配容量、变量名偏短）。

```diff
 func (c *PolicyCache) Refresh(ctx context.Context) error {
-	return c.loadOnce(ctx)
+	c.mu.Lock()
+	defer c.mu.Unlock()
+	rows, _ := c.fetcher.FetchAll(ctx)
+	m := make(map[string]Policy)
+	for _, r := range rows { m[r.Key] = r.ToPolicy() }
+	c.legacyItems, c.items, c.updatedAt = c.items, m, time.Now()
+	return nil
 }
+func (c *PolicyCache) GetWithFallback(key string) (Policy, bool) {
+	c.mu.RLock()
+	defer c.mu.RUnlock()
+	if p, ok := c.items[key]; ok { return p, true }
+	if time.Since(c.updatedAt) < c.graceWindow {
+		p, ok := c.legacyItems[key]; return p, ok
+	}
+	return Policy{}, false
+}
```

#### 翻车版：8 轮情绪升级的拉锯战

```text
[R1 Reviewer] You put FetchAll inside c.mu.Lock(). Obviously wrong — you're
blocking every reader on network I/O. Why didn't you fetch first?
[R2 Author] I locked the whole method to stop concurrent refreshes from
racing. FetchAll takes 20ms in staging, so it looked fine.
[R3 Reviewer] 20ms in staging means nothing when prod stalls for 5s. Also,
you forgot to check err — on failure you wipe the cache. Seriously?
[R4 Author] I'll fix err. No need to be sarcastic. The old loadOnce already
used a coarse lock, I just followed existing style.
[R5 Reviewer] Keeping legacyItems makes no sense — either a key exists or it
doesn't. You also didn't pre-size `m` and picked a bad name. Clean up.
[R6 Author] You clearly didn't read the rollout doc. Legacy v1 clients need
those keys during upgrades. Calling out local var `m` is nitpicking.
[R7 Reviewer] I'm not hunting docs when code has zero comments. Until we
agree on basic concurrency hygiene, I won't approve this PR.
[R8 Author] Fine. Let's pull in the tech lead tomorrow to arbitrate.
```

评审者技术判断全对，却连踩 `obviously wrong`、`Why didn't you`、`you forgot ... Seriously?`、`makes no sense` 四个雷区，把作者逼入自卫反击，20 分钟的缺陷拖成升级仲裁。

#### 降噪专业版：8 轮和平收敛的评论线程

```text
[R1 Reviewer] Blocking: holding `c.mu.Lock()` across `FetchAll` stalls all
`Get` calls if upstream slows down. Could we fetch first and serialize
refreshes with a separate `refreshMu`?
[R2 Reviewer] Blocking: ignoring `FetchAll`'s error replaces `c.items` with
an empty map on RPC failure. Should we return early and keep the last good
snapshot?
[R3 Reviewer] Question: could you clarify `legacyItems` and `graceWindow`?
Without context, stale keys look like they could mask intentional deletes.
[R4 Reviewer] Suggestion: `make(map[string]Policy, len(rows))` avoids rehash
on large sets. Nit: consider renaming `m` to `nextByKey` (optional).
[R5 Author] Good catches — fixed in f3c91a2: moved `FetchAll` out of
`c.mu.Lock()`, added `refreshMu`, preserved `c.items` on error with `-race`
tests, and applied both capacity hint and `nextByKey` rename.
[R6 Author] Good question on `legacyItems`: v1 clients still query old keys
during the 14-day rollout. Added an inline comment and cleanup issue #519.
[R7 Reviewer] Makes sense — the inline comment and EOL ticket make intent
clear. Clean lock split and solid `-race` coverage.
[R8 Reviewer] LGTM — ready to merge once CI turns green.
```

#### 6 行语用解剖表

| 对比维度 | 翻车版触发点 | 专业版降噪手法 | 语用机制 |
| --- | --- | --- | --- |
| 缺陷主语 | `You put...` / `you forgot` | `holding c.mu.Lock() stalls...` | 主语转为代码后果，消除审讯感 |
| 严重度边界 | P0 缺陷与命名混在一起催改 | 标明 `Blocking:` / `Suggestion:` / `Nit:` | 显式划分必改与自选，零猜测 |
| 情绪放大词 | `Obviously wrong` / `Seriously?` | 全部删净，改用因果推演 | 消除隐含贬损，防文本放大敌意 |
| 陌生分支 | 断言 `makes no sense` 促删 | `Question: could you clarify...` | 先问后判，避免误杀兼容逻辑 |
| 作者回应 | 甩锅旧代码并反刺没看文档 | `Good catches` + SHA + 补注释 | 用事实与提交收口，不情绪互怼 |
| 合入收口 | 拒签并升级 Tech Lead 仲裁 | 肯定锁拆分与测试后直接 `LGTM` | 具体正向认可沉淀长期信任 |

---

### Case 2：同一份跨时区数据库索引迁移 PR——“两行敷衍描述” vs “四段自包含 PR”

场景设定：东八区工程师为 PostgreSQL 4800 万行（26 GiB）`payment_events` 表建复合索引 `(tenant_id, status, created_at DESC)`，压降 640 ms P99 慢查询。迁移用 `CREATE INDEX CONCURRENTLY` 与 `-- +goose NO TRANSACTION`。审核者位于美西（UTC-7），时差 15 小时。

#### 翻车实录：两行敷衍描述拖了四天（5 轮追问）

```markdown
Add composite index on `payment_events` to fix slow dashboard query.
Please review ASAP, needed for this week's release.
```

```text
D1 Mon 18:10 UTC+8 | Author opens 2-line PR.
D1 Mon 10:30 UTC-7 | Reviewer (R1): "Why NO TRANSACTION? Prod row count?
  Does this take an ACCESS EXCLUSIVE lock?"
D2 Tue 10:05 UTC+8 | Author (R2): "Required by CONCURRENTLY so writes stay
  unblocked. Table has ~48M rows."
D2 Tue 11:15 UTC-7 | Reviewer (R3): "Share before/after EXPLAIN ANALYZE,
  build time on prod-like data, disk headroom, and write-TPS impact?"
D3 Wed 09:40 UTC+8 | Author (R4): "Much faster on staging. Build took ~10m,
  disk looks fine."
D3 Wed 14:00 UTC-7 | Reviewer (R5): "Need real numbers, not 'looks fine'.
  If CONCURRENTLY aborts, Postgres leaves an INVALID index — what's the
  cleanup and rollback runbook?"
D4 Thu 10:20 UTC+8 | Author benchmarks 48M-row clone, adds lock_timeout and
  INVALID cleanup SQL.
D4 Thu 09:50 UTC-7 | Reviewer approves. Total: 88 hours, release missed.
```

#### 高分版：四段自包含英文 PR 描述正文

```markdown
## Why
Queries on `payment_events` filtering `(tenant_id, status)` ordered by
`created_at DESC` hit bitmap heap scans at 640 ms P99 (incident #312).
A partial composite index drops P99 below 15 ms. Fixes #318.

## What
- Added `20260412_add_payment_events_idx.sql` with `CREATE INDEX CONCURRENTLY`
  on `(tenant_id, status, created_at DESC) WHERE archived_at IS NULL` (covers
  96% of active queries, 34% smaller index).
- Enabled `-- +goose NO TRANSACTION` (required for concurrent index builds).
- Set session `lock_timeout = '5s'` and `statement_timeout = '30min'` to fail
  fast instead of queuing behind long queries.

## How Tested
Benchmarked on an anonymized 48.2M-row clone (PG 16.4, 26.4 GiB heap, 600 TPS
synthetic writes during build):

| Metric | Before | After | Delta |
| --- | --- | --- | --- |
| Query P50 / P99 | 184 ms / 642 ms | 4.2 ms / 11.8 ms | -97.7% / -98.2% |
| Shared buffers read | 41,820 | 19 | -99.9% |
| Build wall time | N/A | 8 min 40 s | Online, 0 blocked writes |
| Index disk footprint | N/A | 3.1 GiB (412 GiB free) | Primary + 2 replicas |
| Write throughput | 600 TPS | 584 TPS | -2.7% transient |

- `EXPLAIN (ANALYZE, BUFFERS)` uses `Index Scan` with zero `Sort`.
- Tested lock conflict with an open txn; aborted cleanly at 5 s.

## Risk & Rollback
- Lock profile: `SHARE UPDATE EXCLUSIVE` only (reads/writes stay unblocked).
- `INVALID` recovery: check `pg_index.indisvalid = false`, run
  `DROP INDEX CONCURRENTLY IF EXISTS idx_payment_events_tenant_status_created;`,
  then re-run off-peak.
- Rollback: run down migration (`DROP INDEX CONCURRENTLY`); queries fall back
  to the existing `tenant_id` index with no app changes.
```

#### 隔夜一轮 Approve 互动记录

```text
[Mon 10:45 UTC-7 - Reviewer]
Thanks for the benchmark table and `INVALID` cleanup steps — super clear.
Nit: consider `SET maintenance_work_mem = '512MB'` for predictable replica
build times (optional, 8m40s is already safe). Approving with one minor nit.

[Tue 09:15 UTC+8 - Author]
Good tip — added in 7d2e4b1 (staging build dropped to 6m10s). Merging now.
--> Total elapsed: 15 hours, 1 overnight cycle, zero schedule slip.
```

跨时区 PR 少给一条证据就罚时 16 小时。多花 10 分钟写齐压测表、锁级别与回滚手册，直接把 88 小时压成 15 小时。

---

### Case 3：如何体面拒绝评审者提出的“过度设计（Over-engineering）”要求，并保住团队善意

场景设定：作者提交 PR `#738`，为导出服务新增 Parquet 格式（3 个文件、185 行）。海外 Staff Engineer 建议引入通用插件注册表（`FormatPluginRegistry` + YAML Schema 校验 + 生命周期钩子），并迁入旧模块 `audit_exporter`。照办会让小改动膨胀为 1,500 行高风险重构；硬顶 `over-engineering` 又易伤协作。

#### 6 轮完整英文攻防对话

```text
[Turn 1 - Reviewer]
Suggestion: instead of branching on CSV/Parquet in `exportHandler`, should we
build a `FormatPluginRegistry` with lifecycle hooks and YAML schema mapping,
and migrate `audit_exporter` onto it to unify both pipelines?

[Turn 2 - Author]
Appreciate you thinking ahead on extensibility — unifying pipelines makes
sense long-term. For PR #738, I lean toward keeping scope on Parquet:
1. Only 2 formats exist today, with none scheduled on the Q1–Q2 roadmap.
2. `audit_exporter` uses chunked streaming with 14 callers; migrating it turns
   a 185-line fix into a cross-service refactor with wide blast radius.
3. This SLA fix needs to make Thursday's release cut.
Open to shipping Parquet now and tracking the registry in a dedicated issue?

[Turn 3 - Reviewer]
Fair on Thursday's cut and leaving `audit_exporter` out. My worry is that
baking CSV/Parquet branches into `exportHandler` locks in a rigid signature
that gets painful once Arrow or JSONL arrives.

[Turn 4 - Author]
Good point — avoiding a rigid signature is the real risk. `exportHandler` has
only 3 internal call sites. How about a reversible middle ground:
- Extract a 2-method `Exporter` interface (`ContentType`, `Write`) in this PR
  (~12 lines) behind a tiny static map `exporters[format]`.
- Defer dynamic registry, hooks, and YAML mapping to #742 with an explicit
  trigger: build the registry when we hit 4 formats or external plugins.
That protects the seam today and keeps a future registry a 1-day drop-in.
Does that work?

[Turn 5 - Reviewer]
Nice balance — the `Exporter` seam addresses my core concern without dragging
config complexity into a release PR. Tiny nit: return typed
`ErrUnsupportedFormat` for clean HTTP 400 mapping. Approving now.

[Turn 6 - Author]
Done in 9c41b08 — added `Exporter`, `ErrUnsupportedFormat` + test, and filed
#742 with the 4-format trigger and `audit_exporter` notes. Thanks for the
pragmatic review.
```

作者全程避开 `over-engineering`、`out of scope` 等对抗词，用数字界定范围，精准接住对方真正的架构担忧（防接口僵化），靠 12 行 `Exporter` 接缝加量化触发 Issue `#742` 体面双赢。

#### 拒绝过度设计的 6 组核心英文句型拆解表

| 沟通阶段 | 易踩雷硬顶写法 | 专业体面英文句型 | 协作心法 |
| --- | --- | --- | --- |
| 承接远见 | `That's over-engineering.` | `Appreciate you thinking ahead on X — makes sense long-term.` | 先肯定动机，把对立转为时机权衡 |
| 界定范围 | `This is out of scope.` | `I lean toward keeping this PR focused on X for three reasons:` | `lean toward` 留余地，靠数字定界 |
| 量化风险 | `Migrating that is risky.` | `Migrating Y turns a 185-line fix into a cross-service refactor.` | 对比代码量与调用面，量化风险 |
| 回应担忧 | `We won't need Arrow soon.` | `Good point — avoiding a rigid signature is the real risk.` | 直击深层演进成本，不争表层方案 |
| 最小接缝 | `Let's skip abstraction.` | `How about a reversible middle ground: extract a 2-method seam.` | 可逆决策加最小接口给足台阶 |
| 延期锚点 | `We can refactor later.` | `Defer to #742 with an explicit trigger: revisit at 4 formats.` | 用量化阈值替代空头支票 `later` |

---

### Case 4：12 条真实混乱的英文 Git Commit 历史重构手术

场景设定：功能分支 `feat/webhook-retry-v2` 开发两周，完成了退避重试、破坏性签名升级（`X-Sig-V1` → `X-Signature-V2`）、DLQ 批量清理与文档补齐，提 PR 前却积攒了 12 条混乱提交：

```text
4f0d3e5 final fix          | e58c9f0 temp debug logs
3e8a1c9 review comments    | d31a6b4 change header format
2b6f8d1 lint fix           | c09d4e2 oops forgot error file
19c5e7b update test        | b7e2f81 fix bug
08a4d2c modify dlq cleanup | a4d3c10 add backoff
f12b7a3 revert temp debug  | 91f0a2b wip
```

直接合入会让 `git bisect` 中途编译失败、`release-please` 漏识主版本破坏性变更，`git blame` 全指向 `final fix`。通过交互式变基逐条手术，洗成 7 条原子提交：

#### 12 条提交重构手术对照表

| 原始混乱 Commit | 缺陷诊断 | 动作 | 重构后标准 Conventional Commit 标题（或归并去向） |
| --- | --- | --- | --- |
| `91f0a2b wip` | 半成品占位符，无法编译 | Squash | 归并入 `feat(webhook): add exponential backoff with jitter` |
| `a4d3c10 add backoff` | 缺类型与作用域，未写抖动 | Rewrite | `feat(webhook): add exponential backoff with jitter` |
| `b7e2f81 fix bug` | 零信息量，缺根因与边界 | Rewrite | `fix(webhook): guard against nil response on dial timeout` |
| `c09d4e2 oops forgot error file` | 漏交文件破坏原子性 | Squash | 归并入 `fix(webhook): guard against nil response on dial timeout` |
| `d31a6b4 change header format` | 隐瞒破坏性协议升级 | Rewrite | `feat(webhook)!: replace X-Sig-V1 with timestamped X-Signature-V2` |
| `e58c9f0 temp debug logs` | 临时打印污染日志 | Drop | 直接丢弃（与下一条完全抵消） |
| `f12b7a3 revert temp debug` | 撤销打印的二次噪音 | Drop | 直接丢弃（随上一条清除） |
| `08a4d2c modify dlq cleanup` | `modify` 掩盖批量优化 | Rewrite | `perf(dlq): batch expired message deletes in 500-row chunks` |
| `19c5e7b update test` | `update` 含糊，缺场景 | Rewrite | `test(webhook): cover replay window expiry and retry races` |
| `2b6f8d1 lint fix` | 独立格式补丁扰乱溯源 | Squash | 归并入对应功能提交，确保每条过 lint |
| `3e8a1c9 review comments` | 把评审修改打包成黑盒 | Rewrite | `refactor(webhook): extract signer interface from dispatcher` |
| `4f0d3e5 final fix` | 隐瞒配套升级文档更新 | Rewrite | `docs(webhook): document X-Signature-V2 migration and grace period` |

#### 三条关键 Commit 的完整 Why 正文示例

缺陷修复（`fix`，讲清旧触发路径与为何拒绝 `recover` 兜底）：

```text
fix(webhook): guard against nil response on dial timeout

On TCP dial timeout, `http.Do` returned a nil `*http.Response` with a
non-nil error. The retry classifier read `resp.StatusCode` first,
panicking the worker and dropping the in-flight batch.

Inspect `err` before touching `resp` and classify dial/TLS timeouts as
retryable. A top-level recover middleware was rejected because it would
mask unrelated bugs rather than fixing the contract violation.

Fixes #612
```

量化优化（`perf`，给齐实测收益与分批阈值取舍）：

```text
perf(dlq): batch expired message deletes in 500-row chunks

Row-by-row deletion issued 40,000 transactions per hourly sweep, stalling
autovacuum and pushing replica lag above 12 s at peak load.

Delete in 500-row `ctid` chunks with a 50 ms pause. On a 2M-row staging
table, sweep time dropped from 18 min to 2 min 15 s with replica lag
under 400 ms; 5,000-row chunks increased lock contention on inserts.

Refs #615
```

破坏性变更（`feat!`，用 `BREAKING CHANGE:` 驱动自动升 MAJOR 与 Changelog）：

```text
feat(webhook)!: replace X-Sig-V1 with timestamped X-Signature-V2

`X-Sig-V1` signed only the JSON body without a timestamp, leaving
receivers exposed to replay attacks from captured payloads.

Sign `<unix_ts>.<raw_body>` with HMAC-SHA256 in `X-Signature-V2`. Dual-
sending both headers was rejected to avoid leaking legacy signatures into
third-party audit logs.

BREAKING CHANGE: Outbound webhooks no longer emit `X-Sig-V1`. Receivers
must verify `X-Signature-V2` and reject timestamps older than 5 min
before upgrading to v3.0.0. See `docs/webhook-v2-migration.md`.

Closes #608
```

洗净后的 7 条提交每条均可独立编译与回滚，直接喂给 `git-cliff` 或 `release-please` 即可自动生成带破坏性预警、新特性与性能收益分组的正式 Changelog。

配套练习：可以在 [在线练习台 · 工程表达与语气排雷](./playground/index.html?tab=clinic) 练 Code Review 语气改写，或在 [场景句型速查](./playground/index.html?tab=chunks) 复制评审常用句。

## 工程英语落地 Runbook

下面几项适合结合最近要提的 PR 或 Issue 挑着试，边写边调就行：

- [ ] **体检最近 10 条本地提交（10 分钟）**：跑 `git log -n 10 --oneline`，逐条套进 `If applied, this commit will <subject>` 清查过去时、`update`/`modify` 模糊词与超长标题，后续改用 Conventional Commits。
- [ ] **配置 `.gitmessage` 固化 50/72 与 Why 习惯（5 分钟）**：写入 `<type>(<scope>): <subject>` 与 Why / Trade-offs 注释并通过 `git config commit.template` 启用。
- [ ] **沉淀 PR 四段骨架模板（5 分钟）**：把 Why / What / How Tested / Risk & Rollback 存入快捷片段或 `.github/pull_request_template.md`，杜绝一句话空白 PR。
- [ ] **贴出四前缀评审速查条（10 分钟）**：将 `Blocking:`、`Suggestion:`、`Question:`、`Nit:` / `Optional:` 贴在侧边栏，本周每次 Code Review 试着带上前缀。
- [ ] **主语去人化改写 10 条旧评论（15 分钟）**：翻出近期 10 条英文评论，将 `You`、`Why didn't you`、`Just`、`Obviously` 全部改为代码行为主语与开放问句。
- [ ] **给本周 PR 描述执行瘦身审计（10 分钟）**：删掉 `make an improvement to`、`in order to`、`due to the fact that` 等僵尸短语，拆分超 25 词长句，用量化数字替换主观形容词。
- [ ] **连续 5 次评审每次留一条具体肯定（持续）**：找出设计清晰或边界测试扎实的细节，留一句具体正向评价（如 `Clean separation between parsing and validation`）。
- [ ] **收齐作者回复评审的六组短句（5 分钟）**：把 `Done in <sha>`、`Good catch — ...`、`Fair point, though ...`、`Split into a follow-up PR` 收入词块库，做到逐条收口。
- [ ] **立下“三轮未收敛切 10 分钟短会”熔断线（立即生效）**：同一线程来回达 3 轮仍分歧时立刻约短语音对齐，会后把决策摘要回写 PR 留档。

## 参考文献

[1] Chris Beams — How to Write a Git Commit Message (Seven Rules) (https://cbea.ms/git-commit/)
[2] Conventional Commits 1.0.0 Specification (https://www.conventionalcommits.org/en/v1.0.0/)
[3] Google Engineering Practices — How to Do a Code Review & Respectful Comments (https://google.github.io/eng-practices/review/reviewer/comments.html)
[4] Google Technical Writing Courses — Technical Writing One & Two (Active Voice, Short Sentences, Clarity) (https://developers.google.com/tech-writing)
[5] PlainLanguage.gov — Federal Plain Language Guidelines (Short Sentences & BLUF) (https://www.plainlanguage.gov/guidelines/)
[6] GitHub Open Source Guides — How to Contribute to Open Source (https://opensource.guide/how-to-contribute/)
[7] GitHub Open Source Guides — Best Practices for Maintainers (https://opensource.guide/best-practices/)
[8] Erin Meyer — The Culture Map (Cross-Cultural Communication Scales) (https://erinmeyer.com/books/the-culture-map/)
[9] High-context and Low-context Cultures (Edward T. Hall, Wikipedia) (https://en.wikipedia.org/wiki/High-context_and_low-context_cultures)
[10] IETF RFC 2119 — Key words for use in RFCs to Indicate Requirement Levels (https://datatracker.ietf.org/doc/html/rfc2119)

---

[上一篇：ENG-09 RFC、技术文档、论文与源码注释的结构化快读](./09-reading-rfcs-docs-and-source-comments.md) · [目录](./README.md) · [下一篇：ENG-11 工程邮件、异步消息与跨时区书面沟通指南](./11-engineering-emails-and-async-chat.md)
