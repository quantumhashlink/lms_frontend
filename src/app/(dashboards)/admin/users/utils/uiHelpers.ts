// Helper function for role badge styling
export const getRoleBadgeClass = (role: string) => {
  switch (role.toLowerCase()) {
    case 'admin':
      return 'bg-blue-100 text-blue-800';
    case 'finance':
      return 'bg-amber-100 text-amber-800';
    case 'principal':
      return 'bg-purple-100 text-purple-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

// Helper function for status styling
export const getStatusClass = (status: string) => {
  switch (status.toLowerCase()) {
    case 'active':
      return 'bg-green-100 text-green-800';
    case 'inactive':
      return 'bg-gray-100 text-gray-800';
    case 'pending':
      return 'bg-amber-100 text-amber-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

// Helper for generating auto email based on username, role and institute
export const generateEmail = (username: string, role: string, instituteName: string) => {
  // Log the actual institute name received
  console.log('generateEmail received instituteName:', instituteName);
  
  // Check if instituteName is empty or undefined
  if (!instituteName) {
    console.warn('No institute name provided for email generation');
    return `${username}@admin.example.com`;
  }
  
  // Sanitize inputs to handle spaces and special characters
  const sanitizedInstitute = instituteName.toLowerCase().replace(/[^\w]/g, '');
  console.log('Sanitized institute name:', sanitizedInstitute);
  
  return `${username}@admin.${sanitizedInstitute}.com`;
};
