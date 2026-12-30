# 程序员的英语实战手册

面向在职软件工程师的英文工作手册与听口练习台：写 PR、发邮件、写方案、开跨国会议时顺手查，平时通勤或午休打开练耳和跟读。

- 在线阅读：<https://zyaochen.github.io/programmer-english-handbook/>
- 在线练习台：<https://zyaochen.github.io/programmer-english-handbook/playground/>（纯静态、免登录：课文单句点读与跟读停顿、美/英/印/新加坡/菲律宾五口音听写、影子跟读与录音对比、PR/邮件/复盘 Redline 改写对比、场景句型速查、表达排雷与水平自测）
- Redline 改写对比直达：<https://zyaochen.github.io/programmer-english-handbook/playground/?tab=redline>
- 完整目录：[`book/README.md`](book/README.md)

## 适合谁

有四六级底子、平时看英文技术文档大致没问题，但在真实研发协作里卡在写英文 PR / 邮件 / 技术方案，或者和北美、欧洲、印度、新加坡及东南亚同事开会听不清、张不开嘴的工程师。不覆盖零基础拼读启蒙，也不面向应试刷分。

## 内容主线（01 → 16）

1. **日常读写实战（ENG-01 ~ ENG-04）**：RFC 与源码注释快读、Commit / PR / Code Review 降噪写作、跨时区邮件与异步消息、技术方案（Design Doc / ADR）与无指责故障复盘。
2. **会议、面试与跨区协作（ENG-05 ~ ENG-07）**：站会 / 评审 / 故障桥接会常用表达、英文算法与系统设计面试、英美委婉拒绝与新加坡/东南亚跨区协作对照及开源礼仪。
3. **听口与词汇日常训练（ENG-08 ~ ENG-12）**：连读弱读与五种常见工程口音、通勤盲听与午间精听、影子跟读与常用词块、3000 核心词与忘词绕道、英英释义画面记忆与间隔复习。
4. **起点诊断与长期执行（ENG-13 ~ ENG-16）**：走出应试惯性、CEFR 10 分钟自测、忙季不断档的碎片节奏，以及 AI 陪练 Prompt 与 12 周 / 6 个月执行计划。

## 仓库结构

| 路径 | 内容 |
|---|---|
| `book/README.md` | 首页与按场景索引 |
| `book/NN-slug.md` | 16 篇正文（每篇含对照案例、SVG 配图与可勾选清单） |
| `book/assets/NN-slug/fig-KK.svg` | 80 张原生 SVG 配图（零外链，已提交） |
| `book/playground/` | 静态听口与改写练习台（`index.html`、`data.js`、`redline-data.js`、`audio/` 离线 MP3，进度存本地 `localStorage`） |
| `figures/NN-slug/KK.json` | 配图结构化定义 |
| `tools/check_book.py`、`tools/build_figures.py` | 文档门禁与配图构建校验脚本 |
| `mkdocs.yml`、`docs-site/` | MkDocs Material 在线站配置与构建钩子 |

## 本地预览与校验

```bash
python3 -m unittest discover -s tools
python3 -m unittest discover -s docs-site
python3 tools/check_book.py --all
pip install -r docs-site/requirements.txt && mkdocs serve
```

## 限制

- 面向已有基础英语读写能力、希望提升真实技术沟通的开发者，不含零基础音标启蒙或考试刷分技巧。
- 文中的周期建议（12 周 / 6 个月、每天 15 分钟）只是经验参考，实际进度取决于个人输入与开口频率。
- 推荐工具与语料均为公开资源，外部链接可能随第三方调整；文中邮件、评审、会议和复盘均为通用脱敏构造。
- 配图渲染脚本不在本仓内，但所有 SVG 产物均已提交在 `book/assets/` 下，可直接离线浏览。

## 许可

[MIT](LICENSE)。正文引用的语言学文献、公开标准、词典词表与开源工程规范，版权归原作者或对应组织所有。
