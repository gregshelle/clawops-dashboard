# 🚀 ClawOps Dashboard - Deployment Guide

## Quick Deploy to Cloudflare Pages (5 minutes)

### ✅ Already Done

- ✅ Next.js project created
- ✅ All 8 dashboard sections built
- ✅ Static export configured
- ✅ Production build completed
- ✅ Ready to deploy!

### 📦 What You Have

```
/Users/gregshelley/clawd/projects/clawops-dashboard/
├── out/           ← Your static site (ready to upload!)
├── src/           ← Source code
└── README.md      ← Full documentation
```

---

## 🎯 Deployment Options

### Option 1: Drag & Drop (Easiest - 2 minutes)

1. **Go to Cloudflare Pages**
   ```
   https://dash.cloudflare.com/pages
   ```

2. **Create Project**
   - Click "Create a project"
   - Choose "Upload assets"

3. **Upload**
   - Drag the `out/` folder
   - Or click "Select from computer" and choose: `/Users/gregshelley/clawd/projects/clawops-dashboard/out`

4. **Done!**
   Your dashboard will be live at:
   ```
   https://clawops-dashboard.pages.dev
   ```

   You can customize the domain in Cloudflare settings.

---

### Option 2: CLI Deployment (Faster for updates)

```bash
# 1. Login to Cloudflare (one-time)
wrangler login

# 2. Deploy
cd /Users/gregshelley/clawd/projects/clawops-dashboard
wrangler pages deploy out --project-name=clawops-dashboard

# 3. Copy the URL from the output
```

**For future updates:**
```bash
npm run build && wrangler pages deploy out --project-name=clawops-dashboard
```

---

### Option 3: GitHub Auto-Deploy (Best for continuous updates)

1. **Create GitHub repo**
   ```bash
   cd /Users/gregshelley/clawd/projects/clawops-dashboard
   git init
   git add .
   git commit -m "Initial commit: ClawOps Dashboard"
   git remote add origin https://github.com/YOUR-USERNAME/clawops-dashboard.git
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages**
   - Go to Cloudflare Pages dashboard
   - Click "Create a project"
   - Choose "Connect to Git"
   - Select your GitHub repo
   - Configure build:
     - Build command: `npm run build`
     - Build output directory: `out`
   - Click "Save and Deploy"

3. **Every push to `main` will auto-deploy!**

---

## 🔗 Custom Domain

To use `ops.custom-contracting.ca` or similar:

1. Go to your Cloudflare Pages project
2. Click "Custom domains"
3. Add your domain
4. Cloudflare will automatically configure DNS

---

## 🔌 Connect Live Data

Right now the dashboard shows **mock data**. To connect your real data:

### 1. GoHighLevel (Pipeline Data)

Edit `/Users/gregshelley/clawd/projects/clawops-dashboard/lib/api.ts`:

```typescript
// Replace the mock fetchOpportunities function with:
export async function fetchOpportunities() {
  const response = await fetch(
    'https://services.leadconnectorhq.com/opportunities/search?location_id=I3rOZseyyJFPfqNsEL7d',
    {
      headers: {
        'Authorization': 'Bearer pit-9211273d-64d1-4f57-82b7-c86b012c3f2f',
      },
    }
  );
  const data = await response.json();
  return data.opportunities || [];
}
```

### 2. Facebook Ads (From Heartbeat)

```typescript
// Use your existing heartbeat-state.json:
import fs from 'fs';

export async function fetchCampaignPerformance() {
  const data = JSON.parse(
    fs.readFileSync('/Users/gregshelley/clawd/memory/heartbeat-state.json', 'utf-8')
  );
  
  return [
    ...data.facebookAds.topPerformers,
    ...data.facebookAds.pausedToday,
    ...data.facebookAds.needsAttention,
  ];
}
```

### 3. Cron Jobs (OpenClaw Gateway)

```typescript
export async function fetchCronJobs() {
  const response = await fetch('http://localhost:19000/api/cron/list');
  return response.json();
}
```

**After making changes:**
```bash
npm run build
wrangler pages deploy out --project-name=clawops-dashboard
```

---

## 🎨 Customization

### Change Company Name/Logo

Edit `/Users/gregshelley/clawd/projects/clawops-dashboard/components/layout/dashboard-layout.tsx`:

```typescript
<h1 className="text-xl font-bold">Your Company Name</h1>
```

### Change Colors

Edit `/Users/gregshelley/clawd/projects/clawops-dashboard/app/globals.css`:

```css
.dark {
  --primary: oklch(0.922 0 0);  /* Change this for accent color */
}
```

### Add Your Logo

1. Add logo image to `public/logo.png`
2. Update the layout component to use it

---

## 🔄 Update Dashboard

When you want to make changes:

```bash
# 1. Edit files in the project
cd /Users/gregshelley/clawd/projects/clawops-dashboard

# 2. Test locally
npm run dev
# Open http://localhost:3000

# 3. Build for production
npm run build

# 4. Deploy
wrangler pages deploy out --project-name=clawops-dashboard
```

---

## ⚡ Performance Tips

Your dashboard is already optimized for speed:

- ✅ Static site generation (SSG)
- ✅ Cloudflare CDN (global edge network)
- ✅ Minimal JavaScript
- ✅ Optimized images
- ✅ Dark mode (less battery drain)

**Expected load time:** <1 second worldwide

---

## 🔒 Security Best Practices

### For Production Deployment:

1. **Never expose API keys in frontend code**
   - Use environment variables
   - Create API routes for sensitive operations

2. **Add authentication** (if needed)
   ```bash
   # Use Cloudflare Access for free authentication
   https://dash.cloudflare.com/access
   ```

3. **Set environment variables in Cloudflare**
   - Project Settings > Environment Variables
   - Add `GHL_ACCESS_TOKEN`, etc.

---

## 📊 Monitor Your Dashboard

After deployment, monitor usage:

1. **Cloudflare Analytics**
   - Visit/page view stats
   - Performance metrics
   - Geographic distribution

2. **Error Tracking**
   - Check Cloudflare Pages logs
   - Set up error alerts

---

## 🎯 Share Link

Once deployed, share your dashboard:

**Public URL:**
```
https://clawops-dashboard.pages.dev
```

**Or with custom domain:**
```
https://ops.custom-contracting.ca
```

---

## 🐛 Troubleshooting

### "Build failed"
```bash
cd /Users/gregshelley/clawd/projects/clawops-dashboard
rm -rf .next out node_modules
npm install
npm run build
```

### "Wrangler not found"
```bash
npm install -g wrangler
wrangler login
```

### "Page shows errors"
- Check browser console (F12)
- Verify API endpoints are accessible
- Check Cloudflare Pages logs

### "Need to update data"
```bash
npm run build
wrangler pages deploy out --project-name=clawops-dashboard
```

---

## 📞 Quick Links

- **Dashboard:** https://clawops-dashboard.pages.dev (after deploy)
- **Cloudflare Pages:** https://dash.cloudflare.com/pages
- **Source Code:** `/Users/gregshelley/clawd/projects/clawops-dashboard`
- **Documentation:** `README.md`

---

## ✅ Deployment Checklist

- [ ] Run `npm run build` (already done!)
- [ ] Login to Cloudflare: `wrangler login`
- [ ] Deploy: `wrangler pages deploy out --project-name=clawops-dashboard`
- [ ] Copy the deployment URL
- [ ] Test all 8 sections
- [ ] (Optional) Set up custom domain
- [ ] (Optional) Connect live data sources
- [ ] (Optional) Add to bookmarks/home screen

---

**🎉 You're ready to deploy!**

Start with Option 1 (drag & drop) if this is your first time. It's the easiest and takes only 2 minutes.

Questions? Check the main README.md for detailed docs.
