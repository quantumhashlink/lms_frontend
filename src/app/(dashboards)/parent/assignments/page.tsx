"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
// If the Alert component exists elsewhere, update the import path accordingly.
// Example: If it is in shared instead of ui, use the following:
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
// If you do not have an Alert component, you need to create one at src/components/ui/alert.tsx or src/components/shared/alert.tsx.
import { CalendarClock, ChevronRight, Clock, Download, File, FileCheck, FileText, Filter, Search, Sparkles } from "lucide-react";

export default function AssignmentsPage() {
  const [activeChild, setActiveChild] = useState("emma");
  const [activeTab, setActiveTab] = useState("current");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Sample assignments data
  const assignmentsData = {
    emma: {
      name: "Emma Johnson",
      grade: "9th Grade",
      school: "Lincoln High School",
      image: "/avatars/emma.png",
      currentAssignments: [
        {
          id: "a1",
          title: "Cell Structure Analysis",
          subject: "Biology",
          dueDate: "Jul 25, 2025",
          status: "In Progress",
          progress: 30,
          teacher: "Dr. Martinez",
          priority: "High",
          description: "Analyze the structure of animal and plant cells, comparing and contrasting their components.",
          attachments: 2
        },
        {
          id: "a2",
          title: "Literary Analysis Essay",
          subject: "English",
          dueDate: "Jul 28, 2025",
          status: "Not Started",
          progress: 0,
          teacher: "Mrs. Peterson",
          priority: "Medium",
          description: "Write a 5-page analysis of the themes in 'To Kill a Mockingbird'.",
          attachments: 1
        },
        {
          id: "a3",
          title: "Quadratic Equations Quiz",
          subject: "Math",
          dueDate: "Jul 22, 2025",
          status: "In Progress",
          progress: 75,
          teacher: "Mr. Johnson",
          priority: "High",
          description: "Online quiz on solving quadratic equations using various methods.",
          attachments: 0
        },
        {
          id: "a4",
          title: "Historical Figures Research",
          subject: "History",
          dueDate: "Aug 5, 2025",
          status: "Not Started",
          progress: 0,
          teacher: "Ms. Williams",
          priority: "Low",
          description: "Research and create a presentation about a significant historical figure from the 20th century.",
          attachments: 1
        },
        {
          id: "a5",
          title: "Chemical Reactions Lab Report",
          subject: "Chemistry",
          dueDate: "Jul 30, 2025",
          status: "In Progress",
          progress: 15,
          teacher: "Dr. Patel",
          priority: "Medium",
          description: "Write a lab report on the chemical reactions observed in last week's experiment.",
          attachments: 3
        }
      ],
      completedAssignments: [
        {
          id: "c1",
          title: "Geometric Proofs Worksheet",
          subject: "Math",
          dueDate: "Jul 15, 2025",
          submittedDate: "Jul 14, 2025",
          grade: "A",
          teacher: "Mr. Johnson",
          feedback: "Excellent work! Clear and concise proofs."
        },
        {
          id: "c2",
          title: "Spanish Vocabulary Quiz",
          subject: "Spanish",
          dueDate: "Jul 12, 2025",
          submittedDate: "Jul 12, 2025",
          grade: "B+",
          teacher: "Ms. Rodriguez",
          feedback: "Good work, but review irregular verbs."
        },
        {
          id: "c3",
          title: "Photosynthesis Diagram",
          subject: "Biology",
          dueDate: "Jul 10, 2025",
          submittedDate: "Jul 9, 2025",
          grade: "A-",
          teacher: "Dr. Martinez",
          feedback: "Very detailed diagram. Minor labeling errors."
        },
        {
          id: "c4",
          title: "Poetry Analysis",
          subject: "English",
          dueDate: "Jul 8, 2025",
          submittedDate: "Jul 7, 2025",
          grade: "A",
          teacher: "Mrs. Peterson",
          feedback: "Insightful analysis with strong textual evidence."
        },
        {
          id: "c5",
          title: "World War II Timeline",
          subject: "History",
          dueDate: "Jul 5, 2025",
          submittedDate: "Jul 5, 2025",
          grade: "B",
          teacher: "Ms. Williams",
          feedback: "Good timeline, but missing some key events."
        }
      ]
    },
    jacob: {
      name: "Jacob Johnson",
      grade: "5th Grade",
      school: "Washington Elementary",
      image: "/avatars/jacob.png",
      currentAssignments: [
        {
          id: "a1",
          title: "Fraction Worksheet",
          subject: "Math",
          dueDate: "Jul 24, 2025",
          status: "In Progress",
          progress: 50,
          teacher: "Mrs. Clark",
          priority: "Medium",
          description: "Complete the worksheet on adding and subtracting fractions with unlike denominators.",
          attachments: 1
        },
        {
          id: "a2",
          title: "States and Capitals",
          subject: "Social Studies",
          dueDate: "Jul 26, 2025",
          status: "Not Started",
          progress: 0,
          teacher: "Mr. Lewis",
          priority: "Low",
          description: "Create flashcards for 10 states and their capitals.",
          attachments: 0
        },
        {
          id: "a3",
          title: "Book Report",
          subject: "Reading",
          dueDate: "Jul 30, 2025",
          status: "In Progress",
          progress: 25,
          teacher: "Ms. Thompson",
          priority: "High",
          description: "Write a 2-page report on 'Charlotte's Web'.",
          attachments: 1
        },
        {
          id: "a4",
          title: "Plant Growth Experiment",
          subject: "Science",
          dueDate: "Jul 29, 2025",
          status: "In Progress",
          progress: 40,
          teacher: "Mr. Garcia",
          priority: "Medium",
          description: "Record daily observations of seed germination and growth.",
          attachments: 2
        }
      ],
      completedAssignments: [
        {
          id: "c1",
          title: "Spelling Test",
          subject: "Language Arts",
          dueDate: "Jul 15, 2025",
          submittedDate: "Jul 15, 2025",
          grade: "A",
          teacher: "Ms. Thompson",
          feedback: "Perfect spelling! Great job."
        },
        {
          id: "c2",
          title: "Multiplication Tables",
          subject: "Math",
          dueDate: "Jul 12, 2025",
          submittedDate: "Jul 11, 2025",
          grade: "A-",
          teacher: "Mrs. Clark",
          feedback: "Excellent work. Continue practicing 7s and 8s."
        },
        {
          id: "c3",
          title: "State Symbol Drawing",
          subject: "Art",
          dueDate: "Jul 10, 2025",
          submittedDate: "Jul 10, 2025",
          grade: "A+",
          teacher: "Ms. Johnson",
          feedback: "Beautiful and creative artwork!"
        },
        {
          id: "c4",
          title: "Weather Journal",
          subject: "Science",
          dueDate: "Jul 8, 2025",
          submittedDate: "Jul 8, 2025",
          grade: "B+",
          teacher: "Mr. Garcia",
          feedback: "Good observations. Add more details about cloud types."
        }
      ]
    }
  };

  const activeChildData = assignmentsData[activeChild as keyof typeof assignmentsData];
  
  // Filter assignments based on subject and search query
  const filterAssignments = (assignments: any[]) => {
    return assignments.filter(assignment => {
      const matchesSubject = selectedSubject === "all" || assignment.subject.toLowerCase() === selectedSubject.toLowerCase();
      const matchesSearch = !searchQuery || 
                           assignment.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           assignment.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           assignment.teacher.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSubject && matchesSearch;
    });
  };
  
  const filteredCurrentAssignments = filterAssignments(activeChildData.currentAssignments);
  const filteredCompletedAssignments = filterAssignments(activeChildData.completedAssignments);

  // Get unique subjects from assignments
  const getUniqueSubjects = () => {
    const subjects = new Set<string>();
    [...activeChildData.currentAssignments, ...activeChildData.completedAssignments].forEach(assignment => {
      subjects.add(assignment.subject);
    });
    return Array.from(subjects).sort();
  };

  // Calculate stats
  const calculateStats = () => {
    const totalAssignments = activeChildData.currentAssignments.length + activeChildData.completedAssignments.length;
    const completed = activeChildData.completedAssignments.length;
    const pending = activeChildData.currentAssignments.length;
    const overdue = activeChildData.currentAssignments.filter(a => new Date(a.dueDate) < new Date()).length;
    
    const highPriority = activeChildData.currentAssignments.filter(a => a.priority === "High").length;
    
    return { totalAssignments, completed, pending, overdue, highPriority };
  };
  
  const stats = calculateStats();

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Assignments</h1>
          <p className="text-muted-foreground">
            Track homework, projects, and assignments
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Select value={activeChild} onValueChange={setActiveChild}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select child" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="emma">Emma Johnson</SelectItem>
              <SelectItem value="jacob">Jacob Johnson</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <Avatar className="h-14 w-14">
          <AvatarImage src={activeChildData.image} alt={activeChildData.name} />
          <AvatarFallback>{activeChildData.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-xl font-semibold">{activeChildData.name}</h2>
          <p className="text-muted-foreground">{activeChildData.grade} • {activeChildData.school}</p>
        </div>
      </div>
      
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Assignments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalAssignments}</div>
            <p className="text-xs text-muted-foreground">
              This semester
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completed}</div>
            <div className="h-1 mt-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-green-500" 
                style={{ width: `${(stats.completed / stats.totalAssignments) * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pending}</div>
            <div className="flex gap-2 mt-1">
              <Badge variant="outline" className="text-amber-500 border-amber-500">
                {stats.highPriority} High Priority
              </Badge>
              {stats.overdue > 0 && (
                <Badge variant="destructive">
                  {stats.overdue} Overdue
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Recent Grades</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {activeChildData.completedAssignments[0]?.grade || "N/A"}
            </div>
            <p className="text-xs text-muted-foreground">
              Last assignment: {activeChildData.completedAssignments[0]?.title || "None"}
            </p>
          </CardContent>
        </Card>
      </div>
      
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="flex flex-1 gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search assignments..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <Select value={selectedSubject} onValueChange={setSelectedSubject}>
            <SelectTrigger className="w-[140px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by subject" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Subjects</SelectItem>
              {getUniqueSubjects().map(subject => (
                <SelectItem key={subject} value={subject.toLowerCase()}>
                  {subject}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-1" />
            Export
          </Button>
        </div>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="current">Current ({filteredCurrentAssignments.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({filteredCompletedAssignments.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="current" className="space-y-4">
          {filteredCurrentAssignments.length === 0 ? (
            <div className="text-center p-10 border rounded-lg">
              <p className="text-muted-foreground">No current assignments found matching your filters</p>
            </div>
          ) : (
            filteredCurrentAssignments.map(assignment => (
              <Card key={assignment.id} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{assignment.title}</CardTitle>
                    <Badge 
                      variant={
                        assignment.priority === "High" ? "destructive" : 
                        assignment.priority === "Medium" ? "default" : 
                        "outline"
                      }
                    >
                      {assignment.priority} Priority
                    </Badge>
                  </div>
                  <CardDescription className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mt-1">
                    <div>{assignment.subject}</div>
                    <div className="hidden sm:block">•</div>
                    <div>Teacher: {assignment.teacher}</div>
                    <div className="hidden sm:block">•</div>
                    <div className="flex items-center">
                      <CalendarClock className="h-3.5 w-3.5 mr-1" />
                      Due: {assignment.dueDate}
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent className="pb-3">
                  <div className="space-y-3">
                    <p className="text-sm">{assignment.description}</p>
                    
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" />
                        <span>Status: {assignment.status}</span>
                      </div>
                      <div>{assignment.progress}% Complete</div>
                    </div>
                    
                    <Progress value={assignment.progress} />
                    
                    {assignment.attachments > 0 && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <File className="h-3.5 w-3.5" />
                        <span>{assignment.attachments} attachment{assignment.attachments > 1 ? "s" : ""}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="border-t bg-muted/20 flex justify-between">
                  <Button variant="ghost" size="sm">View Details</Button>
                  <Button size="sm">
                    <FileCheck className="h-4 w-4 mr-1" />
                    Mark as Complete
                  </Button>
                </CardFooter>
              </Card>
            ))
          )}
          
          {activeChild === "emma" && activeTab === "current" && (
            <Alert className="bg-muted/50 border-dashed">
              <Sparkles className="h-4 w-4 text-blue-500" />
              <AlertTitle>Study Group Available</AlertTitle>
              <AlertDescription>
                Mrs. Peterson has organized a study group for the Literary Analysis Essay assignment. 
                The group meets in the library after school on Tuesdays and Thursdays from 3:30 PM to 5:00 PM.
              </AlertDescription>
            </Alert>
          )}
        </TabsContent>
        
        <TabsContent value="completed" className="space-y-4">
          {filteredCompletedAssignments.length === 0 ? (
            <div className="text-center p-10 border rounded-lg">
              <p className="text-muted-foreground">No completed assignments found matching your filters</p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[300px]">Assignment</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCompletedAssignments.map(assignment => (
                    <TableRow key={assignment.id}>
                      <TableCell className="font-medium">{assignment.title}</TableCell>
                      <TableCell>{assignment.subject}</TableCell>
                      <TableCell>{assignment.submittedDate}</TableCell>
                      <TableCell>{assignment.dueDate}</TableCell>
                      <TableCell>
                        <Badge className="bg-green-500 hover:bg-green-600">
                          {assignment.grade}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>
      </Tabs>
      
      <Card>
        <CardHeader>
          <CardTitle>Assignment Resources</CardTitle>
          <CardDescription>Tools to help your child succeed academically</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border p-4">
            <h3 className="text-lg font-semibold mb-1">Homework Help</h3>
            <p className="text-sm text-muted-foreground mb-3">
              After-school tutoring and online homework help resources
            </p>
            <Button variant="outline" size="sm" className="w-full">
              View Resources
            </Button>
          </div>
          
          <div className="rounded-lg border p-4">
            <h3 className="text-lg font-semibold mb-1">Study Guides</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Access subject-specific study guides and practice materials
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Browse Guides
            </Button>
          </div>
          
          <div className="rounded-lg border p-4">
            <h3 className="text-lg font-semibold mb-1">Teacher Office Hours</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Schedule when teachers are available for questions
            </p>
            <Button variant="outline" size="sm" className="w-full">
              View Schedule
            </Button>
          </div>
        </CardContent>
        <CardFooter className="border-t bg-muted/20 p-4 flex justify-center">
          <div className="flex items-center">
            <Checkbox id="email-notifications" />
            <label htmlFor="email-notifications" className="ml-2 text-sm">
              Receive email notifications about new assignments and due dates
            </label>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
