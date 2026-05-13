# Zaya Monitor - Complete File Index

Start here to navigate all project files and documentation.

## 🚀 Quick Navigation

### **New to Zaya Monitor?**
→ Start with: [`docs/QUICKSTART.md`](docs/QUICKSTART.md) (5-minute setup)

### **Want Full Details?**
→ Read: [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) (Complete guide)

### **Setting Up Teams?**
→ Follow: [`docs/TEAMS_WEBHOOK_SETUP.md`](docs/TEAMS_WEBHOOK_SETUP.md)

### **Ready to Deploy?**
→ Use: [`DEPLOYMENT_CHECKLIST.md`](DEPLOYMENT_CHECKLIST.md) (Verification steps)

### **Visual Learner?**
→ Check: [`SETUP_VISUAL_GUIDE.md`](SETUP_VISUAL_GUIDE.md) (Diagrams & flowcharts)

---

## 📁 File Structure & Purpose

### Core Monitoring Files

```
lib/
├── zaya-monitor.ts (261 lines)
│   ├── Main Playwright test script
│   ├── Handles login, dashboard verification, navigation
│   ├── Captures errors and test results
│   └── Launches headless browser
│
└── teams-notifier.ts (72 lines)
    ├── Sends formatted alerts to Microsoft Teams
    ├── Color-coded status messages
    ├── Includes timestamp and error details
    └── Handles webhook communication
```

### Scheduled runs (GitHub Actions)

```
.github/workflows/
├── zaya-monitor-hourly.yml
│   ├── Hourly monitor (UTC) + workflow_dispatch
│   ├── Secrets: ZAYA_EMAIL, ZAYA_PASSWORD, TEAMS_WEBHOOK_URL
│   └── Installs Playwright Chromium then pnpm test:zaya-monitor
│
└── test-zaya-monitor.yml
    ├── CI: validate repo layout and config on push / PR
    └── Manual trigger
```

### Configuration Files

```
.env.example
├── Template for ZAYA_EMAIL, ZAYA_PASSWORD, TEAMS_WEBHOOK_URL
└── Copy to .env.local for local runs (gitignored)
```

### Utility & Development Files

```
scripts/
├── load-env.ts
│   └── Loads .env + .env.local for local runs
└── test-zaya-monitor.ts
    └── Runs runZayaMonitor(); used locally and in CI
```

### Documentation Files

**Quick Start & Setup:**
- [`docs/QUICKSTART.md`](docs/QUICKSTART.md) (182 lines)
  - 5-minute setup guide
  - Essential steps only
  - Quick verification methods
  - Common troubleshooting

**Complete Guides:**
- [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) (260 lines)
  - Comprehensive setup guide
  - Detailed monitoring flow
  - Complete troubleshooting
  - Security best practices

**Specialized Guides:**
- [`docs/TEAMS_WEBHOOK_SETUP.md`](docs/TEAMS_WEBHOOK_SETUP.md) (257 lines)
  - Step-by-step webhook creation
  - Multiple setup methods
  - Testing instructions
  - Security recommendations

**Deployment & Verification:**
- [`DEPLOYMENT_CHECKLIST.md`](DEPLOYMENT_CHECKLIST.md) (252 lines)
  - Pre-deployment verification
  - Environment variable setup
  - Post-deployment testing
  - Ongoing maintenance tasks

**Overview & Summary:**
- [`IMPLEMENTATION_SUMMARY.md`](IMPLEMENTATION_SUMMARY.md) (358 lines)
  - What was built
  - How it works
  - Technical stack
  - Maintenance guide

- [`SETUP_VISUAL_GUIDE.md`](SETUP_VISUAL_GUIDE.md) (459 lines)
  - Visual walkthrough
  - Diagrams and flowcharts
  - Step-by-step with visuals
  - Quick reference card

- **This File:** [`INDEX.md`](INDEX.md)
  - Navigation guide
  - File descriptions
  - Reference documentation

---

## 📋 Documentation by Use Case

### "I want to set up in 5 minutes"
1. [`docs/QUICKSTART.md`](docs/QUICKSTART.md) - Follow steps 1-3
2. Test with curl command
3. Done!

### "I need complete setup instructions"
1. [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) - Setup section
2. [`docs/TEAMS_WEBHOOK_SETUP.md`](docs/TEAMS_WEBHOOK_SETUP.md) - Teams webhook
3. [`DEPLOYMENT_CHECKLIST.md`](DEPLOYMENT_CHECKLIST.md) - Verify everything

### "I'm deploying to production"
1. [`DEPLOYMENT_CHECKLIST.md`](DEPLOYMENT_CHECKLIST.md) - Complete all steps
2. Verify each section before proceeding
3. Final sign-off at bottom

### "I'm having issues"
1. [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) - Troubleshooting section
2. [`docs/QUICKSTART.md`](docs/QUICKSTART.md) - Common issues
3. Check GitHub Actions logs and error messages

### "I want to understand how it works"
1. [`SETUP_VISUAL_GUIDE.md`](SETUP_VISUAL_GUIDE.md) - Visual explanation
2. [`IMPLEMENTATION_SUMMARY.md`](IMPLEMENTATION_SUMMARY.md) - Technical details
3. Review source code in `lib/` and `.github/workflows/`

### "I need to modify the monitoring"
1. [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) - Monitoring script details
2. Edit `lib/zaya-monitor.ts` for test changes
3. Edit `.github/workflows/zaya-monitor-hourly.yml` for schedule changes (UTC)

---

## 🎯 By Task

| Task | File | Time |
|------|------|------|
| Quick setup | `docs/QUICKSTART.md` | 5 min |
| Create Teams webhook | `docs/TEAMS_WEBHOOK_SETUP.md` | 2 min |
| Add environment variables | `ZAYA_MONITOR_README.md` (section 1) | 2 min |
| Deploy code | `DEPLOYMENT_CHECKLIST.md` (section 3) | 3 min |
| Verify deployment | `DEPLOYMENT_CHECKLIST.md` (section 4) | 5 min |
| Change monitoring schedule | `SETUP_VISUAL_GUIDE.md` (Schedule section) | 2 min |
| Troubleshoot issues | `ZAYA_MONITOR_README.md` (Troubleshooting) | - |
| Understand architecture | `IMPLEMENTATION_SUMMARY.md` | 10 min |
| Test locally | `ZAYA_MONITOR_README.md` (Local Testing) | 5 min |

---

## 🔍 Reference by Topic

### Authentication & Security
- [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) - Security section
- [`SETUP_VISUAL_GUIDE.md`](SETUP_VISUAL_GUIDE.md) - Key concepts section
- [`docs/QUICKSTART.md`](docs/QUICKSTART.md) - Keep credentials safe

### Environment Variables
- [`.env.example`](.env.example) - Template with descriptions
- [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) - Setup section 1
- [`DEPLOYMENT_CHECKLIST.md`](DEPLOYMENT_CHECKLIST.md) - Verification section

### Monitoring Schedule
- [`.github/workflows/zaya-monitor-hourly.yml`](.github/workflows/zaya-monitor-hourly.yml) - hourly workflow (`on.schedule`, UTC)
- [GitHub: workflow schedules](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule)
- [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) - setup

### Teams Integration
- [`docs/TEAMS_WEBHOOK_SETUP.md`](docs/TEAMS_WEBHOOK_SETUP.md) - Complete guide
- [`lib/teams-notifier.ts`](lib/teams-notifier.ts) - Implementation
- [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) - Setup section 2

### Test Flow
- [`lib/zaya-monitor.ts`](lib/zaya-monitor.ts) - Implementation
- [`IMPLEMENTATION_SUMMARY.md`](IMPLEMENTATION_SUMMARY.md) - Monitoring flow section
- [`SETUP_VISUAL_GUIDE.md`](SETUP_VISUAL_GUIDE.md) - Complete setup timeline

### Troubleshooting
- [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) - Troubleshooting section
- [`docs/QUICKSTART.md`](docs/QUICKSTART.md) - Common issues
- [`SETUP_VISUAL_GUIDE.md`](SETUP_VISUAL_GUIDE.md) - Troubleshooting flowchart

### Deployment
- [`DEPLOYMENT_CHECKLIST.md`](DEPLOYMENT_CHECKLIST.md) - Complete checklist
- [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) - Deploy section
- [`docs/QUICKSTART.md`](docs/QUICKSTART.md) - Quick deploy

### Manual Testing
- [`scripts/test-zaya-monitor.ts`](scripts/test-zaya-monitor.ts) - Test script
- [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) - Local testing section
- [`docs/QUICKSTART.md`](docs/QUICKSTART.md) - Verification step

---

## 📊 File Size & Complexity

| File | Size | Complexity | Read Time |
|------|------|-----------|-----------|
| `lib/zaya-monitor.ts` | (see file) | High | 15 min |
| `lib/teams-notifier.ts` | (see file) | Low | 5 min |
| `ZAYA_MONITOR_README.md` | (see file) | Medium | 20 min |
| `docs/TEAMS_WEBHOOK_SETUP.md` | 257 lines | Low | 15 min |
| `docs/QUICKSTART.md` | 182 lines | Low | 5 min |
| `DEPLOYMENT_CHECKLIST.md` | 252 lines | Low | 10 min |
| `IMPLEMENTATION_SUMMARY.md` | 358 lines | Medium | 20 min |
| `SETUP_VISUAL_GUIDE.md` | 459 lines | Low | 15 min |

---

## 🚦 Getting Started Flowchart

```
START
  ↓
  "First time?"
  ├─ YES → Read docs/QUICKSTART.md → 5 min setup
  └─ NO  ↓
  
  "Need detailed help?"
  ├─ YES → Read ZAYA_MONITOR_README.md
  └─ NO  ↓
  
  "Setting up Teams?"
  ├─ YES → Read docs/TEAMS_WEBHOOK_SETUP.md
  └─ NO  ↓
  
  "Ready to deploy?"
  ├─ YES → Use DEPLOYMENT_CHECKLIST.md
  └─ NO  ↓
  
  "Want visual guide?"
  ├─ YES → Read SETUP_VISUAL_GUIDE.md
  └─ NO  ↓
  
  "Having issues?"
  ├─ YES → Go to Troubleshooting section in README
  └─ NO  ↓
  
  ✅ Everything ready!
```

---

## 💾 Source Code Files (To Understand Implementation)

### [`lib/zaya-monitor.ts`](lib/zaya-monitor.ts)
- **Class:** `ZayaMonitor`
- **Main function:** `runZayaMonitor()`
- **What it does:**
  - Launches Playwright browser
  - Navigates to login page
  - Enters credentials and logs in
  - Verifies dashboard loads
  - Navigates to Jobs section
  - Checks for errors
  - Returns detailed results

### [`lib/teams-notifier.ts`](lib/teams-notifier.ts)
- **Interface:** `TeamsMessage`
- **Main function:** `sendTeamsNotification()`
- **What it does:**
  - Formats monitoring results
  - Sends to Teams webhook
  - Colors code based on status
  - Includes error details

---

## 🔗 Related Resources

### External Documentation
- [GitHub Actions scheduled events](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule)
- [Playwright Documentation](https://playwright.dev)
- [Microsoft Teams Webhooks](https://docs.microsoft.com/microsoftteams/platform/webhooks-and-connectors/)

### Next Steps in This Project
1. Read [`docs/QUICKSTART.md`](docs/QUICKSTART.md)
2. Set up Teams webhook from [`docs/TEAMS_WEBHOOK_SETUP.md`](docs/TEAMS_WEBHOOK_SETUP.md)
3. Add **GitHub Actions** secrets: `ZAYA_EMAIL`, `ZAYA_PASSWORD`, `TEAMS_WEBHOOK_URL`
4. Use [`DEPLOYMENT_CHECKLIST.md`](DEPLOYMENT_CHECKLIST.md) if helpful
5. Run `pnpm test:zaya-monitor` locally or **Actions → Zaya Monitor (hourly) → Run workflow**
6. Monitor your Teams channel

---

## ✅ Completion Checklist

Use this to track your progress:

- [ ] Read [`docs/QUICKSTART.md`](docs/QUICKSTART.md)
- [ ] Created Teams webhook
- [ ] Added 3 GitHub Actions secrets (or `.env.local` for local only)
- [ ] Ran `pnpm test:zaya-monitor` or a successful Actions run
- [ ] Received Teams notification
- [ ] Confirmed `zaya-monitor-hourly.yml` schedule on default branch
- [ ] Reviewed GitHub Actions logs if needed

**Status:** All items checked = ✅ Ready for production monitoring!

---

## 📞 Support & Help

| Question | Answer Location |
|----------|-----------------|
| How do I set this up? | [`docs/QUICKSTART.md`](docs/QUICKSTART.md) |
| What files were created? | **This file** (`INDEX.md`) |
| How do I create the Teams webhook? | [`docs/TEAMS_WEBHOOK_SETUP.md`](docs/TEAMS_WEBHOOK_SETUP.md) |
| What's not working? | [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) (Troubleshooting) |
| How do I change the schedule? | [`.github/workflows/zaya-monitor-hourly.yml`](.github/workflows/zaya-monitor-hourly.yml) (`on.schedule`, UTC) |
| What do I need to do before deploying? | [`DEPLOYMENT_CHECKLIST.md`](DEPLOYMENT_CHECKLIST.md) |
| How does the monitoring work? | [`IMPLEMENTATION_SUMMARY.md`](IMPLEMENTATION_SUMMARY.md) |
| Can I test locally first? | [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) (Local Testing) |

---

## 🎓 Learning Path

**Beginner (Just want it running):**
1. [`docs/QUICKSTART.md`](docs/QUICKSTART.md) - 5 min
2. Deploy and test
3. Done!

**Intermediate (Want to understand it):**
1. [`SETUP_VISUAL_GUIDE.md`](SETUP_VISUAL_GUIDE.md) - Visual guide
2. [`ZAYA_MONITOR_README.md`](ZAYA_MONITOR_README.md) - Complete guide
3. Read source code in `lib/`

**Advanced (Want to modify it):**
1. [`IMPLEMENTATION_SUMMARY.md`](IMPLEMENTATION_SUMMARY.md) - Architecture
2. [`lib/zaya-monitor.ts`](lib/zaya-monitor.ts) - Main implementation
3. Modify test steps as needed

---

**Total files created:** 15 files  
**Total documentation:** ~2,500 lines  
**Total code:** ~450 lines  
**Setup time:** 5-10 minutes  

---

**Version:** 1.0.0  
**Status:** ✅ Ready for Deployment  
**Last Updated:** 2024

**Start with:** [`docs/QUICKSTART.md`](docs/QUICKSTART.md) →
