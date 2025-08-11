"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Bell, Mail, MessageSquare } from "lucide-react";

export default function NotificationSettingsPage() {
  return (
    <div className="flex flex-col gap-6 p-6 bg-white dark:bg-gray-950 rounded-lg">
      <h1 className="text-3xl font-bold tracking-tight">Notification Settings</h1>
      <p className="text-muted-foreground">
        Configure email, SMS, and in-app notification preferences
      </p>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-blue-600" />
            <CardTitle>Email Notifications</CardTitle>
          </div>
          <CardDescription>
            Configure email notification settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-2">
              <Label htmlFor="smtp-server">SMTP Server</Label>
              <Input id="smtp-server" placeholder="smtp.example.com" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="smtp-port">SMTP Port</Label>
                <Input id="smtp-port" placeholder="587" type="number" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="smtp-security">Security</Label>
                <Input id="smtp-security" placeholder="TLS" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="smtp-username">SMTP Username</Label>
              <Input id="smtp-username" placeholder="notifications@example.com" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="smtp-password">SMTP Password</Label>
              <Input id="smtp-password" type="password" placeholder="••••••••" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="from-email">From Email</Label>
              <Input id="from-email" placeholder="no-reply@example.com" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email-signature">Email Signature</Label>
              <Textarea id="email-signature" rows={3} placeholder="Your LMS Team" />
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
            <MessageSquare className="h-5 w-5 text-blue-600" />
            <CardTitle>SMS Notifications</CardTitle>
          </div>
          <CardDescription>
            Configure SMS notification settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="enable-sms">Enable SMS Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Send important notifications via SMS
                </p>
              </div>
              <Switch id="enable-sms" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="sms-provider">SMS Provider</Label>
              <Input id="sms-provider" placeholder="Twilio" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="sms-api-key">API Key</Label>
              <Input id="sms-api-key" type="password" placeholder="••••••••" />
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
            <Bell className="h-5 w-5 text-blue-600" />
            <CardTitle>In-App Notifications</CardTitle>
          </div>
          <CardDescription>
            Configure in-app notification preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="enable-notifications">Enable In-App Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Show notifications inside the application
                </p>
              </div>
              <Switch id="enable-notifications" defaultChecked />
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="notification-sound">Notification Sounds</Label>
                <p className="text-sm text-muted-foreground">
                  Play a sound when receiving notifications
                </p>
              </div>
              <Switch id="notification-sound" />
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
