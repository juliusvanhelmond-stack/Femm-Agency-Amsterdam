# FEMM Agency: redesign-demo

Onafhankelijke redesign-demo door JUNE Studio voor FEMM Agency, creatief full-service evenementenbureau in Amsterdam.
Niet de officiële website (femmagency.nl). De demo is `noindex`, heeft geen tracking en verstuurt geen gegevens.

```bash
npm install
npm run dev                         # http://localhost:5174
npm run build && npm run preview    # http://localhost:4174
```

- Richting, bronnen, beeldrechten, caserollen, tests en beperkingen: **[DEMO_NOTES.md](./DEMO_NOTES.md)**
- Content: `src/content/` · design tokens: `src/styles/index.css`
- Beelden en showreel opnieuw bouwen: `python3 scripts/build-media.py` (originelen in `media-src/`, zie `credits.json`)
- 21st.dev-componenten: `src/components/ui/zoom-parallax.tsx` en `src/components/ui/tilt-stack-scroll.tsx` (zie DEMO_NOTES)
- QA: `qa/shoot.cjs`, `qa/interact.cjs`, `qa/perf.cjs`; screenshots in `qa/screenshots/`
