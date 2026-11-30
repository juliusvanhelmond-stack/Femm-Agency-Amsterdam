# FEMM Agency: redesign-demo

Onafhankelijke redesign-demo door JUNE Studio voor FEMM Agency, creatief evenementenbureau uit Amsterdam. Concept: **Alles komt samen**. Jij bent erbij, FEMM houdt de regie.
Niet de officiële website (femmagency.nl). De demo is `noindex`, heeft geen tracking en verstuurt geen gegevens.

```bash
npm install
npm run dev                         # http://localhost:5174
npm run build && npm run preview    # http://localhost:4174
```

- Richting, bronnen, beeldrechten, caserollen, tests en beperkingen: **[DEMO_NOTES.md](./DEMO_NOTES.md)**
- Content: `src/content/` · design tokens: `src/styles/index.css`
- Beelden en showreel opnieuw bouwen: `python3 scripts/build-media.py` (originelen in `media-src/`, zie `credits.json`)
- QA (met `npm run preview` actief): `node qa/shoot.cjs <map>`, `node qa/interact.cjs`, `node qa/regie.cjs 1440 / <bestand.png>`, `node qa/perf.cjs`
