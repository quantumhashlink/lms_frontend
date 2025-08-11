import { API_ENDPOINTS } from "@/lib/config/api";

// Function to update a user with given data
export const updateUser = async (
  userToEdit: {
    id: string;
    instituteId: string;
    username: string;
    email: string;
    role: string;
    status: string;
    permissions?: {
      enrollment_access: boolean;
      principal_access: boolean;
      finance_access: boolean;
      user_management_access: boolean;
      examination_access: boolean;
    };
  },
  onSuccess: () => void,
  onError: (message: string) => void
) => {
  try {
    console.log('Updating user with data:', userToEdit);
    
    const authToken = localStorage.getItem('authToken');
    if (!authToken) {
      console.error('No auth token found');
      onError('Authentication error. Please log in again.');
      return;
    }
    
    // Prepare update data
    const updateData = {
      username: userToEdit.username,
      email: userToEdit.email,
      role: userToEdit.role,
      status: userToEdit.status
    };
    
    // Add permissions if provided
    if (userToEdit.permissions) {
      Object.assign(updateData, {
        enrollment_access: userToEdit.permissions.enrollment_access,
        principal_access: userToEdit.permissions.principal_access,
        finance_access: userToEdit.permissions.finance_access,
        user_management_access: userToEdit.permissions.user_management_access,
        examination_access: userToEdit.permissions.examination_access
      });
    }
    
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
      onSuccess(); // Call the success callback
    } else {
      const errorData = await response.json().catch(() => null);
      console.error('Failed to update user. Status:', response.status, 'Error:', errorData);
      onError(`Failed to update user: ${errorData?.detail || response.statusText}`);
    }
  } catch (error) {
    console.error('Error updating user:', error);
    onError('An unexpected error occurred');
  }
};

// Function to fetch institutes
export const fetchInstitutes = async () => {
  try {
    const authToken = localStorage.getItem('authToken');
    if (!authToken) {
      console.error('No auth token found');
      return { success: false, error: 'Authentication error', data: [] };
    }
    
    const response = await fetch(API_ENDPOINTS.USER_INSTITUTES, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      credentials: 'include'
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch institutes: ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('API response for institutes:', data);
    
    // Check if data is in the expected format (array of objects with id and name)
    // If not, transform it to the expected format
    let institutes = data;
    
    // Handle potential nested structure like { results: [...] }
    if (data.results && Array.isArray(data.results)) {
      institutes = data.results;
    }
    
    // Check if we need to parse stringified JSON (sometimes API returns JSON as string)
    if (typeof institutes === 'string') {
      try {
        institutes = JSON.parse(institutes);
      } catch (e) {
        console.error('Error parsing institutes string:', e);
      }
    }
    
    // Ensure each institute has id and name properties
    const formattedInstitutes = institutes.map((institute: any) => {
      // Debug individual institute structure
      console.log('Institute item:', institute);
      
      // Make sure id is always a string to avoid type comparison issues
      const id = institute.id || institute._id || '';
      return {
        id: String(id),
        name: institute.name || institute.institute_name || ''
      };
    });
    
    console.log('Formatted institutes for dropdown:', formattedInstitutes);
    return { success: true, data: formattedInstitutes, error: null };
  } catch (error) {
    console.error('Error fetching institutes:', error);
    return { success: false, error: 'Failed to load institutes', data: [] };
  }
};

// Function to fetch users based on filters
export const fetchUsers = async (
  selectedInstitute: string | null,
  selectedRole: string | null,
  selectedStatus: string | null,
  searchQuery: string
) => {
  try {
    const authToken = localStorage.getItem('authToken');
    if (!authToken) {
      console.error('No auth token found');
      return { success: false, error: 'Authentication error', data: [] };
    }
    
    // Build the query parameters
    const params = new URLSearchParams();
    if (selectedInstitute) params.append('institute_id', selectedInstitute);
    if (selectedRole) params.append('role', selectedRole);
    if (selectedStatus) params.append('status', selectedStatus);
    if (searchQuery) params.append('search', searchQuery);
    
    const queryString = params.toString();
    const url = queryString 
      ? `${API_ENDPOINTS.ALL_USERS}?${queryString}`
      : API_ENDPOINTS.ALL_USERS;
    
    console.log('Fetching users from URL:', url);
    
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      credentials: 'include'
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch users: ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('API Response structure:', data);
    
    // Ensure we always return an array
    // If data is an array, use it directly
    // If data has a property that contains an array of users, extract that
    // Otherwise return an empty array
    let usersArray = [];
    
    if (Array.isArray(data)) {
      usersArray = data;
    } else if (data && typeof data === 'object') {
      // Check for common response patterns
      if (data.users && Array.isArray(data.users)) {
        usersArray = data.users;
      } else if (data.data && Array.isArray(data.data)) {
        usersArray = data.data;
      } else if (data.results && Array.isArray(data.results)) {
        usersArray = data.results;
      } else {
        // If we can't find an array, log this issue and return an empty array
        console.error('Could not find users array in response:', data);
      }
    }
    
    // Process each user to ensure institute data is properly formatted
    usersArray = usersArray.map((user: any) => {
      console.log('Processing user from API:', user);
      
      // Check if we have institute data in the correct format
      if (user.institute && typeof user.institute === 'object') {
        // Make sure institute has the right properties
        if (!user.institute.name) {
          user.institute.name = user.instituteName || 'Unknown Institute';
        }
        if (!user.institute.id) {
          user.institute.id = user.instituteId || user.institute_id || '0';
        }
        console.log('User has institute object:', user.institute);
      }
      // If institute_id exists but not institute object
      else if (user.institute_id && !user.institute) {
        user.institute = {
          id: user.institute_id,
          name: user.instituteName || 'Unknown Institute'
        };
        console.log('Created institute object from institute_id:', user.institute);
      } 
      // If instituteName exists but not institute object
      else if (user.instituteName && !user.institute) {
        user.institute = {
          id: user.instituteId || '0',
          name: user.instituteName
        };
        console.log('Created institute object from instituteName:', user.institute);
      } 
      // Handle case where institute might be a string or null
      else if (typeof user.institute === 'string') {
        const instituteName = user.institute;
        user.institute = {
          id: '0',
          name: instituteName
        };
        console.log('Converted string institute to object:', user.institute);
      }
      // If there's no institute info at all
      else if (!user.institute) {
        user.institute = {
          id: '0',
          name: 'N/A'
        };
        console.log('No institute info found, created default:', user.institute);
      }
      
      return user;
    });
    
    console.log('Processed users array:', usersArray);
    return { success: true, data: usersArray, error: null };
  } catch (error) {
    console.error('Error fetching users:', error);
    return { success: false, error: 'Failed to load users', data: [] };
  }
};

// Function to delete a user
export const deleteUser = async (
  userId: string,
  instituteId: string,
  onSuccess: () => void,
  onError: (message: string) => void
) => {
  try {
    const authToken = localStorage.getItem('authToken');
    if (!authToken) {
      console.error('No auth token found');
      onError('Authentication error. Please log in again.');
      return;
    }
    
    const apiUrl = `${API_ENDPOINTS.getUserEndpoint(userId)}?institute_id=${instituteId}`;
    
    const response = await fetch(apiUrl, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    
    if (response.ok) {
      console.log('User deleted successfully');
      onSuccess();
    } else {
      const errorData = await response.json().catch(() => null);
      console.error('Failed to delete user. Status:', response.status, 'Error:', errorData);
      onError(`Failed to delete user: ${errorData?.detail || response.statusText}`);
    }
  } catch (error) {
    console.error('Error deleting user:', error);
    onError('An unexpected error occurred while deleting the user');
  }
};
