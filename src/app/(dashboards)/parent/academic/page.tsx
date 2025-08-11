"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChevronDown, ChevronUp, Download, FileText, Filter, Printer, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

type ChildKey = "emma" | "jacob";

export default function AcademicPage() {
  const [activeChild, setActiveChild] = useState<ChildKey>("emma");
  const [selectedPeriod, setSelectedPeriod] = useState("current");
  const [selectedSubject, setSelectedSubject] = useState("all");
  
  // Sample academic data
  const academicData: Record<ChildKey, {
    name: string;
    grade: string;
    image: string;
    gpa: string;
    periods: string[];
    subjects: { id: string; name: string; grade: string; score: number; teacher: string; }[];
    assessments: { id: number; subject: string; title: string; score: number; maxScore: number; date: string; }[];
    trendData: Record<string, number[]>;
  }> = {
    emma: {
      name: "Emma Johnson",
      grade: "9th Grade",
      image: "/avatars/emma.png",
      gpa: "3.8",
      periods: ["current", "last", "yearly"],
      subjects: [
        { id: "eng", name: "English Literature", grade: "A", score: 92, teacher: "Ms. Thompson" },
        { id: "math", name: "Algebra", grade: "A-", score: 88, teacher: "Mr. Anderson" },
        { id: "bio", name: "Biology", grade: "B+", score: 85, teacher: "Ms. Garcia" },
        { id: "hist", name: "World History", grade: "A", score: 94, teacher: "Mr. Wright" },
        { id: "span", name: "Spanish", grade: "B", score: 82, teacher: "Ms. Rodriguez" },
        { id: "phys", name: "Physical Education", grade: "A", score: 95, teacher: "Mr. Johnson" },
        { id: "art", name: "Art", grade: "A-", score: 89, teacher: "Ms. Lee" }
      ],
      assessments: [
        { id: 1, subject: "English Literature", title: "Essay: Character Analysis", score: 90, maxScore: 100, date: "Jul 10, 2025" },
        { id: 2, subject: "Algebra", title: "Mid-Term Exam", score: 85, maxScore: 100, date: "Jul 5, 2025" },
        { id: 3, subject: "Biology", title: "Lab Report: Cell Structures", score: 88, maxScore: 100, date: "Jul 15, 2025" },
        { id: 4, subject: "World History", title: "Research Project", score: 95, maxScore: 100, date: "Jul 12, 2025" },
        { id: 5, subject: "Spanish", title: "Vocabulary Quiz", score: 80, maxScore: 100, date: "Jul 8, 2025" }
      ],
      trendData: {
        current: [92, 88, 85, 94, 82, 95, 89],
        last: [90, 85, 82, 88, 78, 90, 92],
        yearly: [88, 86, 84, 90, 80, 92, 90]
      }
    },
    jacob: {
      name: "Jacob Johnson",
      grade: "5th Grade",
      image: "/avatars/jacob.png",
      gpa: "3.6",
      periods: ["current", "last", "yearly"],
      subjects: [
        { id: "read", name: "Reading", grade: "A", score: 90, teacher: "Mr. Davis" },
        { id: "math", name: "Math", grade: "B+", score: 85, teacher: "Mr. Davis" },
        { id: "sci", name: "Science", grade: "A-", score: 88, teacher: "Mr. Davis" },
        { id: "soc", name: "Social Studies", grade: "B", score: 80, teacher: "Mr. Davis" },
        { id: "art", name: "Art", grade: "A", score: 95, teacher: "Ms. Smith" },
        { id: "pe", name: "Physical Education", grade: "A", score: 92, teacher: "Mr. Brown" },
        { id: "music", name: "Music", grade: "A-", score: 87, teacher: "Ms. Wilson" }
      ],
      assessments: [
        { id: 1, subject: "Reading", title: "Book Report: Charlotte's Web", score: 92, maxScore: 100, date: "Jul 14, 2025" },
        { id: 2, subject: "Math", title: "Fractions Test", score: 84, maxScore: 100, date: "Jul 7, 2025" },
        { id: 3, subject: "Science", title: "Weather Patterns Quiz", score: 90, maxScore: 100, date: "Jul 12, 2025" },
        { id: 4, subject: "Social Studies", title: "State Capitals Test", score: 78, maxScore: 100, date: "Jul 5, 2025" },
        { id: 5, subject: "Art", title: "Watercolor Painting", score: 95, maxScore: 100, date: "Jul 15, 2025" }
      ],
      trendData: {
        current: [90, 85, 88, 80, 95, 92, 87],
        last: [88, 82, 85, 78, 90, 90, 85],
        yearly: [86, 80, 82, 75, 92, 88, 83]
      }
    }
  };
  
  const activeData = academicData[activeChild];
  
  // Filter subjects based on selection
  const filteredSubjects = selectedSubject === "all" 
    ? activeData.subjects 
    : activeData.subjects.filter(subject => subject.id === selectedSubject);
  
  // Filter assessments based on subject selection
  const filteredAssessments = selectedSubject === "all"
    ? activeData.assessments
    : activeData.assessments.filter(assessment => 
        activeData.subjects.find(s => s.id === selectedSubject)?.name === assessment.subject);
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Academic Progress</h1>
          <p className="text-muted-foreground">
            Track your children's academic performance and grades
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          <Select value={activeChild} onValueChange={(value) => setActiveChild(value as ChildKey)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select child" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="emma">Emma Johnson</SelectItem>
              <SelectItem value="jacob">Jacob Johnson</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current">Current Quarter</SelectItem>
              <SelectItem value="last">Last Quarter</SelectItem>
              <SelectItem value="yearly">Yearly Overview</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {/* Academic Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">GPA</CardTitle>
            <div className="rounded-full bg-primary/10 p-1">
              <span className="text-xs font-medium text-primary">{selectedPeriod === "current" ? "Current" : selectedPeriod === "last" ? "Last Quarter" : "Yearly"}</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeData.gpa}/4.0</div>
            <div className="flex items-center">
              <ChevronUp className="h-4 w-4 text-green-500 mr-1" />
              <p className="text-xs text-green-500">+0.2 from last {selectedPeriod === "yearly" ? "year" : "quarter"}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Class Rank</CardTitle>
            <div className="rounded-full bg-primary/10 p-1">
              <span className="text-xs font-medium text-primary">{activeChild === "emma" ? "9th Grade" : "5th Grade"}</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeChild === "emma" ? "7" : "4"} <span className="text-lg font-medium text-muted-foreground">of {activeChild === "emma" ? "120" : "85"}</span></div>
            <div className="flex items-center">
              <ChevronUp className="h-4 w-4 text-green-500 mr-1" />
              <p className="text-xs text-green-500">Top {activeChild === "emma" ? "6%" : "5%"} of class</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Assignments</CardTitle>
            <div className="rounded-full bg-primary/10 p-1">
              <span className="text-xs font-medium text-primary">Completion Rate</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeChild === "emma" ? "95%" : "92%"}</div>
            <div className="flex items-center">
              {activeChild === "emma" ? (
                <>
                  <ChevronUp className="h-4 w-4 text-green-500 mr-1" />
                  <p className="text-xs text-green-500">+3% from last quarter</p>
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4 text-amber-500 mr-1" />
                  <p className="text-xs text-amber-500">-2% from last quarter</p>
                </>
              )}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Course Average</CardTitle>
            <div className="rounded-full bg-primary/10 p-1">
              <span className="text-xs font-medium text-primary">All Subjects</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(activeData.subjects.reduce((acc, subj) => acc + subj.score, 0) / activeData.subjects.length)}%
            </div>
            <div className="flex items-center">
              <ChevronUp className="h-4 w-4 text-green-500 mr-1" />
              <p className="text-xs text-green-500">+{activeChild === "emma" ? "2.5" : "1.8"}% from last quarter</p>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Subject Grades */}
        <Card className="flex-1">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <CardTitle>Subject Performance</CardTitle>
                <CardDescription>Grades for {selectedPeriod === "current" ? "current quarter" : selectedPeriod === "last" ? "last quarter" : "yearly average"}</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="All Subjects" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Subjects</SelectItem>
                    {activeData.subjects.map(subject => (
                      <SelectItem key={subject.id} value={subject.id}>{subject.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="border-t">
              <div className="grid grid-cols-12 text-xs font-medium text-muted-foreground bg-muted/50 px-6 py-3 border-b">
                <div className="col-span-5">Subject</div>
                <div className="col-span-3 text-right">Grade</div>
                <div className="col-span-4 text-right">Score</div>
              </div>
              {filteredSubjects.map((subject, index) => (
                <div key={subject.id} className={`grid grid-cols-12 px-6 py-3 text-sm ${index !== filteredSubjects.length - 1 ? 'border-b' : ''}`}>
                  <div className="col-span-5 font-medium">{subject.name}</div>
                  <div className="col-span-3 text-right">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                      subject.grade.startsWith("A") ? "bg-green-100 text-green-800" :
                      subject.grade.startsWith("B") ? "bg-blue-100 text-blue-800" :
                      subject.grade.startsWith("C") ? "bg-yellow-100 text-yellow-800" :
                      "bg-red-100 text-red-800"
                    }`}>
                      {subject.grade}
                    </span>
                  </div>
                  <div className="col-span-4 text-right space-y-1">
                    <div className="flex items-center justify-end gap-2">
                      <Progress value={subject.score} className="h-2 w-24" />
                      <span>{subject.score}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter className="border-t bg-muted/20 flex justify-between p-4">
            <div className="text-sm text-muted-foreground">
              Showing {filteredSubjects.length} of {activeData.subjects.length} subjects
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <Printer className="h-4 w-4 mr-1" />
                Print
              </Button>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>
            </div>
          </CardFooter>
        </Card>
        
        {/* Recent Assessments */}
        <Card className="w-full lg:w-[400px]">
          <CardHeader>
            <CardTitle>Recent Assessments</CardTitle>
            <CardDescription>Latest tests and assignments</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="border-t">
              <div className="flex items-center py-2 px-4 border-b bg-muted/50">
                <div className="relative flex items-center">
                  <Search className="absolute left-2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input 
                    placeholder="Search assessments..." 
                    className="h-8 w-full pl-8" 
                  />
                </div>
              </div>
              <div className="max-h-[280px] overflow-auto">
                {filteredAssessments.length > 0 ? (
                  filteredAssessments.map((assessment) => (
                    <div key={assessment.id} className="flex items-start p-4 border-b last:border-0">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mr-3">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-sm">{assessment.title}</h4>
                          <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                            assessment.score >= 90 ? "bg-green-100 text-green-800" :
                            assessment.score >= 80 ? "bg-blue-100 text-blue-800" :
                            assessment.score >= 70 ? "bg-yellow-100 text-yellow-800" :
                            "bg-red-100 text-red-800"
                          }`}>
                            {assessment.score}/{assessment.maxScore}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">{assessment.subject}</p>
                        <p className="text-xs text-muted-foreground mt-1">{assessment.date}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-sm text-muted-foreground">
                    No assessments found for the selected criteria
                  </div>
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t bg-muted/20 p-4">
            <Button variant="outline" className="w-full">
              View All Assessments
            </Button>
          </CardFooter>
        </Card>
      </div>
      
      {/* Teacher Comments */}
      <Card>
        <CardHeader>
          <CardTitle>Teacher Comments</CardTitle>
          <CardDescription>Recent feedback from teachers</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {activeChild === "emma" ? (
            <>
              <div className="flex items-start gap-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/avatars/teacher1.png" alt="Ms. Thompson" />
                  <AvatarFallback>MT</AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">Ms. Thompson</h4>
                    <span className="text-xs text-muted-foreground">English Literature</span>
                  </div>
                  <p className="text-sm">
                    Emma continues to excel in literary analysis. Her recent essay on character motivations in "To Kill a Mockingbird" showed exceptional insight. She should consider joining the school's literary magazine.
                  </p>
                  <p className="text-xs text-muted-foreground">July 15, 2025</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/avatars/teacher2.png" alt="Mr. Anderson" />
                  <AvatarFallback>MA</AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">Mr. Anderson</h4>
                    <span className="text-xs text-muted-foreground">Algebra</span>
                  </div>
                  <p className="text-sm">
                    Emma is making good progress in Algebra. She grasps new concepts quickly but could benefit from more practice with word problems. I recommend reviewing the online resources I shared last week.
                  </p>
                  <p className="text-xs text-muted-foreground">July 12, 2025</p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-start gap-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/avatars/teacher4.png" alt="Mr. Davis" />
                  <AvatarFallback>MD</AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">Mr. Davis</h4>
                    <span className="text-xs text-muted-foreground">Homeroom</span>
                  </div>
                  <p className="text-sm">
                    Jacob is a delightful student who participates enthusiastically in class discussions. His reading skills have improved significantly this quarter. He still needs to work on his organization skills and remembering to turn in homework on time.
                  </p>
                  <p className="text-xs text-muted-foreground">July 14, 2025</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/avatars/teacher5.png" alt="Ms. Smith" />
                  <AvatarFallback>MS</AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">Ms. Smith</h4>
                    <span className="text-xs text-muted-foreground">Art</span>
                  </div>
                  <p className="text-sm">
                    Jacob shows remarkable creativity in art class. His watercolor paintings display a natural talent for color composition. I would encourage him to join our after-school art club to further develop his abilities.
                  </p>
                  <p className="text-xs text-muted-foreground">July 10, 2025</p>
                </div>
              </div>
            </>
          )}
        </CardContent>
        <CardFooter className="border-t bg-muted/20">
          <Button variant="outline" className="w-full">
            Request Teacher Conference
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
