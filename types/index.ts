// Dashboard data types

export interface StatsCard {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: string;
}

export interface Opportunity {
  id: string;
  name: string;
  value: number;
  stage: string;
  source: string;
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
  daysInStage: number;
  location?: {
    city: string;
    province: string;
  };
  contact: {
    name: string;
    email?: string;
    phone?: string;
  };
}

export interface CampaignPerformance {
  id: string;
  name: string;
  cpl: number;
  leads: number;
  spend: number;
  status: 'active' | 'paused' | 'scale_immediately' | 'strong' | 'needs_attention';
  impressions?: number;
  clicks?: number;
  ctr?: number;
  action?: string;
  reason?: string;
}

export interface CronJob {
  id: string;
  name: string;
  schedule: string;
  lastRun?: number;
  nextRun: number;
  status: 'success' | 'failed' | 'pending' | 'running';
  executionCount: number;
  history: CronJobRun[];
}

export interface CronJobRun {
  timestamp: number;
  status: 'success' | 'failed';
  duration: number;
  error?: string;
  output?: string;
}

export interface SubAgentTask {
  taskId: string;
  sessionKey: string;
  started: number;
  completed?: number;
  description: string;
  deliverable?: string;
  status: 'active' | 'completed' | 'failed';
  method?: string;
  reason?: string;
  retryMethod?: string;
}

export interface ActivityItem {
  id: string;
  type: 'lead' | 'opportunity' | 'ad' | 'cron' | 'task';
  title: string;
  description: string;
  timestamp: number;
  severity?: 'info' | 'warning' | 'error' | 'success';
}

export interface DashboardData {
  stats: {
    leads: number;
    pipelineValue: number;
    adSpend: number;
    cronHealth: number;
  };
  priorities: ActivityItem[];
  recentActivity: ActivityItem[];
  weather?: {
    temp: string;
    condition: string;
    location: string;
  };
}
