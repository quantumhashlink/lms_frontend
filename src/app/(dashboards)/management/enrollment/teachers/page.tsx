"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { UserPlus, Download, Filter } from "lucide-react";
import EnrollmentNavigation from "../components/enrollment-navigation";

// Mock data for teacher enrollments
const teachers = [
  { 
    id: "TCH001", 
    name: "Dr. Robert Chen", 
    email: "robert.chen@example.com", 
    department: "Computer Science", 
    status: "Active",
    joinDate: "2022-08-15",
    specialization: "Machine Learning" 
  },
  { 
    id: "TCH002", 
    name: "Prof. Sarah Williams", 
    email: "sarah.williams@example.com", 
    department: "Mathematics", 
    status: "Active",
    joinDate: "2021-06-20",
    specialization: "Abstract Algebra" 
  },
  { 
    id: "TCH003", 
    name: "Dr. James Thompson", 
    email: "james.thompson@example.com", 
    department: "Physics", 
    status: "Active",
    joinDate: "2023-01-10",
    specialization: "Quantum Mechanics" 
  },
  { 
    id: "TCH004", 
    name: "Dr. Maria Garcia", 
    email: "maria.garcia@example.com", 
    department: "English Literature", 
    status: "On Leave",
    joinDate: "2020-09-05",
    specialization: "Modern Poetry" 
  },
  { 
    id: "TCH005", 
    name: "Prof. Michael Johnson", 
    email: "michael.johnson@example.com", 
    department: "Biology", 
    status: "Active",
    joinDate: "2019-11-12",
    specialization: "Molecular Biology" 
  }
];

export default function TeachersPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Teacher Enrollments</h1>
          <p className="text-gray-500 mt-1">Manage faculty members and their qualifications</p>
        </div>
        <Button className="mt-4 md:mt-0" size="sm">
          <UserPlus className="mr-2 h-4 w-4" /> Add New Teacher
        </Button>
      </div>

      <EnrollmentNavigation />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Faculty</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">187</div>
            <p className="text-xs text-green-500 flex items-center mt-1">
              +2.4% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">New This Year</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-green-500 flex items-center mt-1">
              +8.7% from last year
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-amber-500 flex items-center mt-1">
              Pending review
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle>Faculty Directory</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Input
                  placeholder="Search faculty..."
                  className="w-64"
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" /> Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Specialization</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Join Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teachers.map((teacher) => (
                <TableRow key={teacher.id}>
                  <TableCell>{teacher.id}</TableCell>
                  <TableCell>{teacher.name}</TableCell>
                  <TableCell>{teacher.email}</TableCell>
                  <TableCell>{teacher.department}</TableCell>
                  <TableCell>{teacher.specialization}</TableCell>
                  <TableCell>
                    <span 
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        teacher.status === 'Active' ? 'bg-green-100 text-green-800' : 
                        teacher.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
                        teacher.status === 'On Leave' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {teacher.status}
                    </span>
                  </TableCell>
                  <TableCell>{teacher.joinDate}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">View</Button>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="flex items-center justify-end space-x-2 py-4">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
