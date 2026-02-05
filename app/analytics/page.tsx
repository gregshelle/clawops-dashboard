'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TrendingUp, TrendingDown, DollarSign, Users } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h1>
            <p className="text-muted-foreground">Trends, forecasts, and insights</p>
          </div>
          <Select defaultValue="30d">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Date range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="custom">Custom range</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Lead Velocity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+18%</div>
              <div className="flex items-center text-xs text-green-600">
                <TrendingUp className="mr-1 h-3 w-3" />
                vs last period
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Avg CPL Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$6.23</div>
              <div className="flex items-center text-xs text-green-600">
                <TrendingDown className="mr-1 h-3 w-3" />
                -12% improvement
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24.5%</div>
              <div className="flex items-center text-xs text-green-600">
                <TrendingUp className="mr-1 h-3 w-3" />
                +3.2% vs target
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Revenue Forecast</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$420K</div>
              <div className="text-xs text-muted-foreground">Next 30 days</div>
            </CardContent>
          </Card>
        </div>

        {/* Trend Charts */}
        <Tabs defaultValue="leads">
          <TabsList>
            <TabsTrigger value="leads">Lead Trends</TabsTrigger>
            <TabsTrigger value="cpl">CPL Trends</TabsTrigger>
            <TabsTrigger value="revenue">Revenue Forecast</TabsTrigger>
          </TabsList>

          <TabsContent value="leads" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Lead Velocity</CardTitle>
                <CardDescription>Daily lead generation over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                  📊 Chart visualization would appear here (Recharts integration)
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="cpl" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>CPL Trends</CardTitle>
                <CardDescription>Cost per lead optimization over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                  📈 Chart visualization would appear here (Recharts integration)
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="revenue" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Forecast</CardTitle>
                <CardDescription>Projected revenue based on pipeline</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                  💰 Chart visualization would appear here (Recharts integration)
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Insights */}
        <Card>
          <CardHeader>
            <CardTitle>🤖 AI Insights</CardTitle>
            <CardDescription>Automated recommendations based on your data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="rounded-lg bg-green-500/10 border border-green-500 p-4">
                <div className="font-semibold text-green-600">🚀 Scale "19.99 HVAC" Campaign</div>
                <p className="text-sm text-muted-foreground mt-1">
                  This campaign is performing 48% better than target CPL. Recommend increasing budget by $500/day.
                </p>
              </div>
              <div className="rounded-lg bg-yellow-500/10 border border-yellow-500 p-4">
                <div className="font-semibold text-yellow-600">⚠️ Follow up on stuck leads</div>
                <p className="text-sm text-muted-foreground mt-1">
                  15 leads have been in &quot;Quote Sent&quot; stage for &gt;7 days. Average deal value: $11,300.
                </p>
              </div>
              <div className="rounded-lg bg-blue-500/10 border border-blue-500 p-4">
                <div className="font-semibold text-blue-600">💡 Seasonal opportunity detected</div>
                <p className="text-sm text-muted-foreground mt-1">
                  HVAC service demand is 32% higher than usual for February. Consider increasing ad spend.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
