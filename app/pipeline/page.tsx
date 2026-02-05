'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download, Search, Filter, MapPin } from 'lucide-react';
import type { Opportunity } from '@/types';
import { fetchOpportunities } from '@/lib/api';

export default function PipelinePage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('all');

  useEffect(() => {
    fetchOpportunities()
      .then(setOpportunities)
      .finally(() => setLoading(false));
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const stages = ['New', 'Qualified', 'Quote Sent', 'Negotiation', 'Won', 'Lost'];

  const filteredOpportunities = opportunities.filter((opp) => {
    const matchesSearch =
      opp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opp.contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opp.source.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = stageFilter === 'all' || opp.stage === stageFilter;
    return matchesSearch && matchesStage;
  });

  const getStageOpportunities = (stage: string) => {
    return filteredOpportunities.filter((opp) => opp.stage === stage);
  };

  const getTotalValue = (opps: Opportunity[]) => {
    return opps.reduce((sum, opp) => sum + opp.value, 0);
  };

  const getStuckLeads = () => {
    return filteredOpportunities.filter((opp) => opp.daysInStage > 5 && opp.stage !== 'Won' && opp.stage !== 'Lost');
  };

  const getHotDeals = () => {
    return filteredOpportunities.filter((opp) => opp.value > 15000 && (opp.stage === 'Negotiation' || opp.stage === 'Quote Sent'));
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Value', 'Stage', 'Source', 'Days in Stage', 'Contact', 'Location'];
    const rows = filteredOpportunities.map((opp) => [
      opp.name,
      opp.value,
      opp.stage,
      opp.source,
      opp.daysInStage,
      opp.contact.name,
      `${opp.location?.city}, ${opp.location?.province}`,
    ]);
    
    const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pipeline-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-muted-foreground">Loading pipeline...</div>
        </div>
      </DashboardLayout>
    );
  }

  const stuckLeads = getStuckLeads();
  const hotDeals = getHotDeals();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Sales Pipeline</h1>
            <p className="text-muted-foreground">{filteredOpportunities.length} opportunities • {formatCurrency(getTotalValue(filteredOpportunities))} total value</p>
          </div>
          <Button onClick={exportToCSV}>
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, contact, or source..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
              <Select value={stageFilter} onValueChange={setStageFilter}>
                <SelectTrigger className="w-[200px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Filter by stage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Stages</SelectItem>
                  {stages.map((stage) => (
                    <SelectItem key={stage} value={stage}>
                      {stage}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Stuck Leads Alert */}
        {stuckLeads.length > 0 && (
          <Card className="border-yellow-500 bg-yellow-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                ⚠️ {stuckLeads.length} Stuck Leads
              </CardTitle>
              <CardDescription>These leads have been in their stage for more than 5 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {stuckLeads.slice(0, 5).map((opp) => (
                  <div key={opp.id} className="flex items-center justify-between rounded-lg bg-card p-3">
                    <div>
                      <div className="font-semibold">{opp.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {formatCurrency(opp.value)} • {opp.stage} • {opp.daysInStage} days
                      </div>
                    </div>
                    <Badge variant="destructive">{opp.daysInStage}d</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Hot Deals */}
        {hotDeals.length > 0 && (
          <Card className="border-green-500 bg-green-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🔥 {hotDeals.length} Hot Deals
              </CardTitle>
              <CardDescription>High-value opportunities ready to close</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {hotDeals.slice(0, 5).map((opp) => (
                  <div key={opp.id} className="flex items-center justify-between rounded-lg bg-card p-3">
                    <div>
                      <div className="font-semibold">{opp.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {formatCurrency(opp.value)} • {opp.stage} • {opp.contact.name}
                      </div>
                    </div>
                    <Badge className="bg-green-600">{formatCurrency(opp.value)}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Pipeline Board */}
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
          {stages.map((stage) => {
            const stageOpps = getStageOpportunities(stage);
            const stageValue = getTotalValue(stageOpps);

            return (
              <Card key={stage}>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">{stage}</CardTitle>
                  <CardDescription>
                    {stageOpps.length} deals • {formatCurrency(stageValue)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {stageOpps.slice(0, 10).map((opp) => (
                      <div
                        key={opp.id}
                        className={`rounded-lg border bg-card p-3 text-sm cursor-pointer hover:shadow-md transition-shadow ${
                          opp.daysInStage > 5 ? 'border-yellow-500' : ''
                        }`}
                      >
                        <div className="font-semibold truncate">{opp.name}</div>
                        <div className="text-muted-foreground">{formatCurrency(opp.value)}</div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                          <MapPin className="h-3 w-3" />
                          {opp.location?.city}
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <Badge variant="outline" className="text-xs">
                            {opp.source}
                          </Badge>
                          {opp.daysInStage > 5 && (
                            <Badge variant="destructive" className="text-xs">
                              {opp.daysInStage}d
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                    {stageOpps.length > 10 && (
                      <div className="text-xs text-center text-muted-foreground pt-2">
                        +{stageOpps.length - 10} more
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Source Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Lead Source Breakdown</CardTitle>
            <CardDescription>Performance by traffic source</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Array.from(new Set(filteredOpportunities.map((o) => o.source))).map((source) => {
                const sourceOpps = filteredOpportunities.filter((o) => o.source === source);
                const sourceValue = getTotalValue(sourceOpps);
                const percentage = (sourceOpps.length / filteredOpportunities.length) * 100;

                return (
                  <div key={source} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{source}</span>
                      <span className="text-muted-foreground">
                        {sourceOpps.length} leads • {formatCurrency(sourceValue)}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
