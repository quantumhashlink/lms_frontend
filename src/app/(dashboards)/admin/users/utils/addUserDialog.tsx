"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { API_ENDPOINTS } from "@/lib/config/api";
import { generateEmail } from './uiHelpers';

// Interface for Institute
interface Institute {
  id: string;
  name: string;
}

// Props for add user dialog
interface AddUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  institutes: Institute[];
  onSuccess: () => void;
}

export function AddUserDialog({ open, onOpenChange, institutes, onSuccess }: AddUserDialogProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedInstituteId, setSelectedInstituteId] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  
  // Access permissions
  const [enrollmentAccess, setEnrollmentAccess] = useState(false);
  const [principalAccess, setPrincipalAccess] = useState(false);
  const [financeAccess, setFinanceAccess] = useState(false);
  const [userManagementAccess, setUserManagementAccess] = useState(false);
  const [examinationAccess, setExaminationAccess] = useState(false);

  // Debug institutes array
  console.log('Institutes received:', institutes);
  console.log('Selected institute ID:', selectedInstituteId);
  
  // Auto-generate email based on username and selected institute
  let foundInstituteName = '';
  if (selectedInstituteId) {
    const foundInstitute = institutes.find(inst => {
      console.log('Comparing:', inst.id, 'with', selectedInstituteId, 'Equal:', inst.id === selectedInstituteId);
      return String(inst.id) === String(selectedInstituteId);
    });
    foundInstituteName = foundInstitute?.name || '';
    console.log('Found institute:', foundInstitute);
    console.log('Institute name for email:', foundInstituteName);
  }
  
  const email = selectedInstituteId && username 
    ? generateEmail(username, 'admin', foundInstituteName) // Using 'admin' as a fixed value instead of role
    : '';
  
  // Reset form when dialog opens
  const resetForm = () => {
    setUsername('');
    setPassword('');
    setSelectedInstituteId('');
    setErrorMessage('');
    
    // Reset access permissions
    setEnrollmentAccess(false);
    setPrincipalAccess(false);
    setFinanceAccess(false);
    setUserManagementAccess(false);
    setExaminationAccess(false);
  };
  
  // Handler for adding a new user
  const handleAddUser = async (event: React.FormEvent) => {
    event.preventDefault();
    
    // Form validation
    if (!selectedInstituteId) {
      setErrorMessage('Please select an institute');
      return;
    }
    
    try {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setErrorMessage('Authentication error. Please log in again.');
        return;
      }
      
      // Derive a role based on the permissions (for backward compatibility)
      let derivedRole = "user";  // Default
      if (userManagementAccess) {
        derivedRole = "admin";
      } else if (financeAccess) {
        derivedRole = "finance";
      } else if (principalAccess) {
        derivedRole = "principal";
      } else if (examinationAccess) {
        derivedRole = "teacher";
      }

      const userData = {
        username,
        password,
        email,
        role: derivedRole, // Add role based on permissions
        enrollment_access: enrollmentAccess,
        principal_access: principalAccess,
        finance_access: financeAccess,
        user_management_access: userManagementAccess,
        examination_access: examinationAccess,
        institute_id: selectedInstituteId
      };
      
      const response = await fetch(API_ENDPOINTS.USERS, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(userData)
      });
      
      if (response.ok) {
        console.log('User added successfully');
        onOpenChange(false);
        resetForm();
        onSuccess();
      } else {
        const errorData = await response.json();
        console.error('Failed to add user:', errorData);
        
        // User-friendly error messages for common cases
        if (errorData.detail?.includes('already exists')) {
          if (errorData.detail?.includes('username')) {
            setErrorMessage('Username already exists. Please choose a different username.');
          } else if (errorData.detail?.includes('email')) {
            setErrorMessage('Email already exists. Please choose a different email.');
          } else {
            setErrorMessage(errorData.detail || 'Failed to add user');
          }
        } else {
          setErrorMessage(errorData.detail || 'Failed to add user');
        }
      }
    } catch (error) {
      console.error('Error adding user:', error);
      setErrorMessage('An unexpected error occurred');
    }
  };
  
  return (
    <Dialog open={open} onOpenChange={(isOpen) => {
      onOpenChange(isOpen);
      if (!isOpen) resetForm();
    }}>
      <DialogContent>
        <form onSubmit={handleAddUser}>
          <DialogHeader>
            <DialogTitle>Add New User</DialogTitle>
            <DialogDescription>
              Create a new user account for an institute
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {/* Row 1: Username */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="username" className="text-right font-medium">
                Username
              </Label>
              <Input
                id="username"
                placeholder="Username"
                className="col-span-3"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            
            {/* Row 2: Email */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right font-medium">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Auto-generated email"
                className="col-span-3"
                value={email}
                readOnly
              />
            </div>
            
            {/* Row 3: Institute selection */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="institute" className="text-right font-medium">
                Institute
              </Label>
              <div className="col-span-3">
                {/* Institute Select */}
                <Select 
                  value={selectedInstituteId} 
                  onValueChange={(value) => {
                    console.log('Institute selected:', value);
                    console.log('Institute found:', institutes.find(inst => String(inst.id) === String(value)));
                    setSelectedInstituteId(value);
                  }}
                >
                  <SelectTrigger id="institute" className="w-full">
                    <SelectValue placeholder="Select institute" />
                  </SelectTrigger>
                  <SelectContent>
                    {institutes.map((institute) => {
                      // Ensure we're working with strings
                      const instituteId = String(institute.id);
                      const instituteName = institute.name;
                      return (
                        <SelectItem key={instituteId} value={instituteId}>
                          {instituteName}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            {/* Row 4: Status selection */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right font-medium">
                Status
              </Label>
              <div className="col-span-3">
                {/* Add status selection for consistency with edit form */}
                <Select 
                  value="active" 
                  disabled
                >
                  <SelectTrigger className="w-full">
                    <SelectValue>
                      <span className="capitalize">Active</span>
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            {/* Row 4: Password (full width) */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="password" className="text-right font-medium">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Password"
                className="col-span-3"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            {/* Row 6: Access Permissions heading */}
            <div className="grid grid-cols-4 items-start gap-4 mt-4">
              <Label className="text-right font-medium">
                Access Permissions
              </Label>
              <div className="col-span-3">
                <div className="text-sm text-gray-500 mb-2">Select user access permissions</div>
              </div>
            </div>
            
            {/* Row 7: Enrollment Permission */}
            <div className="grid grid-cols-4 items-center gap-4">
              <div className="col-start-2 col-span-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="enrollment"
                    checked={enrollmentAccess}
                    onCheckedChange={(checked: boolean) => setEnrollmentAccess(checked)}
                  />
                  <Label htmlFor="enrollment" className="font-normal">
                    Enrollment
                  </Label>
                </div>
              </div>
            </div>
            
            {/* Row 8: Principal Permission */}
            <div className="grid grid-cols-4 items-center gap-4">
              <div className="col-start-2 col-span-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="principal"
                    checked={principalAccess}
                    onCheckedChange={(checked: boolean) => setPrincipalAccess(checked)}
                  />
                  <Label htmlFor="principal" className="font-normal">
                    Principal
                  </Label>
                </div>
              </div>
            </div>
            
            {/* Row 9: Finance Permission */}
            <div className="grid grid-cols-4 items-center gap-4">
              <div className="col-start-2 col-span-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="finance"
                    checked={financeAccess}
                    onCheckedChange={(checked: boolean) => setFinanceAccess(checked)}
                  />
                  <Label htmlFor="finance" className="font-normal">
                    Finance
                  </Label>
                </div>
              </div>
            </div>
            
            {/* Row 10: User Management Permission */}
            <div className="grid grid-cols-4 items-center gap-4">
              <div className="col-start-2 col-span-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="user-management"
                    checked={userManagementAccess}
                    onCheckedChange={(checked: boolean) => setUserManagementAccess(checked)}
                  />
                  <Label htmlFor="user-management" className="font-normal">
                    User Management
                  </Label>
                </div>
              </div>
            </div>
            
            {/* Row 11: Examination Permission */}
            <div className="grid grid-cols-4 items-center gap-4">
              <div className="col-start-2 col-span-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="examination"
                    checked={examinationAccess}
                    onCheckedChange={(checked: boolean) => setExaminationAccess(checked)}
                  />
                  <Label htmlFor="examination" className="font-normal">
                    Examination
                  </Label>
                </div>
              </div>
            </div>
          </div>
          
          {errorMessage && (
            <div className="text-red-500 text-sm mb-4">{errorMessage}</div>
          )}
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => {
              onOpenChange(false);
              resetForm();
            }}>
              Cancel
            </Button>
            <Button type="submit">Add User</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
