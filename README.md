# ClawOps Dashboard

A comprehensive operations dashboard for Custom Contracting Inc., built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui.

## ✨ Features

### 8 Complete Dashboard Sections

1. **Overview** (`/`) - Today's priorities, quick stats, weather, recent activity
2. **Pipeline** (`/pipeline`) - Sales opportunities by stage, stuck leads, hot deals, lead source breakdown
3. **Facebook Ads** (`/ads`) - Real-time campaign performance, CPL tracking, ROI calculator
4. **Cron Jobs** (`/cron`) - Scheduled tasks monitoring, execution history, manual triggers
5. **Tasks** (`/tasks`) - Sub-agent task tracking, completion status, deliverables
6. **Reports** (`/reports`) - Archive of all generated reports with search and filters
7. **Analytics** (`/analytics`) - Trends dashboard, forecasting, AI insights
8. **Settings** (`/settings`) - API credentials, notifications, appearance customization

### Design Highlights

- 🌙 **Dark mode optimized** - Executive dashboard aesthetic
- 📱 **Mobile responsive** - Works perfectly on phone
- ⚡ **Fast** - Static site generation for <1s page loads
- 🎨 **Beautiful UI** - Apple/Linear/Vercel-inspired design
- 📊 **Data visualization** - Charts, graphs, color-coded alerts
- 🔍 **Global search** - Quick access to everything
- 🔔 **Smart alerts** - Priority items and failed task notifications

## 🚀 Quick Start

### Development

```bash
cd /Users/gregshelley/clawd/projects/clawops-dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

This creates an optimized static export in the `out/` directory.

## 🌐 Deploy to Cloudflare Pages

### Option 1: Cloudflare Dashboard (Easiest)

1. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
2. Click "Create a project"
3. Choose "Upload assets"
4. Upload the contents of the `out/` folder
5. Your site will be live at `https://clawops-dashboard.pages.dev`

### Option 2: Wrangler CLI

```bash
# Login to Cloudflare
wrangler login

# Deploy
wrangler pages deploy out --project-name=clawops-dashboard
```

### Option 3: GitHub Integration (Best for updates)

1. Push this repo to GitHub
2. Go to Cloudflare Pages dashboard
3. Connect your GitHub repo
4. Set build settings:
   - Build command: `npm run build`
   - Build output directory: `out`
5. Every push to `main` will auto-deploy

## 📁 Project Structure

```
clawops-dashboard/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Overview dashboard
│   ├── pipeline/          # Pipeline management
│   ├── ads/               # Facebook Ads performance
│   ├── cron/              # Cron job monitoring
│   ├── tasks/             # Sub-agent tasks
│   ├── reports/           # Reports archive
│   ├── analytics/         # Analytics & insights
│   └── settings/          # Settings & configuration
├── components/
│   ├── layout/            # Dashboard layout components
│   └── ui/                # shadcn/ui components
├── lib/
│   ├── api.ts             # Data fetching functions
│   └── utils.ts           # Utility functions
├── types/
│   └── index.ts           # TypeScript type definitions
└── public/                # Static assets
```

## 🔌 Data Integration

The dashboard currently uses mock data for demonstration. To connect live data:

### 1. GoHighLevel CRM

Update `lib/api.ts` to fetch from GHL API:

```typescript
const GHL_TOKEN = process.env.GHL_ACCESS_TOKEN;
const GHL_LOCATION_ID = process.env.GHL_LOCATION_ID;

export async function fetchOpportunities() {
  const response = await fetch(
    `https://services.leadconnectorhq.com/opportunities/search?location_id=${GHL_LOCATION_ID}`,
    {
      headers: {
        'Authorization': `Bearer ${GHL_TOKEN}`,
      },
    }
  );
  return response.json();
}
```

### 2. Facebook Ads

Read from `memory/heartbeat-state.json` or connect to Meta Ads API:

```typescript
import fs from 'fs';

export async function fetchCampaignPerformance() {
  const data = JSON.parse(
    fs.readFileSync('/Users/gregshelley/clawd/memory/heartbeat-state.json', 'utf-8')
  );
  return data.facebookAds.topPerformers;
}
```

### 3. Cron Jobs

Connect to OpenClaw Gateway API:

```typescript
export async function fetchCronJobs() {
  const response = await fetch('http://localhost:19000/api/cron/jobs');
  return response.json();
}
```

## 🎨 Customization

### Colors & Theme

Edit `app/globals.css` to customize the color palette:

```css
.dark {
  --background: oklch(0.145 0 0);
  --primary: oklch(0.922 0 0);
  /* ... more colors ... */
}
```

### Add New Pages

1. Create `app/your-page/page.tsx`
2. Add route to `components/layout/nav.tsx`
3. Build and deploy

### Add Real Charts

Install Recharts (already included):

```typescript
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const data = [
  { name: 'Jan', leads: 45 },
  { name: 'Feb', leads: 67 },
  // ...
];

<LineChart width={600} height={300} data={data}>
  <Line type="monotone" dataKey="leads" stroke="#8884d8" />
  <CartesianGrid stroke="#ccc" />
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
</LineChart>
```

## 📝 Environment Variables

Create `.env.local` for local development:

```bash
NEXT_PUBLIC_GHL_LOCATION_ID=I3rOZseyyJFPfqNsEL7d
NEXT_PUBLIC_API_BASE=http://localhost:3000
```

For Cloudflare Pages, add environment variables in the dashboard under Settings > Environment Variables.

## 🔐 Security Notes

- API keys should be stored as environment variables
- Never commit `.env.local` or `.env` files
- Use server-side API routes for sensitive operations
- Enable CORS restrictions in production

## 🐛 Troubleshooting

### Build fails

```bash
rm -rf .next out node_modules
npm install
npm run build
```

### Port already in use

```bash
lsof -ti:3000 | xargs kill -9
npm run dev
```

### Cloudflare deployment issues

```bash
# Clear cache
wrangler pages deploy out --project-name=clawops-dashboard --no-bundle
```

## 📊 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Deployment:** Cloudflare Pages (static export)
- **Build:** Turbopack

## 🎯 Next Steps

### Recommended Enhancements

1. **Live Data Integration**
   - Connect GHL API for real pipeline data
   - Connect Meta Ads API for live campaign data
   - Integrate OpenClaw Gateway for cron monitoring

2. **Real Charts**
   - Add Recharts to Analytics page
   - Create trend visualizations
   - Build forecasting models

3. **PWA Support**
   - Add service worker for offline access
   - Enable "Install to Home Screen"
   - Push notifications for urgent alerts

4. **Advanced Features**
   - Keyboard shortcuts (Cmd+K search)
   - Export dashboard to PDF/PNG
   - Webhook endpoints for external updates
   - Telegram/Slack integration for alerts

5. **Authentication**
   - Add login page (if making public)
   - Use Cloudflare Access for security
   - Role-based permissions

## 📞 Support

For questions or issues:
- Check the [Next.js docs](https://nextjs.org/docs)
- Review [shadcn/ui components](https://ui.shadcn.com/)
- Consult [Cloudflare Pages docs](https://developers.cloudflare.com/pages/)

## 📄 License

Private dashboard for Custom Contracting Inc.

---

**Built with ❤️ by ClawOps AI**
