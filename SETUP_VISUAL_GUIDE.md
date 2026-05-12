# Zaya Monitor - Visual Setup Guide

A visual walkthrough of the setup process with screenshots and detailed instructions.

## Step 1: Create Microsoft Teams Webhook

### In Microsoft Teams:

```
Teams Channel
    ↓
    Click ⋮ (three dots)
    ↓
    Select "Connectors"
    ↓
    Search "Incoming Webhook"
    ↓
    Click "Configure"
    ↓
    Name: "Zaya Monitor"
    ↓
    Click "Create"
    ↓
    📋 COPY WEBHOOK URL
    ↓
    Click "Done"
```

**Result:** You now have a webhook URL like:
```
https://outlook.webhook.office.com/webhookb2/abc123...@organization.webhook.office.com/IncomingWebhook/xyz789...
```

Save this URL - you'll need it next.

---

## Step 2: Add Environment Variables to Vercel

### In Vercel Dashboard:

```
Vercel Dashboard
    ↓
    Click "Settings" (top right)
    ↓
    Go to "Environment Variables" (left sidebar)
    ↓
    Click "Add New" (+)
    ↓
    Fill in:
        Name: ZAYA_EMAIL
        Value: prod_ndonthineni@saventech.com
        Environment: Production
    ↓
    Click "Save"
    ↓
    Repeat for each variable...
```

### Variables to Add:

| Variable | Value |
|----------|-------|
| `ZAYA_EMAIL` | `prod_ndonthineni@saventech.com` |
| `ZAYA_PASSWORD` | `Vultus@123` |
| `TEAMS_WEBHOOK_URL` | Your webhook URL from Step 1 |
| `CRON_SECRET` | Random string (use password generator) |

**Visual Example:**

```
┌─────────────────────────────────────────┐
│ Environment Variables                   │
├─────────────────────────────────────────┤
│ ✓ ZAYA_EMAIL                            │
│   prod_ndonthineni@saventech.com       │
│   Production                            │
├─────────────────────────────────────────┤
│ ✓ ZAYA_PASSWORD                         │
│   ••••••••••••                          │
│   Production                            │
├─────────────────────────────────────────┤
│ ✓ TEAMS_WEBHOOK_URL                     │
│   https://outlook.webhook.office.com... │
│   Production                            │
├─────────────────────────────────────────┤
│ ✓ CRON_SECRET                           │
│   abc123xyz789def456...                │
│   Production                            │
└─────────────────────────────────────────┘
```

---

## Step 3: Deploy to Vercel

### Option A: Auto-Deploy (Recommended)

```
GitHub Repository
    ↓
    git push origin main
    ↓
    ↓ (Automatic)
    ↓
Vercel Detects Change
    ↓
    Builds project
    ↓
    Deploys to production
    ↓
✅ Ready (shows in dashboard)
```

### Option B: Manual Deploy

```
Terminal
    ↓
    vercel deploy --prod
    ↓
    Confirm when prompted
    ↓
Vercel Builds
    ↓
    Deploys
    ↓
✅ Ready
```

---

## Step 4: Verify Deployment

### Check Vercel Dashboard:

```
Vercel Project
    ↓
    Look for green checkmark
    ↓
    Status: "Ready"
    ↓
    Recent deployment shows ✅
```

### Test the Cron Endpoint:

**Open terminal and run:**

```bash
curl https://your-project.vercel.app/api/cron/zaya-monitor \
  -H "Authorization: Bearer YOUR_CRON_SECRET"
```

**Expected Response:**

```json
{
  "success": true,
  "timestamp": "2024-01-15T14:00:00.000Z",
  "errorCount": 0,
  "errors": [],
  "details": {
    "loginPageLoaded": true,
    "loggedIn": true,
    "dashboardLoaded": true,
    "jobsPageLoaded": true,
    "jobsDataFound": true
  }
}
```

---

## Step 5: Check Teams Notification

### In Your Teams Channel:

```
Teams Channel
    ↓
    Look for new message
    ↓
    From: Zaya Monitor (webhook)
    ↓
┌─────────────────────────────────────┐
│ Zaya Monitoring - Success ✅        │
├─────────────────────────────────────┤
│ Status: SUCCESS                     │
│                                     │
│ Timestamp: 2024-01-15 14:00:00     │
│                                     │
│ Details:                            │
│  • Logged In: ✓ true               │
│  • Dashboard Loaded: ✓ true        │
│  • Jobs Page Loaded: ✓ true        │
│  • Jobs Data Found: ✓ true         │
└─────────────────────────────────────┘
```

---

## Complete Setup Timeline

```
Time 0s:    Start setup
Time 1m:    Create Teams webhook
Time 2m:    Add environment variables to Vercel
Time 3m:    Deploy (git push or vercel deploy)
Time 4m:    Vercel builds and deploys (2-3 min wait)
Time 7m:    Deployment ready
Time 8m:    Test cron endpoint
Time 9m:    Verify Teams notification received
Time 10m:   Setup complete! ✅

Total: ~10 minutes
```

---

## Monitoring Schedule Visualization

```
Times when monitoring runs:

12:00 AM ✓
 1:00 AM ✓
 2:00 AM ✓
 3:00 AM ✓
 4:00 AM ✓
...
11:00 PM ✓

Every hour, at :00 minutes
```

---

## Error Notification Example

```
┌─────────────────────────────────────┐
│ Zaya Monitoring - Alert ⚠️          │
├─────────────────────────────────────┤
│ Status: ERROR                       │
│ 2 error(s) detected                 │
│                                     │
│ Timestamp: 2024-01-15 15:30:00     │
│                                     │
│ Errors:                             │
│ • Login timeout - page did not      │
│   redirect after submission         │
│ • Dashboard load timeout            │
│                                     │
│ Details:                            │
│  • Logged In: ✗ false              │
│  • Dashboard Loaded: ✗ false       │
│  • Jobs Page Loaded: ✗ false       │
└─────────────────────────────────────┘
```

---

## Troubleshooting Flowchart

```
Issue: Nothing happening?

   ↓
   
Is deployment successful?
   ├─ No  → Check Vercel dashboard for build errors
   └─ Yes ↓

Are environment variables set?
   ├─ No  → Add all 4 variables to Vercel settings
   └─ Yes ↓

Cron test returns error?
   ├─ Yes → Check error message in response
   └─ No  ↓

No Teams notification?
   ├─ Yes → Verify webhook URL in Teams
   └─ No  ↓

✅ Everything working!
```

---

## File Structure After Setup

```
your-project/
├── .github/
│   └── workflows/
│       └── test-zaya-monitor.yml      (GitHub Actions CI/CD)
├── app/
│   └── api/
│       └── cron/
│           └── zaya-monitor/
│               └── route.ts            (Vercel cron endpoint)
├── docs/
│   ├── QUICKSTART.md                  (5-min setup)
│   ├── TEAMS_WEBHOOK_SETUP.md         (Teams details)
│   └── ...
├── lib/
│   ├── zaya-monitor.ts                (Playwright test)
│   └── teams-notifier.ts              (Teams notifications)
├── scripts/
│   └── test-zaya-monitor.ts           (Manual test)
├── .env.example                       (Template)
├── DEPLOYMENT_CHECKLIST.md            (Verify checklist)
├── IMPLEMENTATION_SUMMARY.md          (Overview)
├── SETUP_VISUAL_GUIDE.md             (This file)
├── ZAYA_MONITOR_README.md            (Full guide)
├── vercel.json                        (Cron config)
└── ...
```

---

## Key Vercel Concepts

### What is Vercel Cron?

```
Your Function
    ↓
    Stored on Vercel's servers
    ↓
    Executed automatically at scheduled times
    ↓
    No need for external scheduler
    ↓
    Perfect for automated monitoring
```

### What is CRON_SECRET?

```
Protects your cron endpoint:

Request without secret:
    ↓ 401 Unauthorized ✗

Request with secret:
    ↓ 200 OK ✓

Prevents unauthorized triggering
```

### What is the TEAMS_WEBHOOK_URL?

```
Direct link to your Teams channel:

curl to webhook URL
    ↓
    Message sent to Teams
    ↓
    Appears in channel instantly
    ↓
    No need for email or API calls
```

---

## Quick Reference Card

**Print this for your desk:**

```
┌────────────────────────────────────────┐
│      ZAYA MONITOR - QUICK REF          │
├────────────────────────────────────────┤
│                                        │
│  ✓ Teams Webhook Created              │
│  ✓ Environment Vars Added              │
│  ✓ Code Deployed                      │
│  ✓ Test Successful                    │
│                                        │
│  Monitoring Status: ACTIVE             │
│  Next Check: [Today + 1 hour]         │
│  Alert Channel: Your Teams Channel     │
│                                        │
│  To View Logs:                         │
│    Vercel → Functions → Logs           │
│                                        │
│  To Change Schedule:                   │
│    Edit vercel.json → Redeploy        │
│                                        │
│  To Test Manually:                     │
│    curl {endpoint} \                   │
│      -H "Authorization: Bearer {key}"  │
│                                        │
│  Support: See README.md                │
│                                        │
└────────────────────────────────────────┘
```

---

## Success Indicators

After setup, you should see:

✅ **In Vercel Dashboard:**
- Green checkmark next to latest deployment
- Cron job shows in function logs

✅ **In Teams Channel:**
- Webhook added notification
- First test notification received

✅ **In Logs:**
- No errors in function execution
- Clear success/failure status

✅ **On Your Calendar:**
- Notifications arriving hourly
- Consistent timestamps

---

## Next Steps After Initial Setup

1. **Let it run for a few hours** - Verify notifications are consistent
2. **Check logs weekly** - Look for any patterns in errors
3. **Review Zaya app** - Ensure login still works manually
4. **Update credentials** - If they change, update in Vercel
5. **Adjust schedule** - If needed, modify cron in vercel.json

---

## Getting Help

| Issue | Resource |
|-------|----------|
| Webhook setup | `docs/TEAMS_WEBHOOK_SETUP.md` |
| Quick start | `docs/QUICKSTART.md` |
| Full guide | `ZAYA_MONITOR_README.md` |
| Deployment | `DEPLOYMENT_CHECKLIST.md` |
| Troubleshooting | `ZAYA_MONITOR_README.md` (bottom section) |

---

**You're all set! The monitoring is now running automatically.** 🎉

Your Zaya application is being monitored every hour, and you'll receive Teams notifications on any issues.

---

**Version:** 1.0.0  
**Last Updated:** 2024
