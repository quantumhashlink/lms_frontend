// API configuration

// Base URL for API requests
export const API_BASE_URL = 'http://127.0.0.1:8055';

// API endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: `${API_BASE_URL}/api/auth/login/`,
    REGISTER: `${API_BASE_URL}/api/auth/register/`,
    VERIFY_EMAIL: `${API_BASE_URL}/api/auth/verify-email/`,
    RESEND_VERIFICATION: `${API_BASE_URL}/api/auth/resend-verification/`,
    PASSWORD_RESET: `${API_BASE_URL}/api/auth/password-reset/`,
    PASSWORD_RESET_CONFIRM: `${API_BASE_URL}/api/auth/password-reset-confirm/`,
    LOGOUT: `${API_BASE_URL}/api/auth/logout/`,
  },
  
  // Registration endpoints
  INSTITUTE_REGISTRATION: `${API_BASE_URL}/api/registration/institutes/`,
  INSTITUTE_CONFIGURATION: `${API_BASE_URL}/api/registration/institutes/configuration/`,
  INSTITUTE_BRANDING: `${API_BASE_URL}/api/registration/institutes/branding/`,
};
