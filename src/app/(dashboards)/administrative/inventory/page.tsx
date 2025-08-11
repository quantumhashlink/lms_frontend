"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Edit, Trash, Package, BarChart3, AlertTriangle, CheckCircle, PackageMinus, PackagePlus, FileBarChart2, Loader2 } from "lucide-react";
import { Progress } from "../components/progress";

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  minLevel: number;
  location: string;
  lastRestocked: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
}

export default function InventoryManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTab, setSelectedTab] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Mock inventory data
  const mockInventory: InventoryItem[] = [
    {
      id: '1',
      name: 'Office Paper (A4)',
      category: 'Office Supplies',
      quantity: 500,
      minLevel: 100,
      location: 'Storage Room A, Shelf 3',
      lastRestocked: '2025-07-10',
      status: 'in-stock'
    },
    {
      id: '2',
      name: 'Whiteboard Markers',
      category: 'Teaching Supplies',
      quantity: 30,
      minLevel: 50,
      location: 'Supply Cabinet, Room 202',
      lastRestocked: '2025-07-05',
      status: 'low-stock'
    },
    {
      id: '3',
      name: 'Printer Toner (Black)',
      category: 'IT Supplies',
      quantity: 0,
      minLevel: 5,
      location: 'IT Department, Cabinet 4',
      lastRestocked: '2025-06-15',
      status: 'out-of-stock'
    },
    {
      id: '4',
      name: 'Student Notebooks',
      category: 'Student Supplies',
      quantity: 250,
      minLevel: 100,
      location: 'Storage Room B, Shelf 1',
      lastRestocked: '2025-07-15',
      status: 'in-stock'
    },
    {
      id: '5',
      name: 'Projector Bulbs',
      category: 'IT Supplies',
      quantity: 4,
      minLevel: 10,
      location: 'IT Department, Cabinet 2',
      lastRestocked: '2025-06-01',
      status: 'low-stock'
    },
    {
      id: '6',
      name: 'Hand Sanitizer',
      category: 'Health Supplies',
      quantity: 120,
      minLevel: 50,
      location: 'Storage Room A, Shelf 5',
      lastRestocked: '2025-07-10',
      status: 'in-stock'
    },
    {
      id: '7',
      name: 'Lab Safety Goggles',
      category: 'Laboratory Supplies',
      quantity: 15,
      minLevel: 20,
      location: 'Science Department, Cabinet 3',
      lastRestocked: '2025-06-20',
      status: 'low-stock'
    },
  ];
  
  // Filter inventory based on search query, tab selection, and category
  const filteredInventory = mockInventory.filter(item => {
    // Filter by search query
    const matchesSearch = 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Filter by tab selection (status)
    const matchesTab = 
      selectedTab === "all" || 
      (selectedTab === "in-stock" && item.status === "in-stock") ||
      (selectedTab === "low-stock" && item.status === "low-stock") ||
      (selectedTab === "out-of-stock" && item.status === "out-of-stock");
    
    // Filter by selected category
    const matchesCategory = !selectedCategory || item.category === selectedCategory;
    
    return matchesSearch && matchesTab && matchesCategory;
  });
  
  // Extract unique categories for the filter dropdown
  const categories = Array.from(new Set(mockInventory.map(item => item.category)));

  // Calculate inventory statistics
  const inStockCount = mockInventory.filter(item => item.status === "in-stock").length;
  const lowStockCount = mockInventory.filter(item => item.status === "low-stock").length;
  const outOfStockCount = mockInventory.filter(item => item.status === "out-of-stock").length;
  const totalItems = mockInventory.length;
  
  // Function to handle exporting inventory report
  const handleExport = () => {
    setIsExporting(true);
    // Simulate export delay
    setTimeout(() => {
      setIsExporting(false);
      // In a real app, this would trigger a download
      alert("Inventory report exported successfully!");
    }, 1500);
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold">Inventory Management</h1>
          <p className="text-muted-foreground">
            Track and manage all supplies and equipment
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport} disabled={isExporting}>
            {isExporting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <FileBarChart2 className="mr-2 h-4 w-4" />
                Export Report
              </>
            )}
          </Button>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Item
          </Button>
        </div>
      </div>
      
      {/* Inventory Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Inventory</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalItems}</div>
            <p className="text-xs text-muted-foreground">
              Unique items tracked
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Stock</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inStockCount}</div>
            <Progress 
              value={(inStockCount / totalItems) * 100} 
              className="h-2 mt-2"
            />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{lowStockCount}</div>
            <Progress 
              value={(lowStockCount / totalItems) * 100}
              className="h-2 mt-2 bg-gray-100"
              indicatorClassName="bg-amber-500"
            />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
            <PackageMinus className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{outOfStockCount}</div>
            <Progress 
              value={(outOfStockCount / totalItems) * 100}
              className="h-2 mt-2 bg-gray-100"
              indicatorClassName="bg-red-500"
            />
          </CardContent>
        </Card>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search inventory..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-2">
          <Label htmlFor="category-filter" className="text-sm">Category:</Label>
          <Select
            value={selectedCategory || "all"}
            onValueChange={(value) => setSelectedCategory(value === "all" ? null : value)}
          >
            <SelectTrigger className="w-[180px]" id="category-filter">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <Tabs defaultValue="all" value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="all">All Items</TabsTrigger>
          <TabsTrigger value="in-stock">
            <CheckCircle className="mr-2 h-4 w-4" />
            In Stock
          </TabsTrigger>
          <TabsTrigger value="low-stock">
            <AlertTriangle className="mr-2 h-4 w-4" />
            Low Stock
          </TabsTrigger>
          <TabsTrigger value="out-of-stock">
            <PackageMinus className="mr-2 h-4 w-4" />
            Out of Stock
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="mt-6">
          <InventoryTable inventory={filteredInventory} />
        </TabsContent>
        <TabsContent value="in-stock" className="mt-6">
          <InventoryTable inventory={filteredInventory} />
        </TabsContent>
        <TabsContent value="low-stock" className="mt-6">
          <InventoryTable inventory={filteredInventory} />
        </TabsContent>
        <TabsContent value="out-of-stock" className="mt-6">
          <InventoryTable inventory={filteredInventory} />
        </TabsContent>
      </Tabs>
      
      <AddInventoryItemDialog open={showAddDialog} onOpenChange={setShowAddDialog} categories={categories} />
    </div>
  );
}

// Table component for displaying inventory items
function InventoryTable({ inventory }: { inventory: InventoryItem[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventory Items</CardTitle>
        <CardDescription>
          {inventory.length} items found
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Last Restocked</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventory.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  No inventory items found
                </TableCell>
              </TableRow>
            ) : (
              inventory.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span>{item.quantity}</span>
                      {item.quantity < item.minLevel && (
                        <Badge variant="outline" className="text-amber-500 border-amber-200">
                          Min: {item.minLevel}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                      item.status === "in-stock" ? "default" : 
                      item.status === "low-stock" ? "outline" : "destructive"
                    }>
                      {item.status === "in-stock" && <CheckCircle className="mr-1 h-3 w-3" />}
                      {item.status === "low-stock" && <AlertTriangle className="mr-1 h-3 w-3" />}
                      {item.status === "out-of-stock" && <PackageMinus className="mr-1 h-3 w-3" />}
                      {item.status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>{item.location}</TableCell>
                  <TableCell>{new Date(item.lastRestocked).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <PackagePlus className="h-4 w-4" />
                      </Button>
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

// Dialog component for adding a new inventory item
function AddInventoryItemDialog({ 
  open, 
  onOpenChange,
  categories
}: { 
  open: boolean, 
  onOpenChange: (open: boolean) => void,
  categories: string[]
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Add New Inventory Item</DialogTitle>
          <DialogDescription>
            Enter the details of the new inventory item
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">Name</Label>
            <Input id="name" className="col-span-3" placeholder="Enter item name" />
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">Category</Label>
            <Select>
              <SelectTrigger className="col-span-3" id="category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="quantity" className="text-right">Quantity</Label>
            <Input id="quantity" className="col-span-3" type="number" placeholder="Current quantity" />
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="minLevel" className="text-right">Min Level</Label>
            <Input id="minLevel" className="col-span-3" type="number" placeholder="Minimum stock level" />
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="location" className="text-right">Location</Label>
            <Input id="location" className="col-span-3" placeholder="Storage location" />
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit">Add Item</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
