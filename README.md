# Vincent Luhanga Portfolio

React portfolio built with Vite, Tailwind CSS v4, Motion and Lenis.

Live site: https://vincent-luhanga.netlify.app

## Structure

- `src/content/site.js` holds all of the site's copy, projects, experience and contact details. Edit text here.
- `src/pages/` has one file per page (Home, Projects, Experience, Contact, and the not-found page).
- `src/sections/`, `src/components/` hold the hero, layout (navbar, mobile menu, footer, page transition) and shared UI pieces.
- `src/lib/router.jsx` is a small router that works under both the GitHub Pages sub-path and the Netlify root.
- `src/index.css` holds the Tailwind theme: colours, fonts and the light and dark tokens.

Motion respects the visitor's reduced-motion setting: smooth scrolling, the splash and the page curtain are switched off and content appears without animation.

## Fonts

Plus Jakarta Sans and Inter are self-hosted in `public/fonts/` under the SIL Open Font License; the licence texts sit beside the font files.

## Media

- Project videos are screen recordings of local demo copies of each app, filled with invented data. No real accounts or customer data appear in them.
- The Contact page background is the "code-closeup" clip from Mixkit (https://mixkit.co/free-stock-video/47321), used under the Mixkit Free License.
- Company and institution logos belong to their owners and are shown only to identify employers and places of study. The PEP wordmark is the public-domain file from Wikipedia.

## Scripts

- `npm run dev` starts the local development server.
- `npm run build` creates a production build in `dist`.
- `npm run preview` serves the production build locally.

## GitHub Pages

This repo is configured for GitHub Pages at:

`https://vicente101.github.io/Vincent-Luhanga/`

Push to `main` and the workflow in `.github/workflows/deploy.yml` will build and deploy the React app from `dist`.

In repository settings, set **Pages > Build and deployment > Source** to **GitHub Actions**. Do not deploy from the branch root, because the root `index.html` is the Vite development entry and references `/src/main.jsx`.

## Netlify

The site can also be hosted on Netlify. `netlify.toml` builds it from the domain root (`VITE_BASE_PATH=/`) and sends every route to `index.html`, so no extra settings are needed when importing the repository. Pushes to `main` redeploy automatically.

## CV

The downloadable CV (`public/Vincent-Luhanga-CV.pdf`) is generated from `cv/Vincent-Luhanga-CV.html`. After editing the HTML, regenerate the PDF with Microsoft Edge:

```sh
msedge --headless=new --no-pdf-header-footer --print-to-pdf=public/Vincent-Luhanga-CV.pdf cv/Vincent-Luhanga-CV.html
```
