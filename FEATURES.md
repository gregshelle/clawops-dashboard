# 🎯 ClawOps Dashboard - Feature Overview

## 📱 Dashboard Sections

### 1. Overview (`/`)
**Your Mission Control**

**What You See:**
- 🔥 Top 5 priority items (stuck leads, scaling opportunities, failed jobs)
- 📊 Quick stats: Active leads, pipeline value, ad spend, cron health
- 🌤️ Weather widget (for HVAC urgency context)
- ⏰ Recent activity timeline (last 24 hours)
- 🚀 Quick access buttons to other sections

**Use Cases:**
- Start your day here
- Get instant snapshot of business health
- Identify what needs immediate attention
- Track weather impact on HVAC demand

---

### 2. Pipeline (`/pipeline`)
**Sales Funnel Management**

**What You See:**
- 📋 Visual pipeline board (New → Qualified → Quote Sent → Negotiation → Won/Lost)
- ⚠️ Stuck leads (>5 days in stage) with urgency indicators
- 🔥 Hot deals (high-value opportunities ready to close)
- 🗺️ Geographic heatmap (where your leads are)
- 📊 Lead source breakdown with performance bars
- 🔍 Search & filter by name, value, service, date
- 📥 Export to CSV

**Use Cases:**
- Monday morning pipeline review
- Identify stuck deals needing follow-up
- Track which ad sources bring best leads
- Plan sales team priorities
- Geographic expansion decisions

**Key Metrics:**
- Total pipeline value
- Leads per stage
- Days in stage (detect stagnation)
- Lead source performance

---

### 3. Facebook Ads (`/ads`)
**Campaign Performance Hub**

**What You See:**
- 💰 Total spend, leads, CPL (cost per lead)
- 🚀 Top performers (scale immediately alerts)
- ⚠️ Campaigns needing attention
- ⏸️ Paused campaigns with reasons
- 📈 Performance cards:
  - CPL (color-coded: green <$6, yellow $6-12, red >$12)
  - Leads generated
  - Impressions & clicks
  - CTR (click-through rate)
- 💡 ROI calculator with revenue estimates
- 📊 Campaign comparison (active vs paused)

**Use Cases:**
- Daily ad budget optimization
- Identify winners to scale
- Pause underperformers
- Track CPL trends
- Calculate ROI

**Smart Alerts:**
- Green: CPL below target → Scale budget
- Yellow: CPL above target → Monitor closely
- Red: Way above target → Pause campaign

---

### 4. Cron Jobs (`/cron`)
**Automation Health Monitor**

**What You See:**
- ⏰ All scheduled tasks in table view
- ✅ Success/❌ Failed status indicators
- 🕐 Last run & next run times
- 📊 Execution count & success rate
- 📜 Job history (last 10 runs)
- 🚨 Failed job alerts (red banner)
- 🎮 Manual trigger buttons
- ➕ Add/edit/disable job controls

**Use Cases:**
- Morning health check
- Investigate failed overnight jobs
- Manually trigger missed tasks
- Schedule new automations
- Debug automation issues

**Monitored Jobs:**
- GHL pipeline sync (every 2 hours)
- Meta Ads optimization (3 AM daily)
- Daily dashboard report (8 AM)
- Customer follow-up emails (4 AM)

---

### 5. Tasks (`/tasks`)
**Sub-Agent Workflow Tracker**

**What You See:**
- 🔵 Active tasks (currently running)
- ✅ Completed tasks (with deliverable links)
- ❌ Failed tasks (with error reasons)
- ⏱️ Task duration & timestamps
- 📂 Deliverable file paths
- 🔄 Retry buttons for failed tasks
- 📈 Success rate statistics

**Use Cases:**
- Check overnight automation results
- Access completed deliverables
- Retry failed tasks
- Monitor sub-agent performance
- Track task completion times

**Task Types:**
- Report generation
- Pipeline analysis
- Ad optimization
- Email drafting
- SOP creation

---

### 6. Reports (`/reports`)
**Document Archive**

**What You See:**
- 📄 All generated reports in grid view
- 🏷️ Category badges (daily, weekly, monthly, SOP, analytics)
- 📅 Date & file size
- 🔍 Search by title/content
- 🔽 Filter by type & date
- 👁️ View/download buttons

**Use Cases:**
- Access historical dashboards
- Review past SOPs
- Export data for meetings
- Track trends over time
- Share reports with team

**Report Types:**
- Daily dashboards
- Weekly pipeline summaries
- Monthly ad performance
- SOPs & procedures
- Analytics & forecasts

---

### 7. Analytics (`/analytics`)
**Trends & Forecasting**

**What You See:**
- 📈 Lead velocity (growth rate)
- 💰 CPL trends (cost optimization)
- 🎯 Conversion rate tracking
- 📊 Revenue forecasting
- 🤖 AI insights (automated recommendations)
- 📉 Historical charts (7d, 30d, 90d views)

**Smart Insights:**
- 🚀 "Scale X campaign" (performing 48% better than target)
- ⚠️ "Follow up on Y stuck leads" (total value: $X)
- 💡 "Seasonal opportunity detected" (demand up 32%)

**Use Cases:**
- Monthly business reviews
- Identify trends early
- Make data-driven decisions
- Revenue forecasting
- Strategic planning

---

### 8. Settings (`/settings`)
**Control Center**

**Tabs:**

**🔑 API Keys**
- GoHighLevel CRM (connected ✅)
- Facebook Ads API (connected ✅)
- OpenClaw Gateway (connected ✅)
- Update credentials

**🔔 Notifications**
- Browser notifications toggle
- Stuck lead alerts (>5 days)
- Failed cron job alerts
- High-value deal alerts (>$15k)
- Daily summary email (8 AM)

**🎨 Appearance**
- Dark mode (default)
- Auto-refresh (5 min)
- Compact view toggle

**👤 Profile**
- User name
- Business info
- Location

**Use Cases:**
- Configure alert preferences
- Update API credentials
- Customize dashboard look
- Manage notifications

---

## 🎨 Design Features

### Color System
- **Green**: Success, scale opportunity, below target
- **Yellow**: Warning, needs attention, above target
- **Red**: Error, failed, way above target
- **Blue**: Information, active tasks

### Icons
- ✅ Success checkmark
- ❌ Failed X
- ⚠️ Warning triangle
- 🔥 Hot/urgent
- ⏸️ Paused
- 🚀 Scale opportunity
- 💰 Money/revenue

### Responsive Design
- **Desktop**: Full sidebar, multi-column grids
- **Tablet**: Collapsible sidebar, 2-column grids
- **Mobile**: Bottom nav, single column, optimized cards

---

## ⌨️ Keyboard Shortcuts (Future)

- `Cmd+K` - Global search
- `Cmd+R` - Refresh data
- `Cmd+1-8` - Navigate to sections
- `/` - Focus search bar

---

## 🔄 Auto-Refresh

- **Default**: Every 5 minutes
- **Manual**: Click refresh button in top bar
- **Disable**: Settings > Appearance > Auto-refresh off

---

## 📊 Data Sources

- **GoHighLevel**: Pipeline opportunities, contact data
- **Facebook Ads**: Campaign performance, spend, CPL
- **OpenClaw Gateway**: Cron jobs, sub-agent tasks
- **Local Files**: Reports, SOPs, analytics

---

## 💡 Pro Tips

1. **Bookmark key pages**
   - Pipeline for morning review
   - Ads for daily optimization
   - Tasks to check overnight work

2. **Use filters effectively**
   - Pipeline: Filter by stage to focus
   - Reports: Filter by date range
   - Ads: Toggle active/paused

3. **Export data regularly**
   - Pipeline: Export CSV for meetings
   - Reports: Download for sharing

4. **Act on alerts**
   - Red badges = immediate action
   - Yellow = monitor closely
   - Green = keep doing what works

5. **Check Overview first**
   - Get daily priorities
   - See what failed overnight
   - Identify scaling opportunities

---

## 🎯 Daily Workflow

**Morning (8:00 AM)**
1. Check Overview for priorities
2. Review failed cron jobs
3. Check stuck leads in Pipeline
4. Review ad performance

**Midday (12:00 PM)**
1. Check new leads
2. Update hot deals
3. Review campaign CPL

**Evening (5:00 PM)**
1. Check completed tasks
2. Review day's stats
3. Set priorities for tomorrow

---

## 📈 Success Metrics

Track these weekly:
- [ ] Lead velocity (up/down)
- [ ] CPL trend (decreasing = good)
- [ ] Stuck leads (minimize)
- [ ] Cron success rate (>95%)
- [ ] Hot deals closed
- [ ] Pipeline value growth

---

**Built for efficiency. Designed for clarity. Optimized for action.**

🚀 **Let's build something great!**
