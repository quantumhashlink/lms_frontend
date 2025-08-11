"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Globe, Share2, Database, Cloud } from "lucide-react";

export default function IntegrationSettingsPage() {
  return (
    <div className="flex flex-col gap-6 p-6 bg-white dark:bg-gray-950 rounded-lg">
      <h1 className="text-3xl font-bold tracking-tight">Integration Settings</h1>
      <p className="text-muted-foreground">
        Connect external services and third-party applications
      </p>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-blue-600" />
            <CardTitle>API Configuration</CardTitle>
          </div>
          <CardDescription>
            Configure API settings for external integrations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="enable-api">Enable API Access</Label>
                <p className="text-sm text-muted-foreground">
                  Allow external applications to access your LMS data via API
                </p>
              </div>
              <Switch id="enable-api" defaultChecked />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="api-key">API Key</Label>
              <div className="flex space-x-2">
                <Input id="api-key" value="sk_test_KJ2rgf89sKJ324ka8M92KSL" readOnly className="flex-1" />
                <Button variant="secondary">Regenerate</Button>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Keep this key secure. Do not share it publicly.
              </p>
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="rate-limiting">API Rate Limiting</Label>
                <p className="text-sm text-muted-foreground">
                  Limit the number of API requests per minute
                </p>
              </div>
              <Switch id="rate-limiting" defaultChecked />
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button>Save Changes</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-4">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Share2 className="h-5 w-5 text-blue-600" />
            <CardTitle>Third-Party Integrations</CardTitle>
          </div>
          <CardDescription>
            Connect with popular services and platforms
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="google-integration">Google Workspace Integration</Label>
                <p className="text-sm text-muted-foreground">
                  Connect with Google Calendar, Google Drive, and Gmail
                </p>
              </div>
              <Switch id="google-integration" />
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="microsoft-integration">Microsoft 365 Integration</Label>
                <p className="text-sm text-muted-foreground">
                  Connect with Microsoft Teams, OneDrive, and Outlook
                </p>
              </div>
              <Switch id="microsoft-integration" />
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="zoom-integration">Zoom Integration</Label>
                <p className="text-sm text-muted-foreground">
                  Connect with Zoom for video conferencing
                </p>
              </div>
              <Switch id="zoom-integration" />
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="payment-integration">Payment Gateway Integration</Label>
                <p className="text-sm text-muted-foreground">
                  Connect with payment processors for fee collection
                </p>
              </div>
              <Switch id="payment-integration" />
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button>Save Changes</Button>
          </div>
        </CardContent>
      </Card>
      
      <Card className="mt-4">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5 text-blue-600" />
            <CardTitle>Data Integration</CardTitle>
          </div>
          <CardDescription>
            Configure data import/export settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="enable-import">Enable Data Import</Label>
                <p className="text-sm text-muted-foreground">
                  Allow importing data from external sources
                </p>
              </div>
              <Switch id="enable-import" defaultChecked />
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="enable-export">Enable Data Export</Label>
                <p className="text-sm text-muted-foreground">
                  Allow exporting data to external systems
                </p>
              </div>
              <Switch id="enable-export" defaultChecked />
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="scheduled-export">Scheduled Exports</Label>
                <p className="text-sm text-muted-foreground">
                  Enable automated scheduled data exports
                </p>
              </div>
              <Switch id="scheduled-export" />
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button>Save Changes</Button>
          </div>
        </CardContent>
      </Card>
      
      <Card className="mt-4">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Cloud className="h-5 w-5 text-blue-600" />
            <CardTitle>Cloud Services</CardTitle>
          </div>
          <CardDescription>
            Configure cloud storage and service settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="cloud-storage">Cloud Storage Integration</Label>
                <p className="text-sm text-muted-foreground">
                  Connect to cloud storage providers like AWS S3, Azure Blob Storage
                </p>
              </div>
              <Switch id="cloud-storage" />
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="cdn-integration">CDN Integration</Label>
                <p className="text-sm text-muted-foreground">
                  Use content delivery networks for media files
                </p>
              </div>
              <Switch id="cdn-integration" />
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button>Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
