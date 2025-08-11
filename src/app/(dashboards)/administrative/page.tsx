"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarIcon, ClipboardListIcon, MapPinIcon, Building2, Users, AlertTriangle, UserCheck, FileBarChart } from "lucide-react";

export default function AdministrativeDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="flex flex-col space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold">Administrative Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back to the administrative management portal
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <FileBarChart className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4" onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="facilities">Facilities</TabsTrigger>
          <TabsTrigger value="staff">Staff</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Staff</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">142</div>
                <p className="text-xs text-muted-foreground">
                  +6 from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Facilities</CardTitle>
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">28</div>
                <p className="text-xs text-muted-foreground">
                  +2 new facilities added
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Maintenance Requests</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">
                  -3 from last week
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Staff Attendance</CardTitle>
                <UserCheck className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">96.3%</div>
                <p className="text-xs text-muted-foreground">
                  +1.2% from last week
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Recent Facility Updates</CardTitle>
                <CardDescription>Overview of recent facility changes and updates</CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <div className="space-y-4">
                  {[
                    {
                      title: "New Computer Lab Equipment",
                      description: "New computers installed in Lab B",
                      date: "Today",
                      status: "Completed"
                    },
                    {
                      title: "Library Renovation",
                      description: "Phase 2 of library renovation",
                      date: "Yesterday",
                      status: "In Progress"
                    },
                    {
                      title: "Sports Field Maintenance",
                      description: "Annual maintenance of sports field",
                      date: "2 days ago",
                      status: "In Progress"
                    },
                    {
                      title: "Classroom A/C Installation",
                      description: "New A/C units in Block C",
                      date: "1 week ago",
                      status: "Completed"
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center">
                      <div className="space-y-1">
                        <p className="text-sm font-medium leading-none">{item.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                      <div className="ml-auto text-right">
                        <p className="text-sm">{item.date}</p>
                        <p className={`text-xs ${item.status === 'Completed' ? 'text-green-500' : 'text-amber-500'}`}>
                          {item.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Upcoming Staff Events</CardTitle>
                <CardDescription>Scheduled events for the next 2 weeks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      title: "Staff Meeting",
                      date: "Jul 22, 2025",
                      time: "10:00 AM"
                    },
                    {
                      title: "Training Workshop",
                      date: "Jul 25, 2025",
                      time: "2:00 PM"
                    },
                    {
                      title: "Administrative Review",
                      date: "Jul 30, 2025",
                      time: "9:30 AM"
                    },
                    {
                      title: "Team Building Event",
                      date: "Aug 05, 2025",
                      time: "1:00 PM"
                    }
                  ].map((event, index) => (
                    <div key={index} className="flex items-center">
                      <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium">{event.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {event.date} at {event.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="facilities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Facilities Management</CardTitle>
              <CardDescription>Manage and monitor all campus facilities</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Detailed facilities management content will be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="staff" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Staff Management</CardTitle>
              <CardDescription>Manage staff profiles, attendance, and tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Staff management tools and information will be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
