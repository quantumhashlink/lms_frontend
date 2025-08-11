"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserPlus, Users, BookOpen, School } from "lucide-react";
import NewEnrollmentForm from "./components/new-enrollment-form";
import EnrollmentsList from "./components/enrollments-list";
import EnrollmentStats from "./components/enrollment-stats";
import EnrollmentNavigation from "./components/enrollment-navigation";

export default function EnrollmentDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="container mx-auto p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Enrollment Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage student and teacher enrollments</p>
        </div>
        <Button className="mt-4 md:mt-0" size="sm">
          <UserPlus className="mr-2 h-4 w-4" /> New Enrollment
        </Button>
      </div>
      
      <EnrollmentNavigation />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Students</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,845</div>
            <p className="text-xs text-green-500 flex items-center mt-1">
              +5.2% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Teachers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">187</div>
            <p className="text-xs text-green-500 flex items-center mt-1">
              +2.4% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-amber-500 flex items-center mt-1">
              Requires attention
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-3 mb-8">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="new">New Enrollment</TabsTrigger>
          <TabsTrigger value="manage">Manage Enrollments</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview">
          <EnrollmentStats />
        </TabsContent>
        
        <TabsContent value="new">
          <NewEnrollmentForm />
        </TabsContent>
        
        <TabsContent value="manage">
          <EnrollmentsList />
        </TabsContent>
      </Tabs>
    </div>
  );
}
