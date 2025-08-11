"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Plus, Search, Edit, Trash, UserPlus, Filter } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { API_ENDPOINTS } from "@/lib/config/api";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  instituteId?: string;
  instituteName?: string;
  status: 'active' | 'inactive' | 'pending';
  lastActive: Date | null;
  avatar?: string;
}

export default function UserManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [selectedInstitute, setSelectedInstitute] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [institutes, setInstitutes] = useState<{id: string, name: string}[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  // Edit form states
  const [editUsername, setEditUsername] = useState<string>('');
  const [editEmail, setEditEmail] = useState<string>('');
  const [editRole, setEditRole] = useState<string>('');
  const [editStatus, setEditStatus] = useState<'active' | 'inactive' | 'pending'>('active');
  
  // State for edit error message
  const [editErrorMessage, setEditErrorMessage] = useState<string>('');

  // Function to update a user with given data
  const updateUser = async (userToEdit: {
    id: string;
    instituteId: string;
    username: string;
    email: string;
    role: string;
    status: string;
  }) => {
    try {
      console.log('Updating user with data:', userToEdit);
      
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        console.error('No auth token found');
        setEditErrorMessage('Authentication error. Please log in again.');
        return;
      }
      
      // Prepare update data
      const updateData = {
        username: userToEdit.username,
        email: userToEdit.email,
        role: userToEdit.role,
        status: userToEdit.status
      };
      
      const apiUrl = `${API_ENDPOINTS.getUserEndpoint(userToEdit.id)}?institute_id=${userToEdit.instituteId}`;
      console.log('Calling API:', apiUrl);
      
      // Call the API to update the user
      const response = await fetch(apiUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(updateData)
      });
      
      if (response.ok) {
        // Success - close dialog and refresh user list
        console.log('User updated successfully');
        setShowEditDialog(false);
        fetchUsers(); // Re-fetch users to update the list
      } else {
        const errorData = await response.json().catch(() => null);
        console.error('Failed to update user. Status:', response.status, 'Error:', errorData);
        setEditErrorMessage(`Failed to update user: ${errorData?.detail || response.statusText}`);
      }
    } catch (error) {
      console.error('Error updating user:', error);
      setEditErrorMessage('An unexpected error occurred');
    }
  };

  // Fetch institutes from API
  useEffect(() => {
    const fetchInstitutes = async () => {
      try {
        // Get auth token from localStorage
        const authToken = localStorage.getItem('authToken');
        
        if (!authToken) {
          console.error('Authentication token not found');
          return;
        }
        
        const response = await fetch(API_ENDPOINTS.USER_INSTITUTES, {
          headers: {
            'Authorization': `Bearer ${authToken}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          console.log('Institutes API response:', data);
          
          // Check response format and handle accordingly
          let institutesList = [];
          
          // If data is an array directly (user_institutes response format)
          if (Array.isArray(data)) {
            institutesList = data.map((institute: any) => ({
              id: String(institute.id), // Convert ID to string
              name: institute.name
            }));
          }
          // If data contains a results array (other API formats)
          else if (data.results && Array.isArray(data.results)) {
            institutesList = data.results.map((institute: any) => ({
              id: String(institute.id), // Convert ID to string
              name: institute.name
            }));
          }
          
          console.log('Mapped institutes with string IDs:', institutesList);
          setInstitutes(institutesList);
        }
      } catch (error) {
        console.error('Error fetching institutes:', error);
      }
    };
    
    fetchInstitutes();
  }, []);
  
  // Reusable function to fetch users
  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Get auth token from localStorage
      const authToken = localStorage.getItem('authToken');
      
      if (!authToken) {
        throw new Error('Authentication token not found');
      }
      
      // Fetch all users from all institute databases using our new API
      const response = await fetch(API_ENDPOINTS.ALL_USERS, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        
        // Process users from all institutes
        const allUsers: User[] = [];
        
        // Handle multiple response formats
        if (Array.isArray(data)) {
          // Direct array response
          data.forEach((user: any) => {
            allUsers.push({
              id: user.id,
              name: user.username || user.name,
              email: user.email,
              role: user.role,
              instituteId: user.institute_id,
              instituteName: user.institute_name,
              status: user.status || 'active',
              lastActive: user.last_login ? new Date(user.last_login) : null,
              avatar: user.avatar || undefined
            });
          });
        } else if (data.results && Array.isArray(data.results)) {
          // Results array in response
          data.results.forEach((user: any) => {
            allUsers.push({
              id: user.id,
              name: user.username || user.name,
              email: user.email,
              role: user.role,
              instituteId: user.institute_id,
              instituteName: user.institute_name,
              status: user.status || 'active',
              lastActive: user.last_login ? new Date(user.last_login) : null,
              avatar: user.avatar || undefined
            });
          });
        }
        
        setUsers(allUsers);
      } else {
        throw new Error(`Error fetching users: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      setError('Failed to load users. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };
  
  // Call fetchUsers when component mounts
  useEffect(() => {
    fetchUsers();
  }, []);
  
  // Filter users based on search query and filters
  const filteredUsers = users.filter(
    (user: User) =>
      // Filter by search query across name and email
      (searchQuery
        ? user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.email.toLowerCase().includes(searchQuery.toLowerCase())
        : true) &&
      // Filter by role if selected
      (selectedRole && selectedRole !== 'all'
        ? user.role === selectedRole
        : true) &&
      // Filter by status if selected
      (selectedStatus && selectedStatus !== 'all'
        ? user.status === selectedStatus
        : true) &&
      // Filter by institute if selected
      (selectedInstitute && selectedInstitute !== 'all'
        ? user.instituteName === selectedInstitute
        : true)
  );

  const [selectedInstituteId, setSelectedInstituteId] = useState<string>('');
  
  // Log state changes for debugging
  useEffect(() => {
    console.log('Current selectedInstituteId:', selectedInstituteId);
    console.log('Current institutes state:', institutes);
    if (selectedInstituteId) {
      const found = institutes.find(i => i.id === selectedInstituteId);
      console.log('Selected institute found:', found);
    }
  }, [selectedInstituteId, institutes]);
  const [selectedUserRole, setSelectedUserRole] = useState<string>('');
  const [newUsername, setNewUsername] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  
  // State for edit error message
  const [editErrorMessage, setEditErrorMessage] = useState<string>('');

  const handleAddUser = async (event: React.FormEvent) => {
    event.preventDefault();
    
    try {
      // Get the selected institute name from state
      const selectedInstitute = institutes.find(inst => inst.id === selectedInstituteId);
      const instituteName = selectedInstitute?.name || '';
      
      // Auto-generate email with format {username}.admin@{role}.{institutename}.com
      let email = '';
      if (selectedUserRole && instituteName && newUsername) {
        // Convert institute name to lowercase and remove spaces for domain
        const domainName = instituteName.toLowerCase().replace(/\s+/g, '');
        
        // FIXED FORMAT - Force the correct pattern
        const username = newUsername.toLowerCase();
        email = username + '.admin@' + selectedUserRole + '.' + domainName + '.com';
        
        // Add debugging to see exactly what's being sent to backend
        console.log('Username:', username);
        console.log('Role:', selectedUserRole);
        console.log('Domain:', domainName);
        console.log('FINAL EMAIL FORMAT:', email);
        
        console.log('Generated email:', email);
      }
      
      // Get auth token from localStorage
      const authToken = localStorage.getItem('authToken');
      
      if (!authToken) {
        console.error('Authentication token not found');
        return;
      }
      
      // Prepare the data for API call
      // CRITICAL FIX: Force the email format to be username.admin@role.institutename.com
      const formattedEmail = `${newUsername.toLowerCase()}.admin@${selectedUserRole}.${instituteName.toLowerCase().replace(/\s+/g, '')}.com`;
      
      console.log('FINAL EMAIL TO BE SENT:', formattedEmail);
      
      const userData = {
        username: newUsername,
        password: newPassword,
        role: selectedUserRole,
        institute_id: selectedInstituteId,
        email: formattedEmail, // Use the explicitly formatted email
        status: 'active' // Default to active status
      };
      
      console.log('Creating user with data:', userData);
      
      // Make API call to create user in institute-specific database
      const response = await fetch(API_ENDPOINTS.USERS, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      
      if (response.ok) {
        // If successful, fetch users again to update the list
        const fetchUpdatedUsers = async () => {
          try {
            setIsLoading(true);
            setError(null);
            
            const authToken = localStorage.getItem('authToken');
            
            if (!authToken) {
              throw new Error('Authentication token not found');
            }
            
            const response = await fetch(API_ENDPOINTS.ALL_USERS, {
              headers: {
                'Authorization': `Bearer ${authToken}`
              }
            });
            
            if (!response.ok) {
              throw new Error(`Error fetching users: ${response.status}`);
            }
            
            const data = await response.json();
            console.log('Users data:', data);
            
            const formattedData: User[] = Array.isArray(data) ? data.map((item: any) => {
              return {
                id: item.id?.toString() || '',
                name: item.username || item.full_name || '',
                email: item.email || '',
                role: item.role || 'user',
                instituteId: item.institute_id || '',
                instituteName: item.institute_name || '',
                status: item.is_active ? 'active' : (item.is_verified ? 'inactive' : 'pending'),
                lastActive: item.last_login ? new Date(item.last_login) : null,
              };
            }) : [];
            
            setUsers(formattedData);
          } catch (error) {
            console.error('Error fetching users:', error);
            setError('Failed to load users. Please try again.');
          } finally {
            setIsLoading(false);
          }
        };
        
        fetchUpdatedUsers();
        setShowAddDialog(false);
        // Reset form fields
        setNewUsername('');
        setNewPassword('');
        setSelectedUserRole('');
        setSelectedInstituteId('');
      } else {
        const errorData = await response.json();
        console.error('Error creating user:', errorData);
        
        // Display user-friendly error message
        if (errorData.error) {
          setError(errorData.error);
        } else {
          setError('Failed to create user. Please try again.');
        }
      }
    } catch (error) {
      console.error('Error creating user:', error);
      setError('An unexpected error occurred. Please try again.');
    }
  };

  const getRoleBadgeClass = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-blue-100 text-blue-800';
      case 'principal':
        return 'bg-purple-100 text-purple-800';
      case 'teacher':
        return 'bg-green-100 text-green-800';
      case 'student':
        return 'bg-amber-100 text-amber-800';
      case 'parent':
        return 'bg-pink-100 text-pink-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500';
      case 'inactive':
        return 'bg-red-500';
      case 'pending':
        return 'bg-amber-500';
      default:
        return 'bg-gray-500';
    }
  };
  
  // Function to open edit dialog and populate form
  const openEditDialog = (user: User) => {
    // Store the user in selectedUser state to be used when saving changes
    setSelectedUser(user);
    console.log('Setting selected user for edit:', user);
    
    // Populate form fields
    setEditUsername(user.name);
    setEditEmail(user.email);
    setEditRole(user.role);
    setEditStatus(user.status as 'active' | 'inactive' | 'pending');
    setEditErrorMessage('');
    
    // Show the dialog
    setShowEditDialog(true);
  };
  
  // Function to open delete confirmation dialog
  const openDeleteDialog = (user: User) => {
    setSelectedUser(user);
    setShowDeleteDialog(true);
  };
  
    // Removed duplicate function declaration to fix Save Changes button
      
      const apiUrl = `${API_ENDPOINTS.getUserEndpoint(userToEdit.id)}?institute_id=${userToEdit.instituteId}`;
      console.log('Calling API:', apiUrl);
      
      // Call the API to update the user
      const response = await fetch(apiUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(updateData)
      });
      
      if (response.ok) {
        // Success - close dialog and refresh user list
        console.log('User updated successfully');
        setShowEditDialog(false);
        fetchUsers(); // Re-fetch users to update the list
      } else {
        const errorData = await response.json().catch(() => null);
        console.error('Failed to update user. Status:', response.status, 'Error:', errorData);
        setEditErrorMessage(`Failed to update user: ${errorData?.detail || response.statusText}`);
      }
    } catch (error) {
      console.error('Error updating user:', error);
      setEditErrorMessage('An unexpected error occurred');
    }
  };

  // Original handler (kept for form submission support)
  const handleEditUser = async (event: React.FormEvent) => {
    event.preventDefault();
    console.log('Edit form submitted');
    
    if (!selectedUser || !selectedUser.instituteId) {
      console.error('No selected user or institute ID');
      return;
    }
    
    // Use the updateUser function with the current state
    await updateUser({
      id: selectedUser.id,
      instituteId: selectedUser.instituteId,
      username: editUsername,
      email: editEmail,
      role: editRole,
      status: editStatus
    });
  };
  
  // Function to handle user deletion
  const handleDeleteUser = async () => {
    if (!selectedUser || !selectedUser.instituteId) {
      return;
    }
    
    try {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        return;
      }
      
      // Call the API to delete the user
      const response = await fetch(`${API_ENDPOINTS.getUserEndpoint(selectedUser.id)}?institute_id=${selectedUser.instituteId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      
      if (response.ok) {
        // Success - close dialog and refresh user list
        setShowDeleteDialog(false);
        fetchUsers(); // Re-fetch users to update the list
      } else {
        // Handle error
        console.error('Failed to delete user');
      }
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">User Management</h1>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Add User
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={handleAddUser}>
              <DialogHeader>
                <DialogTitle>Add New User</DialogTitle>
                <DialogDescription>
                  Create a new user account in the system.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="username" className="text-right font-medium">
                    Username
                  </Label>
                  <Input
                    id="username"
                    placeholder="Username"
                    className="col-span-3"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    required
                  />
                </div>
                
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="password" className="text-right font-medium">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Password"
                    className="col-span-3"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                </div>
                
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="role" className="text-right font-medium">
                    Role
                  </Label>
                  <Select value={selectedUserRole} onValueChange={setSelectedUserRole}>
                    <SelectTrigger id="role" className="col-span-3">
                      <SelectValue placeholder="Select role">
                        {selectedUserRole && (
                          <span className="capitalize">{selectedUserRole}</span>
                        )}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Administrator</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="principal">Principal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="institute" className="text-right font-medium">
                    Institute
                  </Label>
                  <Select 
                    value={selectedInstituteId}
                    onValueChange={(value) => {
                      setSelectedInstituteId(String(value));
                    }}
                  >
                    <SelectTrigger id="institute" className="col-span-3">
                      <SelectValue placeholder="Select institute">
                        {selectedInstituteId && institutes.find(i => String(i.id) === String(selectedInstituteId))?.name}
                      </SelectValue>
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
                
                {/* Display auto-generated email for all roles */}
                {selectedUserRole && newUsername && selectedInstituteId && (
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right" htmlFor="auto-email">
                      Email
                    </Label>
                    <div className="col-span-3 text-blue-600">
                      {newUsername.toLowerCase()}@{selectedUserRole}.{(institutes.find(i => String(i.id) === String(selectedInstituteId))?.name || '').toLowerCase().replace(/\s+/g, '')}.com
                    </div>
                  </div>
                )}
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setShowAddDialog(false)}>
                  Cancel
                </Button>
                <Button type="submit">Create User</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <div className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                type="search"
                placeholder="Search users by name or email..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={selectedRole || "all"} onValueChange={(value) => setSelectedRole(value === "all" ? null : value)}>
              <SelectTrigger className="w-[180px]">
                <div className="flex items-center">
                  <Filter className="w-4 h-4 mr-2" />
                  <span>{selectedRole && selectedRole !== "all" ? `Role: ${selectedRole}` : "Filter by role"}</span>
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All roles</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="principal">Principal</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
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
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedInstitute || "all"} onValueChange={(value) => setSelectedInstitute(value === "all" ? null : value)}>
              <SelectTrigger className="w-[220px]">
                <div className="flex items-center">
                  <Filter className="w-4 h-4 mr-2" />
                  <span>{selectedInstitute && selectedInstitute !== "all" ? `Institute: ${selectedInstitute}` : "Filter by institute"}</span>
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All institutes</SelectItem>
                {institutes.map((institute) => (
                  <SelectItem key={institute.id} value={institute.name}>{institute.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Institute</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Active</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={user.avatar} alt={user.name} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-sm text-blue-500">{user.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`inline-block px-2 py-1 rounded text-xs capitalize ${getRoleBadgeClass(user.role)}`}>
                          {user.role}
                        </span>
                      </TableCell>
                      <TableCell>{user.instituteName}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <span className={`inline-block w-2 h-2 rounded-full mr-2 ${getStatusClass(user.status)}`}></span>
                          <span className="capitalize">{user.status}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {user.lastActive ? new Date(user.lastActive).toLocaleDateString() : 'Never'}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => openEditDialog(user)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => openDeleteDialog(user)}
                          >
                            <Trash className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-6">
                      No users found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </Card>

      {/* Edit User Dialog */}
      {selectedUser && (
        <Dialog 
          open={showEditDialog} 
          onOpenChange={(open) => {
            if (!open) {
              setShowEditDialog(false);
              // Do not clear selectedUser when closing
            }
          }}
        >
          <DialogContent>
            <form onSubmit={(e) => {
              e.preventDefault();
              if (selectedUser) {
                handleEditUser(e);
              }
            }}>
              <DialogHeader>
                <DialogTitle>Edit User</DialogTitle>
                <DialogDescription>
                  Update user details for {selectedUser.name}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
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
                
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-role" className="text-right font-medium">
                    Role
                  </Label>
                  <Select value={editRole} onValueChange={setEditRole}>
                    <SelectTrigger id="edit-role" className="col-span-3">
                      <SelectValue placeholder="Select role">
                        {editRole && (
                          <span className="capitalize">{editRole}</span>
                        )}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Administrator</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="principal">Principal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-status" className="text-right font-medium">
                    Status
                  </Label>
                  <Select value={editStatus} onValueChange={(value) => setEditStatus(value as 'active' | 'inactive' | 'pending')}>
                    <SelectTrigger id="edit-status" className="col-span-3">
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
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setShowEditDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  type="button" 
                  onClick={() => {
                    // Create local copy of the data to avoid React state issues
                    const userToEdit = {
                      id: selectedUser.id,
                      instituteId: selectedUser.instituteId,
                      username: editUsername,
                      email: editEmail,
                      role: editRole,
                      status: editStatus
                    };
                    
                    // Call update directly with the local data
                    updateUser(userToEdit);
                  }}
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
      )}

      {/* Delete User Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete User</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this user? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {selectedUser && (
              <div className="flex items-center gap-3 p-3 border rounded-md">
                <Avatar>
                  <AvatarFallback>{selectedUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{selectedUser.name}</div>
                  <div className="text-sm text-blue-500">{selectedUser.email}</div>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button type="button" variant="destructive" onClick={handleDeleteUser}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
