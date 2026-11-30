# Render + MongoDB Atlas — step-by-step setup (English)

This connects your studio site to MongoDB Atlas through a small Node backend
that runs on Render. One service serves **both** the website and the API.

```
Visitor → https://viztechstudios.online (Render)
            ├─ static pages        (built from Next.js → out/)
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

---

## Step 0 — What you need

- A GitHub account (you have this — the repo is `v1sionbusiness/viztech-studios`)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (free)
- A [Render](https://render.com) account (free tier works)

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
   - Why: Render's free plan does not give your service a fixed outbound IP.
     Atlas requires an allow-list entry, so on the free plan you allow all.
     Your data stays protected by the strong database password.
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

## Step 2 — Create the Render web service (~5 min)

1. Log in at <https://dashboard.render.com> → **New + → Blueprint**.
2. Pick the repository `v1sionbusiness/viztech-studios`. Render reads
   `render.yaml` from the repo and pre-fills everything:

   | Setting | Value |
   | --- | --- |
   | Runtime | Node |
   | Build command | `npm install && npm run build:pages` |
   | Start command | `node backend/render-api/server.mjs` |
   | Health check path | `/api/health` |

   *(No Blueprint? Create **New + → Web Service** and enter those three
   commands manually.)*
3. When prompted, fill in the two secret variables:
   - `MONGODB_URI` — the full Atlas connection string from Step 1
   - `ADMIN_PASSWORD` — the studio admin password (see Step 4 below)
4. Click **Apply** / **Create service**. First build takes ~2–3 minutes.

> **Free plan note:** the service sleeps after ~15 minutes of no traffic and
> wakes on the next visit (~30–60 s). Any paid plan keeps it always on.

---

## Step 3 — Verify it's connected

1. Open your Render URL (shown on the service page, e.g.
   `https://viztech-studios.onrender.com`) and add `/api/health`:

   ```json
   { "ok": true, "service": "viztech-render-api", "db": true, "dbName": "viztech" }
   ```

   `"db": true` = Atlas is connected. If it says `db: false`, the message in
   `dbError` tells you what to fix (usually the password encoding or Network
   Access).

2. Go to `/admin/` — the sign-in form appears (before this step it showed the
   "backend not reachable" panel).
3. On the homepage, click **Start a project** and submit a test brief → you
   get a reference number `VZ-INQ-XXXXXX` and it appears in
   `/admin/ → Inquiries`.

---

## Step 4 — Your admin account

The admin account is **not stored in the website or the database** — it lives
in Render's environment variables (that keeps it out of the code and out of
Atlas). Sign in at `https://your-site/admin/` with:

| Field | Value |
| --- | --- |
| **Username** | `admin` (from the `ADMIN_USERNAME` variable) |
| **Password** | whatever you set as `ADMIN_PASSWORD` |

**Suggested password** (generated for you, change it whenever — see below):

```
Cobalt-Quartz-Ember-75#
```

To set or change it: Render → your service → **Environment** → edit
`ADMIN_PASSWORD` → **Save & Deploy**. Changing the variable is enough; there
is no database user to update. Sessions are revoked by restarting the service
if you want to force a re-login.

---

## Step 5 — Point your domain at Render

1. Render → your service → **Settings → Custom Domains** → **Add** → enter
   `viztechstudios.online` (and optionally `www`).
2. Render shows the DNS records to create. In Namecheap → *Advanced DNS*:
   - `A record` `@` → Render's IP (e.g. `216.24.57.1` — use the one Render
     shows), or a `CNAME` if Render gives you one for the apex via ALIAS/ANAME.
   - `CNAME` `www` → `viztechstudios.onrender.com`.
3. Wait for DNS to propagate (usually minutes). Render issues a free TLS
   certificate automatically — keep **Enforce HTTPS** on.
4. Once the custom domain is live on Render, you can disable the old GitHub
   Pages deployment (repo → Settings → Pages → None, or delete
   `.github/workflows/deploy-pages.yml`) so the two hosts don't fight.
   Until then the Pages deploy simply keeps the old host updated — harmless.

---

## Step 6 — Day-to-day use

**Create a client portal account:**
`/admin/ → Clients →` fill in email, name, a password (min 8 chars) and
paste their project data JSON (same shape as `portal/clients/_sample.json`)
→ **Create client**. Share email + password with the client through a secure
channel. They sign in at `/portal/`.

**Manage inquiries:**
`/admin/ → Inquiries` — read the brief, move status
(`new → read → quoted → approved → archived`), keep internal notes, delete
when cleaned up.

**Inquiry emails:** the backend stores briefs in Atlas and shows them in the
dashboard — it does not send notification emails (no mail credentials are
configured, and nothing is simulated). If you want email alerts later, add a
free provider (e.g. Resend free tier) — ask and it can be wired in.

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

## Security notes

- Passwords (admin checks and client accounts) are hashed with
  PBKDF2-SHA256, 310,000 iterations + per-user salt; only hashes reach Atlas.
- Sessions are 256-bit bearer tokens; Atlas stores only their SHA-256 hash;
  7-day expiry; MongoDB's TTL index cleans them up.
- The admin password never appears in any frontend bundle — sign-in is
  validated server-side only.
- Rate limiting on login and inquiry endpoints (per IP).
- `/portal/data/*` (the access-code files) are served with `no-store`.
