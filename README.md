# Vishal Hota · Portfolio

Single-page portfolio for a Python & AI software engineer. Live at https://vishalhota.vercel.app

## Stack

React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, React Router.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and production build into dist/
```

## Structure

- `src/pages/Home.tsx`: the whole one-page layout (hero, projects, systems, stack, experience, contact)
- `src/portfolioData.tsx`: projects and skill groups (edit content here)
- `src/pages/ProjectCaseStudy.tsx`: per-project detail pages at `/projects/:id`
- `src/index.css`: theme tokens, including the dark theme (CSS variables)
- `public/`: portrait, résumé PDF, favicon, social preview image, robots and sitemap

Deploys automatically to Vercel on every push to `main`.
