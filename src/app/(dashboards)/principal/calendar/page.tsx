"use client"

import { useState } from "react"
import { format, addDays, subDays, startOfWeek, endOfWeek, eachDayOfInterval } from "date-fns"
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Filter, 
  Grid, 
  List, 
  Plus, 
  Users,
  Download
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Sample event data
const eventData = [
  {
    id: "e1",
    title: "Faculty Meeting",
    date: "2023-11-15",
    time: "09:00 - 10:30",
    type: "meeting",
    location: "Conference Room A",
    attendees: ["All Faculty"]
  },
  {
    id: "e2",
    title: "Parent-Teacher Conference",
    date: "2023-11-16",
    time: "13:00 - 17:00",
    type: "conference",
    location: "School Hall",
    attendees: ["Teachers", "Parents"]
  },
  {
    id: "e3",
    title: "Budget Review",
    date: "2023-11-15",
    time: "14:00 - 15:00",
    type: "meeting",
    location: "Principal's Office",
    attendees: ["Finance Committee"]
  },
  {
    id: "e4",
    title: "School Board Visit",
    date: "2023-11-17",
    time: "10:00 - 12:00",
    type: "visit",
    location: "School Campus",
    attendees: ["Board Members", "Principal", "Department Heads"]
  },
  {
    id: "e5",
    title: "Curriculum Planning",
    date: "2023-11-18",
    time: "09:30 - 11:30",
    type: "meeting",
    location: "Library",
    attendees: ["Department Heads", "Curriculum Specialists"]
  },
  {
    id: "e6",
    title: "Staff Development",
    date: "2023-11-19",
    time: "All Day",
    type: "training",
    location: "Auditorium",
    attendees: ["All Staff"]
  }
]

export default function CalendarPage() {
  const [date, setDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [view, setView] = useState("week") // week, month, agenda
  const [filterType, setFilterType] = useState("all") // all, meeting, conference, visit, training
  
  // For week view
  const weekStart = startOfWeek(date, { weekStartsOn: 0 })
  const weekEnd = endOfWeek(date, { weekStartsOn: 0 })
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd })
  
  // Filter events based on selected filters
  const filteredEvents = eventData.filter(event => {
    // Filter by type if not 'all'
    if (filterType !== "all" && event.type !== filterType) {
      return false
    }
    return true
  })
  
  // Get events for the week view
  const getEventsForDay = (day: Date) => {
    const dayStr = format(day, "yyyy-MM-dd")
    return filteredEvents.filter(event => event.date === dayStr)
  }
  
  // Get events for selected date in month view
  const getEventsForSelectedDate = () => {
    if (!selectedDate) return []
    const dayStr = format(selectedDate, "yyyy-MM-dd")
    return filteredEvents.filter(event => event.date === dayStr)
  }

  // Navigation functions
  const goToPreviousPeriod = () => {
    if (view === "week") {
      setDate(subDays(date, 7))
    } else {
      // For month view, go back one month
      const newDate = new Date(date)
      newDate.setMonth(date.getMonth() - 1)
      setDate(newDate)
    }
  }
  
  const goToNextPeriod = () => {
    if (view === "week") {
      setDate(addDays(date, 7))
    } else {
      // For month view, go forward one month
      const newDate = new Date(date)
      newDate.setMonth(date.getMonth() + 1)
      setDate(newDate)
    }
  }
  
  const goToToday = () => {
    setDate(new Date())
    setSelectedDate(new Date())
  }
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">School Calendar</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Add Event
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Event</DialogTitle>
                <DialogDescription>
                  Create a new event on the school calendar.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="event-title">Event Title</Label>
                  <Input id="event-title" placeholder="Enter event title" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="event-date">Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, "PPP") : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="event-type">Event Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="meeting">Meeting</SelectItem>
                        <SelectItem value="conference">Conference</SelectItem>
                        <SelectItem value="visit">Visit</SelectItem>
                        <SelectItem value="training">Training</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="start-time">Start Time</Label>
                    <Input id="start-time" type="time" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="end-time">End Time</Label>
                    <Input id="end-time" type="time" />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="Enter location" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="attendees">Attendees</Label>
                  <Input id="attendees" placeholder="Enter attendees" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Enter event description" />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="notify" />
                  <label htmlFor="notify" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Send notification to attendees
                  </label>
                </div>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline">Cancel</Button>
                <Button>Create Event</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <>
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <CardTitle>School Schedule</CardTitle>
                <CardDescription>
                  View and manage school events and activities
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <TabsList>
                  <TabsTrigger value="week" onClick={() => setView("week")} className={view === "week" ? "bg-primary text-primary-foreground" : ""}>
                    <Grid className="mr-2 h-4 w-4" />
                    Week
                  </TabsTrigger>
                  <TabsTrigger value="month" onClick={() => setView("month")} className={view === "month" ? "bg-primary text-primary-foreground" : ""}>
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    Month
                  </TabsTrigger>
                  <TabsTrigger value="agenda" onClick={() => setView("agenda")} className={view === "agenda" ? "bg-primary text-primary-foreground" : ""}>
                    <List className="mr-2 h-4 w-4" />
                    Agenda
                  </TabsTrigger>
                </TabsList>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" onClick={goToPreviousPeriod}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={goToToday}>
                  Today
                </Button>
                <Button variant="outline" size="sm" onClick={goToNextPeriod}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <span className="text-sm font-medium">
                  {view === "week" ? (
                    <>
                      {format(weekStart, "MMMM d, yyyy")} - {format(weekEnd, "MMMM d, yyyy")}
                    </>
                  ) : (
                    format(date, "MMMM yyyy")
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-[130px]">
                    <SelectValue placeholder="Filter By" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Events</SelectItem>
                    <SelectItem value="meeting">Meetings</SelectItem>
                    <SelectItem value="conference">Conferences</SelectItem>
                    <SelectItem value="visit">Visits</SelectItem>
                    <SelectItem value="training">Training</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {view === "week" && (
              <div className="grid grid-cols-7 gap-1">
                {weekDays.map((day, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex flex-col items-center p-2 text-center">
                      <div className="text-xs font-medium text-muted-foreground">
                        {format(day, "EEE")}
                      </div>
                      <div className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full text-sm",
                        format(day, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd") 
                          ? "bg-primary text-primary-foreground font-bold" 
                          : ""
                      )}>
                        {format(day, "d")}
                      </div>
                    </div>
                    
                    <div className="h-[550px] overflow-y-auto">
                      {getEventsForDay(day).length > 0 ? (
                        <div className="space-y-2 px-1">
                          {getEventsForDay(day).map((event) => (
                            <div 
                              key={event.id}
                              className={cn(
                                "p-2 text-xs rounded-md cursor-pointer border hover:shadow-sm transition-shadow",
                                event.type === "meeting" ? "border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800" : "",
                                event.type === "conference" ? "border-purple-200 bg-purple-50 dark:bg-purple-900/20 dark:border-purple-800" : "",
                                event.type === "visit" ? "border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800" : "",
                                event.type === "training" ? "border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800" : "",
                              )}
                            >
                              <div className="font-medium">{event.title}</div>
                              <div className="text-muted-foreground">{event.time}</div>
                              <div className="text-muted-foreground mt-1">{event.location}</div>
                              <div className="flex items-center mt-1 text-muted-foreground">
                                <Users className="h-3 w-3 mr-1" />
                                {event.attendees.join(", ")}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-xs text-muted-foreground">
                          No events
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {view === "month" && (
              <div className="space-y-4">
                <div className="flex">
                  <div className="w-2/3 pr-4">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="border rounded-md p-3"
                      month={date}
                      onMonthChange={setDate}
                    />
                  </div>
                  <div className="w-1/3 border rounded-md p-4">
                    <div className="text-sm font-medium mb-3">
                      {selectedDate ? format(selectedDate, "EEEE, MMMM d, yyyy") : "Select a date"}
                    </div>
                    {getEventsForSelectedDate().length > 0 ? (
                      <div className="space-y-3">
                        {getEventsForSelectedDate().map((event) => (
                          <div 
                            key={event.id}
                            className="p-3 text-sm rounded-md cursor-pointer border hover:shadow-sm transition-shadow"
                          >
                            <div className="font-medium">{event.title}</div>
                            <div className="text-muted-foreground">{event.time}</div>
                            <div className="text-muted-foreground">{event.location}</div>
                            <Badge className="mt-1" variant="outline">
                              {event.type}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-40 text-sm text-muted-foreground">
                        No events scheduled for this day
                      </div>
                    )}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium mb-2">Upcoming Events</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {filteredEvents.slice(0, 3).map((event) => (
                      <Card key={event.id} className="overflow-hidden">
                        <CardHeader className="p-3">
                          <CardTitle className="text-sm">{event.title}</CardTitle>
                          <CardDescription className="text-xs">
                            {format(new Date(event.date), "MMMM d, yyyy")} • {event.time}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="p-3 pt-0 text-xs">
                          <div className="mb-2">
                            <Badge variant="outline">{event.type}</Badge>
                          </div>
                          <div className="text-muted-foreground">{event.location}</div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {view === "agenda" && (
              <div className="space-y-6">
                <div className="divide-y">
                  {filteredEvents.length > 0 ? (
                    filteredEvents.map((event) => (
                      <div key={event.id} className="py-4 flex gap-4">
                        <div className="w-1/6">
                          <div className="text-sm font-medium">
                            {format(new Date(event.date), "MMMM d")}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {event.time}
                          </div>
                        </div>
                        <div className="w-5/6">
                          <div className="flex items-center justify-between">
                            <div className="text-base font-medium">{event.title}</div>
                            <Badge variant="outline">{event.type}</Badge>
                          </div>
                          <div className="text-sm text-muted-foreground mt-1">
                            {event.location}
                          </div>
                          <div className="flex items-center mt-2 text-sm text-muted-foreground">
                            <Users className="h-4 w-4 mr-2" />
                            {event.attendees.join(", ")}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="flex items-center justify-center h-40 text-sm text-muted-foreground">
                      No events match your filter criteria
                    </div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>School Term Calendar</CardTitle>
            <CardDescription>
              Key dates for the academic year
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="text-sm font-medium">Fall Semester</div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">First Day of Classes:</span>
                  <span>Sept 5, 2023</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fall Break:</span>
                  <span>Oct 9-13, 2023</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Thanksgiving:</span>
                  <span>Nov 23-24, 2023</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Finals Week:</span>
                  <span>Dec 11-15, 2023</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Day of Classes:</span>
                  <span>Dec 15, 2023</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Winter Break:</span>
                  <span>Dec 18-Jan 5, 2024</span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-medium">Spring Semester</div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Classes Begin:</span>
                  <span>Jan 8, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">MLK Day:</span>
                  <span>Jan 15, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Spring Break:</span>
                  <span>March 11-15, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Finals Week:</span>
                  <span>May 13-17, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Day of Classes:</span>
                  <span>May 17, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Graduation:</span>
                  <span>May 25, 2024</span>
                </div>
              </div>
            </div>
            <div className="pt-2">
              <Button variant="outline" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download Complete Academic Calendar
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Recent Schedule Updates</CardTitle>
            <CardDescription>
              Latest changes to the school calendar
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3 pb-3 border-b">
                <div className="rounded-full p-1 bg-amber-100 dark:bg-amber-900">
                  <CalendarIcon className="h-4 w-4 text-amber-600 dark:text-amber-300" />
                </div>
                <div>
                  <div className="text-sm font-medium">Teacher Professional Day Added</div>
                  <div className="text-xs text-muted-foreground">November 22, 2023</div>
                  <div className="text-xs mt-1">Students will not attend classes on this day to allow for teacher development.</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3 pb-3 border-b">
                <div className="rounded-full p-1 bg-blue-100 dark:bg-blue-900">
                  <CalendarIcon className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                </div>
                <div>
                  <div className="text-sm font-medium">Winter Concert Date Changed</div>
                  <div className="text-xs text-muted-foreground">Moved from Dec 12 to Dec 14, 2023</div>
                  <div className="text-xs mt-1">Due to scheduling conflict with the auditorium availability.</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3 pb-3 border-b">
                <div className="rounded-full p-1 bg-green-100 dark:bg-green-900">
                  <CalendarIcon className="h-4 w-4 text-green-600 dark:text-green-300" />
                </div>
                <div>
                  <div className="text-sm font-medium">Spring Break Extension</div>
                  <div className="text-xs text-muted-foreground">Now March 11-18, 2024</div>
                  <div className="text-xs mt-1">One additional day has been added to Spring Break per board approval.</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="rounded-full p-1 bg-purple-100 dark:bg-purple-900">
                  <CalendarIcon className="h-4 w-4 text-purple-600 dark:text-purple-300" />
                </div>
                <div>
                  <div className="text-sm font-medium">New Parent-Teacher Conference Days</div>
                  <div className="text-xs text-muted-foreground">February 8-9, 2024</div>
                  <div className="text-xs mt-1">Mid-year conferences added to discuss student progress.</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
