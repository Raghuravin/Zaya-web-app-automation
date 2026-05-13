# Implementation summary

## What runs

1. **`lib/zaya-monitor.ts`** — Playwright opens Zaya, logs in, checks dashboard and Jobs navigation, builds a result object, calls **`sendTeamsNotification`** once per run (pass or fail).
2. **`lib/teams-notifier.ts`** — POSTs a MessageCard-style payload to `TEAMS_WEBHOOK_URL`.
3. **`scripts/test-zaya-monitor.ts`** — Local/CI entry: loads `.env` / `.env.local`, runs `runZayaMonitor()`.
4. **`.github/workflows/zaya-monitor-hourly.yml`** — Installs deps + Chromium, runs `pnpm test:zaya-monitor` on a timetable (UTC). Secrets: `ZAYA_EMAIL`, `ZAYA_PASSWORD`, `TEAMS_WEBHOOK_URL`.
5. **`.github/workflows/test-zaya-monitor.yml`** — Lightweight CI on push/PR (config/file checks).

## Flow (high level)

```
GitHub Actions (scheduled or manual)
  → pnpm test:zaya-monitor
    → runZayaMonitor()
      → Playwright (login + checks)
      → sendTeamsNotification(...)
```

## Configuration

| Where | What |
|--------|------|
| `.env.local` | Local secrets (gitignored) |
| GitHub Actions secrets | Same three vars for CI |

## Changing the schedule

Edit **`on.schedule`** in `zaya-monitor-hourly.yml`. See GitHub’s docs for [workflow schedules](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule).

## References

- [ZAYA_MONITOR_README.md](ZAYA_MONITOR_README.md)
- [docs/QUICKSTART.md](docs/QUICKSTART.md)
