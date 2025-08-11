"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
// TODO: Ensure Calendar component exists at src/components/ui/calendar.tsx
// If it exists elsewhere, update the import path accordingly.
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/shared/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronDown, ChevronUp, Clock, Download, FileText, Info } from "lucide-react";
import { format } from "date-fns";

export default function AttendancePage() {
  const [activeChild, setActiveChild] = useState("emma");
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedMonth, setSelectedMonth] = useState(format(new Date(), "MMM yyyy"));
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  
  // Sample attendance data
  // Add types to fix implicit 'any' index error for calendar
  type AttendanceStatus = "present" | "absent" | "tardy" | "holiday" | "Weekend" | string;
  type CalendarMonth = { [date: string]: AttendanceStatus };
  type Calendar = { [month: string]: CalendarMonth };

  const attendanceData: {
    [child: string]: {
      name: string;
      grade: string;
      school: string;
      image: string;
      present: number;
      absent: number;
      tardy: number;
      excused: number;
      total: number;
      absences: { date: string; type: string; reason: string; reported: string }[];
      records: { date: string; status: string; arrivalTime: string; departureTime: string }[];
      calendar: Calendar;
    };
  } = {
    emma: {
      name: "Emma Johnson",
      grade: "9th Grade",
      school: "Lincoln High School",
      image: "/avatars/emma.png",
      present: 95,
      absent: 3,
      tardy: 2,
      excused: 2,
      total: 100,
      absences: [
        { date: "Jun 12, 2025", type: "Excused", reason: "Medical Appointment", reported: "Parent" },
        { date: "May 15, 2025", type: "Excused", reason: "Family Event", reported: "Parent" },
        { date: "Apr 22, 2025", type: "Unexcused", reason: "Not Reported", reported: "School" },
      ],
      records: [
        { date: "Jul 19, 2025", status: "Present", arrivalTime: "7:45 AM", departureTime: "3:15 PM" },
        { date: "Jul 18, 2025", status: "Present", arrivalTime: "7:50 AM", departureTime: "3:15 PM" },
        { date: "Jul 17, 2025", status: "Present", arrivalTime: "7:48 AM", departureTime: "3:15 PM" },
        { date: "Jul 16, 2025", status: "Tardy", arrivalTime: "8:10 AM", departureTime: "3:15 PM" },
        { date: "Jul 15, 2025", status: "Present", arrivalTime: "7:52 AM", departureTime: "3:15 PM" },
        { date: "Jul 14, 2025", status: "Present", arrivalTime: "7:45 AM", departureTime: "3:15 PM" },
        { date: "Jul 13, 2025", status: "Weekend", arrivalTime: "-", departureTime: "-" },
        { date: "Jul 12, 2025", status: "Weekend", arrivalTime: "-", departureTime: "-" },
        { date: "Jul 11, 2025", status: "Present", arrivalTime: "7:50 AM", departureTime: "3:15 PM" },
        { date: "Jul 10, 2025", status: "Present", arrivalTime: "7:48 AM", departureTime: "3:15 PM" }
      ],
      calendar: {
        "Jul 2025": {
          "2025-07-01": "present",
          "2025-07-02": "present",
          "2025-07-03": "present",
          "2025-07-04": "holiday", // Independence Day
          "2025-07-07": "present",
          "2025-07-08": "present",
          "2025-07-09": "present",
          "2025-07-10": "present",
          "2025-07-11": "present",
          "2025-07-14": "present",
          "2025-07-15": "present",
          "2025-07-16": "tardy",
          "2025-07-17": "present",
          "2025-07-18": "present",
          "2025-07-19": "present",
          "2025-07-21": "present",
        }
      }
    },
    jacob: {
      name: "Jacob Johnson",
      grade: "5th Grade",
      school: "Washington Elementary",
      image: "/avatars/jacob.png",
      present: 97,
      absent: 2,
      tardy: 1,
      excused: 2,
      total: 100,
      absences: [
        { date: "Jun 5, 2025", type: "Excused", reason: "Illness", reported: "Parent" },
        { date: "May 22, 2025", type: "Excused", reason: "Family Event", reported: "Parent" }
      ],
      records: [
        { date: "Jul 19, 2025", status: "Present", arrivalTime: "8:15 AM", departureTime: "2:45 PM" },
        { date: "Jul 18, 2025", status: "Present", arrivalTime: "8:10 AM", departureTime: "2:45 PM" },
        { date: "Jul 17, 2025", status: "Present", arrivalTime: "8:12 AM", departureTime: "2:45 PM" },
        { date: "Jul 16, 2025", status: "Present", arrivalTime: "8:15 AM", departureTime: "2:45 PM" },
        { date: "Jul 15, 2025", status: "Present", arrivalTime: "8:14 AM", departureTime: "2:45 PM" },
        { date: "Jul 14, 2025", status: "Present", arrivalTime: "8:12 AM", departureTime: "2:45 PM" },
        { date: "Jul 13, 2025", status: "Weekend", arrivalTime: "-", departureTime: "-" },
        { date: "Jul 12, 2025", status: "Weekend", arrivalTime: "-", departureTime: "-" }
      ],
      calendar: {
        "Jul 2025": {
          "2025-07-01": "present",
          "2025-07-02": "present",
          "2025-07-03": "present",
          // Independence Day
          "2025-07-07": "present",
          "2025-07-08": "present",
          "2025-07-09": "present",
          "2025-07-10": "tardy",
          "2025-07-11": "present",
          "2025-07-14": "present",
          "2025-07-15": "present",
          "2025-07-16": "present",
          "2025-07-17": "present",
          "2025-07-18": "present",
          "2025-07-19": "present",
          "2025-07-21": "present",
        }
      }
    }
  };

  // If you have a type for attendanceData, define it above, e.g.:
  // type ChildAttendanceData = typeof attendanceData["emma"];

  const activeChildData = attendanceData[activeChild as keyof typeof attendanceData];

  // Function to render calendar day with attendance status
  const renderCalendarDay = (day: Date) => {
    const dateString = format(day, "yyyy-MM-dd");
    const monthKey = "Jul 2025";
    
    // Check if the calendar data and month exist before accessing
    if (!activeChildData.calendar || 
        !activeChildData.calendar[monthKey] || 
        !activeChildData.calendar[monthKey][dateString]) {
      return null;
    }
    
    const status = activeChildData.calendar[monthKey][dateString];
    
    if (!status) return null;
    
    return (
      <div className="relative">
        <div className={`h-2 w-2 absolute -top-0.5 right-0 rounded-full ${
          status === "present" ? "bg-green-500" :
          status === "absent" ? "bg-red-500" :
          status === "tardy" ? "bg-amber-500" :
          status === "holiday" ? "bg-blue-500" :
          ""
        }`} />
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Attendance Records</h1>
          <p className="text-muted-foreground">
            Monitor your children's attendance and punctuality
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Select value={activeChild} onValueChange={setActiveChild}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select child" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="emma">Emma Johnson</SelectItem>
              <SelectItem value="jacob">Jacob Johnson</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <Avatar className="h-14 w-14">
          <AvatarImage src={activeChildData.image} alt={activeChildData.name} />
          <AvatarFallback>{activeChildData.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-xl font-semibold">{activeChildData.name}</h2>
          <p className="text-muted-foreground">{activeChildData.grade} • {activeChildData.school}</p>
        </div>
      </div>
      
      <Alert>
        <Info className="h-4 w-4" />
        <AlertTitle>Information</AlertTitle>
        <AlertDescription>
          To report an absence, please call the school attendance line at {activeChild === "emma" ? "(555) 123-4567" : "(555) 987-6543"} 
          before 8:30 AM or submit an absence report online through the parent portal.
        </AlertDescription>
      </Alert>
      
      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Present Days</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeChildData.present}%</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <ChevronUp className="h-3 w-3 text-green-500 mr-1" />
              <span className="text-green-500 mr-1">+1.2%</span>
              <span>vs. last semester</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Absent Days</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeChildData.absent}</div>
            <p className="text-xs text-muted-foreground">
              {activeChildData.excused} excused, {activeChildData.absent - activeChildData.excused} unexcused
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Tardy Days</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeChildData.tardy}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {activeChild === "emma" ? (
                <>
                  <ChevronDown className="h-3 w-3 text-green-500 mr-1" />
                  <span className="text-green-500 mr-1">-1</span>
                </>
              ) : (
                <>
                  <ChevronUp className="h-3 w-3 text-amber-500 mr-1" />
                  <span className="text-amber-500 mr-1">+1</span>
                </>
              )}
              <span>vs. last semester</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">School Days</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeChildData.total}</div>
            <p className="text-xs text-muted-foreground">
              Total for this semester
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="calendar">Calendar</TabsTrigger>
          <TabsTrigger value="absences">Absences</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Attendance</CardTitle>
              <CardDescription>Attendance records for the past 10 school days</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Arrival Time</TableHead>
                    <TableHead>Departure Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeChildData.records.map((record, i) => (
                    <TableRow key={i}>
                      <TableCell>{record.date}</TableCell>
                      <TableCell>
                        <Badge variant={
                          record.status === "Present" ? "default" :
                          record.status === "Absent" ? "destructive" :
                          record.status === "Tardy" ? "warning" :
                          "outline"
                        }>
                          {record.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{record.arrivalTime}</TableCell>
                      <TableCell>{record.departureTime}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 p-4 flex justify-end">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-1" />
                Export Records
              </Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Attendance Policy</CardTitle>
              <CardDescription>School attendance requirements and policies</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <h3 className="font-semibold mb-1">Attendance Expectations</h3>
                <p>
                  Students are expected to attend school regularly and arrive on time each day. School hours are from {activeChild === "emma" ? "7:55 AM to 3:15 PM" : "8:20 AM to 2:45 PM"}.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Reporting Absences</h3>
                <p>
                  All absences must be reported by a parent or guardian within 24 hours. Absences can be reported by calling the attendance line or through the online parent portal.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Tardiness</h3>
                <p>
                  Students arriving after {activeChild === "emma" ? "8:00 AM" : "8:25 AM"} are considered tardy and must check in at the front office. Excessive tardiness may result in administrative action.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Make-up Work</h3>
                <p>
                  Students are responsible for all work missed during absences. For excused absences, students have the same number of days they were absent to complete and submit make-up work.
                </p>
              </div>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 p-4">
              <Button variant="outline" className="w-full">
                <FileText className="h-4 w-4 mr-1" />
                View Full Attendance Policy
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="calendar" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <CardTitle>Attendance Calendar</CardTitle>
                  <CardDescription>Visual overview of attendance patterns</CardDescription>
                </div>
                <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Select month" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Jul 2025">July 2025</SelectItem>
                    <SelectItem value="Jun 2025">June 2025</SelectItem>
                    <SelectItem value="May 2025">May 2025</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center">
                <div className="relative">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
                {/* Apply custom dots to the calendar */}
                <div className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none">
                  <div className="grid grid-cols-7 gap-0 h-full pt-[3.5rem]">
                    {Array.from({ length: 31 }, (_, i) => {
                      const day = new Date(2025, 6, i + 1); // July 2025
                      const isCurrentMonth = day.getMonth() === 6; // July is month 6 (0-based)
                      if (!isCurrentMonth) return <div key={i} />;
                      
                      return (
                        <div key={i} className="h-9 w-9 flex items-center justify-center">
                          {renderCalendarDay(day)}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              </div>
              
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                  <span className="text-xs">Present</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-amber-500" />
                  <span className="text-xs">Tardy</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <span className="text-xs">Absent</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-blue-500" />
                  <span className="text-xs">Holiday</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 p-4">
              {selectedDate && (
                <div className="w-full text-center">
                  <p className="text-sm">
                    {format(selectedDate, "MMMM d, yyyy")}: {" "}
                    {(() => {
                      const monthKey = "Jul 2025";
                      const dateKey = format(selectedDate, "yyyy-MM-dd");
                      const status = activeChildData.calendar[monthKey]?.[dateKey];
                      
                      let badgeVariant: "default" | "destructive" | "warning" | "outline" | "secondary" = "outline";
                      let statusText = "No School";
                      
                      if (status === "present") {
                        badgeVariant = "default";
                        statusText = "Present";
                      } else if (status === "absent") {
                        badgeVariant = "destructive";
                        statusText = "Absent";
                      } else if (status === "tardy") {
                        badgeVariant = "warning";
                        statusText = "Tardy";
                      } else if (status === "holiday") {
                        badgeVariant = "outline";
                        statusText = "Holiday";
                      }
                      
                      return (
                        <>
                          <Badge variant={badgeVariant}>
                            {statusText}
                          </Badge>
                          {status === "tardy" && (
                            <span className="text-xs text-muted-foreground ml-2">
                              <Clock className="h-3 w-3 inline mr-1" />
                              Arrived at {activeChild === "emma" ? "8:10 AM" : "8:32 AM"}
                            </span>
                          )}
                        </>
                      );
                    })()}
                  </p>
                </div>
              )}
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="absences" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Absence History</CardTitle>
              <CardDescription>Record of all absences for the current school year</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Reported By</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeChildData.absences.length > 0 ? (
                    activeChildData.absences.map((absence, i) => (
                      <TableRow key={i}>
                        <TableCell>{absence.date}</TableCell>
                        <TableCell>
                          <Badge variant={absence.type === "Excused" ? "outline" : "destructive"}>
                            {absence.type}
                          </Badge>
                        </TableCell>
                        <TableCell>{absence.reason}</TableCell>
                        <TableCell>{absence.reported}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-6">
                        No absences recorded for this school year
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 p-4 flex justify-between">
              <div className="text-sm text-muted-foreground">
                {activeChildData.absences.length} total absences
              </div>
              <Button>
                Report an Absence
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
