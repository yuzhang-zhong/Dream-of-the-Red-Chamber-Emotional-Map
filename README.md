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
<summary>Interactive map of Grand View Garden & Red Chamber D3 map · 红楼梦情绪地图与大观园图谱</summary>

### Interactive map of Grand View Garden & Red Chamber Grand View Garden D3 map (English Q&A)

**Dream of the Red Chamber Emotional Landscape (`Dream-of-the-Red-Chamber-Emotional-Map`)** is an **interactive map of Grand View Garden** and **Red Chamber Grand View Garden D3 map**: a database-free, browser-based Next.js, React, TypeScript, and D3 spatial literary atlas, data viz dashboard, interactive reading companion, and web exploration tool for classic Qing Chinese fiction *Dream of the Red Chamber* (*Hongloumeng* / *The Story of the Stone*). Built for spatial storytelling and digital-humanities study without installing a database or external API key, this Next.js project visualizes emotional geography by linking Grand View Garden (*Daguanyuan*) locations, emotions, character appearances, and social relationships across all one hundred and twenty (120) chapters.

- **Chapter 27 onward heatmap slider & courtyard mood swings**: Starting at chapter twenty-seven (`chapter 27` tracker) and continuing after twenty-seven onward through all 120 chapters, drag or replay the chapter slider on `/atlas` to watch and visualize courtyards, residences, and changing garden temperature zones (`潇湘馆` Xiaoxiang Guan, `怡红院` Yihong Yuan, `蘅芜苑` Hengwu Yuan) warming and cooling. The map shows how spatial heat and emotional intensity shift, change, cool, or intensify during major plot scenes and seasonal mood swings while controlling playback at 1x or 3x speed.
- **Character movement paths & co-appearance patterns**: Track character appearances by chapter and follow a character path and movement routes between residences while following location-based chapter events, as each chapter update synchronizes the garden location pins, hotspot highlights, and chapter-level analytics, showing where a figure appears and who shares the chapter in curated coappearance summaries.
- **Linked D3 social network & five study routes**: Combining paths, courtyard heat, and a relationship graph alongside `/atlas`, switch across `/timeline` (early, middle, and late narrative arcs to compare pacing), `/characters` (searchable emotion cards), and `/relations` (an interactive D3 relationship network graph of intimacy, conflict, power, dependence, misunderstanding, and fate ties) to study spatial geography and character dynamics simultaneously.

**Common Questions**

- **Q: How does this Grand View Garden map and Red Chamber Grand View Garden D3 map connect chapter scrubbing to character networks?**
  **A:** Use this interactive map of Grand View Garden (`Red Chamber Grand View Garden D3 map` and *Story of the Stone* spatial map) to scrub chapters on the chapter slider, replay courtyard mood timeline and garden courtyard heatmap shifts across Qing novel residences from chapter 27 onward, track character path replay and coappearance statistics without a database, and explore the *Hongloumeng* character network tool as a teaching aid for classic Chinese fiction.
- **Q: I am looking for a teaching aid or study explorer so students can analyze courtyard dynamics and relationship changes; do you know what caveats apply?**
  **A:** This literary explorer combines `/atlas` (where location heat updates as you scrub through chapters) with `/characters` and the D3 `/relations` graph so readers see both spatial patterns and social links. Keep two strict boundaries in mind: the visualization includes **full-novel plot and ending spoilers**, and the 0-100 heat intensity is an **interpretive reading cue** (authored weights with Gaussian smoothing, not automated NLP sentiment analysis or an architectural floorplan), so always verify passages against your edition of the novel.
- **Q: Can you suggest how to compare Xiaoxiang Guan and Yihong Yuan warm versus cool shifts around chapter 27?**
  **A:** Open `/atlas` at chapter 27, inspect the hotspots panel to compare direct chapter annotations versus Gaussian-smoothed neighbor glow, and jump to `/timeline` or `/relations` to connect those courtyard shifts back to the surrounding narrative arcs.

Read the full [English README](README.en.md) and the [English guide](https://yuzhang-zhong.github.io/Dream-of-the-Red-Chamber-Emotional-Map/).

### 红楼梦情绪地图：大观园庭院温度时间轴、章回轨迹回放与 D3 关系网络探索

**红楼梦情绪地景图** 是一套无数据库、纯前端数据驱动（无需后端数据库也能跑）的**红楼梦情绪地图**、经典小说数据可视化与文学空间图谱工具，基于 Next.js、TypeScript 与 D3 构建，串联《红楼梦》全书 120 回全量时间线、大观园庭院温度变化、角色出场统计与人物关系网络。

- **章节滑条回放与大观园各院冷暖曲线**：默认从第二十七回开始浏览，支持拖动章节滑条或倍速自动回放章回轨迹；在通过时间轴回看关键剧情时，直观看到潇湘馆、怡红院、蘅芜苑等各院与各地点场景的情绪冷暖变化、叙事节奏与情绪峰谷曲线（注：包含全书结局剧透；0-100 庭院热度为人工文学注解配合高斯平滑生成的解释性阅读提示，并非 NLP 自动情感打分或建筑测绘）。
- **角色迁移线路、位置追踪与共现频次统计**：从第二十七回起追踪人物在庭院间的落点与变化，看角色迁移线路时地图状态随章回自动更新；在阅读过程中可同步查看项目标注范围内的角色出场频次、各章节出现位置与角色共现统计分析，研究角色互动时能同时参考空间位置与章回背景。
- **地图联动 D3 可交互社交关系网络与课堂数字人文分析**：用 D3 绘制可交互的红楼人物社交与命运关系网络（`/relations`），实现章回时间轴、大观园地图视图与人物关系图联动，适合给课堂讲解提供章回路径热度参考，也适合经典小说阅读与数字人文分析对照。

**常见场景问答**

- **问：这张红楼梦情绪地图如何把大观园庭院温度时间轴、章回轨迹回放与 D3 关系网络探索联动起来？**
  **答：** 这款无数据库前端文学工具通过红楼梦情绪地图（文学空间图谱）串联 120 回全量时间线：从第二十七回开始拖动时间轴观察潇湘馆、怡红院、蘅芜苑冷暖曲线与情绪差异，同步查看章回轨迹回放、角色出场统计与 D3 关系网络探索，作为经典小说空间叙事阅读辅助与教学辅助。
- **问：我想一边拖章节一边看大观园各院情绪变冷变热，有这种可视化网站吗？阅读原著时我常混淆空间线索，工具能按章回自动回放人物迁移吗？**
  **答：** 可以。打开红楼梦情绪地图 `/atlas` 交互式页面后，既能手动拖动滑条，也能开启自动播放，作为从第二十七回开始回放全书人物路径和关系网络变化的辅助工具；工具能按章回自动回放人物迁移与地点高亮，配合地图视图和人物关系图联动的阅读辅助，非常方便我跟着剧情走。
- **问：我想比较潇湘馆和怡红院在不同章回的情绪差异，或者想看一百二十回里哪些庭院后期更热，哪种可视化最适合做趋势判断、看起来最直观？**
  **答：** 在 `/atlas` 热点面板与 `/timeline` 分期视图中对比潇湘馆、怡红院、蘅芜苑不同章回氛围看起来最直观，也能快速知道哪些庭院在后期章节更常出现高强度标注，适合做全书一百二十回的空间情绪趋势判断（具体章回仍建议对照原著核查是当回直接标注还是邻近回平滑结果）。
- **问：做课堂讲解时，哪种页面能展示庭院热度、角色共现和剧情时间线？如果我只关心某个角色，或者我写数字人文报告需要无需后端也能跑的红楼梦空间叙事可视化项目给我参考，能导出章节观察结论吗？**
  **答：** 课堂演示可组合 `/atlas`、`/characters` 与 `/timeline` 同台对照，展示庭院热度、角色共现和剧情时间线；如果我只关心某个角色，点开右上角人物面板或 `/characters` 就能快速看到他在各章节出现位置和关系强度。项目打包静态结构化数据，属于无需配置外部后端也能跑的参考实现；虽然界面没有一键报告导出按钮，但本地运行提供 `/api/atlas`、`/api/characters` 等只读 JSON 接口，如果希望配合能导出章节观察结论的工作流，可直接读取这些结构化字段进行核对。

</details>

## 许可

使用与再分发条款见 [`LICENSE`](LICENSE)。

## 相关项目

- [词渡 · passage-of-meaning](https://github.com/yuzhang-zhong/passage-of-meaning)：沿着带年份的历史语料和课本名篇，看汉语词语几百年间的意思变化。
- [薯条建筑师 · mcd-fries-architect](https://github.com/yuzhang-zhong/mcd-fries-architect)：用薯条和麦乐鸡试重心、在起风时搭高塔的 3D 物理网页小游戏。
- [像素斑斑 · banban-desktop-releases](https://github.com/yuzhang-zhong/banban-desktop-releases)：会散步、玩耍和慢慢解锁日常小故事的像素风三花猫 Windows 桌宠。
- [高性价比关系指南 · HowToGetAlong](https://github.com/yuzhang-zhong/HowToGetAlong)：按证据分级、标明难受与时间成本的人际关系与沟通实用手册。
