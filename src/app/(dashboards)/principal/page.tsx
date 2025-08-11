"use client";

import React, { useState } from "react";
import { format, parseISO, subDays, startOfMonth, endOfMonth } from "date-fns";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { 
  ArrowRight, 
  ArrowUp, 
  ArrowDown, 
  Calendar, 
  User, 
  Users, 
  Book, 
  GraduationCap,
  Award,
  AlertTriangle,
  CheckCircle,
  FileText,
  Bell,
  ArrowUpRight,
  Info,
  Clock,
  CalendarCheck,
  BookOpen,
  StarHalf,
  Briefcase
} from "lucide-react";

export default function PrincipalDashboardPage() {
  const [dateRange, setDateRange] = useState("current_semester");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [activeTab, setActiveTab] = useState("overview");
  
  // Mock data for attendance chart
  const attendanceData = [
    { month: 'Aug', attendance: 95, average: 92 },
    { month: 'Sep', attendance: 94, average: 91 },
    { month: 'Oct', attendance: 92, average: 90 },
    { month: 'Nov', attendance: 91, average: 89 },
    { month: 'Dec', attendance: 88, average: 86 },
    { month: 'Jan', attendance: 92, average: 88 },
    { month: 'Feb', attendance: 94, average: 90 },
    { month: 'Mar', attendance: 93, average: 89 },
    { month: 'Apr', attendance: 91, average: 88 },
    { month: 'May', attendance: 89, average: 87 },
  ];
  
  // Mock data for student performance by grade level
  const performanceData = [
    { grade: '6th', math: 82, science: 78, english: 85, history: 80 },
    { grade: '7th', math: 79, science: 81, english: 82, history: 77 },
    { grade: '8th', math: 84, science: 83, english: 80, history: 82 },
    { grade: '9th', math: 77, science: 76, english: 81, history: 75 },
    { grade: '10th', math: 83, science: 85, english: 79, history: 81 },
    { grade: '11th', math: 85, science: 82, english: 84, history: 83 },
    { grade: '12th', math: 88, science: 86, english: 87, history: 84 },
  ];
  
  // Mock data for teacher performance
  const teacherData = [
    { name: "Sarah Thompson", department: "Mathematics", rating: 4.8, studentSuccess: 92, attendance: 98 },
    { name: "Michael Rodriguez", department: "Science", rating: 4.6, studentSuccess: 89, attendance: 96 },
    { name: "Emma Wilson", department: "English", rating: 4.7, studentSuccess: 91, attendance: 97 },
    { name: "David Chen", department: "History", rating: 4.5, studentSuccess: 88, attendance: 95 },
    { name: "Jennifer Lee", department: "Art", rating: 4.9, studentSuccess: 94, attendance: 99 },
  ];
  
  // Mock data for upcoming tasks and events
  const upcomingEvents = [
    { id: 1, title: "Teacher Professional Development Day", date: "2025-07-25", type: "professional_development" },
    { id: 2, title: "School Board Meeting", date: "2025-07-28", type: "meeting" },
    { id: 3, title: "Budget Review", date: "2025-07-30", type: "administrative" },
    { id: 4, title: "Summer Program Closing Ceremony", date: "2025-08-05", type: "event" },
    { id: 5, title: "Faculty Return Date", date: "2025-08-15", type: "administrative" }
  ];
  
  // Mock data for recent incidents
  const recentIncidents = [
    { id: 1, title: "Network Outage", description: "School-wide internet connectivity issue", date: "2025-07-21", status: "resolved" },
    { id: 2, title: "Fire Alarm Test", description: "Scheduled emergency system test", date: "2025-07-20", status: "completed" },
    { id: 3, title: "Plumbing Issue - North Wing", description: "Maintenance required for water fountain", date: "2025-07-18", status: "in_progress" }
  ];
  
  // Mock data for key metrics
  const keyMetrics = {
    studentCount: 1248,
    studentCountChange: 3.2,
    teacherCount: 87,
    teacherCountChange: 1.5,
    averageGPA: 3.4,
    averageGPAChange: 0.2,
    attendanceRate: 94.7,
    attendanceRateChange: -0.5,
    graduationRate: 97.2,
    graduationRateChange: 1.8
  };
  
  // Type for enrollment distribution entries
  type EnrollmentDistributionEntry = {
    name: string;
    value: number;
    color: string;
  };

  // Enrollment distribution data for pie chart
  const enrollmentDistribution: EnrollmentDistributionEntry[] = [
    { name: "9th Grade", value: 320, color: "#8884d8" },
    { name: "10th Grade", value: 305, color: "#83a6ed" },
    { name: "11th Grade", value: 290, color: "#8dd1e1" },
    { name: "12th Grade", value: 285, color: "#82ca9d" },
  ];
  
  // Faculty distribution data
  const facultyDistribution = [
    { name: "Math & Science", value: 28, color: "#8884d8" },
    { name: "English & Languages", value: 22, color: "#83a6ed" },
    { name: "Social Studies", value: 15, color: "#8dd1e1" },
    { name: "Arts & Physical Education", value: 12, color: "#82ca9d" },
    { name: "Special Education", value: 10, color: "#ffc658" },
  ];
  
  // Function to get badge for events and tasks
  const getEventBadge = (type: string) => {
    switch(type) {
      case "meeting":
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Meeting</Badge>;
      case "administrative":
        return <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">Administrative</Badge>;
      case "event":
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Event</Badge>;
      case "professional_development":
        return <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">Professional Dev</Badge>;
      default:
        return <Badge variant="outline">Other</Badge>;
    }
  };
  
  // Function to get status badge for incidents
interface StatusBadgeProps {
    status: "resolved" | "in_progress" | "completed" | string;
}

const getStatusBadge = (status: StatusBadgeProps["status"]): React.ReactElement => {
    switch(status) {
        case "resolved":
            return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Resolved</Badge>;
        case "in_progress":
            return <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">In Progress</Badge>;
        case "completed":
            return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Completed</Badge>;
        default:
            return <Badge variant="outline">Unknown</Badge>;
    }
};
  
  // Function to get formatted trend indicator
interface TrendIndicatorProps {
    value: number;
}

const getTrendIndicator = (value: number): React.ReactElement => {
    if (value > 0) {
        return (
            <span className="text-green-600 flex items-center">
                <ArrowUp className="h-3 w-3 mr-1" />
                {Math.abs(value).toFixed(1)}%
            </span>
        );
    } else if (value < 0) {
        return (
            <span className="text-red-600 flex items-center">
                <ArrowDown className="h-3 w-3 mr-1" />
                {Math.abs(value).toFixed(1)}%
            </span>
        );
    }
    return <span className="text-gray-500">0%</span>;
};

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Principal Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, Dr. Carter. Here's your school overview for July 22, 2025.
        </p>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <Tabs defaultValue="overview" className="w-full" onValueChange={setActiveTab} value={activeTab}>
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="academics">Academic Performance</TabsTrigger>
            <TabsTrigger value="faculty">Faculty & Staff</TabsTrigger>
            <TabsTrigger value="operations">School Operations</TabsTrigger>
          </TabsList>
        </Tabs>
        
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Select date range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current_semester">Current Semester</SelectItem>
              <SelectItem value="academic_year">Academic Year 2024-2025</SelectItem>
              <SelectItem value="last_semester">Previous Semester</SelectItem>
              <SelectItem value="last_year">Previous Year</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" className="flex-shrink-0">
            <FileText className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>
      
      <TabsContent value="overview" className="space-y-4 mt-0">
        {/* Key Metrics Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{keyMetrics.studentCount.toLocaleString()}</div>
              <div className="flex items-center pt-1 text-xs">
                {getTrendIndicator(keyMetrics.studentCountChange)}
                <span className="text-muted-foreground ml-1">from last year</span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Faculty Members</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{keyMetrics.teacherCount}</div>
              <div className="flex items-center pt-1 text-xs">
                {getTrendIndicator(keyMetrics.teacherCountChange)}
                <span className="text-muted-foreground ml-1">from last year</span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
              <CalendarCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{keyMetrics.attendanceRate}%</div>
              <div className="flex items-center pt-1 text-xs">
                {getTrendIndicator(keyMetrics.attendanceRateChange)}
                <span className="text-muted-foreground ml-1">from last month</span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average GPA</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{keyMetrics.averageGPA}</div>
              <div className="flex items-center pt-1 text-xs">
                {getTrendIndicator(keyMetrics.averageGPAChange)}
                <span className="text-muted-foreground ml-1">from last semester</span>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Charts and Data Section */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>Student Attendance Trends</CardTitle>
              <CardDescription>Monthly attendance rates compared to district average</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={attendanceData}
                    margin={{
                      top: 5,
                      right: 10,
                      left: 10,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[75, 100]} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="attendance"
                      stroke="#8884d8"
                      activeDot={{ r: 8 }}
                      name="School Attendance"
                    />
                    <Line type="monotone" dataKey="average" stroke="#82ca9d" name="District Average" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Student Demographics</CardTitle>
              <CardDescription>Current enrollment distribution by grade</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={enrollmentDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({
                        name,
                        percent,
                      }: {
                        name: string;
                        percent: number;
                      }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {enrollmentDistribution.map(
                        (
                          entry: EnrollmentDistributionEntry,
                          index: number
                        ) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        )
                      )}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => [value, "Students"]}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Upcoming Events and Actions */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
              <CardDescription>School activities and administrative tasks for the next 14 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex justify-between items-start border-b pb-3 last:border-0">
                    <div>
                      <div className="font-medium">{event.title}</div>
                      <div className="text-sm text-muted-foreground flex items-center mt-1">
                        <Calendar className="h-3.5 w-3.5 mr-1" />
                        {format(parseISO(event.date), "MMMM d, yyyy")}
                      </div>
                    </div>
                    <div>
                      {getEventBadge(event.type)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View Full Calendar
              </Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Recent Incidents & Notifications</CardTitle>
              <CardDescription>Latest events requiring your attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentIncidents.map((incident) => (
                  <div key={incident.id} className="flex justify-between items-start border-b pb-3 last:border-0">
                    <div>
                      <div className="font-medium">{incident.title}</div>
                      <div className="text-sm text-muted-foreground mt-0.5">{incident.description}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {format(parseISO(incident.date), "MMM d, yyyy")}
                      </div>
                    </div>
                    <div>
                      {getStatusBadge(incident.status)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View All Notifications
                <Bell className="ml-1 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        </div>
      </TabsContent>
      
      <TabsContent value="academics" className="space-y-4 mt-0">
        <Card>
          <CardHeader>
            <CardTitle>Academic Performance by Grade Level</CardTitle>
            <CardDescription>Average scores across core subjects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  width={500}
                  height={300}
                  data={performanceData}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="grade" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="math" name="Mathematics" fill="#8884d8" />
                  <Bar dataKey="science" name="Science" fill="#82ca9d" />
                  <Bar dataKey="english" name="English" fill="#ffc658" />
                  <Bar dataKey="history" name="History" fill="#ff8042" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Academic Progress Metrics</CardTitle>
              <CardDescription>Key performance indicators for the current academic year</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">Graduation Rate</div>
                    <div className="text-sm font-medium">{keyMetrics.graduationRate}%</div>
                  </div>
                  <Progress value={keyMetrics.graduationRate} className="h-2" />
                  <div className="flex justify-end text-xs text-muted-foreground">
                    {getTrendIndicator(keyMetrics.graduationRateChange)} from last year
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">College Acceptance Rate</div>
                    <div className="text-sm font-medium">89%</div>
                  </div>
                  <Progress value={89} className="h-2" />
                  <div className="flex justify-end text-xs text-muted-foreground">
                    <span className="text-green-600 flex items-center"><ArrowUp className="h-3 w-3 mr-1" />2.5%</span> from last year
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">AP Exam Pass Rate</div>
                    <div className="text-sm font-medium">84%</div>
                  </div>
                  <Progress value={84} className="h-2" />
                  <div className="flex justify-end text-xs text-muted-foreground">
                    <span className="text-green-600 flex items-center"><ArrowUp className="h-3 w-3 mr-1" />1.2%</span> from last year
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">Standardized Test Performance</div>
                    <div className="text-sm font-medium">78%</div>
                  </div>
                  <Progress value={78} className="h-2" />
                  <div className="flex justify-end text-xs text-muted-foreground">
                    <span className="text-red-600 flex items-center"><ArrowDown className="h-3 w-3 mr-1" />0.8%</span> from last year
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <div className="flex justify-between">
                <div>
                  <CardTitle>Academic Highlights</CardTitle>
                  <CardDescription>Notable achievements and areas of concern</CardDescription>
                </div>
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="math">Mathematics</SelectItem>
                    <SelectItem value="science">Science</SelectItem>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="history">Social Studies</SelectItem>
                    <SelectItem value="arts">Arts & Music</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Alert className="bg-green-50 text-green-800 border-green-200">
                  <CheckCircle className="h-4 w-4" />
                  <AlertTitle>Achievement</AlertTitle>
                  <AlertDescription>
                    AP Calculus scores improved by 8% compared to last year, with 92% of students scoring 3 or above.
                  </AlertDescription>
                </Alert>
                
                <Alert className="bg-green-50 text-green-800 border-green-200">
                  <CheckCircle className="h-4 w-4" />
                  <AlertTitle>Achievement</AlertTitle>
                  <AlertDescription>
                    Science Olympiad team qualified for the national competition for the third consecutive year.
                  </AlertDescription>
                </Alert>
                
                <Alert className="bg-amber-50 text-amber-800 border-amber-200">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Attention Needed</AlertTitle>
                  <AlertDescription>
                    9th grade English proficiency scores show a 5% decrease. Intervention recommended.
                  </AlertDescription>
                </Alert>
                
                <Alert className="bg-amber-50 text-amber-800 border-amber-200">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Attention Needed</AlertTitle>
                  <AlertDescription>
                    World History course completion rates are below target. Curriculum review recommended.
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View Detailed Academic Report
              </Button>
            </CardFooter>
          </Card>
        </div>
      </TabsContent>
      
      <TabsContent value="faculty" className="space-y-4 mt-0">
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Faculty Distribution</CardTitle>
              <CardDescription>Staff allocation across departments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={facultyDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {facultyDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [value, 'Staff Members']} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Faculty Stats</CardTitle>
              <CardDescription>Key metrics for teaching staff</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Average Years of Experience</span>
                    <span className="text-sm font-medium">12.7 years</span>
                  </div>
                  <Progress value={70} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Advanced Degrees</span>
                    <span className="text-sm font-medium">68%</span>
                  </div>
                  <Progress value={68} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Teacher Retention Rate</span>
                    <span className="text-sm font-medium">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Professional Development Completion</span>
                    <span className="text-sm font-medium">87%</span>
                  </div>
                  <Progress value={87} className="h-2" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="text-center p-4 border rounded-md">
                  <div className="text-2xl font-bold">95%</div>
                  <div className="text-sm text-muted-foreground">Attendance</div>
                </div>
                
                <div className="text-center p-4 border rounded-md">
                  <div className="text-2xl font-bold">4.7/5</div>
                  <div className="text-sm text-muted-foreground">Satisfaction</div>
                </div>
                
                <div className="text-center p-4 border rounded-md">
                  <div className="text-2xl font-bold">12:1</div>
                  <div className="text-sm text-muted-foreground">Student:Teacher</div>
                </div>
                
                <div className="text-center p-4 border rounded-md">
                  <div className="text-2xl font-bold">94%</div>
                  <div className="text-sm text-muted-foreground">Goal Completion</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Teachers</CardTitle>
            <CardDescription>Based on student success rates and evaluations</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Teacher</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead className="text-center">Rating</TableHead>
                  <TableHead className="text-center">Student Success</TableHead>
                  <TableHead className="text-center">Attendance</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {teacherData.map((teacher, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>{teacher.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                        </Avatar>
                        <div>{teacher.name}</div>
                      </div>
                    </TableCell>
                    <TableCell>{teacher.department}</TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center">
                        <StarHalf className="h-4 w-4 text-amber-500 mr-1" />
                        {teacher.rating}/5.0
                      </div>
                    </TableCell>
                    <TableCell className="text-center">{teacher.studentSuccess}%</TableCell>
                    <TableCell className="text-center">{teacher.attendance}%</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        Excellent
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter className="border-t bg-muted/20 flex justify-between">
            <div className="text-sm text-muted-foreground">
              Showing top 5 of 87 teachers
            </div>
            <Button variant="ghost" size="sm" className="gap-1">
              View All Teachers 
              <ArrowRight className="h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </TabsContent>
      
      <TabsContent value="operations" className="space-y-4 mt-0">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Budget Utilization</CardTitle>
              <div className="rounded-full bg-primary/10 p-1">
                <FileSpreadsheet className="h-4 w-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">72.4%</div>
              <div className="mt-1">
                <Progress value={72.4} className="h-2" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                $3.1M spent of $4.3M annual budget
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Facility Maintenance</CardTitle>
              <div className="rounded-full bg-primary/10 p-1">
                <Building className="h-4 w-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">94%</div>
              <div className="mt-1">
                <Progress value={94} className="h-2" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                48 of 51 maintenance tasks completed
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">IT Systems Status</CardTitle>
              <div className="rounded-full bg-primary/10 p-1">
                <CheckCircle className="h-4 w-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">All Systems Online</div>
              <div className="flex items-center pt-1 text-xs text-green-600">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                <span>99.8% uptime this month</span>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Resource Allocation</CardTitle>
              <CardDescription>Current distribution of operational resources</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      <span className="text-sm">Personnel</span>
                    </div>
                    <span className="text-sm font-medium">68%</span>
                  </div>
                  <Progress value={68} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span className="text-sm">Facilities & Maintenance</span>
                    </div>
                    <span className="text-sm font-medium">12%</span>
                  </div>
                  <Progress value={12} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                      <span className="text-sm">Educational Supplies</span>
                    </div>
                    <span className="text-sm font-medium">10%</span>
                  </div>
                  <Progress value={10} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                      <span className="text-sm">Technology</span>
                    </div>
                    <span className="text-sm font-medium">7%</span>
                  </div>
                  <Progress value={7} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                      <span className="text-sm">Other</span>
                    </div>
                    <span className="text-sm font-medium">3%</span>
                  </div>
                  <Progress value={3} className="h-2" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t">
              <div className="flex justify-between w-full text-sm">
                <span>Total Annual Budget:</span>
                <span className="font-medium">$4,328,500</span>
              </div>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Compliance & Safety</CardTitle>
              <CardDescription>Regulatory requirements and safety protocols</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 border rounded-md bg-muted/20">
                  <div className="rounded-full bg-green-100 p-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">Fire Safety Inspection</div>
                    <div className="text-sm text-muted-foreground">Completed: June 15, 2025</div>
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    Passed
                  </Badge>
                </div>
                
                <div className="flex items-center gap-3 p-3 border rounded-md bg-muted/20">
                  <div className="rounded-full bg-green-100 p-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">Health & Safety Audit</div>
                    <div className="text-sm text-muted-foreground">Completed: May 22, 2025</div>
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    Passed
                  </Badge>
                </div>
                
                <div className="flex items-center gap-3 p-3 border rounded-md bg-muted/20">
                  <div className="rounded-full bg-amber-100 p-2">
                    <Clock className="h-5 w-5 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">ADA Compliance Review</div>
                    <div className="text-sm text-muted-foreground">Due: August 10, 2025</div>
                  </div>
                  <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                    Scheduled
                  </Badge>
                </div>
                
                <div className="flex items-center gap-3 p-3 border rounded-md bg-muted/20">
                  <div className="rounded-full bg-amber-100 p-2">
                    <Clock className="h-5 w-5 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">Emergency Drill Practice</div>
                    <div className="text-sm text-muted-foreground">Scheduled: July 30, 2025</div>
                  </div>
                  <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                    Upcoming
                  </Badge>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t">
              <Button variant="outline" className="w-full">
                View All Compliance Reports
              </Button>
            </CardFooter>
          </Card>
        </div>
        
        <Alert className="bg-blue-50 border-blue-200">
          <Info className="h-4 w-4 text-blue-600" />
          <AlertTitle className="text-blue-700">Facility Improvement Projects</AlertTitle>
          <AlertDescription className="text-blue-700">
            The gymnasium renovation project is ahead of schedule and under budget. Expected completion is August 10, in time for the new school year.
          </AlertDescription>
        </Alert>
      </TabsContent>
    </div>
  );
}
