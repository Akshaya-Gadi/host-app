# host-app

The container application — **the only repo that gets deployed**.

It pulls each feature module straight from GitHub at install time and bundles
everything into a single static site at build time.

## Install

```bash
# Public repos: just works
npm install

# Private repos: configure git auth (SSH key or PAT) once, then `npm install`
# also works because the URLs in package.json use `github:` shorthand which
# resolves to https://github.com/<org>/<repo>.git
```

What happens during install:

1. npm clones each `mfe-*` repo into `node_modules/`.
2. npm runs the `prepare` script in each, which executes `vite build` and produces `dist/`.
3. The host can now `import` from `mfe-header`, `mfe-dashboard`, etc.

## Develop

```bash
npm run dev      # http://localhost:5173
```

## Build & deploy

```bash
npm run build    # outputs ./dist (single static bundle)
npm run preview
```

Deploy `./dist` to any static host (Netlify, Vercel, Cloudflare Pages, S3+CloudFront, GitHub Pages).
**The remote module repos do NOT need to be hosted.**

## Pinning module versions

Edit `package.json` to pin to a tag, branch, or commit SHA:

```json
{
  "dependencies": {
    "mfe-header":    "github:your-org/mfe-header#v0.3.1",
    "mfe-dashboard": "github:your-org/mfe-dashboard#main",
    "mfe-profile":   "github:your-org/mfe-profile#a1b2c3d"
  }
}
```

Then `npm install mfe-header@github:your-org/mfe-header#v0.4.0` to bump.

## Updating after a module changes

```bash
npm update mfe-header
# or to grab the latest commit on the tracked ref:
npm install mfe-header@github:your-org/mfe-header --force
```

## Local development against a module repo

Use `npm link` (or `npm install ../mfe-header`) when iterating on a module locally:

```bash
cd ../mfe-header && npm run build && npm link
cd ../host-app   && npm link mfe-header
```
