# Uncle Brew Modern Frontend

Specialty coffee website for **Uncle Brew Coffee**, built with the same stack and visual style as [ULRAK](../ulrak-modern-frontend): dark theme, red accent, Montserrat, glass cards, Admin CMS, blog, and FAQ.

## Quick start

```bash
cd uncle-brew-modern-frontend
npm install
npm run dev
```

Dev server runs on **http://127.0.0.1:5174** (ULRAK uses 5173).

## Project structure

| Path | Purpose |
|------|---------|
| `src/config/venueFacts.ts` | Brand, phone, social links, SEO location copy |
| `src/config/siteConfig.ts` | Editable defaults (hero, branches, merch, FAQ, blog) |
| `public/site-config.json` | Static fallback config |
| `src/pages/Admin.tsx` | Content admin (same UX as ULRAK) |
| `src/main.tsx` | Routes: `/`, `/locations`, `/locations/minglanilla`, `/blog`, `/admin` |

## Customize before launch

1. **Branding**: Replace `public/assets/uncle-brew-banner.png`, `banner.jpg`, `og-image.jpg` with real Uncle Brew photos.
2. **Contact**: Update phone, address, Facebook, and Messenger URLs in `venueFacts.ts` and Admin.
3. **Domain**: Search/replace `unclebrewcoffee.com` in `index.html`, `main.tsx`, `sitemap.xml`, `robots.txt` when your domain is ready.
4. **API (optional)**: Point `VITE_API_URL` in `.env.production` to a separate App Runner instance so Uncle Brew site-config does not share ULRAK's backend.

## Build & deploy

```bash
npm run build
```

Zip the `dist/` folder for AWS Amplify (same process as ULRAK). Use `public/amplify-redirects.json` for SPA rewrites.

## Git branch

This project lives on the **`uncle-brew`** branch alongside `ulrak-modern-frontend`.
