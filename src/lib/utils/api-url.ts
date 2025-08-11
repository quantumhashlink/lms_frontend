/**
 * Get the appropriate API base URL that preserves subdomain information
 * 
 * For example:
 * - If on hope.localhost:3000, returns "http://hope.localhost:8055"
 * - If on localhost:3000, returns "http://localhost:8055"
 * 
 * @returns {string} The API base URL with subdomain preserved
 */
export function getApiBaseUrl(): string {
  // Default API URL when running on server or fallback
  const defaultApiUrl = "http://localhost:8055";
  
  // If not in browser environment, return default
  if (typeof window === 'undefined') {
    return defaultApiUrl;
  }
  
  // Extract the current hostname and port
  const hostname = window.location.hostname;
  
  // Parse hostname to handle subdomains correctly
  const hostnameParts = hostname.split('.');
  
  // Detect if we're on localhost or with a subdomain
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    // For localhost development without subdomain
    return "http://localhost:8055";
  } else if (hostnameParts.length >= 2 && hostnameParts[hostnameParts.length - 1] === 'localhost') {
    // For subdomain.localhost development
    // Example: hope.localhost:3000 -> hope.localhost:8055
    return `http://${hostname}:8055`;
  } else {
    // For production with real domains
    // Use the same protocol (http/https) as the current page
    const protocol = window.location.protocol;
    
    // For regular domain (not localhost), we keep the subdomain
    return `${protocol}//${hostname}:8055`;
  }
}

/**
 * Gets the tenant-specific login endpoint with the correct subdomain
 */
export function getTenantLoginEndpoint(): string {
  return `${getApiBaseUrl()}/api/auth/tenant/login/`;
}

/**
 * Gets the standard login endpoint
 */
export function getStandardLoginEndpoint(): string {
  return `${getApiBaseUrl()}/api/auth/login/`;
}
