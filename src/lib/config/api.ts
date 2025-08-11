// Import the dynamic API URL function
import { getApiBaseUrl } from "@/lib/utils/api-url";

// Function to get the API base URL dynamically
function getDynamicBaseUrl(): string {
  if (typeof window === 'undefined') {
    return "http://localhost:8055"; // Default for server-side rendering
  }
  
  try {
    return getApiBaseUrl();
  } catch (e) {
    console.error("Error getting API base URL:", e);
    return "http://localhost:8055"; // Fallback
  }
}

// API configuration - will be initialized with the correct URL based on environment
export const API_BASE_URL = getDynamicBaseUrl();

// API endpoints
export const API_ENDPOINTS = {
  LOGIN:                     `${API_BASE_URL}/api/auth/login/`,
  TENANT_LOGIN:              `${API_BASE_URL}/api/auth/tenant/login/`,
  REGISTER:                  `${API_BASE_URL}/api/auth/register/`,
  LOGOUT:                    `${API_BASE_URL}/api/auth/logout/`,
  RESEND_VERIFICATION:       `${API_BASE_URL}/api/auth/resend-verification/`,
  INSTITUTE_REGISTRATION:    `${API_BASE_URL}/api/institutes/institutes/`,
  INSTITUTE_CONFIGURATION:   `${API_BASE_URL}/api/institutes/institutes/configuration/`,  // Ensure trailing slash is present
  // User management endpoints
  USER_INSTITUTES:           `${API_BASE_URL}/api/institutes/user-institutes/`,
  ALL_USERS:                 `${API_BASE_URL}/api/institutes/all-users/`,
  USERS:                     `${API_BASE_URL}/api/institutes/users/`,
  
  // Helper function to get configuration for a specific institute
  getInstituteConfigEndpoint: (id: string | number) => 
    `${API_BASE_URL}/api/institutes/institutes/configuration/?institute=${id}`,
  // Helper function to update a specific institute configuration
  updateInstituteConfigEndpoint: (configId: string | number) => 
    `${API_BASE_URL}/api/institutes/institutes/configuration/${configId}/`,
  // Helper function for logo removal endpoint
  getInstituteLogoRemoveEndpoint: (configId: string | number) =>
    `${API_BASE_URL}/api/institutes/institutes/configuration/${configId}/remove_logo/`,
  // User management helper functions
  getUserEndpoint: (userId: string | number) =>
    `${API_BASE_URL}/api/institutes/users/${userId}/`,
  // Institute deletion endpoint
  getInstituteDeleteEndpoint: (instituteId: string | number) =>
    `${API_BASE_URL}/api/institutes/institutes/${instituteId}/`,
  // Add other endpoints as needed
};

