"use client";

import { useState } from "react";
import { format, isSameMonth, isSameDay, parseISO } from "date-fns";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Calendar as CalendarIcon, Clock, Filter, Info, MapPin, Search, Users } from "lucide-react";

type Event = {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  description: string;
  location: string;
  type: "academic" | "sports" | "arts" | "community" | "holiday";
  organizer: string;
  childInvolved?: string[];
  rsvpRequired: boolean;
  rsvpStatus?: "attending" | "not-attending" | "pending";
};

type ChildKey = "emma" | "jacob" | "all";

export default function EventsPage() {
  const [activeChild, setActiveChild] = useState<ChildKey>("all");
  const [activeTab, setActiveTab] = useState("upcoming");
  const [selectedMonth, setSelectedMonth] = useState<Date | undefined>(new Date());
  const [eventTypeFilter, setEventTypeFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Sample event data
  const events: Event[] = [
    {
      id: "e1",
      title: "Parent-Teacher Conference",
      date: "2025-07-25",
      startTime: "3:00 PM",
      endTime: "7:00 PM",
      description: "Individual meetings with your child's teachers to discuss academic progress.",
      location: "Main School Building",
      type: "academic",
      organizer: "School Administration",
      childInvolved: ["emma", "jacob"],
      rsvpRequired: true,
      rsvpStatus: "attending"
    },
    {
      id: "e2",
      title: "Science Fair",
      date: "2025-08-05",
      startTime: "10:00 AM",
      endTime: "2:00 PM",
      description: "Annual Science Fair where students present their projects. Emma's ecosystem conservation project will be featured.",
      location: "School Gymnasium",
      type: "academic",
      organizer: "Science Department",
      childInvolved: ["emma"],
      rsvpRequired: false
    },
    {
      id: "e3",
      title: "Summer Sports Day",
      date: "2025-08-10",
      startTime: "9:00 AM",
      endTime: "3:00 PM",
      description: "A day of sporting events and activities for all students.",
      location: "School Field",
      type: "sports",
      organizer: "Physical Education Department",
      childInvolved: ["emma", "jacob"],
      rsvpRequired: false
    },
    {
      id: "e4",
      title: "Elementary School Art Exhibition",
      date: "2025-07-30",
      startTime: "1:00 PM",
      endTime: "4:00 PM",
      description: "Showcasing artwork from elementary school students, including Jacob's watercolor paintings.",
      location: "School Art Gallery",
      type: "arts",
      organizer: "Art Department",
      childInvolved: ["jacob"],
      rsvpRequired: true,
      rsvpStatus: "pending"
    },
    {
      id: "e5",
      title: "Back to School Night",
      date: "2025-08-25",
      startTime: "6:00 PM",
      endTime: "8:00 PM",
      description: "Meet your child's teachers for the upcoming school year and learn about the curriculum.",
      location: "School Auditorium",
      type: "academic",
      organizer: "School Administration",
      childInvolved: ["emma", "jacob"],
      rsvpRequired: true
    },
    {
      id: "e6",
      title: "School Musical Auditions",
      date: "2025-09-05",
      startTime: "3:30 PM",
      endTime: "5:30 PM",
      description: "Auditions for the fall musical production of 'The Sound of Music'.",
      location: "School Auditorium",
      type: "arts",
      organizer: "Drama Department",
      childInvolved: [],
      rsvpRequired: false
    },
    {
      id: "e7",
      title: "Community Service Day",
      date: "2025-08-15",
      startTime: "9:00 AM",
      endTime: "1:00 PM",
      description: "Students and parents volunteer for local community projects.",
      location: "Various Locations",
      type: "community",
      organizer: "Student Council",
      childInvolved: [],
      rsvpRequired: true
    },
    {
      id: "e8",
      title: "Labor Day Holiday",
      date: "2025-09-01",
      startTime: "All Day",
      endTime: "",
      description: "No School - Labor Day Holiday",
      location: "N/A",
      type: "holiday",
      organizer: "School Administration",
      childInvolved: ["emma", "jacob"],
      rsvpRequired: false
    }
  ];

  // Filter events by child, type, and search query
  const filteredEvents = events
    .filter(event => 
      activeChild === "all" ? true : (event.childInvolved?.includes(activeChild) || !event.childInvolved?.length)
    )
    .filter(event => 
      eventTypeFilter === "all" ? true : event.type === eventTypeFilter
    )
    .filter(event => 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase())
    );

  // Filter events by tab
  const upcomingEvents = filteredEvents
    .filter(event => new Date(event.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const pastEvents = filteredEvents
    .filter(event => new Date(event.date) < new Date())
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Get events for selected month in calendar
  const eventsForSelectedMonth = selectedMonth ? events.filter(event => {
    const eventDate = parseISO(event.date);
    return isSameMonth(eventDate, selectedMonth);
  }) : [];

  // Get dates with events for calendar highlighting
  const eventDates = events.map(event => parseISO(event.date));

  // Function to get event badge color based on type
  const getEventBadgeColor = (type: string) => {
    switch (type) {
      case "academic":
        return "bg-blue-100 text-blue-800";
      case "sports":
        return "bg-green-100 text-green-800";
      case "arts":
        return "bg-purple-100 text-purple-800";
      case "community":
        return "bg-orange-100 text-orange-800";
      case "holiday":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Function to handle RSVP status change
  const handleRsvpChange = (eventId: string, status: "attending" | "not-attending" | "pending") => {
    // In a real app, this would update the event's RSVP status in the database
    console.log(`Updated RSVP for event ${eventId} to ${status}`);
    
    // Here we would normally update the state, but this is just a mock
    alert(`RSVP updated to "${status}" for this event.`);
  };

  // Custom day rendering for the calendar to show event indicators
  const renderDay = ({ day }: { day: { date: Date; day: number; isToday: boolean; isSelected: boolean; isOutside: boolean; } }) => {
    const isEventDay = eventDates.some(eventDate => isSameDay(eventDate, day.date));
    
    return (
      <div className="relative flex h-8 w-8 items-center justify-center">
        {day.day}
        {isEventDay && (
          <div className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary"></div>
        )}
      </div>
    );
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">School Events</h1>
          <p className="text-muted-foreground">
            View and manage upcoming school events and activities
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          <Select value={activeChild} onValueChange={(value) => setActiveChild(value as ChildKey)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select child" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Children</SelectItem>
              <SelectItem value="emma">Emma Johnson</SelectItem>
              <SelectItem value="jacob">Jacob Johnson</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={eventTypeFilter} onValueChange={setEventTypeFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Event type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="academic">Academic</SelectItem>
              <SelectItem value="sports">Sports</SelectItem>
              <SelectItem value="arts">Arts</SelectItem>
              <SelectItem value="community">Community</SelectItem>
              <SelectItem value="holiday">Holidays</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search events..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">
            Upcoming Events
            {upcomingEvents.length > 0 && (
              <Badge className="ml-2 h-5 w-5 p-0 flex items-center justify-center rounded-full text-[10px]">
                {upcomingEvents.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="past">Past Events</TabsTrigger>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
        </TabsList>
        
        <TabsContent value="upcoming" className="space-y-4">
          {upcomingEvents.length === 0 ? (
            <div className="text-center p-10 border rounded-lg">
              <p className="text-muted-foreground">No upcoming events found matching your criteria</p>
            </div>
          ) : (
            upcomingEvents.map(event => (
              <Card key={event.id}>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <CardTitle>{event.title}</CardTitle>
                      <CardDescription>
                        {format(parseISO(event.date), "EEEE, MMMM d, yyyy")}
                        {event.startTime && ` • ${event.startTime}`}
                        {event.endTime && ` - ${event.endTime}`}
                      </CardDescription>
                    </div>
                    <Badge className={getEventBadgeColor(event.type)}>
                      {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm">{event.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Location</p>
                        <p className="text-sm text-muted-foreground">{event.location}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <Users className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Organizer</p>
                        <p className="text-sm text-muted-foreground">{event.organizer}</p>
                      </div>
                    </div>
                  </div>
                  
                  {event.childInvolved && event.childInvolved.length > 0 && (
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium">Children Involved:</p>
                      <div className="flex -space-x-2">
                        {event.childInvolved.includes("emma") && (
                          <Avatar className="h-6 w-6 border-2 border-background">
                            <AvatarImage src="/avatars/emma.png" alt="Emma" />
                            <AvatarFallback>E</AvatarFallback>
                          </Avatar>
                        )}
                        {event.childInvolved.includes("jacob") && (
                          <Avatar className="h-6 w-6 border-2 border-background">
                            <AvatarImage src="/avatars/jacob.png" alt="Jacob" />
                            <AvatarFallback>J</AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="border-t bg-muted/20 p-4 flex flex-wrap justify-between gap-3">
                  <div>
                    {event.rsvpRequired && (
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium">RSVP Required</p>
                        {event.rsvpStatus && (
                          <Badge variant={
                            event.rsvpStatus === "attending" ? "default" :
                            event.rsvpStatus === "not-attending" ? "secondary" :
                            "outline"
                          }>
                            {event.rsvpStatus === "attending" ? "Attending" :
                             event.rsvpStatus === "not-attending" ? "Not Attending" :
                             "Pending"}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    {event.rsvpRequired && (
                      <>
                        <Button 
                          variant={event.rsvpStatus === "attending" ? "default" : "outline"} 
                          size="sm"
                          onClick={() => handleRsvpChange(event.id, "attending")}
                        >
                          Attending
                        </Button>
                        <Button 
                          variant={event.rsvpStatus === "not-attending" ? "default" : "outline"} 
                          size="sm"
                          onClick={() => handleRsvpChange(event.id, "not-attending")}
                        >
                          Not Attending
                        </Button>
                      </>
                    )}
                    <Button variant="outline" size="sm">
                      <CalendarIcon className="h-4 w-4 mr-2" />
                      Add to Calendar
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            ))
          )}
        </TabsContent>
        
        <TabsContent value="past" className="space-y-4">
          {pastEvents.length === 0 ? (
            <div className="text-center p-10 border rounded-lg">
              <p className="text-muted-foreground">No past events found matching your criteria</p>
            </div>
          ) : (
            pastEvents.map(event => (
              <Card key={event.id}>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <CardTitle>{event.title}</CardTitle>
                      <CardDescription>
                        {format(parseISO(event.date), "EEEE, MMMM d, yyyy")}
                        {event.startTime && ` • ${event.startTime}`}
                        {event.endTime && ` - ${event.endTime}`}
                      </CardDescription>
                    </div>
                    <Badge className={getEventBadgeColor(event.type)}>
                      {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{event.description}</p>
                </CardContent>
                <CardFooter className="border-t bg-muted/20 p-4 flex justify-end">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </CardFooter>
              </Card>
            ))
          )}
        </TabsContent>
        
        <TabsContent value="calendar" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-6">
            <Card className="p-4">
              <Calendar
                mode="single"
                selected={selectedMonth}
                onSelect={setSelectedMonth}
                className="rounded-md border"
                components={{
                  DayContent: renderDay
                }}
              />
              
              <div className="mt-4 pt-4 border-t">
                <h3 className="font-medium mb-2">Event Types:</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-sm">Academic</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm">Sports</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                    <span className="text-sm">Arts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                    <span className="text-sm">Community</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-sm">Holiday</span>
                  </div>
                </div>
              </div>
            </Card>
            
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">
                {selectedMonth ? format(selectedMonth, "MMMM yyyy") : "Select a Month"}
              </h2>
              
              {eventsForSelectedMonth.length === 0 ? (
                <div className="text-center p-10 border rounded-lg">
                  <p className="text-muted-foreground">No events scheduled for this month</p>
                </div>
              ) : (
                eventsForSelectedMonth
                  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                  .map(event => (
                    <div 
                      key={event.id} 
                      className={`p-4 border rounded-md ${
                        new Date(event.date) < new Date() ? "opacity-60" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium">{event.title}</h3>
                        <Badge className={getEventBadgeColor(event.type)}>
                          {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <CalendarIcon className="h-4 w-4" />
                        <span>{format(parseISO(event.date), "EEEE, MMMM d")}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>
                          {event.startTime}
                          {event.endTime && ` - ${event.endTime}`}
                        </span>
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Event Reminders</CardTitle>
            <CardDescription>Upcoming events that require your attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingEvents
              .filter(event => event.rsvpRequired && (!event.rsvpStatus || event.rsvpStatus === "pending"))
              .slice(0, 3)
              .map(event => (
                <div key={event.id} className="flex items-start gap-3 p-3 border rounded-md">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <CalendarIcon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">{event.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {format(parseISO(event.date), "MMMM d, yyyy")} • {event.startTime}
                    </p>
                    <div className="flex gap-2 mt-2">
                      <Button size="sm" variant="default">RSVP Now</Button>
                      <Button size="sm" variant="outline">Remind Later</Button>
                    </div>
                  </div>
                </div>
              ))}
              
            {upcomingEvents.filter(event => event.rsvpRequired && (!event.rsvpStatus || event.rsvpStatus === "pending")).length === 0 && (
              <div className="text-center p-6">
                <p className="text-muted-foreground">No pending event RSVPs</p>
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Holidays</CardTitle>
            <CardDescription>School holidays and breaks</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="border-t">
              <div className="divide-y">
                <div className="p-4">
                  <div className="font-medium">Labor Day</div>
                  <div className="text-sm text-muted-foreground">September 1, 2025</div>
                </div>
                <div className="p-4">
                  <div className="font-medium">Fall Break</div>
                  <div className="text-sm text-muted-foreground">October 13-17, 2025</div>
                </div>
                <div className="p-4">
                  <div className="font-medium">Thanksgiving Break</div>
                  <div className="text-sm text-muted-foreground">November 24-28, 2025</div>
                </div>
                <div className="p-4">
                  <div className="font-medium">Winter Break</div>
                  <div className="text-sm text-muted-foreground">December 22, 2025 - January 2, 2026</div>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t bg-muted/20 p-4">
            <Button variant="outline" className="w-full">
              View Full Calendar
            </Button>
          </CardFooter>
        </Card>
      </div>
      
      <Alert>
        <Info className="h-4 w-4" />
        <AlertTitle>School Event Policy</AlertTitle>
        <AlertDescription>
          Parents are encouraged to attend school events. Please RSVP at least 3 days before an event if attendance confirmation is required.
        </AlertDescription>
      </Alert>
    </div>
  );
}
