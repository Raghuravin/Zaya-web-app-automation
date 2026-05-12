# Zaya Monitor - Quick Start Guide

Get your Zaya monitoring up and running in 5 minutes.

## Recurring runs (quick terminology)

- **Vercel Cron Jobs** — Vercel calls your deployed **`/api/cron/zaya-monitor`** on a timetable from **`vercel.json`**. Not Linux `crontab`.
- **Scheduled GitHub Actions workflow** — A workflow with **`on.schedule`**. The YAML uses **cron expression syntax** for *when* GitHub starts a run; it is **GitHub’s scheduler**, not Linux cron or Vercel Cron Jobs.

Use **one** recurring method in production so Teams does not get duplicate alerts.

## ⚡ 5-Minute Setup

### 1️⃣ Get Microsoft Teams Webhook URL (2 min)

1. Open Microsoft Teams → your channel
2. Click three dots (⋮) → **Connectors**
3. Search "Incoming Webhook" → **Configure**
4. Name it "Zaya Monitor" → **Create**
5. **Copy the webhook URL** (long https link)

👉 **See detailed guide**: [TEAMS_WEBHOOK_SETUP.md](./TEAMS_WEBHOOK_SETUP.md)

### 2️⃣ Add Environment Variables to Vercel (2 min)

1. Go to your **Vercel Dashboard**
2. Click **Settings** → **Environment Variables**
3. Add these variables:

| Name | Value |
|------|-------|
| `ZAYA_EMAIL` | `prod_ndonthineni@saventech.com` |
| `ZAYA_PASSWORD` | `Vultus@123` |
| `TEAMS_WEBHOOK_URL` | Paste your webhook URL from step 1 |
| `CRON_SECRET` | Generate a random string (use password generator) |

4. Select **Production** environment
5. Click **Save**

### 3️⃣ Deploy to Vercel (1 min)

```bash
# If you haven't already pushed to GitHub
git push origin main

# Or deploy directly (if not connected to GitHub)
vercel deploy --prod
```

**That's it!** ✅ Your monitoring is now active.

## 🧪 Verify It's Working

### Option A: Wait for the next scheduled run

- **If you use Vercel Cron Jobs:** The job runs every hour (e.g., 1:00 UTC, 2:00 UTC — see your `vercel.json` expression).
- **If you use a scheduled GitHub Actions workflow:** Runs follow the workflow’s **`on.schedule`** (UTC); see [GitHub’s scheduled events docs](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule).
- You get a Teams notification when a run completes.

### Option B: Test Immediately (Recommended)

```bash
# Set environment variables locally
export ZAYA_EMAIL=prod_ndonthineni@saventech.com
export ZAYA_PASSWORD=Vultus@123
export TEAMS_WEBHOOK_URL=https://outlook.webhook.office.com/webhookb2/YOUR_WEBHOOK_URL
export CRON_SECRET=your-random-secret

# Run dev server
pnpm dev

# In another terminal, trigger the monitoring
curl http://localhost:3000/api/cron/zaya-monitor \
  -H "Authorization: Bearer your-random-secret"
```

You should see:
- ✅ A message in your terminal showing test progress
- ✅ A notification in your Teams channel with results

## 📋 What Gets Monitored

On each scheduled run, the script:

1. **Logs into Zaya** with the provided credentials
2. **Checks dashboard** loads without errors
3. **Navigates to Jobs** section
4. **Verifies data** loaded successfully
5. **Sends results** to Teams

### Alert Examples

**✅ Success Alert:**
```
Zaya Monitoring - Success
Status: SUCCESS
Logged In: true
Dashboard Loaded: true
Jobs Page Loaded: true
```

**❌ Error Alert:**
```
Zaya Monitoring - Alert
Status: ERROR
Errors:
- Authentication error: Invalid credentials
- Dashboard load timeout
```

## 🔄 Change monitoring schedule (Vercel Cron Jobs)

Edit `vercel.json`:

```json
{
  "crons": [
    {
      "path": "/api/cron/zaya-monitor",
      "schedule": "0 * * * *"
    }
  ]
}
```

**Common schedules:**

| Schedule | Frequency |
|----------|-----------|
| `0 * * * *` | Every hour |
| `*/15 * * * *` | Every 15 minutes |
| `0 */2 * * *` | Every 2 hours |
| `0 6 * * *` | Daily at 6 AM |
| `0 */4 * * 1-5` | Every 4 hours on weekdays |

👉 Use [crontab.guru](https://crontab.guru) to test **schedule expressions** (Vercel and GitHub both use this style for the time fields).

**GitHub Actions:** Edit the **`on.schedule`** block in your workflow file (`cron:` is GitHub’s required syntax for UTC timing—not Linux `crontab`).

## 🔐 Keep Credentials Safe

- ✅ **DO**: Store in Vercel environment variables and/or **GitHub Actions secrets** (for scheduled workflows)
- ✅ **DO**: Use `CRON_SECRET` to protect the **`/api/cron/zaya-monitor`** endpoint when using Vercel
- ❌ **DON'T**: Commit credentials to GitHub
- ❌ **DON'T**: Share webhook URLs in public channels

## 🚨 Troubleshooting

### "Missing ZAYA_EMAIL or ZAYA_PASSWORD"
→ Check environment variables in Vercel Settings. Redeploy after adding.

### No Teams notification appearing
→ Verify TEAMS_WEBHOOK_URL is correct. Test with curl first.

### Vercel Cron Jobs not running
→ Check Vercel dashboard logs. Ensure `vercel.json` exists and you redeployed.

### Scheduled GitHub Actions workflow not running
→ Check the Actions tab, repository secrets, `on.schedule` (UTC), and [GitHub schedule limits](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule).

### Login fails with correct credentials
→ Check if the Zaya app is accessible and not in maintenance mode.

## 📚 Full Documentation

- [ZAYA_MONITOR_README.md](../ZAYA_MONITOR_README.md) - Complete setup guide (Vercel + GitHub scheduling)
- [TEAMS_WEBHOOK_SETUP.md](./TEAMS_WEBHOOK_SETUP.md) - Teams webhook details
- [Vercel Cron Jobs](https://vercel.com/docs/cron-jobs)
- [GitHub Actions scheduled events](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule)

## ✅ Checklist

Before considering setup complete:

- [ ] Teams webhook URL created
- [ ] All 4 environment variables added to Vercel
- [ ] Code deployed to Vercel
- [ ] Manual test successful (or wait 1 hour)
- [ ] Teams notification received
- [ ] Monitoring schedule verified

## 🎯 Next Steps

1. **Monitor regularly** - Check Teams channel for alerts
2. **Update credentials** - Change them in Vercel if needed
3. **Adjust schedule** — `vercel.json` (Vercel Cron Jobs) or the workflow’s `on.schedule` (GitHub Actions, UTC)
4. **Review logs** - Check Vercel dashboard for any issues

---

**Need help?** Check the full [ZAYA_MONITOR_README.md](../ZAYA_MONITOR_README.md) or Microsoft Teams webhook [setup guide](./TEAMS_WEBHOOK_SETUP.md).

**Version**: 1.0.0  
**Last Updated**: 2024
