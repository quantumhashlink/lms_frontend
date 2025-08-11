"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  HelpCircle,
  Search,
  MessageSquare,
  FileQuestion,
  Phone,
  Mail,
  BookOpen,
  Clock,
  Calendar,
  ChevronRight,
  CheckCircle,
  PenLine,
  AlertCircle,
  ThumbsUp,
  Info,
  Video,
  FileText
} from "lucide-react";

type SupportTicketStatus = "open" | "in_progress" | "resolved" | "closed";
type SupportTicketPriority = "low" | "medium" | "high" | "urgent";
type SupportTicketCategory = "technical" | "academic" | "financial" | "administrative" | "other";

interface SupportTicket {
  id: string;
  subject: string;
  description: string;
  status: SupportTicketStatus;
  priority: SupportTicketPriority;
  category: SupportTicketCategory;
  dateCreated: string;
  dateUpdated: string;
  assignedTo?: string;
  responses: SupportResponse[];
}

interface SupportResponse {
  id: string;
  ticketId: string;
  message: string;
  author: string;
  isStaff: boolean;
  date: string;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  tags: string[];
}

export default function SupportPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [newTicketSubject, setNewTicketSubject] = useState("");
  const [newTicketDescription, setNewTicketDescription] = useState("");
  const [newTicketCategory, setNewTicketCategory] = useState<SupportTicketCategory>("technical");
  const [selectedFAQ, setSelectedFAQ] = useState<string | null>(null);
  
  // Sample support tickets
  const supportTickets: SupportTicket[] = [
    {
      id: "T1001",
      subject: "Unable to access assignment submissions",
      description: "I'm trying to view my child's recent math assignment submission, but I get an error when clicking on the link.",
      status: "open",
      priority: "medium",
      category: "technical",
      dateCreated: "2025-07-18T14:30:00",
      dateUpdated: "2025-07-18T14:30:00",
      responses: []
    },
    {
      id: "T1002",
      subject: "Question about upcoming field trip payment",
      description: "The field trip payment shows as pending but I already made the payment last week. Can you check this?",
      status: "in_progress",
      priority: "medium",
      category: "financial",
      dateCreated: "2025-07-15T09:45:00",
      dateUpdated: "2025-07-20T11:23:00",
      assignedTo: "Financial Services",
      responses: [
        {
          id: "R1001",
          ticketId: "T1002",
          message: "Thank you for your message. I'm looking into this payment discrepancy and will get back to you shortly with more information.",
          author: "Sarah Thompson",
          isStaff: true,
          date: "2025-07-20T11:23:00"
        }
      ]
    },
    {
      id: "T1003",
      subject: "Request for extended absence documentation",
      description: "We will be traveling overseas for two weeks in September and need the proper documentation for an extended absence.",
      status: "resolved",
      priority: "low",
      category: "administrative",
      dateCreated: "2025-07-10T16:20:00",
      dateUpdated: "2025-07-12T10:15:00",
      assignedTo: "Administrative Office",
      responses: [
        {
          id: "R1002",
          ticketId: "T1003",
          message: "I've attached the extended absence form for you to complete. Please return it along with your travel itinerary at least two weeks before your departure.",
          author: "Michael Chen",
          isStaff: true,
          date: "2025-07-11T09:30:00"
        },
        {
          id: "R1003",
          ticketId: "T1003",
          message: "Thank you for the form. I've completed it and attached our travel itinerary as requested.",
          author: "You",
          isStaff: false,
          date: "2025-07-11T14:45:00"
        },
        {
          id: "R1004",
          ticketId: "T1003",
          message: "I've received your documents and processed the request. The absence has been approved and teachers will be notified. Have a great trip!",
          author: "Michael Chen",
          isStaff: true,
          date: "2025-07-12T10:15:00"
        }
      ]
    }
  ];

  // Sample FAQs
  const faqs: FAQ[] = [
    {
      id: "faq1",
      question: "How do I update my contact information?",
      answer: "You can update your contact information by navigating to your profile settings. Click on your profile icon in the top right corner, select 'Settings', then go to the 'Personal Information' tab. Make your changes and click 'Save' to update your contact details.",
      category: "account",
      tags: ["profile", "contact", "settings", "update"]
    },
    {
      id: "faq2",
      question: "How do I view my child's grades?",
      answer: "To view your child's grades, navigate to the 'Academic' section from the parent dashboard. Here you'll see a comprehensive overview of grades by subject. You can click on any subject to see detailed assignment scores and teacher comments.",
      category: "academic",
      tags: ["grades", "academic", "performance", "reports"]
    },
    {
      id: "faq3",
      question: "What payment methods are accepted for school fees?",
      answer: "We accept multiple payment methods including credit/debit cards (Visa, Mastercard, American Express), bank transfers, and checks. You can set up auto-pay for recurring fees in the Payments section. For any specific payment arrangement needs, please contact our finance office.",
      category: "financial",
      tags: ["payments", "fees", "financial", "billing"]
    },
    {
      id: "faq4",
      question: "How do I report my child's absence?",
      answer: "To report an absence, go to the 'Attendance' section and click on 'Report Absence'. Fill out the form with the date(s) of absence, reason, and any supporting documentation if required. Absences should be reported before 9:00 AM on the day of absence when possible.",
      category: "attendance",
      tags: ["absence", "attendance", "reporting"]
    },
    {
      id: "faq5",
      question: "How can I communicate with my child's teacher?",
      answer: "You can communicate with teachers through the 'Communication' section. Select 'Compose New Message', choose the teacher's name from the dropdown, and write your message. Teachers typically respond within 48 hours during school days. For urgent matters, please contact the school office directly.",
      category: "communication",
      tags: ["teachers", "messages", "communication"]
    },
    {
      id: "faq6",
      question: "How do I access the school calendar?",
      answer: "The school calendar is available in the 'Events' section of your dashboard. You can view events by day, week, or month. Filter options allow you to see specific types of events like academic deadlines, school holidays, or extracurricular activities.",
      category: "events",
      tags: ["calendar", "events", "schedule"]
    },
    {
      id: "faq7",
      question: "What should I do if I forgot my password?",
      answer: "If you forgot your password, click on the 'Forgot Password' link on the login page. Enter your registered email address, and we'll send you instructions to reset your password. For security reasons, password reset links expire after 24 hours.",
      category: "account",
      tags: ["password", "login", "access", "security"]
    },
    {
      id: "faq8",
      question: "How do I view and download school documents?",
      answer: "School documents are available in the 'Documents' section of your dashboard. Here you can view, download, and (when required) sign official documents. Documents are organized by category and related to the specific children in your account.",
      category: "administrative",
      tags: ["documents", "forms", "downloads"]
    }
  ];

  // Filter FAQs by search query
  const filteredFAQs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Function to get status badge
  const getStatusBadge = (status: SupportTicketStatus) => {
    switch (status) {
      case "open":
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Open</Badge>;
      case "in_progress":
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">In Progress</Badge>;
      case "resolved":
        return <Badge variant="default" className="bg-green-600">Resolved</Badge>;
      case "closed":
        return <Badge variant="secondary">Closed</Badge>;
      default:
        return null;
    }
  };

  // Function to get priority badge
  const getPriorityBadge = (priority: SupportTicketPriority) => {
    switch (priority) {
      case "low":
        return <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">Low</Badge>;
      case "medium":
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Medium</Badge>;
      case "high":
        return <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">High</Badge>;
      case "urgent":
        return <Badge variant="destructive">Urgent</Badge>;
      default:
        return null;
    }
  };

  // Mock handlers
  const handleCreateTicket = () => {
    if (!newTicketSubject.trim() || !newTicketDescription.trim()) {
      alert("Please fill in all required fields");
      return;
    }
    alert(`Support ticket created: ${newTicketSubject}`);
    setNewTicketSubject("");
    setNewTicketDescription("");
    setNewTicketCategory("technical");
  };

  const handleViewTicket = (ticketId: string) => {
    alert(`Viewing ticket details for: ${ticketId}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Support Center</h1>
        <p className="text-muted-foreground">
          Get help, find answers, and manage support requests
        </p>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid grid-cols-1 sm:grid-cols-4 h-auto">
          <TabsTrigger value="overview" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none py-3">Overview</TabsTrigger>
          <TabsTrigger value="tickets" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none py-3">My Tickets</TabsTrigger>
          <TabsTrigger value="new-ticket" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none py-3">Create Ticket</TabsTrigger>
          <TabsTrigger value="faq" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:rounded-none py-3">FAQs</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
          {/* Support Overview Section */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Open Tickets</CardTitle>
                <FileQuestion className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {supportTickets.filter(ticket => ticket.status === "open" || ticket.status === "in_progress").length}
                </div>
                <p className="text-xs text-muted-foreground">
                  Active support requests
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Average Response Time</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24 hours</div>
                <p className="text-xs text-muted-foreground">
                  For the last 30 days
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">98%</div>
                <p className="text-xs text-muted-foreground">
                  Successfully resolved tickets
                </p>
              </CardContent>
            </Card>
          </div>
          
          {/* Recent Tickets */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Support Tickets</CardTitle>
              <CardDescription>Your recently submitted support requests</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Subject</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {supportTickets.length > 0 ? (
                    supportTickets.map(ticket => (
                      <TableRow key={ticket.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{ticket.subject}</p>
                            <p className="text-xs text-muted-foreground">ID: {ticket.id}</p>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                        <TableCell>{format(new Date(ticket.dateUpdated), "MMM d, yyyy")}</TableCell>
                        <TableCell className="text-right">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleViewTicket(ticket.id)}
                          >
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="h-24 text-center">
                        No support tickets found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="border-t p-4">
              <Button variant="outline" className="w-full sm:w-auto" onClick={() => setActiveTab("new-ticket")}>
                Create New Ticket
              </Button>
            </CardFooter>
          </Card>
          
          {/* Support Resources */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Quick Help Resources</CardTitle>
                <CardDescription>Guides and documentation to help you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3">
                  <Button variant="outline" className="justify-start h-auto py-3 px-4">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center">
                        <BookOpen className="h-5 w-5 mr-3 text-primary" />
                        <div className="text-left">
                          <p className="font-medium">Parent Portal Guide</p>
                          <p className="text-xs text-muted-foreground">Learn how to use all features</p>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5" />
                    </div>
                  </Button>
                  
                  <Button variant="outline" className="justify-start h-auto py-3 px-4">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center">
                        <Video className="h-5 w-5 mr-3 text-primary" />
                        <div className="text-left">
                          <p className="font-medium">Video Tutorials</p>
                          <p className="text-xs text-muted-foreground">Step-by-step visual guides</p>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5" />
                    </div>
                  </Button>
                  
                  <Button variant="outline" className="justify-start h-auto py-3 px-4">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center">
                        <FileText className="h-5 w-5 mr-3 text-primary" />
                        <div className="text-left">
                          <p className="font-medium">Frequently Asked Questions</p>
                          <p className="text-xs text-muted-foreground">Common questions and answers</p>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5" />
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Contact Support</CardTitle>
                <CardDescription>Get in touch with our support team</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3">
                  <div className="flex items-center p-3 border rounded-md">
                    <div className="rounded-full bg-primary/10 p-2 mr-3">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Phone Support</p>
                      <p className="text-sm text-muted-foreground">Monday-Friday, 8am-5pm</p>
                      <p className="text-sm font-medium mt-1">(555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center p-3 border rounded-md">
                    <div className="rounded-full bg-primary/10 p-2 mr-3">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Email Support</p>
                      <p className="text-sm text-muted-foreground">24/7 response within 1 business day</p>
                      <p className="text-sm font-medium mt-1">support@schoolportal.edu</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center p-3 border rounded-md">
                    <div className="rounded-full bg-primary/10 p-2 mr-3">
                      <MessageSquare className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Live Chat</p>
                      <p className="text-sm text-muted-foreground">Available weekdays 9am-3pm</p>
                      <Button variant="link" className="p-0 h-auto text-primary mt-1">
                        Start Chat
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="tickets" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>My Support Tickets</CardTitle>
              <CardDescription>View and manage your support requests</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Date Created</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {supportTickets.length > 0 ? (
                    supportTickets.map(ticket => (
                      <TableRow key={ticket.id}>
                        <TableCell className="font-medium">{ticket.id}</TableCell>
                        <TableCell>{ticket.subject}</TableCell>
                        <TableCell className="capitalize">{ticket.category.replace("_", " ")}</TableCell>
                        <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                        <TableCell>{getPriorityBadge(ticket.priority)}</TableCell>
                        <TableCell>{format(new Date(ticket.dateCreated), "MMM d, yyyy")}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewTicket(ticket.id)}
                          >
                            View Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={7} className="h-24 text-center">
                        No support tickets found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="border-t flex justify-between p-4">
              <p className="text-sm text-muted-foreground">
                Showing {supportTickets.length} tickets
              </p>
              <Button onClick={() => setActiveTab("new-ticket")}>
                Create New Ticket
              </Button>
            </CardFooter>
          </Card>
          
          {/* Detailed View of the most recent ticket */}
          {supportTickets.length > 0 && (
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <CardTitle>{supportTickets[0].subject}</CardTitle>
                    <CardDescription>
                      Ticket ID: {supportTickets[0].id} • Created on {format(new Date(supportTickets[0].dateCreated), "MMMM d, yyyy")}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(supportTickets[0].status)}
                    {getPriorityBadge(supportTickets[0].priority)}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="font-semibold text-primary">Y</span>
                      </div>
                      <div>
                        <p className="font-medium">You</p>
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(supportTickets[0].dateCreated), "MMM d, yyyy 'at' h:mm a")}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm">{supportTickets[0].description}</p>
                </div>
                
                {supportTickets[0].responses.map(response => (
                  <div 
                    key={response.id}
                    className={`p-4 border rounded-lg ${response.isStaff ? "bg-muted/20" : ""}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-full ${response.isStaff ? "bg-blue-100" : "bg-primary/10"} flex items-center justify-center`}>
                          <span className={`font-semibold ${response.isStaff ? "text-blue-700" : "text-primary"}`}>
                            {response.isStaff ? response.author[0] : "Y"}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{response.isStaff ? response.author : "You"}</p>
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(response.date), "MMM d, yyyy 'at' h:mm a")}
                          </p>
                        </div>
                      </div>
                      {response.isStaff && (
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Staff</Badge>
                      )}
                    </div>
                    <p className="text-sm">{response.message}</p>
                  </div>
                ))}
                
                {supportTickets[0].status !== "resolved" && supportTickets[0].status !== "closed" && (
                  <div className="space-y-2">
                    <Textarea 
                      placeholder="Type your response here..." 
                      className="min-h-[100px]"
                    />
                    <div className="flex justify-end gap-2">
                      <Button variant="outline">
                        Attach Files
                      </Button>
                      <Button>
                        Send Response
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
              {supportTickets[0].status === "resolved" && (
                <CardFooter className="border-t p-4">
                  <div className="w-full space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="h-5 w-5" />
                        <span className="font-medium">This ticket has been resolved</span>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          Helpful
                        </Button>
                        <Button variant="outline" size="sm">
                          Reopen
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardFooter>
              )}
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="new-ticket" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Create New Support Ticket</CardTitle>
              <CardDescription>Submit a request for assistance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="ticket-subject" className="text-sm font-medium">Subject</label>
                <Input 
                  id="ticket-subject" 
                  placeholder="Brief description of your issue"
                  value={newTicketSubject}
                  onChange={(e) => setNewTicketSubject(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="ticket-category" className="text-sm font-medium">Category</label>
                <select
                  id="ticket-category"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={newTicketCategory}
                  onChange={(e) => setNewTicketCategory(e.target.value as SupportTicketCategory)}
                >
                  <option value="technical">Technical Issue</option>
                  <option value="academic">Academic Question</option>
                  <option value="financial">Financial/Billing</option>
                  <option value="administrative">Administrative</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="ticket-description" className="text-sm font-medium">Description</label>
                <Textarea 
                  id="ticket-description"
                  placeholder="Please provide as much detail as possible about your issue..."
                  className="min-h-[150px]"
                  value={newTicketDescription}
                  onChange={(e) => setNewTicketDescription(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="ticket-attachments" className="text-sm font-medium">Attachments (Optional)</label>
                <div className="flex items-center justify-center w-full">
                  <label htmlFor="ticket-attachments" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/20 hover:bg-muted/40">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <p className="mb-2 text-sm text-muted-foreground">
                        <span className="font-semibold">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PDF, PNG, JPG or DOCX (max. 10MB)
                      </p>
                    </div>
                    <input id="ticket-attachments" type="file" className="hidden" multiple />
                  </label>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t p-4 flex justify-between flex-wrap gap-2">
              <Button variant="outline" onClick={() => setActiveTab("tickets")}>
                Cancel
              </Button>
              <Button onClick={handleCreateTicket}>
                Submit Ticket
              </Button>
            </CardFooter>
          </Card>
          
          <Alert className="bg-muted/20">
            <Info className="h-4 w-4" />
            <AlertTitle>Before submitting a ticket</AlertTitle>
            <AlertDescription>
              Check our <Button variant="link" onClick={() => setActiveTab("faq")} className="p-0 h-auto">FAQ section</Button> to see if your question has already been answered. For urgent issues, please call our support line at (555) 123-4567.
            </AlertDescription>
          </Alert>
        </TabsContent>
        
        <TabsContent value="faq" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
              <CardDescription>Find quick answers to common questions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative mb-4">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search FAQs..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="space-y-4">
                {filteredFAQs.length > 0 ? (
                  filteredFAQs.map(faq => (
                    <div key={faq.id} className="border rounded-lg">
                      <button
                        className="flex items-center justify-between w-full p-4 text-left font-medium"
                        onClick={() => setSelectedFAQ(selectedFAQ === faq.id ? null : faq.id)}
                      >
                        <span>{faq.question}</span>
                        <ChevronRight 
                          className={`h-5 w-5 transition-transform ${selectedFAQ === faq.id ? "transform rotate-90" : ""}`} 
                        />
                      </button>
                      {selectedFAQ === faq.id && (
                        <div className="p-4 pt-0 text-sm">
                          <Separator className="my-4" />
                          <p>{faq.answer}</p>
                          <div className="flex flex-wrap gap-1 mt-3">
                            {faq.tags.map(tag => (
                              <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <AlertCircle className="mx-auto h-12 w-12 text-muted-foreground mb-3" />
                    <h3 className="text-lg font-medium mb-2">No results found</h3>
                    <p className="text-muted-foreground">
                      We couldn't find any FAQs matching your search. Try different keywords or 
                      <Button variant="link" onClick={() => setActiveTab("new-ticket")} className="px-1.5 h-auto">create a support ticket</Button> instead.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
            <CardFooter className="border-t p-4">
              <div className="w-full text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  Still have questions?
                </p>
                <Button onClick={() => setActiveTab("new-ticket")}>
                  Contact Support
                </Button>
              </div>
            </CardFooter>
          </Card>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2 text-primary" />
                  User Guides
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Step-by-step instructions and tutorials for using the parent portal and all its features.
                </p>
              </CardContent>
              <CardFooter className="border-t p-4">
                <Button variant="outline" className="w-full">
                  Browse Guides
                </Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Video className="h-5 w-5 mr-2 text-primary" />
                  Video Tutorials
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Visual walkthroughs of common tasks and features to help you navigate the platform.
                </p>
              </CardContent>
              <CardFooter className="border-t p-4">
                <Button variant="outline" className="w-full">
                  Watch Videos
                </Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-primary" />
                  Training Webinars
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Schedule and attend live training sessions with our support specialists.
                </p>
              </CardContent>
              <CardFooter className="border-t p-4">
                <Button variant="outline" className="w-full">
                  View Schedule
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
