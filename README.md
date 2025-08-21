# AI Search (Multi-Panel, Secure Google CSE)


A clean multi-panel web search UI (1–4 panes) built with React + Vite. It uses an Express proxy to keep your Google Custom Search credentials **server-side**.


## Features
- 1–4 parallel “panes” to compare results side-by-side
- Global search input + per-pane overrides
- Overview from the top results (title/links/snippets)
- CSP-friendly, deploys to GitHub Pages


## Architecture
- **client/** – Vite + React 18 (TypeScript)
- **server/** – Express (TypeScript), `/api/search` proxies to Google CSE


## Local Dev
```bash
# 1) Server (new terminal)
cd server
npm i
# Windows PowerShell example:
$env:GOOGLE_API_KEY="..."; $env:GOOGLE_CSE_ID="..."; npm run dev
# Server at http://localhost:5174


# 2) Client (another terminal)
cd client
npm i
npm run dev
# App at http://localhost:5173