# Geo-redirect Worker

Redirects first-time visitors from Russia to `/ru`. Independent of hosting
(GitHub Pages or a VPS both work) — Cloudflare just needs to sit in front of
the domain.

## One-time setup (once the domain exists)

1. Add the domain to Cloudflare and point its nameservers there.
2. Make sure the DNS record for the domain is **proxied** (orange cloud).
3. Fill in `wrangler.toml`'s `routes` with the real domain and uncomment it.
4. From this directory: `pnpm dlx wrangler login`, then `pnpm dlx wrangler deploy`.

## How it decides

- First visit to `/` with no `lang_pref` cookie and country `RU` → 302 to
  `/ru`, cookie set to `ru`.
- Any other first visit to `/` → served as-is, cookie set to `en`.
- Visiting `/ru` directly always serves it and sets the cookie to `ru`.
- Once the cookie exists, geo is never checked again — clicking the nav's
  `en`/`ru` switcher always wins, so there's no redirect loop.

## Notes

- `request.cf.country` is only populated on real Cloudflare edge traffic —
  local `wrangler dev` won't have it unless run with `--remote`.
- To include other Russian-speaking countries, add their codes to
  `RU_COUNTRIES` in `src/worker.js`.
