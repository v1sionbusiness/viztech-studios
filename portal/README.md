# Client portal — owner guide

A private, per-client project page behind a real login — shipped as part of a
static website.

- **Clients log in at** `https://viztechstudios.online/portal/` with a personal
  **Access ID** (like `VZ-4KP9QA`) and an **access code**.
- Each client's data (projects, milestones, deliverables, announcements,
  invoices, history) is encrypted with **AES-256-GCM** before it is published.
  The key is derived from that client's access code with
  **PBKDF2-SHA256, 310,000 iterations** — the code itself is never stored on
  the site, in this repository, or on any server.
- The data **decrypts only in the client's browser**, after the correct code is
  entered. A wrong code cannot open the file — there is nothing to hack around.

## Add a client

```bash
bun run portal:new "Client or Company Name" client@email.example
# -> creates portal/clients/VZ-XXXXXX.json (edit this file with real data)
# -> records the access code in portal/codes.json
# -> prints the Access ID + code to send the client by email
```

Edit `portal/clients/VZ-XXXXXX.json` — it is plain, readable JSON:

| Field | What goes in it |
| --- | --- |
| `client.name` / `client.company` | Who the page belongs to |
| `projects[].name`, `status`, `summary` | One object per project |
| `projects[].milestones[]` | `{title, status: "done" \| "current" \| "next", date?, note?}` — progress is computed from these |
| `projects[].deliverables[]` | `{title, date?, url?, note?}` — builds, staging links, files |
| `announcements[]` | `{date, title, body}` — shown newest first |
| `invoices[]` | `{number, date, amount, currency, status: "draft" \| "sent" \| "paid", note?}` — records only |
| `history[]` | `{date, event}` — the delivery log |

Dates are ISO (`2026-11-29`). Statuses drive the chips and progress bars.

## Publish changes

```bash
bun run portal:build     # encrypts every portal/clients/*.json into public/portal/
git add public/portal
git commit -m "Portal: update <client>"
git push                 # auto-deploys
```

`portal:build` also writes `public/portal/clients.json` (the public manifest —
**Access IDs only**, no names) and removes encrypted files for deleted clients.

## Revoke or rotate a client's access

1. Change (or delete) the code in `portal/codes.json`.
2. `bun run portal:build`, commit `public/portal`, push.
3. Email the client the new code. Old codes stop working immediately — the
   re-encrypted file cannot be opened with them.

Deleting a client entirely: remove `portal/clients/<ID>.json`, run
`portal:build` (the encrypted file is deleted), commit, push.

## Security model — read this once

- `portal/clients/` and `portal/codes.json` are **git-ignored and must never be
  committed**: they hold client data and the access codes. **Keep private
  backups** — if you lose `codes.json`, the codes are gone.
- Only encrypted files (`public/portal/**`) are committed and deployed.
- The encryption key never exists on the server side, so a hosting compromise
  exposes ciphertext only.
- Codes are generated long and random (100+ bits). Never replace one with
  something a human chose. Client names never appear in the public manifest.
- Failed logins are inherently slow (PBKDF2 at 310k iterations runs ~0.2–0.5 s
  per attempt, in the visitor's own browser) and the page adds a short cool-down
  after errors.

## Upgrade path — full accounts (optional)

This folder is the Pages-native mode. The repository also ships a real backend —
**`backend/portal-api`** (a Cloudflare Worker + D1 database) that upgrades the
portal to per-client accounts with server-side sessions, an admin API for
creating clients and issuing passwords, and the same dashboard UI on
`/portal/` (the login switches automatically once the worker URL is wired in).
See `backend/portal-api/README.md` for the ~10-minute deploy.
