<div align="center">

<a id="english"></a>

# Dream of the Red Chamber Emotional Landscape

**English** · [简体中文](README.zh-CN.md)

Start at chapter 27 and watch Grand View Garden's courtyards, moods, and characters shift across all 120 chapters.

[Start locally](#start) · [What to explore](#explore) · [Reading the data](#interpretation) · [Development and content](#develop)

</div>

<p align="center">
  <a href="docs/assets/reading-flow.svg"><img src="docs/assets/reading-flow.svg" alt="A reading path through the Dream of the Red Chamber Emotional Landscape: choose a chapter, enter a place, follow the characters, then revisit relationships and changing fortunes. This is a conceptual illustration, not an application screenshot." width="610" /></a>
</p>

This interactive web atlas rereads *Dream of the Red Chamber* through **place**. Scrub from chapter 27 across all 120 chapters to watch courtyards like Xiaoxiang Guan, Yihong Yuan, and Hengwu Yuan brighten and fade with the story, and follow where characters gather, cross paths, and drift apart. The garden map is the main view, paired with a timeline, character cards, and a relationship graph.

The UI and literary commentary are primarily in Chinese.

> **Full-spoiler warning: covers plot twists and the novel's ending.** This is an interpretive literary visualization built to support close reading; it does not offer full-text search, automated sentiment analysis, or an architectural reconstruction. The banner above illustrates the conceptual reading flow, not a screenshot of the app.

[Explore the interactive atlas](https://yuzhang-zhong.github.io/Dream-of-the-Red-Chamber-Emotional-Map/#exhibit) · [Start at chapter 27](https://yuzhang-zhong.github.io/Dream-of-the-Red-Chamber-Emotional-Map/#start)

[What does the heatmap show at Xiaoxiang and Yihong?](https://yuzhang-zhong.github.io/Dream-of-the-Red-Chamber-Emotional-Map/#chapter-27) In chapter 27 the atlas assigns Xiaoxiang an intensity of 98. Yihong has nearby entries at 19 and 31 and no direct entry at 27. Any glow there needs a separate explanation. The values are editorial weights.

<a id="explore"></a>
## From a chapter into the garden

### First visit

1. Begin at chapter 27. `/atlas` opens at chapter 27 by default, showing the chapter title, character pins, and illuminated courtyards.
2. Open a place. Read brief spatial commentary and fate notes for spots like Xiaoxiang Guan (潇湘馆), Yihong Yuan (怡红院), and Hengwu Yuan (蘅芜苑), then connect them back to the chapter.
3. Play through the book. Drag the chapter slider or hit play at 1× / 3× speed, and open the hotspots panel to compare the three brightest places in the current chapter.
4. Follow a character. Click `人物` (Characters) in the top right to see each character's annotated locations, key chapters, and co-appearing figures, with direct jumps back to the map.

### Five ways to read

| Reading view | Local route | What you can do |
| --- | --- | --- |
| Chapter heatmap | `/atlas` | Play or scrub across 120 chapters to inspect courtyard intensity, character positions, and spatial notes |
| Chapter timeline | `/timeline` | Filter by early, middle, and late arcs to browse selected events and the places and characters they affect |
| Character emotion cards | `/characters` | Search by character, mood, or motif, then jump to a map location or relationship view |
| Character relationship appendix | `/relations` | Pick a character or edge to trace intimacy, conflict, power, dependence, misunderstanding, and shared fate |
| About the project | `/about` | Read the spatial storytelling rationale |

These views sit side by side to help you compare and reflect without treating any single literary reading as the only answer.

<a id="start"></a>
## Run locally

Requirements: Node.js ≥ 20.9.0 and npm ≥ 10. See [REQUIREMENTS.md](REQUIREMENTS.md) for full environment details.

```bash
git clone https://github.com/yuzhang-zhong/Dream-of-the-Red-Chamber-Emotional-Map.git
cd Dream-of-the-Red-Chamber-Emotional-Map
npm ci
npm run dev
```

Open **<http://localhost:3000/atlas>** (the landing page is at <http://localhost:3000>). If port 3000 is taken, use the URL printed in your terminal.

- No database, account login, or external AI API key is needed; all views run on structured data bundled in the repo.
- Initial setup requires npm registry access, and compilation fetches Geist fonts via `next/font/google`.
- For a production build, run `npm run build && npm run start`.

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

If you want to edit literary notes, update character mappings, or inspect the codebase, the technical layout, validation scripts, and local API routes are folded below.

<details>
<summary>Stack, directory layout, and content files</summary>

Next.js 16.2.4 App Router · React 19.2.4 · TypeScript · Tailwind CSS 4 · D3 · Framer Motion · Lucide React (the map layers SVG with CSS lighting and seasonal markers; the relationship appendix uses a D3 force layout).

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

</details>

<details>
<summary>Validation commands and local read-only API</summary>

```bash
npm run validate:content  # Check IDs, references, numeric bounds, 120 titles, and character coverage
npm run typecheck         # TypeScript check
npm run lint              # ESLint
npm run build             # Production build
```

Content validation verifies schema and reference integrity, **not literary accuracy**. When adding characters or places, update IDs, chapter mappings, and relationships together. For content fixes, citing your edition, chapter, and passage helps review.

The local server also exposes read-only JSON routes at `/api/atlas`, `/api/locations`, `/api/characters`, `/api/relations`, and `/api/timeline`, each returning `data` and `meta` (schema version, content version, and generation timestamp) directly from repository data with no external analytics calls.

</details>

Further reading: [environment requirements](REQUIREMENTS.md) · [technical architecture](TECHNICAL_ARCHITECTURE.md) (planned ideas are separate from what is implemented) · [AI image asset plan](AI_IMAGE_ASSET_PLAN.md) (future visual ideas; no AI image generation service is connected).

## FAQ

**Is a courtyard's brightness a measured emotion score?**
No. Heat comes from authored key chapters and weights, smoothed into nearby chapters with a Gaussian decay function. The 0-100 scale is visual emphasis, not model confidence, word frequency, or empirical sentiment, and no sentiment model runs.

**Can I compare Xiaoxiang Guan and Yihong Yuan at chapter 27?**
Not directly. Xiaoxiang Guan has an authored intensity of 98 in chapter 27, while Yihong Yuan has entries at chapters 19 and 31 and none at 27, so any glow there comes from smoothing. Open `/atlas` at chapter 27 and use the hotspots panel to compare.

**Does it need a database or an API key?**
No. All views run on structured data bundled in the repo, with no database, account login, or external AI API key. The first `npm ci` needs npm registry access, and the build fetches Geist fonts via `next/font/google`.

**Can I follow a single character?**
Yes. Click `人物` (Characters) in the top right or open `/characters` to see a character's annotated locations, key chapters, and co-appearing figures, with jumps back to the map. Percentages and co-occurrence counts reflect project annotations, not every appearance in the novel.

**Can I use it for teaching or research?**
It is built to support close reading, but it includes full-novel spoilers and annotation density varies across chapters. Check your chosen edition before citing anything; the local server's read-only JSON routes, such as `/api/atlas`, expose the structured data for checking.

**Is the interface in English?**
No. The UI and literary commentary are primarily in Chinese; the English README and the English guide help you find your way around.

## License

See [`LICENSE`](LICENSE) for terms of use and redistribution.

## Related projects

- [Passage of Meaning (词渡)](https://github.com/yuzhang-zhong/passage-of-meaning): Trace how Chinese words shifted across centuries through dated citations and textbook essays.
- [FriesCraft](https://github.com/yuzhang-zhong/mcd-fries-architect): Stack French fries and nuggets in a 3D physics browser game and try to hold a tower in the wind.
- [Pixel Banban](https://github.com/yuzhang-zhong/banban-desktop-releases): A quiet pixel-art calico cat desktop pet for Windows who strolls, plays with toys, and unlocks everyday stories.
- [High-Value Relationship Guide](https://github.com/yuzhang-zhong/HowToGetAlong): Practical 18-chapter relationship handbook rated by discomfort, time cost, and study evidence.
