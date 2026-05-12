# Zaya Monitor - Deployment Checklist

Use this checklist to ensure everything is properly configured before deploying to Vercel.

## Pre-Deployment ✓

### Local Setup
- [ ] Playwright installed (`pnpm add -D playwright`)
- [ ] All source files created:
  - [ ] `lib/zaya-monitor.ts`
  - [ ] `lib/teams-notifier.ts`
  - [ ] `app/api/cron/zaya-monitor/route.ts`
- [ ] Configuration files exist:
  - [ ] `vercel.json`
  - [ ] `.env.example`
  - [ ] `ZAYA_MONITOR_README.md`
  - [ ] `docs/TEAMS_WEBHOOK_SETUP.md`
  - [ ] `docs/QUICKSTART.md`

### Local Testing
- [ ] Copy `.env.example` to `.env.local`
- [ ] Fill in all credentials:
  - [ ] `ZAYA_EMAIL=prod_ndonthineni@saventech.com`
  - [ ] `ZAYA_PASSWORD=Vultus@123`
  - [ ] `TEAMS_WEBHOOK_URL=` (get from Teams)
  - [ ] `CRON_SECRET=` (generate random string)
- [ ] Test locally:
  ```bash
  pnpm dev
  curl http://localhost:3000/api/cron/zaya-monitor \
    -H "Authorization: Bearer YOUR_CRON_SECRET"
  ```
- [ ] Verify test runs without errors
- [ ] Check Teams notification received (if webhook provided)

## GitHub Setup ✓

### Repository
- [ ] Code pushed to GitHub main branch
- [ ] `.env.local` is NOT committed (check `.gitignore`)
- [ ] `node_modules/` is NOT committed
- [ ] All source files are committed:
  - [ ] `lib/zaya-monitor.ts`
  - [ ] `lib/teams-notifier.ts`
  - [ ] `app/api/cron/zaya-monitor/route.ts`
  - [ ] `vercel.json`

## Vercel Configuration ✓

### Project Connection
- [ ] Vercel project created or connected
- [ ] GitHub repository linked to Vercel
- [ ] Project is set to auto-deploy on push

### Environment Variables

Add these in Vercel Dashboard → Settings → Environment Variables:

**Variable 1:**
- [ ] Name: `ZAYA_EMAIL`
- [ ] Value: `prod_ndonthineni@saventech.com`
- [ ] Environment: Production (or All)

**Variable 2:**
- [ ] Name: `ZAYA_PASSWORD`
- [ ] Value: `Vultus@123`
- [ ] Environment: Production (or All)

**Variable 3:**
- [ ] Name: `TEAMS_WEBHOOK_URL`
- [ ] Value: Your Teams webhook URL
- [ ] Environment: Production (or All)
- [ ] Note: Starts with `https://outlook.webhook.office.com/`

**Variable 4:**
- [ ] Name: `CRON_SECRET`
- [ ] Value: A secure random string (32+ characters recommended)
- [ ] Environment: Production (or All)
- [ ] Keep this secret - used to authorize cron endpoint

### Generation 3 (App Router)
- [ ] Project uses Next.js 13+ (check package.json)
- [ ] Using App Router (not Pages Router)
- [ ] `app/` directory exists with proper structure

## Pre-Deployment Testing ✓

### Verify Build
- [ ] Run `pnpm build` locally and it succeeds
- [ ] No TypeScript errors
- [ ] No warning about missing environment variables in build output

### Test Cron Endpoint
```bash
# After environment variables are set in Vercel
curl https://your-project.vercel.app/api/cron/zaya-monitor \
  -H "Authorization: Bearer YOUR_CRON_SECRET"
```

- [ ] Returns 200 status
- [ ] Shows test results in response
- [ ] Teams notification received (if webhook configured)

## Deployment ✓

### Option A: Auto-Deploy via GitHub
- [ ] Push latest code: `git push origin main`
- [ ] Wait 2-3 minutes for Vercel to deploy
- [ ] Check Vercel dashboard for "Ready" status

### Option B: Manual Deploy
- [ ] Run: `vercel deploy --prod`
- [ ] Confirm production deployment
- [ ] Wait for "Ready" status

## Post-Deployment ✓

### Verify Deployment
- [ ] Vercel dashboard shows "Ready" status
- [ ] All environment variables are set
- [ ] No error in Function Logs

### Test Cron Job

**Immediate Test:**
```bash
curl https://your-project.vercel.app/api/cron/zaya-monitor \
  -H "Authorization: Bearer YOUR_CRON_SECRET"
```
- [ ] Returns 200 with test results
- [ ] Teams notification received

**Wait for Scheduled Execution:**
- [ ] Note the current hour
- [ ] Cron runs at top of next hour
- [ ] Check Vercel Function Logs after scheduled time
- [ ] Check Teams channel for notification

### Monitor Results

First scheduled run (within next hour):
- [ ] Cron job executes
- [ ] Teams notification appears
- [ ] Details show:
  - [ ] Success or error status
  - [ ] Timestamp of execution
  - [ ] Error messages (if any)

## Ongoing Monitoring ✓

### Weekly Tasks
- [ ] Check Teams channel for alerts
- [ ] Review any error notifications
- [ ] Verify login is still working (check Zaya app)

### Monthly Tasks
- [ ] Review Vercel Function Logs
- [ ] Check for any patterns in failures
- [ ] Update credentials if they change
- [ ] Verify webhook URL is still active

### If Issues Arise

**Cron not running:**
- [ ] Check `vercel.json` exists in root
- [ ] Check schedule format is correct
- [ ] Redeploy with `vercel deploy --prod`
- [ ] Wait for next scheduled time

**Teams notifications not received:**
- [ ] Verify webhook URL is correct
- [ ] Test webhook with curl
- [ ] Check webhook hasn't been deleted in Teams
- [ ] Regenerate webhook in Teams if needed

**Login failures:**
- [ ] Verify credentials are still correct
- [ ] Check Zaya app is not in maintenance
- [ ] Verify login URL hasn't changed
- [ ] Check for any IP restrictions

## Useful Commands

```bash
# View live logs
vercel logs

# View cron job execution history
vercel logs --function zaya-monitor

# Deploy production
vercel deploy --prod

# Check environment variables
vercel env list

# Test cron immediately
curl https://your-project.vercel.app/api/cron/zaya-monitor \
  -H "Authorization: Bearer YOUR_CRON_SECRET"

# Test locally
pnpm dev
# Then in another terminal:
curl http://localhost:3000/api/cron/zaya-monitor \
  -H "Authorization: Bearer your-secret"
```

## Security Checklist ✓

- [ ] `.env.local` is in `.gitignore` (not committed)
- [ ] Credentials never hardcoded in source files
- [ ] `CRON_SECRET` is random and secure (32+ characters)
- [ ] Teams webhook URL is secret (not in version control)
- [ ] Only production environment variables are set in Vercel
- [ ] No sensitive data in commit history
- [ ] Webhook is only available to authenticated cron calls

## Rollback Plan

If something goes wrong:

1. **Stop cron job:** 
   - Remove `vercel.json` or comment out cron configuration
   - Push to GitHub
   - Cron stops running

2. **Fix and redeploy:**
   - Fix the issue
   - Push to GitHub
   - Cron resumes with new code

3. **Emergency webhook disable:**
   - Go to Teams channel → Connectors → Configure
   - Find Incoming Webhook → Manage → Delete
   - Creates new webhook after fix

## Sign-Off

- [ ] All checkboxes above are completed
- [ ] Tested locally and in production
- [ ] Ready for live monitoring

**Deployed By:** _______________  
**Date:** _______________  
**Time:** _______________  

---

**After deployment:** Monitor the Teams channel for the first cron execution (within the next hour).

For support, see [ZAYA_MONITOR_README.md](./ZAYA_MONITOR_README.md) troubleshooting section.
