# Zaya Monitor — Start here

Playwright checks Zaya login and posts **every run** to Microsoft Teams.  
**Schedule:** GitHub Actions (`.github/workflows/zaya-monitor-hourly.yml`, hourly UTC by default).  
**Local:** `pnpm test:zaya-monitor` with `.env.local`.

---

## Quick setup

### 1. Teams webhook (~2 min)

Channel → **⋯** → **Connectors** → **Incoming Webhook** → create → copy URL.

### 2. `.env.local` (local only, gitignored)

Copy from [`.env.example`](../.env.example). Set:

- `ZAYA_EMAIL`, `ZAYA_PASSWORD`, `TEAMS_WEBHOOK_URL` (real webhook URL)

### 3. GitHub (for hourly CI)

**Settings → Secrets and variables → Actions:** same three names as secrets.

### 4. Verify

```bash
pnpm install
pnpm exec playwright install chromium
pnpm test:zaya-monitor
```

Or: **Actions → Zaya Monitor (hourly) → Run workflow**

---

## Useful files

| File | Purpose |
|------|---------|
| [lib/zaya-monitor.ts](../lib/zaya-monitor.ts) | Playwright + `runZayaMonitor()` |
| [lib/teams-notifier.ts](../lib/teams-notifier.ts) | Teams webhook |
| [.github/workflows/zaya-monitor-hourly.yml](../.github/workflows/zaya-monitor-hourly.yml) | Scheduled + manual CI |
| [ZAYA_MONITOR_README.md](../ZAYA_MONITOR_README.md) | Full documentation |
| [docs/QUICKSTART.md](QUICKSTART.md) | Short setup |

---

## FAQ

**How often does CI run?**  
Default: every hour at `:00` UTC. Change the `schedule` block in `zaya-monitor-hourly.yml`.

**Where are logs?**  
GitHub → **Actions** → select a *Zaya Monitor (hourly)* run.

---

**Next:** [docs/QUICKSTART.md](QUICKSTART.md) or [ZAYA_MONITOR_README.md](../ZAYA_MONITOR_README.md)
