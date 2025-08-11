"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { 
  Activity, 
  AlertCircle, 
  Calendar, 
  Check,
  Clock, 
  Download, 
  FileText, 
  Filter, 
  Heart, 
  HelpCircle, 
  Info, 
  Layers, 
  Plus, 
  Search, 
  ShieldCheck, 
  Stethoscope, 
  Syringe, 
  UserCheck 
} from "lucide-react";

type HealthRecordType = "vaccination" | "checkup" | "allergy" | "medication" | "incident" | "assessment";
type ChildKey = "emma" | "jacob" | "all";
type RecordStatus = "complete" | "pending" | "upcoming" | "expired" | "action_required";

interface HealthRecord {
  id: string;
  title: string;
  type: HealthRecordType;
  date: string;
  status: RecordStatus;
  description?: string;
  child?: ChildKey | ChildKey[];
  provider?: string;
  notes?: string;
  dueDate?: string;
  attachments?: boolean;
}

interface HealthMetric {
  id: string;
  name: string;
  value: number | string;
  unit?: string;
  date: string;
  child: ChildKey | ChildKey[];
  previousValue?: number | string;
  trend?: "up" | "down" | "stable";
}

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
  child: ChildKey | ChildKey[];
  instructions?: string;
  status: "active" | "completed" | "discontinued";
}

export default function HealthPage() {
  const [activeChild, setActiveChild] = useState<ChildKey>("all");
  const [activeTab, setActiveTab] = useState("overview");
  const [recordTypeFilter, setRecordTypeFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Sample health records data
  const healthRecords: HealthRecord[] = [
    {
      id: "hr1",
      title: "Annual Physical Examination",
      type: "checkup",
      date: "2025-05-15",
      status: "complete",
      description: "Routine annual physical examination",
      child: ["emma", "jacob"],
      provider: "Dr. Sarah Johnson",
      notes: "Both children are in excellent health. Jacob needs to follow up with the optometrist.",
      attachments: true
    },
    {
      id: "hr2",
      title: "COVID-19 Vaccination (Booster)",
      type: "vaccination",
      date: "2025-06-10",
      status: "complete",
      description: "COVID-19 booster shot",
      child: "emma",
      provider: "Central Health Clinic",
      attachments: true
    },
    {
      id: "hr3",
      title: "Dental Checkup",
      type: "checkup",
      date: "2025-07-05",
      status: "complete",
      description: "Routine dental examination",
      child: ["emma", "jacob"],
      provider: "Dr. Michael Chen, DDS",
      notes: "No cavities for Emma. Jacob needs to brush more thoroughly."
    },
    {
      id: "hr4",
      title: "Flu Vaccination",
      type: "vaccination",
      date: "2025-08-15",
      status: "upcoming",
      dueDate: "2025-08-15",
      description: "Annual flu shot",
      child: ["emma", "jacob"],
      provider: "School Health Services"
    },
    {
      id: "hr5",
      title: "Allergy Test Results",
      type: "allergy",
      date: "2025-04-20",
      status: "complete",
      description: "Comprehensive allergy panel",
      child: "jacob",
      provider: "Dr. Lisa Roberts, Allergist",
      notes: "Mild allergy to tree nuts detected. Avoid cashews and pistachios.",
      attachments: true
    },
    {
      id: "hr6",
      title: "Vision Screening",
      type: "assessment",
      date: "2025-06-23",
      status: "action_required",
      description: "Annual vision assessment",
      child: "jacob",
      provider: "School Nurse Office",
      notes: "Potential near-sightedness detected. Follow-up with optometrist recommended.",
      dueDate: "2025-07-30"
    },
    {
      id: "hr7",
      title: "Asthma Medication Renewal",
      type: "medication",
      date: "2025-07-25",
      status: "pending",
      description: "Prescription renewal for asthma inhaler",
      child: "emma",
      provider: "Dr. Sarah Johnson",
      dueDate: "2025-08-01"
    },
    {
      id: "hr8",
      title: "Sports Physical",
      type: "checkup",
      date: "2025-07-30",
      status: "upcoming",
      description: "Pre-participation sports examination",
      child: "jacob",
      provider: "Student Health Center",
      dueDate: "2025-07-30"
    }
  ];

  // Health metrics data
  const healthMetrics: HealthMetric[] = [
    {
      id: "m1",
      name: "Height",
      value: 145,
      unit: "cm",
      date: "2025-05-15",
      child: "emma",
      previousValue: 142,
      trend: "up"
    },
    {
      id: "m2",
      name: "Weight",
      value: 38.5,
      unit: "kg",
      date: "2025-05-15",
      child: "emma",
      previousValue: 37.2,
      trend: "up"
    },
    {
      id: "m3",
      name: "BMI",
      value: 18.3,
      unit: "",
      date: "2025-05-15",
      child: "emma",
      previousValue: 18.4,
      trend: "stable"
    },
    {
      id: "m4",
      name: "Vision (Left)",
      value: "20/20",
      date: "2025-06-23",
      child: "emma",
      previousValue: "20/20",
      trend: "stable"
    },
    {
      id: "m5",
      name: "Vision (Right)",
      value: "20/20",
      date: "2025-06-23",
      child: "emma",
      previousValue: "20/20",
      trend: "stable"
    },
    {
      id: "m6",
      name: "Height",
      value: 150,
      unit: "cm",
      date: "2025-05-15",
      child: "jacob",
      previousValue: 146,
      trend: "up"
    },
    {
      id: "m7",
      name: "Weight",
      value: 42.8,
      unit: "kg",
      date: "2025-05-15",
      child: "jacob",
      previousValue: 40.5,
      trend: "up"
    },
    {
      id: "m8",
      name: "BMI",
      value: 19.0,
      unit: "",
      date: "2025-05-15",
      child: "jacob",
      previousValue: 19.0,
      trend: "stable"
    },
    {
      id: "m9",
      name: "Vision (Left)",
      value: "20/30",
      date: "2025-06-23",
      child: "jacob",
      previousValue: "20/25",
      trend: "down"
    },
    {
      id: "m10",
      name: "Vision (Right)",
      value: "20/30",
      date: "2025-06-23",
      child: "jacob",
      previousValue: "20/25",
      trend: "down"
    }
  ];

  // Medications data
  const medications: Medication[] = [
    {
      id: "med1",
      name: "Albuterol Inhaler",
      dosage: "2 puffs",
      frequency: "As needed for breathing difficulties",
      startDate: "2024-10-15",
      child: "emma",
      instructions: "Use before physical activity if needed",
      status: "active"
    },
    {
      id: "med2",
      name: "Zyrtec",
      dosage: "10mg",
      frequency: "Once daily",
      startDate: "2025-03-10",
      endDate: "2025-09-30",
      child: "jacob",
      instructions: "Take in the morning with food during allergy season",
      status: "active"
    },
    {
      id: "med3",
      name: "Amoxicillin",
      dosage: "250mg",
      frequency: "Twice daily",
      startDate: "2025-02-05",
      endDate: "2025-02-15",
      child: "emma",
      instructions: "10-day course for strep throat",
      status: "completed"
    }
  ];

  // Filter health records by child, type, and search
  const filteredHealthRecords = healthRecords
    .filter(record => {
      if (activeChild === "all") return true;
      if (!record.child) return false;
      if (Array.isArray(record.child)) return record.child.includes(activeChild);
      return record.child === activeChild;
    })
    .filter(record => 
      recordTypeFilter === "all" ? true : record.type === recordTypeFilter
    )
    .filter(record => 
      record.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.provider?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.notes?.toLowerCase().includes(searchQuery.toLowerCase())
    );

  // Filter health metrics by active child
  const filteredHealthMetrics = healthMetrics
    .filter(metric => {
      if (activeChild === "all") return true;
      if (Array.isArray(metric.child)) return metric.child.includes(activeChild);
      return metric.child === activeChild;
    });

  // Filter medications by active child
  const filteredMedications = medications
    .filter(medication => {
      if (activeChild === "all") return true;
      if (Array.isArray(medication.child)) return medication.child.includes(activeChild);
      return medication.child === activeChild;
    });

  // Action required records
  const actionRequiredRecords = filteredHealthRecords.filter(record => 
    record.status === "action_required"
  );

  // Upcoming records
  const upcomingRecords = filteredHealthRecords.filter(record => 
    record.status === "upcoming" || record.status === "pending"
  );

  // Get record status badge
  const getStatusBadge = (status: RecordStatus) => {
    switch (status) {
      case "complete":
        return <Badge variant="default" className="bg-green-500">Complete</Badge>;
      case "pending":
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">Pending</Badge>;
      case "upcoming":
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Upcoming</Badge>;
      case "expired":
        return <Badge variant="destructive" className="bg-red-100 text-red-700 border-red-200">Expired</Badge>;
      case "action_required":
        return <Badge variant="destructive">Action Required</Badge>;
      default:
        return null;
    }
  };

  // Get record type icon
  const getRecordTypeIcon = (type: HealthRecordType) => {
    switch (type) {
      case "vaccination":
        return <Syringe className="h-4 w-4 text-blue-500" />;
      case "checkup":
        return <Stethoscope className="h-4 w-4 text-green-500" />;
      case "allergy":
        return <AlertCircle className="h-4 w-4 text-orange-500" />;
      case "medication":
        return <FileText className="h-4 w-4 text-purple-500" />;
      case "incident":
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case "assessment":
        return <UserCheck className="h-4 w-4 text-teal-500" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  // Mock handlers
  const handleViewRecord = (recordId: string) => {
    alert(`Viewing record ID: ${recordId}`);
  };

  const handleDownloadRecord = (recordId: string) => {
    alert(`Downloading record ID: ${recordId}`);
  };

  // Get trend icon
  const getTrendIcon = (trend?: "up" | "down" | "stable") => {
    switch (trend) {
      case "up":
        return <span className="text-green-500">↑</span>;
      case "down":
        return <span className="text-red-500">↓</span>;
      case "stable":
        return <span className="text-gray-500">→</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Health</h1>
          <p className="text-muted-foreground">
            Manage health records, vaccinations, and medical information
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          <Select value={activeChild} onValueChange={(value) => setActiveChild(value as ChildKey)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select child" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Children</SelectItem>
              <SelectItem value="emma">Emma Johnson</SelectItem>
              <SelectItem value="jacob">Jacob Johnson</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {/* Action Required Alert */}
      {actionRequiredRecords.length > 0 && (
        <Alert className="border-destructive bg-destructive/10">
          <AlertCircle className="h-4 w-4 text-destructive" />
          <AlertTitle>Action Required</AlertTitle>
          <AlertDescription>
            There {actionRequiredRecords.length === 1 ? 'is' : 'are'} {actionRequiredRecords.length} health {actionRequiredRecords.length === 1 ? 'item' : 'items'} that require your attention.
          </AlertDescription>
        </Alert>
      )}
      
      {/* Health Dashboard Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Health Events</CardTitle>
            <div className="rounded-full bg-primary/10 p-1">
              <Calendar className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingRecords.length}</div>
            <p className="text-xs text-muted-foreground">
              In the next 30 days
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vaccinations</CardTitle>
            <div className="rounded-full bg-primary/10 p-1">
              <ShieldCheck className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {filteredHealthRecords.filter(r => r.type === "vaccination" && r.status === "complete").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Up to date
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Medications</CardTitle>
            <div className="rounded-full bg-primary/10 p-1">
              <Layers className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {filteredMedications.filter(m => m.status === "active").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Current prescriptions
            </p>
          </CardContent>
        </Card>
      </div>
      
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search health records, providers, or notes..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <Select value={recordTypeFilter} onValueChange={setRecordTypeFilter}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Record type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="vaccination">Vaccinations</SelectItem>
            <SelectItem value="checkup">Checkups</SelectItem>
            <SelectItem value="allergy">Allergies</SelectItem>
            <SelectItem value="medication">Medications</SelectItem>
            <SelectItem value="incident">Incidents</SelectItem>
            <SelectItem value="assessment">Assessments</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="records">Health Records</TabsTrigger>
          <TabsTrigger value="metrics">Growth & Metrics</TabsTrigger>
          <TabsTrigger value="medications">Medications</TabsTrigger>
          <TabsTrigger value="upcoming">
            Upcoming
            {upcomingRecords.length > 0 && (
              <Badge className="ml-2">{upcomingRecords.length}</Badge>
            )}
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
          {/* Health Summary Card */}
          <Card>
            <CardHeader>
              <CardTitle>Health Summary</CardTitle>
              <CardDescription>Overview of recent health activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {/* Health Status Overview */}
                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Overall Health Status</h3>
                  
                  {activeChild === "all" ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="border rounded-md p-3">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <span className="text-blue-700 font-bold">E</span>
                          </div>
                          <div>
                            <p className="font-medium">Emma Johnson</p>
                            <p className="text-xs text-muted-foreground">8 years old</p>
                          </div>
                        </div>
                        <div className="mt-3">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-muted-foreground">Health Checkup Status</span>
                            <span className="font-medium">Up to Date</span>
                          </div>
                          <Progress value={100} className="h-2" />
                        </div>
                        <div className="mt-3 text-sm text-muted-foreground">
                          Last checkup: {format(parseISO("2025-05-15"), "MMMM d, yyyy")}
                        </div>
                      </div>
                      
                      <div className="border rounded-md p-3">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                            <span className="text-emerald-700 font-bold">J</span>
                          </div>
                          <div>
                            <p className="font-medium">Jacob Johnson</p>
                            <p className="text-xs text-muted-foreground">10 years old</p>
                          </div>
                        </div>
                        <div className="mt-3">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-muted-foreground">Health Checkup Status</span>
                            <span className="font-medium text-amber-600">Action Required</span>
                          </div>
                          <Progress value={80} className="h-2" />
                        </div>
                        <div className="mt-3 text-sm text-muted-foreground">
                          Needs vision follow-up by {format(parseISO("2025-07-30"), "MMMM d, yyyy")}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="border rounded-md p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-primary font-bold">{activeChild === "emma" ? "E" : "J"}</span>
                        </div>
                        <div>
                          <p className="font-medium text-lg">{activeChild === "emma" ? "Emma" : "Jacob"} Johnson</p>
                          <p className="text-sm text-muted-foreground">{activeChild === "emma" ? "8" : "10"} years old</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Last physical checkup</div>
                          <p className="font-medium">{format(parseISO("2025-05-15"), "MMMM d, yyyy")}</p>
                          <p className="text-xs text-muted-foreground mt-1">With Dr. Sarah Johnson</p>
                        </div>
                        
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Next scheduled appointment</div>
                          <p className="font-medium">
                            {activeChild === "emma" 
                              ? format(parseISO("2025-08-15"), "MMMM d, yyyy") + " (Flu Shot)"
                              : format(parseISO("2025-07-30"), "MMMM d, yyyy") + " (Sports Physical)"}
                          </p>
                        </div>
                        
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Vaccination Status</div>
                          <div className="flex items-center gap-1">
                            <ShieldCheck className="h-4 w-4 text-green-500" />
                            <span className="font-medium text-green-600">Up to date</span>
                          </div>
                        </div>
                        
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Health Alerts</div>
                          {activeChild === "emma" ? (
                            <div className="flex items-center gap-1">
                              <Info className="h-4 w-4 text-blue-500" />
                              <span className="font-medium">Mild asthma</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1">
                              <AlertCircle className="h-4 w-4 text-amber-500" />
                              <span className="font-medium">Vision follow-up needed</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Recent Health Activities */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium">Recent Health Activities</h3>
                  <div className="space-y-2">
                    {healthRecords
                      .filter(record => {
                        if (activeChild === "all") return true;
                        if (!record.child) return false;
                        if (Array.isArray(record.child)) return record.child.includes(activeChild);
                        return record.child === activeChild;
                      })
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .slice(0, 3)
                      .map(record => (
                        <div 
                          key={record.id} 
                          className="flex items-center justify-between p-3 border rounded-md"
                        >
                          <div className="flex items-center gap-3">
                            <div className="rounded-md p-1.5 bg-primary/10">
                              {getRecordTypeIcon(record.type)}
                            </div>
                            <div>
                              <p className="text-sm font-medium">{record.title}</p>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <span>{format(parseISO(record.date), "MMM d, yyyy")}</span>
                                {record.child && (
                                  <>
                                    <span>•</span>
                                    <span>
                                      {Array.isArray(record.child) 
                                        ? record.child.map(c => c === "emma" ? "Emma" : "Jacob").join(", ")
                                        : record.child === "emma" ? "Emma" : "Jacob"}
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                          <div>{getStatusBadge(record.status)}</div>
                        </div>
                      ))
                    }
                  </div>
                  
                  <Button variant="ghost" size="sm" className="w-full mt-2">
                    View All Records
                  </Button>
                </div>
                
                {/* Upcoming Health Events */}
                {upcomingRecords.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-sm font-medium">Upcoming Health Events</h3>
                    <div className="p-3 border rounded-md">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="rounded-md bg-blue-100 p-1.5">
                            <Calendar className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{upcomingRecords[0].title}</p>
                            <p className="text-sm text-muted-foreground">
                              {upcomingRecords[0].dueDate 
                                ? `On ${format(parseISO(upcomingRecords[0].dueDate), "MMMM d, yyyy")}` 
                                : `Date to be determined`}
                            </p>
                            {upcomingRecords[0].child && (
                              <p className="text-xs text-muted-foreground mt-1">
                                For: {Array.isArray(upcomingRecords[0].child) 
                                  ? upcomingRecords[0].child.map(c => c === "emma" ? "Emma" : "Jacob").join(", ")
                                  : upcomingRecords[0].child === "emma" ? "Emma" : "Jacob"}
                              </p>
                            )}
                          </div>
                        </div>
                        <div>
                          <Button size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    {upcomingRecords.length > 1 && (
                      <Button variant="ghost" size="sm" className="w-full">
                        View All Upcoming Events ({upcomingRecords.length})
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
          
          {/* Health Insights */}
          <Card>
            <CardHeader>
              <CardTitle>Health Insights</CardTitle>
              <CardDescription>Key health metrics and information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {activeChild !== "all" ? (
                <>
                  {/* Growth Metrics */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-medium">Growth Metrics</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {healthMetrics
                        .filter(metric => 
                          (Array.isArray(metric.child) ? metric.child.includes(activeChild) : metric.child === activeChild) && 
                          (metric.name === "Height" || metric.name === "Weight" || metric.name === "BMI")
                        )
                        .map(metric => (
                          <div key={metric.id} className="border rounded-md p-3">
                            <div className="text-sm text-muted-foreground">{metric.name}</div>
                            <div className="text-lg font-bold flex items-center gap-1">
                              {metric.value}{metric.unit} {getTrendIcon(metric.trend)}
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              Previous: {metric.previousValue}{metric.unit}
                            </div>
                          </div>
                        ))
                      }
                    </div>
                  </div>
                  
                  {/* Key Health Information */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-medium">Key Health Information</h3>
                    <div className="grid grid-cols-1 gap-3">
                      {activeChild === "emma" ? (
                        <>
                          <div className="flex items-start border-l-4 border-blue-500 pl-3">
                            <div>
                              <p className="font-medium">Mild Asthma</p>
                              <p className="text-sm text-muted-foreground">May need inhaler before strenuous physical activity</p>
                            </div>
                          </div>
                          <div className="flex items-start border-l-4 border-green-500 pl-3">
                            <div>
                              <p className="font-medium">Excellent Vision</p>
                              <p className="text-sm text-muted-foreground">20/20 in both eyes</p>
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-start border-l-4 border-amber-500 pl-3">
                            <div>
                              <p className="font-medium">Tree Nut Allergy</p>
                              <p className="text-sm text-muted-foreground">Mild reaction to cashews and pistachios</p>
                            </div>
                          </div>
                          <div className="flex items-start border-l-4 border-amber-500 pl-3">
                            <div>
                              <p className="font-medium">Vision Follow-up Needed</p>
                              <p className="text-sm text-muted-foreground">Potential near-sightedness detected in recent screening</p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center p-6">
                  <ShieldCheck className="mx-auto h-10 w-10 text-muted-foreground mb-3" />
                  <h3 className="text-lg font-medium mb-1">Select a child to view detailed health insights</h3>
                  <p className="text-sm text-muted-foreground">
                    Choose Emma or Jacob from the dropdown above to see their specific health metrics and information
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="records" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Health Records</CardTitle>
                  <CardDescription>Complete health history and documentation</CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Record
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Record</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredHealthRecords.length > 0 ? (
                    filteredHealthRecords
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .map(record => (
                        <TableRow key={record.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{record.title}</p>
                              <p className="text-xs text-muted-foreground">{record.description}</p>
                              {record.child && (
                                <Badge variant="outline" className="mt-1 text-xs">
                                  {Array.isArray(record.child) 
                                    ? record.child.map(c => c === "emma" ? "Emma" : "Jacob").join(", ")
                                    : record.child === "emma" ? "Emma" : "Jacob"}
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              {getRecordTypeIcon(record.type)}
                              <span className="capitalize">{record.type}</span>
                            </div>
                          </TableCell>
                          <TableCell>{format(parseISO(record.date), "MMM d, yyyy")}</TableCell>
                          <TableCell>{record.provider || "N/A"}</TableCell>
                          <TableCell>{getStatusBadge(record.status)}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleViewRecord(record.id)}
                              >
                                View
                              </Button>
                              {record.attachments && (
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleDownloadRecord(record.id)}
                                >
                                  <Download className="h-3.5 w-3.5 mr-1" />
                                  Download
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center">
                        No health records found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 p-4 flex justify-between">
              <div className="text-sm text-muted-foreground">
                Showing {filteredHealthRecords.length} of {healthRecords.length} records
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-3.5 w-3.5 mr-1" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-3.5 w-3.5 mr-1" />
                  Export All
                </Button>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="metrics" className="space-y-4">
          {activeChild === "all" ? (
            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>Please select a child</AlertTitle>
              <AlertDescription>
                Select a specific child to view their growth metrics and health measurements.
              </AlertDescription>
            </Alert>
          ) : (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Growth & Development</CardTitle>
                  <CardDescription>
                    Track physical growth and development metrics for {activeChild === "emma" ? "Emma" : "Jacob"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {healthMetrics
                        .filter(metric => 
                          (Array.isArray(metric.child) ? metric.child.includes(activeChild) : metric.child === activeChild) && 
                          (metric.name === "Height" || metric.name === "Weight" || metric.name === "BMI")
                        )
                        .map(metric => (
                          <Card key={metric.id} className="border shadow-none">
                            <CardHeader className="pb-2">
                              <CardTitle className="text-sm">{metric.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="text-2xl font-bold">{metric.value}{metric.unit}</div>
                              <div className="flex items-center gap-1 text-sm">
                                <span className="text-muted-foreground">
                                  Previous: {metric.previousValue}{metric.unit}
                                </span>
                                <span className={`
                                  ${metric.trend === "up" ? "text-green-500" : 
                                    metric.trend === "down" ? "text-red-500" : 
                                    "text-muted-foreground"}
                                `}>
                                  {metric.trend === "up" ? "↑" : metric.trend === "down" ? "↓" : "→"}
                                </span>
                              </div>
                              <p className="text-xs text-muted-foreground mt-1">
                                Measured on {format(parseISO(metric.date), "MMMM d, yyyy")}
                              </p>
                            </CardContent>
                          </Card>
                        ))
                      }
                    </div>
                    
                    <div className="space-y-3">
                      <h3 className="text-sm font-medium">Growth Percentiles</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Height Percentile</span>
                            <span className="font-medium">
                              {activeChild === "emma" ? "65th" : "72nd"} Percentile
                            </span>
                          </div>
                          <Progress value={activeChild === "emma" ? 65 : 72} className="h-2" />
                          <p className="text-xs text-muted-foreground">
                            {activeChild === "emma" ? "Emma" : "Jacob"} is taller than {activeChild === "emma" ? "65%" : "72%"} of children of the same age
                          </p>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Weight Percentile</span>
                            <span className="font-medium">
                              {activeChild === "emma" ? "58th" : "62nd"} Percentile
                            </span>
                          </div>
                          <Progress value={activeChild === "emma" ? 58 : 62} className="h-2" />
                          <p className="text-xs text-muted-foreground">
                            Healthy weight range for {activeChild === "emma" ? "her" : "his"} age group
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Health Assessments</CardTitle>
                  <CardDescription>
                    Other important health measurements
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {healthMetrics
                      .filter(metric => 
                        (Array.isArray(metric.child) ? metric.child.includes(activeChild) : metric.child === activeChild) && 
                        (metric.name.includes("Vision"))
                      )
                      .map(metric => (
                        <div key={metric.id} className="border rounded-md p-3">
                          <div className="flex items-center justify-between">
                            <div className="text-sm font-medium">{metric.name}</div>
                            <div className={`text-sm ${metric.trend === "down" ? "text-amber-500" : "text-green-500"} flex items-center`}>
                              {metric.value === metric.previousValue ? (
                                <><Check className="h-3.5 w-3.5 mr-1" /> Stable</>
                              ) : (
                                <>{getTrendIcon(metric.trend)} {metric.trend === "down" ? "Change detected" : "Improved"}</>
                              )}
                            </div>
                          </div>
                          <div className="text-2xl font-bold mt-1">{metric.value}</div>
                          <div className="text-xs text-muted-foreground mt-1">
                            Measured on {format(parseISO(metric.date), "MMMM d, yyyy")}
                          </div>
                        </div>
                      ))
                    }
                  </div>
                  
                  {/* Additional Health Information */}
                  <div className="mt-6 space-y-2">
                    <h3 className="text-sm font-medium">Additional Health Information</h3>
                    
                    {activeChild === "emma" ? (
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 border-l-4 border-blue-500 pl-3 py-1">
                          <div>
                            <p className="font-medium">Physical Activity</p>
                            <p className="text-sm text-muted-foreground">
                              Excellent endurance. Participates in swimming twice weekly.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 border-l-4 border-yellow-500 pl-3 py-1">
                          <div>
                            <p className="font-medium">Respiratory</p>
                            <p className="text-sm text-muted-foreground">
                              Mild exercise-induced asthma. May need inhaler before strenuous activity.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 border-l-4 border-green-500 pl-3 py-1">
                          <div>
                            <p className="font-medium">Dental Health</p>
                            <p className="text-sm text-muted-foreground">
                              No cavities. Regular brushing habits.
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 border-l-4 border-green-500 pl-3 py-1">
                          <div>
                            <p className="font-medium">Physical Activity</p>
                            <p className="text-sm text-muted-foreground">
                              Active in basketball and soccer. Good coordination.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 border-l-4 border-yellow-500 pl-3 py-1">
                          <div>
                            <p className="font-medium">Allergies</p>
                            <p className="text-sm text-muted-foreground">
                              Mild allergy to tree nuts. Avoid cashews and pistachios.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 border-l-4 border-amber-500 pl-3 py-1">
                          <div>
                            <p className="font-medium">Dental Health</p>
                            <p className="text-sm text-muted-foreground">
                              Needs to improve brushing habits. Follow-up in 3 months.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>
        
        <TabsContent value="medications" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Medications</CardTitle>
                  <CardDescription>Manage current and past medications</CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Medication
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {filteredMedications.length > 0 ? (
                <div className="divide-y">
                  {filteredMedications.map(med => (
                    <div key={med.id} className="p-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">{med.name}</h3>
                            <Badge variant={med.status === "active" ? "default" : med.status === "completed" ? "secondary" : "outline"}>
                              {med.status === "active" ? "Active" : med.status === "completed" ? "Completed" : "Discontinued"}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{med.dosage}, {med.frequency}</p>
                          {med.instructions && (
                            <p className="text-sm">{med.instructions}</p>
                          )}
                        </div>
                        
                        <div className="space-y-1">
                          <div className="text-sm">
                            <span className="text-muted-foreground">Start date:</span> {format(parseISO(med.startDate), "MMM d, yyyy")}
                          </div>
                          {med.endDate && (
                            <div className="text-sm">
                              <span className="text-muted-foreground">End date:</span> {format(parseISO(med.endDate), "MMM d, yyyy")}
                            </div>
                          )}
                          <div className="text-xs">
                            <Badge variant="outline" className="text-xs font-normal">
                              For: {Array.isArray(med.child) 
                                ? med.child.map(c => c === "emma" ? "Emma" : "Jacob").join(", ")
                                : med.child === "emma" ? "Emma" : "Jacob"}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="ghost" size="sm">View History</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-6">
                  <p className="text-muted-foreground">No medications found</p>
                </div>
              )}
            </CardContent>
            <CardFooter className="border-t bg-muted/20 p-4">
              <div className="w-full space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Need to refill a prescription?
                  </span>
                  <Button variant="outline" size="sm">Request Refill</Button>
                </div>
              </div>
            </CardFooter>
          </Card>
          
          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Medication Reminders</AlertTitle>
            <AlertDescription>
              Remember to keep the school nurse updated with any changes to your child's medications. 
              All medications to be administered during school hours must be documented with the school health office.
            </AlertDescription>
          </Alert>
        </TabsContent>
        
        <TabsContent value="upcoming" className="space-y-4">
          {upcomingRecords.length > 0 ? (
            <div className="space-y-4">
              {upcomingRecords.map(record => (
                <Card key={record.id}>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{record.title}</CardTitle>
                        <CardDescription>
                          {record.description}
                        </CardDescription>
                      </div>
                      {getStatusBadge(record.status)}
                    </div>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Date</p>
                        <p className="font-medium">
                          {record.dueDate 
                            ? format(parseISO(record.dueDate), "MMMM d, yyyy") 
                            : format(parseISO(record.date), "MMMM d, yyyy")}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Provider</p>
                        <p className="font-medium">{record.provider || "Not specified"}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">For</p>
                        <p className="font-medium">
                          {Array.isArray(record.child) 
                            ? record.child.map(c => c === "emma" ? "Emma" : "Jacob").join(", ")
                            : record.child === "emma" ? "Emma" : "Jacob"}
                        </p>
                      </div>
                    </div>
                    
                    {record.notes && (
                      <div className="mt-4 p-3 bg-muted/50 rounded-md">
                        <p className="text-sm">{record.notes}</p>
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="border-t bg-muted/20 p-4 flex justify-between">
                    <Button variant="outline" size="sm">
                      <Calendar className="h-4 w-4 mr-1" />
                      Add to Calendar
                    </Button>
                    <Button>
                      {record.status === "action_required" ? "Take Action" : "View Details"}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center p-10 border rounded-lg">
              <div className="flex justify-center mb-4">
                <Calendar className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">No Upcoming Health Events</h3>
              <p className="text-muted-foreground">
                There are no upcoming health appointments or events scheduled at this time.
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Health Calendar</CardTitle>
            <CardDescription>Upcoming health appointments and events</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="border-t">
              <div className="divide-y">
                <div className="p-4 flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-1.5 rounded-md">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Flu Vaccination</p>
                      <p className="text-sm text-muted-foreground">August 15, 2025</p>
                      <p className="text-xs text-muted-foreground mt-1">Emma, Jacob</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Upcoming</Badge>
                </div>
                <div className="p-4 flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-1.5 rounded-md">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Sports Physical</p>
                      <p className="text-sm text-muted-foreground">July 30, 2025</p>
                      <p className="text-xs text-muted-foreground mt-1">Jacob</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Upcoming</Badge>
                </div>
                <div className="p-4 flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-1.5 rounded-md">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Vision Follow-Up Appointment</p>
                      <p className="text-sm text-muted-foreground">July 30, 2025</p>
                      <p className="text-xs text-muted-foreground mt-1">Jacob</p>
                    </div>
                  </div>
                  <Badge variant="destructive">Action Required</Badge>
                </div>
                <div className="p-4 flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-1.5 rounded-md">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Asthma Medication Renewal</p>
                      <p className="text-sm text-muted-foreground">August 1, 2025</p>
                      <p className="text-xs text-muted-foreground mt-1">Emma</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">Pending</Badge>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t bg-muted/20 p-4">
            <Button variant="outline" className="w-full">
              View Full Health Calendar
            </Button>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Health Resources</CardTitle>
            <CardDescription>Helpful information and contacts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-medium">School Health Office</h3>
              <p className="text-sm text-muted-foreground">
                Contact our school nurse for any health-related questions or concerns.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Button variant="link" className="p-0 h-auto">nurse@school.edu</Button>
                <span>•</span>
                <Button variant="link" className="p-0 h-auto">555-123-4567 ext. 2</Button>
              </div>
            </div>
            
            <Separator />
            
            <div className="space-y-2">
              <h3 className="font-medium">Health Forms</h3>
              <p className="text-sm text-muted-foreground">
                Access and download required health forms for school records.
              </p>
              <ul className="text-sm space-y-1">
                <li>
                  <Button variant="link" className="p-0 h-auto text-sm">Annual Health Update Form</Button>
                </li>
                <li>
                  <Button variant="link" className="p-0 h-auto text-sm">Medication Administration Form</Button>
                </li>
                <li>
                  <Button variant="link" className="p-0 h-auto text-sm">Immunization Record Form</Button>
                </li>
              </ul>
            </div>
            
            <Separator />
            
            <div className="space-y-2">
              <h3 className="font-medium">Health Guidelines</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• When to keep your child home from school</li>
                <li>• Food allergy policy</li>
                <li>• Medication at school guidelines</li>
                <li>• Required vaccinations</li>
              </ul>
              <Button variant="link" className="p-0 h-auto">View All Guidelines</Button>
            </div>
          </CardContent>
          <CardFooter className="border-t bg-muted/20 p-4">
            <Button variant="outline" className="w-full">
              <HelpCircle className="h-4 w-4 mr-1" />
              Health Support Center
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
