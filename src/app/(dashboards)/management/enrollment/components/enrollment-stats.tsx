"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, TrendingDown, Users, School, GraduationCap, CalendarRange } from "lucide-react";

// We would use a charting library like Recharts in a real application
// Here we'll create placeholder components for charts
const EnrollmentTrendChart = () => (
  <div className="w-full h-80 bg-gray-100 rounded-md flex items-center justify-center">
    <div className="text-center text-gray-500">
      <TrendingUp className="mx-auto h-10 w-10 mb-2" />
      <p>Enrollment Trend Chart</p>
      <p className="text-xs">(This would be an actual chart in production)</p>
    </div>
  </div>
);

const ClassDistributionChart = () => (
  <div className="w-full h-64 bg-gray-100 rounded-md flex items-center justify-center">
    <div className="text-center text-gray-500">
      <School className="mx-auto h-10 w-10 mb-2" />
      <p>Class Distribution Chart</p>
      <p className="text-xs">(This would be an actual chart in production)</p>
    </div>
  </div>
);

const GenderDistributionChart = () => (
  <div className="w-full h-64 bg-gray-100 rounded-md flex items-center justify-center">
    <div className="text-center text-gray-500">
      <Users className="mx-auto h-10 w-10 mb-2" />
      <p>Gender Distribution Chart</p>
      <p className="text-xs">(This would be an actual chart in production)</p>
    </div>
  </div>
);

export default function EnrollmentStats() {
  return (
    <div className="space-y-6">
      {/* Top Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Student Enrollment Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92.4%</div>
            <p className="text-xs text-green-500 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +3.2% from last term
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Class Size</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">27.3</div>
            <p className="text-xs text-red-500 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +2.1 from optimal size
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Teacher-Student Ratio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1:15.2</div>
            <p className="text-xs text-green-500 flex items-center mt-1">
              <TrendingDown className="h-3 w-3 mr-1" />
              -0.8 from last year
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Graduation Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.7%</div>
            <p className="text-xs text-green-500 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +1.4% from last year
            </p>
          </CardContent>
        </Card>
      </div>
      
      {/* Enrollment Trends Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Enrollment Trends</CardTitle>
          <CardDescription>Monthly enrollment statistics for the current academic year</CardDescription>
        </CardHeader>
        <CardContent>
          <EnrollmentTrendChart />
        </CardContent>
      </Card>
      
      {/* Demographics Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Class Distribution</CardTitle>
            <CardDescription>Students per class</CardDescription>
          </CardHeader>
          <CardContent>
            <ClassDistributionChart />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Gender Distribution</CardTitle>
            <CardDescription>Student demographics</CardDescription>
          </CardHeader>
          <CardContent>
            <GenderDistributionChart />
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Enrollment Activity</CardTitle>
          <CardDescription>Latest enrollment-related activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="mr-4 rounded-full bg-blue-100 p-2">
                <GraduationCap className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium">5 new students enrolled in Class 9</p>
                <p className="text-xs text-gray-500">Today at 10:32 AM</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="mr-4 rounded-full bg-green-100 p-2">
                <Users className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium">New Physics teacher joined for Classes 11-12</p>
                <p className="text-xs text-gray-500">Yesterday at 4:15 PM</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="mr-4 rounded-full bg-amber-100 p-2">
                <CalendarRange className="h-4 w-4 text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-medium">Enrollment window for next term opened</p>
                <p className="text-xs text-gray-500">August 7, 2025</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
