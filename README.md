# Escadia Leaderboard Web

A Next.js 14 application that renders balance and earnings leaderboards by consuming the EscadiaBlox plugin HTTP API. It ships with a secure proxy layer so browser clients never handle the raw API token.

## Prerequisites

- Node.js 18.17+ (matching Next.js 14 requirements)
- Yarn or npm (examples below use npm)
- EscadiaBlox plugin running with the HTTP API enabled and reachable from your development machine

## Getting started

1. Copy the example environment file and edit as needed:

   ```bash
   cd web/leaderboard
   cp .env.example .env.local
   ```

2. Update `.env.local`:

   - `ESCADIA_API_BASE_URL` – URL of the plugin API (e.g. `http://localhost:8765`)
   - `ESCADIA_API_KEY` – matches `api.access-token` in `config.yml`

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

   Visit [http://localhost:3000](http://localhost:3000) to view the dashboard. The UI proxies all requests through Next.js API routes using the configured credentials.

## Available scripts

- `npm run dev` – Next.js development server with hot reload
- `npm run lint` – ESLint validation using the Next.js core-web-vitals ruleset
- `npm run build` – Production bundle (outputs to `.next/`)
- `npm start` – Run the production server (after `npm run build`)

## Deployment notes

- Set `ESCADIA_API_BASE_URL` and `ESCADIA_API_KEY` as environment variables on the hosting platform.
- The `/api/*` route handlers force dynamic rendering and avoid caching sensitive data. Add your own caching layer (e.g. Vercel Edge Config or Redis) if needed.
- For static hosting or ISR, adjust the fetch strategy in `app/page.tsx` (currently `no-store` for real-time data).

## Styling

The dashboard uses hand-crafted CSS in `app/globals.css` to create a moody, neon-accented look that complements the Escadia aesthetic. Tweak colors or layout variables there if you want a different vibe.
