# Database Keep-Alive Cron Job Setup

This project includes an automated database keep-alive mechanism that runs every 5 days to keep your database active and prevent it from going idle (useful for free-tier databases).

## How It Works

The cron job (`/api/keep-alive`) performs the following operations:
1. Creates a dummy warranty entry with test data
2. Waits 5 seconds
3. Automatically deletes the dummy entry
4. Logs the operation for monitoring

## Setup Instructions

### 1. Environment Variables

Add these environment variables to your Vercel project:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_KEY=your_supabase_service_role_key
CRON_SECRET=your_random_secret_string
```

**To generate a CRON_SECRET:**
```bash
# On Linux/Mac:
openssl rand -base64 32

# On Windows (PowerShell):
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))

# Or use any random string generator (minimum 32 characters)
```

### 2. Vercel Cron Configuration

The cron job is already configured in `vercel.json`:

```json
{
  "crons": [
    {
      "path": "/api/keep-alive",
      "schedule": "0 0 */5 * *"
    }
  ]
}
```

**Schedule Explanation:**
- `0 0 */5 * *` = Runs at midnight (00:00) every 5 days
- Cron format: `minute hour day month weekday`

### 3. Deploy to Vercel

1. Push your code to GitHub
2. Deploy to Vercel (cron jobs only work on production)
3. Vercel will automatically detect and enable the cron job

### 4. Verify Setup

After deployment, you can:

1. **Check Vercel Dashboard:**
   - Go to your project → Settings → Crons
   - You should see the `/api/keep-alive` cron job listed

2. **Test Manually:**
   ```bash
   curl -X GET "https://your-domain.vercel.app/api/keep-alive" \
     -H "Authorization: Bearer YOUR_CRON_SECRET"
   ```

3. **Check Logs:**
   - Go to Vercel Dashboard → Deployments → Functions
   - Click on `/api/keep-alive` to see execution logs

## Monitoring

The cron job returns a JSON response:

**Success:**
```json
{
  "success": true,
  "message": "Database keep-alive operation completed successfully",
  "entryId": "uuid-here",
  "timestamp": "2024-01-06T12:00:00.000Z"
}
```

**Error:**
```json
{
  "error": "Error message",
  "details": "Detailed error information"
}
```

## Customization

### Change Schedule

Edit `vercel.json` to modify the schedule:

- **Every 3 days:** `"schedule": "0 0 */3 * *"`
- **Every week:** `"schedule": "0 0 * * 0"`
- **Every month:** `"schedule": "0 0 1 * *"`

### Change Deletion Delay

Edit `api/keep-alive.ts`:

```typescript
// Wait 5 seconds before deletion (default)
await new Promise(resolve => setTimeout(resolve, 5000));

// Change to 1 minute:
await new Promise(resolve => setTimeout(resolve, 60000));
```

## Troubleshooting

### Cron Not Running

1. **Verify Production Deployment:**
   - Cron jobs only work in production, not in preview deployments

2. **Check Environment Variables:**
   - Ensure `CRON_SECRET`, `VITE_SUPABASE_URL`, and `SUPABASE_SERVICE_KEY` are set

3. **Check Vercel Logs:**
   - Go to Vercel Dashboard → Functions → Logs

### Unauthorized Error

- The `CRON_SECRET` in Vercel must match the one used in API calls
- Vercel automatically injects this header when calling cron jobs

## Security

- The endpoint is protected with `Authorization: Bearer CRON_SECRET`
- Only Vercel's cron service (with the correct secret) can call this endpoint
- Dummy entries are clearly marked as `[SYSTEM] Keep-Alive Test Entry`
- Entries are deleted within seconds of creation

## Notes

- This automation is specifically designed for free-tier databases (like Supabase)
- The dummy entry is temporary and deleted automatically
- No manual intervention required after initial setup
- Logs are available in Vercel Dashboard for monitoring
