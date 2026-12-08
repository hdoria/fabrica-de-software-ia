# Fábrica de software com IA

Brazilian Portuguese translation and adaptation of
[AI Software Factory: a free course from zero](https://ai-software-factory.fullist.dev) by
[@0xCodila](https://x.com/0xCodila). Ten steps, from a first coding agent to a small software
factory where agents pick tasks, write code, test, review and merge with guardrails.

Live: https://hdoria.github.io/fabrica-de-software-ia

## What is here

- `content/pt/`: the translated course, split in six parts. The site and `/coding.md` are built from it.
- `content/pt/page-strings.md`: text that only exists on the page (diagram captions, glossary).
- `source/en/`: the English original these files were translated from, kept for diffing.
- `src/diagrams/`: the hand-drawn diagrams. [Rough.js](https://roughjs.com) runs at build time, so
  every diagram ships as static SVG.
- `public/setup.sh`, `public/setup.ps1`, `public/kit/`: the one-command project setup from the
  original course, pointing at this site.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321/fabrica-de-software-ia
npm run build    # static site in dist/
```

Pushing to `main` deploys to GitHub Pages through `.github/workflows/pages.yml`.

## Credit

Course content, structure and diagram ideas come from the original by @0xCodila. Quotes are free
translations; links point to the original sources. Third-party files and prompts stay in English.
