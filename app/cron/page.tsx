'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CheckCircle2, XCircle, Clock, Play, Pause, Trash2 } from 'lucide-react';

export default function CronPage() {
  const cronJobs = [
    {
      id: '1',
      name: 'GHL Pipeline Sync',
      schedule: '0 */2 * * *',
      lastRun: Date.now() - 2 * 60 * 60 * 1000,
      nextRun: Date.now() + 10 * 60 * 1000,
      status: 'success' as const,
      executionCount: 1247,
    },
    {
      id: '2',
      name: 'Meta Ads Optimization',
      schedule: '0 3 * * *',
      lastRun: Date.now() - 5 * 60 * 60 * 1000,
      nextRun: Date.now() + 19 * 60 * 60 * 1000,
      status: 'failed' as const,
      executionCount: 453,
    },
    {
      id: '3',
      name: 'Daily Dashboard Report',
      schedule: '0 8 * * *',
      lastRun: Date.now() - 30 * 60 * 1000,
      nextRun: Date.now() + 23 * 60 * 60 * 1000,
      status: 'success' as const,
      executionCount: 892,
    },
    {
      id: '4',
      name: 'Customer Follow-up Emails',
      schedule: '0 4 * * *',
      lastRun: Date.now() - 4 * 60 * 60 * 1000,
      nextRun: Date.now() + 20 * 60 * 60 * 1000,
      status: 'success' as const,
      executionCount: 654,
    },
  ];

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('en-CA', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getTimeUntil = (timestamp: number) => {
    const diff = timestamp - Date.now();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 24) return `${Math.floor(hours / 24)}d ${hours % 24}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const successRate = (cronJobs.filter(j => j.status === 'success').length / cronJobs.length) * 100;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Cron Jobs</h1>
          <p className="text-muted-foreground">Scheduled tasks and automation</p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{cronJobs.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{successRate.toFixed(0)}%</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Failed (24h)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">1</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Next Run</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{getTimeUntil(Math.min(...cronJobs.map(j => j.nextRun)))}</div>
            </CardContent>
          </Card>
        </div>

        {/* Failed Jobs Alert */}
        {cronJobs.some(j => j.status === 'failed') && (
          <Card className="border-red-500 bg-red-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600">
                <XCircle className="h-5 w-5" />
                Failed Jobs Detected
              </CardTitle>
              <CardDescription>These jobs need immediate attention</CardDescription>
            </CardHeader>
            <CardContent>
              {cronJobs.filter(j => j.status === 'failed').map((job) => (
                <div key={job.id} className="flex items-center justify-between rounded-lg bg-card p-3">
                  <div>
                    <div className="font-semibold">{job.name}</div>
                    <div className="text-sm text-muted-foreground">
                      Last failed: {formatTime(job.lastRun)}
                    </div>
                  </div>
                  <Button size="sm">Retry</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Jobs Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Cron Jobs</CardTitle>
            <CardDescription>Manage and monitor scheduled tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job Name</TableHead>
                  <TableHead>Schedule</TableHead>
                  <TableHead>Last Run</TableHead>
                  <TableHead>Next Run</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Runs</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cronJobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell className="font-medium">{job.name}</TableCell>
                    <TableCell>
                      <code className="text-xs bg-muted px-2 py-1 rounded">{job.schedule}</code>
                    </TableCell>
                    <TableCell>{formatTime(job.lastRun)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        {getTimeUntil(job.nextRun)}
                      </div>
                    </TableCell>
                    <TableCell>
                      {job.status === 'success' ? (
                        <Badge className="bg-green-600">
                          <CheckCircle2 className="mr-1 h-3 w-3" />
                          Success
                        </Badge>
                      ) : (
                        <Badge variant="destructive">
                          <XCircle className="mr-1 h-3 w-3" />
                          Failed
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>{job.executionCount.toLocaleString()}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button size="sm" variant="ghost">
                          <Play className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Pause className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Button>Add New Cron Job</Button>
      </div>
    </DashboardLayout>
  );
}
