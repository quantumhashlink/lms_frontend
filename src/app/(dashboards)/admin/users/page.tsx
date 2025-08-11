"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Plus, Search, Edit, Trash, UserPlus, Filter } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Import our utility components and functions
import { EditUserDialog, DeleteUserDialog, User } from "./utils/dialogs";
import { AddUserDialog } from "./utils/addUserDialog";
import { getRoleBadgeClass, getStatusClass } from "./utils/uiHelpers";
import { fetchInstitutes, fetchUsers } from "./utils/userApi";

export default function UserManagement() {
  const router = useRouter();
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
  
  // Load institutes on component mount
  useEffect(() => {
    const loadInstitutes = async () => {
      const result = await fetchInstitutes();
      if (result.success) {
        setInstitutes(result.data);
      } else {
        setError(result.error || 'Failed to load institutes');
      }
    };
    
    loadInstitutes();
  }, []);
  
  // Load users with filters
  useEffect(() => {
    const loadUsers = async () => {
      setIsLoading(true);
      const result = await fetchUsers(
        selectedInstitute,
        selectedRole,
        selectedStatus,
        searchQuery
      );
      
      if (result.success) {
        // Log the entire users array to inspect institute data
        console.log('Users data with institutes:', result.data);
        
        // Ensure institute data is properly formatted for each user
        const processedUsers = result.data.map((user: any) => {
          console.log(`User ${user.username} institute:`, user.institute);
          
          // If institute is not properly structured, ensure it is
          if (!user.institute && user.institute !== null && user.institute !== undefined) {
            console.warn(`User ${user.username} has malformed institute data:`, user.institute);
          }
          
          return user;
        });
        
        setUsers(processedUsers);
        setError(null);
      } else {
        setError(result.error || 'Failed to load users');
      }
      
      setIsLoading(false);
    };
    
    loadUsers();
    // Add debounce for search query if needed
  }, [selectedInstitute, selectedRole, selectedStatus, searchQuery]);
  
  // Function to open edit dialog and populate form
  const openEditDialog = (user: User) => {
    setSelectedUser(user);
    setShowEditDialog(true);
  };
  
  // Function to open delete confirmation dialog
  const openDeleteDialog = (user: User) => {
    setSelectedUser(user);
    setShowDeleteDialog(true);
  };
  
  // Refresh users after add/edit/delete
  const refreshUsers = async () => {
    const result = await fetchUsers(
      selectedInstitute,
      selectedRole,
      selectedStatus,
      searchQuery
    );
    
    if (result.success) {
      setUsers(result.data);
      setError(null);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Users</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.push('/admin/users/migration')}>
            Migrate User
          </Button>
          <Button onClick={() => setShowAddDialog(true)}>
            <UserPlus className="mr-2 h-4 w-4" />
            Add User
          </Button>
        </div>
      </div>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
          {error}
        </div>
      )}
      
      <Card className="p-4">
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <Input
              placeholder="Search users..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 md:items-center">
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-gray-500" />
              <span className="text-sm text-gray-500 whitespace-nowrap">Filter by:</span>
            </div>
            
            <Select value={selectedInstitute || "all"} onValueChange={(value) => setSelectedInstitute(value === "all" ? null : value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Institute" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Institutes</SelectItem>
                {institutes.map((institute) => (
                  <SelectItem key={institute.id} value={institute.id}>
                    {institute.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedRole || "all"} onValueChange={(value) => setSelectedRole(value === "all" ? null : value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="admin">Administrator</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="principal">Principal</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={selectedStatus || "all"} onValueChange={(value) => setSelectedStatus(value === "all" ? null : value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox id="select-all" />
                </TableHead>
                <TableHead>User</TableHead>
                <TableHead>Institute</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Password</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-10">
                    Loading users...
                  </TableCell>
                </TableRow>
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-10">
                    No users found
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <Checkbox id={`select-${user.id}`} />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={user.avatar || `/avatars/user-placeholder.png`} />
                          <AvatarFallback>{user.username ? user.username.charAt(0).toUpperCase() : '?'}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{user.username || 'Unknown User'}</div>
                          <div className="text-sm text-blue-500">{user.email}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm font-medium">
                        {(() => {
                          // Handle all possible ways the institute name might be stored
                          if (user.institute && typeof user.institute === 'object' && user.institute.name) {
                            // Most common case with proper structure
                            return user.institute.name;
                          } else if (user.instituteName) {
                            // Fallback to direct instituteName property
                            return user.instituteName;
                          } else if (typeof user.institute === 'string') {
                            // Handle case where institute might be a string
                            return user.institute;
                          } else {
                            // No institute information found
                            return 'N/A';
                          }
                        })()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${getRoleBadgeClass(user.role)}`}>
                        {user.role}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStatusClass(user.status)}`}>
                        {user.status}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="password-dot">••••••••</span>
                        <Button variant="ghost" size="icon" className="h-6 w-6 p-0" onClick={(e) => {
                          e.stopPropagation();
                          // Toggle password visibility using the actual password from API if available
                          const passwordElement = e.currentTarget.previousSibling;
                          if (passwordElement && passwordElement.textContent === '••••••••') {
                            passwordElement.textContent = user.password || 'Not available'; // Use actual password from API
                          } else if (passwordElement) {
                            passwordElement.textContent = '••••••••';
                          }
                        }}>
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(user)}
                        >
                          <Edit className="h-4 w-4" />
                          <span className="sr-only">Edit</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openDeleteDialog(user)}
                        >
                          <Trash className="h-4 w-4" />
                          <span className="sr-only">Delete</span>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
      
      {/* Add User Dialog - imported from utils */}
      <AddUserDialog 
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        institutes={institutes}
        onSuccess={refreshUsers}
      />
      
      {/* Edit User Dialog - imported from utils */}
      {selectedUser && (
        <EditUserDialog
          open={showEditDialog}
          onOpenChange={setShowEditDialog}
          selectedUser={selectedUser}
          onSuccess={refreshUsers}
        />
      )}
      
      {/* Delete User Dialog - imported from utils */}
      {selectedUser && (
        <DeleteUserDialog
          open={showDeleteDialog}
          onOpenChange={setShowDeleteDialog}
          selectedUser={selectedUser}
          onSuccess={refreshUsers}
        />
      )}
    </div>
  );
}
