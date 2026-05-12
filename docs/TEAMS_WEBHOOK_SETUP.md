# Microsoft Teams Webhook Setup Guide

This guide walks you through setting up a Microsoft Teams webhook to receive Zaya monitoring alerts.

## Prerequisites

- Access to a Microsoft Teams channel
- Permissions to manage the channel settings
- Copy the webhook URL to your clipboard

## Method 1: Using Teams Desktop/Web App (Recommended)

### Step 1: Open Your Teams Channel

1. Open **Microsoft Teams**
2. Navigate to the channel where you want to receive monitoring alerts
3. Click the **three dots (⋮)** next to the channel name at the top

### Step 2: Access Channel Connectors

4. From the dropdown menu, select **Connectors**
5. You may see a search dialog - if so, continue to the next step
6. If not, click the **Configure** or **Add** button

### Step 3: Search and Configure Webhook

7. In the Connectors search box, type **"Incoming Webhook"**
8. Find "Incoming Webhook" in the results (should show as a Microsoft connector)
9. Click **Configure** or **+ Add**

### Step 4: Create the Webhook

10. A new window will open. Give your webhook a name:
    - **Webhook Name**: `Zaya Monitor`
    - Optionally upload an image to identify the webhook
11. Click **Create**

### Step 5: Copy Webhook URL

12. The webhook URL will be displayed - **COPY THIS URL**
13. Store it securely - this is your **TEAMS_WEBHOOK_URL**
14. Click **Done**

## Method 2: Using Teams Admin Center

### For Organization-Wide Setup

1. Go to **Microsoft Teams Admin Center**: https://admin.teams.microsoft.com/
2. In the left sidebar, go to **Teams apps** → **Manage apps**
3. Search for **Incoming Webhook**
4. Select the result
5. Under **Settings**, set the org-wide app status if needed
6. Go to your Teams app and find Incoming Webhook
7. Click **Open** → **Add to a team**
8. Select your team and channel
9. Click **Set up a connector**
10. Follow the same steps as Method 1, steps 10-14

## Getting Your Webhook URL

Your webhook URL will look something like this:

```
https://outlook.webhook.office.com/webhookb2/abc123def456...@abc123.webhook.office.com/IncomingWebhook/abc123def456...
```

### Parts of the URL:

| Part | Description |
|------|-------------|
| `outlook.webhook.office.com` | Microsoft Teams webhook endpoint |
| `abc123...` | Your organization ID |
| `abc123...` | Your webhook ID (sensitive - keep private) |

## Adding to Vercel

Once you have your webhook URL:

### For Local Development

Add to `.env.local`:
```
TEAMS_WEBHOOK_URL=https://outlook.webhook.office.com/webhookb2/...
```

### For Vercel Production

1. Go to your **Vercel Project Dashboard**
2. Click **Settings** in the top navigation
3. Go to **Environment Variables** in the left sidebar
4. Click **Add New**
5. Name: `TEAMS_WEBHOOK_URL`
6. Value: Paste your webhook URL
7. Select **Production** (or all environments)
8. Click **Save**
9. **Redeploy** your application for changes to take effect

## Testing Your Webhook

### Using curl (Command Line)

```bash
curl -X POST -H 'Content-Type: application/json' \
  -d '{"text":"Test message from Zaya Monitor"}' \
  YOUR_WEBHOOK_URL_HERE
```

Replace `YOUR_WEBHOOK_URL_HERE` with your actual webhook URL.

### Using PowerShell

```powershell
$webhook = "YOUR_WEBHOOK_URL_HERE"
$payload = @{
    text = "Test message from Zaya Monitor"
} | ConvertTo-Json

Invoke-WebRequest -Uri $webhook -Method Post -Body $payload -ContentType 'application/json'
```

### Expected Response

If successful, you should see:
- **Status Code**: 200 OK
- **Response Body**: `1` (just the number 1)
- **Teams Message**: A message appears in your channel

## Webhook Status in Teams

After successful setup, you should see:

- ✅ A notification message in your channel saying the webhook was added
- ✅ Test messages appearing when you test the webhook
- ✅ Full monitoring alerts when your scheduled monitor runs (e.g. **Vercel Cron Jobs** or a **scheduled GitHub Actions workflow**)

## Webhook Retention and Expiration

Microsoft Teams webhooks:
- **Do not expire** by default
- **Can be disabled** manually from channel settings
- **Can be regenerated** if compromised

### To Manage or Delete a Webhook

1. Go to your channel's Connectors
2. Click **Configured**
3. Find "Incoming Webhook" in the list
4. Click the **three dots** and select **Manage** or **Delete**

## Troubleshooting

### Webhook URL not working

**Problem**: Messages not appearing in Teams
- Check that the URL is complete and correctly pasted
- Verify no extra spaces or characters were added
- Test with a curl command to verify the endpoint
- Check if the webhook was deleted - regenerate if needed

### 400 Bad Request Error

**Problem**: curl returns 400 error
- Ensure your JSON payload is valid
- Check Content-Type header is `application/json`
- Verify the webhook URL format is correct

### 401 Unauthorized Error

**Problem**: curl returns 401 error
- Your webhook URL is incorrect or has been regenerated
- Get a fresh webhook URL from your channel's Connectors settings
- Regenerate if the webhook was deleted

### Webhook appears in Teams but no messages

**Problem**: Connector configured but messages don't arrive
- Test the webhook manually with curl first
- Check if the webhook was disabled in channel settings
- Verify the webhook wasn't deleted by another admin
- Check Teams app permissions in admin center

### Rate Limiting

Microsoft Teams webhooks have rate limits:
- **Limit**: ~3 messages per second
- **Window**: 60-second rolling window
- Our monitoring script respects these limits

## Security Best Practices

1. **Keep URL Private**
   - Never commit webhook URL to version control
   - Don't share in unsecured channels
   - Use environment variables only

2. **Rotate if Compromised**
   - Go to channel Connectors
   - Delete and regenerate the webhook
   - Update Vercel environment variables

3. **Monitor Access**
   - Review channel member list
   - Remove unnecessary admins
   - Use channel settings to control who can configure connectors

4. **Limit Scope**
   - Create a dedicated channel for monitoring
   - Use specific webhook for this monitoring only
   - Don't reuse webhook across multiple apps

## Advanced: Custom Card Formatting

The Zaya Monitor sends adaptive cards with:
- **Color-coded status** (green for success, red for errors)
- **Timestamp** of the check
- **Detailed error messages**
- **Test results** showing what passed/failed

Example success card:

```
═══════════════════════════════════════
Zaya Monitoring - Success ✓
═══════════════════════════════════════
Status: SUCCESS

Timestamp: 2024-01-15T14:00:00.000Z

Dashboard Loaded: ✓ true
Logged In: ✓ true  
Jobs Page Loaded: ✓ true
```

Example error card:

```
═══════════════════════════════════════
Zaya Monitoring - Alert ⚠
═══════════════════════════════════════
Status: ERROR

Timestamp: 2024-01-15T15:00:00.000Z

Errors:
- Login page error: Connection timeout
- Dashboard load failed

Logged In: ✗ false
Dashboard Loaded: ✗ false
```

## Support

- **Microsoft Teams Help**: https://support.microsoft.com/teams
- **Webhook Documentation**: https://docs.microsoft.com/microsoftteams/platform/webhooks-and-connectors/how-to/incoming-webhooks
- **Vercel Docs**: https://vercel.com/docs
