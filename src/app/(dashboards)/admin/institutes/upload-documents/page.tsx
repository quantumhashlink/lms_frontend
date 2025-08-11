"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { API_ENDPOINTS } from "@/lib/config/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { XCircle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const documentUploadSchema = z.object({
  instituteName: z.string().min(2, {
    message: "Institute name must be at least 2 characters.",
  }),
  instituteType: z.string().min(1, {
    message: "Please select an institute type."
  }),
  registrationCertificate: z.any()
    .refine((file) => file?.length > 0, "Registration certificate is required"),
  taxDocument: z.any()
    .refine((file) => file?.length > 0, "Tax document is required"),
  educationBoardAffiliation: z.any()
    .refine((file) => file?.length > 0, "Education board affiliation document is required"),
});

type DocumentUploadFormValues = z.infer<typeof documentUploadSchema>;

export default function InstituteDocumentUploadPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  const form = useForm<DocumentUploadFormValues>({
    resolver: zodResolver(documentUploadSchema),
    defaultValues: {
      instituteName: "",
      instituteType: undefined,
    },
  });

  async function onSubmit(data: DocumentUploadFormValues) {
    try {
      setIsLoading(true);
      
      // Convert file objects to FormData for API submission
      const formData = new FormData();
      // Map form field names to API field names
      formData.append("name", data.instituteName);
      formData.append("type", data.instituteType);
      
      if (data.registrationCertificate?.[0]) {
        formData.append("registration_certificate", data.registrationCertificate[0]);
      }
      
      if (data.taxDocument?.[0]) {
        formData.append("tax_document", data.taxDocument[0]);
      }
      
      if (data.educationBoardAffiliation?.[0]) {
        formData.append("education_board_affiliation", data.educationBoardAffiliation[0]);
      }
      
      // Get the stored token
      const token = localStorage.getItem("authToken");
      console.log("Using auth token:", token ? token.substring(0, 20) + "..." : "[No token found]");
      
      // Check if user data is available
      const userData = localStorage.getItem("user");
      console.log("User data available:", userData ? "Yes" : "No");
      
      if (!token) {
        setErrorMessage("You must be logged in to upload documents. Please login first.");
        setShowError(true);
        return;
      }
      
      // Make the API call to upload documents
      const response = await fetch(API_ENDPOINTS.INSTITUTE_REGISTRATION, {
        method: "POST",
        headers: {
          // Format for JWT token is "Bearer token_value"
          Authorization: `Bearer ${token}`
        },
        body: formData,
        credentials: "include", // Include cookies if any
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        setErrorMessage(errorData.message || "Failed to upload documents");
        setShowError(true);
        throw new Error(errorData.message || "Failed to upload documents");
      }
      
      const responseData = await response.json();
      console.log("API response:", responseData);
      
      // Redirect with success state to show popup on institutes page
      const successMessage = responseData.message || "Your institute registration documents have been submitted successfully. We will review and verify them within 3-4 business days.";
      const encodedMessage = encodeURIComponent(successMessage);
      router.push(`/admin/institutes?success=true&message=${encodedMessage}`);
    } catch (error) {
      console.error("Error uploading documents:", error);
      setErrorMessage(`Error: ${error instanceof Error ? error.message : "Failed to upload documents. Please try again."}`);
      setShowError(true);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto py-10">
      {showError && (
        <Alert variant="destructive" className="mb-6 shadow-lg">
          <XCircle className="h-5 w-5" />
          <AlertTitle className="font-semibold text-lg mb-2">Error</AlertTitle>
          <AlertDescription>
            {errorMessage}
          </AlertDescription>
        </Alert>
      )}
      
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Institute Document Upload</CardTitle>
          <CardDescription>
            Please provide the required documents to register your institute
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid gap-6">
                <FormField
                  control={form.control}
                  name="instituteName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Institute Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter institute name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="instituteType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Institute Type</FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          disabled={isLoading}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select institute type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="School">School</SelectItem>
                            <SelectItem value="College">College</SelectItem>
                            <SelectItem value="University">University</SelectItem>
                            <SelectItem value="Training">Training Center</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-6">
                <FormField
                  control={form.control}
                  name="registrationCertificate"
                  render={({ field: { onChange, value, ...rest } }) => (
                    <FormItem>
                      <FormLabel>Registration Certificate</FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept="application/pdf,image/jpeg,image/png"
                          onChange={(e) => onChange(e.target.files)}
                          disabled={isLoading}
                          {...rest}
                        />
                      </FormControl>
                      <FormDescription>
                        Upload the institute registration certificate (PDF, JPG, PNG)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="taxDocument"
                  render={({ field: { onChange, value, ...rest } }) => (
                    <FormItem>
                      <FormLabel>Tax Document</FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept="application/pdf,image/jpeg,image/png"
                          onChange={(e) => onChange(e.target.files)}
                          disabled={isLoading}
                          {...rest}
                        />
                      </FormControl>
                      <FormDescription>
                        Upload the institute tax document (PDF, JPG, PNG)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="educationBoardAffiliation"
                  render={({ field: { onChange, value, ...rest } }) => (
                    <FormItem>
                      <FormLabel>Education Board Affiliation</FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept="application/pdf,image/jpeg,image/png"
                          onChange={(e) => onChange(e.target.files)}
                          disabled={isLoading}
                          {...rest}
                        />
                      </FormControl>
                      <FormDescription>
                        Upload the education board affiliation document (PDF, JPG, PNG)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-end space-x-4">
                <Button 
                  variant="outline" 
                  onClick={() => router.back()}
                  disabled={isLoading}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "Uploading..." : "Submit Documents"}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
