"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/stat-card";
import { RecentActivities } from "@/components/dashboard/recent-activities";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, BookOpen, School, CalendarClock } from "lucide-react";

export default function AdminDashboard() {
  // In a real app, these would come from API calls
  const [institutes, setInstitutes] = useState(3);
  const [campuses, setCampuses] = useState(7);
  const [students, setStudents] = useState(1250);
  const [teachers, setTeachers] = useState(85);

  // Mock recent activities
  const activities = [
    {
      id: '1',
      user: {
        name: 'John Smith',
        role: 'Admin',
        avatar: '/avatars/admin-1.png'
      },
      action: 'registered',
      target: 'ABC Educational Group',
      timestamp: new Date(2023, 8, 15, 9, 30)
    },
    {
      id: '2',
      user: {
        name: 'Robert Johnson',
        role: 'Principal',
        avatar: '/avatars/principal-1.png'
      },
      action: 'added',
      target: 'North Campus to XYZ University',
      timestamp: new Date(2023, 8, 14, 14, 15)
    },
    {
      id: '3',
      user: {
        name: 'System',
        role: 'Automated',
        avatar: '/avatars/system.png'
      },
      action: 'updated',
      target: 'LMS system to version 2.3.5',
      timestamp: new Date(2023, 8, 13, 23, 45)
    }
  ];

  return (
    <div className="flex flex-col gap-6 p-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Institutes" 
          value={institutes.toString()} 
          description="Registered institutes" 
          trend={{ value: 12, isPositive: true }}
          icon={School}
        />
        <StatCard 
          title="Total Campuses" 
          value={campuses.toString()} 
          description="Across all institutes" 
          trend={{ value: 5, isPositive: true }}
          icon={BookOpen}
        />
        <StatCard 
          title="Total Students" 
          value={students.toString()} 
          description="Active enrollments" 
          trend={{ value: 28, isPositive: true }}
          icon={Users}
        />
        <StatCard 
          title="Total Teachers" 
          value={teachers.toString()} 
          description="Faculty members" 
          trend={{ value: 3, isPositive: true }}
          icon={CalendarClock}
        />
      </div>
    </div>
  );
}
