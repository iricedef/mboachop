# MboaChop Web — Unit 1 project

The project students build in RIA 305 Unit 1 (*The Web Platform and RIA
Architecture*): one vendor menu (Chez Maman Suzanne, from the course seed)
delivered three ways — a hand-written HTML page (MPA), a client-rendered page
(SPA) and a server-rendered string (SSR) — plus event-loop and
critical-rendering-path experiments, all checked by Vitest.

```sh
npm install        # once
npm run dev        # http://localhost:5173/ (SPA) and /menu.html (MPA)
npm test           # every checkpoint; npm test -- step07 runs one step
npm run ssr        # print the server-rendered page
npm run build      # type-check, then production build in dist/
```

| Folder | What it holds |
|---|---|
| `public/` | `menu.html` and `menu.css` (served as they are), `data/chez-maman-suzanne.json` |
| `src/lib/` | data types, FCFA formatter, menu loader, critical-path analyser, request log |
| `src/menu/` | the two renderers: DOM (`render-dom.ts`) and HTML string (`render-html.ts`) |
| `src/lab/` | event-loop and long-task experiments |
| `src/checkpoints/` | one test file per workbook step (`stepNN-*.test.ts`) |
| `scripts/ssr.ts` | the server-side rendering script (`npm run ssr`) |
| `steps/` | the earlier version of a file a later step rewrites, and `manifest.json` (which step adds which file) |
| `exercises/exNN/` | lecturer copy: the solution of each "Try it" exercise and its acceptance test, laid out as files to copy over the project |
| `pitfalls/` | the wrong versions quoted in the pitfall boxes and the debugging corner (each makes a named test or command fail) |
