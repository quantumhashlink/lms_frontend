"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Save, Mail, Shield, Bell, Globe, Palette } from "lucide-react";

export default function AdminSettings() {
  const [isEmailNotifications, setIsEmailNotifications] = useState(true);
  const [isAutomaticBackups, setIsAutomaticBackups] = useState(true);
  const [isTwoFactorRequired, setIsTwoFactorRequired] = useState(false);
  const [saving, setSaving] = useState(false);

  // Mock function to simulate saving settings
  const handleSave = () => {
    setSaving(true);
    // Simulate API delay
    setTimeout(() => {
      setSaving(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <h1 className="text-2xl font-bold">System Settings</h1>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full md:w-auto grid-cols-4 lg:grid-cols-5">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="backups" className="hidden lg:flex">Backups</TabsTrigger>
        </TabsList>
        
        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
              <CardDescription>
                Manage your system-wide settings.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="system-name">System Name</Label>
                <Input id="system-name" defaultValue="LMS EduPortal" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="support-email">Support Email</Label>
                <Input id="support-email" type="email" defaultValue="support@lms-eduportal.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="default-language">Default Language</Label>
                <Select defaultValue="en">
                  <SelectTrigger id="default-language">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                    <SelectItem value="de">German</SelectItem>
                    <SelectItem value="ar">Arabic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="timezone">Default Timezone</Label>
                <Select defaultValue="utc">
                  <SelectTrigger id="timezone">
                    <SelectValue placeholder="Select timezone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="utc">UTC (Coordinated Universal Time)</SelectItem>
                    <SelectItem value="est">EST (Eastern Standard Time)</SelectItem>
                    <SelectItem value="cst">CST (Central Standard Time)</SelectItem>
                    <SelectItem value="mst">MST (Mountain Standard Time)</SelectItem>
                    <SelectItem value="pst">PST (Pacific Standard Time)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <Checkbox id="maintenance-mode" />
                <Label htmlFor="maintenance-mode">Enable Maintenance Mode</Label>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
                {!saving && <Save className="ml-2 h-4 w-4" />}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="mr-2 h-5 w-5" />
                Security Settings
              </CardTitle>
              <CardDescription>
                Configure security and authentication options.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Two-Factor Authentication</Label>
                  <p className="text-sm text-gray-500">Require 2FA for all admin users</p>
                </div>
                <Switch 
                  checked={isTwoFactorRequired}
                  onCheckedChange={setIsTwoFactorRequired}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password-policy">Password Policy</Label>
                <Select defaultValue="strong">
                  <SelectTrigger id="password-policy">
                    <SelectValue placeholder="Select password policy" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basic">Basic (8+ characters)</SelectItem>
                    <SelectItem value="standard">Standard (8+ chars, uppercase, number)</SelectItem>
                    <SelectItem value="strong">Strong (10+ chars, uppercase, number, symbol)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                <Input id="session-timeout" type="number" defaultValue="30" />
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <Checkbox id="enforce-ssl" defaultChecked />
                <Label htmlFor="enforce-ssl">Enforce SSL for all connections</Label>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : "Save Security Settings"}
                {!saving && <Save className="ml-2 h-4 w-4" />}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="mr-2 h-5 w-5" />
                Notification Settings
              </CardTitle>
              <CardDescription>
                Configure how and when notifications are sent.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-gray-500">Send notifications via email</p>
                </div>
                <Switch 
                  checked={isEmailNotifications}
                  onCheckedChange={setIsEmailNotifications}
                />
              </div>
              
              <div className="space-y-4 pt-4">
                <h3 className="text-sm font-medium">Notification Events</h3>
                
                <div className="grid gap-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="notify-new-user" defaultChecked />
                    <Label htmlFor="notify-new-user">New user registrations</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="notify-institute-registration" defaultChecked />
                    <Label htmlFor="notify-institute-registration">Institute registrations</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="notify-payment" defaultChecked />
                    <Label htmlFor="notify-payment">Payment receipts</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="notify-system-alert" defaultChecked />
                    <Label htmlFor="notify-system-alert">System alerts</Label>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-4">
                <Label htmlFor="email-sender">Notification Email Sender</Label>
                <Input id="email-sender" type="email" defaultValue="no-reply@lms-eduportal.com" />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : "Save Notification Settings"}
                {!saving && <Save className="ml-2 h-4 w-4" />}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="branding">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Palette className="mr-2 h-5 w-5" />
                Branding Settings
              </CardTitle>
              <CardDescription>
                Customize the look and feel of your LMS platform.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="logo-upload">Platform Logo</Label>
                  <div className="border-2 border-dashed rounded-md p-6 text-center cursor-pointer hover:bg-gray-50">
                    <p className="text-sm text-gray-500">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      SVG, PNG, JPG (max. 2MB)
                    </p>
                    <input id="logo-upload" type="file" className="hidden" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="favicon-upload">Favicon</Label>
                  <div className="border-2 border-dashed rounded-md p-6 text-center cursor-pointer hover:bg-gray-50">
                    <p className="text-sm text-gray-500">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      ICO, PNG (max. 1MB)
                    </p>
                    <input id="favicon-upload" type="file" className="hidden" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 pt-4">
                <Label htmlFor="primary-color">Primary Color</Label>
                <div className="flex items-center gap-2">
                  <Input id="primary-color" type="color" defaultValue="#2563EB" className="w-12 h-8 p-1" />
                  <Input type="text" defaultValue="#2563EB" className="flex-1" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="secondary-color">Secondary Color</Label>
                <div className="flex items-center gap-2">
                  <Input id="secondary-color" type="color" defaultValue="#10B981" className="w-12 h-8 p-1" />
                  <Input type="text" defaultValue="#10B981" className="flex-1" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="footer-text">Footer Text</Label>
                <Input id="footer-text" defaultValue="© 2025 LMS EduPortal. All rights reserved." />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : "Save Branding Settings"}
                {!saving && <Save className="ml-2 h-4 w-4" />}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="backups">
          <Card>
            <CardHeader>
              <CardTitle>Backup & Recovery</CardTitle>
              <CardDescription>
                Configure automatic backups and data retention policies.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Automatic Backups</Label>
                  <p className="text-sm text-gray-500">Schedule regular database backups</p>
                </div>
                <Switch 
                  checked={isAutomaticBackups}
                  onCheckedChange={setIsAutomaticBackups}
                />
              </div>
              
              {isAutomaticBackups && (
                <div className="space-y-2 pt-2">
                  <Label htmlFor="backup-frequency">Backup Frequency</Label>
                  <Select defaultValue="daily">
                    <SelectTrigger id="backup-frequency">
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Hourly</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="retention-period">Data Retention Period (days)</Label>
                <Input id="retention-period" type="number" defaultValue="30" />
              </div>
              
              <div className="pt-4">
                <Button variant="outline">Download Latest Backup</Button>
              </div>
              
              <div className="pt-2">
                <h3 className="text-sm font-medium mb-2">Backup History</h3>
                <div className="border rounded-md divide-y">
                  <div className="flex items-center justify-between py-2 px-3">
                    <div className="text-sm">backup_20250720_083045.zip</div>
                    <div className="text-sm text-gray-500">2025-07-20 08:30:45</div>
                  </div>
                  <div className="flex items-center justify-between py-2 px-3">
                    <div className="text-sm">backup_20250719_083012.zip</div>
                    <div className="text-sm text-gray-500">2025-07-19 08:30:12</div>
                  </div>
                  <div className="flex items-center justify-between py-2 px-3">
                    <div className="text-sm">backup_20250718_082957.zip</div>
                    <div className="text-sm text-gray-500">2025-07-18 08:29:57</div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : "Save Backup Settings"}
                {!saving && <Save className="ml-2 h-4 w-4" />}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
