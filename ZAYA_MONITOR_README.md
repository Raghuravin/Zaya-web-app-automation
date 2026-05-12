# Zaya Web App Monitoring - Playwright Automation

This project includes an automated Playwright script that monitors the Zaya web application's health and functionality. You can run it on a **recurring schedule**—for example with **Vercel Cron Jobs** or a **scheduled GitHub Actions workflow**—and it sends alerts to Microsoft Teams on successes and failures (configure as needed).

## Features

✅ **Recurring automated monitoring** - Hourly or custom schedule via Vercel Cron Jobs *or* a scheduled GitHub Actions workflow  
✅ **Login Verification** - Tests authentication with provided credentials  
✅ **Dashboard Verification** - Confirms dashboard loads without errors  
✅ **Navigation Testing** - Clicks left menu and navigates to Jobs section  
✅ **Error Detection** - Identifies and logs any UI/API errors  
✅ **Teams Notifications** - Sends detailed alerts to Microsoft Teams  
✅ **Detailed Logging** - Captures all test results and errors  

## Monitoring Flow

1. **Navigate to Login Page** - Verify login page loads
2. **Submit Credentials** - Log in with provided credentials
3. **Verify Dashboard** - Ensure dashboard loads and redirects work
4. **Test Navigation** - Click left menu and navigate to Jobs
5. **Check for Errors** - Detect any UI errors or failed requests
6. **Send Alert** - Report results to Microsoft Teams

## Recurring runs: terminology

The word “cron” is used in several products; they are **not** the same thing:

| Mechanism | What it is |
|-----------|------------|
| **Vercel Cron Jobs** | Vercel calls your **`/api/cron/zaya-monitor`** route on a schedule defined in **`vercel.json`**. This is Vercel’s scheduler, not Linux `crontab`. |
| **Scheduled GitHub Actions workflow** | A workflow under **`.github/workflows/`** with **`on.schedule`**. The workflow file uses **cron expression syntax** so GitHub knows *when* to start a job; runs execute on **GitHub-hosted runners**. This is **GitHub’s scheduler**, not Linux cron, not Vercel Cron Jobs, and not a server daemon. |

Use **only one** recurring timer in production so Teams is not notified twice per interval.

## Setup Instructions

### 1. Environment Variables Setup

You need to set these environment variables in your Vercel project (or as **GitHub Actions secrets** if you use only a scheduled workflow on GitHub — then `CRON_SECRET` is not required).

#### In `.env.local` (for local development):

```bash
ZAYA_EMAIL=prod_ndonthineni@saventech.com
ZAYA_PASSWORD=Vultus@123
TEAMS_WEBHOOK_URL=https://outlook.webhook.office.com/webhookb2/YOUR_TEAM_ID/YOUR_WEBHOOK_ID
CRON_SECRET=your-secure-random-string
```

#### On Vercel Dashboard:

1. Go to your Vercel project → Settings → Environment Variables
2. Add the following:
   - **ZAYA_EMAIL**: `prod_ndonthineni@saventech.com`
   - **ZAYA_PASSWORD**: `Vultus@123`
   - **TEAMS_WEBHOOK_URL**: Your Microsoft Teams webhook URL
   - **CRON_SECRET**: A secure random string (use a password generator)

### 2. Microsoft Teams Webhook Setup

To send alerts to Teams:

1. **Open Microsoft Teams** and go to your channel
2. **Click the three dots** (⋮) next to the channel name
3. **Select "Connectors"**
4. **Search for "Incoming Webhook"** and click Configure
5. **Give it a name** (e.g., "Zaya Monitor")
6. **Click Create**
7. **Copy the webhook URL**
8. **Add to Vercel Environment Variables** as `TEAMS_WEBHOOK_URL`

**Alternative method using Teams Admin:**
- Go to Microsoft Teams Admin Center
- In the left navigation, select **Teams apps** → **Manage apps**
- Search for and select **Incoming Webhook**
- Click **Open**
- Click **Add to a team**
- Select your channel and click **Set up a connector**

### 3. Vercel Cron Jobs (Option A)

`vercel.json` configures **Vercel Cron Jobs** (scheduled HTTP requests to your deployment):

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

**Schedule Explanation:**
- `0 * * * *` = Every hour at minute 0 (12:00 AM, 1:00 AM, 2:00 AM, etc.)

To change the schedule:
- `*/15 * * * *` = Every 15 minutes
- `0 */2 * * *` = Every 2 hours
- `30 8 * * *` = Daily at 8:30 AM
- `0 9 * * 1` = Every Monday at 9:00 AM

👉 Use [crontab.guru](https://crontab.guru) to validate the **expression** used in `vercel.json` (same syntax style as many schedulers).

### 4. Scheduled GitHub Actions workflow (Option B)

Run **`runZayaMonitor()`** directly on a GitHub runner (no `CRON_SECRET` required for this path). Typical steps:

1. **Repository secrets** (Settings → Secrets and variables → Actions): `ZAYA_EMAIL`, `ZAYA_PASSWORD`, `TEAMS_WEBHOOK_URL`.
2. **Workflow** (`.github/workflows/your-monitor.yml`): checkout, install Node + `pnpm`, `pnpm install`, then install the browser: `npx playwright install --with-deps chromium`.
3. **Run the script**, for example: `pnpm dlx tsx scripts/test-zaya-monitor.ts` (ensure `tsx` or `ts-node` is available), which calls `runZayaMonitor` from `lib/zaya-monitor.ts`.
4. **Schedule**: under `on:`, use `schedule: - cron: '0 * * * *'` for hourly **UTC**. This key is required by GitHub’s schema; it does **not** mean your repo is using Linux `crontab`—GitHub triggers the workflow on that timetable.

Add `workflow_dispatch` if you want manual runs. See GitHub’s docs for [scheduled events](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule) (limits and delays apply).

### 5. Deploy to Vercel

```bash
# Install dependencies
pnpm install

# Deploy
vercel deploy --prod
```

Or push to your connected GitHub repository - Vercel will auto-deploy.

## Local Testing

To test the monitoring script locally before deploying:

```bash
# Set environment variables
export ZAYA_EMAIL=prod_ndonthineni@saventech.com
export ZAYA_PASSWORD=Vultus@123
export TEAMS_WEBHOOK_URL=https://outlook.webhook.office.com/webhookb2/YOUR_WEBHOOK_URL
export CRON_SECRET=test-secret

# Run the development server
pnpm dev

# In another terminal, trigger the Vercel monitor endpoint manually
curl http://localhost:3000/api/cron/zaya-monitor \
  -H "Authorization: Bearer test-secret"
```

## File Structure

```
app/
├── api/
│   └── cron/
│       └── zaya-monitor/
│           └── route.ts          # HTTP endpoint for Vercel Cron Jobs
lib/
├── zaya-monitor.ts               # Playwright test automation
└── teams-notifier.ts             # Teams notification utility
vercel.json                        # Vercel Cron Jobs schedule (Option A)
.env.example                       # Environment variables template
```

## Monitoring Script Details

### `lib/zaya-monitor.ts`

The core monitoring script that:
- Launches headless Chromium browser
- Navigates to login page
- Fills in credentials and submits
- Waits for dashboard to load
- Clicks left menu and navigates to Jobs
- Checks for errors on all pages
- Captures network errors and page errors

### `lib/teams-notifier.ts`

Sends formatted alerts to Teams with:
- Status indicator (success/error/warning)
- Detailed error messages
- Timestamp of check
- Additional context details
- Color-coded card formatting

### `app/api/cron/zaya-monitor/route.ts`

HTTP route invoked by **Vercel Cron Jobs** that:
- Authenticates requests via CRON_SECRET
- Runs the Playwright test
- Returns detailed results
- Has 60-second timeout for test completion
- Handles errors gracefully

## Troubleshooting

### "Missing ZAYA_EMAIL or ZAYA_PASSWORD"
- Verify environment variables are set in Vercel Settings
- Check they're set to your production environment (not just preview)
- Restart your deployments after adding variables

### "Teams webhook URL not configured"
- Ensure TEAMS_WEBHOOK_URL is set in Vercel environment variables
- If not set, the script will log to console instead
- Check your Teams webhook URL is valid and hasn't expired

### Recurring run not starting

**If you use Vercel Cron Jobs:** Check Vercel → Functions logs, verify `vercel.json` and schedule, redeploy production, and ensure `CRON_SECRET` is set.

**If you use a scheduled GitHub Actions workflow:** Check the Actions tab, confirm the workflow file and `on.schedule` (UTC), repository secrets, and that `playwright install` ran. See GitHub’s docs for schedule limitations.

### Login fails
- Verify credentials are correct
- Check the Zaya app isn't in maintenance
- Ensure the login page URL hasn't changed
- Check for any IP restrictions or rate limiting

### Timeout errors
- Playwright test might be slow; increase timeout in `zaya-monitor.ts`
- Check network connectivity to Zaya app
- Verify browser can access `https://zaya.vultus.com`

## Monitoring Results

### Success Example

Teams notification shows:
```
✓ Status: SUCCESS
  Timestamp: 2024-01-15T14:00:00.000Z
  Logged In: true
  Dashboard Loaded: true
  Jobs Page Loaded: true
  Jobs Data Found: true
```

### Error Example

Teams notification shows:
```
✗ Status: ERROR - 2 errors detected
  Timestamp: 2024-01-15T15:00:00.000Z
  Errors:
    - Authentication error: Invalid credentials
    - Jobs page load timeout
```

## Performance Notes

- Each monitoring check takes **15-30 seconds** depending on network
- Browser headless mode uses minimal resources
- Vercel Cron has a 60-second timeout (plenty of buffer)
- No impact on main application performance

## Security

- ✅ Credentials stored as environment variables (never in code)
- ✅ CRON_SECRET prevents unauthorized calls to the Vercel monitor endpoint
- ✅ Teams webhook uses HTTPS
- ✅ No sensitive data logged to console in production
- ✅ Headless browser prevents memory issues

## Support & Maintenance

- **Check Logs**: Vercel Dashboard → Functions (if using Vercel); or GitHub → Actions (if using a scheduled workflow)
- **Manual Test (Vercel path)**: `curl` the `/api/cron/zaya-monitor` endpoint with the `CRON_SECRET` bearer token
- **Manual Test (GitHub path)**: `workflow_dispatch` or push a branch that runs the monitor job
- **Update Schedule (Vercel)**: Edit `schedule` in `vercel.json` and redeploy
- **Update Schedule (GitHub)**: Edit the workflow’s `on.schedule` cron expression (UTC)
- **Update Credentials**: Vercel env vars and/or GitHub Actions secrets

## Next Steps

1. ✅ Copy `.env.example` to `.env.local`
2. ✅ Fill in all required environment variables
3. ✅ Set up Microsoft Teams webhook
4. ✅ Choose **one** recurring option: Vercel Cron Jobs **or** a scheduled GitHub Actions workflow
5. ✅ Add secrets/variables (Vercel and/or GitHub) and deploy or commit the workflow
6. ✅ Run a manual test (curl endpoint or Actions), or wait for the next scheduled run
7. ✅ Verify Teams notification is received

---

**Last Updated:** 2024  
**Version:** 1.0.0
