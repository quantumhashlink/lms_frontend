"use client"

import { useState } from "react"
import { Calendar, Download, Filter, LineChart, BarChart3, PieChart, Share2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

// Mock data for academic performance
const performanceData = [
  { subject: "Mathematics", average: 82, previousAvg: 79, trend: "up" },
  { subject: "Science", average: 78, previousAvg: 80, trend: "down" },
  { subject: "English", average: 85, previousAvg: 83, trend: "up" },
  { subject: "Social Studies", average: 76, previousAvg: 75, trend: "up" },
  { subject: "Arts", average: 90, previousAvg: 88, trend: "up" },
  { subject: "Physical Education", average: 88, previousAvg: 87, trend: "up" },
]

// Mock data for grade distribution
const gradeDistribution = [
  { grade: "A", percentage: 24 },
  { grade: "B", percentage: 38 },
  { grade: "C", percentage: 27 },
  { grade: "D", percentage: 8 },
  { grade: "F", percentage: 3 },
]

// Mock data for attendance
const attendanceData = [
  { grade: "9th", attendance: 94 },
  { grade: "10th", attendance: 92 },
  { grade: "11th", attendance: 89 },
  { grade: "12th", attendance: 91 },
]

// Mock data for academic periods
const academicPeriods = ["Current Semester", "Previous Semester", "Last Year", "All Time"]

export default function AnalyticsPage() {
  const [period, setPeriod] = useState("Current Semester")

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Academic Analytics</h1>
        <div className="flex items-center gap-2">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Period" />
            </SelectTrigger>
            <SelectContent>
              {academicPeriods.map((p) => (
                <SelectItem key={p} value={p}>
                  {p}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Average GPA</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-bold">3.42</div>
              <div className="text-sm text-green-500 flex items-center">
                +0.12
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 ml-1"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 7a1 1 0 10-2 0v4.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L12 11.586V7z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Compared to 3.30 from previous {period.toLowerCase()}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pass Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-bold">94.3%</div>
              <div className="text-sm text-green-500 flex items-center">
                +1.7%
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 ml-1"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 7a1 1 0 10-2 0v4.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L12 11.586V7z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Compared to 92.6% from previous {period.toLowerCase()}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-bold">91.5%</div>
              <div className="text-sm text-red-500 flex items-center">
                -0.8%
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 ml-1 transform rotate-180"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 7a1 1 0 10-2 0v4.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L12 11.586V7z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Compared to 92.3% from previous {period.toLowerCase()}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="performance" className="space-y-6">
        <div className="flex justify-between items-center">
          <TabsList>
            <TabsTrigger value="performance">Subject Performance</TabsTrigger>
            <TabsTrigger value="distribution">Grade Distribution</TabsTrigger>
            <TabsTrigger value="attendance">Attendance Trends</TabsTrigger>
            <TabsTrigger value="improvement">Areas for Improvement</TabsTrigger>
          </TabsList>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Calendar className="mr-2 h-4 w-4" />
              Date Range
            </Button>
            <Button variant="ghost" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Filters
            </Button>
          </div>
        </div>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Academic Performance by Subject</CardTitle>
              <CardDescription>
                Average scores across all grades during {period.toLowerCase()}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center bg-muted/20 rounded-md">
                <div className="flex flex-col items-center gap-2 text-center">
                  <BarChart3 className="h-10 w-10 text-muted-foreground" />
                  <div className="text-sm text-muted-foreground">
                    Bar chart visualization would appear here
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Showing subject performance across all grades
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject</TableHead>
                      <TableHead>Current Average</TableHead>
                      <TableHead>Previous Average</TableHead>
                      <TableHead className="text-right">Trend</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {performanceData.map((subject) => (
                      <TableRow key={subject.subject}>
                        <TableCell className="font-medium">{subject.subject}</TableCell>
                        <TableCell>{subject.average}%</TableCell>
                        <TableCell>{subject.previousAvg}%</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={subject.trend === "up" ? "outline" : "secondary"}>
                            {subject.trend === "up" ? `+${subject.average - subject.previousAvg}%` : `-${subject.previousAvg - subject.average}%`}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="distribution" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Grade Distribution Analysis</CardTitle>
              <CardDescription>
                Percentage breakdown of grades across all subjects
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="h-[300px] flex items-center justify-center bg-muted/20 rounded-md">
                <div className="flex flex-col items-center gap-2 text-center">
                  <PieChart className="h-10 w-10 text-muted-foreground" />
                  <div className="text-sm text-muted-foreground">
                    Pie chart visualization would appear here
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Showing grade distribution across all courses
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-5 gap-4">
                {gradeDistribution.map((item) => (
                  <Card key={item.grade} className="text-center">
                    <CardHeader className="py-3">
                      <CardTitle className="text-lg">{item.grade}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{item.percentage}%</div>
                      <div className="text-xs text-muted-foreground">of students</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="pt-4">
                <div className="text-sm font-medium mb-3">Distribution by Grade Level</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">9th Grade</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold">3.45</div>
                        <div className="text-sm text-green-500">+0.15</div>
                      </div>
                      <div className="text-xs text-muted-foreground">Average GPA</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">10th Grade</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold">3.38</div>
                        <div className="text-sm text-green-500">+0.08</div>
                      </div>
                      <div className="text-xs text-muted-foreground">Average GPA</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">11th Grade</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold">3.40</div>
                        <div className="text-sm text-green-500">+0.12</div>
                      </div>
                      <div className="text-xs text-muted-foreground">Average GPA</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">12th Grade</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold">3.51</div>
                        <div className="text-sm text-green-500">+0.09</div>
                      </div>
                      <div className="text-xs text-muted-foreground">Average GPA</div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Analysis</CardTitle>
              <CardDescription>
                Attendance rates and trends across grade levels
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="h-[300px] flex items-center justify-center bg-muted/20 rounded-md">
                <div className="flex flex-col items-center gap-2 text-center">
                  <LineChart className="h-10 w-10 text-muted-foreground" />
                  <div className="text-sm text-muted-foreground">
                    Line chart visualization would appear here
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Showing attendance trends over the {period.toLowerCase()}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {attendanceData.map((item) => (
                  <Card key={item.grade}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">{item.grade} Grade</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{item.attendance}%</div>
                      <div className="text-xs text-muted-foreground">Attendance Rate</div>
                      <div className="mt-2 w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${item.attendance}%` }}
                        ></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="pt-4 space-y-4">
                <div className="flex justify-between items-center">
                  <div className="text-sm font-medium">Absence Reasons</div>
                  <Button variant="ghost" size="sm">
                    <Share2 className="mr-2 h-4 w-4" />
                    Share Report
                  </Button>
                </div>
                
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Reason</TableHead>
                      <TableHead>Count</TableHead>
                      <TableHead>Percentage</TableHead>
                      <TableHead className="text-right">Trend</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">Illness</TableCell>
                      <TableCell>243</TableCell>
                      <TableCell>56%</TableCell>
                      <TableCell className="text-right">
                        <Badge>+4%</Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Family Emergency</TableCell>
                      <TableCell>87</TableCell>
                      <TableCell>20%</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="secondary">-2%</Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Appointments</TableCell>
                      <TableCell>65</TableCell>
                      <TableCell>15%</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline">0%</Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Other</TableCell>
                      <TableCell>39</TableCell>
                      <TableCell>9%</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="secondary">-2%</Badge>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="improvement" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Areas for Improvement</CardTitle>
              <CardDescription>
                Insights and recommendations based on academic data
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-amber-200 dark:border-amber-800">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 0 20 20" 
                        fill="currentColor" 
                        className="w-5 h-5 mr-2 text-amber-500"
                      >
                        <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                      </svg>
                      Math Performance in 11th Grade
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm">
                      Average math scores in 11th grade have decreased by 5% compared to the previous semester.
                    </div>
                    <div className="mt-2 text-sm font-medium">Recommendation:</div>
                    <div className="text-sm">
                      Consider implementing additional math support sessions for 11th grade students, particularly focusing on algebra and calculus topics.
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-amber-200 dark:border-amber-800">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 0 20 20" 
                        fill="currentColor" 
                        className="w-5 h-5 mr-2 text-amber-500"
                      >
                        <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                      </svg>
                      Attendance in 10th Grade
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm">
                      10th grade attendance has fallen to 92%, below the school target of 95%.
                    </div>
                    <div className="mt-2 text-sm font-medium">Recommendation:</div>
                    <div className="text-sm">
                      Implement an attendance incentive program and follow up individually with students who have missed more than 3 days.
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-green-200 dark:border-green-900">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 0 20 20" 
                        fill="currentColor" 
                        className="w-5 h-5 mr-2 text-green-500"
                      >
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                      </svg>
                      Positive Trend in Science Classes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm">
                      Science scores have improved by 4% across all grades after implementing the new lab curriculum.
                    </div>
                    <div className="mt-2 text-sm font-medium">Recommendation:</div>
                    <div className="text-sm">
                      Continue the hands-on lab approach and consider applying similar experiential learning techniques to other subjects.
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-amber-200 dark:border-amber-800">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 0 20 20" 
                        fill="currentColor" 
                        className="w-5 h-5 mr-2 text-amber-500"
                      >
                        <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                      </svg>
                      Gender Gap in STEM Subjects
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm">
                      Analysis shows a 12% performance gap between male and female students in advanced STEM courses.
                    </div>
                    <div className="mt-2 text-sm font-medium">Recommendation:</div>
                    <div className="text-sm">
                      Implement targeted mentoring programs and consider bringing in female STEM professionals as guest speakers to inspire students.
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <Button className="w-full">
                Generate Comprehensive Improvement Report
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
