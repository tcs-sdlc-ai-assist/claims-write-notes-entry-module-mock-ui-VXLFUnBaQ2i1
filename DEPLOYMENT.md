# Deployment Guide

This document covers deployment configuration for the **CLMSWR Notes Entry** application, a static single-page application (SPA) built with Vite + React + Tailwind CSS.

---

## Table of Contents

- [Overview](#overview)
- [Build Configuration](#build-configuration)
- [Vercel Deployment](#vercel-deployment)
  - [Automatic Deployment via GitHub](#automatic-deployment-via-github)
  - [Manual Deployment via Vercel CLI](#manual-deployment-via-vercel-cli)
  - [SPA Rewrite Configuration](#spa-rewrite-configuration)
- [Environment Variables](#environment-variables)
- [CI/CD Notes](#cicd-notes)
  - [GitHub Integration](#github-integration)
  - [Branch Previews](#branch-previews)
  - [Build Checks](#build-checks)
- [Alternative Static Hosting](#alternative-static-hosting)
  - [Netlify](#netlify)
  - [GitHub Pages](#github-pages)
  - [AWS S3 + CloudFront](#aws-s3--cloudfront)
- [Troubleshooting](#troubleshooting)

---

## Overview

This application is a **fully static SPA** with no server-side rendering, no API routes, and no backend dependencies. Deployment consists of:

1. Running the production build
2. Serving the contents of the `dist/` directory from any static hosting provider
3. Configuring SPA fallback routing so all paths serve `index.html`

---

## Build Configuration

### Build Command

```bash
npm run build
```

This runs `vite build`, which:

- Bundles all JavaScript, CSS, and assets
- Applies Tailwind CSS purging for minimal CSS output
- Outputs optimized production files to the `dist/` directory

### Output Directory

```
dist/
```

### Preview Production Build Locally

```bash
npm run preview
```

This starts a local static server serving the `dist/` directory for verification before deployment.

### Run Tests Before Deploying

```bash
npm run test
```

Always run the full test suite before deploying to catch regressions.

---

## Vercel Deployment

[Vercel](https://vercel.com/) is the recommended hosting platform. The project includes a pre-configured `vercel.json` file.

### Automatic Deployment via GitHub

1. **Connect your repository** — Log in to [Vercel](https://vercel.com/) and import your GitHub repository.
2. **Framework detection** — Vercel will auto-detect the project as a Vite application.
3. **Confirm build settings**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
   - **Node.js Version**: 18.x or later (recommended)
4. **Deploy** — Click "Deploy". Vercel will build and deploy the application automatically.

Once connected, every push to the default branch (e.g., `main`) triggers an automatic production deployment.

### Manual Deployment via Vercel CLI

If you prefer deploying from the command line:

```bash
# Install Vercel CLI globally (if not already installed)
npm install -g vercel

# Log in to your Vercel account
vercel login

# Deploy from the project root
vercel

# Deploy directly to production
vercel --prod
```

### SPA Rewrite Configuration

The `vercel.json` file at the project root configures SPA routing:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

**What this does:**

- All incoming requests (regardless of URL path) are rewritten to serve `index.html`.
- This ensures that direct navigation or page refreshes on any route do not result in a 404 error.
- Since this application is a single-page form with no client-side routing, the rewrite ensures consistent behavior across all URL paths.

**Note:** This rewrite rule does not affect static assets (JS, CSS, images) — Vercel serves those directly from the `dist/` directory before applying rewrites.

---

## Environment Variables

### Required Variables

**None.** This application has no required environment variables. It runs entirely as a static client-side application with no backend API calls, authentication, or external service integrations.

### Optional Variables

| Variable         | Description                          | Default              | Where Used         |
| ---------------- | ------------------------------------ | -------------------- | ------------------ |
| `VITE_APP_TITLE` | Custom application title (optional)  | `CLMSWR Notes Entry` | Build-time only    |

### Setting Environment Variables on Vercel

1. Go to your project on the [Vercel Dashboard](https://vercel.com/dashboard).
2. Navigate to **Settings** → **Environment Variables**.
3. Add any optional variables as needed.
4. Select the environments where the variable should apply: **Production**, **Preview**, and/or **Development**.
5. Redeploy for changes to take effect.

### Important Notes

- All Vite environment variables **must** be prefixed with `VITE_` to be exposed to the client-side bundle.
- Environment variables are embedded at **build time**, not runtime. Changing a variable requires a new deployment/build.
- Access variables in code via `import.meta.env.VITE_*` — never use `process.env`.
- A `.env.example` file is included in the repository as a reference. Copy it to `.env` for local development:

```bash
cp .env.example .env
```

---

## CI/CD Notes

### GitHub Integration

When your GitHub repository is connected to Vercel:

| Event                        | Vercel Action                              |
| ---------------------------- | ------------------------------------------ |
| Push to `main` (or default)  | Automatic **production** deployment        |
| Push to any other branch     | Automatic **preview** deployment           |
| Pull request opened/updated  | Automatic **preview** deployment with URL  |
| Pull request merged to `main`| Automatic **production** deployment        |

### Branch Previews

- Every pull request and non-default branch push generates a unique **preview URL**.
- Preview URLs follow the pattern: `https://<project>-<hash>-<scope>.vercel.app`
- Preview deployments are useful for reviewing changes before merging to production.
- Vercel automatically posts the preview URL as a comment on GitHub pull requests.

### Build Checks

It is recommended to add the following checks to your CI pipeline (e.g., GitHub Actions) before merging:

```yaml
# Example GitHub Actions workflow (.github/workflows/ci.yml)
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-and-test:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run linter
        run: npm run lint

      - name: Run tests
        run: npm run test

      - name: Build production bundle
        run: npm run build
```

### Recommended CI Steps

1. **`npm ci`** — Clean install of dependencies (faster and more reliable than `npm install` in CI).
2. **`npm run lint`** — Catch code style and potential issues.
3. **`npm run test`** — Run the full Vitest test suite to verify component rendering, user interactions, localStorage persistence, and unrestricted input handling.
4. **`npm run build`** — Verify the production build completes without errors.

---

## Alternative Static Hosting

Since this is a static SPA, it can be deployed to any static hosting provider.

### Netlify

1. Connect your GitHub repository to [Netlify](https://www.netlify.com/).
2. Configure build settings:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
3. Add a `_redirects` file in the `public/` directory for SPA routing:

```
/*    /index.html   200
```

Or add a `netlify.toml` at the project root:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### GitHub Pages

1. Run `npm run build`.
2. Deploy the `dist/` directory to the `gh-pages` branch.
3. Add a `404.html` file in `dist/` that is a copy of `index.html` for SPA fallback routing.

### AWS S3 + CloudFront

1. Run `npm run build`.
2. Upload the contents of `dist/` to an S3 bucket configured for static website hosting.
3. Set the error document to `index.html` for SPA routing.
4. (Optional) Place a CloudFront distribution in front of the S3 bucket for CDN caching and HTTPS.

---

## Troubleshooting

### Build Fails on Vercel

- **Check Node.js version** — Ensure Vercel is using Node.js 18 or later. Set this in **Settings** → **General** → **Node.js Version**.
- **Check dependency installation** — Run `npm ci` locally to verify all dependencies resolve correctly.
- **Check for missing environment variables** — Although none are required, verify no custom code references undefined variables.

### 404 Errors on Page Refresh

- Ensure the `vercel.json` rewrite rule is present and correctly configured.
- For other hosting providers, ensure SPA fallback routing is configured to serve `index.html` for all paths.

### Stale Content After Deployment

- Vercel automatically invalidates the CDN cache on each deployment.
- If using a different provider, manually invalidate the CDN cache or set appropriate `Cache-Control` headers for `index.html` (e.g., `no-cache`).

### localStorage Data Not Persisting

- `localStorage` is browser-specific and domain-specific. Data saved on one deployment URL will not be available on a different URL.
- Preview deployments have unique URLs, so `localStorage` data will not carry over between preview and production environments.