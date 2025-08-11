"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  PieChart,
  LineChart,
  Target,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowUpRight,
  BarChart3,
  Compass
} from "lucide-react";

export default function StrategicPlanningPage() {
  const [planPeriod, setPlanPeriod] = useState("2023-2028");
  
  // Mock data for strategic goals
  const strategicGoals = [
    { id: "SG-1", title: "Academic Excellence", status: "On Track", completion: 68, trend: "up" },
    { id: "SG-2", title: "Enrollment Growth", status: "At Risk", completion: 42, trend: "down" },
    { id: "SG-3", title: "Financial Sustainability", status: "On Track", completion: 75, trend: "up" },
    { id: "SG-4", title: "Campus Development", status: "Delayed", completion: 35, trend: "down" },
    { id: "SG-5", title: "Community Engagement", status: "On Track", completion: 64, trend: "up" },
    { id: "SG-6", title: "Research Enhancement", status: "On Track", completion: 58, trend: "up" },
  ];
  
  // Mock data for key initiatives
  const keyInitiatives = [
    { 
      id: "KI-12", 
      title: "Curriculum Modernization", 
      lead: "Dr. Sarah Chen",
      startDate: "Jan 2023",
      endDate: "Dec 2025",
      status: "In Progress",
      completion: 62,
      lastUpdate: "Jul 15, 2025"
    },
    { 
      id: "KI-14", 
      title: "Digital Transformation", 
      lead: "Michael Rodriguez",
      startDate: "Mar 2023",
      endDate: "Mar 2026",
      status: "In Progress",
      completion: 45,
      lastUpdate: "Jul 12, 2025"
    },
    { 
      id: "KI-15", 
      title: "Global Partnerships", 
      lead: "Dr. James Wilson",
      startDate: "Jun 2023",
      endDate: "Jun 2027",
      status: "In Progress",
      completion: 38,
      lastUpdate: "Jul 08, 2025"
    },
    { 
      id: "KI-17", 
      title: "Campus Expansion Project", 
      lead: "Emily Thompson",
      startDate: "Sep 2023",
      endDate: "Aug 2026",
      status: "Delayed",
      completion: 22,
      lastUpdate: "Jul 05, 2025"
    },
    { 
      id: "KI-18", 
      title: "Research Innovation Hub", 
      lead: "Dr. Robert Patel",
      startDate: "Nov 2023",
      endDate: "Oct 2025",
      status: "On Track",
      completion: 68,
      lastUpdate: "Jul 18, 2025"
    },
  ];
  
  // Mock data for upcoming milestones
  const upcomingMilestones = [
    { id: "MS-42", initiative: "Curriculum Modernization", title: "Phase 2 Implementation", dueDate: "Aug 15, 2025", status: "Pending" },
    { id: "MS-46", initiative: "Digital Transformation", title: "Learning Platform Launch", dueDate: "Aug 30, 2025", status: "At Risk" },
    { id: "MS-47", initiative: "Global Partnerships", title: "Partnership Agreement Signing", dueDate: "Sep 12, 2025", status: "On Track" },
    { id: "MS-49", initiative: "Campus Expansion Project", title: "Architectural Plans Approval", dueDate: "Sep 20, 2025", status: "Delayed" },
    { id: "MS-51", initiative: "Research Innovation Hub", title: "Equipment Installation", dueDate: "Aug 05, 2025", status: "On Track" },
  ];

  return (
    <div className="flex flex-col space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold">Strategic Planning</h1>
          <p className="text-muted-foreground">
            Monitor and manage strategic plans across all institutions
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={planPeriod} onValueChange={setPlanPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Plan Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2023-2028">Strategic Plan 2023-2028</SelectItem>
              <SelectItem value="2018-2023">Strategic Plan 2018-2023</SelectItem>
              <SelectItem value="2013-2018">Strategic Plan 2013-2018</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>
            <Compass className="mr-2 h-4 w-4" />
            Plan Dashboard
          </Button>
        </div>
      </div>
      
      {/* Strategic Plan Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Strategic Plan 2023-2028</CardTitle>
          <CardDescription>"Transforming Education for Tomorrow's Leaders"</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Plan Period</div>
              <div className="flex items-center">
                <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>2023 - 2028 (Year 3 of 5)</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Overall Progress</div>
              <div className="flex items-center">
                <div className="w-full mr-4">
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div className="bg-blue-500 h-full rounded-full" style={{ width: "57%" }}></div>
                  </div>
                </div>
                <span>57%</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Goals Status</div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <Badge className="mr-1 bg-green-500">4</Badge>
                  <span className="text-sm">On Track</span>
                </div>
                <div className="flex items-center">
                  <Badge className="mr-1 bg-amber-500">1</Badge>
                  <span className="text-sm">At Risk</span>
                </div>
                <div className="flex items-center">
                  <Badge className="mr-1 bg-red-500">1</Badge>
                  <span className="text-sm">Delayed</span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Last Strategic Review</div>
              <div className="flex items-center">
                <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>July 10, 2025</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Strategic Plan Details Tabs */}
      <Tabs defaultValue="goals" className="space-y-4">
        <TabsList>
          <TabsTrigger value="goals">Strategic Goals</TabsTrigger>
          <TabsTrigger value="initiatives">Key Initiatives</TabsTrigger>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
          <TabsTrigger value="metrics">Performance Metrics</TabsTrigger>
        </TabsList>
        
        <TabsContent value="goals" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            {strategicGoals.map((goal) => (
              <Card key={goal.id} className={`border-l-4 ${
                goal.status === "On Track" ? "border-l-green-500" : 
                goal.status === "At Risk" ? "border-l-amber-500" : "border-l-red-500"
              }`}>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="mr-2">
                        <Target className={`h-5 w-5 ${
                          goal.status === "On Track" ? "text-green-500" : 
                          goal.status === "At Risk" ? "text-amber-500" : "text-red-500"
                        }`} />
                      </div>
                      <CardTitle className="text-base">{goal.title}</CardTitle>
                    </div>
                    <Badge variant={
                      goal.status === "On Track" ? "default" : 
                      goal.status === "At Risk" ? "outline" : "destructive"
                    }>
                      {goal.status}
                    </Badge>
                  </div>
                  <CardDescription>{goal.id}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Completion</span>
                        <span className="text-sm font-medium">{goal.completion}%</span>
                      </div>
                      <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${
                          goal.status === "On Track" ? "bg-green-500" : 
                          goal.status === "At Risk" ? "bg-amber-500" : "bg-red-500"
                        }`} style={{ width: `${goal.completion}%` }}></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Trend</span>
                      <span className={`text-xs flex items-center ${goal.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                        {goal.trend === "up" ? 
                          <TrendingUp className="mr-1 h-3 w-3" /> : 
                          <TrendingDown className="mr-1 h-3 w-3" />
                        }
                        {goal.trend === "up" ? "Improving" : "Declining"}
                      </span>
                    </div>
                    <Button size="sm" variant="outline" className="w-full mt-2">
                      View Details
                      <ArrowUpRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Strategic Goals Alignment</CardTitle>
              <CardDescription>Alignment of goals with institutional mission</CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <div className="flex items-center justify-center h-full bg-muted rounded-md">
                <PieChart className="h-8 w-8 text-muted-foreground" />
                <span className="ml-2 text-sm text-muted-foreground">Goals Alignment Visualization</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="initiatives" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Key Strategic Initiatives</CardTitle>
              <CardDescription>Major projects and programs supporting strategic goals</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Initiative</TableHead>
                    <TableHead>Lead</TableHead>
                    <TableHead>Timeline</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Last Update</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {keyInitiatives.map((initiative) => (
                    <TableRow key={initiative.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{initiative.title}</p>
                          <p className="text-xs text-muted-foreground">{initiative.id}</p>
                        </div>
                      </TableCell>
                      <TableCell>{initiative.lead}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <p>{initiative.startDate}</p>
                          <p>to {initiative.endDate}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          initiative.status === "On Track" ? "default" : 
                          initiative.status === "In Progress" ? "outline" : 
                          "destructive"
                        }>
                          {initiative.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="w-24">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs">{initiative.completion}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${
                              initiative.status === "On Track" ? "bg-green-500" : 
                              initiative.status === "In Progress" ? "bg-blue-500" : 
                              "bg-red-500"
                            }`} style={{ width: `${initiative.completion}%` }}></div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{initiative.lastUpdate}</TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="outline">
                          Details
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
                <CardTitle>Initiative Timeline</CardTitle>
                <CardDescription>Timeline of key strategic initiatives</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <div className="flex items-center justify-center h-full bg-muted rounded-md">
                  <LineChart className="h-8 w-8 text-muted-foreground" />
                  <span className="ml-2 text-sm text-muted-foreground">Initiative Timeline Chart</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Resource Allocation</CardTitle>
                <CardDescription>Resources allocated by initiative</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <div className="flex items-center justify-center h-full bg-muted rounded-md">
                  <BarChart3 className="h-8 w-8 text-muted-foreground" />
                  <span className="ml-2 text-sm text-muted-foreground">Resource Allocation Chart</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="milestones" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Milestones</CardTitle>
              <CardDescription>Critical checkpoints for strategic initiatives</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingMilestones.map((milestone) => (
                  <div key={milestone.id} className={`p-4 border rounded-md ${
                    milestone.status === "On Track" ? "border-l-4 border-l-green-500" : 
                    milestone.status === "At Risk" ? "border-l-4 border-l-amber-500" : 
                    milestone.status === "Delayed" ? "border-l-4 border-l-red-500" : ""
                  }`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center">
                          <h3 className="font-medium">{milestone.title}</h3>
                          <Badge className="ml-2" variant={
                            milestone.status === "On Track" ? "default" : 
                            milestone.status === "At Risk" ? "outline" : 
                            milestone.status === "Delayed" ? "destructive" : "secondary"
                          }>
                            {milestone.status}
                          </Badge>
                        </div>
                        <div className="flex items-center mt-1">
                          <p className="text-sm text-muted-foreground mr-3">{milestone.id}</p>
                          <p className="text-sm text-muted-foreground">Initiative: {milestone.initiative}</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1 text-muted-foreground" />
                        <span className="text-sm">{milestone.dueDate}</span>
                      </div>
                    </div>
                    <div className="flex mt-3">
                      <Button size="sm" variant="outline">Update Status</Button>
                      <Button size="sm" variant="outline" className="ml-2">View Details</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Milestone Status Summary</CardTitle>
              <CardDescription>Status of all strategic milestones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Total Milestones</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">42</div>
                    <p className="text-xs text-muted-foreground">Across 5 strategic goals</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex items-center">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mr-1" />
                      <CardTitle className="text-base">Completed</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">18</div>
                    <div className="flex items-center">
                      <div className="w-full mr-2">
                        <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                          <div className="bg-green-500 h-full rounded-full" style={{ width: "43%" }}></div>
                        </div>
                      </div>
                      <span className="text-xs">43%</span>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex items-center">
                      <AlertCircle className="h-4 w-4 text-amber-500 mr-1" />
                      <CardTitle className="text-base">In Progress</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">15</div>
                    <div className="flex items-center">
                      <div className="w-full mr-2">
                        <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                          <div className="bg-amber-500 h-full rounded-full" style={{ width: "36%" }}></div>
                        </div>
                      </div>
                      <span className="text-xs">36%</span>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex items-center">
                      <XCircle className="h-4 w-4 text-red-500 mr-1" />
                      <CardTitle className="text-base">Delayed</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">9</div>
                    <div className="flex items-center">
                      <div className="w-full mr-2">
                        <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                          <div className="bg-red-500 h-full rounded-full" style={{ width: "21%" }}></div>
                        </div>
                      </div>
                      <span className="text-xs">21%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="metrics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Key Performance Indicators</CardTitle>
                <CardDescription>Strategic performance metrics tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Student Success Rate</span>
                      <div className="flex items-center">
                        <span className="text-sm font-medium mr-1">87%</span>
                        <span className="text-xs text-green-500">+3.2%</span>
                      </div>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-green-500 h-full rounded-full" style={{ width: "87%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Annual Enrollment Growth</span>
                      <div className="flex items-center">
                        <span className="text-sm font-medium mr-1">5.8%</span>
                        <span className="text-xs text-red-500">-1.2%</span>
                      </div>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: "58%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Research Funding</span>
                      <div className="flex items-center">
                        <span className="text-sm font-medium mr-1">$12.4M</span>
                        <span className="text-xs text-green-500">+8.7%</span>
                      </div>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: "74%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Faculty Satisfaction</span>
                      <div className="flex items-center">
                        <span className="text-sm font-medium mr-1">82%</span>
                        <span className="text-xs text-green-500">+2.5%</span>
                      </div>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-green-500 h-full rounded-full" style={{ width: "82%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Financial Sustainability Index</span>
                      <div className="flex items-center">
                        <span className="text-sm font-medium mr-1">3.8/5.0</span>
                        <span className="text-xs text-green-500">+0.2</span>
                      </div>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: "76%" }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Strategic Performance Trends</CardTitle>
                <CardDescription>Five-year performance trend analysis</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <div className="flex items-center justify-center h-full bg-muted rounded-md">
                  <LineChart className="h-8 w-8 text-muted-foreground" />
                  <span className="ml-2 text-sm text-muted-foreground">Performance Trends Chart</span>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Strategic Plan Alignment Score</CardTitle>
              <CardDescription>Measuring alignment between strategic goals and operational outcomes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center">
                <div className="relative w-40 h-40 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle
                      className="text-muted stroke-current"
                      strokeWidth="10"
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                    ></circle>
                    <circle
                      className="text-blue-500 stroke-current"
                      strokeWidth="10"
                      strokeLinecap="round"
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      strokeDasharray="251.2"
                      strokeDashoffset="75"
                    ></circle>
                  </svg>
                  <div className="absolute">
                    <div className="text-3xl font-bold">72%</div>
                    <div className="text-sm text-center text-muted-foreground">Alignment Score</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-8 mt-8 w-full max-w-lg">
                  <div className="text-center">
                    <div className="text-xl font-bold text-green-500">78%</div>
                    <div className="text-sm text-muted-foreground">Academic</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-amber-500">65%</div>
                    <div className="text-sm text-muted-foreground">Financial</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-blue-500">74%</div>
                    <div className="text-sm text-muted-foreground">Operational</div>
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
