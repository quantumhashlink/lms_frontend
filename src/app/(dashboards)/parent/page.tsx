"use client";

import { useState } from "react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  AlertCircle,
  BookOpen,
  Calendar,
  CheckCircle,
  Clock,
  FileText,
  GraduationCap,
  MoreHorizontal,
  Percent,
  Users,
} from "lucide-react";

export default function ParentDashboardPage() {
  const [activeChild, setActiveChild] = useState("emma");
  
  const children = [
    { 
      id: "emma", 
      name: "Emma Johnson", 
      age: 14,
      grade: "9th Grade",
      school: "Lincoln High School",
      image: "/avatars/emma.png"
    },
    { 
      id: "jacob", 
      name: "Jacob Johnson", 
      age: 10,
      grade: "5th Grade",
      school: "Washington Elementary",
      image: "/avatars/jacob.png"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome, Michael!</h1>
          <p className="text-muted-foreground">
            Here's what's happening with your children's education today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            July 21, 2025
          </Button>
        </div>
      </div>

      {/* Children Selector */}
      <Tabs defaultValue={activeChild} onValueChange={setActiveChild} className="space-y-8">
        <div className="flex justify-between items-center">
          <TabsList className="grid grid-cols-2 max-w-[400px]">
            {children.map(child => (
              <TabsTrigger 
                key={child.id}
                value={child.id}
                className="flex items-center gap-2"
              >
                <Avatar className="h-6 w-6">
                  <AvatarImage src={child.image} alt={child.name} />
                  <AvatarFallback>{child.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <span className="hidden sm:inline">{child.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          <Button variant="ghost" size="sm">
            <Users className="mr-2 h-4 w-4" />
            View All Children
          </Button>
        </div>

        {children.map(child => (
          <TabsContent key={child.id} value={child.id} className="space-y-6">
            {/* Child Overview */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">96%</div>
                  <p className="text-xs text-muted-foreground">
                    +2% from last semester
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">GPA</CardTitle>
                  <GraduationCap className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{child.id === "emma" ? "3.8" : "3.6"}/4.0</div>
                  <p className="text-xs text-muted-foreground">
                    {child.id === "emma" ? "+0.2" : "+0.1"} from last semester
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Upcoming Tests</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{child.id === "emma" ? "3" : "2"}</div>
                  <p className="text-xs text-muted-foreground">
                    Next: {child.id === "emma" ? "Math (Jul 23)" : "Science (Jul 24)"}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Completed Assignments</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{child.id === "emma" ? "95%" : "92%"}</div>
                  <p className="text-xs text-muted-foreground">
                    {child.id === "emma" ? "1" : "2"} pending {child.id === "emma" ? "assignment" : "assignments"}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>Your child's recent academic activities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  {child.id === "emma" ? (
                    <>
                      <div className="flex items-start gap-4 rounded-lg border p-4">
                        <div className="rounded-full bg-primary/10 p-2">
                          <FileText className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium">History Essay Submitted</p>
                            <Badge variant="outline">Today</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Emma submitted her essay "The Industrial Revolution" in History class.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 rounded-lg border p-4">
                        <div className="rounded-full bg-primary/10 p-2">
                          <GraduationCap className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium">Math Test Result</p>
                            <Badge variant="outline">Yesterday</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Emma scored 92% on her Algebra test.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 rounded-lg border p-4">
                        <div className="rounded-full bg-primary/10 p-2">
                          <AlertCircle className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium">Science Project Reminder</p>
                            <Badge variant="outline">3 days ago</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Science project "Ecosystem Study" due in 10 days.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-start gap-4 rounded-lg border p-4">
                        <div className="rounded-full bg-primary/10 p-2">
                          <CheckCircle className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium">Reading Assignment Completed</p>
                            <Badge variant="outline">Today</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Jacob completed his reading assignment "Charlotte's Web" Chapter 5-7.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 rounded-lg border p-4">
                        <div className="rounded-full bg-primary/10 p-2">
                          <Percent className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium">Math Quiz</p>
                            <Badge variant="outline">Yesterday</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Jacob scored 88% on his fractions quiz.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 rounded-lg border p-4">
                        <div className="rounded-full bg-primary/10 p-2">
                          <BookOpen className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium">Spelling Test</p>
                            <Badge variant="outline">2 days ago</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Jacob scored 19/20 on weekly spelling test.
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
                <Button variant="ghost" className="w-full">
                  View All Activities
                </Button>
              </CardContent>
            </Card>

            {/* Academic Progress */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <div>
                    <CardTitle>Upcoming Events</CardTitle>
                    <CardDescription>School events and deadlines</CardDescription>
                  </div>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">More</span>
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Calendar className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">{child.id === "emma" ? "Parent-Teacher Conference" : "Field Trip - Science Museum"}</p>
                        <p className="text-sm text-muted-foreground">Jul 25, 2025</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Calendar className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">{child.id === "emma" ? "School Dance" : "Reading Competition"}</p>
                        <p className="text-sm text-muted-foreground">Jul 28, 2025</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Calendar className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">{child.id === "emma" ? "Math Competition" : "Class Assembly"}</p>
                        <p className="text-sm text-muted-foreground">Aug 5, 2025</p>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" className="w-full">
                    View Full Calendar
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <div>
                    <CardTitle>Teacher Notices</CardTitle>
                    <CardDescription>Latest messages from teachers</CardDescription>
                  </div>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">More</span>
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src="/avatars/teacher1.png" alt="Ms. Thompson" />
                      <AvatarFallback>MT</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-1">
                      <p className="font-medium">{child.id === "emma" ? "Ms. Thompson" : "Mr. Davis"}</p>
                      <p className="text-sm text-muted-foreground truncate">
                        {child.id === "emma" 
                          ? "Please remind Emma to bring her science project materials tomorrow." 
                          : "Jacob is doing well in reading but needs more practice with fractions."}
                      </p>
                      <p className="text-xs text-muted-foreground">Today, 9:42 AM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src="/avatars/teacher2.png" alt="Mr. Anderson" />
                      <AvatarFallback>{child.id === "emma" ? "MA" : "MS"}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-1">
                      <p className="font-medium">{child.id === "emma" ? "Mr. Anderson" : "Ms. Smith"}</p>
                      <p className="text-sm text-muted-foreground truncate">
                        {child.id === "emma" 
                          ? "Emma did exceptionally well on her history presentation today!" 
                          : "Jacob showed great enthusiasm during our science experiment today."}
                      </p>
                      <p className="text-xs text-muted-foreground">Yesterday, 3:15 PM</p>
                    </div>
                  </div>
                  <Button variant="ghost" className="w-full">
                    View All Messages
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
