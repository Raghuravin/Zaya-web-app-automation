# Zaya Monitor - Quick Start

## Overview

- **Local:** `.env.local` with `ZAYA_EMAIL`, `ZAYA_PASSWORD`, `TEAMS_WEBHOOK_URL` → `pnpm test:zaya-monitor`
- **Scheduled:** GitHub Actions — `.github/workflows/zaya-monitor-hourly.yml` (hourly UTC; edit `schedule` to change)

## 1) Teams webhook (≈2 min)

1. Teams → channel → **⋯** → **Connectors** → **Incoming Webhook** → configure → copy URL.  
2. Put that URL in `.env.local` as `TEAMS_WEBHOOK_URL`.

Details: [TEAMS_WEBHOOK_SETUP.md](./TEAMS_WEBHOOK_SETUP.md)

## 2) GitHub secrets (CI)

Repo → **Settings → Secrets and variables → Actions** → add:

| Secret | Purpose |
|--------|---------|
| `ZAYA_EMAIL` | Zaya login |
| `ZAYA_PASSWORD` | Zaya password |
| `TEAMS_WEBHOOK_URL` | Same webhook URL as local |

## 3) Local run

```bash
pnpm install
pnpm exec playwright install chromium
pnpm test:zaya-monitor
```

## 4) Change how often CI runs

Edit **`.github/workflows/zaya-monitor-hourly.yml`** → `on.schedule`.  
Times are **UTC**. See GitHub: [workflow schedules](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule).

Manual run: **Actions** → **Zaya Monitor (hourly)** → **Run workflow**.

## Troubleshooting

- **Missing env:** set all three variables locally or as secrets on GitHub.  
- **No Teams message:** confirm webhook URL is the full URL Teams gave you (not a placeholder).  
- **Workflow not firing:** workflow file must be on the **default** branch; check Actions tab and schedule docs.  

## Full guide

[ZAYA_MONITOR_README.md](../ZAYA_MONITOR_README.md)
