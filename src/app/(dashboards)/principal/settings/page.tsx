"use client"

import { useState } from "react"
import { Bell, Check, ChevronsUpDown, Key, Laptop, Moon, PlusCircle, Save, ShieldCheck, Sun, User, UserPlus } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

// Sample users for delegation
const users = [
  {
    value: "benjamin-wilson",
    label: "Benjamin Wilson",
    role: "Vice Principal",
  },
  {
    value: "sarah-rodriguez",
    label: "Sarah Rodriguez",
    role: "Administrative Assistant",
  },
  {
    value: "michael-chen",
    label: "Michael Chen",
    role: "Department Head",
  },
  {
    value: "emily-johnson",
    label: "Emily Johnson",
    role: "Curriculum Director",
  },
  {
    value: "marcus-williams",
    label: "Marcus Williams",
    role: "Dean of Students",
  },
]

export default function SettingsPage() {
  const { setTheme } = useTheme()
  const [notificationEmails, setNotificationEmails] = useState(true)
  const [notificationApp, setNotificationApp] = useState(true)
  const [marketingEmails, setMarketingEmails] = useState(false)
  const [open, setOpen] = useState(false)
  const [selectedUsers, setSelectedUsers] = useState([users[0]])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences.
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid grid-cols-5 max-w-2xl">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="delegation">Delegation</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>
                Update your personal information and how it appears to others on the system.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-2">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src="/avatars/principal.jpg" alt="Principal" />
                    <AvatarFallback>PE</AvatarFallback>
                  </Avatar>
                  <Button variant="outline" size="sm" className="mt-2">
                    Change Avatar
                  </Button>
                </div>
                
                <div className="space-y-4 flex-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="first-name">First Name</Label>
                      <Input id="first-name" placeholder="First Name" defaultValue="Robert" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="last-name">Last Name</Label>
                      <Input id="last-name" placeholder="Last Name" defaultValue="Edwards" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Email" defaultValue="principal@schooldomain.edu" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="title">Job Title</Label>
                    <Input id="title" placeholder="Job Title" defaultValue="School Principal" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="Phone Number" defaultValue="(555) 123-4567" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bio">Bio / Introduction</Label>
                <Textarea
                  id="bio"
                  placeholder="Write a brief introduction about yourself"
                  rows={4}
                  defaultValue="Experienced educator with 15+ years in educational leadership. Committed to fostering an inclusive and innovative learning environment where students can thrive academically and personally."
                />
                <p className="text-sm text-muted-foreground">
                  This will be displayed on your profile and in school communications.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="education">Education</Label>
                  <Input id="education" placeholder="Highest Degree" defaultValue="M.Ed. Educational Leadership" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="experience">Years of Experience</Label>
                  <Input id="experience" placeholder="Years of Experience" defaultValue="15" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Configure how and when you receive notifications.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="font-medium">Email Notifications</div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="notification-emails">Important alerts and updates</Label>
                    <Switch
                      id="notification-emails"
                      checked={notificationEmails}
                      onCheckedChange={setNotificationEmails}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="notification-marketing">Administrative announcements</Label>
                    <Switch
                      id="notification-marketing"
                      checked={marketingEmails}
                      onCheckedChange={setMarketingEmails}
                    />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="font-medium">In-App Notifications</div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="notification-app">Push notifications</Label>
                    <Switch
                      id="notification-app"
                      checked={notificationApp}
                      onCheckedChange={setNotificationApp}
                    />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="font-medium">Notification Categories</div>
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Student Alerts</CardTitle>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm" htmlFor="attendance-alerts">Attendance Issues</Label>
                            <Switch id="attendance-alerts" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label className="text-sm" htmlFor="behavior-alerts">Behavior Incidents</Label>
                            <Switch id="behavior-alerts" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label className="text-sm" htmlFor="academic-alerts">Academic Concerns</Label>
                            <Switch id="academic-alerts" defaultChecked />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Staff Notifications</CardTitle>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm" htmlFor="staff-absence">Staff Absence</Label>
                            <Switch id="staff-absence" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label className="text-sm" htmlFor="staff-reports">Staff Reports</Label>
                            <Switch id="staff-reports" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label className="text-sm" htmlFor="staff-requests">Staff Requests</Label>
                            <Switch id="staff-requests" defaultChecked />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Administrative</CardTitle>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm" htmlFor="budget-alerts">Budget Updates</Label>
                            <Switch id="budget-alerts" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label className="text-sm" htmlFor="maintenance-alerts">Maintenance Issues</Label>
                            <Switch id="maintenance-alerts" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label className="text-sm" htmlFor="security-alerts">Security Alerts</Label>
                            <Switch id="security-alerts" defaultChecked />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Calendar & Events</CardTitle>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm" htmlFor="meeting-reminders">Meeting Reminders</Label>
                            <Switch id="meeting-reminders" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label className="text-sm" htmlFor="event-changes">Event Changes</Label>
                            <Switch id="event-changes" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label className="text-sm" htmlFor="deadline-reminders">Deadline Reminders</Label>
                            <Switch id="deadline-reminders" defaultChecked />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="font-medium">Quiet Hours</div>
                <div className="space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="quiet-start">Start Time</Label>
                      <Select defaultValue="18:00">
                        <SelectTrigger id="quiet-start">
                          <SelectValue placeholder="Select start time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="17:00">5:00 PM</SelectItem>
                          <SelectItem value="18:00">6:00 PM</SelectItem>
                          <SelectItem value="19:00">7:00 PM</SelectItem>
                          <SelectItem value="20:00">8:00 PM</SelectItem>
                          <SelectItem value="21:00">9:00 PM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="quiet-end">End Time</Label>
                      <Select defaultValue="07:00">
                        <SelectTrigger id="quiet-end">
                          <SelectValue placeholder="Select end time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="06:00">6:00 AM</SelectItem>
                          <SelectItem value="07:00">7:00 AM</SelectItem>
                          <SelectItem value="08:00">8:00 AM</SelectItem>
                          <SelectItem value="09:00">9:00 AM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="emergency-override" className="rounded border-gray-300" defaultChecked />
                    <Label htmlFor="emergency-override" className="text-sm">Allow emergency notifications during quiet hours</Label>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>
                <Bell className="mr-2 h-4 w-4" />
                Save Notification Settings
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="delegation">
          <Card>
            <CardHeader>
              <CardTitle>Access Delegation</CardTitle>
              <CardDescription>
                Manage who has access to certain functions in your absence.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="font-medium">Delegate Access</div>
                <p className="text-sm text-muted-foreground">
                  Select staff members who can act on your behalf when you're unavailable.
                </p>
                
                <div>
                  <Label>Select Delegates</Label>
                  <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-full justify-between"
                      >
                        {selectedUsers.length > 0 
                          ? `${selectedUsers.length} staff members selected`
                          : "Select staff members..."}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[400px] p-0">
                      <Command>
                        <CommandInput placeholder="Search staff members..." />
                        <CommandList>
                          <CommandEmpty>No staff members found.</CommandEmpty>
                          <CommandGroup>
                            {users.map((user) => (
                              <CommandItem
                                key={user.value}
                                value={user.value}
                                onSelect={() => {
                                  const isSelected = selectedUsers.some(
                                    (selectedUser) => selectedUser.value === user.value
                                  )
                                  
                                  if (isSelected) {
                                    setSelectedUsers(
                                      selectedUsers.filter(
                                        (selectedUser) => selectedUser.value !== user.value
                                      )
                                    )
                                  } else {
                                    setSelectedUsers([...selectedUsers, user])
                                  }
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    selectedUsers.some(
                                      (selectedUser) => selectedUser.value === user.value
                                    )
                                      ? "opacity-100"
                                      : "opacity-0"
                                  )}
                                />
                                <div className="flex-1">
                                  <span>{user.label}</span>
                                  <span className="block text-xs text-muted-foreground">
                                    {user.role}
                                  </span>
                                </div>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                </div>
                
                {selectedUsers.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <div className="font-medium">Selected Delegates</div>
                    <div className="space-y-2">
                      {selectedUsers.map((user) => (
                        <Card key={user.value}>
                          <CardContent className="p-3 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>{user.label.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium">{user.label}</div>
                                <div className="text-xs text-muted-foreground">{user.role}</div>
                              </div>
                            </div>
                            <Select defaultValue="limited">
                              <SelectTrigger className="w-[140px]">
                                <SelectValue placeholder="Access Level" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="full">Full Access</SelectItem>
                                <SelectItem value="limited">Limited Access</SelectItem>
                                <SelectItem value="view">View Only</SelectItem>
                              </SelectContent>
                            </Select>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="space-y-3">
                <div className="font-medium">Automatic Delegation Settings</div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="vacation-delegation">Activate delegation during vacation</Label>
                    <Switch id="vacation-delegation" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="absence-delegation">Activate during unplanned absence</Label>
                    <Switch id="absence-delegation" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="after-hours">Allow after-hours decision making</Label>
                    <Switch id="after-hours" defaultChecked />
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="font-medium">Activity Log</div>
                <Card className="bg-muted/40">
                  <CardContent className="p-3 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div>Access granted to Benjamin Wilson</div>
                      <div className="text-muted-foreground">Nov 5, 2023</div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div>Permissions modified for Sarah Rodriguez</div>
                      <div className="text-muted-foreground">Oct 28, 2023</div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div>Access removed for Thomas Johnson</div>
                      <div className="text-muted-foreground">Oct 15, 2023</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button variant="outline">
                <UserPlus className="mr-2 h-4 w-4" />
                Add New Delegate
              </Button>
              <Button>
                <Save className="mr-2 h-4 w-4" />
                Save Delegation Settings
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>
                Manage your account security and access settings.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="font-medium">Change Password</div>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <Input id="current-password" type="password" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="new-password">New Password</Label>
                      <Input id="new-password" type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm New Password</Label>
                      <Input id="confirm-password" type="password" />
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Password must be at least 12 characters long and include uppercase, lowercase, number, and special character.
                  </div>
                  <Button>
                    <Key className="mr-2 h-4 w-4" />
                    Update Password
                  </Button>
                </div>
              </div>
              
              <div className="border-t pt-5 space-y-3">
                <div className="font-medium">Two-Factor Authentication</div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">2FA Status</div>
                      <div className="text-sm text-muted-foreground">Add an extra layer of security to your account</div>
                    </div>
                    <Badge variant="outline" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                      Enabled
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Authentication App</CardTitle>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <div className="text-xs text-muted-foreground">
                          Use an authentication app like Google Authenticator or Microsoft Authenticator.
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button variant="outline" size="sm">Reconfigure</Button>
                      </CardFooter>
                    </Card>
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">SMS Authentication</CardTitle>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <div className="text-xs text-muted-foreground">
                          Receive a text message with a verification code.
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button variant="outline" size="sm">Set Up</Button>
                      </CardFooter>
                    </Card>
                  </div>
                </div>
              </div>
              
              <div className="border-t pt-5 space-y-3">
                <div className="font-medium">Login Sessions</div>
                <Card className="bg-muted/40">
                  <CardContent className="p-3 space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <div className="font-medium text-sm">Current Session</div>
                        <Badge>Active Now</Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">Windows 11 • Chrome • Westview, CA</div>
                    </div>
                    <div className="space-y-1">
                      <div className="font-medium text-sm">Office Desktop</div>
                      <div className="text-xs text-muted-foreground">Windows 11 • Edge • Last active: Nov 12, 2023</div>
                    </div>
                    <div className="space-y-1">
                      <div className="font-medium text-sm">iPhone 13</div>
                      <div className="text-xs text-muted-foreground">iOS 16 • Safari • Last active: Nov 11, 2023</div>
                    </div>
                  </CardContent>
                </Card>
                <Button variant="outline">
                  Sign Out All Other Sessions
                </Button>
              </div>
              
              <div className="border-t pt-5 space-y-3">
                <div className="font-medium">Account Security Settings</div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="login-notification">Email notification on new login</Label>
                    <Switch id="login-notification" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password-change">Require password change every 90 days</Label>
                    <Switch id="password-change" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="device-verification">Require device verification</Label>
                    <Switch id="device-verification" defaultChecked />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>
                <ShieldCheck className="mr-2 h-4 w-4" />
                Save Security Settings
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle>Appearance Settings</CardTitle>
              <CardDescription>
                Customize the appearance of your dashboard.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="font-medium">Theme</div>
                <div className="grid grid-cols-3 gap-4">
                  <Card 
                    className={cn("cursor-pointer hover:border-primary", 
                    "border-2 border-primary")}
                    onClick={() => setTheme("light")}
                  >
                    <CardContent className="p-4 flex flex-col items-center justify-center">
                      <Sun className="h-10 w-10 mb-2 text-orange-500" />
                      <div className="font-medium">Light</div>
                    </CardContent>
                  </Card>
                  <Card 
                    className={cn("cursor-pointer hover:border-primary")}
                    onClick={() => setTheme("dark")}
                  >
                    <CardContent className="p-4 flex flex-col items-center justify-center">
                      <Moon className="h-10 w-10 mb-2 text-blue-500" />
                      <div className="font-medium">Dark</div>
                    </CardContent>
                  </Card>
                  <Card 
                    className={cn("cursor-pointer hover:border-primary")}
                    onClick={() => setTheme("system")}
                  >
                    <CardContent className="p-4 flex flex-col items-center justify-center">
                      <Laptop className="h-10 w-10 mb-2 text-slate-500" />
                      <div className="font-medium">System</div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              
              <div className="border-t pt-5 space-y-3">
                <div className="font-medium">Layout Options</div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="compact-view">Compact View</Label>
                    <Switch id="compact-view" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="large-text">Larger Text Size</Label>
                    <Switch id="large-text" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="animations">Reduce Motion</Label>
                    <Switch id="animations" />
                  </div>
                </div>
              </div>
              
              <div className="border-t pt-5 space-y-3">
                <div className="font-medium">Dashboard Customization</div>
                <div className="space-y-2">
                  <div className="space-y-2">
                    <Label htmlFor="default-view">Default Dashboard View</Label>
                    <Select defaultValue="overview">
                      <SelectTrigger id="default-view">
                        <SelectValue placeholder="Select default view" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="overview">Overview</SelectItem>
                        <SelectItem value="analytics">Analytics</SelectItem>
                        <SelectItem value="calendar">Calendar</SelectItem>
                        <SelectItem value="communications">Communications</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="widget-density">Widget Density</Label>
                    <Select defaultValue="balanced">
                      <SelectTrigger id="widget-density">
                        <SelectValue placeholder="Select widget density" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="compact">Compact</SelectItem>
                        <SelectItem value="balanced">Balanced</SelectItem>
                        <SelectItem value="spacious">Spacious</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="font-medium">Visible Widgets</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="widget-calendar" className="rounded border-gray-300" defaultChecked />
                      <Label htmlFor="widget-calendar" className="text-sm">Calendar Overview</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="widget-notifications" className="rounded border-gray-300" defaultChecked />
                      <Label htmlFor="widget-notifications" className="text-sm">Notifications</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="widget-attendance" className="rounded border-gray-300" defaultChecked />
                      <Label htmlFor="widget-attendance" className="text-sm">Attendance Summary</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="widget-tasks" className="rounded border-gray-300" defaultChecked />
                      <Label htmlFor="widget-tasks" className="text-sm">Task List</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="widget-messages" className="rounded border-gray-300" defaultChecked />
                      <Label htmlFor="widget-messages" className="text-sm">Recent Messages</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="widget-performance" className="rounded border-gray-300" defaultChecked />
                      <Label htmlFor="widget-performance" className="text-sm">Academic Performance</Label>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="border-t pt-5 space-y-3">
                <div className="font-medium">Accessibility</div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="high-contrast">High Contrast Mode</Label>
                    <Switch id="high-contrast" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="screen-reader">Screen Reader Optimization</Label>
                    <Switch id="screen-reader" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="font-family">Font Family</Label>
                  <Select defaultValue="default">
                    <SelectTrigger id="font-family">
                      <SelectValue placeholder="Select font family" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">System Default</SelectItem>
                      <SelectItem value="sans">Sans Serif</SelectItem>
                      <SelectItem value="serif">Serif</SelectItem>
                      <SelectItem value="mono">Monospace</SelectItem>
                      <SelectItem value="dyslexic">OpenDyslexic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>
                <Save className="mr-2 h-4 w-4" />
                Save Appearance Settings
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
