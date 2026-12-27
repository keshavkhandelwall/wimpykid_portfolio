# Wimpy Kid–Inspired Portfolio Template

A playful, notebook-and-doodle styled portfolio starter built with React, TypeScript, and Vite. It takes visual cues from the handmade diary aesthetic—lined paper, stickers, scribbles, and candid copy—while leaving the story, work, and personality entirely yours.

> This is an unofficial fan-inspired design and is not affiliated with or endorsed by *Diary of a Wimpy Kid*, its author, or its publishers.

## Make it yours

1. Click **Use this template** on GitHub, or fork this repository.
2. Clone your copy and install dependencies:

   ```bash
   npm install
   npm run dev
   ```

3. Update [`src/data/portfolio.ts`](src/data/portfolio.ts): your name, intro, contact links, quick facts, projects, and music all live there. A social link left empty is hidden from the Contact section.
4. Replace the files in `public/` with your own cartoon portrait (`keshav-ink.png`), postcard badge, doodle clips, and `resume.pdf`. Keep the filenames, or update the matching paths in the components.
5. Personalize the book in [`src/components/book/BookIntro.tsx`](src/components/book/BookIntro.tsx), then deploy anywhere that supports a Vite app. The host must serve `index.html` for unknown paths; `public/_redirects` does this on Netlify-style hosts.

## Useful commands

```bash
npm run dev      # start the local development server
npm run build    # type-check and make a production build
npm run lint     # run ESLint
npm run preview  # preview the production build
```

## What to customize

| Place | Change |
| --- | --- |
| `src/data/portfolio.ts` | Identity, bio, social links, facts, projects |
| `src/components/Skills.tsx` | Skills and proficiency |
| `src/components/Interests.tsx` | Interests and personality |
| `src/data/chapters.ts` | Chapter names, paths, page numbers, and order (used by the book, tabs, and routes) |
| `src/pages/sections.ts` | Which component each chapter shows |
| `src/components/book/BookIntro.tsx` | The 3D book: cover, blurb, and acknowledgements |
| `public/` | Resume, cartoon portrait, postcard, doodle clips, and favicon |

## Repository description

**A customizable React portfolio template with a notebook-and-doodle, Wimpy Kid–inspired diary aesthetic.**

## License

Add a license that matches how you want others to use your version of this template.
