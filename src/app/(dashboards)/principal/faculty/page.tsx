"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Search, 
  PlusCircle, 
  Filter, 
  Download, 
  Mail, 
  Phone, 
  UserPlus, 
  Star, 
  FileText, 
  Clock, 
  GraduationCap,
  CalendarCheck,
  Users,
  Award,
  Edit,
  Trash2,
  Eye,
  ChevronDown,
  Check,
  MoreHorizontal
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";

interface FacultyMember {
  id: string;
  name: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  joinDate: string;
  status: "active" | "on_leave" | "sabbatical" | "retired";
  education: string;
  certifications: string[];
  subjects: string[];
  rating: number;
  reviews: number;
  lastEvaluation?: string;
  classes: number;
  students: number;
  avatar?: string;
}

interface Department {
  id: string;
  name: string;
  head: string;
  members: number;
  description: string;
}

export default function FacultyPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  
  // Sample faculty data
  const facultyMembers: FacultyMember[] = [
    {
      id: "FM001",
      name: "Dr. Sarah Thompson",
      position: "Department Head",
      department: "Mathematics",
      email: "s.thompson@school.edu",
      phone: "(555) 123-4567",
      joinDate: "2018-08-15",
      status: "active",
      education: "Ph.D. in Mathematics, University of Michigan",
      certifications: ["National Board Certification", "Advanced Mathematics Teaching"],
      subjects: ["AP Calculus", "Statistics", "Algebra II"],
      rating: 4.8,
      reviews: 45,
      lastEvaluation: "2025-05-12",
      classes: 4,
      students: 87,
      avatar: "/avatars/faculty1.png"
    },
    {
      id: "FM002",
      name: "Michael Rodriguez",
      position: "Senior Teacher",
      department: "Science",
      email: "m.rodriguez@school.edu",
      phone: "(555) 234-5678",
      joinDate: "2017-09-01",
      status: "active",
      education: "M.S. in Physics, Stanford University",
      certifications: ["Science Education Certification", "Laboratory Safety"],
      subjects: ["Physics", "AP Physics", "Earth Science"],
      rating: 4.6,
      reviews: 38,
      lastEvaluation: "2025-04-28",
      classes: 5,
      students: 112,
      avatar: "/avatars/faculty2.png"
    },
    {
      id: "FM003",
      name: "Dr. Emma Wilson",
      position: "Department Head",
      department: "English",
      email: "e.wilson@school.edu",
      phone: "(555) 345-6789",
      joinDate: "2016-08-20",
      status: "active",
      education: "Ph.D. in English Literature, Columbia University",
      certifications: ["Language Arts Specialist", "Curriculum Development"],
      subjects: ["AP English Literature", "Creative Writing", "English 11"],
      rating: 4.7,
      reviews: 52,
      lastEvaluation: "2025-05-08",
      classes: 4,
      students: 94,
      avatar: "/avatars/faculty3.png"
    },
    {
      id: "FM004",
      name: "David Chen",
      position: "Teacher",
      department: "History",
      email: "d.chen@school.edu",
      phone: "(555) 456-7890",
      joinDate: "2019-08-25",
      status: "active",
      education: "M.A. in History, UCLA",
      certifications: ["Social Studies Certification"],
      subjects: ["U.S. History", "World History", "AP Government"],
      rating: 4.5,
      reviews: 31,
      lastEvaluation: "2025-04-15",
      classes: 5,
      students: 118,
      avatar: "/avatars/faculty4.png"
    },
    {
      id: "FM005",
      name: "Jennifer Lee",
      position: "Teacher",
      department: "Art",
      email: "j.lee@school.edu",
      phone: "(555) 567-8901",
      joinDate: "2020-08-18",
      status: "active",
      education: "M.F.A. in Fine Arts, Rhode Island School of Design",
      certifications: ["Visual Arts Teaching", "Digital Media"],
      subjects: ["Studio Art", "Digital Design", "Art History"],
      rating: 4.9,
      reviews: 27,
      lastEvaluation: "2025-05-01",
      classes: 4,
      students: 76,
      avatar: "/avatars/faculty5.png"
    },
    {
      id: "FM006",
      name: "Robert Johnson",
      position: "Teacher",
      department: "Physical Education",
      email: "r.johnson@school.edu",
      phone: "(555) 678-9012",
      joinDate: "2018-08-15",
      status: "on_leave",
      education: "B.S. in Physical Education, Ohio State University",
      certifications: ["Athletic Training", "Health Education"],
      subjects: ["Physical Education", "Health", "Team Sports"],
      rating: 4.4,
      reviews: 33,
      lastEvaluation: "2025-03-20",
      classes: 6,
      students: 145,
      avatar: "/avatars/faculty6.png"
    },
    {
      id: "FM007",
      name: "Dr. Maria Garcia",
      position: "Department Head",
      department: "Foreign Languages",
      email: "m.garcia@school.edu",
      phone: "(555) 789-0123",
      joinDate: "2017-08-10",
      status: "active",
      education: "Ph.D. in Spanish Literature, University of Barcelona",
      certifications: ["Language Proficiency", "International Baccalaureate"],
      subjects: ["AP Spanish", "Spanish III", "Spanish IV"],
      rating: 4.7,
      reviews: 42,
      lastEvaluation: "2025-05-06",
      classes: 4,
      students: 82,
      avatar: "/avatars/faculty7.png"
    },
    {
      id: "FM008",
      name: "Dr. James Wilson",
      position: "Senior Teacher",
      department: "Science",
      email: "j.wilson@school.edu",
      phone: "(555) 890-1234",
      joinDate: "2016-08-22",
      status: "sabbatical",
      education: "Ph.D. in Chemistry, MIT",
      certifications: ["Advanced Science Education", "Laboratory Management"],
      subjects: ["AP Chemistry", "Organic Chemistry", "Environmental Science"],
      rating: 4.8,
      reviews: 36,
      lastEvaluation: "2025-02-15",
      classes: 0,
      students: 0,
      avatar: "/avatars/faculty8.png"
    },
  ];
  
  // Sample departments data
  const departments: Department[] = [
    {
      id: "DEPT1",
      name: "Mathematics",
      head: "Dr. Sarah Thompson",
      members: 8,
      description: "Algebra, Geometry, Calculus, Statistics, and other mathematics courses"
    },
    {
      id: "DEPT2",
      name: "Science",
      head: "Dr. Alan Foster",
      members: 12,
      description: "Physics, Chemistry, Biology, Environmental Science courses"
    },
    {
      id: "DEPT3",
      name: "English",
      head: "Dr. Emma Wilson",
      members: 10,
      description: "Literature, Writing, Speech, and Language Arts courses"
    },
    {
      id: "DEPT4",
      name: "History",
      head: "Prof. Richard Brown",
      members: 7,
      description: "U.S. History, World History, Government, Economics courses"
    },
    {
      id: "DEPT5",
      name: "Foreign Languages",
      head: "Dr. Maria Garcia",
      members: 6,
      description: "Spanish, French, German, Chinese, and other language courses"
    },
    {
      id: "DEPT6",
      name: "Art",
      head: "Katherine Williams",
      members: 4,
      description: "Studio Art, Digital Design, Photography, Art History courses"
    },
    {
      id: "DEPT7",
      name: "Physical Education",
      head: "Thomas Miller",
      members: 5,
      description: "Health, Physical Education, Team Sports, and Wellness courses"
    }
  ];
  
  // Filter faculty based on search, status, and department
  const filteredFaculty = facultyMembers.filter(member => {
    const matchesSearch = 
      searchQuery === "" || 
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.department.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesStatus = 
      statusFilter === "all" || 
      member.status === statusFilter;
      
    const matchesDepartment = 
      departmentFilter === "all" || 
      member.department === departmentFilter;
      
    return matchesSearch && matchesStatus && matchesDepartment;
  });
  
  // Get badge for faculty status
  const getStatusBadge = (status: string) => {
    switch(status) {
      case "active":
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Active</Badge>;
      case "on_leave":
        return <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">On Leave</Badge>;
      case "sabbatical":
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Sabbatical</Badge>;
      case "retired":
        return <Badge variant="outline" className="bg-slate-100 text-slate-700 border-slate-200">Retired</Badge>;
      default:
        return null;
    }
  };
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Faculty Management</h1>
        <p className="text-muted-foreground">
          Manage teachers, staff, and academic departments
        </p>
      </div>
      
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-1 sm:grid-cols-4 h-auto">
            <TabsTrigger value="all" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none py-3">All Faculty</TabsTrigger>
            <TabsTrigger value="departments" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none py-3">Departments</TabsTrigger>
            <TabsTrigger value="evaluations" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none py-3">Evaluations</TabsTrigger>
            <TabsTrigger value="professional" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none py-3">Professional Dev</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      <TabsContent value="all" className="mt-0 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="flex flex-1 items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search faculty by name, position, or department..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="on_leave">On Leave</SelectItem>
                <SelectItem value="sabbatical">Sabbatical</SelectItem>
                <SelectItem value="retired">Retired</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map((dept) => (
                  <SelectItem key={dept.id} value={dept.name}>{dept.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add Faculty
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Faculty Member</DialogTitle>
                  <DialogDescription>
                    Enter the details for the new faculty member. Required fields are marked with an asterisk.
                  </DialogDescription>
                </DialogHeader>
                
                {/* Form fields would go here in a real implementation */}
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="name" className="text-right text-sm">Name*</label>
                    <Input id="name" placeholder="Full name" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="email" className="text-right text-sm">Email*</label>
                    <Input id="email" placeholder="Email address" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="department" className="text-right text-sm">Department*</label>
                    <Select>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((dept) => (
                          <SelectItem key={dept.id} value={dept.name}>{dept.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="position" className="text-right text-sm">Position*</label>
                    <Input id="position" placeholder="Position title" className="col-span-3" />
                  </div>
                </div>
                
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button type="submit">Add Faculty</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Faculty Members</CardTitle>
            <CardDescription>
              {filteredFaculty.length} faculty members {departmentFilter !== "all" ? `in ${departmentFilter}` : ""}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead>Classes</TableHead>
                  <TableHead>Students</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFaculty.length > 0 ? (
                  filteredFaculty.map((faculty) => (
                    <TableRow key={faculty.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarImage src={faculty.avatar} alt={faculty.name} />
                            <AvatarFallback>{faculty.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{faculty.name}</div>
                            <div className="text-sm text-muted-foreground">{faculty.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{faculty.department}</TableCell>
                      <TableCell>{faculty.position}</TableCell>
                      <TableCell>{faculty.classes}</TableCell>
                      <TableCell>{faculty.students}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-amber-500 mr-1" />
                          <span>{faculty.rating}</span>
                          <span className="text-muted-foreground text-xs ml-1">({faculty.reviews})</span>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(faculty.status)}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Actions</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              View Evaluations
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                              <Mail className="h-4 w-4 mr-2" />
                              Send Email
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Award className="h-4 w-4 mr-2" />
                              Performance Review
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center">
                      No faculty members found matching your criteria
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter className="border-t bg-muted/20 p-4 flex justify-between">
            <div className="text-sm text-muted-foreground">
              Showing {filteredFaculty.length} of {facultyMembers.length} faculty members
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Mail className="h-4 w-4 mr-1" />
                Email Selected
              </Button>
            </div>
          </CardFooter>
        </Card>
      </TabsContent>
      
      <TabsContent value="departments" className="mt-0 space-y-4">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept) => (
            <Card key={dept.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{dept.name}</CardTitle>
                    <CardDescription>{dept.members} faculty members</CardDescription>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Actions</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>View Department Details</DropdownMenuItem>
                      <DropdownMenuItem>Edit Department</DropdownMenuItem>
                      <DropdownMenuItem>View Faculty Members</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Department Performance</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-sm">
                    <span className="font-medium">Department Head: </span>
                    {dept.head}
                  </div>
                  <p className="text-sm text-muted-foreground">{dept.description}</p>
                  
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm">Faculty Evaluation Rate</span>
                      <span className="text-sm font-medium">92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    <Badge variant="secondary">5 Courses</Badge>
                    <Badge variant="secondary">12 Classes</Badge>
                    <Badge variant="secondary">258 Students</Badge>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t p-4">
                <Button variant="outline" className="w-full">View Department</Button>
              </CardFooter>
            </Card>
          ))}
          
          {/* Add New Department Card */}
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center h-full min-h-[200px]">
              <PlusCircle className="h-8 w-8 text-muted-foreground mb-2" />
              <h3 className="font-medium mb-1">Add New Department</h3>
              <p className="text-sm text-muted-foreground text-center mb-4">
                Create a new academic department
              </p>
              <Button>Add Department</Button>
            </CardContent>
          </Card>
        </div>
      </TabsContent>
      
      <TabsContent value="evaluations" className="mt-0 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Faculty Evaluation Overview</CardTitle>
            <CardDescription>Track and manage faculty evaluations and performance reviews</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 grid-cols-1 md:grid-cols-3 mb-6">
              <div className="p-4 border rounded-md">
                <div className="text-2xl font-bold mb-1">87%</div>
                <div className="text-sm text-muted-foreground">Evaluations Completed</div>
                <Progress value={87} className="h-2 mt-2" />
              </div>
              
              <div className="p-4 border rounded-md">
                <div className="text-2xl font-bold mb-1">4.6/5.0</div>
                <div className="text-sm text-muted-foreground">Average Faculty Rating</div>
                <div className="flex mt-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`h-4 w-4 ${star <= 4 ? "text-amber-500" : "text-amber-500 opacity-50"}`} />
                  ))}
                </div>
              </div>
              
              <div className="p-4 border rounded-md">
                <div className="text-2xl font-bold mb-1">12</div>
                <div className="text-sm text-muted-foreground">Evaluations Due This Month</div>
                <div className="flex items-center mt-2 text-amber-600">
                  <Clock className="h-4 w-4 mr-1" />
                  <span className="text-xs">Next due: July 25, 2025</span>
                </div>
              </div>
            </div>
            
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Teacher Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Last Evaluation</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Next Review</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {facultyMembers
                  .sort((a, b) => 
                    a.lastEvaluation && b.lastEvaluation 
                      ? new Date(b.lastEvaluation).getTime() - new Date(a.lastEvaluation).getTime()
                      : 0
                  )
                  .slice(0, 5)
                  .map((faculty) => (
                    <TableRow key={faculty.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={faculty.avatar} alt={faculty.name} />
                            <AvatarFallback>{faculty.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                          </Avatar>
                          <div>{faculty.name}</div>
                        </div>
                      </TableCell>
                      <TableCell>{faculty.department}</TableCell>
                      <TableCell>
                        {faculty.lastEvaluation 
                          ? format(new Date(faculty.lastEvaluation), "MMM d, yyyy")
                          : "Not evaluated"
                        }
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-amber-500 mr-1" />
                          <span>{faculty.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {faculty.lastEvaluation 
                          ? format(new Date(new Date(faculty.lastEvaluation).setMonth(new Date(faculty.lastEvaluation).getMonth() + 6)), "MMM d, yyyy")
                          : "N/A"
                        }
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm">
                          <FileText className="h-4 w-4 mr-1" />
                          View Report
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                }
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter className="border-t p-4">
            <Button variant="outline" className="w-full">View All Evaluations</Button>
          </CardFooter>
        </Card>
        
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Evaluations</CardTitle>
              <CardDescription>Faculty reviews scheduled in the next 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {facultyMembers.slice(0, 3).map((faculty, index) => (
                  <div key={faculty.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={faculty.avatar} alt={faculty.name} />
                        <AvatarFallback>{faculty.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{faculty.name}</div>
                        <div className="text-sm text-muted-foreground">{faculty.department}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{format(new Date(2025, 6, 24 + index * 2), "MMM d, yyyy")}</div>
                      <div className="text-xs text-muted-foreground">Scheduled</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="border-t p-4">
              <Button variant="outline" className="w-full">Schedule Evaluation</Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Evaluation Templates</CardTitle>
              <CardDescription>Standard forms and rubrics for faculty assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b pb-3">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-blue-600 mr-2" />
                    <div>
                      <div className="font-medium">Classroom Observation Form</div>
                      <div className="text-xs text-muted-foreground">Last updated: June 10, 2025</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">View</Button>
                </div>
                
                <div className="flex items-center justify-between border-b pb-3">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-blue-600 mr-2" />
                    <div>
                      <div className="font-medium">Professional Growth Assessment</div>
                      <div className="text-xs text-muted-foreground">Last updated: May 22, 2025</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">View</Button>
                </div>
                
                <div className="flex items-center justify-between border-b pb-3">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-blue-600 mr-2" />
                    <div>
                      <div className="font-medium">Department Head Evaluation</div>
                      <div className="text-xs text-muted-foreground">Last updated: June 5, 2025</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">View</Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-blue-600 mr-2" />
                    <div>
                      <div className="font-medium">Student Feedback Survey</div>
                      <div className="text-xs text-muted-foreground">Last updated: July 1, 2025</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">View</Button>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t p-4">
              <Button variant="outline" className="w-full">Create New Template</Button>
            </CardFooter>
          </Card>
        </div>
      </TabsContent>
      
      <TabsContent value="professional" className="mt-0 space-y-4">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Professional Development Overview</CardTitle>
              <CardDescription>Faculty continuing education and training</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Annual PD Requirements Completion</span>
                    <span className="text-sm font-medium">78%</span>
                  </div>
                  <Progress value={78} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-2">
                    68 of 87 faculty members have completed required hours
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Department-Specific Training</span>
                    <span className="text-sm font-medium">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-2">
                    57 of 87 faculty members have completed training
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Technology Integration Program</span>
                    <span className="text-sm font-medium">82%</span>
                  </div>
                  <Progress value={82} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-2">
                    71 of 87 faculty members have completed training
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-2 pt-4">
                  <div className="text-center p-4 border rounded-md">
                    <div className="text-2xl font-bold">24</div>
                    <div className="text-sm text-muted-foreground">Upcoming Workshops</div>
                  </div>
                  <div className="text-center p-4 border rounded-md">
                    <div className="text-2xl font-bold">18</div>
                    <div className="text-sm text-muted-foreground">Current Certifications</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Upcoming Professional Development</CardTitle>
              <CardDescription>Scheduled workshops, seminars, and training sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Event</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Enrollment</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <div className="font-medium">Technology Integration Workshop</div>
                      <div className="text-sm text-muted-foreground">Advanced classroom technology tools</div>
                    </TableCell>
                    <TableCell>July 28, 2025</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Technology</Badge>
                    </TableCell>
                    <TableCell>24/30</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">Manage</Button>
                    </TableCell>
                  </TableRow>
                  
                  <TableRow>
                    <TableCell>
                      <div className="font-medium">Curriculum Design Seminar</div>
                      <div className="text-sm text-muted-foreground">Standards-aligned curriculum development</div>
                    </TableCell>
                    <TableCell>August 5, 2025</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">Curriculum</Badge>
                    </TableCell>
                    <TableCell>18/25</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">Manage</Button>
                    </TableCell>
                  </TableRow>
                  
                  <TableRow>
                    <TableCell>
                      <div className="font-medium">Inclusive Teaching Practices</div>
                      <div className="text-sm text-muted-foreground">Strategies for diverse classrooms</div>
                    </TableCell>
                    <TableCell>August 12, 2025</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Pedagogy</Badge>
                    </TableCell>
                    <TableCell>32/40</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">Manage</Button>
                    </TableCell>
                  </TableRow>
                  
                  <TableRow>
                    <TableCell>
                      <div className="font-medium">Data-Driven Instruction</div>
                      <div className="text-sm text-muted-foreground">Using assessment data to inform teaching</div>
                    </TableCell>
                    <TableCell>August 18, 2025</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">Assessment</Badge>
                    </TableCell>
                    <TableCell>15/30</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">Manage</Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="border-t p-4">
              <Button className="w-full">
                <PlusCircle className="h-4 w-4 mr-2" />
                Create New PD Event
              </Button>
            </CardFooter>
          </Card>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Faculty Professional Development Compliance</CardTitle>
            <CardDescription>Required training and certification progress by department</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Department</TableHead>
                  <TableHead>Required Hours</TableHead>
                  <TableHead>Avg. Completed</TableHead>
                  <TableHead>Compliance Rate</TableHead>
                  <TableHead>Faculty Certified</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {departments.map((dept, index) => {
                  const randomPercentage = Math.floor(70 + Math.random() * 25);
                  const certified = Math.floor((randomPercentage / 100) * dept.members);
                  
                  return (
                    <TableRow key={dept.id}>
                      <TableCell>
                        <div className="font-medium">{dept.name}</div>
                      </TableCell>
                      <TableCell>30 hours</TableCell>
                      <TableCell>{Math.floor(20 + Math.random() * 15)} hours</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={randomPercentage} className="h-2 w-24" />
                          <span>{randomPercentage}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{certified} of {dept.members}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter className="border-t p-4 flex justify-between">
            <div className="text-sm text-muted-foreground">
              Data last updated: July 22, 2025
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button>
                <Mail className="h-4 w-4 mr-2" />
                Send Reminders
              </Button>
            </div>
          </CardFooter>
        </Card>
      </TabsContent>
    </div>
  );
}
