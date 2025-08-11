"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Palette, Monitor, Layout, Type } from "lucide-react";

export default function AppearanceSettingsPage() {
  return (
    <div className="flex flex-col gap-6 p-6 bg-white dark:bg-gray-950 rounded-lg">
      <h1 className="text-3xl font-bold tracking-tight">Appearance Settings</h1>
      <p className="text-muted-foreground">
        Customize the look and feel of your LMS application
      </p>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-blue-600" />
            <CardTitle>Theme Customization</CardTitle>
          </div>
          <CardDescription>
            Customize the visual theme of your LMS
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-2">
              <Label htmlFor="color-scheme">Color Scheme</Label>
              <Select defaultValue="blue">
                <SelectTrigger id="color-scheme">
                  <SelectValue placeholder="Select color scheme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="blue">Blue (Default)</SelectItem>
                  <SelectItem value="green">Green</SelectItem>
                  <SelectItem value="purple">Purple</SelectItem>
                  <SelectItem value="orange">Orange</SelectItem>
                  <SelectItem value="custom">Custom</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="dark-mode">Dark Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Enable dark mode across the application
                </p>
              </div>
              <Switch id="dark-mode" />
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="high-contrast">High Contrast Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Improve accessibility with high contrast colors
                </p>
              </div>
              <Switch id="high-contrast" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="font-size">Default Font Size</Label>
              <Select defaultValue="medium">
                <SelectTrigger id="font-size">
                  <SelectValue placeholder="Select font size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Small</SelectItem>
                  <SelectItem value="medium">Medium (Default)</SelectItem>
                  <SelectItem value="large">Large</SelectItem>
                </SelectContent>
              </Select>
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
            <Monitor className="h-5 w-5 text-blue-600" />
            <CardTitle>Branding</CardTitle>
          </div>
          <CardDescription>
            Configure your organization's branding
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-2">
              <Label htmlFor="logo-upload">Logo</Label>
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 bg-gray-100 rounded-md flex items-center justify-center">
                  <Palette className="h-8 w-8 text-gray-400" />
                </div>
                <Button variant="outline">Upload Logo</Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="favicon-upload">Favicon</Label>
              <div className="flex items-center gap-4">
                <div className="h-8 w-8 bg-gray-100 rounded-md flex items-center justify-center">
                  <Palette className="h-4 w-4 text-gray-400" />
                </div>
                <Button variant="outline">Upload Favicon</Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="institution-name">Institution Name</Label>
              <Input id="institution-name" placeholder="Your Institution Name" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="custom-css">Custom CSS</Label>
              <Input id="custom-css" placeholder="URL to custom CSS file" />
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
            <Layout className="h-5 w-5 text-blue-600" />
            <CardTitle>Layout Settings</CardTitle>
          </div>
          <CardDescription>
            Configure layout settings for your LMS application
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="compact-mode">Compact Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Reduce spacing for a more compact interface
                </p>
              </div>
              <Switch id="compact-mode" />
            </div>
            
            <div className="flex items-center justify-between space-y-0">
              <div>
                <Label htmlFor="sidebar-position">Right Sidebar</Label>
                <p className="text-sm text-muted-foreground">
                  Move the sidebar to the right side of the screen
                </p>
              </div>
              <Switch id="sidebar-position" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="default-view">Default Dashboard View</Label>
              <Select defaultValue="grid">
                <SelectTrigger id="default-view">
                  <SelectValue placeholder="Select default view" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="grid">Grid View</SelectItem>
                  <SelectItem value="list">List View</SelectItem>
                  <SelectItem value="compact">Compact View</SelectItem>
                </SelectContent>
              </Select>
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
            <Type className="h-5 w-5 text-blue-600" />
            <CardTitle>Typography</CardTitle>
          </div>
          <CardDescription>
            Configure typography settings for your LMS application
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-2">
              <Label htmlFor="font-family">Font Family</Label>
              <Select defaultValue="inter">
                <SelectTrigger id="font-family">
                  <SelectValue placeholder="Select font family" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="inter">Inter (Default)</SelectItem>
                  <SelectItem value="roboto">Roboto</SelectItem>
                  <SelectItem value="opensans">Open Sans</SelectItem>
                  <SelectItem value="montserrat">Montserrat</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="heading-style">Heading Style</Label>
              <Select defaultValue="default">
                <SelectTrigger id="heading-style">
                  <SelectValue placeholder="Select heading style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="modern">Modern</SelectItem>
                  <SelectItem value="classic">Classic</SelectItem>
                  <SelectItem value="minimal">Minimal</SelectItem>
                </SelectContent>
              </Select>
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
