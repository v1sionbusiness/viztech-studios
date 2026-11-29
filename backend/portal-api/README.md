# Client portal API — Cloudflare Worker + D1

The real backend for the client portal: per-client **accounts** with
**server-side sessions**, an **admin API** for creating clients and issuing
passwords, and a health endpoint the website uses to detect it automatically.

The public site (GitHub Pages) works without this backend — it runs the portal
in access-code mode. Deploy this worker and the `/portal/` login upgrades to
account mode automatically. Same dashboard, real authenticated sessions.

## Deploy (~10 minutes, free tier)

Prerequisites: a (free) Cloudflare account and `wrangler` — already a dev
dependency of this repository, so from the repo root run everything with
`npx wrangler …` or `bunx wrangler …`.

```bash
cd backend/portal-api

# 1. Sign in (once)
npx wrangler login

# 2. Create the D1 database, then paste the printed database_id
#    into wrangler.toml below
npx wrangler d1 create viztech-portal

# 3. Create the tables (remote)
npx wrangler d1 execute viztech-portal --remote --file=schema.sql

# 4. Set the admin password (kept as an encrypted secret, never in the repo)
npx wrangler secret put ADMIN_PASSWORD

# 5. Deploy
npx wrangler deploy
#    -> note the URL, e.g. https://viztech-portal-api.<your-subdomain>.workers.dev
```

## Wire it into the site

Back in the repo root, put the worker URL in **`src/lib/portal-config.ts`**
(the `NEXT_PUBLIC_PORTAL_API_URL` fallback) — or set it as a build variable —
then push:

```bash
git commit -am "Portal: connect account backend" && git push
```

The portal page probes `GET <url>/api/health` once per visit; when it responds,
the login form switches to account mode (email + password) with no other change.

## Admin API

```bash
API="https://viztech-portal-api.<your-subdomain>.workers.dev"

# sign in as admin (session token)
TOKEN=$(curl -s "$API/api/admin/login" \
  -H 'Content-Type: application/json' \
  -d '{"password":"YOUR_ADMIN_PASSWORD"}' | sed -E 's/.*"token":"([^"]+)".*/\1/')

# create a client (password min 8 chars; data uses the PortalData shape —
# see portal/clients/_sample.json for every field)
curl -s "$API/api/admin/clients" \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{
        "email": "client@example.com",
        "name": "Sample Client",
        "password": "a-long-random-password",
        "data": {
          "id": "VZ-4KP9QA",
          "client": { "name": "Sample Client", "company": "Sample Company" },
          "projects": [],
          "announcements": [],
          "invoices": [],
          "history": [{ "date": "2026-11-29", "event": "Portal access created" }]
        }
      }'

# update project data (replace the "data" object wholesale)
curl -s -X PUT "$API/api/admin/clients/VZ-4KP9QA" \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"data": { ...updated PortalData... }}'

# reset a client password (revokes their sessions)
curl -s -X PUT "$API/api/admin/clients/VZ-4KP9QA" \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"password": "new-long-random-password"}'

# list / delete
curl -s "$API/api/admin/clients" -H "Authorization: Bearer $TOKEN"
curl -s -X DELETE "$API/api/admin/clients/VZ-4KP9QA" -H "Authorization: Bearer $TOKEN"
```

Client endpoints (used by the website):

| Method | Path | Body | Notes |
| --- | --- | --- | --- |
| POST | `/api/auth/login` | `{email, password}` | → `{token, expiresAt, data}` |
| POST | `/api/auth/logout` | – (Bearer) | revokes the session |
| GET | `/api/me` | – (Bearer) | fresh portal data |
| GET | `/api/health` | – | uptime probe for auto-detection |

## Security notes

- **Passwords**: PBKDF2-SHA256, 310,000 iterations, 16-byte random salt,
  constant-time comparison — identical parameters to the static portal mode, so
  either mode can be migrated to the other without re-training anyone.
- **Sessions**: 256-bit random bearer tokens; only their SHA-256 hash is
  stored; 7-day expiry; revoked on logout and on password reset.
- **CORS**: restricted to `ALLOWED_ORIGINS` (`viztechstudios.online` + local
  development). The token is held in memory by the portal page — not in
  cookies — so no cookie-based CSRF surface exists.
- **Rate limiting**: login attempts are throttled per isolate (10/min client,
  5/min admin). For hardened production limits, add a Cloudflare WAF
  rate-limiting rule on `/api/auth/login` and `/api/admin/login`, or put
  Turnstile in front of the login form.
- **The admin password is a Worker secret**, never a repo variable. Change it
  with `wrangler secret put ADMIN_PASSWORD` — old admin sessions die at expiry
  or logout; rotate sooner by clearing the `sessions` table in D1.

## Local development

```bash
npx wrangler d1 execute viztech-portal --local --file=schema.sql
npx wrangler dev   # http://localhost:8787
```

Add `http://localhost:8787` handling: local origins (`localhost`, `127.0.0.1`)
are already allowed by the CORS check for development.
