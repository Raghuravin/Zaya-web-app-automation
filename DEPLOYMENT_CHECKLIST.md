# Zaya Monitor — Deployment checklist

Use this before relying on **GitHub Actions** + Teams in production.

## Repository

- [ ] Code on GitHub; **default branch** includes `.github/workflows/zaya-monitor-hourly.yml`
- [ ] `.env.local` is **not** committed (gitignored)

## GitHub Actions secrets

Settings → **Secrets and variables** → **Actions**:

- [ ] `ZAYA_EMAIL`
- [ ] `ZAYA_PASSWORD`
- [ ] `TEAMS_WEBHOOK_URL` (full Incoming Webhook URL from Teams)

## Local smoke test (optional)

```bash
pnpm install
pnpm exec playwright install chromium
pnpm test:zaya-monitor
```

- [ ] Run completes (pass or fail is ok for smoke test)
- [ ] Teams receives a card when `TEAMS_WEBHOOK_URL` is correct

## CI verification

- [ ] **Actions** → **Zaya Monitor (hourly)** → **Run workflow** succeeds
- [ ] Teams shows a notification for that run

## Schedule

- [ ] Open `.github/workflows/zaya-monitor-hourly.yml` and confirm `on.schedule` matches the **UTC** timing you want
- [ ] Read [GitHub schedule docs](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule) for delays/limits

## After go-live

- [ ] Watch Teams for the next few scheduled runs
- [ ] On failure, inspect the failed job log in Actions

---

More detail: [ZAYA_MONITOR_README.md](ZAYA_MONITOR_README.md) · [docs/QUICKSTART.md](docs/QUICKSTART.md)
