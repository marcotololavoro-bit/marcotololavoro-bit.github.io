# Commonplace

Marco's public notebook: essays, notes and company analyses. Built with [Astro](https://astro.build), hosted for free on GitHub Pages, edited with [Pages CMS](https://pagescms.org).

## Where things live

| What | File |
| --- | --- |
| Name, links, newsletter, Ko-fi, analytics | `src/site.config.ts` |
| Articles | `src/content/writing/*.md` |
| Topics in the index | `src/data/topics.ts` |
| Now and About pages | `src/content/pages/` |
| Books | `src/data/library.yml` |
| CV block on About | `src/data/cv.ts` |
| Colours and type | `src/styles/global.css` |

## Writing an article

Create a file in `src/content/writing/`, e.g. `why-data-centers.md`:

```md
---
title: Who gets paid when AI needs more data centers
description: One sentence that makes someone want to read it.
date: 2026-12-05
kind: analysis        # essay | note | analysis
topics: [company-analysis, technology]
draft: false
---

Your text in Markdown. Footnotes work like this.[^1]

[^1]: Source: annual report 2025, p. 12.
```

The file name becomes the URL: `/writing/why-data-centers/`.

## Run it locally (optional)

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # outputs to dist/
```
