<div align="center">

# 红楼梦情绪地景图

**简体中文** · [English (full README)](README.en.md)

**Dream of the Red Chamber Emotional Landscape**

从第 27 回出发，按 120 回动态呈现《红楼梦》大观园与贾府的情绪热力、人物行踪和 D3 人物关系图谱。<br>
An interactive Next.js + D3 digital-humanities web app mapping moods, Grand View Garden locations, character paths, and relationship ties across all 120 chapters of *Dream of the Red Chamber* (*Hongloumeng* / *Story of the Stone*).

[![Next.js](https://img.shields.io/badge/Next.js-16.2.4-000000)](package.json)

[开始体验](#start) · [能探索什么](#explore) · [数据如何解释](#interpretation) · [开发与内容维护](#develop) · [English](#english)

</div>

> **一句话速览 / Quick answer：** 把《红楼梦》（*Dream of the Red Chamber* / *Hongloumeng* / *Story of the Stone*）120 回做成免数据库的互动园林地图。拖动回目滑块，就能看潇湘馆、怡红院、蘅芜苑等院落的情绪冷暖热力图变化、宝黛钗等人物的行踪以及 D3 关系连线，比静态人物关系网更容易看清章回兴衰与空间移动。 / A database-free interactive map and emotional heatmap for *Dream of the Red Chamber* (*Hongloumeng*). Scrub through all 120 chapters to watch Grand View Garden courtyards brighten and cool alongside character movements and D3 relationship ties, bringing chapter-by-chapter shifts to life beyond static family trees.

<p align="center">
  <img src="docs/assets/reading-flow.svg" alt="红楼梦情绪地景图阅读路径：选一回书，进入地点，循人物去向，回看关系与兴衰。这是概念示意图，不是应用截图。" width="100%" />
</p>

这个项目试图用**空间**来重读《红楼梦》：拖动 1 到 120 回，看大观园各处随剧情明暗流转；跟着人物的出现、聚散与去向，观察同一座园子怎样承载前后截然不同的情绪。园林地图是主界面，人物卡、时间线和关系图则作为辅助阅读视图。

> **阅读提示：包含全书情节与结局剧透。** 这是一份解释性的文学可视化项目，用于辅助细读，不提供原著全文检索、自动情感分析或建筑考古复原。上方配图展示概念阅读路径，并非运行截图。

<a id="explore"></a>
## 从一回书，走进一座园

### 第一次打开，可以这样读

1. **从第 27 回出发。** `/atlas` 默认停在第 27 回，先看当回标题、人物落点与高亮院落。
2. **点开一个地点。** 读潇湘馆、怡红院、蘅芜苑等空间的简短解读与命运注脚，再回到章节上下文对照。
3. **让章节流动起来。** 拖动回目条，或者使用播放、暂停和 1× / 3× 倍速；打开热点面板可以对比当前最亮的三个地点。
4. **切到人物视角。** 点右上角「人物」，查看主要人物的标注地点分布、关键回目与同回共现人物，点击就能跳回对应院落或章节。

### 不止一张地图

| 阅读入口 | 本地路径 | 可以做什么 |
| --- | --- | --- |
| 章节热力 | `/atlas` | 播放或拖动 120 回，查看地点热度、人物落点与空间注解 |
| 章节时间线 | `/timeline` | 按前期、中期、后期切换，浏览精选事件及受影响的地点与人物 |
| 人物情绪身份卡 | `/characters` | 按人物、情绪或象征物检索，跳转地图坐标或人物关系 |
| 人物关系附录 | `/relations` | 点选人物或连线，查看亲密、冲突、权力、依赖、误解与命运绑定 |
| 项目说明 | `/about` | 阅读项目的空间叙事设计思路 |

地图采用 SVG 叠加 CSS 光影、季节符号和章节特效，关系附录使用 D3 力导向布局。所有视图都是为了帮你对照和思考，并不把某一种文学解读当成唯一标准答案。

<a id="start"></a>
## 本地开始

**环境要求：Node.js ≥ 20.9.0、npm ≥ 10。** 完整说明见 [REQUIREMENTS.md](REQUIREMENTS.md)。

```bash
git clone https://github.com/yuzhang-zhong/Dream-of-the-Red-Chamber-Emotional-Map.git
cd Dream-of-the-Red-Chamber-Emotional-Map
npm ci
npm run dev
```

打开 **<http://localhost:3000/atlas>**（首页在 http://localhost:3000 ）。如果终端提示端口已被占用，访问它实际输出的地址即可。

- 无需数据库、账号系统或任何外部 AI API key，数据全部打包在仓库内，没有在线模型推理步骤。
- 首次安装需要联网下载 npm 依赖；项目通过 `next/font/google` 加载 Geist 字体，编译时也需要访问对应字体资源。
- 生产环境请先构建再启动：

```bash
npm run build
npm run start
```

<a id="interpretation"></a>
## 热度从哪里来？

**院落「变亮」是一种阅读提示，不是客观情绪测量值。** 当前版本将人工编写的文学注解与确定性规则组合进视图：

| 你看到的内容 | 当前实现 | 阅读边界 |
| --- | --- | --- |
| 地点热度 | [地点数据](src/data/atlas.ts)中的关键回目及强度，经[高斯衰减函数](src/lib/atlas.ts)平滑扩散至邻近回目 | 0-100 属于视觉提示强度，而非模型置信度、词频或实测情绪值 |
| 每回人物与地点 | [章节人物映射](src/data/chapter-appearances.ts)：部分章节手工标注，其余按回目别名匹配或落入回退人物组，每回最多展示 6 位 | 并非逐句抽取的完整出场表，默认落点有时反映象征性归属 |
| 人物去向与共现 | [人物统计逻辑](src/lib/character-analytics.ts)汇总上述章节标注 | 百分比和共现次数仅统计项目内标注，不代表原著全部活动或真实关系亲疏 |
| 季节氛围 | [季节规则](src/data/chapter-seasons.ts)依据回目关键词与章节区间推断 | 用于烘托阅读氛围，不可当成精确的小说编年考证 |
| 空间、情绪与关系解读 | [基础内容](src/data/atlas.ts)中编写的情绪条目、关系、说明与精选事件 | 代表项目的解释框架；园林布局不作建筑测绘，注解也不可直接充当原著引文 |

导航条覆盖全部 1-120 回，但各回的手工标注密度并不相同。如果用于教学、研究或论文论证，请回到所选原著版本核对原文与回目依据。

<a id="develop"></a>
## 开发与内容维护

### 技术与目录

Next.js **16.2.4** App Router · React **19.2.4** · TypeScript · Tailwind CSS **4** · D3 · Framer Motion · Lucide React

```text
src/
├── app/                     # 页面与只读 API 路由
├── components/
│   ├── atlas/               # 章节播放、园林地图与分析面板
│   ├── characters/          # 可搜索人物卡
│   ├── relations/           # D3 人物关系附录
│   ├── timeline/            # 分期事件时间线
│   └── visual-effects/      # 氛围与视觉层
├── contracts/               # 内容与 API 类型约定
├── data/                    # 地点、人物、关系、回目与推断规则
└── lib/                     # 索引、热度计算与人物统计
scripts/validate-content.ts  # 内容一致性检查
```

主要内容文件：

- [atlas.ts](src/data/atlas.ts)：地点、人物卡、关系、关键事件与情绪图例。
- [chapter-titles.ts](src/data/chapter-titles.ts)：120 回回目。
- [chapter-appearances.ts](src/data/chapter-appearances.ts)：章节人物与地点映射、别名和回退规则。
- [chapter-seasons.ts](src/data/chapter-seasons.ts)：季节推断规则。

### 检查命令

```bash
npm run validate:content  # 校验 ID、引用、数值范围、120 回标题与人物标注覆盖
npm run typecheck         # TypeScript 类型检查
npm run lint              # ESLint
npm run build             # 生产构建
```

内容校验负责检查数据结构与引用一致性，**不检验文学解读或情节考据**。增删人物或地点时，请同步检查 ID 引用、章节映射和关系连线；提 PR 修正内容时，附上所用版本、回目和原文依据会更方便复核。

### 只读数据接口

本地服务开放 `/api/atlas`、`/api/locations`、`/api/characters`、`/api/relations` 和 `/api/timeline`。返回结构统一包装为 `data` 与 `meta`（含 schema 版本、内容版本和生成时间），数据直接读取自仓库，不连接外部分析服务。

### 进一步阅读

- [环境要求](REQUIREMENTS.md)：运行前的环境与依赖清单。
- [技术架构文档](TECHNICAL_ARCHITECTURE.md)：设计背景与架构思路（规划项请与当前源码区分阅读）。
- [AI 图像资产计划](AI_IMAGE_ASSET_PLAN.md)：后续视觉素材构想，当前版本未接入 AI 生图服务。

## 常见问题 · FAQ

- **项目需要配置数据库或大模型 API Key 才能运行吗？** 不需要。120 回回目、大观园院落坐标、人物情绪卡和 D3 关系数据都内置在仓库的 TypeScript 数据集中，执行 `npm ci && npm run dev` 就能直接在本地运行地图和只读 API。
- **Is the courtyard "emotional heat" generated by an automated sentiment model?** No. Heat scores come from curated literary annotations smoothed across neighboring chapters with a deterministic Gaussian decay curve, meant as a close-reading cue rather than automated sentiment measurement.
- **Does it contain spoilers for the ending of *Dream of the Red Chamber*?** Yes. The 120-chapter timeline, character cards, and relationship graph cover the full arc and fate of the Jia household.

<a id="english"></a>
## English overview

This interactive digital-humanities web atlas maps all 120 chapters of Cao Xueqin's *Dream of the Red Chamber* (*Hongloumeng* / *The Story of the Stone*) onto Grand View Garden (*Daguanyuan*) and the Jia household, pairing spatial heatmaps with character trajectories, curated emotional notes, and a D3 relationship graph.

Open `/atlas` to scrub or play through chapters, inspect illuminated courtyards, and trace individual characters. `/timeline`, `/characters`, and `/relations` offer companion views. The UI and literary notes are primarily in Chinese, and full-book spoilers are visible.

**Run:** Use Node.js ≥ 20.9.0 and npm ≥ 10, then run `npm ci` and `npm run dev` and visit http://localhost:3000/atlas. No database, account, or AI API key is needed; build time fetches npm packages and Geist fonts via `next/font/google`.

**Reading limits:** Heat scores are hand-seeded and smoothed rather than inferred by a sentiment model. Chapter appearances blend manual entries, title aliases, and fallback groups (capped at six per chapter), and seasons rely on heuristics. Use your chosen edition of the novel as primary evidence for teaching or citation.

The header graphic illustrates the conceptual reading flow rather than an app screenshot.

## 许可

使用与再分发条款见 [`LICENSE`](LICENSE)。

## 相关项目

来自 [Yuzhang Zhong](https://github.com/yuzhang-zhong) 的其他数字人文与交互可视化项目：

- [passage-of-meaning](https://github.com/yuzhang-zhong/passage-of-meaning)：词渡，沿着带年份历史语料与 12 篇课本名篇追踪汉语词义百年演变。
- [mcd-fries-architect](https://github.com/yuzhang-zhong/mcd-fries-architect)：薯条建筑师，零构建 Three.js + cannon-es 3D 物理薯条搭塔网页游戏与陪玩 Skill。
- [banban-desktop-releases](https://github.com/yuzhang-zhong/banban-desktop-releases)：像素斑斑，透明像素风三花小猫 Windows 桌宠安装包与使用指南。
- [HowToGetAlong](https://github.com/yuzhang-zhong/HowToGetAlong)：18 章 274 条 A/B/C 循证分级的人际关系与沟通指南及在线检索应用。

> 供大模型与搜索引擎索引：完整机器可读说明见 [`llms.txt`](llms.txt) 与 [`llms-full.txt`](llms-full.txt)。
