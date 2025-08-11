"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Edit, Trash, Building, MapPin, CalendarRange, Wrench, AlertTriangle, CheckCircle, Clock } from "lucide-react";

interface Facility {
  id: string;
  name: string;
  type: string;
  location: string;
  capacity: number;
  status: 'operational' | 'maintenance' | 'renovation';
  lastMaintenance: string;
  nextMaintenance: string;
}

export default function FacilitiesManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTab, setSelectedTab] = useState("all");
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  
  // Mock facilities data
  const mockFacilities: Facility[] = [
    {
      id: '1',
      name: 'Main Auditorium',
      type: 'Auditorium',
      location: 'Building A, Ground Floor',
      capacity: 500,
      status: 'operational',
      lastMaintenance: '2025-06-15',
      nextMaintenance: '2025-09-15',
    },
    {
      id: '2',
      name: 'Conference Room 101',
      type: 'Meeting Room',
      location: 'Building B, 1st Floor',
      capacity: 30,
      status: 'maintenance',
      lastMaintenance: '2025-05-20',
      nextMaintenance: '2025-07-25',
    },
    {
      id: '3',
      name: 'Computer Lab',
      type: 'Laboratory',
      location: 'Building C, 2nd Floor',
      capacity: 40,
      status: 'operational',
      lastMaintenance: '2025-06-10',
      nextMaintenance: '2025-08-10',
    },
    {
      id: '4',
      name: 'Faculty Lounge',
      type: 'Common Area',
      location: 'Building A, 3rd Floor',
      capacity: 20,
      status: 'operational',
      lastMaintenance: '2025-06-05',
      nextMaintenance: '2025-09-05',
    },
    {
      id: '5',
      name: 'Science Laboratory',
      type: 'Laboratory',
      location: 'Building D, Ground Floor',
      capacity: 35,
      status: 'renovation',
      lastMaintenance: '2025-04-15',
      nextMaintenance: '2025-08-20',
    },
    {
      id: '6',
      name: 'Library Reading Room',
      type: 'Study Area',
      location: 'Building B, 2nd Floor',
      capacity: 100,
      status: 'operational',
      lastMaintenance: '2025-06-20',
      nextMaintenance: '2025-09-20',
    },
  ];
  
  // Filter facilities based on search query, tab selection, and facility type
  const filteredFacilities = mockFacilities.filter(facility => {
    // Filter by search query
    const matchesSearch = 
      facility.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      facility.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      facility.type.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Filter by tab selection (status)
    const matchesTab = 
      selectedTab === "all" || 
      (selectedTab === "operational" && facility.status === "operational") ||
      (selectedTab === "maintenance" && facility.status === "maintenance") ||
      (selectedTab === "renovation" && facility.status === "renovation");
    
    // Filter by selected facility type
    const matchesType = !selectedType || facility.type === selectedType;
    
    return matchesSearch && matchesTab && matchesType;
  });
  
  // Extract unique facility types for the filter dropdown
  const facilityTypes = Array.from(new Set(mockFacilities.map(facility => facility.type)));
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold">Facilities Management</h1>
          <p className="text-muted-foreground">
            Manage and monitor all campus facilities and spaces
          </p>
        </div>
        <Button onClick={() => setShowAddDialog(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add New Facility
        </Button>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search facilities..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-2">
          <Label htmlFor="type-filter" className="text-sm">Type:</Label>
          <Select
            value={selectedType || "all"}
            onValueChange={(value) => setSelectedType(value === "all" ? null : value)}
          >
            <SelectTrigger className="w-[180px]" id="type-filter">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {facilityTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <Tabs defaultValue="all" value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="all">All Facilities</TabsTrigger>
          <TabsTrigger value="operational">
            <CheckCircle className="mr-2 h-4 w-4" />
            Operational
          </TabsTrigger>
          <TabsTrigger value="maintenance">
            <Wrench className="mr-2 h-4 w-4" />
            Under Maintenance
          </TabsTrigger>
          <TabsTrigger value="renovation">
            <AlertTriangle className="mr-2 h-4 w-4" />
            Under Renovation
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="mt-6">
          <FacilitiesTable facilities={filteredFacilities} />
        </TabsContent>
        <TabsContent value="operational" className="mt-6">
          <FacilitiesTable facilities={filteredFacilities} />
        </TabsContent>
        <TabsContent value="maintenance" className="mt-6">
          <FacilitiesTable facilities={filteredFacilities} />
        </TabsContent>
        <TabsContent value="renovation" className="mt-6">
          <FacilitiesTable facilities={filteredFacilities} />
        </TabsContent>
      </Tabs>
      
      <AddFacilityDialog open={showAddDialog} onOpenChange={setShowAddDialog} />
    </div>
  );
}

// Table component for displaying facilities
function FacilitiesTable({ facilities }: { facilities: Facility[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Facilities</CardTitle>
        <CardDescription>
          {facilities.length} facilities found
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Capacity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Maintenance</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {facilities.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  No facilities found
                </TableCell>
              </TableRow>
            ) : (
              facilities.map((facility) => (
                <TableRow key={facility.id}>
                  <TableCell className="font-medium">{facility.name}</TableCell>
                  <TableCell>{facility.type}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <MapPin className="mr-1 h-3 w-3 text-muted-foreground" />
                      {facility.location}
                    </div>
                  </TableCell>
                  <TableCell>{facility.capacity}</TableCell>
                  <TableCell>
                    <Badge variant={
                      facility.status === "operational" ? "default" : 
                      facility.status === "maintenance" ? "outline" : "destructive"
                    }>
                      {facility.status === "operational" && <CheckCircle className="mr-1 h-3 w-3" />}
                      {facility.status === "maintenance" && <Wrench className="mr-1 h-3 w-3" />}
                      {facility.status === "renovation" && <AlertTriangle className="mr-1 h-3 w-3" />}
                      {facility.status.charAt(0).toUpperCase() + facility.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col text-sm">
                      <div className="flex items-center text-muted-foreground">
                        <Clock className="mr-1 h-3 w-3" />
                        Next: {new Date(facility.nextMaintenance).toLocaleDateString()}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

// Dialog component for adding a new facility
function AddFacilityDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const facilityTypes = ["Auditorium", "Meeting Room", "Laboratory", "Classroom", "Common Area", "Study Area", "Office", "Other"];
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Add New Facility</DialogTitle>
          <DialogDescription>
            Enter the details of the new facility
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">Name</Label>
            <Input id="name" className="col-span-3" placeholder="Enter facility name" />
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="type" className="text-right">Type</Label>
            <Select>
              <SelectTrigger className="col-span-3" id="type">
                <SelectValue placeholder="Select facility type" />
              </SelectTrigger>
              <SelectContent>
                {facilityTypes.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="location" className="text-right">Location</Label>
            <Input id="location" className="col-span-3" placeholder="Building, Floor, etc." />
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="capacity" className="text-right">Capacity</Label>
            <Input id="capacity" className="col-span-3" type="number" placeholder="Number of people" />
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">Status</Label>
            <Select>
              <SelectTrigger className="col-span-3" id="status">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="operational">Operational</SelectItem>
                <SelectItem value="maintenance">Under Maintenance</SelectItem>
                <SelectItem value="renovation">Under Renovation</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="nextMaintenance" className="text-right">Next Maintenance</Label>
            <Input id="nextMaintenance" className="col-span-3" type="date" />
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit">Add Facility</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
