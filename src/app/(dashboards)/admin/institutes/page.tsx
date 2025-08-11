"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { CheckCircle2, X } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Trash, CheckCircle, XCircle, AlertTriangle, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { API_ENDPOINTS } from "@/lib/config/api";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Institute {
  id: string;
  name: string;
  type: string;
  campuses: number;
  students: number;
  createdAt: Date;
  status: 'active' | 'pending' | 'inactive' | 'approved';
}

export default function InstituteManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Success notification state
  const [showSuccessPopup, setShowSuccessPopup] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>("");
  
  // Filter states
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  
  const [institutes, setInstitutes] = useState<Institute[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState<boolean>(false);
  const [instituteToDelete, setInstituteToDelete] = useState<Institute | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  
  // Check URL parameters for success message
  useEffect(() => {
    const success = searchParams.get('success');
    const message = searchParams.get('message');
    
    if (success === 'true' && message) {
      setSuccessMessage(decodeURIComponent(message));
      setShowSuccessPopup(true);
    }
  }, [searchParams]);
  
  // Fetch institutes data from API
  useEffect(() => {
    async function fetchInstitutes() {
      try {
        setIsLoading(true);
        setError(null);
        
        // Get auth token from localStorage
        const authToken = localStorage.getItem('authToken');
        
        if (!authToken) {
          throw new Error('Authentication token not found');
        }
        
        // Fetch institutes data from API
        const response = await fetch(API_ENDPOINTS.INSTITUTE_REGISTRATION, {
          headers: {
            'Authorization': `Bearer ${authToken}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          credentials: 'include'
        });
        
        if (!response.ok) {
          throw new Error(`Error fetching institutes: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Institutes data:', data);
        
        // Transform API data to match Institute interface if needed
        const formattedData: Institute[] = Array.isArray(data) ? data.map((item: any) => {
          // Log the full item to inspect what fields are available
          console.log('Institute item from API:', item);
          
          return {
            id: item.id?.toString() || '',
            name: item.name || '',
            // Check all possible field names for institute type
            type: item.institute_type || item.type || item.instituteType || 'Unknown',
            campuses: item.campus_count || 0,
            students: item.student_count || 0,
            createdAt: item.created_at ? new Date(item.created_at) : new Date(),
            status: item.status?.toLowerCase() || 'pending'
          };
        }) : [];
        
        setInstitutes(formattedData);
      } catch (err: any) {
        console.error('Failed to fetch institutes:', err);
        setError(err.message || 'Failed to load institutes');
        setInstitutes([]);
      } finally {
        setIsLoading(false);
      }
    }
    
    fetchInstitutes();
  }, []);

  // Function to handle institute deletion
  const handleDeleteInstitute = async () => {
    if (!instituteToDelete) return;
    
    try {
      setIsDeleting(true);
      
      // Get auth token from localStorage
      const authToken = localStorage.getItem('authToken');
      
      if (!authToken) {
        throw new Error('Authentication token not found');
      }
      
      // Call DELETE API endpoint
      const response = await fetch(API_ENDPOINTS.getInstituteDeleteEndpoint(instituteToDelete.id), {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include'
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Failed to delete institute: ${response.status}`);
      }
      
      const result = await response.json();
      
      // Update UI by removing the deleted institute
      setInstitutes(institutes.filter(inst => inst.id !== instituteToDelete.id));
      
      // Show success toast
      toast.success("Institute Deleted", {
        description: result.message || "Institute has been successfully deleted"
      });
      
    } catch (err: any) {
      console.error('Failed to delete institute:', err);
      toast.error("Error", {
        description: err.message || "Failed to delete institute"
      });
    } finally {
      setIsDeleting(false);
      setShowDeleteDialog(false);
      setInstituteToDelete(null);
    }
  };
  
  // Helper function to confirm institute deletion
  const confirmDelete = (institute: Institute) => {
    setInstituteToDelete(institute);
    setShowDeleteDialog(true);
  };
  
  // Get unique institute types for the filter dropdown
  const instituteTypes = Array.from(new Set(institutes.map(institute => institute.type)));

  // Filter institutes based on search query and filters
  const filteredInstitutes = institutes.filter(
    (institute) =>
      (searchQuery === "" ||
       institute.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
       institute.type.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (selectedType === null || institute.type === selectedType) &&
      (selectedStatus === null || institute.status === selectedStatus)
  );

  // Function to dismiss the success popup and clear URL parameters
  const handleDismissSuccess = () => {
    setShowSuccessPopup(false);
    // Clear the URL parameters by redirecting to the same page without params
    router.push('/admin/institutes');
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-xl">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center">
                <CheckCircle2 className="h-6 w-6 text-green-600 mr-2" />
                <h3 className="text-xl font-bold text-green-800">Success</h3>
              </div>
              <Button variant="ghost" size="icon" onClick={handleDismissSuccess} className="-mt-1 -mr-1">
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="mb-6">
              <p className="text-gray-800">{successMessage}</p>
            </div>
            <div className="flex justify-end">
              <Button onClick={handleDismissSuccess} className="bg-green-600 hover:bg-green-700 text-white">
                OK
              </Button>
            </div>
          </div>
        </div>
      )}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Institute Management</h1>
      </div>

      <Card>
        <div className="p-6">
          <div className="flex flex-wrap gap-4 justify-between items-center mb-6">
            <div className="flex flex-wrap gap-2 items-center">
              <div className="relative w-64">
                <Input
                  type="text"
                  placeholder="Search institutes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  disabled={isLoading}
                />
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
              </div>
              
              <Select value={selectedType || "all"} onValueChange={(value) => setSelectedType(value === "all" ? null : value)}>
                <SelectTrigger className="w-[180px]">
                  <div className="flex items-center">
                    <Filter className="w-4 h-4 mr-2" />
                    <span>{selectedType && selectedType !== "all" ? `Type: ${selectedType}` : "Filter by type"}</span>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All types</SelectItem>
                  {instituteTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={selectedStatus || "all"} onValueChange={(value) => setSelectedStatus(value === "all" ? null : value)}>
                <SelectTrigger className="w-[180px]">
                  <div className="flex items-center">
                    <Filter className="w-4 h-4 mr-2" />
                    <span>{selectedStatus && selectedStatus !== "all" ? `Status: ${selectedStatus}` : "Filter by status"}</span>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Button onClick={() => router.push("/admin/institutes/upload-document/")}>
              <Plus className="h-4 w-4 mr-2" /> Add Institute
            </Button>
          </div>

          <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                {!isLoading && filteredInstitutes.length > 0 ? (
                  filteredInstitutes.map((institute) => (
                    <TableRow key={institute.id}>
                      <TableCell className="font-medium">{institute.name}</TableCell>
                      <TableCell>{institute.type}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <span
                            className={`mr-2 h-2.5 w-2.5 rounded-full ${
                              institute.status === 'active' || institute.status === 'approved'
                                ? 'bg-green-600'
                                : institute.status === 'pending'
                                ? 'bg-yellow-500'
                                : 'bg-gray-400'
                            }`}
                          />
                          <span className="capitalize">
                            {institute.status === 'approved' ? 'Active' : institute.status}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {institute.createdAt instanceof Date && !isNaN(institute.createdAt.getTime()) 
                          ? institute.createdAt.toLocaleDateString() 
                          : 'Invalid date'}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          {institute.status === 'pending' && (
                            <>
                              <Button size="icon" variant="ghost" title="Approve">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              </Button>
                              <Button size="icon" variant="ghost" title="Reject">
                                <XCircle className="h-4 w-4 text-red-500" />
                              </Button>
                            </>
                          )}
                          {institute.status === 'active' || institute.status === 'approved' ? (
                            <Button 
                              size="icon" 
                              variant="ghost" 
                              title="Configure Institute" 
                              onClick={() => router.push(`/admin/institutes/configure/${institute.id}`)}
                              className="bg-blue-50 hover:bg-blue-100"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-blue-500">
                                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                                <circle cx="12" cy="12" r="3" />
                              </svg>
                            </Button>
                          ) : null}
                          <Button 
                            size="icon" 
                            variant="ghost" 
                            title="Edit" 
                            onClick={() => router.push(`/admin/institutes/edit/${institute.id}`)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="icon" 
                            variant="ghost" 
                            title="Delete Institute"
                            onClick={() => confirmDelete(institute)}
                            disabled={isDeleting && instituteToDelete?.id === institute.id}
                          >
                            <Trash className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-10 text-gray-500">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <p>No institutes found</p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </Card>
    
      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              Confirm Deletion
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the institute "{instituteToDelete?.name}"?
              <p className="mt-2 font-medium text-red-500">
                This action will permanently remove the institute and its associated database.
                This cannot be undone.
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e: { preventDefault: () => void; }) => {
                e.preventDefault();
                handleDeleteInstitute();
              }}
              className="bg-red-500 hover:bg-red-600 focus:ring-red-500"
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
