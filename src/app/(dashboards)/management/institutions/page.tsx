"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  Building,
  Building2,
  MapPin,
  Users,
  GraduationCap,
  DollarSign
} from "lucide-react";

export default function InstitutionsPage() {
  // Mock data for institutions
  const institutions = [
    {
      id: 1,
      name: "Oakridge Learning Academy",
      type: "Higher Education",
      location: "San Francisco, CA",
      students: 3245,
      faculty: 189,
      status: "Active",
      revenue: "$4.3M",
      established: 2008
    },
    {
      id: 2,
      name: "Westview Technical College",
      type: "Technical",
      location: "Austin, TX",
      students: 2780,
      faculty: 142,
      status: "Active",
      revenue: "$3.2M",
      established: 2010
    },
    {
      id: 3,
      name: "Northside University",
      type: "University",
      location: "Chicago, IL",
      students: 12450,
      faculty: 620,
      status: "Active",
      revenue: "$18.7M",
      established: 1986
    },
    {
      id: 4,
      name: "Eastpoint Community College",
      type: "Community College",
      location: "Boston, MA",
      students: 4320,
      faculty: 216,
      status: "Active",
      revenue: "$5.8M",
      established: 1992
    },
    {
      id: 5,
      name: "Summit Vocational Institute",
      type: "Vocational",
      location: "Denver, CO",
      students: 1870,
      faculty: 93,
      status: "Under Review",
      revenue: "$2.1M",
      established: 2015
    },
    {
      id: 6,
      name: "Pacific Coast Academy",
      type: "K-12",
      location: "Seattle, WA",
      students: 1560,
      faculty: 112,
      status: "Active",
      revenue: "$3.5M",
      established: 2006
    },
    {
      id: 7,
      name: "Southern Institute of Technology",
      type: "Technical",
      location: "Atlanta, GA",
      students: 3180,
      faculty: 158,
      status: "Probation",
      revenue: "$4.2M",
      established: 2001
    }
  ];

  // Mock data for summary cards
  const summaryData = {
    total: institutions.length,
    active: institutions.filter(i => i.status === "Active").length,
    underReview: institutions.filter(i => i.status === "Under Review").length,
    probation: institutions.filter(i => i.status === "Probation").length,
    totalStudents: institutions.reduce((acc, curr) => acc + curr.students, 0),
    totalFaculty: institutions.reduce((acc, curr) => acc + curr.faculty, 0),
  };

  const [searchTerm, setSearchTerm] = useState("");
  const filteredInstitutions = institutions.filter(institution =>
    institution.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    institution.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    institution.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold">Institutions</h1>
          <p className="text-muted-foreground">
            Manage all educational institutions in your network
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Institution
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Institutions
            </CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryData.total}</div>
            <p className="text-xs text-muted-foreground">
              Across {Object.keys(institutions.reduce((acc: Record<string, boolean>, curr) => {
                acc[curr.type] = true;
                return acc;
              }, {})).length} different types
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Institutions
            </CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryData.active}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((summaryData.active / summaryData.total) * 100)}% of total institutions
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Students
            </CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryData.totalStudents.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Avg {Math.round(summaryData.totalStudents / summaryData.total).toLocaleString()} per institution
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Faculty
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryData.totalFaculty.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Student-Faculty Ratio {Math.round(summaryData.totalStudents / summaryData.totalFaculty)}:1
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for different views */}
      <Tabs defaultValue="all" className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
          <TabsList>
            <TabsTrigger value="all">All Institutions</TabsTrigger>
            <TabsTrigger value="higher-ed">Higher Education</TabsTrigger>
            <TabsTrigger value="k12">K-12</TabsTrigger>
            <TabsTrigger value="technical">Technical</TabsTrigger>
          </TabsList>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search institutions..."
                className="pl-8 md:w-[200px] lg:w-[300px]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Institution</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Students</TableHead>
                    <TableHead>Faculty</TableHead>
                    <TableHead>Est.</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInstitutions.map((institution) => (
                    <TableRow key={institution.id}>
                      <TableCell className="font-medium">{institution.name}</TableCell>
                      <TableCell>{institution.type}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <MapPin className="mr-1 h-3 w-3 text-muted-foreground" />
                          {institution.location}
                        </div>
                      </TableCell>
                      <TableCell>{institution.students.toLocaleString()}</TableCell>
                      <TableCell>{institution.faculty}</TableCell>
                      <TableCell>{institution.established}</TableCell>
                      <TableCell>{institution.revenue}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            institution.status === "Active" ? "default" : 
                            institution.status === "Under Review" ? "outline" : "destructive"
                          }
                        >
                          {institution.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>View Reports</DropdownMenuItem>
                            <DropdownMenuItem>Change Status</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="higher-ed">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">Higher Education institutions view would be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="k12">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">K-12 institutions view would be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="technical">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">Technical institutions view would be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
