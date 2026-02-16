# StockSpace Website

A minimal, modern, multilingual marketing website for the **StockSpace** mobile app. Built with Next.js (App Router), TypeScript, and Tailwind CSS. Inspired by [PairShot](https://pairshot.com/).

## Features

- **3 Languages**: English (EN), Japanese (JP), French (FR)
- **Mobile-first** design with large typography and generous whitespace
- **Static export** for deployment on GitHub Pages
- **SEO optimized** with meta tags and OpenGraph
- **Smooth animations** (fade-in on scroll)

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- Static export (`output: 'export'`)

## Project Structure

```
stockspace_website/
├── app/
│   ├── [locale]/          # Dynamic locale routing
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── layout.tsx
│   ├── page.tsx            # Root redirect to /en
│   └── globals.css
├── components/
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── Screenshots.tsx
│   ├── HowItWorks.tsx
│   ├── CTA.tsx
│   ├── Footer.tsx
│   ├── LanguageSwitcher.tsx
│   └── SetLang.tsx
├── messages/
│   ├── en.json
│   ├── jp.json
│   └── fr.json
├── lib/
│   └── i18n.ts
└── next.config.js
```

## Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to `/en`.

### Build

```bash
npm run build
```

This generates a static export in the `out/` folder.

## Deployment to GitHub Pages

### Option 1: Deploy from `out` folder (Recommended)

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Configure `basePath`** in `next.config.js` to match your GitHub Pages URL:
   - For a GitHub project site (`username.github.io/repo-name`), the `basePath` must match your repo name:
     ```js
     basePath: '/your-repo-name',  // e.g. '/stockspace_website'
     ```
   - For a custom domain or user site root, set `basePath: ''`
   - Rebuild after changing: `npm run build`

3. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: StockSpace website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

4. **Enable GitHub Pages**:
   - Go to your repo → **Settings** → **Pages**
   - Under **Source**, select **GitHub Actions** (or **Deploy from a branch**)
   - For branch deployment: select branch `main` and folder `/ (root)` or `/docs`
   - If using `/docs`, copy contents of `out/` to a `docs/` folder and set `basePath: ''` or to `'/repo-name'` depending on URL structure

### Option 2: Deploy with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - run: npm ci
      - run: npm run build

      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    needs: build-and-deploy
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Then in **Settings** → **Pages**, set **Source** to **GitHub Actions**.

### Option 3: Deploy `out` to `gh-pages` branch

```bash
npm run build
cd out
git init
git add -A
git commit -m "Deploy"
git push -f https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git main:gh-pages
```

In **Settings** → **Pages**, select branch `gh-pages` and folder `/ (root)`.

## URL Structure

| Route  | Language |
|--------|----------|
| `/en`  | English  |
| `/jp`  | Japanese |
| `/fr`  | French   |

The root `/` redirects to `/en` (client-side redirect; middleware is not used with static export).

## Customization

- **Messages**: Edit `messages/en.json`, `messages/jp.json`, and `messages/fr.json`
- **Styling**: Modify `tailwind.config.ts` and `app/globals.css`
- **basePath**: Update `next.config.js` if your repo name or deployment URL changes

## License

MIT
