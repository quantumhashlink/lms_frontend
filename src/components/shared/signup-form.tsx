"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { API_ENDPOINTS } from "@/lib/config/api";
import { RegistrationFormData, registrationSchema } from "@/lib/schemas/auth-schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export function SignupForm() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const form = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      username: "",
      email: "",
      phone_number: "",
      password: "",
      confirm_password: "",
    },
  });

  async function onSubmit(data: RegistrationFormData) {
    try {
      setIsLoading(true);
      
      // API call to register
      const response = await fetch(API_ENDPOINTS.REGISTER, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: data.username,
          email: data.email,
          phone_number: data.phone_number,
          password: data.password,
          confirm_password: data.confirm_password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        // Handle API errors
        console.log('Registration error response:', result); // Debug logging
        
        // Default error message if we can't find specific errors
        const errorMessage = result.detail || result.message || 
          (typeof result.error === 'string' ? result.error : 'Registration failed. Please try again.');
        
        // Django errors can come directly in the result object OR in result.errors
        // Handle both formats
        const errors = result.errors || result;
        
        let hasFieldErrors = false;
        
        // Check for email exists error
        if (errors.email && Array.isArray(errors.email) && errors.email.length > 0) {
          form.setError('email', {
            type: 'manual',
            message: errors.email[0]
          });
          hasFieldErrors = true;
        } else if (errors.email_exists) {
          form.setError('email', {
            type: 'manual',
            message: 'This email is already registered. Please use a different email or try to login.'
          });
          hasFieldErrors = true;
        }
        
        // Check for username exists error
        if (errors.username && Array.isArray(errors.username) && errors.username.length > 0) {
          form.setError('username', {
            type: 'manual',
            message: errors.username[0]
          });
          hasFieldErrors = true;
        } else if (errors.username_exists) {
          form.setError('username', {
            type: 'manual',
            message: 'This username is already taken. Please choose another one.'
          });
          hasFieldErrors = true;
        }
        
        // Handle any other field-specific errors
        Object.entries(errors).forEach(([field, message]) => {
          // Skip already handled fields and non-field errors
          if (['email_exists', 'username_exists', 'email', 'username', 'detail', 'message', 'non_field_errors'].includes(field)) {
            return;
          }
          
          if (field in form.getValues()) {
            form.setError(field as any, { 
              type: 'manual', 
              message: Array.isArray(message) ? message[0] : message as string 
            });
            hasFieldErrors = true;
          }
        });
        
        // If no field-specific errors were set, show a general error
        if (!hasFieldErrors) {
          // Check for non-field errors
          if (errors.non_field_errors && Array.isArray(errors.non_field_errors)) {
            form.setError('root', { 
              type: 'manual',
              message: errors.non_field_errors[0]
            });
          } else {
            form.setError('root', { 
              type: 'manual',
              message: errorMessage
            });
          }
        }
        
        return;
      }

      // If registration successful
      if (result.user) {
        // Optionally store user data in localStorage
        localStorage.setItem('user', JSON.stringify(result.user));
      }
      
      if (result.token) {
        // Store auth token
        localStorage.setItem('authToken', result.token);
      }
      
      // Show success message or redirect
      router.push("/login?registered=true");
      
    } catch (error: any) {
      console.error('Registration error:', error);
      // Show error to user
      form.setError('root', { 
        type: 'manual',
        message: error.message || 'Registration failed. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Enter your username" 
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
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input 
                      type="email"
                      placeholder="Enter your email" 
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
              name="phone_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Enter your phone number" 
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
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input 
                      type="password" 
                      placeholder="Enter your password" 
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
              name="confirm_password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <Input 
                      type="password" 
                      placeholder="Confirm your password" 
                      {...field} 
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {form.formState.errors.root && (
              <div className="text-red-600 text-sm py-2">
                {form.formState.errors.root.message}
              </div>
            )}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Creating Account..." : "Sign Up"}
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardFooter className="text-center">
        <p className="text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Sign In
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
