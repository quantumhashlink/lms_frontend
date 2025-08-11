"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Plus, 
  Download, 
  Filter, 
  MoreHorizontal, 
  Users,
  UserPlus,
  Briefcase,
  BarChart3,
  Award,
  Calendar,
  FileText,
  Clipboard
} from "lucide-react";

export default function HRPage() {
  // Mock data for staff statistics
  const staffStats = {
    totalEmployees: 4628,
    faculty: 2864,
    administrative: 1342,
    management: 422,
    newHires: 243,
    openPositions: 87,
    turnoverRate: "7.2%",
    avgTenure: "6.4 years"
  };
  
  // Mock data for departments
  const departmentData = [
    { name: "Academic Affairs", employees: 1840, openPositions: 23, turnover: "5.7%" },
    { name: "Administration", employees: 620, openPositions: 12, turnover: "6.4%" },
    { name: "Student Services", employees: 580, openPositions: 18, turnover: "8.2%" },
    { name: "Research", employees: 450, openPositions: 15, turnover: "4.1%" },
    { name: "IT Services", employees: 210, openPositions: 8, turnover: "9.5%" },
    { name: "Facilities Management", employees: 350, openPositions: 6, turnover: "7.8%" },
    { name: "Finance", employees: 180, openPositions: 3, turnover: "5.3%" },
    { name: "Marketing & Communications", employees: 120, openPositions: 2, turnover: "11.2%" }
  ];
  
  // Mock data for recent hires
  const recentHires = [
    { name: "Dr. Emily Johnson", position: "Associate Professor, Computer Science", institution: "Northside University", date: "Jul 18, 2025", department: "Academic Affairs" },
    { name: "Michael Chang", position: "Director of Student Success", institution: "Pacific Coast Academy", date: "Jul 15, 2025", department: "Student Services" },
    { name: "Sarah Rodriguez", position: "Research Coordinator", institution: "Westview Technical College", date: "Jul 12, 2025", department: "Research" },
    { name: "David Okoye", position: "IT Infrastructure Manager", institution: "Oakridge Learning Academy", date: "Jul 10, 2025", department: "IT Services" },
    { name: "Jennifer Lee", position: "Financial Analyst", institution: "Corporate Office", date: "Jul 08, 2025", department: "Finance" }
  ];
  
  // Mock data for upcoming reviews
  const upcomingReviews = [
    { name: "Annual Faculty Performance Review", dueDate: "Aug 15, 2025", department: "Academic Affairs", status: "Pending", employees: 1240 },
    { name: "Administrative Staff Evaluation", dueDate: "Aug 30, 2025", department: "Administration", status: "Pending", employees: 620 },
    { name: "Management Performance Assessment", dueDate: "Sep 10, 2025", department: "All", status: "Scheduled", employees: 422 },
    { name: "Facilities Staff Review", dueDate: "Sep 15, 2025", department: "Facilities", status: "Scheduled", employees: 350 },
    { name: "IT Department Evaluation", dueDate: "Sep 20, 2025", department: "IT Services", status: "Scheduled", employees: 210 }
  ];
  
  const [searchTerm, setSearchTerm] = useState("");
  const filteredDepartments = departmentData.filter(dept =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold">Human Resources</h1>
          <p className="text-muted-foreground">
            Manage staff and human resources across all institutions
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            HR Calendar
          </Button>
          <Button>
            <UserPlus className="mr-2 h-4 w-4" />
            New Employee
          </Button>
        </div>
      </div>

      {/* HR Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{staffStats.totalEmployees.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Across all institutions and departments
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faculty Members</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{staffStats.faculty.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((staffStats.faculty / staffStats.totalEmployees) * 100)}% of total workforce
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Hires (YTD)</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{staffStats.newHires}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((staffStats.newHires / staffStats.totalEmployees) * 100)}% workforce growth
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Positions</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{staffStats.openPositions}</div>
            <p className="text-xs text-muted-foreground">
              Across {departmentData.length} departments
            </p>
          </CardContent>
        </Card>
      </div>
      
      {/* HR Management Tabs */}
      <Tabs defaultValue="departments" className="space-y-4">
        <TabsList>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="recruitment">Recruitment</TabsTrigger>
          <TabsTrigger value="reviews">Performance Reviews</TabsTrigger>
          <TabsTrigger value="development">Staff Development</TabsTrigger>
        </TabsList>
        
        <TabsContent value="departments" className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search departments..."
                className="pl-8 w-[300px]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </div>
          
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Department</TableHead>
                    <TableHead className="text-right">Employees</TableHead>
                    <TableHead className="text-right">Open Positions</TableHead>
                    <TableHead className="text-right">Turnover Rate</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDepartments.map((department, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{department.name}</TableCell>
                      <TableCell className="text-right">{department.employees}</TableCell>
                      <TableCell className="text-right">{department.openPositions}</TableCell>
                      <TableCell className="text-right">{department.turnover}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>View Staff List</DropdownMenuItem>
                            <DropdownMenuItem>Manage Positions</DropdownMenuItem>
                            <DropdownMenuItem>Department Reports</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Department Distribution</CardTitle>
                <CardDescription>Employee distribution across departments</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <div className="flex items-center justify-center h-full bg-muted rounded-md">
                  <BarChart3 className="h-8 w-8 text-muted-foreground" />
                  <span className="ml-2 text-sm text-muted-foreground">Department Distribution Chart</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Key HR Metrics</CardTitle>
                <CardDescription>Overall workforce performance indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Overall Turnover Rate</span>
                      <span className="text-sm font-medium">{staffStats.turnoverRate}</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div 
                        className="bg-amber-500 h-full rounded-full" 
                        style={{ width: parseFloat(staffStats.turnoverRate) * 10 + '%' }}
                      ></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Faculty to Admin Ratio</span>
                      <span className="text-sm font-medium">
                        {(staffStats.faculty / staffStats.administrative).toFixed(2)}:1
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div 
                        className="bg-blue-500 h-full rounded-full" 
                        style={{ width: ((staffStats.faculty / staffStats.administrative) * 100) / 3 + '%' }}
                      ></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Average Tenure</span>
                      <span className="text-sm font-medium">{staffStats.avgTenure}</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div 
                        className="bg-green-500 h-full rounded-full" 
                        style={{ width: parseFloat(staffStats.avgTenure) * 10 + '%' }}
                      ></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Position Fill Rate</span>
                      <span className="text-sm font-medium">84%</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-purple-500 h-full rounded-full" style={{ width: "84%" }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="recruitment" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Recent Hires</CardTitle>
                <CardDescription>Latest additions to our team</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentHires.map((hire, i) => (
                    <div key={i} className="border-b pb-3 last:border-0 last:pb-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{hire.name}</p>
                          <p className="text-sm text-muted-foreground">{hire.position}</p>
                          <div className="flex items-center mt-1">
                            <Badge variant="outline" className="text-xs">
                              {hire.department}
                            </Badge>
                            <span className="text-xs text-muted-foreground ml-2">{hire.institution}</span>
                          </div>
                        </div>
                        <div className="text-xs text-right text-muted-foreground">
                          {hire.date}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Hiring Pipeline</CardTitle>
                <CardDescription>Current recruitment status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Applications Received</span>
                      <span className="text-sm font-medium">312</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: "100%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Initial Screenings</span>
                      <span className="text-sm font-medium">187</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: "60%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Interviews Scheduled</span>
                      <span className="text-sm font-medium">94</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: "30%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Final Candidates</span>
                      <span className="text-sm font-medium">42</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: "13%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Offers Extended</span>
                      <span className="text-sm font-medium">28</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-green-500 h-full rounded-full" style={{ width: "9%" }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Critical Openings</CardTitle>
                <CardDescription>Priority positions to fill</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 border rounded-md">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium">Dean of Engineering</p>
                        <p className="text-xs text-muted-foreground">Northside University</p>
                      </div>
                      <Badge>High Priority</Badge>
                    </div>
                    <div className="mt-2">
                      <p className="text-xs text-muted-foreground">Open for 45 days • 18 applicants</p>
                    </div>
                  </div>
                  
                  <div className="p-3 border rounded-md">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium">IT Security Director</p>
                        <p className="text-xs text-muted-foreground">Corporate Office</p>
                      </div>
                      <Badge>High Priority</Badge>
                    </div>
                    <div className="mt-2">
                      <p className="text-xs text-muted-foreground">Open for 32 days • 14 applicants</p>
                    </div>
                  </div>
                  
                  <div className="p-3 border rounded-md">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium">Finance Director</p>
                        <p className="text-xs text-muted-foreground">Corporate Office</p>
                      </div>
                      <Badge variant="outline">Medium Priority</Badge>
                    </div>
                    <div className="mt-2">
                      <p className="text-xs text-muted-foreground">Open for 28 days • 23 applicants</p>
                    </div>
                  </div>
                  
                  <div className="p-3 border rounded-md">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium">Director of Student Affairs</p>
                        <p className="text-xs text-muted-foreground">Pacific Coast Academy</p>
                      </div>
                      <Badge variant="outline">Medium Priority</Badge>
                    </div>
                    <div className="mt-2">
                      <p className="text-xs text-muted-foreground">Open for 21 days • 16 applicants</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="reviews" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Review Cycles</CardTitle>
              <CardDescription>Upcoming and recent review processes</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Review Name</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Employees</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {upcomingReviews.map((review, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{review.name}</TableCell>
                      <TableCell>{review.department}</TableCell>
                      <TableCell>{review.dueDate}</TableCell>
                      <TableCell>{review.employees}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            review.status === "Pending" ? "default" : 
                            review.status === "Scheduled" ? "outline" : 
                            "secondary"
                          }
                        >
                          {review.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="outline">
                          <FileText className="mr-2 h-3 w-3" />
                          Manage
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Overall staff performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <div className="flex items-center justify-center h-full bg-muted rounded-md">
                  <BarChart3 className="h-8 w-8 text-muted-foreground" />
                  <span className="ml-2 text-sm text-muted-foreground">Staff Performance Distribution Chart</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Performance Tools</CardTitle>
                <CardDescription>Resources for performance management</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 border rounded-md">
                    <div className="flex items-center">
                      <FileText className="h-5 w-5 mr-2 text-blue-600" />
                      <div>
                        <p className="font-medium">Faculty Evaluation Templates</p>
                        <p className="text-xs text-muted-foreground">Standard evaluation forms for faculty performance assessment</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="mt-2">
                      Access Templates
                    </Button>
                  </div>
                  
                  <div className="p-3 border rounded-md">
                    <div className="flex items-center">
                      <Clipboard className="h-5 w-5 mr-2 text-green-600" />
                      <div>
                        <p className="font-medium">Performance Improvement Plans</p>
                        <p className="text-xs text-muted-foreground">Resources for creating and monitoring improvement plans</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="mt-2">
                      Access Tools
                    </Button>
                  </div>
                  
                  <div className="p-3 border rounded-md">
                    <div className="flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2 text-purple-600" />
                      <div>
                        <p className="font-medium">Performance Analytics</p>
                        <p className="text-xs text-muted-foreground">Analytics and reporting tools for performance data</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="mt-2">
                      Access Analytics
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="development" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Training Programs</CardTitle>
                <CardDescription>Available staff development initiatives</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 border rounded-md">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium">Leadership Development Program</p>
                        <p className="text-xs text-muted-foreground">For department heads and senior faculty</p>
                      </div>
                      <Badge variant="secondary">126 Enrolled</Badge>
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs">Completion Rate</span>
                        <span className="text-xs font-medium">73%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full bg-muted rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-full rounded-full" style={{ width: "73%" }}></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-3 border rounded-md">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium">Educational Technology Training</p>
                        <p className="text-xs text-muted-foreground">For teaching staff across all institutions</p>
                      </div>
                      <Badge variant="secondary">358 Enrolled</Badge>
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs">Completion Rate</span>
                        <span className="text-xs font-medium">82%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full bg-muted rounded-full overflow-hidden">
                        <div className="bg-green-500 h-full rounded-full" style={{ width: "82%" }}></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-3 border rounded-md">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium">Research Methodology Workshop</p>
                        <p className="text-xs text-muted-foreground">For research faculty and graduate advisors</p>
                      </div>
                      <Badge variant="secondary">94 Enrolled</Badge>
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs">Completion Rate</span>
                        <span className="text-xs font-medium">68%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full bg-muted rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full rounded-full" style={{ width: "68%" }}></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-3 border rounded-md">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium">DEI Training Initiative</p>
                        <p className="text-xs text-muted-foreground">For all staff members</p>
                      </div>
                      <Badge variant="secondary">1245 Enrolled</Badge>
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs">Completion Rate</span>
                        <span className="text-xs font-medium">91%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full bg-muted rounded-full overflow-hidden">
                        <div className="bg-purple-500 h-full rounded-full" style={{ width: "91%" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Career Development</CardTitle>
                <CardDescription>Staff advancement and career pathways</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 border rounded-md">
                    <div className="flex items-center">
                      <Award className="h-5 w-5 mr-2 text-amber-600" />
                      <div>
                        <p className="font-medium">Faculty Promotion Pathways</p>
                        <p className="text-xs text-muted-foreground">Guidelines and requirements for faculty advancement</p>
                      </div>
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs">
                        <span>Assistant: 843</span>
                        <span>Associate: 624</span>
                        <span>Full: 416</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full bg-muted rounded-full overflow-hidden flex">
                        <div className="bg-amber-500 h-full" style={{ width: "45%" }}></div>
                        <div className="bg-amber-700 h-full" style={{ width: "33%" }}></div>
                        <div className="bg-amber-900 h-full" style={{ width: "22%" }}></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-3 border rounded-md">
                    <div className="flex items-center">
                      <Clipboard className="h-5 w-5 mr-2 text-blue-600" />
                      <div>
                        <p className="font-medium">Administrative Career Ladders</p>
                        <p className="text-xs text-muted-foreground">Career progression paths for administrative staff</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="mt-2">
                      View Career Ladders
                    </Button>
                  </div>
                  
                  <div className="p-3 border rounded-md">
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 mr-2 text-green-600" />
                      <div>
                        <p className="font-medium">Professional Development Calendar</p>
                        <p className="text-xs text-muted-foreground">Upcoming workshops, seminars, and training events</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="mt-2">
                      View Calendar
                    </Button>
                  </div>
                  
                  <div className="p-3 border rounded-md">
                    <div className="flex items-center">
                      <Users className="h-5 w-5 mr-2 text-purple-600" />
                      <div>
                        <p className="font-medium">Mentorship Program</p>
                        <p className="text-xs text-muted-foreground">Connect with experienced mentors in your field</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="mt-2">
                      Join Program
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
