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
import { 
  Plus, Search, Edit, Trash, Download, Eye, Share2, FileText, 
  FileLock2, FileBarChart, FileJson, FileImage, FileArchive, FileCheck, 
  FolderPlus, Calendar, Tag, Clock, Filter 
} from "lucide-react";

interface Document {
  id: string;
  title: string;
  category: string;
  type: string;
  author: string;
  dateCreated: string;
  dateModified: string;
  status: 'public' | 'private' | 'restricted';
  tags: string[];
  fileSize: string;
  fileType: 'pdf' | 'docx' | 'xlsx' | 'jpg' | 'png' | 'zip' | 'txt';
}

export default function DocumentsManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTab, setSelectedTab] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedFileType, setSelectedFileType] = useState<string | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);

  // Mock documents data
  const mockDocuments: Document[] = [
    {
      id: '1',
      title: 'Administrative Handbook 2025',
      category: 'Policies',
      type: 'Handbook',
      author: 'Admin Office',
      dateCreated: '2025-05-15',
      dateModified: '2025-07-01',
      status: 'public',
      tags: ['handbook', 'policies', 'procedures'],
      fileSize: '2.4 MB',
      fileType: 'pdf'
    },
    {
      id: '2',
      title: 'Staff Performance Review Template',
      category: 'HR',
      type: 'Template',
      author: 'HR Department',
      dateCreated: '2025-04-10',
      dateModified: '2025-06-20',
      status: 'restricted',
      tags: ['hr', 'performance', 'review'],
      fileSize: '580 KB',
      fileType: 'docx'
    },
    {
      id: '3',
      title: 'Budget Planning 2025-2026',
      category: 'Finance',
      type: 'Spreadsheet',
      author: 'Finance Department',
      dateCreated: '2025-06-05',
      dateModified: '2025-07-15',
      status: 'private',
      tags: ['budget', 'finance', 'planning'],
      fileSize: '1.2 MB',
      fileType: 'xlsx'
    },
    {
      id: '4',
      title: 'Campus Map - Updated',
      category: 'Facilities',
      type: 'Image',
      author: 'Facilities Management',
      dateCreated: '2025-05-20',
      dateModified: '2025-05-20',
      status: 'public',
      tags: ['map', 'facilities', 'campus'],
      fileSize: '3.8 MB',
      fileType: 'jpg'
    },
    {
      id: '5',
      title: 'Emergency Procedures',
      category: 'Policies',
      type: 'Document',
      author: 'Safety Committee',
      dateCreated: '2025-01-15',
      dateModified: '2025-06-10',
      status: 'public',
      tags: ['emergency', 'safety', 'procedures'],
      fileSize: '1.5 MB',
      fileType: 'pdf'
    },
    {
      id: '6',
      title: 'IT Resources Archive',
      category: 'IT',
      type: 'Archive',
      author: 'IT Department',
      dateCreated: '2025-06-15',
      dateModified: '2025-06-15',
      status: 'restricted',
      tags: ['it', 'resources', 'software'],
      fileSize: '45.7 MB',
      fileType: 'zip'
    },
    {
      id: '7',
      title: 'Weekly Schedule Template',
      category: 'Academic',
      type: 'Template',
      author: 'Academic Affairs',
      dateCreated: '2025-03-10',
      dateModified: '2025-07-05',
      status: 'public',
      tags: ['schedule', 'template', 'academic'],
      fileSize: '420 KB',
      fileType: 'docx'
    },
  ];
  
  // Filter documents based on search query, tab selection, category, and file type
  const filteredDocuments = mockDocuments.filter(document => {
    // Filter by search query
    const matchesSearch = 
      document.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      document.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      document.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    // Filter by tab selection (status)
    const matchesTab = 
      selectedTab === "all" || 
      (selectedTab === "public" && document.status === "public") ||
      (selectedTab === "private" && document.status === "private") ||
      (selectedTab === "restricted" && document.status === "restricted");
    
    // Filter by selected category
    const matchesCategory = !selectedCategory || document.category === selectedCategory;
    
    // Filter by selected file type
    const matchesFileType = !selectedFileType || document.fileType === selectedFileType;
    
    return matchesSearch && matchesTab && matchesCategory && matchesFileType;
  });
  
  // Extract unique categories and file types for filter dropdowns
  const categories = Array.from(new Set(mockDocuments.map(doc => doc.category)));
  const fileTypes = Array.from(new Set(mockDocuments.map(doc => doc.fileType)));
  
  // Function to get file icon based on type
  const getFileIcon = (fileType: string) => {
    switch(fileType) {
      case 'pdf': 
        return <FileText className="h-4 w-4" />;
      case 'docx': 
        return <FileText className="h-4 w-4 text-blue-500" />;
      case 'xlsx': 
        return <FileBarChart className="h-4 w-4 text-green-500" />;
      case 'jpg':
      case 'png': 
        return <FileImage className="h-4 w-4 text-purple-500" />;
      case 'zip': 
        return <FileArchive className="h-4 w-4 text-amber-500" />;
      case 'txt': 
        return <FileJson className="h-4 w-4 text-gray-500" />;
      default: 
        return <FileText className="h-4 w-4" />;
    }
  };
  
  // Function to handle document upload (mock)
  const handleUploadDocument = () => {
    setShowAddDialog(true);
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold">Documents Management</h1>
          <p className="text-muted-foreground">
            Store, organize and share important administrative documents
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => alert("Create folder feature not implemented yet")}>
            <FolderPlus className="mr-2 h-4 w-4" />
            New Folder
          </Button>
          <Button onClick={handleUploadDocument}>
            <Plus className="mr-2 h-4 w-4" />
            Upload Document
          </Button>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search documents..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap gap-2 items-center">
          <div className="flex items-center gap-2">
            <Label htmlFor="category-filter" className="text-sm">Category:</Label>
            <Select
              value={selectedCategory || "all"}
              onValueChange={(value) => setSelectedCategory(value === "all" ? null : value)}
            >
              <SelectTrigger className="w-[140px]" id="category-filter">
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
          
          <div className="flex items-center gap-2">
            <Label htmlFor="filetype-filter" className="text-sm">File Type:</Label>
            <Select
              value={selectedFileType || "all"}
              onValueChange={(value) => setSelectedFileType(value === "all" ? null : value)}
            >
              <SelectTrigger className="w-[120px]" id="filetype-filter">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {fileTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type.toUpperCase()}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      
      <Tabs defaultValue="all" value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="all">All Documents</TabsTrigger>
          <TabsTrigger value="public">
            <FileCheck className="mr-2 h-4 w-4" />
            Public
          </TabsTrigger>
          <TabsTrigger value="restricted">
            <FileText className="mr-2 h-4 w-4" />
            Restricted
          </TabsTrigger>
          <TabsTrigger value="private">
            <FileLock2 className="mr-2 h-4 w-4" />
            Private
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="mt-6">
          <DocumentsTable 
            documents={filteredDocuments} 
            getFileIcon={getFileIcon}
          />
        </TabsContent>
        <TabsContent value="public" className="mt-6">
          <DocumentsTable 
            documents={filteredDocuments}
            getFileIcon={getFileIcon}
          />
        </TabsContent>
        <TabsContent value="restricted" className="mt-6">
          <DocumentsTable 
            documents={filteredDocuments}
            getFileIcon={getFileIcon}
          />
        </TabsContent>
        <TabsContent value="private" className="mt-6">
          <DocumentsTable 
            documents={filteredDocuments}
            getFileIcon={getFileIcon}
          />
        </TabsContent>
      </Tabs>
      
      <AddDocumentDialog 
        open={showAddDialog} 
        onOpenChange={setShowAddDialog}
        categories={categories}
      />
    </div>
  );
}

// Table component for displaying documents
function DocumentsTable({ 
  documents, 
  getFileIcon 
}: { 
  documents: Document[],
  getFileIcon: (fileType: string) => React.ReactNode
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Documents</CardTitle>
        <CardDescription>
          {documents.length} documents found
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Modified</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Size</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {documents.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  No documents found
                </TableCell>
              </TableRow>
            ) : (
              documents.map((document) => (
                <TableRow key={document.id}>
                  <TableCell>
                    <div className="flex items-center">
                      {getFileIcon(document.fileType)}
                      <span className="ml-2 font-medium">{document.title}</span>
                      <Badge variant="outline" className="ml-2">
                        {document.fileType.toUpperCase()}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>{document.category}</TableCell>
                  <TableCell>{document.author}</TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <Clock className="mr-1 h-3 w-3 text-muted-foreground" />
                      {new Date(document.dateModified).toLocaleDateString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                      document.status === "public" ? "default" : 
                      document.status === "restricted" ? "outline" : "secondary"
                    }>
                      {document.status === "private" && <FileLock2 className="mr-1 h-3 w-3" />}
                      {document.status.charAt(0).toUpperCase() + document.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell>{document.fileSize}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Share2 className="h-4 w-4" />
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

// Dialog component for adding a new document
function AddDocumentDialog({ 
  open, 
  onOpenChange,
  categories
}: { 
  open: boolean, 
  onOpenChange: (open: boolean) => void,
  categories: string[]
}) {
  const documentTypes = ["Policy", "Handbook", "Template", "Form", "Report", "Image", "Archive", "Other"];
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Upload New Document</DialogTitle>
          <DialogDescription>
            Select a file to upload and enter document details
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="file" className="text-right">File</Label>
            <Input id="file" className="col-span-3" type="file" />
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">Title</Label>
            <Input id="title" className="col-span-3" placeholder="Enter document title" />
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
            <Label htmlFor="type" className="text-right">Type</Label>
            <Select>
              <SelectTrigger className="col-span-3" id="type">
                <SelectValue placeholder="Select document type" />
              </SelectTrigger>
              <SelectContent>
                {documentTypes.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="tags" className="text-right">Tags</Label>
            <Input id="tags" className="col-span-3" placeholder="Enter comma-separated tags" />
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">Access</Label>
            <Select>
              <SelectTrigger className="col-span-3" id="status">
                <SelectValue placeholder="Select access level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">Public</SelectItem>
                <SelectItem value="restricted">Restricted</SelectItem>
                <SelectItem value="private">Private</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit">Upload Document</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
