"use client"

import { useState } from "react"
import { format } from "date-fns"
import {
  Archive,
  BarChart2,
  Bell,
  CheckCircle,
  Clock,
  Edit,
  FileText,
  Mail,
  MessageCircle,
  MoreHorizontal,
  Phone,
  Plus,
  Search,
  Send,
  Star,
  Trash,
  Users
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"

// Sample messages
const messages = [
  {
    id: "msg1",
    sender: "Sarah Johnson",
    role: "Teacher",
    avatar: "/avatars/sarah.jpg",
    subject: "Upcoming Faculty Meeting Agenda",
    preview: "I've prepared the agenda for our next faculty meeting scheduled for Friday. Key topics include curriculum updates, professional development opportunities, and...",
    date: "2023-11-12T10:30:00",
    read: true,
    starred: true,
  },
  {
    id: "msg2",
    sender: "David Rodriguez",
    role: "Parent",
    avatar: "/avatars/david.jpg",
    subject: "Concerns about Cafeteria Food Options",
    preview: "I wanted to reach out about the limited food options in the cafeteria for students with dietary restrictions. My daughter has celiac disease and...",
    date: "2023-11-11T14:15:00",
    read: false,
    starred: false,
  },
  {
    id: "msg3",
    sender: "Michael Chen",
    role: "IT Department",
    avatar: "/avatars/michael.jpg",
    subject: "Technology Budget Proposal",
    preview: "As requested, I've attached the technology budget proposal for the upcoming fiscal year. The proposal includes upgrades to classroom smart boards...",
    date: "2023-11-10T09:45:00",
    read: true,
    starred: false,
  },
  {
    id: "msg4",
    sender: "Amanda Williams",
    role: "School Board",
    avatar: "/avatars/amanda.jpg",
    subject: "Quarterly Review Meeting",
    preview: "This is a reminder that our quarterly review meeting is scheduled for next Thursday at 3:00 PM in the conference room. Please prepare your...",
    date: "2023-11-09T16:20:00",
    read: true,
    starred: true,
  },
  {
    id: "msg5",
    sender: "Robert Thompson",
    role: "Athletic Director",
    avatar: "/avatars/robert.jpg",
    subject: "Sports Equipment Funding Request",
    preview: "Our basketball team needs new uniforms and practice equipment for the upcoming season. I've put together a funding request with detailed costs...",
    date: "2023-11-08T11:05:00",
    read: false,
    starred: false,
  },
  {
    id: "msg6",
    sender: "Jennifer Lee",
    role: "Teacher",
    avatar: "/avatars/jennifer.jpg",
    subject: "Student Behavior Concern",
    preview: "I need to discuss some concerning behavior I've observed from a student in my class. Would you be available for a brief meeting tomorrow...",
    date: "2023-11-07T15:30:00",
    read: true,
    starred: false,
  },
  {
    id: "msg7",
    sender: "District Office",
    role: "Administration",
    avatar: "/avatars/district.jpg",
    subject: "Updated Safety Protocols",
    preview: "Please review the attached document outlining the updated safety protocols that will be implemented next month. All staff must be trained...",
    date: "2023-11-06T09:15:00",
    read: true,
    starred: true,
  }
]

// Sample announcements
const announcements = [
  {
    id: "ann1",
    title: "Winter Break Schedule",
    content: "School will be closed from December 20th to January 3rd for Winter Break. Administrative offices will have limited hours during this period.",
    date: "2023-11-15",
    audience: ["All Staff", "Parents", "Students"],
    author: "Principal Edwards",
    status: "Scheduled"
  },
  {
    id: "ann2",
    title: "Annual Teacher Evaluations",
    content: "Annual teacher evaluations will begin on November 27th. Please check your email for your scheduled observation time.",
    date: "2023-11-10",
    audience: ["Teachers", "Department Heads"],
    author: "Principal Edwards",
    status: "Sent"
  },
  {
    id: "ann3",
    title: "Emergency Evacuation Drill",
    content: "We will conduct an emergency evacuation drill on Friday, November 18th at 10:00 AM. All staff should review evacuation procedures.",
    date: "2023-11-08",
    audience: ["All Staff", "Students"],
    author: "Safety Committee",
    status: "Sent"
  },
  {
    id: "ann4",
    title: "Budget Committee Meeting",
    content: "The Budget Committee will meet on November 22nd at 3:30 PM in the conference room to discuss allocations for the next quarter.",
    date: "2023-11-05",
    audience: ["Department Heads", "Administrative Staff"],
    author: "Finance Office",
    status: "Sent"
  }
]

// Sample communication stats
const communicationStats = [
  { title: "Messages Received", value: 127, change: "+12%", period: "this month" },
  { title: "Response Rate", value: "94%", change: "+3%", period: "this month" },
  { title: "Avg Response Time", value: "5.2 hrs", change: "-8%", period: "this month" },
  { title: "Announcements Sent", value: 14, change: "+2", period: "this month" },
]

export default function CommunicationsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedMessage, setSelectedMessage] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("inbox")
  
  // Filter messages based on search term
  const filteredMessages = messages.filter((message) => {
    return message.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
           message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
           message.preview.toLowerCase().includes(searchTerm.toLowerCase())
  })

  // Count unread messages
  const unreadCount = messages.filter(m => !m.read).length

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Communications</h1>
        <div className="flex items-center gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                New Message
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Compose New Message</DialogTitle>
                <DialogDescription>
                  Send a message to staff, parents, or other stakeholders.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="recipient">To</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select recipient" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-staff">All Staff</SelectItem>
                      <SelectItem value="teachers">All Teachers</SelectItem>
                      <SelectItem value="department-heads">Department Heads</SelectItem>
                      <SelectItem value="parents">All Parents</SelectItem>
                      <SelectItem value="custom">Custom Recipients...</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="Enter message subject" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Type your message here."
                    className="min-h-[150px]"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="important" />
                  <label htmlFor="important" className="text-sm font-medium leading-none">
                    Mark as important
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="notification" />
                  <label htmlFor="notification" className="text-sm font-medium leading-none">
                    Send as notification
                  </label>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline">Save as Draft</Button>
                <Button>Send Message</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="col-span-1">
          <CardHeader className="pb-3">
            <CardTitle>Communication Center</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab("inbox")}>
                <Mail className="mr-2 h-4 w-4" />
                Inbox
                {unreadCount > 0 && (
                  <Badge variant="secondary" className="ml-auto">
                    {unreadCount}
                  </Badge>
                )}
              </Button>
              <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab("starred")}>
                <Star className="mr-2 h-4 w-4" />
                Starred
              </Button>
              <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab("sent")}>
                <Send className="mr-2 h-4 w-4" />
                Sent
              </Button>
              <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab("drafts")}>
                <Edit className="mr-2 h-4 w-4" />
                Drafts
              </Button>
              <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab("archive")}>
                <Archive className="mr-2 h-4 w-4" />
                Archive
              </Button>
            </div>
            
            <div className="border-t pt-3">
              <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab("announcements")}>
                <Bell className="mr-2 h-4 w-4" />
                Announcements
              </Button>
              <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab("stats")}>
                <BarChart2 className="mr-2 h-4 w-4" />
                Communication Stats
              </Button>
            </div>
            
            <div className="border-t pt-3">
              <div className="text-sm font-medium mb-2">Quick Contacts</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 p-2 rounded-md hover:bg-muted cursor-pointer">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback>AD</AvatarFallback>
                  </Avatar>
                  <div className="text-sm">Admin Department</div>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-md hover:bg-muted cursor-pointer">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback>SB</AvatarFallback>
                  </Avatar>
                  <div className="text-sm">School Board</div>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-md hover:bg-muted cursor-pointer">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback>IT</AvatarFallback>
                  </Avatar>
                  <div className="text-sm">IT Support</div>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-md hover:bg-muted cursor-pointer">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback>HR</AvatarFallback>
                  </Avatar>
                  <div className="text-sm">HR Department</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 md:col-span-3">
          {activeTab === "inbox" || activeTab === "starred" || activeTab === "sent" || activeTab === "drafts" || activeTab === "archive" ? (
            selectedMessage ? (
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <Button variant="ghost" onClick={() => setSelectedMessage(null)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 h-4 w-4">
                      <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                    Back
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Archive className="h-4 w-4" />
                      <span className="sr-only">Archive</span>
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash className="h-4 w-4" />
                      <span className="sr-only">Delete</span>
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MessageCircle className="h-4 w-4" />
                      <span className="sr-only">Reply</span>
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h2 className="text-2xl font-bold">{selectedMessage.subject}</h2>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <Avatar>
                          <AvatarFallback>{selectedMessage.sender.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{selectedMessage.sender}</div>
                          <div className="text-sm text-muted-foreground">{selectedMessage.role}</div>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {format(new Date(selectedMessage.date), "MMM d, yyyy 'at' h:mm a")}
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="prose dark:prose-invert max-w-none">
                      <p>Dear Principal,</p>
                      <p>{selectedMessage.preview}</p>
                      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                      <p>Best regards,<br />{selectedMessage.sender}</p>
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex gap-2">
                      <Button>
                        <MessageCircle className="mr-2 h-4 w-4" />
                        Reply
                      </Button>
                      <Button variant="outline">
                        <Send className="mr-2 h-4 w-4" />
                        Forward
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            ) : (
              <>
                <CardHeader className="pb-3">
                  <div className="flex justify-between">
                    <div>
                      <CardTitle className="capitalize">{activeTab}</CardTitle>
                      <CardDescription>
                        {activeTab === "inbox" && `${filteredMessages.length} messages, ${unreadCount} unread`}
                        {activeTab === "starred" && "Important messages you've starred"}
                        {activeTab === "sent" && "Messages you've sent"}
                        {activeTab === "drafts" && "Messages in progress"}
                        {activeTab === "archive" && "Stored messages"}
                      </CardDescription>
                    </div>
                    <div className="relative w-[200px]">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search messages..."
                        className="pl-8 w-full"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[500px]">
                    {filteredMessages.length > 0 ? (
                      <div className="space-y-1">
                        {filteredMessages
                          .filter(msg => activeTab === "starred" ? msg.starred : true)
                          .map((message) => (
                          <div
                            key={message.id}
                            className="flex items-center gap-2 p-3 rounded-md cursor-pointer hover:bg-muted"
                            onClick={() => setSelectedMessage(message)}
                          >
                            <div className={`w-1 self-stretch rounded-full ${message.read ? 'bg-transparent' : 'bg-blue-500'}`}></div>
                            <Avatar className="h-9 w-9">
                              <AvatarFallback>{message.sender.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <div className={`font-medium truncate ${message.read ? '' : 'font-semibold'}`}>{message.sender}</div>
                                <div className="text-xs text-muted-foreground whitespace-nowrap pl-2">
                                  {format(new Date(message.date), "MMM d")}
                                </div>
                              </div>
                              <div className="text-sm font-medium truncate">{message.subject}</div>
                              <div className="text-xs text-muted-foreground truncate">{message.preview}</div>
                            </div>
                            {message.starred && (
                              <Star className="h-4 w-4 text-amber-500 fill-amber-500 flex-shrink-0" />
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <div className="text-center">
                          <Mail className="mx-auto h-8 w-8 text-muted-foreground" />
                          <div className="mt-2 text-muted-foreground">No messages found</div>
                        </div>
                      </div>
                    )}
                  </ScrollArea>
                </CardContent>
              </>
            )
          ) : activeTab === "announcements" ? (
            <>
              <CardHeader>
                <div className="flex justify-between">
                  <CardTitle>School Announcements</CardTitle>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm">
                        <Plus className="mr-2 h-4 w-4" />
                        New Announcement
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px]">
                      <DialogHeader>
                        <DialogTitle>Create New Announcement</DialogTitle>
                        <DialogDescription>
                          Create an announcement to share with the school community.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="title">Announcement Title</Label>
                          <Input id="title" placeholder="Enter announcement title" />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="content">Content</Label>
                          <Textarea
                            id="content"
                            placeholder="Type your announcement content here."
                            className="min-h-[150px]"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="audience">Target Audience</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select audience" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="everyone">Everyone</SelectItem>
                              <SelectItem value="staff">All Staff</SelectItem>
                              <SelectItem value="teachers">Teachers Only</SelectItem>
                              <SelectItem value="students">Students Only</SelectItem>
                              <SelectItem value="parents">Parents Only</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="grid gap-2">
                            <Label htmlFor="date">Publish Date</Label>
                            <Input id="date" type="date" />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="status">Status</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select status" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="published">Publish Immediately</SelectItem>
                                <SelectItem value="scheduled">Schedule for Later</SelectItem>
                                <SelectItem value="draft">Save as Draft</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="notify" />
                          <label htmlFor="notify" className="text-sm font-medium leading-none">
                            Send as notification
                          </label>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline">Cancel</Button>
                        <Button>Create Announcement</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
                <CardDescription>
                  Manage and distribute important announcements to the school community
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="all">
                  <TabsList>
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
                    <TabsTrigger value="sent">Sent</TabsTrigger>
                    <TabsTrigger value="drafts">Drafts</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="all" className="space-y-4 mt-4">
                    {announcements.map((announcement) => (
                      <Card key={announcement.id}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-base">{announcement.title}</CardTitle>
                            <Badge variant={announcement.status === "Sent" ? "outline" : "secondary"}>
                              {announcement.status}
                            </Badge>
                          </div>
                          <CardDescription>
                            Published {announcement.date} • By {announcement.author}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="pb-2">
                          <div className="text-sm">{announcement.content}</div>
                        </CardContent>
                        <CardFooter className="flex justify-between pt-0">
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Users className="mr-1 h-3 w-3" />
                            Audience: {announcement.audience.join(", ")}
                          </div>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                              <span className="sr-only">Edit</span>
                            </Button>
                            <Button variant="ghost" size="sm">
                              <FileText className="h-4 w-4" />
                              <span className="sr-only">View</span>
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                  <span className="sr-only">More</span>
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>Edit</DropdownMenuItem>
                                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                                <DropdownMenuItem>Archive</DropdownMenuItem>
                                <DropdownMenuItem>Delete</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </CardFooter>
                      </Card>
                    ))}
                  </TabsContent>
                  
                  <TabsContent value="scheduled" className="mt-4">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-center h-24">
                          <div className="text-center">
                            <Clock className="mx-auto h-8 w-8 text-muted-foreground" />
                            <div className="mt-2 text-muted-foreground">
                              1 scheduled announcement found
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="sent" className="mt-4">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-center h-24">
                          <div className="text-center">
                            <CheckCircle className="mx-auto h-8 w-8 text-muted-foreground" />
                            <div className="mt-2 text-muted-foreground">
                              3 sent announcements found
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="drafts" className="mt-4">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-center h-24">
                          <div className="text-center">
                            <Edit className="mx-auto h-8 w-8 text-muted-foreground" />
                            <div className="mt-2 text-muted-foreground">
                              No draft announcements found
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </>
          ) : activeTab === "stats" ? (
            <>
              <CardHeader>
                <CardTitle>Communication Statistics</CardTitle>
                <CardDescription>
                  Insights into your communication patterns and effectiveness
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {communicationStats.map((stat, idx) => (
                    <Card key={idx}>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <div className="text-xs flex items-center text-muted-foreground">
                          <span className={stat.change.startsWith("+") ? "text-green-500" : "text-red-500"}>
                            {stat.change}
                          </span>
                          <span className="ml-1">{stat.period}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Response Times by Department</CardTitle>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <div className="flex items-center justify-center h-full bg-muted/20 rounded-md">
                      <div className="flex flex-col items-center gap-2 text-center">
                        <BarChart2 className="h-10 w-10 text-muted-foreground" />
                        <div className="text-sm text-muted-foreground">
                          Bar chart visualization would appear here
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Showing average response times by department
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Communication Channels</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-blue-500" />
                            <span className="text-sm font-medium">Email</span>
                          </div>
                          <span className="text-sm">64%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <MessageCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm font-medium">In-App Messages</span>
                          </div>
                          <span className="text-sm">21%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Bell className="h-4 w-4 text-amber-500" />
                            <span className="text-sm font-medium">Announcements</span>
                          </div>
                          <span className="text-sm">12%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-red-500" />
                            <span className="text-sm font-medium">Phone</span>
                          </div>
                          <span className="text-sm">3%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Communication Volume</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Monday</span>
                            <span>37 messages</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Tuesday</span>
                            <span>29 messages</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: "65%" }}></div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Wednesday</span>
                            <span>42 messages</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: "95%" }}></div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Thursday</span>
                            <span>35 messages</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: "80%" }}></div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Friday</span>
                            <span>21 messages</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: "50%" }}></div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </>
          ) : null}
        </Card>
      </div>
    </div>
  )
}
