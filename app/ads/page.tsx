'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Pause,
  Play,
  DollarSign,
  Users,
  MousePointerClick,
  Eye,
} from 'lucide-react';
import type { CampaignPerformance } from '@/types';
import { fetchCampaignPerformance } from '@/lib/api';

export default function AdsPage() {
  const [campaigns, setCampaigns] = useState<CampaignPerformance[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCampaignPerformance()
      .then(setCampaigns)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-muted-foreground">Loading ad performance...</div>
        </div>
      </DashboardLayout>
    );
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  const activeCampaigns = campaigns.filter((c) => c.status === 'active' || c.status === 'strong' || c.status === 'scale_immediately' || c.status === 'needs_attention');
  const pausedCampaigns = campaigns.filter((c) => c.status === 'paused');
  const topPerformers = campaigns.filter((c) => c.status === 'scale_immediately' || c.status === 'strong');
  const needsAttention = campaigns.filter((c) => c.status === 'needs_attention');

  const totalSpend = campaigns.reduce((sum, c) => sum + c.spend, 0);
  const totalLeads = campaigns.reduce((sum, c) => sum + c.leads, 0);
  const avgCPL = totalLeads > 0 ? totalSpend / totalLeads : 0;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scale_immediately':
        return 'bg-green-600';
      case 'strong':
        return 'bg-blue-600';
      case 'needs_attention':
        return 'bg-yellow-600';
      case 'paused':
        return 'bg-gray-600';
      default:
        return 'bg-gray-600';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'scale_immediately':
        return 'Scale Now';
      case 'strong':
        return 'Strong';
      case 'needs_attention':
        return 'Monitor';
      case 'paused':
        return 'Paused';
      default:
        return status;
    }
  };

  const CampaignCard = ({ campaign }: { campaign: CampaignPerformance }) => (
    <Card className={campaign.status === 'paused' ? 'opacity-60' : ''}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-base">{campaign.name}</CardTitle>
            <CardDescription className="flex items-center gap-2 mt-1">
              <Badge className={getStatusColor(campaign.status)}>
                {getStatusLabel(campaign.status)}
              </Badge>
              {campaign.status === 'paused' && (
                <Pause className="h-3 w-3" />
              )}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="text-xs text-muted-foreground">CPL</div>
              <div className={`text-2xl font-bold ${campaign.cpl <= 6 ? 'text-green-600' : campaign.cpl <= 12 ? 'text-yellow-600' : 'text-red-600'}`}>
                {formatCurrency(campaign.cpl)}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Leads</div>
              <div className="text-2xl font-bold">{campaign.leads}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Spend</div>
              <div className="text-lg font-semibold">{formatCurrency(campaign.spend)}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">CTR</div>
              <div className="text-lg font-semibold">{campaign.ctr?.toFixed(2)}%</div>
            </div>
          </div>

          {/* Performance Indicators */}
          {campaign.impressions && (
            <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
              <div className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                {formatNumber(campaign.impressions)}
              </div>
              <div className="flex items-center gap-1">
                <MousePointerClick className="h-3 w-3" />
                {formatNumber(campaign.clicks || 0)}
              </div>
            </div>
          )}

          {/* Action/Reason */}
          {(campaign.action || campaign.reason) && (
            <div className="text-xs text-muted-foreground pt-2 border-t">
              {campaign.action && <div>💡 {campaign.action}</div>}
              {campaign.reason && <div>🔻 {campaign.reason}</div>}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            {campaign.status === 'scale_immediately' && (
              <Button size="sm" className="w-full bg-green-600 hover:bg-green-700">
                <TrendingUp className="mr-2 h-3 w-3" />
                Scale Budget
              </Button>
            )}
            {campaign.status === 'needs_attention' && (
              <Button size="sm" variant="outline" className="w-full">
                <AlertTriangle className="mr-2 h-3 w-3" />
                Review
              </Button>
            )}
            {campaign.status === 'paused' && (
              <Button size="sm" variant="outline" className="w-full">
                <Play className="mr-2 h-3 w-3" />
                Reactivate
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Facebook Ads Performance</h1>
          <p className="text-muted-foreground">Real-time campaign monitoring & optimization</p>
        </div>

        {/* Summary Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Spend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalSpend)}</div>
              <div className="text-xs text-muted-foreground">Last 30 days</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalLeads}</div>
              <div className="flex items-center text-xs text-green-600">
                <TrendingUp className="mr-1 h-3 w-3" />
                +18% vs last period
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Avg CPL</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(avgCPL)}</div>
              <div className="flex items-center text-xs text-green-600">
                <TrendingDown className="mr-1 h-3 w-3" />
                -12% improvement
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeCampaigns.length}</div>
              <div className="text-xs text-muted-foreground">{pausedCampaigns.length} paused</div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performers Alert */}
        {topPerformers.length > 0 && (
          <Card className="border-green-500 bg-green-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🚀 {topPerformers.length} Top Performers
              </CardTitle>
              <CardDescription>These campaigns are crushing it - consider scaling</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {topPerformers.map((campaign) => (
                  <div key={campaign.id} className="rounded-lg bg-card p-4">
                    <div className="font-semibold">{campaign.name}</div>
                    <div className="text-2xl font-bold text-green-600 mt-2">
                      {formatCurrency(campaign.cpl)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {campaign.leads} leads • {formatCurrency(campaign.spend)} spent
                    </div>
                    {campaign.status === 'scale_immediately' && (
                      <Button size="sm" className="w-full mt-3 bg-green-600 hover:bg-green-700">
                        <TrendingUp className="mr-2 h-3 w-3" />
                        Scale Now
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Needs Attention */}
        {needsAttention.length > 0 && (
          <Card className="border-yellow-500 bg-yellow-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                ⚠️ {needsAttention.length} Campaigns Need Attention
              </CardTitle>
              <CardDescription>Monitor these closely - may need optimization</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {needsAttention.map((campaign) => (
                  <div key={campaign.id} className="flex items-center justify-between rounded-lg bg-card p-3">
                    <div>
                      <div className="font-semibold">{campaign.name}</div>
                      <div className="text-sm text-muted-foreground">
                        CPL: {formatCurrency(campaign.cpl)} • {campaign.action}
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Review
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Campaign Tabs */}
        <Tabs defaultValue="active">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="active">
              Active ({activeCampaigns.length})
            </TabsTrigger>
            <TabsTrigger value="paused">
              Paused ({pausedCampaigns.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="mt-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {activeCampaigns.map((campaign) => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="paused" className="mt-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {pausedCampaigns.map((campaign) => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* ROI Calculator */}
        <Card>
          <CardHeader>
            <CardTitle>📊 ROI Calculator</CardTitle>
            <CardDescription>Estimated revenue based on current performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <div className="text-sm text-muted-foreground">Total Leads</div>
                <div className="text-3xl font-bold">{totalLeads}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Est. Close Rate (25%)</div>
                <div className="text-3xl font-bold">{Math.floor(totalLeads * 0.25)}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Est. Revenue (Avg $8.5k)</div>
                <div className="text-3xl font-bold text-green-600">
                  {formatCurrency(Math.floor(totalLeads * 0.25) * 8500)}
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t">
              <div className="flex items-center justify-between text-lg font-semibold">
                <span>ROI</span>
                <span className="text-green-600">
                  {((Math.floor(totalLeads * 0.25) * 8500 - totalSpend) / totalSpend * 100).toFixed(0)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
