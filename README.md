# Vivek Vyas — Full Stack Developer Portfolio (Cloudflare Edition)

Interactive developer portfolio built with a **zero-build, 60 FPS vanilla architecture**, modular CSS/JS layers, a **Cloudflare Workers + Static Assets + SQLite Durable Object** edge backend (works on the Cloudflare Workers **Free Plan** with zero extra DB/KV setup), and a hardened zero-dependency local Node.js preview server.

## Architecture Overview

```text
vivek-vyas-portfolio/
├── wrangler.jsonc              # Cloudflare Workers config (Static Assets + SQLite DO + Observability)
├── worker/
│   └── index.mjs               # Cloudflare Worker API + PortfolioState SQLite Durable Object
├── public/                     # Deployed to Cloudflare Global Edge (Workers Static Assets / Pages)
│   ├── index.html              # Semantic HTML5 shell (~485 lines)
│   ├── resume.html             # Printable ATS resume w/ verified Microsoft cert PDFs
│   ├── _headers                # Edge security headers & immutable media caching
│   ├── _redirects              # Short vanity redirects (/github, /linkedin, /certificates)
│   ├── src/
│   │   ├── data/
│   │   │   └── portfolio.js    # Single source of truth (projects, labs, screens, certs, notes)
│   │   ├── js/
│   │   │   ├── theme-init.js   # Synchronous anti-FOUC theme bootstrapper (<head>)
│   │   │   ├── app.js          # Core interactive engine (valley, heart map, 3D work box, labs, BGM)
│   │   │   └── extras.js       # View-Transition dark mode, Room-404 easter egg & observers
│   │   └── styles/
│   │       ├── base.css        # Design tokens, typography & core section layouts
│   │       ├── theme.css       # Dark mode color system & glass chrome
│   │       ├── case-studies.css# Interactive case study layouts & responsive breakpoints
│   │       └── overrides.css   # Interactive labs, product showcases & 60 FPS compositor layer
│   └── v2/                     # Optimized static media assets
│       ├── h/                  # Painted hero valley parallax layers
│       ├── icon/               # Favicon & PWA webmanifest
│       ├── vivek/              # Headshots, hackathon photos, SaaS app mockups, badges & BGM
│       └── wop/                # Credential card shimmer mask
├── server.js                   # Thin local entrypoint shim -> server/index.js
├── server/                     # Zero-dependency local Node.js preview server
│   ├── index.js                # HTTP server factory + graceful SIGINT/SIGTERM shutdown
│   ├── config.js               # Port, MIME registry, public allow-list & security headers
│   ├── store.js                # Atomic JSON persistence (.data/) & payload sanitization
│   ├── api.js                  # Local REST endpoints (/api/health, /api/visits, /api/notes)
│   └── static.js               # Path-safe static server + HTTP 206 byte-range audio streaming
├── scripts/
│   └── verify.js               # Automated zero-dependency Cloudflare, syntax, asset & API QA suite
└── package.json                # Local + Cloudflare Wrangler npm scripts
```

## Key Engineering Highlights

- **Cloudflare Workers + Static Assets (`wrangler.jsonc`)**:
  - Static HTML, CSS, JS, images, and MP3 audio inside `public/` are served directly from Cloudflare's edge CDN with **zero Worker invocations** (`run_worker_first: ["/api/*"]`).
  - Clean SPA routes (`/journey`, `/work/devconnect`, `/work/skillfirst`, `/about`, `/contact`) are handled natively via `not_found_handling: "single-page-application"`.
- **Zero-Setup Global Persistence on Cloudflare Free Plan (`worker/index.mjs`)**:
  - Uses Cloudflare **SQLite-backed Durable Objects** (`PortfolioState`, `new_sqlite_classes`) — no KV namespace IDs, no D1 setup, no external Redis required.
  - Separate coordination atoms (`visits` and `notes`) keep atomic `+1` visitor increments (starting at `230`) and guestbook Notes Wall writes isolated and globally consistent across every device.
  - Structured JSON logs (`observability.logs`) + distributed traces (`observability.traces`) enabled out of the box.
- **Single Source of Truth (`public/src/data/portfolio.js`)**: Update projects, journey stops, interactive engineering simulators, showcase screens, or seeded notes in one place.
- **60 FPS Compositor Performance**: Native compositor scrolling, cached layout geometry, offscreen `IntersectionObserver` pausing, and `<100 KB` optimized HD mockups.

## Deploy to Cloudflare (Recommended: Cloudflare Workers — Full Live Visitor Counter & Notes Wall)

### Option A — Deploy via GitHub + Cloudflare Dashboard (No CLI needed)
1. Push this extracted folder to a GitHub repository (`github.com/vivek1735`).
2. Open **Cloudflare Dashboard → Compute (Workers) → Workers & Pages → Create → Import a repository**.
3. Select your repository:
   - **Build command**: *(leave blank — zero-build project)*
   - **Deploy command**: `npx wrangler deploy`
4. Click **Deploy** — Cloudflare automatically reads `wrangler.jsonc`, uploads `public/`, deploys `worker/index.mjs`, and provisions your SQLite Durable Object!

### Option B — One-Command CLI Deploy (from your terminal)
```bash
npx wrangler login
npx wrangler deploy
```

### Option C — Static-Only Drag & Drop (Cloudflare Pages Direct Upload)
If you want an instant 10-second drag-and-drop deploy without Git or CLI:
1. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Direct Upload**.
2. Drag & drop **only the `public/` folder** (it already includes `index.html`, `resume.html`, `_headers`, `_redirects`, `src/`, and `v2/`).
3. *(Note: On static-only Direct Upload without the Worker, the portfolio automatically falls back to browser-local visitor counting & notes.)*

## Local Development & Verification

```bash
# Run local zero-dependency preview server (default port 3000, or set PORT=3005)
npm start

# Run Cloudflare Workers local emulator (tests Worker + SQLite Durable Object locally)
npm run cf:dev

# Run automated QA suite (Wrangler config, syntax, assets, security, APIs & 206 audio)
npm run verify
```
