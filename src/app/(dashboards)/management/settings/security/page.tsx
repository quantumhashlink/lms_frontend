"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, Lock, Key } from "lucide-react";

export default function SecuritySettingsPage() {
  return (
    <div className="flex flex-col gap-6 p-6 bg-white dark:bg-gray-950 rounded-lg">
      <h1 className="text-3xl font-bold tracking-tight">Security Settings</h1>
      <p className="text-muted-foreground">
        Manage security settings, authentication, and access control
      </p>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-blue-600" />
            <CardTitle>Authentication</CardTitle>
          </div>
          <CardDescription>
            Configure how users authenticate to the system
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="two-factor">Two-factor authentication</Label>
                <p className="text-sm text-muted-foreground">
                  Require two-factor authentication for all administrative users
                </p>
              </div>
              <Switch id="two-factor" />
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="sso">Single Sign-On (SSO)</Label>
                <p className="text-sm text-muted-foreground">
                  Enable SSO authentication with external identity providers
                </p>
              </div>
              <Switch id="sso" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password-policy">Password Policy</Label>
              <Select defaultValue="strong">
                <SelectTrigger id="password-policy">
                  <SelectValue placeholder="Select password policy" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Basic (minimum 8 characters)</SelectItem>
                  <SelectItem value="medium">Medium (8 chars, uppercase, numbers)</SelectItem>
                  <SelectItem value="strong">Strong (8 chars, uppercase, numbers, symbols)</SelectItem>
                  <SelectItem value="custom">Custom policy</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
              <Input type="number" id="session-timeout" defaultValue="30" min="5" max="240" />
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
            <Shield className="h-5 w-5 text-blue-600" />
            <CardTitle>Access Control</CardTitle>
          </div>
          <CardDescription>
            Manage permissions and role-based access control
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="role-based">Role-based access control</Label>
                <p className="text-sm text-muted-foreground">
                  Enable fine-grained control over user permissions
                </p>
              </div>
              <Switch id="role-based" defaultChecked />
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="ip-restrictions">IP restrictions</Label>
                <p className="text-sm text-muted-foreground">
                  Restrict access based on IP addresses or ranges
                </p>
              </div>
              <Switch id="ip-restrictions" />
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
            <Key className="h-5 w-5 text-blue-600" />
            <CardTitle>Security Monitoring</CardTitle>
          </div>
          <CardDescription>
            Configure security monitoring and threat detection
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="login-monitoring">Login attempt monitoring</Label>
                <p className="text-sm text-muted-foreground">
                  Monitor and alert on suspicious login attempts
                </p>
              </div>
              <Switch id="login-monitoring" defaultChecked />
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="activity-logging">Activity logging</Label>
                <p className="text-sm text-muted-foreground">
                  Log all user activities for security audit
                </p>
              </div>
              <Switch id="activity-logging" defaultChecked />
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="security-alerts">Security alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Send alerts for suspicious activities to administrators
                </p>
              </div>
              <Switch id="security-alerts" />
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
