# Setup (visual guide)

> For the current setup, follow **[ZAYA_MONITOR_README.md](ZAYA_MONITOR_README.md)** and **[docs/QUICKSTART.md](docs/QUICKSTART.md)**.  
> Scheduling is done only via **GitHub Actions** (`.github/workflows/zaya-monitor-hourly.yml`).

## One-page flow

```text
Teams Incoming Webhook  ──►  TEAMS_WEBHOOK_URL  ──►  lib/teams-notifier.ts
                                    ▲
GitHub secrets / .env.local ──►  runZayaMonitor()  ◄──  lib/zaya-monitor.ts
                                    ▲
                         GitHub Actions hourly job
                         (pnpm test:zaya-monitor)
```

## Checklist

1. Create webhook in Teams; copy URL.  
2. Put URL + Zaya credentials in **GitHub Actions secrets** (and `.env.local` for local runs).  
3. Push `zaya-monitor-hourly.yml` to the **default** branch.  
4. Run **Actions → Zaya Monitor (hourly) → Run workflow** once to verify.  
5. Confirm a message appears in Teams.

Older diagrams in this repo that mention Vercel, `vercel.json`, or `/api/cron` are **obsolete** and were removed from the codebase.
