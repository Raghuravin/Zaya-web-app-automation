# Zaya Web App Monitoring - Playwright Automation

This project includes an automated Playwright script that monitors the Zaya web application. Runs on a **schedule via GitHub Actions** (see `.github/workflows/zaya-monitor-hourly.yml`) or **locally** with `pnpm test:zaya-monitor`. Results are sent to **Microsoft Teams** on each run.

## Features

✅ **Scheduled monitoring** — hourly (or edit the workflow) on GitHub-hosted runners  
✅ **Login verification** — tests authentication with configured credentials  
✅ **Dashboard verification** — confirms dashboard loads without errors  
✅ **Navigation testing** — left menu and Jobs section  
✅ **Error detection** — captures UI errors where selectors match  
✅ **Teams notifications** — one card per run (pass or fail)  
✅ **Local runs** — `.env.local` + `pnpm test:zaya-monitor`  

## Monitoring Flow

1. Open the login page  
2. Submit credentials  
3. Verify dashboard / redirect  
4. Exercise navigation (menu → Jobs)  
5. Collect errors  
6. Post result to Teams  

## Setup

### 1. Environment variables

**Local:** copy `.env.example` to `.env.local` and set:

- `ZAYA_EMAIL` — Zaya login email  
- `ZAYA_PASSWORD` — Zaya password  
- `TEAMS_WEBHOOK_URL` — full Incoming Webhook URL from Teams  

**GitHub:** repo → **Settings → Secrets and variables → Actions** — same three names as **secrets**.

### 2. Microsoft Teams webhook

1. Teams → channel → **⋯** → **Connectors** (or your org’s flow)  
2. Add **Incoming Webhook**, name it (e.g. “Zaya Monitor”), create, **copy URL**  
3. Put the URL in `.env.local` and in `TEAMS_WEBHOOK_URL` secret on GitHub  

### 3. GitHub Actions schedule

Workflow: **`.github/workflows/zaya-monitor-hourly.yml`**

- Runs **every hour at minute 0 UTC** (edit the `schedule` block to change timing).  
- **Manual run:** Actions → *Zaya Monitor (hourly)* → **Run workflow**.  

See [GitHub: scheduled workflows](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule) for behavior and limits.

### 4. Local test

```bash
pnpm install
pnpm exec playwright install chromium
pnpm test:zaya-monitor
```

(`playwright install` is required once per machine; CI installs Chromium in the workflow.)

## Repository layout

```
lib/
├── zaya-monitor.ts      # Playwright automation + runZayaMonitor()
└── teams-notifier.ts   # Teams webhook payload
scripts/
├── load-env.ts         # Loads .env + .env.local for local runs
└── test-zaya-monitor.ts
.github/workflows/
└── zaya-monitor-hourly.yml
.env.example
```

## Troubleshooting

### Missing `ZAYA_EMAIL` / `ZAYA_PASSWORD`

Set them in `.env.local` (local) or Actions secrets (CI).

### Teams not receiving messages

Check `TEAMS_WEBHOOK_URL` is the real URL (not a placeholder). Run locally and watch the log for HTTP errors from the webhook request.

### Scheduled workflow not running

Confirm the workflow file is on the **default** branch, secrets exist, and review the Actions tab + [schedule limits](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule).

### Login or timeouts

Verify credentials, Zaya availability, and adjust timeouts in `lib/zaya-monitor.ts` if needed.

## Security

- Store credentials and webhook URL only in **`.env.local`** (gitignored) or **GitHub secrets**.  
- Do not commit real secrets.  

---

**Version:** 1.0.0  
