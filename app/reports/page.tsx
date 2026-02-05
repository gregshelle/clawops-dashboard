'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileText, Download, Search, Calendar } from 'lucide-react';

export default function ReportsPage() {
  const reports = [
    { id: '1', title: 'Daily Dashboard - Feb 5, 2026', type: 'daily', date: '2026-02-05', size: '124 KB' },
    { id: '2', title: 'Weekly Pipeline Summary', type: 'weekly', date: '2026-02-01', size: '89 KB' },
    { id: '3', title: 'Facebook Ads Performance - January', type: 'monthly', date: '2026-01-31', size: '256 KB' },
    { id: '4', title: 'Customer Communication SOP', type: 'sop', date: '2026-02-04', size: '45 KB' },
    { id: '5', title: 'Q1 Revenue Forecast', type: 'analytics', date: '2026-01-28', size: '178 KB' },
    { id: '6', title: 'Lead Source Analysis', type: 'analytics', date: '2026-01-25', size: '93 KB' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Reports Archive</h1>
            <p className="text-muted-foreground">Access all generated reports and documents</p>
          </div>
          <Button>Generate New Report</Button>
        </div>

        {/* Search and Filter */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search reports..." className="pl-9" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="sop">SOPs</SelectItem>
                  <SelectItem value="analytics">Analytics</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="newest">
                <SelectTrigger className="w-[180px]">
                  <Calendar className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Sort" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Reports Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reports.map((report) => (
            <Card key={report.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <FileText className="h-8 w-8 text-primary" />
                  <Badge variant="outline">{report.type}</Badge>
                </div>
                <CardTitle className="text-base mt-4">{report.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{report.date}</span>
                    <span>{report.size}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">View</Button>
                    <Button size="sm" variant="outline">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
