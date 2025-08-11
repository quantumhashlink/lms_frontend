"use client";

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import { updateUser, deleteUser } from './userApi';
import { API_ENDPOINTS } from "@/lib/config/api";

// Interface for User type
export interface User {
  username: string;
  id: string;
  name?: string; // Optional since we're using username instead
  email: string;
  role: string;
  permissions?: {
    enrollment_access: boolean;
    principal_access: boolean;
    finance_access: boolean;
    user_management_access: boolean;
    examination_access: boolean;
  };
  password?: string; // Added password field
  instituteId?: string;
  instituteName?: string;
  institute?: {
    id: number;
    name: string;
    type?: string;
  };
  status: 'active' | 'inactive' | 'pending';
  lastActive: Date | null;
  avatar?: string;
}

// Props for edit dialog
interface EditDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedUser: User | null;
  onSuccess: () => void;
}

// User edit dialog component
export function EditUserDialog({ open, onOpenChange, selectedUser, onSuccess }: EditDialogProps) {
  const [editUsername, setEditUsername] = useState<string>('');
  const [editEmail, setEditEmail] = useState<string>('');
  const [editStatus, setEditStatus] = useState<'active' | 'inactive' | 'pending'>('active');
  const [editErrorMessage, setEditErrorMessage] = useState<string>('');
  const [institutes, setInstitutes] = useState<{id: string, name: string}[]>([]);
  const [selectedInstituteId, setSelectedInstituteId] = useState<string>('');
  
  // Access permissions
  const [enrollmentAccess, setEnrollmentAccess] = useState(false);
  const [principalAccess, setPrincipalAccess] = useState(false);
  const [financeAccess, setFinanceAccess] = useState(false);
  const [userManagementAccess, setUserManagementAccess] = useState(false);
  const [examinationAccess, setExaminationAccess] = useState(false);

  // Load institutes when dialog opens
  useEffect(() => {
    const loadInstitutes = async () => {
      const result = await fetch(API_ENDPOINTS.USER_INSTITUTES, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include'
      });
      
      if (result.ok) {
        const data = await result.json();
        // Handle potential nested structure like { results: [...] }
        let institutesList = Array.isArray(data) ? data : (data.results || []);
        setInstitutes(institutesList.map((institute: any) => ({
          id: String(institute.id),
          name: institute.name
        })));
      }
    };
    
    if (open) {
      loadInstitutes();
    }
  }, [open]);
  
  // Reset form when dialog opens with new user
  useEffect(() => {
    if (selectedUser) {
      setEditUsername(selectedUser.username || '');
      setEditEmail(selectedUser.email);
      setEditStatus(selectedUser.status);
      setSelectedInstituteId(String(selectedUser.institute?.id || ''));
      
      // Set permissions based on user data
      if (selectedUser.permissions) {
        setEnrollmentAccess(selectedUser.permissions.enrollment_access);
        setPrincipalAccess(selectedUser.permissions.principal_access);
        setFinanceAccess(selectedUser.permissions.finance_access);
        setUserManagementAccess(selectedUser.permissions.user_management_access);
        setExaminationAccess(selectedUser.permissions.examination_access);
      } else {
        // If no permissions data, derive from role (backward compatibility)
        setEnrollmentAccess(selectedUser.role === 'admin' || selectedUser.role === 'principal');
        setPrincipalAccess(selectedUser.role === 'admin' || selectedUser.role === 'principal');
        setFinanceAccess(selectedUser.role === 'admin' || selectedUser.role === 'finance');
        setUserManagementAccess(selectedUser.role === 'admin');
        setExaminationAccess(selectedUser.role === 'admin' || selectedUser.role === 'teacher' || selectedUser.role === 'principal');
      }
      
      setEditErrorMessage('');
    }
  }, [selectedUser]);

  // Handler for form submission
  const handleEditUser = async (event: React.FormEvent) => {
    event.preventDefault();
    
    if (!selectedUser || !selectedUser.institute?.id) {
      console.error('No selected user or institute ID');
      return;
    }
    
    // Derive role from permissions for backwards compatibility
    let derivedRole = "user";
    if (userManagementAccess) {
      derivedRole = "admin";
    } else if (financeAccess) {
      derivedRole = "finance";
    } else if (principalAccess) {
      derivedRole = "principal";
    } else if (examinationAccess) {
      derivedRole = "teacher";
    }
    
    // Use the updateUser function with the current state
    await updateUser(
      {
        id: selectedUser.id,
        instituteId: selectedInstituteId,
        username: editUsername,
        email: editEmail,
        // Include both role and access permissions
        role: derivedRole,
        status: editStatus,
        permissions: {
          enrollment_access: enrollmentAccess,
          principal_access: principalAccess,
          finance_access: financeAccess,
          user_management_access: userManagementAccess,
          examination_access: examinationAccess
        }
      },
      () => {
        onOpenChange(false); // Close dialog
        onSuccess(); // Refresh user list
      },
      (errorMessage) => {
        setEditErrorMessage(errorMessage);
      }
    );
  };

  if (!selectedUser) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <form onSubmit={handleEditUser}>
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>
              Update user details for {selectedUser.name}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {/* Row 1: Username */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-username" className="text-right font-medium">
                Username
              </Label>
              <Input
                id="edit-username"
                placeholder="Username"
                className="col-span-3"
                value={editUsername}
                onChange={(e) => setEditUsername(e.target.value)}
                required
              />
            </div>
            
            {/* Row 2: Email */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-email" className="text-right font-medium">
                Email
              </Label>
              <Input
                id="edit-email"
                type="email"
                placeholder="Email"
                className="col-span-3"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                required
              />
            </div>
            
            {/* Row 3: Institute selection */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-institute" className="text-right font-medium">
                Institute
              </Label>
              <div className="col-span-3">
                {/* Institute Select */}
                <Select 
                  value={selectedInstituteId} 
                  onValueChange={setSelectedInstituteId}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an institute" />
                  </SelectTrigger>
                  <SelectContent>
                    {institutes.map((institute) => (
                      <SelectItem key={institute.id} value={institute.id}>
                        {institute.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            {/* Row 4: Status selection */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-status" className="text-right font-medium">
                Status
              </Label>
              <div className="col-span-3">
                {/* Status Select */}
                <Select 
                  value={editStatus} 
                  onValueChange={(value) => setEditStatus(value as 'active' | 'inactive' | 'pending')}
                >
                  <SelectTrigger id="edit-status" className="w-full">
                    <SelectValue placeholder="Select status">
                      {editStatus && (
                        <span className="capitalize">{editStatus}</span>
                      )}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
          {/* Row 5: Access Permissions heading */}
          <div className="grid grid-cols-4 items-start gap-4 mt-4">
              <div className="col-span-4">
                  Access Permissions
              </div>
          </div>

                      
          {/* Access Permissions Row */}
          <div className="grid grid-cols-4 items-center gap-4 mt-4">
            {/* Enrollment */}
            <div className="col-span-2 flex items-center space-x-2">
              <Checkbox
                id="edit-enrollment"
                checked={enrollmentAccess}
                onCheckedChange={(checked: boolean) => setEnrollmentAccess(checked)}
              />
              <Label htmlFor="edit-enrollment" className="font-normal">
                Enrollment
              </Label>
            </div>

            {/* Principal */}
            <div className="col-span-2 flex items-center space-x-2">
              <Checkbox
                id="edit-principal"
                checked={principalAccess}
                onCheckedChange={(checked: boolean) => setPrincipalAccess(checked)}
              />
              <Label htmlFor="edit-principal" className="font-normal">
                Principal
              </Label>
            </div>

            {/* Finance */}
            <div className="col-span-2 flex items-center space-x-2">
              <Checkbox
                id="edit-finance"
                checked={financeAccess}
                onCheckedChange={(checked: boolean) => setFinanceAccess(checked)}
              />
              <Label htmlFor="edit-finance" className="font-normal">
                Finance
              </Label>
            </div>

            {/* User Management */}
            <div className="col-span-2 flex items-center space-x-2">
              <Checkbox
                id="edit-user-management"
                checked={userManagementAccess}
                onCheckedChange={(checked: boolean) => setUserManagementAccess(checked)}
              />
              <Label htmlFor="edit-user-management" className="font-normal">
                User Management
              </Label>
            </div>

            {/* Examination */}
            <div className="col-span-2 flex items-center space-x-2">
              <Checkbox
                id="edit-examination"
                checked={examinationAccess}
                onCheckedChange={(checked: boolean) => setExaminationAccess(checked)}
              />
              <Label htmlFor="edit-examination" className="font-normal">
                Examination
              </Label>
            </div>
          </div>



          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button 
              type="submit"
            >
              Save Changes
            </Button>
          </DialogFooter>
          {editErrorMessage && (
            <div className="text-red-500 text-sm mt-2">{editErrorMessage}</div>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}

// Props for delete dialog
interface DeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedUser: User | null;
  onSuccess: () => void;
}

// User delete dialog component
export function DeleteUserDialog({ open, onOpenChange, selectedUser, onSuccess }: DeleteDialogProps) {
  const [deleteError, setDeleteError] = useState('');

  // Handler for user deletion
  const handleDeleteUser = async () => {
    if (!selectedUser || !selectedUser.institute?.id) {
      console.error('No selected user or institute ID');
      return;
    }
    
    await deleteUser(
      selectedUser.id,
      String(selectedUser.institute.id), // Convert number to string
      () => {
        onOpenChange(false); // Close dialog
        onSuccess(); // Refresh user list
      },
      (errorMessage) => {
        setDeleteError(errorMessage);
      }
    );
  };

  if (!selectedUser) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete User</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this user? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <div className="flex items-center gap-3 p-3 border rounded-md">
            <Avatar>
              <AvatarFallback>{selectedUser.username ? selectedUser.username.charAt(0).toUpperCase() : '?'}</AvatarFallback>
            </Avatar>
            <div>
              <div className="font-medium">{selectedUser.username || 'Unknown User'}</div>
              <div className="text-sm text-blue-500">{selectedUser.email}</div>
            </div>
          </div>
        </div>
        {deleteError && (
          <div className="text-red-500 text-sm mt-2">{deleteError}</div>
        )}
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" variant="destructive" onClick={handleDeleteUser}>
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
