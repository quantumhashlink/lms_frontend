"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BarChart3, BookOpen, Calendar, FileText, GraduationCap, Activity, Bell, ExternalLink } from "lucide-react";

export default function ChildrenPage() {
  const [activeTab, setActiveTab] = useState("profiles");
  
  const children = [
    {
      id: 1,
      name: "Emma Johnson",
      age: 14,
      grade: "9th Grade",
      school: "Lincoln High School",
      image: "/avatars/emma.png",
      teachers: [
        { name: "Ms. Thompson", subject: "English", image: "/avatars/teacher1.png" },
        { name: "Mr. Anderson", subject: "Math", image: "/avatars/teacher2.png" },
        { name: "Ms. Garcia", subject: "Science", image: "/avatars/teacher3.png" }
      ],
      subjects: [
        { name: "English Literature", grade: "A", progress: 92 },
        { name: "Algebra", grade: "A-", progress: 88 },
        { name: "Biology", grade: "B+", progress: 85 },
        { name: "World History", grade: "A", progress: 94 },
        { name: "Spanish", grade: "B", progress: 82 },
      ],
      activities: [
        { name: "Debate Club", role: "Vice President", day: "Monday, Wednesday" },
        { name: "Basketball Team", role: "Forward", day: "Tuesday, Thursday" }
      ]
    },
    {
      id: 2,
      name: "Jacob Johnson",
      age: 10,
      grade: "5th Grade",
      school: "Washington Elementary",
      image: "/avatars/jacob.png",
      teachers: [
        { name: "Mr. Davis", subject: "Homeroom", image: "/avatars/teacher4.png" },
        { name: "Ms. Smith", subject: "Art", image: "/avatars/teacher5.png" }
      ],
      subjects: [
        { name: "Reading", grade: "A", progress: 90 },
        { name: "Math", grade: "B+", progress: 85 },
        { name: "Science", grade: "A-", progress: 88 },
        { name: "Social Studies", grade: "B", progress: 80 },
        { name: "Art", grade: "A", progress: 95 }
      ],
      activities: [
        { name: "Chess Club", role: "Member", day: "Friday" },
        { name: "Soccer", role: "Midfielder", day: "Saturday" }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Children</h1>
          <p className="text-muted-foreground">
            Manage and monitor your children's academic information
          </p>
        </div>
        <div className="w-full md:w-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="profiles">Profiles</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="activities">Activities</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      <Tabs value={activeTab} className="mt-0">
        <TabsContent value="profiles" className="mt-0 space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          {children.map(child => (
            <Card key={child.id} className="overflow-hidden">
              <CardHeader className="border-b bg-muted/40 flex flex-row items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={child.image} alt={child.name} />
                  <AvatarFallback>{child.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle>{child.name}</CardTitle>
                  <CardDescription className="mt-1.5">
                    {child.age} years • {child.grade} • {child.school}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="font-semibold text-sm mb-2">Teachers</h3>
                  <div className="space-y-3">
                    {child.teachers.map((teacher, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={teacher.image} alt={teacher.name} />
                          <AvatarFallback>{teacher.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{teacher.name}</p>
                          <p className="text-xs text-muted-foreground">{teacher.subject}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-sm mb-2">Quick Access</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="justify-start" asChild>
                      <Link href="/parent/academic">
                        <GraduationCap className="mr-2 h-4 w-4" />
                        Academic Progress
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" className="justify-start" asChild>
                      <Link href="/parent/attendance">
                        <Calendar className="mr-2 h-4 w-4" />
                        Attendance
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" className="justify-start" asChild>
                      <Link href="/parent/assignments">
                        <FileText className="mr-2 h-4 w-4" />
                        Assignments
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" className="justify-start" asChild>
                      <Link href="/parent/health">
                        <Activity className="mr-2 h-4 w-4" />
                        Health Records
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t bg-muted/20 flex justify-between">
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/parent/communication?child=${child.id}`}>
                    <Bell className="mr-2 h-4 w-4" />
                    Notifications
                  </Link>
                </Button>
                <Button size="sm" asChild>
                  <Link href={`/parent/children/${child.id}`}>
                    View Profile
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="performance" className="mt-0 space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          {children.map(child => (
            <Card key={child.id} className="overflow-hidden">
              <CardHeader className="border-b">
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={child.image} alt={child.name} />
                    <AvatarFallback>{child.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{child.name}</CardTitle>
                    <CardDescription>{child.grade} • {child.school}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Current Grades</h3>
                <div className="space-y-4">
                  {child.subjects.map((subject, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{subject.name}</span>
                        <Badge variant={subject.grade.startsWith('A') ? "default" : "secondary"}>
                          {subject.grade}
                        </Badge>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div 
                          className="h-full bg-primary" 
                          style={{ width: `${subject.progress}%` }}
                        />
                      </div>
                      <div className="flex justify-end">
                        <span className="text-xs text-muted-foreground">{subject.progress}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="border-t bg-muted/20 flex justify-between">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    GPA: {child.id === 1 ? "3.8" : "3.6"}/4.0
                  </span>
                </div>
                <Button size="sm" asChild>
                  <Link href={`/parent/academic?child=${child.id}`}>
                    View Details
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="activities" className="mt-0 space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          {children.map(child => (
            <Card key={child.id} className="overflow-hidden">
              <CardHeader className="border-b">
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={child.image} alt={child.name} />
                    <AvatarFallback>{child.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{child.name}</CardTitle>
                    <CardDescription>{child.grade} • {child.school}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Extracurricular Activities</h3>
                <div className="space-y-4">
                  {child.activities.map((activity, i) => (
                    <div key={i} className="flex items-start gap-3 pb-3 border-b last:border-0">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        {activity.name.includes("Club") ? (
                          <BookOpen className="h-5 w-5" />
                        ) : (
                          <BarChart3 className="h-5 w-5" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{activity.name}</p>
                        <p className="text-sm text-muted-foreground">{activity.role}</p>
                        <div className="flex items-center mt-1">
                          <Calendar className="h-3.5 w-3.5 text-muted-foreground mr-1" />
                          <span className="text-xs text-muted-foreground">{activity.day}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="border-t bg-muted/20 flex justify-end">
                <Button size="sm" asChild>
                  <Link href="/parent/events">
                    View Schedule
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </TabsContent>
      </Tabs>
    </div>
  );
}
