"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarIcon, Download, LineChart, BarChart, PieChart } from "lucide-react";
import EnrollmentNavigation from "../components/enrollment-navigation";

export default function ReportsPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Enrollment Reports</h1>
          <p className="text-gray-500 mt-1">Analyze enrollment data and generate reports</p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center gap-2">
          <Button variant="outline" size="sm">
            <CalendarIcon className="mr-2 h-4 w-4" /> Date Range
          </Button>
          <Button variant="default" size="sm">
            <Download className="mr-2 h-4 w-4" /> Export Reports
          </Button>
        </div>
      </div>

      <EnrollmentNavigation />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Enrollments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3,032</div>
            <p className="text-xs text-green-500 flex items-center mt-1">
              +4.8% from last year
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Student-Teacher Ratio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15:1</div>
            <p className="text-xs text-green-500 flex items-center mt-1">
              Improved from 18:1 last year
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Retention Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87.5%</div>
            <p className="text-xs text-green-500 flex items-center mt-1">
              +2.3% from last year
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Report Filters</h2>
        </div>
        <div className="flex flex-wrap gap-4">
          <div className="w-full md:w-auto">
            <Select>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Report Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="enrollment-trends">Enrollment Trends</SelectItem>
                <SelectItem value="demographics">Demographics</SelectItem>
                <SelectItem value="retention">Retention Analysis</SelectItem>
                <SelectItem value="attendance">Attendance Statistics</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-full md:w-auto">
            <Select>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Time Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current-month">Current Month</SelectItem>
                <SelectItem value="last-quarter">Last Quarter</SelectItem>
                <SelectItem value="current-year">Current Year</SelectItem>
                <SelectItem value="last-year">Last Year</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-full md:w-auto">
            <Select>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="cs">Computer Science</SelectItem>
                <SelectItem value="math">Mathematics</SelectItem>
                <SelectItem value="physics">Physics</SelectItem>
                <SelectItem value="literature">Literature</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="w-full md:w-auto">Generate Report</Button>
        </div>
      </div>

      <Tabs defaultValue="trends" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="trends">Enrollment Trends</TabsTrigger>
          <TabsTrigger value="demographics">Demographics</TabsTrigger>
          <TabsTrigger value="programs">Programs</TabsTrigger>
          <TabsTrigger value="retention">Retention</TabsTrigger>
        </TabsList>
        
        <TabsContent value="trends">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Enrollment Trends</CardTitle>
                  <CardDescription>
                    Monthly enrollment trends over the last academic year
                  </CardDescription>
                </div>
                <LineChart className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] bg-gray-100 flex items-center justify-center rounded-md">
                <p className="text-gray-500">Interactive enrollment trend chart will be displayed here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="demographics">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Student Demographics</CardTitle>
                  <CardDescription>
                    Distribution of students by age, gender, location, and other factors
                  </CardDescription>
                </div>
                <PieChart className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="h-[250px] bg-gray-100 flex items-center justify-center rounded-md">
                  <p className="text-gray-500">Age distribution chart</p>
                </div>
                <div className="h-[250px] bg-gray-100 flex items-center justify-center rounded-md">
                  <p className="text-gray-500">Gender distribution chart</p>
                </div>
                <div className="h-[250px] bg-gray-100 flex items-center justify-center rounded-md">
                  <p className="text-gray-500">Geographic distribution chart</p>
                </div>
                <div className="h-[250px] bg-gray-100 flex items-center justify-center rounded-md">
                  <p className="text-gray-500">Education background chart</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="programs">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Program Enrollment</CardTitle>
                  <CardDescription>
                    Enrollment statistics by program and department
                  </CardDescription>
                </div>
                <BarChart className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] bg-gray-100 flex items-center justify-center rounded-md">
                <p className="text-gray-500">Program enrollment comparison chart will be displayed here</p>
              </div>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Most Popular Programs</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span>Computer Science</span>
                      <span className="font-medium">487 students</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Business Administration</span>
                      <span className="font-medium">412 students</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Electrical Engineering</span>
                      <span className="font-medium">356 students</span>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Fastest Growing Programs</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span>Data Science</span>
                      <span className="font-medium">+24.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cybersecurity</span>
                      <span className="font-medium">+18.7%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Environmental Science</span>
                      <span className="font-medium">+15.2%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="retention">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Retention Analysis</CardTitle>
                  <CardDescription>
                    Student retention rates and analysis
                  </CardDescription>
                </div>
                <LineChart className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] bg-gray-100 flex items-center justify-center rounded-md">
                <p className="text-gray-500">Retention trend chart will be displayed here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
