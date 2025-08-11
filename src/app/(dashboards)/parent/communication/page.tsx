"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import { Bell, Calendar, ChevronRight, FileText, Mail, MessageSquare, Paperclip, Phone, Search, Send, User } from "lucide-react";
import { format } from "date-fns";

export default function CommunicationsPage() {
  const [activeChild, setActiveChild] = useState("emma");
  const [activeTab, setActiveTab] = useState("messages");
  const [searchQuery, setSearchQuery] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [selectedTeacher, setSelectedTeacher] = useState("");
  
  // Sample communications data
  const communicationsData = {
    emma: {
      name: "Emma Johnson",
      grade: "9th Grade",
      school: "Lincoln High School",
      image: "/avatars/emma.png",
      teachers: [
        { id: "t1", name: "Dr. Martinez", subject: "Biology", image: "/avatars/martinez.png" },
        { id: "t2", name: "Mrs. Peterson", subject: "English", image: "/avatars/peterson.png" },
        { id: "t3", name: "Mr. Johnson", subject: "Math", image: "/avatars/johnson.png" },
        { id: "t4", name: "Ms. Williams", subject: "History", image: "/avatars/williams.png" },
        { id: "t5", name: "Dr. Patel", subject: "Chemistry", image: "/avatars/patel.png" }
      ],
      messages: [
        {
          id: "m1",
          from: "Mrs. Peterson",
          subject: "English Literature Essay Feedback",
          date: "Jul 19, 2025",
          time: "2:45 PM",
          read: true,
          content: "Dear Parent,\n\nI wanted to provide feedback on Emma's recent essay on 'To Kill a Mockingbird.' Her analysis showed remarkable insight, and she demonstrated excellent critical thinking skills. I particularly appreciated her thoughtful commentary on the character development of Scout.\n\nHowever, I've noticed that she could benefit from more attention to citation formatting. This is an area we'll be focusing on in class next week, but some additional practice at home would be beneficial.\n\nPlease let me know if you have any questions.\n\nBest regards,\nMrs. Peterson",
          attachments: [
            { name: "Essay_Feedback.pdf", size: "245 KB" }
          ]
        },
        {
          id: "m2",
          from: "Mr. Johnson",
          subject: "Math Test Preparation",
          date: "Jul 17, 2025",
          time: "11:20 AM",
          read: true,
          content: "Hello,\n\nI'm reaching out regarding the upcoming algebra test next Friday. Emma has been performing well in class, but I've noticed she struggles with quadratic equations.\n\nI've attached some extra practice problems that might be helpful for her to review over the weekend. Additionally, I'll be available for extra help on Tuesday after school if she would like additional support.\n\nPlease encourage her to attend if possible.\n\nThank you,\nMr. Johnson",
          attachments: [
            { name: "Practice_Problems.pdf", size: "320 KB" },
            { name: "Study_Guide.pdf", size: "415 KB" }
          ]
        },
        {
          id: "m3",
          from: "Dr. Martinez",
          subject: "Biology Project Group Assignment",
          date: "Jul 15, 2025",
          time: "9:35 AM",
          read: false,
          content: "Dear Parent,\n\nI wanted to inform you that Emma has been assigned to Group 3 for our upcoming cell biology project. The group will be researching mitochondria function and creating a presentation.\n\nThe project timeline is as follows:\n- Research phase: July 16-23\n- Draft presentation: Due July 25\n- Final presentation: July 30\n\nEach student is responsible for an equal portion of the work, and I've encouraged them to meet during study hall periods. If you have any questions about this assignment, please don't hesitate to contact me.\n\nBest regards,\nDr. Martinez",
          attachments: [
            { name: "Project_Guidelines.pdf", size: "280 KB" }
          ]
        },
        {
          id: "m4",
          from: "Principal Wilson",
          subject: "End-of-Quarter Assembly",
          date: "Jul 12, 2025",
          time: "4:10 PM",
          read: true,
          content: "Dear Parents and Guardians,\n\nThis is a reminder that we will be holding our End-of-Quarter Assembly next Friday at 2:00 PM in the school auditorium. Students who have achieved honor roll status will be recognized, and we'll be showcasing several student performances.\n\nParents are welcome to attend. If you plan to join us, please arrive 15 minutes early to sign in at the front office.\n\nWe look forward to celebrating our students' achievements with you!\n\nSincerely,\nPrincipal Wilson",
          attachments: []
        },
        {
          id: "m5",
          from: "School Nurse",
          subject: "Annual Health Forms Reminder",
          date: "Jul 10, 2025",
          time: "10:15 AM",
          read: true,
          content: "Dear Parent,\n\nThis is a friendly reminder that Emma's annual health form update is due by the end of this month. Our records indicate that we have not yet received the updated immunization information.\n\nPlease complete the attached form and return it to the school health office as soon as possible. If Emma has had a physical examination within the last year, please include that documentation as well.\n\nIf you have any questions or need assistance, please contact the health office.\n\nThank you for your attention to this matter.\n\nBest regards,\nNurse Johnson",
          attachments: [
            { name: "Health_Form_2025.pdf", size: "195 KB" }
          ]
        }
      ],
      announcements: [
        {
          id: "a1",
          title: "End of Quarter Testing Schedule",
          from: "Academic Office",
          date: "Jul 18, 2025",
          priority: "High",
          content: "Please review the attached schedule for end-of-quarter tests. All 9th grade students will follow the modified bell schedule during testing week (July 28 - August 1). Students should arrive promptly at 7:45 AM with all necessary materials. Make-up testing will only be available for students with excused absences."
        },
        {
          id: "a2",
          title: "School Picture Day - Freshman Class",
          from: "Student Activities",
          date: "Jul 16, 2025",
          priority: "Medium",
          content: "School pictures for the freshman class will take place on Thursday, July 24. Students should come dressed according to the school dress code. Picture order forms have been distributed in homeroom classes and are also available in the front office."
        },
        {
          id: "a3",
          title: "Summer Reading Program Kickoff",
          from: "Library",
          date: "Jul 14, 2025",
          priority: "Low",
          content: "The summer reading program begins next week! Students who participate can earn extra credit in their English classes. The library will be open extended hours (8:00 AM - 5:00 PM) during the first week of the program to help students select books and register for the program."
        },
        {
          id: "a4",
          title: "Science Fair Information Session",
          from: "Science Department",
          date: "Jul 12, 2025",
          priority: "Medium",
          content: "There will be an informational session about the upcoming Science Fair on Tuesday, July 22, at 3:30 PM in the science lab. Students interested in participating should attend to learn about project requirements, deadlines, and judging criteria."
        },
        {
          id: "a5",
          title: "Fall Sports Tryouts",
          from: "Athletics Department",
          date: "Jul 10, 2025",
          priority: "Medium",
          content: "Tryouts for fall sports will begin on August 5. All students must have a completed physical examination form on file before participating. Please see the attached schedule for specific times and locations for each sport."
        }
      ]
    },
    jacob: {
      name: "Jacob Johnson",
      grade: "5th Grade",
      school: "Washington Elementary",
      image: "/avatars/jacob.png",
      teachers: [
        { id: "t1", name: "Mrs. Clark", subject: "Homeroom/Math", image: "/avatars/clark.png" },
        { id: "t2", name: "Mr. Lewis", subject: "Social Studies", image: "/avatars/lewis.png" },
        { id: "t3", name: "Ms. Thompson", subject: "Reading/Language Arts", image: "/avatars/thompson.png" },
        { id: "t4", name: "Mr. Garcia", subject: "Science", image: "/avatars/garcia.png" },
        { id: "t5", name: "Ms. Johnson", subject: "Art", image: "/avatars/johnson-art.png" }
      ],
      messages: [
        {
          id: "m1",
          from: "Mrs. Clark",
          subject: "Weekly Class Update",
          date: "Jul 19, 2025",
          time: "3:30 PM",
          read: true,
          content: "Dear Parent,\n\nI wanted to provide you with an update on our classroom activities this week. In math, we began our unit on fractions. Jacob has shown good understanding of the concept but could benefit from additional practice with comparing unlike fractions.\n\nIn our reading group, we started a new chapter book, 'The Lion, the Witch, and the Wardrobe.' Jacob has been participating actively in our discussions and shows genuine enthusiasm for the story.\n\nThis weekend's homework includes a math worksheet and reading chapters 3-4 of our book. Please ensure Jacob completes both assignments.\n\nHave a wonderful weekend!\n\nBest regards,\nMrs. Clark",
          attachments: [
            { name: "Math_Homework.pdf", size: "180 KB" }
          ]
        },
        {
          id: "m2",
          from: "Mr. Garcia",
          subject: "Science Project Materials",
          date: "Jul 17, 2025",
          time: "1:15 PM",
          read: false,
          content: "Hello,\n\nI'm writing to remind you about the materials Jacob will need for his plant growth science project. Students should bring in:\n\n- 3 small plastic cups\n- Potting soil (we will provide seeds)\n- A ruler\n- A small notebook for observations\n\nPlease send these items with Jacob by Wednesday, July 23. If obtaining any of these materials is difficult, please let me know, and the school can provide them.\n\nThank you for your support!\n\nMr. Garcia",
          attachments: []
        },
        {
          id: "m3",
          from: "Principal Adams",
          subject: "Field Day Information",
          date: "Jul 16, 2025",
          time: "10:20 AM",
          read: true,
          content: "Dear Parents and Guardians,\n\nOur annual Field Day is scheduled for Friday, July 25. Students should come to school wearing comfortable clothes appropriate for outdoor physical activities and athletic shoes. Please also send a water bottle, sunscreen, and a hat.\n\nParents are welcome to attend and cheer on our students! The event will run from 9:30 AM to 2:00 PM, with a lunch break at noon.\n\nIf you would like to volunteer to help with activities, please complete the attached form.\n\nSincerely,\nPrincipal Adams",
          attachments: [
            { name: "Field_Day_Schedule.pdf", size: "215 KB" },
            { name: "Volunteer_Form.pdf", size: "150 KB" }
          ]
        },
        {
          id: "m4",
          from: "Ms. Thompson",
          subject: "Reading Progress Update",
          date: "Jul 12, 2025",
          time: "4:45 PM",
          read: true,
          content: "Dear Parent,\n\nI wanted to share some good news about Jacob's reading progress. During our recent assessment, I noticed significant improvement in his reading fluency and comprehension. He's now reading at grade level and showing strong skills in making predictions and identifying main ideas.\n\nTo continue this progress, I recommend 20 minutes of reading each night. Jacob seems particularly interested in adventure stories, which is wonderful for engagement.\n\nPlease continue to encourage his reading at home, and feel free to contact me if you have any questions or need book recommendations.\n\nBest regards,\nMs. Thompson",
          attachments: [
            { name: "Reading_Log.pdf", size: "160 KB" }
          ]
        }
      ],
      announcements: [
        {
          id: "a1",
          title: "End of Year Field Trip",
          from: "5th Grade Team",
          date: "Jul 18, 2025",
          priority: "High",
          content: "The 5th grade end-of-year field trip to the Science Museum is scheduled for August 4. Permission slips and the $15 fee are due by July 30. Students should bring a packed lunch, water bottle, and wear comfortable walking shoes. Chaperones are needed - please contact Mrs. Clark if you are interested in volunteering."
        },
        {
          id: "a2",
          title: "5th Grade Graduation Ceremony",
          from: "School Administration",
          date: "Jul 15, 2025",
          priority: "High",
          content: "The 5th Grade Graduation Ceremony will be held on August 10 at 10:00 AM in the school gymnasium. Each student may invite up to four family members. The ceremony will last approximately one hour, followed by light refreshments in the cafeteria."
        },
        {
          id: "a3",
          title: "Summer Reading Challenge",
          from: "School Library",
          date: "Jul 14, 2025",
          priority: "Medium",
          content: "Our annual Summer Reading Challenge begins on July 28! Students who read at least 10 books during summer break will be invited to a special ice cream party when school resumes in September. Reading logs are available in the library and online through the school website."
        },
        {
          id: "a4",
          title: "Lost and Found Items",
          from: "School Office",
          date: "Jul 11, 2025",
          priority: "Low",
          content: "The lost and found bin is overflowing! Items will be displayed in the main hallway during the last week of school. Any unclaimed items will be donated to charity on August 12. Please check for your child's belongings before then."
        }
      ]
    }
  };

  const activeChildData = communicationsData[activeChild as keyof typeof communicationsData];
  
  // Filter messages based on search query
  const filteredMessages = activeChildData.messages.filter(message => 
    !searchQuery || 
    message.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
    message.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    message.content.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Filter announcements based on search query
  const filteredAnnouncements = activeChildData.announcements.filter(announcement => 
    !searchQuery || 
    announcement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    announcement.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
    announcement.content.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Count unread messages
  const unreadCount = activeChildData.messages.filter(message => !message.read).length;
  
  // Get priority announcements
  const highPriorityCount = activeChildData.announcements.filter(announcement => announcement.priority === "High").length;

  const handleSendMessage = () => {
    // In a real app, this would send the message to the backend
    alert(`Message to ${selectedTeacher} would be sent: ${newMessage}`);
    setNewMessage("");
    setSelectedTeacher("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Communications</h1>
          <p className="text-muted-foreground">
            Messages, announcements, and updates from school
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
      
      <div className="relative">
        <div className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground">
          <Search className="h-4 w-4" />
        </div>
        <Input
          type="text"
          placeholder="Search messages and announcements..."
          className="pl-8"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="messages" className="relative">
            Messages
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 flex items-center justify-center rounded-full text-[10px]">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="announcements" className="relative">
            Announcements
            {highPriorityCount > 0 && (
              <Badge className="ml-2 h-5 w-5 p-0 flex items-center justify-center rounded-full text-[10px]">
                {highPriorityCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="compose">Compose</TabsTrigger>
        </TabsList>
        
        <TabsContent value="messages" className="space-y-4">
          {filteredMessages.length === 0 ? (
            <div className="text-center p-10 border rounded-lg">
              <p className="text-muted-foreground">No messages found matching your search</p>
            </div>
          ) : (
            filteredMessages.map(message => (
              <Card key={message.id} className={message.read ? "" : "border-blue-500 shadow-sm"}>
                <CardHeader className="p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{message.from[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-base">{message.from}</CardTitle>
                        <CardDescription className="text-xs">
                          {message.date} at {message.time}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {!message.read && (
                        <Badge variant="secondary">Unread</Badge>
                      )}
                      {message.attachments.length > 0 && (
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Paperclip className="h-3 w-3" />
                          {message.attachments.length}
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <h3 className="font-semibold mb-2">{message.subject}</h3>
                  <div className="text-sm whitespace-pre-wrap">{message.content}</div>
                  
                  {message.attachments.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <p className="text-xs font-medium text-muted-foreground">Attachments</p>
                      <div className="flex flex-wrap gap-2">
                        {message.attachments.map((attachment, index) => (
                          <div 
                            key={index} 
                            className="flex items-center gap-1 bg-muted text-xs p-2 rounded"
                          >
                            <FileText className="h-3.5 w-3.5" />
                            <span>{attachment.name}</span>
                            <span className="text-muted-foreground">({attachment.size})</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="border-t bg-muted/20 p-4 flex justify-between">
                  <Button variant="ghost" size="sm">Mark as {message.read ? "Unread" : "Read"}</Button>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Forward</Button>
                    <Button size="sm">Reply</Button>
                  </div>
                </CardFooter>
              </Card>
            ))
          )}
        </TabsContent>
        
        <TabsContent value="announcements" className="space-y-4">
          {filteredAnnouncements.length === 0 ? (
            <div className="text-center p-10 border rounded-lg">
              <p className="text-muted-foreground">No announcements found matching your search</p>
            </div>
          ) : (
            filteredAnnouncements.map(announcement => (
              <Card key={announcement.id}>
                <CardHeader className="p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <CardTitle className="text-base flex items-center gap-2">
                        {announcement.title}
                        {announcement.priority === "High" && (
                          <Badge>Important</Badge>
                        )}
                      </CardTitle>
                      <CardDescription className="text-xs">
                        From: {announcement.from} • {announcement.date}
                      </CardDescription>
                    </div>
                    <Badge 
                      variant={
                        announcement.priority === "High" ? "destructive" : 
                        announcement.priority === "Medium" ? "default" : 
                        "outline"
                      }
                      className="hidden sm:flex"
                    >
                      {announcement.priority} Priority
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="text-sm">{announcement.content}</div>
                </CardContent>
                <CardFooter className="border-t bg-muted/20 p-4 flex justify-between">
                  <div className="flex items-center">
                    <Checkbox id={`save-${announcement.id}`} />
                    <label htmlFor={`save-${announcement.id}`} className="ml-2 text-sm">
                      Save to calendar
                    </label>
                  </div>
                  <Button variant="outline" size="sm">
                    <Calendar className="h-4 w-4 mr-1" />
                    Add to Calendar
                  </Button>
                </CardFooter>
              </Card>
            ))
          )}
        </TabsContent>
        
        <TabsContent value="compose" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Compose Message</CardTitle>
              <CardDescription>
                Send a message to your child's teacher or school staff
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="recipient" className="text-sm font-medium">Recipient</label>
                <Select value={selectedTeacher} onValueChange={setSelectedTeacher}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select recipient" />
                  </SelectTrigger>
                  <SelectContent>
                    {activeChildData.teachers.map(teacher => (
                      <SelectItem key={teacher.id} value={teacher.name}>
                        {teacher.name} ({teacher.subject})
                      </SelectItem>
                    ))}
                    <SelectItem value="principal">School Principal</SelectItem>
                    <SelectItem value="office">School Office</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <Textarea 
                  id="message" 
                  placeholder="Type your message here..." 
                  rows={6}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                />
              </div>
              
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  <Paperclip className="h-4 w-4" />
                  Attach File
                </Button>
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Schedule
                </Button>
              </div>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 p-4 flex justify-between">
              <Button variant="outline">Save Draft</Button>
              <Button 
                disabled={!selectedTeacher || !newMessage}
                onClick={handleSendMessage}
              >
                <Send className="h-4 w-4 mr-1" />
                Send Message
              </Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Contact Directory</CardTitle>
              <CardDescription>
                Quick access to school contacts
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {activeChildData.teachers.map((teacher) => (
                  <div key={teacher.id} className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={teacher.image} />
                        <AvatarFallback>{teacher.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{teacher.name}</p>
                        <p className="text-xs text-muted-foreground">{teacher.subject}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon">
                        <Mail className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>P</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">Principal {activeChild === "emma" ? "Wilson" : "Adams"}</p>
                      <p className="text-xs text-muted-foreground">School Principal</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                      <Mail className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Phone className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>O</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">School Office</p>
                      <p className="text-xs text-muted-foreground">Administrative Staff</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                      <Mail className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Phone className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 p-4">
              <Button variant="outline" className="w-full">
                <User className="h-4 w-4 mr-1" />
                View Full Staff Directory
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
      
      <Alert className="bg-blue-500/10 border-blue-500/50">
        <Bell className="h-4 w-4 text-blue-500" />
        <AlertTitle>Communication Preferences</AlertTitle>
        <AlertDescription className="flex flex-col sm:flex-row sm:items-center gap-4">
          <span>You can update your notification settings for communications in your account settings.</span>
          <Button variant="outline" size="sm">Manage Preferences</Button>
        </AlertDescription>
      </Alert>
    </div>
  );
}
