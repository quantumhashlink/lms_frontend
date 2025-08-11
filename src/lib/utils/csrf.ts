/**
 * Function to fetch a CSRF token from the server
 * @param endpoint The API endpoint to get the CSRF token from
 * @returns Promise that resolves when the CSRF token is obtained
 */
export async function fetchCsrfToken(endpoint: string): Promise<void> {
  try {
    // Make an OPTIONS request to the endpoint to get the CSRF cookie
    const response = await fetch(endpoint, {
      method: 'OPTIONS',
      credentials: 'include',
    });
    
    // No need to process the response, the browser will handle the cookie
    console.log('CSRF token preflight status:', response.status);
  } catch (error) {
    console.error('Error fetching CSRF token:', error);
  }
}
