"use client"

import { useState } from "react"
import { format } from "date-fns"
import { AlertCircle, CheckCircle, Download, FilePlus, Filter, MoreHorizontal, Plus, Search } from "lucide-react"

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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Textarea } from "@/components/ui/textarea"
import { useForm } from "react-hook-form"

// Mock data for resources
const resources = [
  {
    id: "RES001",
    name: "Science Laboratory Equipment",
    type: "Equipment",
    department: "Science",
    status: "Available",
    quantity: 24,
    lastChecked: "2023-10-15",
    condition: "Good"
  },
  {
    id: "RES002",
    name: "School Chromebooks",
    type: "Technology",
    department: "IT",
    status: "Low Stock",
    quantity: 12,
    lastChecked: "2023-11-05",
    condition: "Fair"
  },
  {
    id: "RES003",
    name: "Gymnasium Equipment",
    type: "Equipment",
    department: "Physical Education",
    status: "Available",
    quantity: 35,
    lastChecked: "2023-09-22",
    condition: "Good"
  },
  {
    id: "RES004",
    name: "Art Supplies",
    type: "Supplies",
    department: "Arts",
    status: "Low Stock",
    quantity: 18,
    lastChecked: "2023-11-01",
    condition: "Good"
  },
  {
    id: "RES005",
    name: "Classroom Textbooks",
    type: "Books",
    department: "English",
    status: "Available",
    quantity: 120,
    lastChecked: "2023-10-10",
    condition: "Good"
  },
  {
    id: "RES006",
    name: "Library Reference Books",
    type: "Books",
    department: "Library",
    status: "Available",
    quantity: 250,
    lastChecked: "2023-09-30",
    condition: "Good"
  },
  {
    id: "RES007",
    name: "Math Manipulatives",
    type: "Supplies",
    department: "Mathematics",
    status: "Available",
    quantity: 45,
    lastChecked: "2023-10-20",
    condition: "Good"
  },
  {
    id: "RES008",
    name: "Music Instruments",
    type: "Equipment",
    department: "Music",
    status: "Needs Maintenance",
    quantity: 22,
    lastChecked: "2023-11-08",
    condition: "Fair"
  },
]

// Mock data for budget
const budgetAllocation = [
  { department: "Science", allocated: 25000, spent: 18750 },
  { department: "Technology", allocated: 40000, spent: 38500 },
  { department: "Arts", allocated: 15000, spent: 9800 },
  { department: "Physical Education", allocated: 18000, spent: 12600 },
  { department: "Library", allocated: 20000, spent: 16500 },
  { department: "Mathematics", allocated: 12000, spent: 8900 },
  { department: "English", allocated: 14000, spent: 10200 },
  { department: "Music", allocated: 16000, spent: 9400 },
]

// Mock data for recent requests
const resourceRequests = [
  {
    id: "REQ001",
    requester: "Mrs. Johnson",
    department: "Science",
    item: "Lab microscopes",
    quantity: 10,
    date: "2023-11-02",
    status: "Approved"
  },
  {
    id: "REQ002",
    requester: "Mr. Stevens",
    department: "Music",
    item: "Acoustic guitars",
    quantity: 5,
    date: "2023-11-05",
    status: "Pending"
  },
  {
    id: "REQ003",
    requester: "Ms. Williams",
    department: "Arts",
    item: "Acrylic paint sets",
    quantity: 20,
    date: "2023-11-07",
    status: "Approved"
  },
  {
    id: "REQ004",
    requester: "Coach Thompson",
    department: "Physical Education",
    item: "Basketball sets",
    quantity: 8,
    date: "2023-11-10",
    status: "Pending"
  },
]
export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState("All Types")
  const [selectedDepartment, setSelectedDepartment] = useState("All Departments")
  const [selectedStatus, setSelectedStatus] = useState("All Statuses")

  const resourceTypes = ["All Types", "Equipment", "Supplies", "Books", "Technology"]
  const departments = ["All Departments", "Science", "IT", "Physical Education", "Arts", "English", "Library", "Mathematics", "Music"]
  const statuses = ["All Statuses", "Available", "Low Stock", "Needs Maintenance", "Out of Stock"]

  // Add form initialization
  const form = useForm({
    defaultValues: {
      name: "",
      type: "",
      department: "",
      quantity: "",
      condition: "",
      notes: "",
    },
  })

  const filteredResources = resources.filter((resource) => {
    const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          resource.id.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = selectedType === "All Types" || resource.type === selectedType
    const matchesDepartment = selectedDepartment === "All Departments" || resource.department === selectedDepartment
    const matchesStatus = selectedStatus === "All Statuses" || resource.status === selectedStatus
    
    return matchesSearch && matchesType && matchesDepartment && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Resource Management</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Add Resource
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Resource</DialogTitle>
                <DialogDescription>
                  Fill in the details below to add a new resource to the inventory.
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(() => {})}>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Resource Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter resource name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="type"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Type</FormLabel>
                            <Select value={field.value} onValueChange={field.onChange}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {resourceTypes.filter(type => type !== "All Types").map((type) => (
                                  <SelectItem key={type} value={type}>{type}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="department"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Department</FormLabel>
                            <Select value={field.value} onValueChange={field.onChange}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select department" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {departments.filter(dept => dept !== "All Departments").map((dept) => (
                                  <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="quantity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Quantity</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="0" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="condition"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Condition</FormLabel>
                            <Select value={field.value} onValueChange={field.onChange}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select condition" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Excellent">Excellent</SelectItem>
                                <SelectItem value="Good">Good</SelectItem>
                                <SelectItem value="Fair">Fair</SelectItem>
                                <SelectItem value="Poor">Poor</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Notes</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Additional information about this resource" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full">Add Resource</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="inventory" className="space-y-6">
        <TabsList className="grid grid-cols-3 w-full sm:w-[400px]">
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="budget">Budget</TabsTrigger>
          <TabsTrigger value="requests">Requests</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory" className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Resource Inventory</CardTitle>
              <CardDescription>
                View and manage all school resources and equipment.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4 mb-6 items-start md:items-center">
                <div className="relative w-full md:w-1/3">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search resources..."
                    className="w-full pl-8"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger className="w-[130px]">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {resourceTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="w-[150px]">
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
                </div>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]">
                        <Checkbox />
                      </TableHead>
                      <TableHead>Resource Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Last Checked</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredResources.length > 0 ? (
                      filteredResources.map((resource) => (
                        <TableRow key={resource.id}>
                          <TableCell>
                            <Checkbox />
                          </TableCell>
                          <TableCell className="font-medium">{resource.name}</TableCell>
                          <TableCell>{resource.type}</TableCell>
                          <TableCell>{resource.department}</TableCell>
                          <TableCell>
                            <Badge variant={
                              resource.status === "Available" ? "outline" : 
                              resource.status === "Low Stock" ? "secondary" : 
                              "destructive"
                            }>
                              {resource.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{resource.quantity}</TableCell>
                          <TableCell>{format(new Date(resource.lastChecked), "MMM d, yyyy")}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                  <span className="sr-only">Actions</span>
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                <DropdownMenuItem>Update Stock</DropdownMenuItem>
                                <DropdownMenuItem>Schedule Maintenance</DropdownMenuItem>
                                <DropdownMenuItem>Create Request</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-4">
                          No resources match your search criteria.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
              
              {filteredResources.length > 0 && (
                <div className="flex items-center justify-between space-x-2 py-4">
                  <div className="text-sm text-muted-foreground">
                    Showing <span className="font-medium">{filteredResources.length}</span> of{" "}
                    <span className="font-medium">{resources.length}</span> resources
                  </div>
                  <div className="flex items-center space-x-2">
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
                </div>
              )}
            </CardContent>
          </Card>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Resources</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">532</div>
                <div className="text-xs text-muted-foreground">Items in inventory</div>
                <div className="mt-3 flex items-center text-xs text-muted-foreground">
                  <CheckCircle className="mr-1 h-4 w-4 text-green-500" />
                  Last updated today
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24</div>
                <div className="text-xs text-muted-foreground">Items need restock</div>
                <div className="mt-3 flex items-center text-xs text-muted-foreground">
                  <AlertCircle className="mr-1 h-4 w-4 text-amber-500" />
                  3 critical items
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Maintenance Required</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <div className="text-xs text-muted-foreground">Items need service</div>
                <div className="mt-3 flex items-center text-xs text-muted-foreground">
                  <AlertCircle className="mr-1 h-4 w-4 text-red-500" />
                  2 high priority
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <div className="text-xs text-muted-foreground">Requests awaiting approval</div>
                <div className="mt-3 flex items-center text-xs text-muted-foreground">
                  <FilePlus className="mr-1 h-4 w-4 text-blue-500" />
                  3 new today
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="budget" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Resource Budget Allocation</CardTitle>
              <CardDescription>
                Track departmental budget allocation and spending for resources.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">Overall Budget Utilization</div>
                    <div className="text-sm font-medium">75%</div>
                  </div>
                  <Progress value={75} />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div>$120,950 used of $160,000 total</div>
                    <div>$39,050 remaining</div>
                  </div>
                </div>
                
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Department</TableHead>
                      <TableHead>Allocated Budget</TableHead>
                      <TableHead>Spent</TableHead>
                      <TableHead>Remaining</TableHead>
                      <TableHead className="text-right">Utilization</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {budgetAllocation.map((item) => {
                      const remaining = item.allocated - item.spent;
                      const utilization = (item.spent / item.allocated) * 100;
                      return (
                        <TableRow key={item.department}>
                          <TableCell className="font-medium">{item.department}</TableCell>
                          <TableCell>${item.allocated.toLocaleString()}</TableCell>
                          <TableCell>${item.spent.toLocaleString()}</TableCell>
                          <TableCell>${remaining.toLocaleString()}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end space-x-2">
                              <span className="text-sm">{Math.round(utilization)}%</span>
                              <div className="w-16">
                                <Progress value={utilization} className="h-2" />
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button variant="outline">Adjust Allocations</Button>
                <Button>Generate Report</Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Upcoming Expenses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="text-sm font-medium">Science Lab Equipment</div>
                      <div className="text-xs text-muted-foreground">Due in 15 days</div>
                    </div>
                    <div className="font-medium">$4,500</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="text-sm font-medium">Technology Renewals</div>
                      <div className="text-xs text-muted-foreground">Due in 30 days</div>
                    </div>
                    <div className="font-medium">$12,800</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="text-sm font-medium">Library Resources</div>
                      <div className="text-xs text-muted-foreground">Due in 45 days</div>
                    </div>
                    <div className="font-medium">$3,200</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Budget Adjustments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="text-sm font-medium">IT Department</div>
                      <div className="text-xs text-green-500">+$5,000</div>
                    </div>
                    <div className="text-xs text-muted-foreground">Nov 5, 2023</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="text-sm font-medium">Arts Department</div>
                      <div className="text-xs text-red-500">-$2,000</div>
                    </div>
                    <div className="text-xs text-muted-foreground">Nov 2, 2023</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="text-sm font-medium">Physical Education</div>
                      <div className="text-xs text-green-500">+$3,500</div>
                    </div>
                    <div className="text-xs text-muted-foreground">Oct 28, 2023</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Fiscal Year Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Annual Budget</div>
                    <div className="text-2xl font-bold">$160,000</div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div>Current Quarter</div>
                      <div>Q2 (Oct-Dec)</div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div>Budget Cycle</div>
                      <div>2023-2024</div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div>Last Revision</div>
                      <div>Nov 1, 2023</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="requests" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Resource Requests</CardTitle>
              <CardDescription>
                Manage and respond to resource requests from staff.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">All Requests</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">24</div>
                    <div className="text-xs text-muted-foreground">Past 30 days</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Pending</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">8</div>
                    <div className="text-xs text-muted-foreground">Need response</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Approved</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">14</div>
                    <div className="text-xs text-muted-foreground">Ready for allocation</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Denied</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">2</div>
                    <div className="text-xs text-muted-foreground">With feedback</div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">Recent Requests</div>
                <Button variant="outline" size="sm">View All Requests</Button>
              </div>
              
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Requester</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Item</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {resourceRequests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell className="font-medium">{request.id}</TableCell>
                        <TableCell>{request.requester}</TableCell>
                        <TableCell>{request.department}</TableCell>
                        <TableCell>{request.item}</TableCell>
                        <TableCell>{request.quantity}</TableCell>
                        <TableCell>{format(new Date(request.date), "MMM d, yyyy")}</TableCell>
                        <TableCell>
                          <Badge variant={request.status === "Approved" ? "outline" : "secondary"}>
                            {request.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Actions</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>View Details</DropdownMenuItem>
                              <DropdownMenuItem>Approve Request</DropdownMenuItem>
                              <DropdownMenuItem>Deny Request</DropdownMenuItem>
                              <DropdownMenuItem>Contact Requester</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              
              <div className="flex justify-between items-center">
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Create New Request
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Request Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      </div>
    </div>
  )
}

