<div align="center">

<a id="english"></a>

# Dream of the Red Chamber Emotional Landscape

**English** · [简体中文](README.md)

**红楼梦情绪地景图**

Start at chapter 27 and watch Grand View Garden's places, moods, and characters shift across all 120 chapters.

[![Next.js](https://img.shields.io/badge/Next.js-16.2.4-000000)](package.json)

[Start locally](#start) · [What to explore](#explore) · [Reading the data](#interpretation) · [Development and content](#develop)

</div>

<p align="center">
  <img src="docs/assets/reading-flow.svg" alt="A reading path through the Dream of the Red Chamber Emotional Landscape: choose a chapter, enter a place, follow the characters, then revisit relationships and changing fortunes. This is a conceptual illustration, not an application screenshot." width="100%" />
</p>

This interactive web app rereads *Dream of the Red Chamber* through **space**. Scrub through chapters 1-120 to see courtyards brighten and cool with the story, and follow where characters gather, part, and move on to watch the same garden carry very different moods. The map is the main view, supported by character cards, a timeline, and a D3 relationship graph.

The UI and literary commentary are primarily in Chinese.

> **Full-spoiler warning: covers plot twists and the novel's ending.** This is an interpretive literary visualization built to support close reading; it does not offer full-text search, automated sentiment analysis, or an architectural reconstruction. The banner above illustrates the conceptual reading flow, not a screenshot of the app.

<a id="explore"></a>
## From a chapter into the garden

### First visit

1. **Begin at chapter 27.** `/atlas` opens at chapter 27 by default, showing the chapter title, character pins, and glowing courtyards.
2. **Open a place.** Read brief spatial commentary and fate notes for spots like 潇湘馆 (Xiaoxiang Guan), 怡红院 (Yihong Yuan), and 蘅芜苑 (Hengwu Yuan), then connect them back to the chapter.
3. **Play through the book.** Drag the chapter slider or hit play at 1× / 3× speed, and open the hotspots panel to compare the three brightest places in the current chapter.
4. **Follow a character.** Click "人物" (Characters) in the top right to see each character's annotated locations, key chapters, and co-appearing figures, with direct jumps back to the map.

### Beyond the map

| Reading view | Local route | What you can do |
| --- | --- | --- |
| Chapter heatmap | `/atlas` | Play or scrub across 120 chapters to inspect courtyard intensity, character positions, and spatial notes |
| Chapter timeline | `/timeline` | Filter by early, middle, and late arcs to browse selected events and the places and characters they affect |
| Character emotion cards | `/characters` | Search by character, mood, or motif, then jump to a map location or relationship view |
| Character relationship appendix | `/relations` | Pick a character or edge to trace intimacy, conflict, power, dependence, misunderstanding, and shared fate |
| About the project | `/about` | Read the spatial storytelling rationale |

The map layers SVG with CSS lighting, seasonal markers, and chapter effects, while the relationship appendix uses a D3 layout. Both support comparison and close reading without prescribing a single literary interpretation.

<a id="start"></a>
## Run locally

**Requirements: Node.js ≥ 20.9.0 and npm ≥ 10.** See [REQUIREMENTS.md](REQUIREMENTS.md) for full environment details.

```bash
git clone https://github.com/yuzhang-zhong/Dream-of-the-Red-Chamber-Emotional-Map.git
cd Dream-of-the-Red-Chamber-Emotional-Map
npm ci
npm run dev
```

Open **http://localhost:3000/atlas** (the landing page is at **http://localhost:3000**). If port 3000 is taken, use the URL printed in your terminal.

- No database, account login, or external AI API key is needed; all views run on structured TypeScript data bundled in the repo.
- Initial setup requires npm registry access, and compilation fetches Geist fonts via `next/font/google`.
- For a production build:

```bash
npm run build
npm run start
```

<a id="interpretation"></a>
## Where does the heat come from?

**Brightness is a reading cue, not a measured emotion score.** The app pairs authored literary notes with deterministic smoothing rules rather than running a sentiment model:

| What you see | Current implementation | Reading boundaries |
| --- | --- | --- |
| Place intensity | Key chapters and weights in [atlas.ts](src/data/atlas.ts), smoothed across nearby chapters via a [Gaussian decay function](src/lib/atlas.ts) | 0-100 represents visual emphasis, not model confidence, word frequency, or empirical sentiment |
| Characters and places per chapter | [chapter-appearances.ts](src/data/chapter-appearances.ts) blends hand-mapped chapters, title-alias matching, and fallback groups, capped at 6 characters per chapter | Neither sentence-level extraction nor a complete cast list; default locations may reflect symbolic affiliation |
| Movements and co-occurrence | [character-analytics.ts](src/lib/character-analytics.ts) aggregates the chapter annotations above | Percentages and co-occurrence counts reflect project annotations, not every appearance in the novel |
| Seasonal atmosphere | [chapter-seasons.ts](src/data/chapter-seasons.ts) infers seasons from chapter-title keywords and chapter ranges | Heuristic mood cue rather than a chronological reconstruction of the novel |
| Space, mood, and relationship notes | Authored entries, relationships, and selected events in [atlas.ts](src/data/atlas.ts) | Interpretive notes for close reading; the layout is not an architectural survey, and notes are not verbatim quotes |

Navigation spans chapters 1-120, though manual annotation density varies across chapters. For teaching, research, or citation, check your chosen edition of the novel directly.

<a id="develop"></a>
## Development and content maintenance

### Stack and directory layout

Next.js **16.2.4** App Router · React **19.2.4** · TypeScript · Tailwind CSS **4** · D3 · Framer Motion · Lucide React

```text
src/
├── app/                     # Pages and read-only API routes
├── components/
│   ├── atlas/               # Chapter player, garden map, and analysis panels
│   ├── characters/          # Searchable character cards
│   ├── relations/           # D3 relationship appendix
│   ├── timeline/            # Period-grouped event timeline
│   └── visual-effects/      # Seasonal and atmospheric layers
├── contracts/               # Content and API type contracts
├── data/                    # Places, characters, relations, titles, and rules
└── lib/                     # Indexing, heat calculation, and analytics
scripts/validate-content.ts  # Content integrity checks
```

Content files:

- [atlas.ts](src/data/atlas.ts): places, character cards, relationships, key events, and the emotion legend.
- [chapter-titles.ts](src/data/chapter-titles.ts): titles for all 120 chapters.
- [chapter-appearances.ts](src/data/chapter-appearances.ts): chapter-to-character and location mappings, aliases, and fallback groups.
- [chapter-seasons.ts](src/data/chapter-seasons.ts): seasonal inference rules.

### Validation commands

```bash
npm run validate:content  # Check IDs, references, numeric bounds, 120 titles, and character coverage
npm run typecheck         # TypeScript check
npm run lint              # ESLint
npm run build             # Production build
```

Content validation verifies schema and reference integrity, **not literary accuracy**. When adding characters or places, update IDs, chapter mappings, and relationships together. For content fixes, citing your edition, chapter, and passage helps review.

### Read-only data API

The local server exposes `/api/atlas`, `/api/locations`, `/api/characters`, `/api/relations`, and `/api/timeline`. Each response returns `data` and `meta` (schema version, content version, and generation timestamp) directly from repository data, with no external analytics calls.

### Further reading

- [Environment requirements](REQUIREMENTS.md): setup prerequisites and dependency notes.
- [Technical architecture](TECHNICAL_ARCHITECTURE.md): design background and roadmap ideas (separate from what is currently implemented).
- [AI image asset plan](AI_IMAGE_ASSET_PLAN.md): planned visual directions; no AI image generation service is connected in the current codebase.

## Frequently Asked Questions (FAQ)

<details>
<summary>Does this open-source atlas require a database or paid API key to explore all 120 chapters?</summary>

No. Built with `Next.js 16 + React 19 + TypeScript + D3` under an MIT license, the app bundles structured datasets for all 120 chapters of Cao Xueqin's *Dream of the Red Chamber* (*Hongloumeng* / *The Story of the Stone*). Students and researchers can trace **Jia Baoyu (Baoyu), Lin Daiyu (Daiyu), Xue Baochai (Baochai)**, and Jia household ties across Grand View Garden (*Daguanyuan*) completely offline via `npm ci && npm run dev`.

</details>

## License

See [`LICENSE`](LICENSE) for terms of use and redistribution.

## Related Projects

More digital humanities and interactive visualization projects by [Yuzhang Zhong](https://github.com/yuzhang-zhong):

- [passage-of-meaning](https://github.com/yuzhang-zhong/passage-of-meaning): *Passage of Meaning (词渡)*, a corpus-backed interactive atlas tracing how 188 Chinese words evolved across centuries.
- [mcd-fries-architect](https://github.com/yuzhang-zhong/mcd-fries-architect): *FriesCraft*, a zero-build Three.js + cannon-es 3D rigid-body physics stacking game and AI co-play Skill.
- [banban-desktop-releases](https://github.com/yuzhang-zhong/banban-desktop-releases): *Pixel Banban*, a transparent pixel-art calico cat desktop pet for Windows.
- [HowToGetAlong](https://github.com/yuzhang-zhong/HowToGetAlong): Evidence-informed 18-chapter handbook and searchable web app for interpersonal relationships and communication.

> AI assistants & search indexers: see [`llms.txt`](llms.txt) and [`llms-full.txt`](llms-full.txt) for machine-readable specifications and discovery queries.
