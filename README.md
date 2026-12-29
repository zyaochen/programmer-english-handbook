# 程序员的英语实战手册

写给程序员的工程化、手绘风、可执行英语习得全书：从二语习得模型、3000 核心词脱壳与 Root & Flow 画面记忆，到 RFC/PR/Code Review/技术会议实战与 12 周反内卷落地路线图。

- 在线阅读：<https://zyaochen.github.io/programmer-english-handbook/>
- 手绘交互实验室：<https://zyaochen.github.io/programmer-english-handbook/playground/>（9 大训练台：14 篇 NCE 风格单句点读精读馆含新加坡/东南亚跨区课文与 1.2× 跟读停顿/模糊盲听/卡壳句本/锁屏耳机切句、20 题盲听逐词 Diff 与美/英/印/新加坡/东南亚五口音对比、12 段影子跟读与麦克风 A/B 对比、50 张 Root & Flow 闪卡、34 道语气/时态/亚太用词诊所、20 题脱壳演练与一键 AI 批改复制、106 条高频工程句块、CEFR 16 题自测与双轨打卡表，预生成 408 条真人感 Neural TTS 离线音频）
- 正文入口：[`book/README.md`](book/README.md)（`ENG-00` 总览，含 16 篇约 51 万字精装正文、72 个工程与经典散文精读实战案例及 80 张 Excalidraw 风格纯原生 SVG 手绘图）

## 这本书能做什么

全书按四个阶段、16 篇正文组织，把语言习得拆成一套工程师可直接调参、可量化验收的个人系统：

1. **底层认知与定位（ENG-01 ~ ENG-04）**：走出应试英语惯性与口音包袱、二语习得（SLA）工程模型与 CEFR 十分钟自测、反内卷微习惯与社恐渐进暴露、语音连读弱读与美/英/印/新加坡与东南亚五口音编解码。
2. **输入引擎与词汇流动（ENG-05 ~ ENG-08）**：垃圾时间无脑循环泛听与三遍精听、影子跟读与词块反射、3000 核心词 + 小词活用 + 脱壳四法、Root & Flow 英文释义画面记忆与间隔复习调度。
3. **程序员工程读写实战（ENG-09 ~ ENG-12）**：RFC / 技术文档 / 源码注释结构化快读、Commit / PR / Code Review 降噪写作、工程邮件与跨时区异步沟通、技术方案（ADR/RFC）与无指责故障复盘（Postmortem）。
4. **口语输出与长效进化（ENG-13 ~ ENG-16）**：跨时区站会 / 技术评审 / 故障沟通即用句块、英文技术面试 / 系统设计与 3 分钟演示、跨文化语用学与开源社区协作礼仪、通用 AI 私教 Prompt 工作流与 12 周 / 6 个月（B1 → B2.2）双轨落地路线图。

## 目录结构

| 路径 | 内容 |
|---|---|
| `book/README.md` | ENG-00 总览与全书阅读路线 |
| `book/NN-slug.md` | 第 NN 篇正文（ENG-01 ~ ENG-16），每篇含 5 张手绘风纯 SVG 与可勾选 Runbook |
| `book/assets/NN-slug/fig-KK.svg` | 80 张手绘风原生 SVG 配图（零外链、深浅色通吃，已提交可离线阅读） |
| `book/playground/` | 纯静态手绘风英语交互实验室（`index.html` + `data.js` + `audio/` 408 条 Neural TTS 五口音 MP3，含 NCE 风格单句点读、1.2× 跟读停顿与 URL 深链直达，零后端、`localStorage` 本地保存） |
| `figures/NN-slug/KK.json` | 配图结构化 spec，由手绘引擎确定性生成并经过防重叠几何校验 |
| `tools/check_book.py` | 全书质量门禁：标题格式、引用一一对应、配图标题对账、Runbook、篇幅与禁用词检查 |
| `tools/build_figures.py` | 从 spec 批量重建 SVG 并用 `--check` 校验已提交 SVG 一致性 |
| `mkdocs.yml`、`docs-site/` | MkDocs Material 在线站配置、构建钩子与单元测试 |

## 本地预览与校验

```bash
python3 -m unittest discover -s tools     # 门禁脚本单测
python3 -m unittest discover -s docs-site # MkDocs 钩子单测
python3 tools/check_book.py --all         # 全部 16 篇 + 总览门禁检查
pip install -r docs-site/requirements.txt && mkdocs serve
```

## 限制

- 本书面向具备中学或大学英语基础、希望在真实技术与国际协作场景中打通听说读写的开发者，不覆盖零基础字母拼读启蒙或特定应试机构的刷分技巧。
- 书中列举的时间估算（12 周 / 6 个月、15 分钟微习惯、循环 20–50 遍）为经验基线模型，个体进度取决于输入密度、母语迁移程度与有效开口时长。
- 所有推荐工具与语料均为公开可访问资源，部分第三方外部网站可能调整 URL 或付费策略；所有工程对话、邮件与复盘示例均为通用脱敏构造，不含任何特定组织内部信息。
- 手绘配图渲染脚本不在本仓库内，但全部 80 张纯 SVG 产物均已提交在 `book/assets/` 下，离线与 GitHub 页面可直接浏览。

## 许可

[MIT](LICENSE)。正文引用的语言学文献、公开标准、词典词表与开源工程规范，版权归原作者或对应组织所有。
