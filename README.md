# Rafi Musyaffa Ahmad — Portfolio

Personal portfolio site for Rafi Musyaffa Ahmad (QA Engineer & Data Analyst), built with React 19, Vite 6, TypeScript, Tailwind CSS v4, and Framer Motion.

## Run locally

**Prerequisites:** Node.js 18.18+

1. Install dependencies:
   ```
   npm install
   ```
2. Start the dev server:
   ```
   npm run dev
   ```
3. Build for production:
   ```
   npm run build
   ```
   Output goes to `dist/`.

## Deploy on Vercel

This repo already includes a `vercel.json` configured for a static Vite build:
- Framework: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- SPA rewrite: all routes fall back to `index.html`

Steps:
1. Push this repo to GitHub/GitLab/Bitbucket.
2. In Vercel, click **Add New → Project** and import the repo.
3. Vercel will auto-detect the settings above — no extra configuration needed.
4. Deploy.

Alternatively, from the CLI:
```
npm i -g vercel
vercel
```
