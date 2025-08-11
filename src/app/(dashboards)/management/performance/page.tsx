"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart3, 
  Download,
  LineChart, 
  TrendingUp, 
  TrendingDown,
  School,
  GraduationCap,
  Users,
  AwardIcon,
  Layers,
  AlertCircle,
  Star,
  ArrowUpRight
} from "lucide-react";

export default function PerformancePage() {
  const [timeframe, setTimeframe] = useState("annual");
  
  // Mock performance metrics data
  const performanceMetrics = {
    academic: {
      score: "92.4",
      change: "+3.2%",
      trend: "up"
    },
    retention: {
      score: "86.7%",
      change: "+2.4%",
      trend: "up"
    },
    graduation: {
      score: "78.2%",
      change: "+4.1%",
      trend: "up"
    },
    satisfaction: {
      score: "89.5%",
      change: "-1.2%",
      trend: "down"
    },
    employability: {
      score: "84.3%",
      change: "+5.7%",
      trend: "up"
    },
    research: {
      score: "76.8",
      change: "+8.3%",
      trend: "up"
    }
  };
  
  // Mock rankings data
  const rankings = [
    { name: "Northside University", score: 94.2, previousRank: 3, currentRank: 1, change: "+2" },
    { name: "Oakridge Learning Academy", score: 91.7, previousRank: 1, currentRank: 2, change: "-1" },
    { name: "Pacific Coast Academy", score: 90.3, previousRank: 2, currentRank: 3, change: "-1" },
    { name: "Eastpoint Community College", score: 87.9, previousRank: 4, currentRank: 4, change: "0" },
    { name: "Westview Technical College", score: 86.5, previousRank: 6, currentRank: 5, change: "+1" },
  ];
  
  // Mock issues data
  const performanceIssues = [
    { institution: "Summit Vocational Institute", metric: "Student Retention", value: "68.4%", threshold: "75%", severity: "high" },
    { institution: "Southern Institute of Technology", metric: "Graduate Employment", value: "72.1%", threshold: "80%", severity: "medium" },
    { institution: "Westview Technical College", metric: "Faculty-Student Ratio", value: "1:32", threshold: "1:25", severity: "medium" },
    { institution: "Oakridge Learning Academy", metric: "Research Publications", value: "142", threshold: "175", severity: "low" },
  ];

  return (
    <div className="flex flex-col space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold">Performance Management</h1>
          <p className="text-muted-foreground">
            Monitor and analyze performance metrics across all institutions
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="quarterly">Quarterly</SelectItem>
              <SelectItem value="annual">Annual</SelectItem>
              <SelectItem value="3year">3-Year Trend</SelectItem>
              <SelectItem value="5year">5-Year Trend</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
          <Button>View Details</Button>
        </div>
      </div>
      
      {/* Performance Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Academic Performance</CardTitle>
            <School className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{performanceMetrics.academic.score}</div>
            <div className="flex items-center pt-1">
              <span className={`text-xs ${performanceMetrics.academic.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                {performanceMetrics.academic.trend === "up" ? 
                  <TrendingUp className="mr-1 h-3 w-3 inline" /> : 
                  <TrendingDown className="mr-1 h-3 w-3 inline" />
                }
                {performanceMetrics.academic.change}
              </span>
              <span className="text-xs text-muted-foreground ml-1">from previous period</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Student Retention</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{performanceMetrics.retention.score}</div>
            <div className="flex items-center pt-1">
              <span className={`text-xs ${performanceMetrics.retention.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                {performanceMetrics.retention.trend === "up" ? 
                  <TrendingUp className="mr-1 h-3 w-3 inline" /> : 
                  <TrendingDown className="mr-1 h-3 w-3 inline" />
                }
                {performanceMetrics.retention.change}
              </span>
              <span className="text-xs text-muted-foreground ml-1">from previous period</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Graduation Rate</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{performanceMetrics.graduation.score}</div>
            <div className="flex items-center pt-1">
              <span className={`text-xs ${performanceMetrics.graduation.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                {performanceMetrics.graduation.trend === "up" ? 
                  <TrendingUp className="mr-1 h-3 w-3 inline" /> : 
                  <TrendingDown className="mr-1 h-3 w-3 inline" />
                }
                {performanceMetrics.graduation.change}
              </span>
              <span className="text-xs text-muted-foreground ml-1">from previous period</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Student Satisfaction</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{performanceMetrics.satisfaction.score}</div>
            <div className="flex items-center pt-1">
              <span className={`text-xs ${performanceMetrics.satisfaction.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                {performanceMetrics.satisfaction.trend === "up" ? 
                  <TrendingUp className="mr-1 h-3 w-3 inline" /> : 
                  <TrendingDown className="mr-1 h-3 w-3 inline" />
                }
                {performanceMetrics.satisfaction.change}
              </span>
              <span className="text-xs text-muted-foreground ml-1">from previous period</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Graduate Employability</CardTitle>
            <AwardIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{performanceMetrics.employability.score}</div>
            <div className="flex items-center pt-1">
              <span className={`text-xs ${performanceMetrics.employability.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                {performanceMetrics.employability.trend === "up" ? 
                  <TrendingUp className="mr-1 h-3 w-3 inline" /> : 
                  <TrendingDown className="mr-1 h-3 w-3 inline" />
                }
                {performanceMetrics.employability.change}
              </span>
              <span className="text-xs text-muted-foreground ml-1">from previous period</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Research Output</CardTitle>
            <Layers className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{performanceMetrics.research.score}</div>
            <div className="flex items-center pt-1">
              <span className={`text-xs ${performanceMetrics.research.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                {performanceMetrics.research.trend === "up" ? 
                  <TrendingUp className="mr-1 h-3 w-3 inline" /> : 
                  <TrendingDown className="mr-1 h-3 w-3 inline" />
                }
                {performanceMetrics.research.change}
              </span>
              <span className="text-xs text-muted-foreground ml-1">from previous period</span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Tabs for different performance views */}
      <Tabs defaultValue="trends" className="space-y-4">
        <TabsList>
          <TabsTrigger value="trends">Performance Trends</TabsTrigger>
          <TabsTrigger value="rankings">Institution Rankings</TabsTrigger>
          <TabsTrigger value="issues">Performance Issues</TabsTrigger>
        </TabsList>
        
        <TabsContent value="trends" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-6">
            {/* Academic Performance Trend */}
            <Card className="col-span-6 md:col-span-3">
              <CardHeader>
                <CardTitle>Academic Performance Trend</CardTitle>
                <CardDescription>Institution-wide academic metrics over time</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <div className="flex items-center justify-center h-full bg-muted rounded-md">
                  <LineChart className="h-8 w-8 text-muted-foreground" />
                  <span className="ml-2 text-sm text-muted-foreground">Academic Performance Trend Chart</span>
                </div>
              </CardContent>
            </Card>
            
            {/* Retention & Graduation */}
            <Card className="col-span-6 md:col-span-3">
              <CardHeader>
                <CardTitle>Retention & Graduation</CardTitle>
                <CardDescription>Student retention and graduation rate comparison</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <div className="flex items-center justify-center h-full bg-muted rounded-md">
                  <BarChart3 className="h-8 w-8 text-muted-foreground" />
                  <span className="ml-2 text-sm text-muted-foreground">Retention & Graduation Chart</span>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Institutional Comparison */}
          <Card>
            <CardHeader>
              <CardTitle>Institutional Performance Comparison</CardTitle>
              <CardDescription>Key performance indicators across all institutions</CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              <div className="flex items-center justify-center h-full bg-muted rounded-md">
                <BarChart3 className="h-8 w-8 text-muted-foreground" />
                <span className="ml-2 text-sm text-muted-foreground">Institutional Comparison Chart</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="rankings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Institution Rankings</CardTitle>
              <CardDescription>Comparative ranking of institutions based on overall performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {rankings.map((institution, index) => (
                  <div key={index} className="flex items-center">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full 
                      ${index === 0 ? 'bg-yellow-100 text-yellow-700' : 
                       index === 1 ? 'bg-gray-200 text-gray-700' : 
                       index === 2 ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                      {institution.currentRank}
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{institution.name}</p>
                          <div className="flex items-center">
                            <span className="text-sm text-muted-foreground mr-2">Overall Score: {institution.score}</span>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              institution.change.startsWith('+') ? 'bg-green-100 text-green-800' : 
                              institution.change === '0' ? 'bg-gray-100 text-gray-800' : 
                              'bg-red-100 text-red-800'
                            }`}>
                              {institution.change}
                            </span>
                          </div>
                        </div>
                        <div>
                          <Button variant="outline" size="sm">
                            View Details
                            <ArrowUpRight className="ml-1 h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                      <div className="mt-2 h-2 w-full bg-muted rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${
                          index === 0 ? 'bg-yellow-500' :
                          index === 1 ? 'bg-gray-500' :
                          index === 2 ? 'bg-amber-500' : 'bg-blue-500'
                        }`} style={{ width: `${institution.score}%` }}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Ranking Methodology</CardTitle>
              <CardDescription>How institutions are ranked in the system</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium">Academic Performance (30%)</h3>
                  <p className="text-sm text-muted-foreground">Based on student achievement, learning outcomes, and academic standards.</p>
                </div>
                <div>
                  <h3 className="font-medium">Student Success Metrics (25%)</h3>
                  <p className="text-sm text-muted-foreground">Includes retention, graduation rates, and post-graduation outcomes.</p>
                </div>
                <div>
                  <h3 className="font-medium">Faculty Quality (20%)</h3>
                  <p className="text-sm text-muted-foreground">Evaluation of faculty credentials, research output, and teaching effectiveness.</p>
                </div>
                <div>
                  <h3 className="font-medium">Resource Management (15%)</h3>
                  <p className="text-sm text-muted-foreground">Financial efficiency and appropriate resource allocation.</p>
                </div>
                <div>
                  <h3 className="font-medium">Student Satisfaction (10%)</h3>
                  <p className="text-sm text-muted-foreground">Based on surveys and feedback from current students and recent graduates.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="issues" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Issues</CardTitle>
              <CardDescription>Areas requiring attention across institutions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {performanceIssues.map((issue, index) => (
                  <div key={index} className="flex items-start border-l-4 px-4 py-3 rounded-r-md bg-muted/50
                    ${issue.severity === 'high' ? 'border-red-500' : 
                      issue.severity === 'medium' ? 'border-amber-500' : 
                      'border-blue-500'
                    }">
                    <div className="mr-4">
                      <div className={`p-2 rounded-full 
                        ${issue.severity === 'high' ? 'bg-red-100 text-red-700' : 
                          issue.severity === 'medium' ? 'bg-amber-100 text-amber-700' : 
                          'bg-blue-100 text-blue-700'
                        }`}>
                        <AlertCircle className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium">{issue.institution}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full 
                          ${issue.severity === 'high' ? 'bg-red-100 text-red-800' : 
                            issue.severity === 'medium' ? 'bg-amber-100 text-amber-800' : 
                            'bg-blue-100 text-blue-800'
                          }`}>
                          {issue.severity.charAt(0).toUpperCase() + issue.severity.slice(1)} Priority
                        </span>
                      </div>
                      <p className="text-sm">
                        <span className="font-medium">{issue.metric}:</span> 
                        <span className="text-red-600 ml-1">{issue.value}</span> 
                        <span className="text-muted-foreground ml-1">(Threshold: {issue.threshold})</span>
                      </p>
                      <div className="flex space-x-2 mt-2">
                        <Button size="sm" variant={issue.severity === 'high' ? 'default' : 'outline'}>
                          Action Plan
                        </Button>
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Performance Improvement Initiatives</CardTitle>
              <CardDescription>Active programs to address performance issues</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 rounded-md border">
                  <h3 className="font-medium">Student Retention Enhancement Program</h3>
                  <p className="text-sm text-muted-foreground mt-1">Comprehensive initiative to improve student retention through early intervention, academic support, and engagement strategies.</p>
                  <div className="mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Implementation Progress</span>
                      <span className="text-sm font-medium">65%</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-green-500 h-full rounded-full" style={{ width: "65%" }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 rounded-md border">
                  <h3 className="font-medium">Graduate Employability Framework</h3>
                  <p className="text-sm text-muted-foreground mt-1">Strategic partnership with industry leaders to enhance curriculum alignment with workforce needs and improve job placement rates.</p>
                  <div className="mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Implementation Progress</span>
                      <span className="text-sm font-medium">42%</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: "42%" }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 rounded-md border">
                  <h3 className="font-medium">Faculty Development Program</h3>
                  <p className="text-sm text-muted-foreground mt-1">Comprehensive training and development program to enhance teaching effectiveness and research capabilities.</p>
                  <div className="mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Implementation Progress</span>
                      <span className="text-sm font-medium">78%</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-purple-500 h-full rounded-full" style={{ width: "78%" }}></div>
                    </div>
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
