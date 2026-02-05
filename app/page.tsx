'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Target,
  AlertTriangle,
  CheckCircle2,
  Clock,
  CloudSun,
  ArrowRight,
} from 'lucide-react';
import type { DashboardData } from '@/types';
import { fetchDashboardData } from '@/lib/api';
import Link from 'next/link';

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-muted-foreground">Loading dashboard...</div>
        </div>
      </DashboardLayout>
    );
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-muted-foreground">
            {new Date().toLocaleDateString('en-CA', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>

        {/* Weather + Business Status */}
        {data.weather && (
          <Card>
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <CloudSun className="h-8 w-8 text-blue-500" />
                <div>
                  <div className="text-2xl font-bold">{data.weather.temp}</div>
                  <div className="text-sm text-muted-foreground">
                    {data.weather.condition} • {data.weather.location}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">🔥 Peak HVAC Season</div>
                <div className="text-xs text-muted-foreground">High urgency for service</div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Leads</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.stats.leads}</div>
              <div className="flex items-center text-xs text-green-600 dark:text-green-400">
                <TrendingUp className="mr-1 h-3 w-3" />
                +12% from last week
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pipeline Value</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(data.stats.pipelineValue)}</div>
              <div className="flex items-center text-xs text-green-600 dark:text-green-400">
                <TrendingUp className="mr-1 h-3 w-3" />
                +8% from last month
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Ad Spend (MTD)</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(data.stats.adSpend)}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingDown className="mr-1 h-3 w-3" />
                Avg CPL: $6.23
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Cron Health</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.stats.cronHealth}%</div>
              <Progress value={data.stats.cronHealth} className="mt-2" />
            </CardContent>
          </Card>
        </div>

        {/* Priority Items */}
        <Card>
          <CardHeader>
            <CardTitle>🔥 Today's Priorities</CardTitle>
            <CardDescription>Top 5 items that need your attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.priorities.map((priority) => (
                <Alert key={priority.id} className={priority.severity === 'error' ? 'border-red-500' : ''}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      {priority.severity === 'success' && <CheckCircle2 className="h-5 w-5 text-green-600" />}
                      {priority.severity === 'warning' && <AlertTriangle className="h-5 w-5 text-yellow-600" />}
                      {priority.severity === 'error' && <AlertTriangle className="h-5 w-5 text-red-600" />}
                      <div>
                        <div className="font-semibold">{priority.title}</div>
                        <AlertDescription className="text-sm">{priority.description}</AlertDescription>
                        <div className="text-xs text-muted-foreground mt-1">
                          {new Date(priority.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <Badge variant={priority.severity === 'error' ? 'destructive' : 'secondary'}>
                      {priority.type}
                    </Badge>
                  </div>
                </Alert>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Last 24 hours</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4 text-sm">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{activity.title}</div>
                    <div className="text-muted-foreground">{activity.description}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {new Date(activity.timestamp).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Access */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Access</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-4">
              <Button variant="outline" className="justify-between" asChild>
                <Link href="/pipeline">
                  View Pipeline
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" className="justify-between" asChild>
                <Link href="/ads">
                  Facebook Ads
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" className="justify-between" asChild>
                <Link href="/tasks">
                  Active Tasks
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" className="justify-between" asChild>
                <Link href="/cron">
                  Cron Jobs
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
