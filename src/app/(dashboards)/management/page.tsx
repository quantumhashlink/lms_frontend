"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowUpRight, TrendingUp, TrendingDown, Users, School, Landmark, Calendar, BarChart3, FileBarChart, Clock, Shield, CheckCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ManagementDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [user, setUser] = useState<any>(null);
  const [tenant, setTenant] = useState<string | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<'loading' | 'authenticated' | 'unauthenticated'>('loading');
  const searchParams = useSearchParams();
  
  // Get user data and tenant info on component mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      console.log("%c===== MANAGEMENT DASHBOARD MOUNTED =====", "background: #222; color: yellow; font-size: 16px");
      
      // Check authentication status
      const token = localStorage.getItem('authToken');
      setAuthToken(token);
      
      // If no token found, but we're on management page, this is likely a token storage issue
      if (!token) {
        console.error("%c⚠️ NO AUTH TOKEN FOUND ON MANAGEMENT DASHBOARD!", "color: red; font-size: 16px; font-weight: bold");
        console.log("This suggests the token was not properly stored during login.");
        console.log("All localStorage items:", Object.keys(localStorage));
        setAuthStatus('unauthenticated');
      } else {
        console.log("%c✅ Auth token found:", "color: green; font-weight: bold", token.substring(0, 15) + '...');
        setAuthStatus('authenticated');
      }
      
      // Get user from localStorage
      const userData = localStorage.getItem('user');
      if (userData) {
        try {
          const parsedUser = JSON.parse(userData);
          setUser(parsedUser);
        } catch (e) {
          console.error('Failed to parse user data:', e);
        }
      }
      
      // Get tenant from URL params, subdomain or localStorage
      const tenantParam = searchParams.get('tenant');
      const storedTenant = localStorage.getItem('tenant');
      
      // Try to get tenant from subdomain
      const subdomain = window.location.hostname.split('.')[0];
      const isSubdomain = window.location.hostname.includes('.') && 
                          !['localhost', '127.0.0.1'].includes(subdomain);
      
      // Log detailed information for debugging
      console.log('Management Dashboard - Tenant Detection:', {
        tenantParam,
        storedTenant,
        subdomain: isSubdomain ? subdomain : null,
        isSubdomain,
        hostname: window.location.hostname
      });
      
      // Priority: URL param > subdomain > localStorage
      if (tenantParam) {
        console.log('Using tenant from URL param:', tenantParam);
        setTenant(tenantParam);
        localStorage.setItem('tenant', tenantParam);
      } else if (isSubdomain && subdomain !== 'localhost' && subdomain !== '127') {
        console.log('Using tenant from subdomain:', subdomain);
        setTenant(subdomain);
        localStorage.setItem('tenant', subdomain);
      } else if (storedTenant) {
        console.log('Using tenant from localStorage:', storedTenant);
        setTenant(storedTenant);
      } else {
        console.log('No tenant found');
      }
    }
  }, [searchParams]);

  // Mock data for the dashboard
  const performanceData = {
    revenue: {
      total: "$5,230,580",
      change: "+12.3%",
      trend: "up"
    },
    expenses: {
      total: "$3,876,240",
      change: "+8.1%",
      trend: "up"
    },
    enrollment: {
      total: "24,680",
      change: "+5.4%",
      trend: "up"
    },
    retention: {
      total: "94.2%",
      change: "+2.1%",
      trend: "up"
    },
    staffRatio: {
      total: "1:14",
      change: "-0.5%",
      trend: "down"
    },
    satisfaction: {
      total: "87%",
      change: "+4.2%",
      trend: "up"
    }
  };

  // Mock recent events
  const recentEvents = [
    { title: "Board Meeting", date: "Jul 24, 2025", type: "governance" },
    { title: "Budget Review", date: "Jul 28, 2025", type: "financial" },
    { title: "Strategic Planning", date: "Aug 03, 2025", type: "planning" },
    { title: "Department Heads Meeting", date: "Aug 10, 2025", type: "management" },
  ];

  // Mock pending approvals
  const pendingApprovals = [
    { title: "Faculty Expansion Budget", department: "Human Resources", priority: "high" },
    { title: "Technology Infrastructure Upgrade", department: "IT", priority: "medium" },
    { title: "New Campus Location Analysis", department: "Expansion", priority: "medium" },
    { title: "Annual Financial Report", department: "Finance", priority: "high" },
  ];

  return (
    <div className="flex flex-col space-y-6">
      {/* Authentication Status Alert */}
      {authStatus === 'loading' ? (
        <Alert className="bg-yellow-100 border-yellow-400">
          <Clock className="h-4 w-4" />
          <AlertTitle>Checking Authentication Status</AlertTitle>
          <AlertDescription>Verifying your authentication details...</AlertDescription>
        </Alert>
      ) : authStatus === 'authenticated' ? (
        <Alert className="bg-green-100 border-green-400">
          <Users className="h-4 w-4" />
          <AlertTitle>Authenticated</AlertTitle>
          <AlertDescription>You are successfully authenticated.</AlertDescription>
        </Alert>
      ) : (
        <Alert className="bg-red-100 border-red-400">
          <Users className="h-4 w-4" />
          <AlertTitle>Not Authenticated</AlertTitle>
          <AlertDescription>You are not authenticated. You should be redirected to login shortly.</AlertDescription>
        </Alert>
      )}
      
      {/* Tenant Information Alert */}
      {tenant && (
        <Alert className="bg-primary/10 border-primary">
          <Landmark className="h-4 w-4" />
          <AlertTitle>Current Tenant: {tenant}</AlertTitle>
          <AlertDescription>
            You are currently viewing dashboard data for <span className="font-bold">{tenant}</span> institution.
          </AlertDescription>
        </Alert>
      )}
      
      {/* User and Tenant Information Card */}
      <Card className="border-2 border-primary/20">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">Authentication Details</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <CheckCircle className={`h-4 w-4 mr-2 ${authStatus === 'authenticated' ? 'text-green-500' : 'text-red-500'}`} />
                  <span className="text-sm">Authentication Status: <span className="font-medium">{authStatus}</span></span>
                </div>
                <div className="flex items-center">
                  <Shield className="h-4 w-4 mr-2 text-blue-500" />
                  <span className="text-sm">Auth Token: <span className="font-medium">{authToken ? `${authToken.substring(0, 10)}...` : 'Not found'}</span></span>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-2 text-purple-500" />
                  <span className="text-sm">User: <span className="font-medium">{user?.name || user?.email || 'Not available'}</span></span>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">Tenant Information</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Landmark className="h-4 w-4 mr-2 text-amber-500" />
                  <span className="text-sm">Current Tenant: <span className="font-medium">{tenant || 'Not specified'}</span></span>
                </div>
                <div className="flex items-center">
                  <School className="h-4 w-4 mr-2 text-emerald-500" />
                  <span className="text-sm">Institution Type: <span className="font-medium">{tenant ? 'Educational Institution' : 'Global Management'}</span></span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2 text-rose-500" />
                  <span className="text-sm">Session Start: <span className="font-medium">{new Date().toLocaleDateString()}</span></span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold">Management Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.name || user?.email || 'Administrator'}. Here's an overview of {tenant ? 'the ' + tenant + ' institution' : 'all institutions'} under your management.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <FileBarChart className="mr-2 h-4 w-4" />
            Download Reports
          </Button>
          <Button>View Analytics</Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4" onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
          {/* Key metrics grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <Landmark className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{performanceData.revenue.total}</div>
                <div className="flex items-center pt-1">
                  <span className={`text-xs ${performanceData.revenue.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                    {performanceData.revenue.trend === "up" ? <TrendingUp className="mr-1 h-3 w-3 inline" /> : <TrendingDown className="mr-1 h-3 w-3 inline" />}
                    {performanceData.revenue.change}
                  </span>
                  <span className="text-xs text-muted-foreground ml-1">from previous year</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Enrollment</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{performanceData.enrollment.total}</div>
                <div className="flex items-center pt-1">
                  <span className={`text-xs ${performanceData.enrollment.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                    {performanceData.enrollment.trend === "up" ? <TrendingUp className="mr-1 h-3 w-3 inline" /> : <TrendingDown className="mr-1 h-3 w-3 inline" />}
                    {performanceData.enrollment.change}
                  </span>
                  <span className="text-xs text-muted-foreground ml-1">from previous year</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Student Retention</CardTitle>
                <School className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{performanceData.retention.total}</div>
                <div className="flex items-center pt-1">
                  <span className={`text-xs ${performanceData.retention.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                    {performanceData.retention.trend === "up" ? <TrendingUp className="mr-1 h-3 w-3 inline" /> : <TrendingDown className="mr-1 h-3 w-3 inline" />}
                    {performanceData.retention.change}
                  </span>
                  <span className="text-xs text-muted-foreground ml-1">from previous year</span>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Recent events and approvals */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="col-span-1">
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
                <CardDescription>Your schedule for the next few weeks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentEvents.map((event, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                        <div>
                          <p className="text-sm font-medium">{event.title}</p>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Clock className="mr-1 h-3 w-3" />
                            {event.date}
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Calendar className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card className="col-span-1">
              <CardHeader>
                <CardTitle>Pending Approvals</CardTitle>
                <CardDescription>Items requiring your attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingApprovals.map((item, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <div>
                        <p className="text-sm font-medium">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.department}</p>
                      </div>
                      <Button size="sm" variant={item.priority === "high" ? "default" : "outline"}>
                        Review
                        <ArrowUpRight className="ml-1 h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="performance" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="col-span-2">
              <CardHeader>
                <CardTitle>Financial Performance</CardTitle>
                <CardDescription>Revenue vs Expenses (Last 12 Months)</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <div className="flex items-center justify-center h-full bg-muted rounded-md">
                  <BarChart3 className="h-8 w-8 text-muted-foreground" />
                  <span className="ml-2 text-sm text-muted-foreground">Financial Chart Visualization</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Key Performance Indicators</CardTitle>
                <CardDescription>Year-to-date performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Revenue Target</span>
                      <span className="text-sm font-medium">92%</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-green-500 h-full rounded-full" style={{ width: "92%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Enrollment Target</span>
                      <span className="text-sm font-medium">87%</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: "87%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Expansion Goals</span>
                      <span className="text-sm font-medium">64%</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: "64%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Satisfaction Score</span>
                      <span className="text-sm font-medium">89%</span>
                    </div>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="bg-purple-500 h-full rounded-full" style={{ width: "89%" }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="activities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
              <CardDescription>Latest actions across all institutions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="mr-4 rounded-full bg-blue-100 p-2">
                    <School className="h-4 w-4 text-blue-700" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">New Campus Expansion Proposal Submitted</p>
                    <p className="text-xs text-muted-foreground">Jul 21, 2025 • North Region Director</p>
                    <p className="text-sm mt-1">Proposal for new campus location in the north region with capacity for 1,500 students.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mr-4 rounded-full bg-green-100 p-2">
                    <Landmark className="h-4 w-4 text-green-700" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Annual Budget Approval Completed</p>
                    <p className="text-xs text-muted-foreground">Jul 18, 2025 • Finance Department</p>
                    <p className="text-sm mt-1">The annual budget for all 12 institutions has been reviewed and approved.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mr-4 rounded-full bg-amber-100 p-2">
                    <Users className="h-4 w-4 text-amber-700" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">New Faculty Hiring Initiative Launched</p>
                    <p className="text-xs text-muted-foreground">Jul 15, 2025 • HR Department</p>
                    <p className="text-sm mt-1">Strategic initiative to recruit 75 new faculty members across all departments.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mr-4 rounded-full bg-purple-100 p-2">
                    <BarChart3 className="h-4 w-4 text-purple-700" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Q2 Performance Reports Published</p>
                    <p className="text-xs text-muted-foreground">Jul 10, 2025 • Analytics Team</p>
                    <p className="text-sm mt-1">Quarterly performance metrics for all institutions are now available.</p>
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
