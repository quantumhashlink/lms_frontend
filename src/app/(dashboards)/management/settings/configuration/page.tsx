"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Database, Users, GraduationCap, UserRound, UserPlus, Save, RefreshCcw } from "lucide-react";
import { UserType } from "./types";

// Import the modularized components
import StudentConfig from "./student";
import TeacherConfig from "./teacher";
import ParentConfig from "./parent";

export default function ConfigurationSettingsPage() {
  const [tenant, setTenant] = useState<string | null>(null);
  
  // Get tenant information from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedTenant = localStorage.getItem('tenant');
      if (storedTenant) {
        setTenant(storedTenant);
      }
    }
  }, []);
  
  const [studentData, setStudentData] = useState({
    patternType: "STD{year}{sequence}",
    sequenceSettings: "4 Digits 0001-9099",
    resetSequenceYearly: true,
    emailPattern: "default",
    customPattern: "STD{year}{sequence}"
  });
  
  const [teacherData, setTeacherData] = useState({
    patternType: "TCHR{year}{sequence}",
    sequenceSettings: "4 Digits 0001-9099",
    resetSequenceYearly: true,
    emailPattern: "default",
    customPattern: "TCHR{year}{sequence}"
  });
  
  const [parentData, setParentData] = useState({
    patternType: "PRNT{year}{sequence}",
    sequenceSettings: "4 Digits 0001-9099",
    resetSequenceYearly: true,
    emailPattern: "default",
    customPattern: "PRNT{year}{sequence}"
  });

  const handlePatternChange = (userType: UserType, value: string) => {
    if (userType === 'student') {
      setStudentData(prev => ({ ...prev, patternType: value }));
    } else if (userType === 'teacher') {
      setTeacherData(prev => ({ ...prev, patternType: value }));
    } else if (userType === 'parent') {
      setParentData(prev => ({ ...prev, patternType: value }));
    }
  };
  
  const handleSequenceChange = (userType: UserType, value: string) => {
    if (userType === 'student') {
      setStudentData(prev => ({ ...prev, sequenceSettings: value }));
    } else if (userType === 'teacher') {
      setTeacherData(prev => ({ ...prev, sequenceSettings: value }));
    } else if (userType === 'parent') {
      setParentData(prev => ({ ...prev, sequenceSettings: value }));
    }
  };
  
  const handleResetChange = (userType: UserType, checked: boolean) => {
    if (userType === 'student') {
      setStudentData(prev => ({ ...prev, resetSequenceYearly: checked }));
    } else if (userType === 'teacher') {
      setTeacherData(prev => ({ ...prev, resetSequenceYearly: checked }));
    } else if (userType === 'parent') {
      setParentData(prev => ({ ...prev, resetSequenceYearly: checked }));
    }
  };
  
  const handleEmailChange = (userType: UserType, value: string) => {
    if (userType === 'student') {
      setStudentData(prev => ({ ...prev, emailPattern: value }));
    } else if (userType === 'teacher') {
      setTeacherData(prev => ({ ...prev, emailPattern: value }));
    } else if (userType === 'parent') {
      setParentData(prev => ({ ...prev, emailPattern: value }));
    }
  };
  
  const handleSaveSettings = () => {
    // Placeholder for save functionality
    console.log('Settings saved:', {
      student: studentData,
      teacher: teacherData,
      parent: parentData
    });
    // Here you would typically send this data to your API
  };
  
  const handleResetSettings = () => {
    setStudentData({
      patternType: "STD{year}{sequence}",
      sequenceSettings: "4 Digits 0001-9099",
      resetSequenceYearly: true,
      emailPattern: "default",
      customPattern: "STD{year}{sequence}"
    });
    
    setTeacherData({
      patternType: "TCHR{year}{sequence}",
      sequenceSettings: "4 Digits 0001-9099",
      resetSequenceYearly: true,
      emailPattern: "default",
      customPattern: "TCHR{year}{sequence}"
    });
    
    setParentData({
      patternType: "PRNT{year}{sequence}",
      sequenceSettings: "4 Digits 0001-9099",
      resetSequenceYearly: true,
      emailPattern: "default",
      customPattern: "PRNT{year}{sequence}"
    });
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Configuration Settings</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleResetSettings}>
            <RefreshCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button size="sm" onClick={handleSaveSettings}>
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>ID & Email Configuration</CardTitle>
          <CardDescription>
            Configure how IDs and email addresses are generated for students, teachers, and parents.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="students">
            <TabsList className="mb-6">
              <TabsTrigger value="students">
                <Users className="h-4 w-4 mr-2" />
                Students
              </TabsTrigger>
              <TabsTrigger value="teachers">
                <GraduationCap className="h-4 w-4 mr-2" />
                Teachers
              </TabsTrigger>
              <TabsTrigger value="parents">
                <UserPlus className="h-4 w-4 mr-2" />
                Parents
              </TabsTrigger>
              <TabsTrigger value="database" disabled>
                <Database className="h-4 w-4 mr-2" />
                Database
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="students">
              <StudentConfig 
                data={studentData} 
                setData={setStudentData} 
                tenant={tenant}
                handlePatternChange={handlePatternChange}
                handleSequenceChange={handleSequenceChange}
                handleResetChange={handleResetChange}
                handleEmailChange={handleEmailChange}
              />
            </TabsContent>
            
            <TabsContent value="teachers">
              <TeacherConfig 
                data={teacherData} 
                setData={setTeacherData} 
                tenant={tenant}
                handlePatternChange={handlePatternChange}
                handleSequenceChange={handleSequenceChange}
                handleResetChange={handleResetChange}
                handleEmailChange={handleEmailChange}
              />
            </TabsContent>
            
            <TabsContent value="parents">
              <ParentConfig 
                data={parentData} 
                setData={setParentData} 
                tenant={tenant}
                handlePatternChange={handlePatternChange}
                handleSequenceChange={handleSequenceChange}
                handleResetChange={handleResetChange}
                handleEmailChange={handleEmailChange}
              />
            </TabsContent>
            
            <TabsContent value="database">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium">Database Configuration</h3>
                  <p className="text-sm text-muted-foreground">
                    Configure database settings for your application.
                  </p>
                </div>
                
                <p className="text-muted-foreground">
                  Database configuration options will be available soon.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </>
  );
}
