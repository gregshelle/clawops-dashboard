'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Bell, Key, Palette, User } from 'lucide-react';

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">Manage dashboard preferences and integrations</p>
        </div>

        <Tabs defaultValue="api">
          <TabsList>
            <TabsTrigger value="api">
              <Key className="mr-2 h-4 w-4" />
              API Keys
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="mr-2 h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="appearance">
              <Palette className="mr-2 h-4 w-4" />
              Appearance
            </TabsTrigger>
            <TabsTrigger value="profile">
              <User className="mr-2 h-4 w-4" />
              Profile
            </TabsTrigger>
          </TabsList>

          <TabsContent value="api" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>API Credentials</CardTitle>
                <CardDescription>Manage integrations with external services</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>GoHighLevel API</Label>
                      <p className="text-sm text-muted-foreground">CRM and pipeline data</p>
                    </div>
                    <Badge className="bg-green-600">Connected</Badge>
                  </div>
                  <Input type="password" value="pit-9211273d-****-****-****-********" disabled />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Facebook Ads API</Label>
                      <p className="text-sm text-muted-foreground">Campaign performance data</p>
                    </div>
                    <Badge className="bg-green-600">Connected</Badge>
                  </div>
                  <Input type="password" value="EAAaUgN********" disabled />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>OpenClaw Gateway</Label>
                      <p className="text-sm text-muted-foreground">Cron jobs and automation</p>
                    </div>
                    <Badge className="bg-green-600">Connected</Badge>
                  </div>
                  <Input type="text" value="ws://localhost:19000" disabled />
                </div>

                <Button>Update Credentials</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Configure alerts and notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Browser Notifications</Label>
                    <p className="text-sm text-muted-foreground">Get desktop alerts for urgent items</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Stuck Lead Alerts</Label>
                    <p className="text-sm text-muted-foreground">Notify when leads are inactive &gt;5 days</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Failed Cron Job Alerts</Label>
                    <p className="text-sm text-muted-foreground">Alert when scheduled tasks fail</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>High-Value Deal Alerts</Label>
                    <p className="text-sm text-muted-foreground">Notify for deals over $15,000</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Daily Summary Email</Label>
                    <p className="text-sm text-muted-foreground">Receive daily dashboard summary at 8 AM</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Button>Save Preferences</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appearance" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Dashboard Appearance</CardTitle>
                <CardDescription>Customize how your dashboard looks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Theme</Label>
                  <div className="flex gap-4">
                    <Button variant="outline" className="flex-1 bg-zinc-950 text-white border-primary">
                      Dark (Current)
                    </Button>
                    <Button variant="outline" className="flex-1" disabled>
                      Light
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-refresh</Label>
                    <p className="text-sm text-muted-foreground">Automatically refresh data every 5 minutes</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Compact View</Label>
                    <p className="text-sm text-muted-foreground">Show more data with smaller cards</p>
                  </div>
                  <Switch />
                </div>

                <Button>Save Changes</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>User Profile</CardTitle>
                <CardDescription>Your dashboard account information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input defaultValue="Greg Shelley" />
                </div>

                <div className="space-y-2">
                  <Label>Business</Label>
                  <Input defaultValue="Custom Contracting Inc." disabled />
                </div>

                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input defaultValue="Brantford, ON" disabled />
                </div>

                <Button>Update Profile</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
