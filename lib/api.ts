// API utility functions
import type { Opportunity, CampaignPerformance, SubAgentTask, DashboardData } from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || '';

// Mock data generators for development
export async function fetchDashboardData(): Promise<DashboardData> {
  // In production, this would fetch from actual APIs
  // For now, we'll return static data based on the heartbeat-state.json structure
  
  const data: DashboardData = {
    stats: {
      leads: 182,
      pipelineValue: 487500,
      adSpend: 3022.40,
      cronHealth: 92,
    },
    priorities: [
      {
        id: '1',
        type: 'opportunity',
        title: 'High-value lead stuck 7 days',
        description: 'HVAC installation - $12,500 - Needs follow-up',
        timestamp: Date.now() - 7 * 24 * 60 * 60 * 1000,
        severity: 'warning',
      },
      {
        id: '2',
        type: 'ad',
        title: '19.99 HVAC - Scale immediately',
        description: 'CPL $4.19 - Well below target - Increase budget',
        timestamp: Date.now() - 2 * 60 * 60 * 1000,
        severity: 'success',
      },
      {
        id: '3',
        type: 'cron',
        title: 'Meta Ads Optimization failed',
        description: 'Last run: 3 AM - API authentication error',
        timestamp: Date.now() - 5 * 60 * 60 * 1000,
        severity: 'error',
      },
    ],
    recentActivity: [
      {
        id: '1',
        type: 'lead',
        title: 'New lead: Furnace Replacement',
        description: 'Source: 19.99 HVAC campaign - Brantford, ON',
        timestamp: Date.now() - 30 * 60 * 1000,
        severity: 'info',
      },
      {
        id: '2',
        type: 'task',
        title: 'Customer Comm SOP completed',
        description: 'Deliverable ready at /sop/customer-communication-sop.md',
        timestamp: Date.now() - 2 * 60 * 60 * 1000,
        severity: 'success',
      },
    ],
    weather: {
      temp: '-8°C',
      condition: 'Cloudy',
      location: 'Brantford, ON',
    },
  };

  return data;
}

export async function fetchOpportunities(): Promise<Opportunity[]> {
  // Mock opportunities data
  const stages = ['New', 'Qualified', 'Quote Sent', 'Negotiation', 'Won', 'Lost'];
  const sources = ['19.99 HVAC', '48 hrs New Year', '65% Eaves', 'Google Ads', 'Referral'];
  const services = ['HVAC', 'Roofing', 'Windows', 'EavesArmour', 'Insulation'];
  
  const opportunities: Opportunity[] = Array.from({ length: 50 }, (_, i) => ({
    id: `opp-${i + 1}`,
    name: `${services[i % services.length]} Installation`,
    value: Math.floor(Math.random() * 20000) + 5000,
    stage: stages[Math.floor(Math.random() * stages.length)],
    source: sources[Math.floor(Math.random() * sources.length)],
    createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    daysInStage: Math.floor(Math.random() * 30),
    location: {
      city: ['Brantford', 'Cambridge', 'Kitchener', 'Hamilton', 'Guelph'][Math.floor(Math.random() * 5)],
      province: 'ON',
    },
    contact: {
      name: `Contact ${i + 1}`,
      email: `contact${i + 1}@example.com`,
      phone: `(519) 555-${String(1000 + i).padStart(4, '0')}`,
    },
  }));

  return opportunities;
}

export async function fetchCampaignPerformance(): Promise<CampaignPerformance[]> {
  // Use actual data from heartbeat-state.json structure
  const campaigns: CampaignPerformance[] = [
    {
      id: 'camp-1',
      name: '19.99 HVAC',
      cpl: 4.19,
      leads: 182,
      spend: 762.49,
      status: 'scale_immediately',
      impressions: 45231,
      clicks: 1823,
      ctr: 4.03,
    },
    {
      id: 'camp-2',
      name: '48 hrs New Year',
      cpl: 6.17,
      leads: 260,
      spend: 1603.37,
      status: 'strong',
      impressions: 89123,
      clicks: 3421,
      ctr: 3.84,
    },
    {
      id: 'camp-3',
      name: '65% Eaves New Video',
      cpl: 5.97,
      leads: 110,
      spend: 656.54,
      status: 'strong',
      impressions: 32154,
      clicks: 1245,
      ctr: 3.87,
    },
    {
      id: 'camp-4',
      name: 'Windows & Doors Rebate Video',
      cpl: 17.83,
      leads: 45,
      spend: 802.35,
      status: 'needs_attention',
      action: 'monitor_for_pause',
      impressions: 21543,
      clicks: 823,
      ctr: 3.82,
    },
    {
      id: 'camp-5',
      name: 'Custom Contracting Attic',
      cpl: 12.51,
      leads: 67,
      spend: 838.17,
      status: 'needs_attention',
      action: 'monitor',
      impressions: 28654,
      clicks: 1123,
      ctr: 3.92,
    },
    {
      id: 'camp-6',
      name: 'EavesArmour Heated - 65% OFF',
      cpl: 30.74,
      leads: 12,
      spend: 368.88,
      status: 'paused',
      reason: 'way_above_target',
      impressions: 15234,
      clicks: 456,
      ctr: 2.99,
    },
    {
      id: 'camp-7',
      name: '65% Windows & Doors',
      cpl: 23.97,
      leads: 18,
      spend: 431.46,
      status: 'paused',
      reason: 'high_cpl_needs_refresh',
      impressions: 18765,
      clicks: 567,
      ctr: 3.02,
    },
    {
      id: 'camp-8',
      name: 'Tankless Water Heater',
      cpl: 24.11,
      leads: 15,
      spend: 361.65,
      status: 'paused',
      reason: 'poor_performance',
      impressions: 14532,
      clicks: 432,
      ctr: 2.97,
    },
  ];

  return campaigns;
}

export async function fetchSubAgentTasks(): Promise<SubAgentTask[]> {
  // Based on heartbeat-state.json structure
  const tasks: SubAgentTask[] = [
    {
      taskId: 'clawops-dashboard-build',
      sessionKey: 'agent:main:subagent:12797f91-895a-4b73-9188-c726d957ac35',
      started: Date.now() - 2 * 60 * 60 * 1000,
      description: 'Build comprehensive ClawOps Dashboard (Next.js, Cloudflare Pages, 8 sections)',
      status: 'active',
    },
    {
      taskId: 'daily-dashboard-8am',
      sessionKey: 'agent:main:subagent:72ae5611-d786-4e80-b428-7d9259bafe0b',
      started: Date.now() - 3 * 60 * 60 * 1000,
      description: 'Prepare daily dashboard (leads, pipeline, cash flow)',
      status: 'active',
    },
    {
      taskId: 'customer-comm-sop-5am',
      sessionKey: 'agent:main:subagent:completed',
      started: Date.now() - 5 * 60 * 60 * 1000,
      completed: Date.now() - 2 * 60 * 60 * 1000,
      description: 'Customer Communication SOP',
      deliverable: '/Users/gregshelley/clawd/sop/customer-communication-sop.md',
      status: 'completed',
    },
    {
      taskId: 'meta-ads-optimization-3am',
      sessionKey: 'agent:main:subagent:failed',
      started: Date.now() - 5 * 60 * 60 * 1000,
      description: 'Meta Ads Optimization',
      status: 'failed',
      reason: 'Sub-agent crashed immediately (0s runtime, no output)',
    },
  ];

  return tasks;
}
