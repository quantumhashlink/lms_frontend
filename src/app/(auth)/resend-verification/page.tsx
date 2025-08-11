"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { API_ENDPOINTS } from "@/lib/config/api";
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, CheckCircle2 } from "lucide-react";

// Define schema for resend verification email form
const resendVerificationSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
});

type ResendVerificationFormData = z.infer<typeof resendVerificationSchema>;

export function ResendVerificationForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  // Get unverified email from localStorage if it exists
  const initialEmail = typeof window !== 'undefined' ? localStorage.getItem('unverifiedEmail') || "" : "";

  const form = useForm<ResendVerificationFormData>({
    resolver: zodResolver(resendVerificationSchema),
    defaultValues: {
      email: initialEmail,
    },
  });

  async function onSubmit(data: ResendVerificationFormData) {
    try {
      setIsLoading(true);
      setResponseMessage(null);
      
      // API call to resend verification email
      const response = await fetch(API_ENDPOINTS.RESEND_VERIFICATION, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
        }),
      });

      const result = await response.json();

      // Handle response based on API response structure
      if (response.ok) {
        if (result.already_verified) {
          setResponseMessage({
            type: 'success',
            message: result.message || 'This email is already verified. Please login.'
          });
        } else if (result.email_sent) {
          setResponseMessage({
            type: 'success',
            message: result.message || 'Verification email sent successfully. Please check your inbox.'
          });
        } else {
          setResponseMessage({
            type: 'success',
            message: result.message || 'If an account with this email exists, a verification email has been sent.'
          });
        }
      } else {
        // Handle error case
        setResponseMessage({
          type: 'error',
          message: result.message || 'Failed to resend verification email. Please try again.'
        });
      }
    } catch (error: any) {
      console.error('Resend verification error:', error);
      setResponseMessage({
        type: 'error',
        message: error.message || 'An unexpected error occurred. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto mt-6">
      <CardHeader>
        <CardTitle className="text-xl font-bold">Resend Verification Email</CardTitle>
        <CardDescription>
          Didn't receive the verification email? Enter your email to resend it.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {responseMessage && (
          <Alert className={`mb-4 ${responseMessage.type === 'success' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            {responseMessage.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-600" />
            )}
            <AlertTitle className={responseMessage.type === 'success' ? 'text-green-800' : 'text-red-800'}>
              {responseMessage.type === 'success' ? 'Success' : 'Error'}
            </AlertTitle>
            <AlertDescription className={responseMessage.type === 'success' ? 'text-green-700' : 'text-red-700'}>
              {responseMessage.message}
            </AlertDescription>
          </Alert>
        )}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" suppressHydrationWarning>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <div suppressHydrationWarning>
                      <Input 
                        type="email" 
                        placeholder="Enter your email" 
                        {...field} 
                        disabled={isLoading}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Sending..." : "Resend Verification Email"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
