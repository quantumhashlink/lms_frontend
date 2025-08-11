"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Search, Filter, Download, FileText, Eye, Calendar, AlertCircle, CheckCircle, AlertTriangle, FileArchive, HelpCircle, Info } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type DocumentStatus = "available" | "pending" | "action_required" | "archived";
type DocumentType = "report" | "form" | "record" | "permission" | "handbook" | "policy";
type ChildKey = "emma" | "jacob" | "all";

interface Document {
  id: string;
  title: string;
  type: DocumentType;
  date: string;
  size: string;
  status: DocumentStatus;
  description?: string;
  child?: ChildKey | ChildKey[];
  needsSignature?: boolean;
  dueDate?: string;
  tags?: string[];
}

export default function DocumentsPage() {
  const [activeChild, setActiveChild] = useState<ChildKey>("all");
  const [activeTab, setActiveTab] = useState("all");
  const [documentTypeFilter, setDocumentTypeFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Sample documents data
  const documents: Document[] = [
    {
      id: "doc1",
      title: "Q3 Academic Progress Report",
      type: "report",
      date: "2025-06-15",
      size: "2.3 MB",
      status: "available",
      description: "Quarterly academic performance evaluation",
      child: ["emma", "jacob"],
      tags: ["academic", "report"]
    },
    {
      id: "doc2",
      title: "Annual Health Form",
      type: "form",
      date: "2025-07-01",
      size: "1.1 MB",
      status: "action_required",
      description: "Required annual health information update",
      child: ["emma", "jacob"],
      needsSignature: true,
      dueDate: "2025-07-30",
      tags: ["health", "annual", "required"]
    },
    {
      id: "doc3",
      title: "Field Trip Permission - Science Museum",
      type: "permission",
      date: "2025-07-05",
      size: "850 KB",
      status: "action_required",
      description: "Permission slip for upcoming science museum trip",
      child: "emma",
      needsSignature: true,
      dueDate: "2025-07-25",
      tags: ["permission", "field trip"]
    },
    {
      id: "doc4",
      title: "School Handbook 2025-2026",
      type: "handbook",
      date: "2025-06-01",
      size: "4.2 MB",
      status: "available",
      description: "Official school handbook for the upcoming academic year",
      tags: ["policies", "handbook"]
    },
    {
      id: "doc5",
      title: "Basketball Team Registration",
      type: "form",
      date: "2025-06-28",
      size: "750 KB",
      status: "pending",
      description: "Sports team registration form for the fall season",
      child: "jacob",
      tags: ["sports", "extracurricular"]
    },
    {
      id: "doc6",
      title: "Previous Semester Report Card",
      type: "report",
      date: "2025-05-30",
      size: "1.8 MB",
      status: "archived",
      description: "Final report card from previous semester",
      child: ["emma", "jacob"],
      tags: ["academic", "report"]
    },
    {
      id: "doc7",
      title: "Lunch Program Enrollment",
      type: "form",
      date: "2025-07-10",
      size: "980 KB",
      status: "available",
      description: "School lunch program enrollment options for next semester",
      child: ["emma", "jacob"],
      dueDate: "2025-08-10",
      tags: ["meal plan", "enrollment"]
    },
    {
      id: "doc8",
      title: "Vaccination Records",
      type: "record",
      date: "2025-06-10",
      size: "1.5 MB",
      status: "available",
      description: "Updated vaccination records on file",
      child: ["emma", "jacob"],
      tags: ["health", "records"]
    },
    {
      id: "doc9",
      title: "Technology Acceptable Use Policy",
      type: "policy",
      date: "2025-06-05",
      size: "1.2 MB",
      status: "action_required",
      description: "Updated policy for school technology use",
      needsSignature: true,
      dueDate: "2025-07-15",
      tags: ["policy", "technology"]
    },
    {
      id: "doc10",
      title: "Summer Reading List",
      type: "form",
      date: "2025-06-20",
      size: "650 KB",
      status: "available",
      description: "Required and recommended summer reading materials",
      child: ["emma", "jacob"],
      tags: ["academic", "reading"]
    }
  ];

  // Filter documents by child, tab, type, and search
  const filteredDocuments = documents
    .filter(doc => {
      if (activeChild === "all") return true;
      if (!doc.child) return false;
      if (Array.isArray(doc.child)) return doc.child.includes(activeChild);
      return doc.child === activeChild;
    })
    .filter(doc => {
      if (activeTab === "all") return true;
      if (activeTab === "action") return doc.status === "action_required";
      if (activeTab === "available") return doc.status === "available";
      if (activeTab === "pending") return doc.status === "pending";
      if (activeTab === "archived") return doc.status === "archived";
      return true;
    })
    .filter(doc => 
      documentTypeFilter === "all" ? true : doc.type === documentTypeFilter
    )
    .filter(doc => 
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );

  // Action required documents
  const actionDocuments = filteredDocuments.filter(doc => doc.status === "action_required");
  
  // Document status badge
  const getStatusBadge = (status: DocumentStatus) => {
    switch (status) {
      case "available":
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Available</Badge>;
      case "pending":
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">Pending</Badge>;
      case "action_required":
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Action Required</Badge>;
      case "archived":
        return <Badge variant="outline">Archived</Badge>;
      default:
        return null;
    }
  };

  // Document type icon
  const getDocumentTypeIcon = (type: DocumentType) => {
    switch (type) {
      case "report":
        return <FileText className="h-4 w-4 text-blue-500" />;
      case "form":
        return <ClipboardIcon className="h-4 w-4 text-purple-500" />;
      case "record":
        return <FileText className="h-4 w-4 text-green-500" />;
      case "permission":
        return <CheckCircle className="h-4 w-4 text-orange-500" />;
      case "handbook":
        return <BookIcon className="h-4 w-4 text-slate-500" />;
      case "policy":
        return <FileText className="h-4 w-4 text-red-500" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  // Mock document action handlers
  const handleViewDocument = (docId: string) => {
    alert(`Viewing document ID: ${docId}`);
  };

  const handleDownloadDocument = (docId: string) => {
    alert(`Downloading document ID: ${docId}`);
  };

  const handleSignDocument = (docId: string) => {
    alert(`Signing document ID: ${docId}`);
  };

  // Custom icons
  const ClipboardIcon = ({ className }: { className?: string }) => (
    <FileText className={className} />
  );

  const BookIcon = ({ className }: { className?: string }) => (
    <FileText className={className} />
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Documents</h1>
          <p className="text-muted-foreground">
            Access and manage all school documents and forms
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
      
      {/* Document Alerts */}
      {actionDocuments.length > 0 && (
        <Alert className="bg-amber-50 text-amber-800 border-amber-200">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Action Required</AlertTitle>
          <AlertDescription>
            You have {actionDocuments.length} document{actionDocuments.length > 1 ? 's' : ''} that require your attention.
          </AlertDescription>
        </Alert>
      )}
      
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search documents by title, type, or tags..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <Select value={documentTypeFilter} onValueChange={setDocumentTypeFilter}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Document type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="report">Reports</SelectItem>
            <SelectItem value="form">Forms</SelectItem>
            <SelectItem value="record">Records</SelectItem>
            <SelectItem value="permission">Permissions</SelectItem>
            <SelectItem value="handbook">Handbooks</SelectItem>
            <SelectItem value="policy">Policies</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Documents</TabsTrigger>
          <TabsTrigger value="action">
            Action Required
            {actionDocuments.length > 0 && (
              <Badge variant="destructive" className="ml-2">{actionDocuments.length}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="available">Available</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
        </TabsList>
        
        <TabsContent value={activeTab} className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>
                    {activeTab === "all" ? "All Documents" : 
                     activeTab === "action" ? "Action Required Documents" : 
                     activeTab === "available" ? "Available Documents" : 
                     activeTab === "pending" ? "Pending Documents" : "Archived Documents"}
                  </CardTitle>
                  <CardDescription>
                    {filteredDocuments.length} document{filteredDocuments.length !== 1 ? "s" : ""} found
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-1" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Calendar className="h-4 w-4 mr-1" />
                    Date Range
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Document</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDocuments.length > 0 ? (
                    filteredDocuments.map(doc => (
                      <TableRow key={doc.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{doc.title}</p>
                            <p className="text-xs text-muted-foreground">{doc.description}</p>
                            {doc.child && (
                              <div className="mt-1">
                                <Badge variant="outline" className="text-xs">
                                  {Array.isArray(doc.child) 
                                    ? doc.child.map(c => c === "emma" ? "Emma" : "Jacob").join(", ")
                                    : doc.child === "emma" ? "Emma" : "Jacob"}
                                </Badge>
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            {getDocumentTypeIcon(doc.type)}
                            <span className="capitalize">{doc.type.replace("_", " ")}</span>
                          </div>
                        </TableCell>
                        <TableCell>{format(new Date(doc.date), "MMM d, yyyy")}</TableCell>
                        <TableCell>{doc.size}</TableCell>
                        <TableCell>{getStatusBadge(doc.status)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleViewDocument(doc.id)}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleDownloadDocument(doc.id)}
                            >
                              <Download className="h-4 w-4 mr-1" />
                              Download
                            </Button>
                            {doc.needsSignature && doc.status === "action_required" && (
                              <Button 
                                variant="default" 
                                size="sm"
                                onClick={() => handleSignDocument(doc.id)}
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Sign
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center">
                        No documents found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 p-4 flex justify-between">
              <div className="text-sm text-muted-foreground">
                Showing {filteredDocuments.length} of {documents.length} documents
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="h-3.5 w-3.5 mr-1" />
                  Export All
                </Button>
              </div>
            </CardFooter>
          </Card>
          
          {activeTab === "action" && actionDocuments.length > 0 && (
            <Alert className="bg-blue-50 text-blue-800 border-blue-200">
              <Info className="h-4 w-4" />
              <AlertTitle>Important Information</AlertTitle>
              <AlertDescription>
                Documents requiring signatures must be completed by their due dates to ensure your child's participation in school activities.
              </AlertDescription>
            </Alert>
          )}
        </TabsContent>
      </Tabs>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Recently Added Documents</CardTitle>
            <CardDescription>New documents in the last 30 days</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="border-t divide-y">
              {documents
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .slice(0, 5)
                .map(doc => (
                  <div key={doc.id} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-1.5 rounded-md">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{doc.title}</p>
                        <p className="text-sm text-muted-foreground">
                          Added on {format(new Date(doc.date), "MMMM d, yyyy")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(doc.status)}
                      <Button variant="ghost" size="sm">
                        <Eye className="h-3.5 w-3.5 mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
          <CardFooter className="border-t bg-muted/20 p-4">
            <Button variant="outline" className="w-full">
              View All Recent Documents
            </Button>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Document Categories</CardTitle>
            <CardDescription>Browse by document type</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Academic Reports", icon: <FileText className="h-5 w-5 text-blue-500" />, count: 4 },
              { name: "Permission Forms", icon: <CheckCircle className="h-5 w-5 text-orange-500" />, count: 2 },
              { name: "Health Records", icon: <FileText className="h-5 w-5 text-green-500" />, count: 3 },
              { name: "School Policies", icon: <FileText className="h-5 w-5 text-red-500" />, count: 2 },
              { name: "Enrollment Forms", icon: <FileText className="h-5 w-5 text-purple-500" />, count: 2 }
            ].map(category => (
              <div 
                key={category.name} 
                className="flex items-center justify-between p-3 border rounded-md hover:bg-muted/50 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-1.5 rounded-md">
                    {category.icon}
                  </div>
                  <span>{category.name}</span>
                </div>
                <Badge variant="secondary">{category.count}</Badge>
              </div>
            ))}
          </CardContent>
          <CardFooter className="border-t bg-muted/20 p-4">
            <div className="space-y-4 w-full">
              <div>
                <h4 className="text-sm font-medium mb-2">Need Help?</h4>
                <p className="text-sm text-muted-foreground">
                  Contact our administrative office for assistance with any documents or forms.
                </p>
              </div>
              
              <Separator />
              
              <Button variant="outline" className="w-full">
                <HelpCircle className="h-4 w-4 mr-1" />
                Document Help Center
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
      
      {/* Action Required Documents Summary */}
      {actionDocuments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              Action Required Documents
            </CardTitle>
            <CardDescription>
              The following documents need your immediate attention
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {actionDocuments.map(doc => (
                <div key={doc.id} className="border p-4 rounded-lg">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-medium">{doc.title}</h3>
                      <p className="text-sm text-muted-foreground">{doc.description}</p>
                      {doc.dueDate && (
                        <div className="mt-2 flex items-center text-sm">
                          <Calendar className="h-4 w-4 mr-1 text-amber-500" />
                          <span className={`${
                            new Date(doc.dueDate) < new Date() ? "text-red-600 font-medium" : ""
                          }`}>
                            Due by {format(new Date(doc.dueDate), "MMMM d, yyyy")}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Preview
                      </Button>
                      <Button 
                        size="sm"
                        onClick={() => handleSignDocument(doc.id)}
                      >
                        Complete Now
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
