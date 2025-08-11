"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { API_ENDPOINTS } from "@/lib/config/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2 } from "lucide-react";
import { fetchInstitutes, fetchUsers } from "../utils/userApi";
import { User } from "../utils/dialogs";

interface ApiResponse {
  success: boolean;
  data: {
    id: string;
    name: string;
  }[];
  error: string | null;
}

export default function UserMigrationTool() {
  const router = useRouter();
  const [institutes, setInstitutes] = useState<{id: string, name: string}[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [sourceInstitute, setSourceInstitute] = useState<string | null>(null);
  const [targetInstitute, setTargetInstitute] = useState<string | null>(null);

  // Load institutes
  useEffect(() => {
    const loadInstitutes = async () => {
      setIsLoading(true);
      const result = await fetchInstitutes();
      if (result.success) {
        setInstitutes(result.data);
        if (result.data.length > 0) {
          setSourceInstitute(result.data[0].id);
        }
      } else {
        setError(result.error || 'Failed to load institutes');
      }
      setIsLoading(false);
    };
    
    loadInstitutes();
  }, []);

  // Load users when source institute changes
  useEffect(() => {
    if (!sourceInstitute) return;
    
    const loadUsers = async () => {
      setIsLoading(true);
      const result = await fetchUsers(
        sourceInstitute,
        null,
        null,
        ""
      );
      
      if (result.success) {
        setUsers(result.data);
        if (result.data.length > 0) {
          setSelectedUser(result.data[0].id);
        } else {
          setSelectedUser(null);
        }
      } else {
        setError(result.error || 'Failed to load users');
      }
      setIsLoading(false);
    };
    
    loadUsers();
  }, [sourceInstitute]);

  const handleMigrateUser = async () => {
    if (!selectedUser || !sourceInstitute || !targetInstitute) {
      setError('Please select a user, source institute, and target institute');
      return;
    }

    if (sourceInstitute === targetInstitute) {
      setError('Source and target institutes cannot be the same');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication error. Please log in again.');
        setIsLoading(false);
        return;
      }

      // Get the selected user
      const user = users.find(u => u.id === selectedUser);
      if (!user) {
        setError('Selected user not found');
        setIsLoading(false);
        return;
      }

      // Prepare user data for transfer
      const userData = {
        username: user.username,
        email: user.email,
        role: user.role,
        status: user.status,
        institute_id: targetInstitute
      };

      // Add permissions if available
      if (user.permissions) {
        Object.assign(userData, {
          enrollment_access: user.permissions.enrollment_access,
          principal_access: user.permissions.principal_access,
          finance_access: user.permissions.finance_access,
          user_management_access: user.permissions.user_management_access,
          examination_access: user.permissions.examination_access
        });
      }

      // Call API to update user with new institute
      const response = await fetch(`${API_ENDPOINTS.getUserEndpoint(selectedUser)}?institute_id=${sourceInstitute}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(userData)
      });

      if (response.ok) {
        const result = await response.json();
        setSuccess(`User ${user.username} successfully transferred to new institute!`);
        
        // Reload users list
        const usersResult = await fetchUsers(
          sourceInstitute,
          null,
          null,
          ""
        );
        
        if (usersResult.success) {
          setUsers(usersResult.data);
        }
      } else {
        const errorData = await response.json();
        setError(errorData.error || 'Failed to transfer user');
      }
    } catch (err) {
      console.error('Error transferring user:', err);
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">User Migration Tool</h1>
        <Button variant="outline" onClick={() => router.push('/admin/users')}>
          Back to Users
        </Button>
      </div>
      
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      
      {success && (
        <Alert>
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}
      
      <Card>
        <CardHeader>
          <CardTitle>Transfer User Between Institutes</CardTitle>
          <CardDescription>
            Use this tool to migrate a user from one institute to another.
            This will transfer all user data including permissions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Source Institute</label>
                <select 
                  className="w-full rounded-md border border-input bg-background px-3 py-2"
                  value={sourceInstitute || ''}
                  onChange={(e) => setSourceInstitute(e.target.value)}
                  disabled={isLoading}
                >
                  {institutes.map(institute => (
                    <option key={institute.id} value={institute.id}>
                      {institute.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Target Institute</label>
                <select 
                  className="w-full rounded-md border border-input bg-background px-3 py-2"
                  value={targetInstitute || ''}
                  onChange={(e) => setTargetInstitute(e.target.value)}
                  disabled={isLoading}
                >
                  <option value="">Select Target Institute</option>
                  {institutes.map(institute => (
                    <option key={institute.id} value={institute.id}>
                      {institute.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Select User to Transfer</label>
              <select 
                className="w-full rounded-md border border-input bg-background px-3 py-2"
                value={selectedUser || ''}
                onChange={(e) => setSelectedUser(e.target.value)}
                disabled={isLoading || users.length === 0}
              >
                {users.length === 0 ? (
                  <option value="">No users available</option>
                ) : (
                  users.map(user => (
                    <option key={user.id} value={user.id}>
                      {user.username} ({user.email}) - {user.role}
                    </option>
                  ))
                )}
              </select>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button 
            onClick={handleMigrateUser}
            disabled={isLoading || !selectedUser || !sourceInstitute || !targetInstitute || sourceInstitute === targetInstitute}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              'Transfer User'
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
