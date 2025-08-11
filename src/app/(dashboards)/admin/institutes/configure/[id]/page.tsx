"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { API_BASE_URL, API_ENDPOINTS } from "@/lib/config/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, ArrowLeft, CheckCircle, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

// Define schema for institute configuration
const instituteConfigSchema = z.object({
  subdomain: z.string()
    .min(3, { message: "Subdomain must be at least 3 characters" })
    .max(30, { message: "Subdomain cannot exceed 30 characters" })
    .regex(/^[a-zA-Z0-9-]+$/, { 
      message: "Subdomain can only contain letters, numbers, and hyphens"
    }),
  primary_color: z.string().default("#1e40af"),
  secondary_color: z.string().default("#3b82f6"),
  // Removed custom_domain as per user request
  logo_url: z.any().optional(),
});

type FormValues = z.infer<typeof instituteConfigSchema>;

export default function InstituteConfigPage({ params }: { params: { id: string } }) {
  // Access params directly - the warning is just for future compatibility
  // We'll ignore the warning for now as the React.use() approach causes errors in client components
  const instituteId = params.id;
  
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [institute, setInstitute] = useState<any>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [configId, setConfigId] = useState<string | null>(null);
  
  // Use FormValues type explicitly
  const form = useForm<FormValues>({
    resolver: zodResolver(instituteConfigSchema) as any, // Type cast resolver
    defaultValues: {
      subdomain: "",
      primary_color: "#1e40af",
      secondary_color: "#3b82f6",
      // Removed custom_domain as per user request
      logo_url: "",
    },
  });
  
  // Fetch institute data
  useEffect(() => {
    async function fetchInstituteData() {
      try {
        setIsLoading(true);
        setError(null);
        
        const authToken = localStorage.getItem('authToken');
        
        if (!authToken) {
          throw new Error('Authentication token not found');
        }
        
        // First get institute details
        const instituteResponse = await fetch(`${API_ENDPOINTS.INSTITUTE_REGISTRATION}${instituteId}/`, {
          headers: {
            'Authorization': `Bearer ${authToken}`
          }
        });
        
        if (!instituteResponse.ok) {
          throw new Error(`Error fetching institute: ${instituteResponse.status}`);
        }
        
        const instituteData = await instituteResponse.json();
        setInstitute(instituteData);
        
        // Get configurations for this institute directly from the base API endpoint
        try {
          // We need to use the base endpoint and filter by institute ID
          const configResponse = await fetch(`${API_ENDPOINTS.INSTITUTE_CONFIGURATION}?institute=${instituteId}`, {
            headers: {
              'Authorization': `Bearer ${authToken}`
            }
          });
          
          if (configResponse.ok) {
            const configData = await configResponse.json();
            console.log('Config data:', configData);
            
            // Handle possible response formats - could be a single object or list of results
            let config;
            if (Array.isArray(configData)) {
              // If we get an array, use the first item (should only be one config per institute)
              config = configData.length > 0 ? configData[0] : null;
            } else if (configData && configData.results && Array.isArray(configData.results)) {
              // DRF paginated response
              config = configData.results.length > 0 ? configData.results[0] : null;
            } else {
              // Direct object response
              config = configData;
            }
            
            if (config) {
              // Store the configuration ID for updates if it exists and is valid
              console.log('Found configuration:', config);
              
              // Make sure we have a valid ID (must be truthy and not undefined/null)
              if (config.id && config.id !== undefined && config.id !== null) {
                const idString = String(config.id); // Convert to string
                setConfigId(idString);
                console.log('ConfigId set to:', idString);
              } else {
                console.warn('No ID found in config object');
              }
              
              // If the institute has a logo, set the preview
              if (config.logo) {
                // For existing logos, we'll display them from the backend URL
                const logoUrl = config.logo.startsWith('http') 
                  ? config.logo 
                  : `${API_BASE_URL}${config.logo}`;
                  
                // Set logo preview for existing logo
                setLogoPreview(logoUrl);
              }
              
              form.reset({
                subdomain: config.subdomain || "",
                primary_color: config.primary_color || "#1e40af",
                secondary_color: config.secondary_color || "#3b82f6",
                // Removed custom_domain field
                logo_url: config.logo || "", // Use logo field from backend
              });
              
              console.log('Form reset with values:', {
                subdomain: config.subdomain || "",
                primary_color: config.primary_color || "#1e40af",
                secondary_color: config.secondary_color || "#3b82f6",
                // Removed custom_domain field
                logo_url: config.logo || ""
              });
            } else {
              // If no config exists, generate a subdomain suggestion based on institute name
              console.log('No existing configuration found, suggesting subdomain');
              const suggestedSubdomain = instituteData.name
                .toLowerCase()
                .replace(/[^a-z0-9]/g, '-')
                .replace(/-+/g, '-')
                .replace(/^-|-$/g, '');
              
              form.setValue('subdomain', suggestedSubdomain);
            }
          } else {
            // Handle error response from configuration endpoint
            console.log('Config endpoint error:', configResponse.status);
            // Still suggest a subdomain based on institute name
            const suggestedSubdomain = instituteData.name
              .toLowerCase()
              .replace(/[^a-z0-9]/g, '-')
              .replace(/-+/g, '-')
              .replace(/^-|-$/g, '');
            
            form.setValue('subdomain', suggestedSubdomain);
          }
        } catch (configErr) {
          console.error('Error fetching configuration:', configErr);
          // This is not a critical error, just means no config exists yet
          // Still suggest a subdomain based on institute name
          const suggestedSubdomain = instituteData.name
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '');
          
          form.setValue('subdomain', suggestedSubdomain);
        }
      } catch (err: any) {
        console.error('Failed to fetch institute data:', err);
        setError(err.message || 'Failed to load institute');
      } finally {
        setIsLoading(false);
      }
    }
    
    fetchInstituteData();
  }, [instituteId, form]);
  
  async function onSubmit(data: FormValues) {
    try {
      setIsSubmitting(true);
      setError(null);
      setSuccess(null);
      
      // Only validate subdomain for new configurations
      if (!configId && data.subdomain) {
        const subdomainRegex = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
        if (!subdomainRegex.test(data.subdomain)) {
          setError('Subdomain can only contain lowercase letters, numbers, and hyphens. It must start and end with a letter or number.');
          setIsSubmitting(false);
          return;
        }
      }
      
      console.log('Submitting configuration:', data);
      console.log('Current configId state:', configId);
      
      // Get auth token from local storage
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError("Authentication token not found. Please login again.");
        setIsSubmitting(false);
        return;
      }
      
      // Check if we're updating (valid configId) or creating new
      const isUpdating = !!(configId && configId !== 'null' && configId !== 'undefined');
      console.log('Is this an update operation?', isUpdating);
      
      // Initialize request options
      let requestBody;
      let useFormData = false;
      
      if (isUpdating) {
        // For updates, only send color changes
        requestBody = {
          primary_color: data.primary_color,
          secondary_color: data.secondary_color,
        };
        useFormData = false;
        console.log('Update data (colors only):', requestBody);
      } else {
        // For new configurations, send all required fields
        const formData = new FormData();
        formData.append('institute', instituteId);
        formData.append('subdomain', data.subdomain);
        formData.append('primary_color', data.primary_color);
        formData.append('secondary_color', data.secondary_color);
        requestBody = formData;
        useFormData = true;
        requestBody = formData;
        useFormData = true;
      }
      
      // Removed custom_domain field as per user request
      
      // Handle the logo_url field - could be a File object or a string URL
      if (data.logo_url && useFormData) {
        // Only handle file uploads for FormData (new configurations)
        if (data.logo_url instanceof File) {
          // If it's a file object from the file input, append as 'logo'
          (requestBody as FormData).append('logo', data.logo_url);
        } else if (typeof data.logo_url === 'string' && data.logo_url.startsWith('http')) {
          // If it's still a URL string, we won't send it - backend expects a file
          console.log('Logo URL is a string, skipping upload:', data.logo_url);
          // We don't modify existing logos if no new file is provided
        }
      }
      
      if (useFormData) {
        console.log('FormData contents:');
        for (const pair of (requestBody as FormData).entries()) {
          console.log(pair[0], pair[1]);
        }
      } else {
        console.log('Request body:', requestBody);
      }
      
      // Separate logic for updates vs new configurations
      let method, url;
      const requestOptions: RequestInit = {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'X-Requested-With': 'XMLHttpRequest',
        } as Record<string, string>
      };

      // Check if this is an update (has valid configId)
      if (configId && typeof configId === 'string' && configId.match(/^\d+$/)) {
        // For updates: only send color changes
        method = 'PATCH';
        url = `${API_BASE_URL}/api/institutes/institutes/configuration/${configId}/`;
        requestOptions.method = 'PATCH';
        (requestOptions.headers as Record<string, string>)['Content-Type'] = 'application/json';
        requestOptions.body = JSON.stringify({
          primary_color: data.primary_color,
          secondary_color: data.secondary_color,
        });
        console.log('Updating colors only:', {
          primary_color: data.primary_color,
          secondary_color: data.secondary_color,
        });
      } else {
        // For new configurations
        method = 'POST';
        url = API_ENDPOINTS.INSTITUTE_CONFIGURATION;
        requestOptions.method = 'POST';
        const formData = new FormData();
        formData.append('institute', instituteId);
        formData.append('subdomain', data.subdomain);
        formData.append('primary_color', data.primary_color);
        formData.append('secondary_color', data.secondary_color);
        requestOptions.body = formData;
      }
      
      console.log('Request:', {
        method,
        url,
        isUpdate: !!configId,
        headers: requestOptions.headers
      });
      
      console.log('Request options:', { 
        method: requestOptions.method,
        url,
        headers: requestOptions.headers 
      });
      
      const response = await fetch(url, requestOptions);
      
      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);
      
      // Handle possible response formats
      let responseData;
      try {
        responseData = await response.json();
        console.log('Response JSON:', responseData);
        
        if (!response.ok) {
          console.error('Request failed with status:', response.status);
          console.error('Error details:', responseData);
          
          // Handle subdomain validation errors
          if (responseData?.details?.subdomain) {
            const subdomainError = Array.isArray(responseData.details.subdomain) 
              ? responseData.details.subdomain[0] 
              : responseData.details.subdomain;
              
            setError(`Subdomain error: ${subdomainError}`);
            throw new Error(`Subdomain error: ${subdomainError}`);
          }
          
          // Handle other validation errors
          // Handle other validation errors
          if (responseData?.details) {
            const errorMessages = Object.entries(responseData.details)
              .map(([field, errors]) => {
                const errorMessage = Array.isArray(errors) ? errors[0] : errors;
                return `${field}: ${errorMessage}`;
              })
              .join('; ');
            setError(errorMessages);
          }
          
          throw new Error(responseData?.error || 'Configuration update failed');
        }
      } catch (e) {
        if (!responseData) {
          const responseText = await response.text();
          console.log('Response text:', responseText);
          responseData = { message: responseText || 'Unknown error' };
        }
        throw e;
      }
      
      if (response.ok) {
        const operation = configId ? 'updated' : 'created';
        setSuccess(`Institute configuration ${operation} successfully!`);
        console.log('Configuration saved:', responseData);
        
        // Handle different response formats - could be direct object or nested under 'configuration'
        const configData = responseData.configuration || responseData;
        
        // If this was a new configuration, store its ID
        if (!configId && configData.id) {
          setConfigId(configData.id);
          console.log('New configuration ID saved:', configData.id);
        }
        
        // Update form with the new values
        form.reset({
          ...form.getValues(),
          primary_color: configData.primary_color || form.getValues('primary_color'),
          secondary_color: configData.secondary_color || form.getValues('secondary_color'),
        });
        
        // Update logo preview if a new logo was uploaded
        if (configData.logo) {
          const logoUrl = configData.logo.startsWith('http')
            ? configData.logo
            : `${API_BASE_URL}${configData.logo}`;
          setLogoPreview(logoUrl);
        }
      } else {
        // Handle API error response
        if (typeof responseData === 'object' && responseData !== null) {
          // Format validation errors for display
          const errorMessages = Object.entries(responseData)
            .map(([field, errors]) => {
              if (Array.isArray(errors)) {
                return `${field}: ${errors.join(', ')}`;
              }
              return `${field}: ${errors}`;
            })
            .join('; ');
          setError(errorMessages || "Failed to update configuration. Please try again.");
        } else {
          setError(responseData.message || responseData.error || "Failed to update configuration. Please try again.");
        }
        console.error('Configuration save failed:', responseData);
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
      console.error('Error updating configuration:', err);
    } finally {
      setIsSubmitting(false);
    }
  }
  
  // Check subdomain availability (can be connected to a real API endpoint)
  const checkSubdomainAvailability = async (subdomain: string) => {
    // This is a placeholder for a real API call
    return new Promise<boolean>((resolve) => {
      setTimeout(() => {
        // For demo purposes, we're assuming subdomains with "taken" are not available
        const isAvailable = !subdomain.includes('taken');
        resolve(isAvailable);
      }, 500);
    });
  };
  
  const handleSubdomainBlur = async () => {
    const subdomain = form.getValues('subdomain');
    if (subdomain && subdomain.length >= 3) {
      const isAvailable = await checkSubdomainAvailability(subdomain);
      if (!isAvailable) {
        form.setError('subdomain', {
          type: 'manual',
          message: 'This subdomain is already taken'
        });
      }
    }
  };
  
  if (isLoading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex flex-col items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="mt-4 text-muted-foreground">Loading institute details...</p>
        </div>
      </div>
    );
  }
  
  if (error && !institute) {
    return (
      <div className="container mx-auto p-6">
        <div className="mb-6">
          <Alert className="border-red-500 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-500" />
            <AlertTitle className="text-red-700">Error</AlertTitle>
            <AlertDescription className="text-red-700">{error}</AlertDescription>
            <Button variant="outline" className="mt-4" onClick={() => router.push('/admin/institutes')}>
              Return to Institutes
            </Button>
          </Alert>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <Button 
          variant="outline" 
          onClick={() => router.push('/admin/institutes')}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Institutes
        </Button>
        <h1 className="text-2xl font-bold">Configure Institute</h1>
        <p className="text-muted-foreground">
          Set up access and configuration for <span className="font-semibold">{institute?.name}</span>
        </p>
      </div>
      
      {success && (
        <Alert className="mb-6 bg-green-50 border-green-200">
          <CheckCircle className="h-4 w-4 text-green-500" />
          <AlertDescription className="text-green-700">{success}</AlertDescription>
        </Alert>
      )}
      
      {error && (
        <Alert className="mb-6 border-red-500 bg-red-50">
          <AlertCircle className="h-4 w-4 text-red-500" />
          <AlertDescription className="text-red-700">{error}</AlertDescription>
        </Alert>
      )}
      
      <Tabs defaultValue="access" className="max-w-4xl">
        <TabsList>
          <TabsTrigger value="access">Access & Domain</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
        </TabsList>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit((data) => onSubmit(data as unknown as FormValues))}>
            <TabsContent value="access">
              <Card>
                <CardHeader>
                  <CardTitle>Access & Domain Settings</CardTitle>
                  <CardDescription>
                    Configure how users access your institute portal
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-5">
                    <div className="grid grid-cols-1 gap-4">
                      <FormField
                        control={form.control}
                        name="subdomain"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Subdomain</FormLabel>
                            <FormDescription>
                              Choose a subdomain for your institute website
                            </FormDescription>
                            <div className="flex items-center gap-2">
                              <FormControl>
                                <Input placeholder="yourschool" {...field} />
                              </FormControl>
                              <span className="text-sm text-muted-foreground">.quantumhashlink.com</span>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="appearance">
              <Card>
                <CardHeader>
                  <CardTitle>Appearance Settings</CardTitle>
                  <CardDescription>
                    Customize how your institute portal looks
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                   <FormField
                    control={form.control}
                    name="logo_url"
                    render={({ field: { value, onChange, ...field } }) => (
                      <FormItem>
                        <FormLabel>Institute Logo</FormLabel>
                        <FormControl>
                          <div className="space-y-2">
                            <Input 
                              type="file" 
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  // Store the file object directly
                                  onChange(file);
                                  
                                  // Generate preview
                                  const reader = new FileReader();
                                  reader.onload = (event) => {
                                    if (event.target?.result) {
                                      setLogoPreview(event.target.result as string);
                                    }
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                              disabled={isSubmitting}
                              {...field}
                            />
                            
                            {/* Show logo preview */}
                            {(logoPreview || (value && typeof value === 'string')) && (
                              <div className="mt-4">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium">Logo Preview:</span>
                                  <Button 
                                    type="button" 
                                    variant="outline" 
                                    size="sm"
                                    onClick={() => {
                                      setLogoPreview(null);
                                      onChange(null);
                                    }}
                                    disabled={isSubmitting}
                                  >
                                    Remove Logo
                                  </Button>
                                </div>
                                <div
                                  className="w-full h-32 bg-center bg-no-repeat bg-contain border rounded p-2"
                                  style={{ 
                                    backgroundImage: logoPreview 
                                      ? `url(${logoPreview})` 
                                      : value && typeof value === 'string' 
                                        ? `url(${value.startsWith('http') ? value : `${API_BASE_URL}${value}`})` 
                                        : undefined 
                                  }}
                                ></div>
                              </div>
                            )}
                          </div>
                        </FormControl>
                        <FormDescription>
                          Upload your institute logo (PNG, JPG, SVG formats recommended)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="primary_color"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Primary Color</FormLabel>
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-10 h-10 rounded border" 
                              style={{ backgroundColor: field.value }}
                            />
                            <FormControl>
                              <Input 
                                {...field}
                                type="color"
                                disabled={isSubmitting}
                              />
                            </FormControl>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="secondary_color"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Secondary Color</FormLabel>
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-10 h-10 rounded border" 
                              style={{ backgroundColor: field.value }}
                            />
                            <FormControl>
                              <Input 
                                {...field}
                                type="color"
                                disabled={isSubmitting}
                              />
                            </FormControl>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="mt-6 p-4 border rounded-md">
                    <h3 className="font-medium mb-2">Preview</h3>
                    <div 
                      className="p-4 rounded-md text-white flex items-center justify-center" 
                      style={{ backgroundColor: form.getValues('primary_color') }}
                    >
                      Primary Color
                    </div>
                    <div 
                      className="mt-2 p-4 rounded-md text-white flex items-center justify-center" 
                      style={{ backgroundColor: form.getValues('secondary_color') }}
                    >
                      Secondary Color
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <div className="mt-6">
              <Button 
                type="submit"
                disabled={isSubmitting}
                className="mr-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : "Save Configuration"}
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => router.push('/admin/institutes')}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      </Tabs>
    </div>
  );
}
function fetchInstituteData() {
  throw new Error("Function not implemented.");
}

