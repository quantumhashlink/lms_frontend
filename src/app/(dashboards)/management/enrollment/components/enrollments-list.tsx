"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Search, Filter, UserX, FileEdit, Eye } from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

// Mock data for enrollment list
const enrollments = [
  {
    id: "ENR-001",
    name: "John Smith",
    email: "john.smith@example.com",
    role: "student",
    class: "Class 10",
    status: "active",
    enrollmentDate: "2025-07-15",
  },
  {
    id: "ENR-002",
    name: "Sarah Johnson",
    email: "sarah.j@example.com",
    role: "student",
    class: "Class 8",
    status: "active",
    enrollmentDate: "2025-07-18",
  },
  {
    id: "ENR-003",
    name: "Michael Brown",
    email: "michael.brown@example.com",
    role: "teacher",
    class: "Multiple",
    status: "pending",
    enrollmentDate: "2025-08-01",
  },
  {
    id: "ENR-004",
    name: "Emma Wilson",
    email: "emma.w@example.com",
    role: "student",
    class: "Class 12",
    status: "active",
    enrollmentDate: "2025-07-25",
  },
  {
    id: "ENR-005",
    name: "Robert Garcia",
    email: "robert.g@example.com",
    role: "teacher",
    class: "Multiple",
    status: "active",
    enrollmentDate: "2025-06-30",
  },
  {
    id: "ENR-006",
    name: "Jessica Lee",
    email: "jessica.lee@example.com",
    role: "student",
    class: "Class 9",
    status: "inactive",
    enrollmentDate: "2025-05-20",
  },
];

export default function EnrollmentsList() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Manage Enrollments</CardTitle>
        <CardDescription>View and manage all student and teacher enrollments</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <Input className="pl-8" placeholder="Search enrollments..." />
          </div>
          <div className="flex gap-2">
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="student">Students</SelectItem>
                <SelectItem value="teacher">Teachers</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Enrollments Table */}
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {enrollments.map((enrollment) => (
                <TableRow key={enrollment.id}>
                  <TableCell className="font-medium">{enrollment.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{enrollment.name}</div>
                      <div className="text-xs text-gray-500">{enrollment.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={enrollment.role === "student" ? "outline" : "secondary"}>
                      {enrollment.role === "student" ? "Student" : "Teacher"}
                    </Badge>
                  </TableCell>
                  <TableCell>{enrollment.class}</TableCell>
                  <TableCell>
                    <Badge variant={
                      enrollment.status === "active" ? "secondary" : 
                      enrollment.status === "pending" ? "warning" : 
                      "destructive"
                    }>
                      {enrollment.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{enrollment.enrollmentDate}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <FileEdit className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                          <UserX className="mr-2 h-4 w-4" /> Deactivate
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-gray-500">
            Showing 1-6 of 42 enrollments
          </p>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
