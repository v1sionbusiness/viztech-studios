# Render + MongoDB Atlas — step-by-step setup (English)

## FIX THIS FIRST — 502 errors come from old GitHub Pages DNS records

If the domain ever resolves to the old GitHub Pages IPs
(`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`)
**in addition to** Render's `216.24.57.1`, visitors randomly get the stale
GitHub Pages copy, the Render site, or a 502 — browsers pick an IP at random.

**Fix (Namecheap → Advanced DNS):** delete the four `185.199.x.x` A records,
keep only `216.24.57.1` for the apex and the `www` CNAME to
`viztech-studios.onrender.com`. Then verify with `dig viztechstudios.online`
that only Render's IP remains, and switch the GitHub Pages deployment off
(repo → Settings → Pages → None, or delete `.github/workflows/deploy-pages.yml`).

---

This connects your studio site to MongoDB Atlas through the small Node backend
that runs inside your Render service. One service serves **both** the website
and the API.

```
Visitor → https://viztechstudios.online (Render)
            ├─ static pages        (Next.js → out/, built on Render)
            └─ /api/*  ──────────── Node backend (backend/render-api)
                                        └─ MongoDB Atlas (inquiries, portal
                                           accounts, sessions)
```

After this is live:

- Project briefs from **Start a project** are stored in Atlas with a real
  reference number (`VZ-INQ-XXXXXX`) — visible in `/admin/`.
- The **client portal** upgrades to real accounts (email + password, server
  sessions in Atlas). Clients see only their own data.
- The **admin dashboard** at `/admin/` shows live inquiry/client numbers and
  lets you manage both.
- If MongoDB is ever unreachable, every feature falls back to its honest
  no-backend mode (email delivery / access codes). Nothing pretends.

> **Good news:** your Render service already exists and already deploys from
> GitHub automatically. The repo's `build` and `start` scripts now produce the
> right thing for it — **you do not need to recreate the service or change any
> build/start command on the dashboard.** You only add environment variables
> (Step 2) and Atlas itself (Step 1).

---

## Step 0 — What you need

- A GitHub account (you have this — the repo is `v1sionbusiness/viztech-studios`)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (free)
- Your Render account with the existing `viztech-studios` web service

---

## Step 1 — Create the MongoDB Atlas database (~5 min)

1. Log in at <https://cloud.mongodb.com> → **Create a deployment**.
2. Choose **M0 Free** (no credit card needed). Any region close to your
   visitors is fine (e.g. Singapore / ap-southeast for PH visitors).
3. **Database user**: when prompted, create a user, e.g.
   - Username: `viztech-app`
   - Password: click *Autogenerate* and **copy it now** (you'll paste it into
     the connection string in a moment).
4. **Network Access**: Atlas → *Network Access* → *Add IP address* → choose
   **Allow access from anywhere** (`0.0.0.0/0`).
   - Why: Render does not give your service a fixed outbound IP on the free
     plan. Atlas requires an allow-list entry, so you allow all. Your data
     stays protected by the strong database password + Atlas authentication.
5. **Get the connection string**: Atlas → *Database* → your cluster →
   **Connect → Drivers → Node.js**. It looks like:

   ```
   mongodb+srv://viztech-app:<db_password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
   ```

6. Replace `<db_password>` with the password you copied (URL-encode special
   characters: `@` → `%40`, `#` → `%23`, `!` → `%21` …). Add the database name
   before the `?`:

   ```
   mongodb+srv://viztech-app:PASSWORD@cluster0.xxxxx.mongodb.net/viztech?retryWrites=true&w=majority
   ```

   **This full string is your `MONGODB_URI`. Keep it private.**

---

## Step 2 — Add the environment variables in Render (~3 min)

1. Open <https://dashboard.render.com> → click your **viztech-studios**
   service → **Environment** (left sidebar).
2. **Add environment variable** for each row below:

   | Key | Value | Notes |
   | --- | --- | --- |
   | `MONGODB_URI` | your full Atlas connection string from Step 1 | **secret** — the database |
   | `ADMIN_PASSWORD` | the admin password (use the one provided in your setup message, or your own) | **secret** — unlocks `/admin` sign-in |
   | `ADMIN_USERNAME` | `admin` | optional — defaults to `admin` anyway |
   | `MONGODB_DB` | `viztech` | optional — defaults to `viztech` |

3. Click **Save changes**. Render restarts the service automatically
   (or click **Manual Deploy → Deploy latest commit** if it doesn't).

That's the whole integration. Nothing else on the dashboard needs touching:
- Build command `bun install --frozen-lockfile && bun run build` ✅ (repo
  script builds the static export into `out/`)
- Start command `bun run start` ✅ (repo script now starts the Node backend
  that serves `out/` **and** `/api/*` with MongoDB)

> **Free plan note:** the service sleeps after ~15 minutes of no traffic and
> wakes on the next visit (~30–60 s). Any paid plan keeps it always on.

---

## Step 3 — Verify it's connected (~2 min)

1. Open <https://viztechstudios.online/api/health> (or your onrender.com URL
   + `/api/health`). You should see:

   ```json
   { "ok": true, "service": "viztech-render-api", "version": 1, "db": true, "dbName": "viztech" }
   ```

   `"db": true` = Atlas is connected. If it says `"db": false`, the message in
   `dbError` tells you what to fix (usually password URL-encoding or Network
   Access — see Troubleshooting below).

2. Go to <https://viztechstudios.online/admin/> — the sign-in form appears
   (before this step it showed a "backend not reachable" panel). Sign in with
   `ADMIN_USERNAME` (default `admin`) + your `ADMIN_PASSWORD`.
3. On the site, click **Start a project** and submit a test brief → you get a
   reference number `VZ-INQ-XXXXXX` and it appears in
   `/admin/ → Inquiries`.

---

## Step 4 — Your admin account

The admin credential is **not stored in the website code or in the database**
— it lives in Render's environment variables only (kept out of every bundle
and out of Atlas). Sign in at <https://viztechstudios.online/admin/> with:

| Field | Value |
| --- | --- |
| **Username** | `admin` (from the `ADMIN_USERNAME` variable) |
| **Password** | whatever you set as `ADMIN_PASSWORD` |

To change it later: Render → your service → **Environment** → edit
`ADMIN_PASSWORD` → **Save & Deploy**. Changing the variable is enough; there
is no database user to update. Existing admin sessions are stored in Atlas
with a 7-day expiry — restart the service to force everyone to re-login.

---

## Step 5 — Day-to-day use

**Create a client portal account:**
`/admin/ → Clients →` fill in email, name, a password (min 8 chars) and
paste their project data JSON (same shape as `portal/clients/_sample.json`)
→ **Create client**. Share email + password with the client through a secure
channel. They sign in at `/portal/`.

**Manage inquiries:**
`/admin/ → Inquiries` — read the brief, move status
(`new → read → quoted → approved → archived`), keep internal notes, delete
when cleaned up.

**Manage client projects (V4.0):**
`/admin/ → Projects` — pick a client and edit exactly what they see in the
portal: projects with milestones (`done / current / next` — progress is
computed from them), deliverables, announcements, invoice records and
delivery history. **Save & publish** pushes it live for that client
instantly. Clients only ever see their own data.

**Deliverable files (V4.0):** inside a project in the `Projects` tab,
**Upload file** stores the file on the studio's server (up to 15 MB per
file, kept in Atlas) and adds it to that project's deliverables — the client
downloads it from their portal, and the download only works for the owning
client's signed-in session. Use **Deliverable** for bigger assets as plain
links (staging builds, Drive, Figma, APKs). Remember to **Save & publish**
after uploading so the client sees the entry.

**Client account actions (V4.0):** in the `Clients` tab, **Reset password**
issues a new password and immediately revokes the client's active sessions;
**Remove** deletes the client (access revoked at once — double-checked
before it goes through).

**Answer client feedback (V4.0):**
`/admin/ → Feedback` — revision requests, approvals and questions submitted
through the portal (each with a `VZ-FB-…` reference). Work them
`open → acknowledged → resolved`; the client sees the status in their portal.

**Inquiry emails:** the backend stores briefs in Atlas and shows them in the
dashboard — it does not send notification emails (no mail credentials are
configured, and nothing is simulated). If you want email alerts later, add a
free provider (e.g. Resend free tier) — ask and it can be wired in.

---

## Troubleshooting

| Symptom | Cause → Fix |
| --- | --- |
| Site randomly shows old content / 502 errors | DNS still includes the old GitHub Pages IPs. Delete the four `185.199.x.x` A records in Namecheap (see the top of this guide). |
| `/api/health` returns 404 | The service is still running an old deploy. Click **Manual Deploy → Deploy latest commit**. |
| `db: false`, `dbError: "MONGODB_URI is not set."` | The env var is missing or has a typo in its key. Re-check **Environment**. |
| `db: false`, `dbError: "...unreachable..."` | Atlas can't be reached: check Network Access allows `0.0.0.0/0`, and check the password in the URI (URL-encode `@ # ! %` etc.). |
| `bad auth : authentication failed` (in logs) | Wrong database-user password inside `MONGODB_URI`. Reset it in Atlas → Database Access and update the URI. |
| Admin sign-in says *"not configured (ADMIN_PASSWORD missing)"* | The `ADMIN_PASSWORD` variable isn't set. Add it in Render → Environment. |
| Admin sign-in says *"Invalid admin username or password"* | Username ≠ `ADMIN_USERNAME` or password ≠ `ADMIN_PASSWORD`. Both are case-sensitive. |
| First visit after idle is slow | Free-plan cold start (~30–60 s). Normal; a paid plan removes it. |

---

## Local development (optional)

```bash
bun install
npm run api          # terminal 1 — Node backend on :3000 (reads .env-style vars via shell)
PORT=3000 MONGODB_URI="mongodb+srv://..." ADMIN_PASSWORD=test1234 npm run api
npm run dev          # terminal 2 — Next dev server (will conflict on :3000)
```

Simplest local check: build and serve exactly like Render does:

```bash
npm run build        # static export → out/
MONGODB_URI="mongodb+srv://..." ADMIN_PASSWORD=test1234 npm start
# → http://localhost:3000 (site + API together)
```

Without `MONGODB_URI` the site still works; every database-backed feature
honestly reports "not configured" instead of pretending.

---

## Environment variables reference

| Variable | Required | What it does |
| --- | --- | --- |
| `MONGODB_URI` | yes | Atlas connection string (with `/viztech` before the `?`) |
| `ADMIN_PASSWORD` | yes | unlocks `/admin/` sign-in |
| `ADMIN_USERNAME` | no (default `admin`) | admin sign-in username |
| `MONGODB_DB` | no (default `viztech`) | database name inside Atlas |
| `ALLOWED_ORIGINS` | no | extra CORS origins if the API is called from another domain |
| `PORT`, `NODE_VERSION` | no | Render sets/handles these |

## What changed under the hood (this deploy)

- `npm run build` now produces the **static export** (`out/`, same pipeline
  the site used on GitHub Pages) — Render's existing build command picks it
  up unchanged. The old Cloudflare-Workers bundling step moved to
  `npm run build:cf` (kept for reference, not used on Render).
- `npm run start` now launches **`backend/render-api/server.mjs`** — the Node
  backend that serves `out/` and `/api/*` backed by MongoDB Atlas. Render's
  existing start command (`bun run start`) picks it up unchanged.
- `render.yaml` was updated to match, so a fresh Blueprint deploy works too.

## Security notes

- Passwords (admin check and client accounts) are hashed with
  PBKDF2-SHA256, 310,000 iterations + per-user salt; only hashes reach Atlas.
  The admin password itself never leaves the server (compared as a SHA-256
  digest, constant-time).
- Sessions are 256-bit bearer tokens; Atlas stores only their SHA-256 hash;
  7-day expiry; MongoDB's TTL index cleans them up.
- The admin password never appears in any frontend bundle — sign-in is
  validated server-side only.
- Rate limiting on login and inquiry endpoints (per IP).
- `/portal/data/*` (the access-code files) are served with `no-store`.
