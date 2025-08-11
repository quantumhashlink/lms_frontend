"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertCircle, ArrowLeft, Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Link from "next/link";
import { API_ENDPOINTS } from "@/lib/config/api";

// Define schema for institute edit form
const instituteEditSchema = z.object({
  name: z.string().min(3, { message: "Institute name must be at least 3 characters" }),
  type: z.string().min(1, { message: "Please select an institute type" }),
  registration_certificate: z.any().optional(),
  tax_document: z.any().optional(),
  education_board_affiliation: z.any().optional(),
});

type InstituteEditFormData = z.infer<typeof instituteEditSchema>;

export default function EditInstitutePage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [institute, setInstitute] = useState<any>(null);
  const [documentsChanged, setDocumentsChanged] = useState({
    registration_certificate: false,
    tax_document: false,
    education_board_affiliation: false,
  });
  
  const form = useForm<InstituteEditFormData>({
    resolver: zodResolver(instituteEditSchema),
    defaultValues: {
      name: "",
      type: "",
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
        
        const response = await fetch(API_ENDPOINTS.getInstituteDeleteEndpoint(params.id), {
          headers: {
            'Authorization': `Bearer ${authToken}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          credentials: 'include'
        });
        
        if (!response.ok) {
          throw new Error(`Error fetching institute data: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Institute data:', data);
        setInstitute(data);
        
        // Set form values
        form.reset({
          name: data.name || "",
          type: data.type || "",
        });
      } catch (err: any) {
        console.error('Failed to fetch institute data:', err);
        setError(err.message || 'Failed to load institute');
      } finally {
        setIsLoading(false);
      }
    }
    
    fetchInstituteData();
  }, [params.id, form]);
  
  async function onSubmit(data: InstituteEditFormData) {
    try {
      setIsSubmitting(true);
      setError(null);
      
      const authToken = localStorage.getItem('authToken');
      
      if (!authToken) {
        throw new Error('Authentication token not found');
      }
      
      // Create FormData to send files
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('type', data.type);
      
      // Append files only if they were changed
      if (data.registration_certificate && documentsChanged.registration_certificate) {
        formData.append('registration_certificate', data.registration_certificate);
      }
      
      if (data.tax_document && documentsChanged.tax_document) {
        formData.append('tax_document', data.tax_document);
      }
      
      if (data.education_board_affiliation && documentsChanged.education_board_affiliation) {
        formData.append('education_board_affiliation', data.education_board_affiliation);
      }
      
      const response = await fetch(API_ENDPOINTS.getInstituteDeleteEndpoint(params.id), {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${authToken}`
        },
        body: formData
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update institute');
      }
      
      const result = await response.json();
      console.log('Update result:', result);
      
      // Redirect back to institutes list with success message
      router.push('/admin/institutes');
    } catch (err: any) {
      console.error('Failed to update institute:', err);
      setError(err.message || 'Failed to update institute');
    } finally {
      setIsSubmitting(false);
    }
  }
  
  // Handle file change tracking
  function handleFileChange(field: keyof typeof documentsChanged) {
    setDocumentsChanged(prev => ({
      ...prev,
      [field]: true
    }));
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
        <h1 className="text-2xl font-bold">Edit Institute</h1>
        <p className="text-muted-foreground">Update institute details and documents</p>
      </div>
      
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : error ? (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
          <Button variant="outline" className="ml-auto" onClick={() => router.push('/admin/institutes')}>
            Return to Institutes
          </Button>
        </Alert>
      ) : (
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Edit Institute</CardTitle>
            <CardDescription>
              Update institute information and documents. Replacing any document will require admin approval again.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Name Field */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Institute Name</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Enter institute name" 
                          {...field}
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {/* Type Field */}
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Institute Type</FormLabel>
                      <Select 
                        onValueChange={field.onChange} 
                        defaultValue={field.value}
                        disabled={isSubmitting}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select institute type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="University">University</SelectItem>
                          <SelectItem value="College">College</SelectItem>
                          <SelectItem value="School">School</SelectItem>
                          <SelectItem value="Technical Institute">Technical Institute</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {/* Registration Certificate */}
                <FormField
                  control={form.control}
                  name="registration_certificate"
                  render={({ field: { value, onChange, ...field } }) => (
                    <FormItem>
                      <FormLabel>Registration Certificate {documentsChanged.registration_certificate && <span className="text-sm text-amber-600">(New document to be uploaded)</span>}</FormLabel>
                      <FormControl>
                        <Input 
                          type="file" 
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              onChange(file);
                              handleFileChange('registration_certificate');
                            }
                          }}
                          {...field}
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <p className="text-sm text-muted-foreground">
                        {institute?.registration_certificate ? 
                          documentsChanged.registration_certificate ? 
                            "Current file will be replaced" : 
                            "Current file: " + institute.registration_certificate.split('/').pop() : 
                          "No file currently uploaded"}
                      </p>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {/* Tax Document */}
                <FormField
                  control={form.control}
                  name="tax_document"
                  render={({ field: { value, onChange, ...field } }) => (
                    <FormItem>
                      <FormLabel>Tax Document {documentsChanged.tax_document && <span className="text-sm text-amber-600">(New document to be uploaded)</span>}</FormLabel>
                      <FormControl>
                        <Input 
                          type="file" 
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              onChange(file);
                              handleFileChange('tax_document');
                            }
                          }}
                          {...field}
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <p className="text-sm text-muted-foreground">
                        {institute?.tax_document ? 
                          documentsChanged.tax_document ? 
                            "Current file will be replaced" : 
                            "Current file: " + institute.tax_document.split('/').pop() : 
                          "No file currently uploaded"}
                      </p>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {/* Education Board Affiliation */}
                <FormField
                  control={form.control}
                  name="education_board_affiliation"
                  render={({ field: { value, onChange, ...field } }) => (
                    <FormItem>
                      <FormLabel>Education Board Affiliation {documentsChanged.education_board_affiliation && <span className="text-sm text-amber-600">(New document to be uploaded)</span>}</FormLabel>
                      <FormControl>
                        <Input 
                          type="file" 
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              onChange(file);
                              handleFileChange('education_board_affiliation');
                            }
                          }}
                          {...field}
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <p className="text-sm text-muted-foreground">
                        {institute?.education_board_affiliation ? 
                          documentsChanged.education_board_affiliation ? 
                            "Current file will be replaced" : 
                            "Current file: " + institute.education_board_affiliation.split('/').pop() : 
                          "No file currently uploaded"}
                      </p>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {/* Form actions */}
                <div className="flex justify-end space-x-4 pt-4">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => router.push('/admin/institutes')}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Updating...
                      </>
                    ) : "Update Institute"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
