# ⚡ ClawOps Dashboard - Quick Start

**Your dashboard is ready to deploy in 2 minutes!**

---

## 🚀 Fastest Way to Deploy

```bash
cd /Users/gregshelley/clawd/projects/clawops-dashboard
./deploy.sh
```

That's it! The script will:
1. Check if you're logged into Cloudflare
2. Build the project (if needed)
3. Deploy to Cloudflare Pages
4. Give you the live URL

---

## 📱 What You'll Get

**Live URL:** `https://clawops-dashboard.pages.dev`

**8 Dashboard Sections:**
1. Overview - Priorities & quick stats
2. Pipeline - Sales funnel management
3. Facebook Ads - Campaign performance
4. Cron Jobs - Automation monitoring
5. Tasks - Sub-agent tracking
6. Reports - Document archive
7. Analytics - Trends & forecasting
8. Settings - Configuration

All pages work on:
- ✅ Desktop
- ✅ Tablet
- ✅ Phone

---

## 🎯 After Deployment

### 1. Test Your Dashboard

Visit the live URL and check:
- [ ] Overview page loads
- [ ] All 8 sections accessible from sidebar
- [ ] Mobile view works (resize browser)
- [ ] Dark mode looks good

### 2. Bookmark It

Add to bookmarks for quick access:
```
https://clawops-dashboard.pages.dev
```

### 3. Share with Team (Optional)

Send the link to anyone who needs access. It's a static site, so completely safe to share.

---

## 🔄 To Update Dashboard

1. Make changes to code
2. Run: `./deploy.sh`
3. Done!

Changes will be live in ~30 seconds.

---

## 🔌 Connect Live Data (Optional)

Right now showing demo data. To connect real data:

### Quick Option: Use Heartbeat Data

Edit `lib/api.ts` to read from your existing `heartbeat-state.json`:

```typescript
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

Then redeploy: `./deploy.sh`

**Full integration guide:** See `DEPLOYMENT.md` section "Connect Live Data"

---

## 🎨 Customize (Optional)

### Change Company Name

Edit `components/layout/dashboard-layout.tsx`:
```typescript
<h1 className="text-xl font-bold">Your Company</h1>
```

### Add Logo

1. Add image to `public/logo.png`
2. Update layout to use it
3. Redeploy

### Change Colors

Edit `app/globals.css`:
```css
.dark {
  --primary: oklch(0.922 0 0);  /* Your brand color */
}
```

---

## 📚 Full Documentation

- **README.md** - Complete guide
- **DEPLOYMENT.md** - Deployment options & troubleshooting
- **FEATURES.md** - All features explained
- **BUILD-SUMMARY.md** - What was built

---

## 🆘 Need Help?

### Dashboard won't build
```bash
rm -rf .next out node_modules
npm install
npm run build
```

### Not logged into Cloudflare
```bash
wrangler login
```

### Deploy script not working
```bash
chmod +x deploy.sh
./deploy.sh
```

### Page shows errors
- Check browser console (F12)
- Verify all sections load
- Try refresh (Cmd+R / Ctrl+R)

---

## ✅ Next Steps Checklist

**Immediately (2 min)**
- [ ] Run `./deploy.sh`
- [ ] Test live URL
- [ ] Bookmark dashboard

**This Week (Optional)**
- [ ] Connect live data from heartbeat-state.json
- [ ] Set up custom domain (ops.custom-contracting.ca)
- [ ] Share link with team

**This Month (Optional)**
- [ ] Add real chart visualizations
- [ ] Enable browser notifications
- [ ] Set up auto-refresh from live APIs

---

## 🎉 That's It!

You're ready to go. Run `./deploy.sh` and you'll have a live dashboard in 2 minutes.

**Questions?** Check the full docs in `README.md` or `DEPLOYMENT.md`.

---

**Let's deploy! 🚀**

```bash
cd /Users/gregshelley/clawd/projects/clawops-dashboard
./deploy.sh
```
