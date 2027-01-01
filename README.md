# FeLoot
Marketplace UI for gaming-account listings with escrow hold, dispute freeze, and admin review.

## Run
```
npm install
npm run dev
```
Set ADMIN_PASSWORD (10+ chars) and AUTH_SECRET (24+ chars) before production. Do not use a shared demo password.

## Production env
- AUTH_SECRET long random string. Production login refuses a missing secret.
- ENCRYPTION_KEY separate 32+ char secret for delivery credentials (AES-256-GCM).
- ADMIN_PASSWORD strong unique password.
- DATABASE_URL Postgres connection. Without it, storage is a local file or lambda memory and is not durable on Vercel. On Vercel serverless use the Supabase pooler URI (port 6543).

See .env.example for the full list.

## Database
Structured Postgres schema, one table per entity: users, listings, orders, disputes, messages, reviews, offers, watches, notifications, reports, tickets, verifications, audit_log. Tables and indexes are created automatically on first boot (idempotent DDL in lib/persist.js, documented in db/schema.sql). The retired single-row feloot_state JSON document is imported once automatically if found. Each table keeps array order via `position` and an `extra` jsonb overflow column so unknown future fields are preserved.

These three (DATABASE_URL, AUTH_SECRET, ENCRYPTION_KEY) must be set on the Vercel team **dosers-projects** for the production site fe-loot-v0.vercel.app. Until then the site stays in preview mode and some routes may 404 on older deployments. After setting them, redeploy from the latest main.

## Security notes
- New listings stay pending until an admin approves them.
- Credentials are encrypted at rest and stripped from public listing responses.
- Login lockout, per-IP and per-email rate limits, origin check on mutating APIs.
- Request bodies over 100KB are rejected. Probe paths and encoded traversal return 404.
- COOP/CORP headers plus existing CSP, HSTS, frame deny, and nosniff.
- Order chat is limited to buyer, seller, and admin. Reviews only after release/delivery, one per order.
- This build does not move real funds. Do not take payments until Postgres and a payment provider are connected.

## User features
- Search, price ceiling, and sort: featured, price, rating.
- Wallet page shows escrow held vs completed amounts from orders.
- Messages: GET/POST /api/messages. Reviews: GET/POST /api/reviews.

## Ops
- Public health: /api/health
- On Vercel without DATABASE_URL, data lives in /tmp and resets.
- Vercel team env access may require reconnecting the Vercel account that owns fe-loot-v0.

## 2027-01-01 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (shows login with preview notice) behave correctly. Banner present. /browse and /categories work with sample listings.
- Updated daily note on status page. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-12-28 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (shows login with preview notice) behave correctly. Banner present. /browse and /categories work with sample listings.
- Updated daily note on status page. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-12-25 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (shows login with preview notice) behave correctly. Banner present. /browse and /categories work with sample listings.
- Updated daily note on status page. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-12-24 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (shows login with preview notice) behave correctly. Banner present. /browse and /categories work with sample listings.
- Updated daily note on status page. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-12-23 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (shows login with preview notice) behave correctly. Banner present. /browse and /categories work with sample listings.
- Updated daily note on status page. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-12-22 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (shows login with preview notice) behave correctly. Banner present. /browse and /categories work with sample listings.
- Updated daily note on status page. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-12-21 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (shows login with preview notice) behave correctly. Banner present. /browse and /categories work with sample listings.
- Updated daily note on status page. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-12-19 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (shows login with preview notice) behave correctly. Banner present. /browse and /categories work with sample listings.
- Updated daily note on status page. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-12-16 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (shows login with preview notice) behave correctly. Banner present. /browse and /categories work with sample listings.
- Updated daily note on status page. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-12-15 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (shows login with preview notice) behave correctly. Banner present. /browse and /categories work with sample listings.
- Updated daily note on status page. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-12-07 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (shows login with preview notice) behave correctly. Banner present. /browse works with sample listings.
- Updated daily note on status page. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-12-05 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (shows login with preview notice) behave correctly. Banner present. /browse works with sample listings.
- Updated daily note on status page. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-30 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (shows login with preview notice) behave correctly. Banner present. /browse and /categories work with sample listings.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-29 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (shows login with preview notice) behave correctly. Banner present. /browse works with sample listings.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-28 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present. /browse works with sample listings.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-25 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present. /browse works with sample listings.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-24 upgrade
- Replaced single-row feloot_state JSONB persistence with structured per-entity tables (see Database section).
- Added db/schema.sql and .env.example.
- Legacy feloot_state documents are imported once on first boot, then ignored.

## 2026-11-23 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present. /browse works with sample listings.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-22 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present. /browse works with sample listings.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-21 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present. /browse works with sample listings.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-19 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-18 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-16 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older, last-modified ~Nov 14). Home, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-15 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code and improved not-found present in repo; current deployment older). Home, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-14 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code and improved not-found present in repo; current deployment older). Home, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-13 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code and improved not-found present in repo; current deployment older). Home, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-11 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code and improved not-found present in repo; current deployment older). Home, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-09 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false; cronSecret also false). No secrets printed.
- /games, /fees, /deals still 404 on live (code and improved not-found present in repo; current deployment older). Home, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present.
- Small note added here. Still needs Vercel env vars on team dosers-projects then redeploy from main.

## 2026-11-08 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; current deployment older). Home, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present.
- Small UI clarification committed to status page note. Still needs Vercel env vars on team dosers-projects then redeploy.

## 2026-11-04 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; deployment needs redeploy after env vars on team dosers-projects).
- Home, /browse, /status, /login, /sell (redirects to login with preview notice) behave correctly. Banner present.

## 2026-11-02 daily check
- Confirmed previewMode=true on /api/health (database, authSecret, encryption all false). No secrets printed.
- /games, /fees, /deals still 404 on live (code present in repo; deployment from ~Oct 30 needs redeploy after env vars).
- Home, /browse, /status, /login, /sell (redirects to login) behave correctly for preview. Banner present.

## 2026-10-31 daily check
- Site is in previewMode because DATABASE_URL, AUTH_SECRET and ENCRYPTION_KEY are missing on the Vercel project.
- /games, /fees and /deals currently 404 on the live deployment (code exists in repo; needs redeploy after env setup).
- Home, /browse, /status and /login behave as expected for preview.

## 2026-10-02
- Demo wallet top-up with daily cap. Purchases debit balance into escrow; refunds and seller release credit the wallet.
- Price offers at /offers and /api/offers. Dispute after release is blocked.
- Order actions await durable save. Rate-limit IP prefers x-vercel-forwarded-for.

## 2026-10-02 hardening
- Register session now includes token version so new accounts stay logged in.
- Honeypot field on login/register rejects filled bot submissions.
- Account page can revoke other sessions and delete the account after password confirmation. Open escrow orders block deletion. Admin account cannot be deleted here.

## 2026-10-02 dashboard
- Logged-in seller/buyer dashboard at /dashboard and /api/dashboard. Credentials are not included.
- Daily health workflow also probes /dashboard.

## 2026-10-02 deals
- Wallet top-up and listing create go through the write lock.
- /deals shows active listings at least 10% under the same-game median.
- Mutating APIs require JSON. TRACE/TRACK rejected.

## 2026-10-02 fees
- Public fee schedule at /fees. Preview commission is zero until a payment provider is connected.
- Extra scanner paths blocked in middleware.
