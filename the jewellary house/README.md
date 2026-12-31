# Aurelia Jewels

Luxury jewellery storefront built with Next.js App Router, React, TypeScript, custom CSS, Lucide icons and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## Free deployment

The simplest free deployment is [Vercel](https://vercel.com/): import this repository, keep the detected Next.js settings, and deploy. No environment variables or backend services are required for the demo storefront. The cart and wishlist use browser local storage, and checkout, contact and newsletter forms intentionally show demo-only success states.

Product imagery uses remote Unsplash image URLs configured in `next.config.ts`.

## Push to GitHub

From this project folder:

```bash
git init
git add .
git commit -m "Build Aurelia Jewels storefront"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

The `.gitignore` excludes dependencies, Next.js output, TypeScript cache files, environment files, secrets, logs, coverage reports, deployment folders and editor/runtime files. `package-lock.json` is intentionally kept for reproducible installs.
