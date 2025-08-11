"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Download,
  Filter,
  FileText,
  BarChart3,
  PieChart,
  Calendar,
  Clock,
  ArrowUpRight,
  RefreshCw,
  Star,
  Bookmark,
  ChevronRight,
  History
} from "lucide-react";

export default function ReportsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [reportTimeframe, setReportTimeframe] = useState("academic-year");
  
  // Mock data for recent reports
  const recentReports = [
    { id: "REP-7845", title: "Annual Academic Performance Report", category: "Academic", date: "Jul 18, 2025", status: "Completed" },
    { id: "REP-7844", title: "Financial Summary Q2 2025", category: "Financial", date: "Jul 15, 2025", status: "Completed" },
    { id: "REP-7843", title: "Student Enrollment Trends", category: "Enrollment", date: "Jul 12, 2025", status: "Completed" },
    { id: "REP-7842", title: "Faculty Performance Review Summary", category: "HR", date: "Jul 10, 2025", status: "In Progress" },
    { id: "REP-7841", title: "Institutional Growth Projections", category: "Strategic", date: "Jul 08, 2025", status: "In Progress" },
    { id: "REP-7840", title: "Technology Infrastructure Assessment", category: "Infrastructure", date: "Jul 05, 2025", status: "Draft" }
  ];
  
  // Mock data for saved report templates
  const reportTemplates = [
    { id: "TPL-421", title: "Institutional Performance Dashboard", category: "Performance", popularity: "High", lastUsed: "Yesterday" },
    { id: "TPL-418", title: "Financial Health Indicators", category: "Financial", popularity: "High", lastUsed: "3 days ago" },
    { id: "TPL-412", title: "Student Success Metrics", category: "Academic", popularity: "Medium", lastUsed: "Last week" },
    { id: "TPL-407", title: "Enrollment Analysis", category: "Enrollment", popularity: "High", lastUsed: "Last week" },
    { id: "TPL-398", title: "Faculty Workload Assessment", category: "HR", popularity: "Medium", lastUsed: "2 weeks ago" },
    { id: "TPL-385", title: "Strategic Initiative Progress", category: "Strategic", popularity: "Low", lastUsed: "Last month" },
  ];
  
  // Mock data for scheduled reports
  const scheduledReports = [
    { id: "SCH-142", title: "Executive Dashboard Update", frequency: "Daily", nextRun: "Tomorrow, 8:00 AM", recipients: 12 },
    { id: "SCH-139", title: "Enrollment Status Report", frequency: "Weekly", nextRun: "Monday, 9:00 AM", recipients: 8 },
    { id: "SCH-135", title: "Financial Performance Summary", frequency: "Monthly", nextRun: "Aug 1, 8:00 AM", recipients: 15 },
    { id: "SCH-128", title: "Student Satisfaction Analysis", frequency: "Quarterly", nextRun: "Oct 1, 10:00 AM", recipients: 24 },
  ];
  
  const filteredReports = recentReports.filter(report =>
    report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold">Reports & Analytics</h1>
          <p className="text-muted-foreground">
            Generate and manage comprehensive reports across all institutions
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <History className="mr-2 h-4 w-4" />
            Report History
          </Button>
          <Button>
            <FileText className="mr-2 h-4 w-4" />
            Create New Report
          </Button>
        </div>
      </div>
      
      {/* Report Category Quick Access */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
        <Card className="col-span-1">
          <CardHeader className="p-3 pb-0 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium">Academic</CardTitle>
            <BarChart3 className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent className="p-3">
            <p className="text-xs text-muted-foreground">Performance metrics</p>
          </CardContent>
          <CardFooter className="p-3 pt-0">
            <Button variant="ghost" size="sm" className="w-full justify-start p-0 h-auto">
              <ChevronRight className="h-3 w-3" />
              <span className="text-xs ml-1">View Reports</span>
            </Button>
          </CardFooter>
        </Card>
        
        <Card className="col-span-1">
          <CardHeader className="p-3 pb-0 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium">Financial</CardTitle>
            <PieChart className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent className="p-3">
            <p className="text-xs text-muted-foreground">Financial analysis</p>
          </CardContent>
          <CardFooter className="p-3 pt-0">
            <Button variant="ghost" size="sm" className="w-full justify-start p-0 h-auto">
              <ChevronRight className="h-3 w-3" />
              <span className="text-xs ml-1">View Reports</span>
            </Button>
          </CardFooter>
        </Card>
        
        <Card className="col-span-1">
          <CardHeader className="p-3 pb-0 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium">Enrollment</CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent className="p-3">
            <p className="text-xs text-muted-foreground">Student statistics</p>
          </CardContent>
          <CardFooter className="p-3 pt-0">
            <Button variant="ghost" size="sm" className="w-full justify-start p-0 h-auto">
              <ChevronRight className="h-3 w-3" />
              <span className="text-xs ml-1">View Reports</span>
            </Button>
          </CardFooter>
        </Card>
        
        <Card className="col-span-1">
          <CardHeader className="p-3 pb-0 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium">HR</CardTitle>
            <BarChart3 className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent className="p-3">
            <p className="text-xs text-muted-foreground">Staff & faculty</p>
          </CardContent>
          <CardFooter className="p-3 pt-0">
            <Button variant="ghost" size="sm" className="w-full justify-start p-0 h-auto">
              <ChevronRight className="h-3 w-3" />
              <span className="text-xs ml-1">View Reports</span>
            </Button>
          </CardFooter>
        </Card>
        
        <Card className="col-span-1">
          <CardHeader className="p-3 pb-0 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium">Strategic</CardTitle>
            <BarChart3 className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent className="p-3">
            <p className="text-xs text-muted-foreground">Planning metrics</p>
          </CardContent>
          <CardFooter className="p-3 pt-0">
            <Button variant="ghost" size="sm" className="w-full justify-start p-0 h-auto">
              <ChevronRight className="h-3 w-3" />
              <span className="text-xs ml-1">View Reports</span>
            </Button>
          </CardFooter>
        </Card>
        
        <Card className="col-span-1">
          <CardHeader className="p-3 pb-0 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium">Compliance</CardTitle>
            <BarChart3 className="h-4 w-4 text-cyan-500" />
          </CardHeader>
          <CardContent className="p-3">
            <p className="text-xs text-muted-foreground">Regulatory reports</p>
          </CardContent>
          <CardFooter className="p-3 pt-0">
            <Button variant="ghost" size="sm" className="w-full justify-start p-0 h-auto">
              <ChevronRight className="h-3 w-3" />
              <span className="text-xs ml-1">View Reports</span>
            </Button>
          </CardFooter>
        </Card>
        
        <Card className="col-span-1">
          <CardHeader className="p-3 pb-0 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium">Custom</CardTitle>
            <BarChart3 className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent className="p-3">
            <p className="text-xs text-muted-foreground">Custom reports</p>
          </CardContent>
          <CardFooter className="p-3 pt-0">
            <Button variant="ghost" size="sm" className="w-full justify-start p-0 h-auto">
              <ChevronRight className="h-3 w-3" />
              <span className="text-xs ml-1">View Reports</span>
            </Button>
          </CardFooter>
        </Card>
      </div>
      
      {/* Report Management Tabs */}
      <Tabs defaultValue="recent" className="space-y-4">
        <TabsList>
          <TabsTrigger value="recent">Recent Reports</TabsTrigger>
          <TabsTrigger value="templates">Report Templates</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
          <TabsTrigger value="builder">Report Builder</TabsTrigger>
        </TabsList>
        
        <TabsContent value="recent" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search reports..."
                className="pl-8 w-[300px]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
              <Select value={reportTimeframe} onValueChange={setReportTimeframe}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select Timeframe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="past-week">Past Week</SelectItem>
                  <SelectItem value="past-month">Past Month</SelectItem>
                  <SelectItem value="past-quarter">Past Quarter</SelectItem>
                  <SelectItem value="academic-year">Academic Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <Card>
            <CardContent className="p-6">
              {filteredReports.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-muted-foreground">No reports matching your search criteria.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredReports.map((report) => (
                    <div key={report.id} className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0">
                      <div className="flex items-start">
                        <div className="mr-4 rounded-md p-2 bg-muted">
                          <FileText className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <div className="flex items-center">
                            <h3 className="font-medium">{report.title}</h3>
                            <Badge className="ml-2" variant={
                              report.status === "Completed" ? "default" : 
                              report.status === "In Progress" ? "outline" : "secondary"
                            }>
                              {report.status}
                            </Badge>
                          </div>
                          <div className="flex items-center mt-1 text-sm text-muted-foreground">
                            <span className="mr-3">{report.id}</span>
                            <Badge variant="outline" className="mr-3">{report.category}</Badge>
                            <span className="flex items-center">
                              <Calendar className="mr-1 h-3 w-3" />
                              {report.date}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        {report.status === "Completed" && (
                          <Button size="sm" variant="outline">
                            <Download className="mr-1.5 h-3.5 w-3.5" />
                            Download
                          </Button>
                        )}
                        <Button size="sm">
                          View
                          <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="templates" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search templates..."
                className="pl-8 w-[300px]"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
              <Button variant="outline">
                <Bookmark className="mr-2 h-4 w-4" />
                Save Current as Template
              </Button>
            </div>
          </div>
          
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {reportTemplates.map((template) => (
                  <div key={template.id} className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0">
                    <div className="flex items-start">
                      <div className="mr-4 rounded-md p-2 bg-muted">
                        <Bookmark className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{template.title}</h3>
                        <div className="flex items-center mt-1 text-sm text-muted-foreground">
                          <span className="mr-3">{template.id}</span>
                          <Badge variant="outline" className="mr-3">{template.category}</Badge>
                          <div className="flex items-center mr-3">
                            <Star className="mr-1 h-3 w-3 text-amber-500" />
                            <span>{template.popularity} usage</span>
                          </div>
                          <span className="flex items-center">
                            <History className="mr-1 h-3 w-3" />
                            {template.lastUsed}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        Edit Template
                      </Button>
                      <Button size="sm">
                        Generate Report
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="scheduled" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-medium">Scheduled Report Deliveries</h2>
            <Button>
              <Clock className="mr-2 h-4 w-4" />
              Schedule New Report
            </Button>
          </div>
          
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {scheduledReports.map((scheduled) => (
                  <div key={scheduled.id} className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0">
                    <div className="flex items-start">
                      <div className="mr-4 rounded-md p-2 bg-muted">
                        <Calendar className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{scheduled.title}</h3>
                        <div className="flex items-center mt-1 text-sm text-muted-foreground">
                          <span className="mr-3">{scheduled.id}</span>
                          <Badge variant="outline" className="mr-3">{scheduled.frequency}</Badge>
                          <div className="flex items-center mr-3">
                            <Clock className="mr-1 h-3 w-3" />
                            <span>Next: {scheduled.nextRun}</span>
                          </div>
                          <span>{scheduled.recipients} recipients</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                        Run Now
                      </Button>
                      <Button size="sm">
                        Edit Schedule
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="builder" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Custom Report Builder</CardTitle>
              <CardDescription>Create custom reports with selected metrics and visualizations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-medium mb-2">Report Details</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm" htmlFor="report-title">Report Title</label>
                        <Input id="report-title" placeholder="Enter report title" />
                      </div>
                      <div>
                        <label className="text-sm" htmlFor="report-description">Description (Optional)</label>
                        <Input id="report-description" placeholder="Enter description" />
                      </div>
                      <div>
                        <label className="text-sm mb-1 block">Report Category</label>
                        <Select defaultValue="academic">
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="academic">Academic</SelectItem>
                            <SelectItem value="financial">Financial</SelectItem>
                            <SelectItem value="enrollment">Enrollment</SelectItem>
                            <SelectItem value="hr">Human Resources</SelectItem>
                            <SelectItem value="strategic">Strategic</SelectItem>
                            <SelectItem value="compliance">Compliance</SelectItem>
                            <SelectItem value="custom">Custom</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium mb-2">Data Sources</h3>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="academic-data" />
                        <label htmlFor="academic-data" className="text-sm">Academic Performance Data</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="enrollment-data" />
                        <label htmlFor="enrollment-data" className="text-sm">Enrollment Statistics</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="financial-data" />
                        <label htmlFor="financial-data" className="text-sm">Financial Data</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="hr-data" />
                        <label htmlFor="hr-data" className="text-sm">HR & Staff Data</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="student-data" />
                        <label htmlFor="student-data" className="text-sm">Student Demographics</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="survey-data" />
                        <label htmlFor="survey-data" className="text-sm">Survey Results</label>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium mb-2">Time Period</h3>
                  <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
                    <Select defaultValue="academic-year">
                      <SelectTrigger>
                        <SelectValue placeholder="Select time period" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="academic-year">Academic Year</SelectItem>
                        <SelectItem value="fiscal-year">Fiscal Year</SelectItem>
                        <SelectItem value="calendar-year">Calendar Year</SelectItem>
                        <SelectItem value="semester">Semester</SelectItem>
                        <SelectItem value="quarter">Quarter</SelectItem>
                        <SelectItem value="custom">Custom Range</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select defaultValue="2024-2025">
                      <SelectTrigger>
                        <SelectValue placeholder="Select year" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2024-2025">2024-2025</SelectItem>
                        <SelectItem value="2023-2024">2023-2024</SelectItem>
                        <SelectItem value="2022-2023">2022-2023</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select defaultValue="all-institutions">
                      <SelectTrigger>
                        <SelectValue placeholder="Select institution" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-institutions">All Institutions</SelectItem>
                        <SelectItem value="northside-university">Northside University</SelectItem>
                        <SelectItem value="oakridge-academy">Oakridge Learning Academy</SelectItem>
                        <SelectItem value="westview-college">Westview Technical College</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t">
                  <Button variant="outline">Save as Draft</Button>
                  <div className="flex space-x-2">
                    <Button variant="outline">Preview Report</Button>
                    <Button>Generate Report</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
