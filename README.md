# Connectors Directory

A lightweight, zero-build static site that lists three connector integrations:

1. **PostHog** — product analytics
2. **X (Twitter)** — social
3. **Calendly** — scheduling

> This is a sample project used to test Vercel's automations via the MCP. It is
> intentionally a plain static site (no framework, no build step) so it deploys
> instantly to Vercel's edge.

## Files

| File          | Purpose                                      |
| ------------- | -------------------------------------------- |
| `index.html`  | The page — hero, connector cards, about      |
| `styles.css`  | Styling (dark theme, responsive grid)        |
| `app.js`      | Search, category filter, demo connect dialog |
| `vercel.json` | Clean URLs, security headers, asset caching  |

## Run locally

No dependencies or build step. Just serve the folder:

```bash
# Python
python3 -m http.server 3000

# or Node
npx serve .
```

Then open <http://localhost:3000>.

## Deploy to Vercel

```bash
npm i -g vercel   # if not installed
vercel            # preview deploy
vercel --prod     # production deploy
```

Vercel auto-detects this as a static site (framework preset: **Other**) — no build
command and the project root as the output directory.
