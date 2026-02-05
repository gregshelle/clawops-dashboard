'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle2, XCircle, Clock, ExternalLink, RefreshCw, AlertTriangle } from 'lucide-react';
import type { SubAgentTask } from '@/types';
import { fetchSubAgentTasks } from '@/lib/api';

export default function TasksPage() {
  const [tasks, setTasks] = useState<SubAgentTask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubAgentTasks()
      .then(setTasks)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-muted-foreground">Loading tasks...</div>
        </div>
      </DashboardLayout>
    );
  }

  const activeTasks = tasks.filter(t => t.status === 'active');
  const completedTasks = tasks.filter(t => t.status === 'completed');
  const failedTasks = tasks.filter(t => t.status === 'failed');

  const formatDuration = (started: number, completed?: number) => {
    const end = completed || Date.now();
    const diff = end - started;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('en-CA', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Sub-Agent Tasks</h1>
            <p className="text-muted-foreground">Monitor and manage automated workflows</p>
          </div>
          <Button>
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Active</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeTasks.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Completed (24h)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{completedTasks.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Failed (24h)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{failedTasks.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Math.floor((completedTasks.length / (completedTasks.length + failedTasks.length)) * 100)}%
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Tasks */}
        {activeTasks.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 animate-spin text-blue-600" />
                {activeTasks.length} Active Tasks
              </CardTitle>
              <CardDescription>Currently running sub-agents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {activeTasks.map((task) => (
                  <div key={task.taskId} className="rounded-lg border bg-card p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">Running</Badge>
                          <span className="font-semibold">{task.taskId}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                          <span>Started: {formatTime(task.started)}</span>
                          <span>Duration: {formatDuration(task.started)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Failed Tasks */}
        {failedTasks.length > 0 && (
          <Card className="border-red-500 bg-red-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600">
                <XCircle className="h-5 w-5" />
                {failedTasks.length} Failed Tasks
              </CardTitle>
              <CardDescription>These tasks need attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {failedTasks.map((task) => (
                  <div key={task.taskId} className="rounded-lg bg-card p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="destructive">Failed</Badge>
                          <span className="font-semibold">{task.taskId}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
                        {task.reason && (
                          <div className="flex items-center gap-2 text-sm text-red-600 mt-2">
                            <AlertTriangle className="h-4 w-4" />
                            {task.reason}
                          </div>
                        )}
                        <div className="text-xs text-muted-foreground mt-2">
                          {formatTime(task.started)}
                        </div>
                      </div>
                      <Button size="sm">Retry</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Task Tabs */}
        <Tabs defaultValue="completed">
          <TabsList>
            <TabsTrigger value="completed">
              Completed ({completedTasks.length})
            </TabsTrigger>
            <TabsTrigger value="all">
              All ({tasks.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="completed" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Completed Tasks</CardTitle>
                <CardDescription>Successfully finished tasks (last 24 hours)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {completedTasks.map((task) => (
                    <div key={task.taskId} className="rounded-lg border bg-card p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                            <span className="font-semibold">{task.taskId}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
                          {task.deliverable && (
                            <div className="flex items-center gap-2 text-sm text-blue-600 mt-2">
                              <ExternalLink className="h-4 w-4" />
                              <code className="text-xs">{task.deliverable}</code>
                            </div>
                          )}
                          <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                            <span>Completed: {formatTime(task.completed!)}</span>
                            <span>Duration: {formatDuration(task.started, task.completed)}</span>
                          </div>
                        </div>
                        <Badge className="bg-green-600">Success</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="all" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>All Tasks</CardTitle>
                <CardDescription>Complete task history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tasks.map((task) => (
                    <div key={task.taskId} className="rounded-lg border bg-card p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            {task.status === 'completed' && <CheckCircle2 className="h-5 w-5 text-green-600" />}
                            {task.status === 'failed' && <XCircle className="h-5 w-5 text-red-600" />}
                            {task.status === 'active' && <Clock className="h-5 w-5 text-blue-600 animate-spin" />}
                            <span className="font-semibold">{task.taskId}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
                          <div className="text-xs text-muted-foreground mt-2">
                            {formatTime(task.started)}
                          </div>
                        </div>
                        <Badge
                          className={
                            task.status === 'completed'
                              ? 'bg-green-600'
                              : task.status === 'failed'
                              ? 'bg-red-600'
                              : ''
                          }
                          variant={task.status === 'active' ? 'outline' : 'default'}
                        >
                          {task.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
