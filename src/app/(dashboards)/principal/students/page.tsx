"use client"

import { useState } from "react"
import { format } from "date-fns"
import { ChevronDown, Download, FileText, Filter, Plus, Search, SlidersHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
// Update the import path below if your Popover component is located elsewhere
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
// If the error persists, check if the file exists at src/components/ui/popover.tsx or .js
// If not, you may need to create the Popover component or install it via your UI library

type Student = {
  id: string
  name: string
  grade: string
  section: string
  attendance: string
  gpa: string
  status: string
  guardian: string
  contact: string
  enrollmentDate: string
  lastActivity: string
}

const students: Student[] = [
  {
    id: "ST001",
    name: "Alex Johnson",
    grade: "9th",
    section: "A",
    attendance: "93%",
    gpa: "3.8",
    status: "Active",
    guardian: "Sarah Johnson",
    contact: "+1 (555) 123-4567",
    enrollmentDate: "2023-09-05",
    lastActivity: "2023-11-10"
  },
  {
    id: "ST002",
    name: "Maya Patel",
    grade: "10th",
    section: "B",
    attendance: "97%",
    gpa: "4.0",
    status: "Active",
    guardian: "Raj Patel",
    contact: "+1 (555) 234-5678",
    enrollmentDate: "2022-09-03",
    lastActivity: "2023-11-12"
  },
  {
    id: "ST003",
    name: "Tyler Washington",
    grade: "11th",
    section: "A",
    attendance: "87%",
    gpa: "3.2",
    status: "At Risk",
    guardian: "Michelle Washington",
    contact: "+1 (555) 345-6789",
    enrollmentDate: "2021-09-07",
    lastActivity: "2023-11-09"
  },
  {
    id: "ST004",
    name: "Sophia Rodriguez",
    grade: "9th",
    section: "C",
    attendance: "95%",
    gpa: "3.9",
    status: "Active",
    guardian: "Carlos Rodriguez",
    contact: "+1 (555) 456-7890",
    enrollmentDate: "2023-09-05",
    lastActivity: "2023-11-12"
  },
  {
    id: "ST005",
    name: "Ethan Kim",
    grade: "12th",
    section: "B",
    attendance: "90%",
    gpa: "3.7",
    status: "Active",
    guardian: "Jessica Kim",
    contact: "+1 (555) 567-8901",
    enrollmentDate: "2020-09-02",
    lastActivity: "2023-11-11"
  },
  {
    id: "ST006",
    name: "Zoe Carter",
    grade: "10th",
    section: "A",
    attendance: "85%",
    gpa: "3.0",
    status: "At Risk",
    guardian: "Thomas Carter",
    contact: "+1 (555) 678-9012",
    enrollmentDate: "2022-09-03",
    lastActivity: "2023-11-08"
  },
  {
    id: "ST007",
    name: "Isaiah Williams",
    grade: "11th",
    section: "C",
    attendance: "92%",
    gpa: "3.5",
    status: "Active",
    guardian: "Denise Williams",
    contact: "+1 (555) 789-0123",
    enrollmentDate: "2021-09-07",
    lastActivity: "2023-11-11"
  },
  {
    id: "ST008",
    name: "Emma Chen",
    grade: "9th",
    section: "B",
    attendance: "94%",
    gpa: "3.6",
    status: "Active",
    guardian: "Wei Chen",
    contact: "+1 (555) 890-1234",
    enrollmentDate: "2023-09-05",
    lastActivity: "2023-11-10"
  }
];

// Add missing arrays for grades, sections, and statuses
const grades = [
  "All Grades",
  "9th",
  "10th",
  "11th",
  "12th"
];

const sections = [
  "All Sections",
  "A",
  "B",
  "C"
];

const statuses = [
  "All Statuses",
  "Active",
  "At Risk"
];

export default function StudentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedGrade, setSelectedGrade] = useState("All Grades")
  const [selectedSection, setSelectedSection] = useState("All Sections")
  const [selectedStatus, setSelectedStatus] = useState("All Statuses")
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  
  const filteredStudents = students.filter((student) => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          student.id.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesGrade = selectedGrade === "All Grades" || student.grade === selectedGrade
    const matchesSection = selectedSection === "All Sections" || student.section === selectedSection
    const matchesStatus = selectedStatus === "All Statuses" || student.status === selectedStatus
    
    return matchesSearch && matchesGrade && matchesSection && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Student Management</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <FileText className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Add Student
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Students Directory</CardTitle>
          <CardDescription>
            Manage students, view profiles, and track performance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6 items-start md:items-center">
            <div className="relative w-full md:w-1/3">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search students..."
                className="w-full pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Grade" />
                </SelectTrigger>
                <SelectContent>
                  {grades.map((grade) => (
                    <SelectItem key={grade} value={grade}>
                      {grade}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={selectedSection} onValueChange={setSelectedSection}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Section" />
                </SelectTrigger>
                <SelectContent>
                  {sections.map((section) => (
                    <SelectItem key={section} value={section}>
                      {section}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Filter className="mr-2 h-4 w-4" />
                    More Filters
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80">
                  <div className="space-y-4">
                    <h4 className="font-medium">Advanced Filters</h4>
                    <div className="space-y-2">
                      <Label htmlFor="attendance">Minimum Attendance</Label>
                      <Select>
                        <SelectTrigger id="attendance">
                          <SelectValue placeholder="Any" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">Any</SelectItem>
                          <SelectItem value="90">90% or above</SelectItem>
                          <SelectItem value="80">80% or above</SelectItem>
                          <SelectItem value="70">70% or above</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gpa">Minimum GPA</Label>
                      <Select>
                        <SelectTrigger id="gpa">
                          <SelectValue placeholder="Any" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">Any</SelectItem>
                          <SelectItem value="3.5">3.5 or above</SelectItem>
                          <SelectItem value="3.0">3.0 or above</SelectItem>
                          <SelectItem value="2.5">2.5 or above</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="pt-2">
                      <Button className="w-full">Apply Filters</Button>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Section</TableHead>
                  <TableHead>Attendance</TableHead>
                  <TableHead>GPA</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium">{student.id}</TableCell>
                      <TableCell>{student.name}</TableCell>
                      <TableCell>{student.grade}</TableCell>
                      <TableCell>{student.section}</TableCell>
                      <TableCell>{student.attendance}</TableCell>
                      <TableCell>{student.gpa}</TableCell>
                      <TableCell>
                        <Badge variant={student.status === "Active" ? "outline" : "destructive"}>
                          {student.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => setSelectedStudent(student)}
                            >
                              View
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Student Profile</DialogTitle>
                              <DialogDescription>
                                Detailed information about {selectedStudent?.name}
                              </DialogDescription>
                            </DialogHeader>
                            {selectedStudent && (
                              <Tabs defaultValue="overview" className="w-full">
                                <TabsList className="grid grid-cols-4 mb-4">
                                  <TabsTrigger value="overview">Overview</TabsTrigger>
                                  <TabsTrigger value="academic">Academic</TabsTrigger>
                                  <TabsTrigger value="attendance">Attendance</TabsTrigger>
                                  <TabsTrigger value="guardian">Guardian</TabsTrigger>
                                </TabsList>

                                <TabsContent value="overview" className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                      <Label className="text-muted-foreground">Student ID</Label>
                                      <div className="font-medium">{selectedStudent.id}</div>
                                    </div>
                                    <div className="space-y-1">
                                      <Label className="text-muted-foreground">Full Name</Label>
                                      <div className="font-medium">{selectedStudent.name}</div>
                                    </div>
                                    <div className="space-y-1">
                                      <Label className="text-muted-foreground">Grade & Section</Label>
                                      <div className="font-medium">{selectedStudent.grade} - Section {selectedStudent.section}</div>
                                    </div>
                                    <div className="space-y-1">
                                      <Label className="text-muted-foreground">Status</Label>
                                      <div>
                                        <Badge variant={selectedStudent.status === "Active" ? "outline" : "destructive"}>
                                          {selectedStudent.status}
                                        </Badge>
                                      </div>
                                    </div>
                                    <div className="space-y-1">
                                      <Label className="text-muted-foreground">Enrollment Date</Label>
                                      <div className="font-medium">
                                        {format(new Date(selectedStudent.enrollmentDate), "MMMM d, yyyy")}
                                      </div>
                                    </div>
                                    <div className="space-y-1">
                                      <Label className="text-muted-foreground">Last Activity</Label>
                                      <div className="font-medium">
                                        {format(new Date(selectedStudent.lastActivity), "MMMM d, yyyy")}
                                      </div>
                                    </div>
                                  </div>
                                </TabsContent>

                                <TabsContent value="academic" className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                      <Label className="text-muted-foreground">Current GPA</Label>
                                      <div className="font-medium">{selectedStudent.gpa}</div>
                                    </div>
                                    <div className="space-y-1">
                                      <Label className="text-muted-foreground">Performance Trend</Label>
                                      <div className="font-medium">Improving</div>
                                    </div>
                                  </div>
                                  <div className="space-y-2">
                                    <Label className="text-muted-foreground">Current Courses</Label>
                                    <div className="rounded-md border p-4">
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <div className="flex justify-between p-2 bg-muted rounded-md">
                                          <span>Mathematics</span>
                                          <Badge>A</Badge>
                                        </div>
                                        <div className="flex justify-between p-2 bg-muted rounded-md">
                                          <span>Science</span>
                                          <Badge>B+</Badge>
                                        </div>
                                        <div className="flex justify-between p-2 bg-muted rounded-md">
                                          <span>Language Arts</span>
                                          <Badge>A-</Badge>
                                        </div>
                                        <div className="flex justify-between p-2 bg-muted rounded-md">
                                          <span>Social Studies</span>
                                          <Badge>B</Badge>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </TabsContent>

                                <TabsContent value="attendance" className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                      <Label className="text-muted-foreground">Current Attendance</Label>
                                      <div className="font-medium">{selectedStudent.attendance}</div>
                                    </div>
                                    <div className="space-y-1">
                                      <Label className="text-muted-foreground">Trend</Label>
                                      <div className="font-medium">Consistent</div>
                                    </div>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex justify-between">
                                      <Label className="text-muted-foreground">Attendance History</Label>
                                      <Button variant="outline" size="sm">
                                        <Download className="mr-2 h-3 w-3" />
                                        Download Report
                                      </Button>
                                    </div>
                                    <div className="rounded-md border p-4">
                                      <div className="text-sm text-muted-foreground mb-2">Last 30 days</div>
                                      <div className="grid grid-cols-6 gap-1">
                                        {Array.from({length: 30}).map((_, i) => (
                                          <div 
                                            key={i} 
                                            className={`h-6 rounded-sm ${
                                              Math.random() > 0.1 ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'
                                            }`}
                                            title={`Day ${i + 1}: ${Math.random() > 0.1 ? 'Present' : 'Absent'}`}
                                          ></div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </TabsContent>

                                <TabsContent value="guardian" className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                      <Label className="text-muted-foreground">Guardian Name</Label>
                                      <div className="font-medium">{selectedStudent.guardian}</div>
                                    </div>
                                    <div className="space-y-1">
                                      <Label className="text-muted-foreground">Contact Number</Label>
                                      <div className="font-medium">{selectedStudent.contact}</div>
                                    </div>
                                    <div className="space-y-1">
                                      <Label className="text-muted-foreground">Relationship</Label>
                                      <div className="font-medium">Parent</div>
                                    </div>
                                    <div className="space-y-1">
                                      <Label className="text-muted-foreground">Communication Preference</Label>
                                      <div className="font-medium">Email & Phone</div>
                                    </div>
                                  </div>
                                  <div className="flex justify-between mt-4">
                                    <Button variant="outline">Message Guardian</Button>
                                    <Button variant="outline">Schedule Meeting</Button>
                                  </div>
                                </TabsContent>
                              </Tabs>
                            )}
                            <div className="flex justify-between mt-4">
                              <Button variant="outline">Edit Student</Button>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="outline">
                                    Actions <ChevronDown className="ml-2 h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>View Academic Record</DropdownMenuItem>
                                  <DropdownMenuItem>Generate Report Card</DropdownMenuItem>
                                  <DropdownMenuItem>Manage Schedule</DropdownMenuItem>
                                  <DropdownMenuItem className="text-red-600">Change Status</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-4">
                      No students match your search criteria.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          
          {filteredStudents.length > 0 && (
            <div className="flex items-center justify-end space-x-2 py-4">
              <Button variant="outline" size="sm" disabled>
                Previous
              </Button>
              <Button variant="outline" size="sm" className="px-4 font-medium">
                1
              </Button>
              <Button variant="outline" size="sm" disabled>
                Next
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
