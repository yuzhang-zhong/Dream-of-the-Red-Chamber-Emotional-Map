<div align="center">

# 红楼梦情绪地景图

**简体中文** · [English](README.en.md)

从第 27 回出发，沿着 120 回的兴衰，看大观园与贾府的情绪流转、人物行踪与彼此牵连。

[开始体验](#start) · [能探索什么](#explore) · [数据如何解释](#interpretation) · [开发与内容维护](#develop)

</div>

<p align="center">
  <a href="docs/assets/reading-flow.svg"><img src="docs/assets/reading-flow.svg" alt="红楼梦情绪地景图阅读路径：选一回书，进入地点，循人物去向，回看关系与兴衰。这是概念示意图，不是应用截图。" width="610" /></a>
</p>

这个项目试图用**空间**来重读《红楼梦》。从第 27 回起步，拖动覆盖全书 120回的进度条，你会在这张大观园互动地图上看到潇湘馆、怡红院、蘅芜苑等院落的情绪热力随着情节明暗流转；跟着人物行踪的聚散与去向，同一座园子在前后章节里承载着截然不同的悲欢。园林互动地图是主界面，时间线、人物情绪卡和 D3 人物关系图则放在一旁辅助对照。

> **阅读提示：包含全书情节与结局剧透。** 这是一份解释性的文学可视化项目，用于辅助细读，不提供原著全文检索、自动情感分析或建筑考古复原。上方配图展示概念阅读路径，并非运行截图。

[沿着《红楼梦》120 回，大观园的情绪如何变化？](https://yuzhang-zhong.github.io/Dream-of-the-Red-Chamber-Emotional-Map/zh/)

[第 27 回潇湘馆和怡红院能直接比亮度吗？](https://yuzhang-zhong.github.io/Dream-of-the-Red-Chamber-Emotional-Map/zh/#chapter-27) 潇湘馆在第 27 回有强度 98 的人工标注。怡红院相邻记录在第 19、31 回，第 27 回没有直接记录。看到光晕时还要查平滑规则，不能当成事件次数。

<a id="explore"></a>
## 从一回书，走进一座园

### 第一次打开，可以这样读

1. 从第 27 回出发。`/atlas` 默认停在第 27 回，先看当回标题、人物落点与高亮院落。
2. 点开一个地点。读潇湘馆、怡红院、蘅芜苑等空间的简短解读与命运注脚，再回到章节上下文对照。
3. 让章节流动起来。拖动回目条，或者使用播放、暂停和 1× / 3× 倍速；打开热点面板可以对比当前最亮的三个地点。
4. 切到人物视角。点右上角「人物」，查看主要人物的标注地点分布、关键回目与同回共现人物，点击就能跳回对应院落或章节。

### 五个阅读视角

| 阅读入口 | 本地路径 | 可以做什么 |
| --- | --- | --- |
| 章节热力 | `/atlas` | 播放或拖动 120 回，查看地点热度、人物落点与空间注解 |
| 章节时间线 | `/timeline` | 按前期、中期、后期切换，浏览精选事件及受影响的地点与人物 |
| 人物情绪身份卡 | `/characters` | 按人物、情绪或象征物检索，跳转地图坐标或人物关系 |
| 人物关系附录 | `/relations` | 点选人物或连线，查看亲密、冲突、权力、依赖、误解与命运绑定 |
| 项目说明 | `/about` | 阅读项目的空间叙事设计思路 |

这些视图放在一起方便你对照和思考，并不把某一种文学解读当成唯一标准答案。

<a id="start"></a>
## 本地开始

环境要求：Node.js ≥ 20.9.0、npm ≥ 10，完整清单见 [REQUIREMENTS.md](REQUIREMENTS.md)。

```bash
git clone https://github.com/yuzhang-zhong/Dream-of-the-Red-Chamber-Emotional-Map.git
cd Dream-of-the-Red-Chamber-Emotional-Map
npm ci
npm run dev
```

打开 **<http://localhost:3000/atlas>**（首页在 <http://localhost:3000>）。如果终端提示端口已被占用，访问它实际输出的地址即可。

- 无需数据库、账号系统或任何外部 AI API key，所有数据都打包在仓库内，没有在线模型推理步骤。
- 首次安装需要联网下载 npm 依赖；构建时也会通过 `next/font/google` 获取 Geist 字体。
- 生产环境请先构建再启动：`npm run build && npm run start`。

<a id="interpretation"></a>
## 热度从哪里来？

**院落「变亮」是一种阅读提示，不是客观情绪测量值。** 当前版本把人工编写的文学注解和确定性平滑规则组合进视图，并没有运行情感分析模型：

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

如果你打算修改文学注解、增补人物地点或查阅项目实现，下面收起了目录结构、校验命令和本地数据接口。

<details>
<summary>技术栈、目录结构与内容文件</summary>

Next.js 16.2.4 App Router · React 19.2.4 · TypeScript · Tailwind CSS 4 · D3 · Framer Motion · Lucide React（地图由 SVG 叠加 CSS 光影和季节效果构成，关系附录使用 D3 力导向布局）。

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

</details>

<details>
<summary>校验命令与本地只读 API</summary>

```bash
npm run validate:content  # 校验 ID、引用、数值范围、120 回标题与人物标注覆盖
npm run typecheck         # TypeScript 类型检查
npm run lint              # ESLint
npm run build             # 生产构建
```

内容校验负责检查数据结构与引用一致性，**不检验文学解读或情节考据**。增删人物或地点时，请同步检查 ID 引用、章节映射和关系连线；提 PR 修正内容时，附上所用版本、回目和原文依据会更方便复核。

本地服务同时提供只读数据接口 `/api/atlas`、`/api/locations`、`/api/characters`、`/api/relations` 和 `/api/timeline`，返回 `data` 与 `meta`（含 schema 版本、内容版本和生成时间），直接读取仓库数据，不连接外部分析服务。

</details>

进一步阅读：[环境要求](REQUIREMENTS.md) · [技术架构文档](TECHNICAL_ARCHITECTURE.md)（规划项请与当前源码区分阅读） · [AI 图像资产计划](AI_IMAGE_ASSET_PLAN.md)（后续视觉构想，当前版本未接入 AI 生图服务）。

<details>
<summary>English overview & common scenarios</summary>

**Dream of the Red Chamber Emotional Landscape** is a database-free Next.js and D3 spatial literary atlas and interactive map of Grand View Garden (*Daguanyuan*) across all 120 chapters of *Dream of the Red Chamber* (*Hongloumeng* / *The Story of the Stone*).

- **Courtyard emotional heatmap & trajectories**: Scrub through 120 chapters on `/atlas` to follow the courtyard emotional heatmap (`潇湘馆` Xiaoxiang Guan, `怡红院` Yihong Yuan, `蘅芜苑` Hengwu Yuan), seasonal mood shifts, and annotated character movements.
- **Character cards & D3 relationship graph**: Pair the garden map with `/timeline`, searchable character cards on `/characters`, and the D3 relationship graph on `/relations` without needing a database or external API key.

Read the full [English README](README.en.md) and the [English guide](https://yuzhang-zhong.github.io/Dream-of-the-Red-Chamber-Emotional-Map/).

</details>

## 许可

使用与再分发条款见 [`LICENSE`](LICENSE)。

## 相关项目

- [词渡 · passage-of-meaning](https://github.com/yuzhang-zhong/passage-of-meaning)：沿着带年份的历史语料和课本名篇，看汉语词语几百年间的意思变化。
- [薯条建筑师 · mcd-fries-architect](https://github.com/yuzhang-zhong/mcd-fries-architect)：用薯条和麦乐鸡试重心、在起风时搭高塔的 3D 物理网页小游戏。
- [像素斑斑 · banban-desktop-releases](https://github.com/yuzhang-zhong/banban-desktop-releases)：会散步、玩耍和慢慢解锁日常小故事的像素风三花猫 Windows 桌宠。
- [高性价比关系指南 · HowToGetAlong](https://github.com/yuzhang-zhong/HowToGetAlong)：按证据分级、标明难受与时间成本的人际关系与沟通实用手册。
