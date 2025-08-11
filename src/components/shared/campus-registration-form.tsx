"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CampusRegistrationData, campusRegistrationSchema } from "@/lib/schemas/auth-schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export function CampusRegistrationForm() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const form = useForm<CampusRegistrationData>({
    resolver: zodResolver(campusRegistrationSchema),
    defaultValues: {
      campusName: "",
      instituteType: undefined,
      educationLevel: "",
      affiliatedInstitute: "",
      mediumOfInstruction: undefined,
      motto: "",
      establishmentDate: new Date(),
      address: {
        city: "",
        province: "",
        postalCode: "",
      },
      contactNumber: "",
      website: "",
      whatsappNumber: "",
      email: "",
      registrationNumber: "",
      termsAccepted: false,
    },
  });

  async function onSubmit(data: CampusRegistrationData) {
    try {
      setIsLoading(true);
      // Here will be the actual API call to register the campus
      console.log(data);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Redirect to admin dashboard
      router.push("/admin");
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Campus Registration</CardTitle>
        <CardDescription className="text-center">
          Please provide campus details
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="campusName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Campus Name</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Enter campus name" 
                      {...field} 
                      disabled={isLoading}
                    />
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
                  <Select 
                    onValueChange={field.onChange} 
                    defaultValue={field.value}
                    disabled={isLoading}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select institute type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="School">School</SelectItem>
                      <SelectItem value="College">College</SelectItem>
                      <SelectItem value="Academy">Academy</SelectItem>
                      <SelectItem value="Coaching">Coaching</SelectItem>
                      <SelectItem value="College+School">College+School</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="educationLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Education Level</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="e.g., Nursery-10, Intermediate" 
                      {...field} 
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="affiliatedInstitute"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Affiliated Institute</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="e.g., Nursery-10, Intermediate" 
                      {...field} 
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="mediumOfInstruction"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Medium of Instruction</FormLabel>
                  <Select 
                    onValueChange={field.onChange} 
                    defaultValue={field.value}
                    disabled={isLoading}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Urdu">Urdu</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="motto"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Institute Motto or Tagline</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Enter motto (optional)" 
                      {...field} 
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="establishmentDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date of Establishment</FormLabel>
                  <FormControl>
                    <Input 
                      type="date" 
                      {...field} 
                      value={field.value ? new Date(field.value).toISOString().substring(0, 10) : ""}
                      onChange={(e) => field.onChange(new Date(e.target.value))}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="space-y-4 p-4 border rounded-md">
              <h3 className="text-lg font-medium">Institute Address</h3>
              
              <FormField
                control={form.control}
                name="address.city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter city" 
                        {...field} 
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="address.province"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Province</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter province" 
                        {...field} 
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="address.postalCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Postal Code</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter postal code" 
                        {...field} 
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="contactNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Official Contact Number</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Enter contact number" 
                      {...field} 
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="website"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Website/Social Links</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Enter website URL (optional)" 
                      {...field} 
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="whatsappNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>WhatsApp Number</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Enter WhatsApp number" 
                      {...field} 
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Official Email Address</FormLabel>
                  <FormControl>
                    <Input 
                      type="email"
                      placeholder="Enter email address" 
                      {...field} 
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="registrationNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Institute Registration Number</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Enter registration number" 
                      {...field} 
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="space-y-2">
              <h3 className="text-lg font-medium">Document Uploads</h3>
              <p className="text-sm text-muted-foreground">
                Please upload the following documents (PDF/Image formats)
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Institute Registration Certificate</label>
                  <Input type="file" disabled={isLoading} />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Affiliation Letter from Board</label>
                  <Input type="file" disabled={isLoading} />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">NOC</label>
                  <Input type="file" disabled={isLoading} />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Fire Safety Certificate</label>
                  <Input type="file" disabled={isLoading} />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Building Safety Certificate</label>
                  <Input type="file" disabled={isLoading} />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Health and Sanitation Certificate</label>
                  <Input type="file" disabled={isLoading} />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Tax Registration Certificate</label>
                  <Input type="file" disabled={isLoading} />
                </div>
              </div>
            </div>
            
            <FormField
              control={form.control}
              name="termsAccepted"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>
                      I accept the terms and conditions
                    </FormLabel>
                    <FormDescription>
                      By checking this box, you confirm that all information provided is accurate and all documents uploaded are valid.
                    </FormDescription>
                  </div>
                </FormItem>
              )}
            />
            
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Submitting..." : "Submit Registration"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
