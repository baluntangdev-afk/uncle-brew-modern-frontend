# Uncle Brew Coffee

Specialty coffee website for **Uncle Brew Coffee** (Cebu): Vite + React + Tailwind, Admin CMS, blog, FAQ, and branch pages.

## Local development

```bash
npm install
npm run dev
```

Dev server: **http://127.0.0.1:5174**

## Key files

| Path | Purpose |
|------|---------|
| `src/config/venueFacts.ts` | Phone, address, Grab/foodpanda links, branch details |
| `src/config/siteConfig.ts` | Default homepage/CMS content |
| `public/site-config.json` | Seed content loaded by Admin |
| `src/pages/Admin.tsx` | Content admin |
| `public/assets/` | Logo, icon, menu photos |

## Before launch

1. Replace photos in `public/assets/` if needed.
2. Update phone, address, Facebook, Grab, and foodpanda URLs in `venueFacts.ts`.
3. Set `VITE_WEB3FORMS_ACCESS_KEY` (and optional `VITE_API_URL`) in `.env.production`.
4. Point `VITE_API_URL` to Uncle Brew’s own API if you use Admin/newsletter backends.

## Build / deploy

```bash
npm run build
```

Zip `dist/` for AWS Amplify. SPA rewrites are in `public/amplify-redirects.json`.

## Repo

Standalone GitHub repository: [uncle-brew-modern-frontend](https://github.com/baluntangdev-afk/uncle-brew-modern-frontend).
