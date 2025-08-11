"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  User,
  Lock,
  Bell,
  Shield,
  Smartphone,
  Mail,
  Globe,
  Palette,
  Eye,
  EyeOff,
  Save,
  Clock,
  CheckCircle,
  AlertCircle,
  Info,
  Trash2,
  RefreshCw,
  ToggleLeft,
  ToggleRight
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [newPasswordInput, setNewPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  
  const [themePreference, setThemePreference] = useState("system");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [language, setLanguage] = useState("english");
  const [timeZone, setTimeZone] = useState("America/New_York");
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  
  // Mock form submit handlers
  const handleSaveProfile = () => {
    alert("Profile settings saved successfully!");
  };

  const handleSavePassword = () => {
    if (!passwordInput || !newPasswordInput || !confirmPasswordInput) {
      alert("Please fill all password fields");
      return;
    }
    
    if (newPasswordInput !== confirmPasswordInput) {
      alert("New passwords do not match");
      return;
    }
    
    alert("Password updated successfully!");
    setPasswordInput("");
    setNewPasswordInput("");
    setConfirmPasswordInput("");
  };

  const handleSaveNotifications = () => {
    alert("Notification preferences saved!");
  };

  const toggleTwoFactor = () => {
    setTwoFactorEnabled(!twoFactorEnabled);
    if (!twoFactorEnabled) {
      alert("Two-factor authentication setup initiated. A verification code has been sent to your email.");
    } else {
      alert("Two-factor authentication disabled.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences
        </p>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid grid-cols-1 sm:grid-cols-5 h-auto">
          <TabsTrigger value="profile" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none py-3">Profile</TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none py-3">Notifications</TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none py-3">Security</TabsTrigger>
          <TabsTrigger value="preferences" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none py-3">Preferences</TabsTrigger>
          <TabsTrigger value="linked-accounts" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none py-3">Linked Accounts</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your personal details and contact information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center">
                  <User className="h-10 w-10 text-slate-500" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-medium">Profile Photo</h3>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">Upload New</Button>
                    <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive">Remove</Button>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="first-name">First Name</Label>
                  <Input id="first-name" defaultValue="John" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name">Last Name</Label>
                  <Input id="last-name" defaultValue="Doe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue="john.doe@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" defaultValue="(555) 123-4567" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Textarea id="address" defaultValue="123 Main Street, Apt 4B&#10;Cityville, ST 12345" className="min-h-[80px]" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t p-4 flex justify-between">
              <Button variant="outline">Cancel</Button>
              <Button onClick={handleSaveProfile}>Save Changes</Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Emergency Contact</CardTitle>
              <CardDescription>Update emergency contact information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="emergency-name">Contact Name</Label>
                  <Input id="emergency-name" defaultValue="Jane Doe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="relationship">Relationship</Label>
                  <Input id="relationship" defaultValue="Spouse" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergency-phone">Phone Number</Label>
                  <Input id="emergency-phone" type="tel" defaultValue="(555) 987-6543" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergency-email">Email Address</Label>
                  <Input id="emergency-email" type="email" defaultValue="jane.doe@example.com" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t p-4 flex justify-between">
              <Button variant="outline">Cancel</Button>
              <Button onClick={() => alert("Emergency contact information saved!")}>Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Control how you receive notifications from the system</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-base font-medium">Communication Channels</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Mail className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Email Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                      </div>
                    </div>
                    <Switch 
                      checked={emailNotifications} 
                      onCheckedChange={setEmailNotifications} 
                    />
                  </div>
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Bell className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Push Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive notifications in the portal</p>
                      </div>
                    </div>
                    <Switch 
                      checked={pushNotifications} 
                      onCheckedChange={setPushNotifications} 
                    />
                  </div>
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Smartphone className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">SMS Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive notifications via text message</p>
                      </div>
                    </div>
                    <Switch 
                      checked={smsNotifications} 
                      onCheckedChange={setSmsNotifications} 
                    />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-base font-medium">Notification Types</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Event Type</TableHead>
                      <TableHead className="w-[120px]">Email</TableHead>
                      <TableHead className="w-[120px]">Push</TableHead>
                      <TableHead className="w-[120px]">SMS</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">Assignment Updates</TableCell>
                      <TableCell>
                        <Switch defaultChecked disabled={!emailNotifications} />
                      </TableCell>
                      <TableCell>
                        <Switch defaultChecked disabled={!pushNotifications} />
                      </TableCell>
                      <TableCell>
                        <Switch disabled={!smsNotifications} />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Grade Posting</TableCell>
                      <TableCell>
                        <Switch defaultChecked disabled={!emailNotifications} />
                      </TableCell>
                      <TableCell>
                        <Switch defaultChecked disabled={!pushNotifications} />
                      </TableCell>
                      <TableCell>
                        <Switch defaultChecked disabled={!smsNotifications} />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Attendance Alerts</TableCell>
                      <TableCell>
                        <Switch defaultChecked disabled={!emailNotifications} />
                      </TableCell>
                      <TableCell>
                        <Switch defaultChecked disabled={!pushNotifications} />
                      </TableCell>
                      <TableCell>
                        <Switch defaultChecked disabled={!smsNotifications} />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">School Announcements</TableCell>
                      <TableCell>
                        <Switch defaultChecked disabled={!emailNotifications} />
                      </TableCell>
                      <TableCell>
                        <Switch defaultChecked disabled={!pushNotifications} />
                      </TableCell>
                      <TableCell>
                        <Switch disabled={!smsNotifications} />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Calendar Events</TableCell>
                      <TableCell>
                        <Switch defaultChecked disabled={!emailNotifications} />
                      </TableCell>
                      <TableCell>
                        <Switch defaultChecked disabled={!pushNotifications} />
                      </TableCell>
                      <TableCell>
                        <Switch disabled={!smsNotifications} />
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-base font-medium">Frequency & Timing</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Email Digest Frequency</Label>
                    <RadioGroup defaultValue="daily" className="flex flex-col space-y-2">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="immediately" id="immediately" />
                        <Label htmlFor="immediately">Immediately</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="daily" id="daily" />
                        <Label htmlFor="daily">Daily Summary</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="weekly" id="weekly" />
                        <Label htmlFor="weekly">Weekly Summary</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="quiet-hours-start">Quiet Hours</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">Start Time</p>
                        <Input type="time" id="quiet-hours-start" defaultValue="22:00" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">End Time</p>
                        <Input type="time" id="quiet-hours-end" defaultValue="07:00" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t p-4 flex justify-between">
              <Button variant="outline">Reset to Default</Button>
              <Button onClick={handleSaveNotifications}>Save Preferences</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>Update your account password</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <div className="relative">
                  <Input 
                    id="current-password" 
                    type={showPassword ? "text" : "password"}
                    value={passwordInput}
                    onChange={e => setPasswordInput(e.target.value)} 
                  />
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="absolute right-0 top-0 h-full px-3"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <div className="relative">
                  <Input 
                    id="new-password" 
                    type={showPassword ? "text" : "password"}
                    value={newPasswordInput}
                    onChange={e => setNewPasswordInput(e.target.value)} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <div className="relative">
                  <Input 
                    id="confirm-password" 
                    type={showPassword ? "text" : "password"}
                    value={confirmPasswordInput}
                    onChange={e => setConfirmPasswordInput(e.target.value)} 
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-medium">Password Requirements:</p>
                <ul className="text-sm space-y-1">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>At least 8 characters</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Contains uppercase letters</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Contains lowercase letters</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Contains at least one number</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Contains special characters</span>
                  </li>
                </ul>
              </div>
            </CardContent>
            <CardFooter className="border-t p-4 flex justify-between">
              <Button variant="outline">Cancel</Button>
              <Button onClick={handleSavePassword}>Change Password</Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Two-Factor Authentication</CardTitle>
              <CardDescription>Add an extra layer of security to your account</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-muted-foreground" />
                    <h3 className="font-medium">Two-Factor Authentication</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Protect your account with an additional verification step when logging in.
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">{twoFactorEnabled ? "Enabled" : "Disabled"}</span>
                  <Switch 
                    checked={twoFactorEnabled} 
                    onCheckedChange={toggleTwoFactor} 
                  />
                </div>
              </div>
              
              {twoFactorEnabled && (
                <div className="mt-6 border rounded-md p-4">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 text-yellow-600">
                      <Info className="h-5 w-5" />
                      <p className="font-medium">Two-factor authentication is set up</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Recovery Codes</Label>
                        <Button 
                          variant="outline" 
                          className="w-full"
                          onClick={() => alert("Recovery codes have been sent to your email.")}
                        >
                          View Recovery Codes
                        </Button>
                      </div>
                      <div className="space-y-2">
                        <Label>Authentication App</Label>
                        <Button 
                          variant="outline" 
                          className="w-full"
                          onClick={() => alert("QR code displayed for app setup.")}
                        >
                          Reset App Connection
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Login History</CardTitle>
              <CardDescription>Review your recent login activity</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>IP Address</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Device</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Jul 22, 2025, 8:42 AM</TableCell>
                    <TableCell>192.168.1.105</TableCell>
                    <TableCell>New York, USA</TableCell>
                    <TableCell>Chrome on Windows</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Success</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Jul 21, 2025, 6:15 PM</TableCell>
                    <TableCell>192.168.1.105</TableCell>
                    <TableCell>New York, USA</TableCell>
                    <TableCell>Safari on iPhone</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Success</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Jul 20, 2025, 10:23 AM</TableCell>
                    <TableCell>192.168.1.105</TableCell>
                    <TableCell>New York, USA</TableCell>
                    <TableCell>Chrome on Windows</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Success</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Jul 19, 2025, 3:50 PM</TableCell>
                    <TableCell>198.51.100.42</TableCell>
                    <TableCell>Chicago, USA</TableCell>
                    <TableCell>Firefox on Mac</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">Verified</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Jul 18, 2025, 9:12 AM</TableCell>
                    <TableCell>203.0.113.15</TableCell>
                    <TableCell>Unknown</TableCell>
                    <TableCell>Unknown Browser</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Failed</Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="border-t p-4">
              <Button variant="outline" className="w-full">
                View Full Login History
              </Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Account Actions</CardTitle>
              <CardDescription>Manage your account status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Button 
                  variant="outline" 
                  className="w-full flex items-center justify-center space-x-2"
                  onClick={() => alert("Session logged out successfully.")}
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  <span>Log Out All Other Sessions</span>
                </Button>
                <p className="text-xs text-muted-foreground">
                  This will end all other active sessions on other devices.
                </p>
              </div>
              
              <div className="pt-4">
                <Button 
                  variant="destructive" 
                  className="w-full"
                  onClick={() => confirm("Are you sure you want to deactivate your account? This action may be permanent.")}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  <span>Deactivate Account</span>
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  Temporarily suspend your account. Contact administration to reactivate.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="preferences" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize the look and feel of the portal</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Theme</Label>
                <RadioGroup 
                  value={themePreference} 
                  onValueChange={setThemePreference}
                  className="flex flex-col space-y-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="light" id="light" />
                    <Label htmlFor="light">Light</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="dark" id="dark" />
                    <Label htmlFor="dark">Dark</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="system" id="system" />
                    <Label htmlFor="system">System Default</Label>
                  </div>
                </RadioGroup>
              </div>
              
              <div className="space-y-2">
                <Label>Text Size</Label>
                <RadioGroup defaultValue="medium" className="flex space-x-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="small" id="small" />
                    <Label htmlFor="small">Small</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="medium" id="medium" />
                    <Label htmlFor="medium">Medium</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="large" id="large" />
                    <Label htmlFor="large">Large</Label>
                  </div>
                </RadioGroup>
              </div>
              
              <div className="space-y-2">
                <Label>Color Scheme</Label>
                <div className="grid grid-cols-5 gap-3">
                  <Button 
                    variant="outline" 
                    className="w-full p-4 aspect-square"
                    style={{ background: "var(--primary)", borderColor: "var(--primary)" }}
                  >
                    <span className="sr-only">Default theme</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full p-4 aspect-square"
                    style={{ background: "#1e40af", borderColor: "#1e40af" }}
                  >
                    <span className="sr-only">Blue theme</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full p-4 aspect-square"
                    style={{ background: "#047857", borderColor: "#047857" }}
                  >
                    <span className="sr-only">Green theme</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full p-4 aspect-square"
                    style={{ background: "#7c3aed", borderColor: "#7c3aed" }}
                  >
                    <span className="sr-only">Purple theme</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full p-4 aspect-square"
                    style={{ background: "#b91c1c", borderColor: "#b91c1c" }}
                  >
                    <span className="sr-only">Red theme</span>
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t p-4 flex justify-between">
              <Button variant="outline">Reset to Default</Button>
              <Button onClick={() => alert("Appearance preferences saved!")}>Save Preferences</Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Language & Region</CardTitle>
              <CardDescription>Set your language and regional preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                <Select 
                  value={language} 
                  onValueChange={setLanguage}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="spanish">Spanish</SelectItem>
                    <SelectItem value="french">French</SelectItem>
                    <SelectItem value="german">German</SelectItem>
                    <SelectItem value="chinese">Chinese</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="timezone">Time Zone</Label>
                <Select 
                  value={timeZone} 
                  onValueChange={setTimeZone}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select time zone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="America/New_York">Eastern Time (US & Canada)</SelectItem>
                    <SelectItem value="America/Chicago">Central Time (US & Canada)</SelectItem>
                    <SelectItem value="America/Denver">Mountain Time (US & Canada)</SelectItem>
                    <SelectItem value="America/Los_Angeles">Pacific Time (US & Canada)</SelectItem>
                    <SelectItem value="Europe/London">London</SelectItem>
                    <SelectItem value="Europe/Paris">Paris</SelectItem>
                    <SelectItem value="Asia/Tokyo">Tokyo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="date-format">Date Format</Label>
                <RadioGroup defaultValue="mdy" className="flex flex-col space-y-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="mdy" id="mdy" />
                    <Label htmlFor="mdy">MM/DD/YYYY (07/22/2025)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="dmy" id="dmy" />
                    <Label htmlFor="dmy">DD/MM/YYYY (22/07/2025)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ymd" id="ymd" />
                    <Label htmlFor="ymd">YYYY-MM-DD (2025-07-22)</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
            <CardFooter className="border-t p-4 flex justify-between">
              <Button variant="outline">Reset to Default</Button>
              <Button onClick={() => alert("Language and region preferences saved!")}>Save Preferences</Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Dashboard Layout</CardTitle>
              <CardDescription>Customize your dashboard experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Dashboard View</Label>
                <RadioGroup defaultValue="cards" className="flex flex-col space-y-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cards" id="cards" />
                    <Label htmlFor="cards">Card View</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="list" id="list" />
                    <Label htmlFor="list">List View</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="compact" id="compact" />
                    <Label htmlFor="compact">Compact View</Label>
                  </div>
                </RadioGroup>
              </div>
              
              <div className="space-y-2">
                <Label>Default Dashboard Section</Label>
                <Select defaultValue="overview">
                  <SelectTrigger>
                    <SelectValue placeholder="Select default section" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="overview">Overview</SelectItem>
                    <SelectItem value="academic">Academic</SelectItem>
                    <SelectItem value="calendar">Calendar</SelectItem>
                    <SelectItem value="messages">Messages</SelectItem>
                    <SelectItem value="documents">Documents</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-welcome">Show Welcome Message</Label>
                  <Switch defaultChecked id="show-welcome" />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-announcements">Show School Announcements</Label>
                  <Switch defaultChecked id="show-announcements" />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="collapse-sidebar">Auto-collapse Sidebar on Mobile</Label>
                  <Switch defaultChecked id="collapse-sidebar" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t p-4 flex justify-between">
              <Button variant="outline">Reset to Default</Button>
              <Button onClick={() => alert("Dashboard layout preferences saved!")}>Save Preferences</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="linked-accounts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Connected Accounts</CardTitle>
              <CardDescription>Manage connections with other services</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-[#4285F4] rounded flex items-center justify-center">
                      <Globe className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">Google</p>
                      <p className="text-sm text-muted-foreground">Connect to import calendar and drive files</p>
                    </div>
                  </div>
                  <Button variant="outline">Connect</Button>
                </div>
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-[#0072c6] rounded flex items-center justify-center">
                      <Globe className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">Microsoft</p>
                      <p className="text-sm text-muted-foreground">Connect to sync Office documents</p>
                    </div>
                  </div>
                  <Button variant="outline">Connect</Button>
                </div>
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-[#1877f2] rounded flex items-center justify-center">
                      <Globe className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">Facebook</p>
                      <p className="text-sm text-muted-foreground">Connect for social login</p>
                    </div>
                  </div>
                  <Button variant="outline">Connect</Button>
                </div>
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-[#00acee] rounded flex items-center justify-center">
                      <Globe className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">Twitter</p>
                      <p className="text-sm text-muted-foreground">Connect for social login</p>
                    </div>
                  </div>
                  <Button variant="outline">Connect</Button>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t p-4">
              <p className="text-sm text-muted-foreground">
                Connecting accounts enhances your experience but is entirely optional. You can disconnect at any time.
              </p>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Student Connections</CardTitle>
              <CardDescription>Link your account to your children's accounts</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student Name</TableHead>
                    <TableHead>Student ID</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Emily Doe</TableCell>
                    <TableCell>S10025689</TableCell>
                    <TableCell>Grade 10</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Connected</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => alert("Manage student connection")}
                      >
                        Manage
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Michael Doe</TableCell>
                    <TableCell>S10025690</TableCell>
                    <TableCell>Grade 8</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Connected</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => alert("Manage student connection")}
                      >
                        Manage
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="border-t p-4">
              <Button variant="outline" className="w-full sm:w-auto">
                Link Additional Student
              </Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>API Access</CardTitle>
              <CardDescription>Manage API keys for third-party applications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert className="bg-muted/20">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Developer Feature</AlertTitle>
                <AlertDescription>
                  API access is intended for developers and third-party applications. Only create API keys for trusted applications.
                </AlertDescription>
              </Alert>
              
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border rounded-md">
                  <div>
                    <p className="font-medium">Calendar Sync App</p>
                    <p className="text-sm text-muted-foreground">Created on Jul 15, 2025</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">Read-only</Badge>
                    <Button variant="outline" size="sm">Revoke</Button>
                  </div>
                </div>
              </div>
              
              <Button variant="outline" className="w-full sm:w-auto">
                Generate New API Key
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
