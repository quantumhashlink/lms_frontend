"use client";

import { useState } from "react";
import { format, parseISO, addMonths } from "date-fns";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { 
  AlertCircle, 
  ArrowRight, 
  Calendar, 
  Check, 
  Clock, 
  CreditCard, 
  Download, 
  FileText, 
  Filter, 
  Info, 
  Plus, 
  Search, 
  X 
} from "lucide-react";

type PaymentStatus = "paid" | "pending" | "overdue" | "refunded";
type PaymentMethodType = "credit_card" | "bank_transfer" | "cash" | "check" | "scholarship";
type ChildKey = "emma" | "jacob" | "all";

interface Payment {
  id: string;
  description: string;
  amount: number;
  date: string;
  dueDate?: string;
  status: PaymentStatus;
  method?: PaymentMethodType;
  child?: ChildKey | ChildKey[];
  category: string;
  invoiceNumber?: string;
  receiptAvailable: boolean;
}

interface PaymentMethod {
  id: string;
  type: "credit_card" | "bank_account";
  name: string;
  last4: string;
  expiryDate?: string;
  isDefault: boolean;
}

export default function PaymentsPage() {
  const [activeChild, setActiveChild] = useState<ChildKey>("all");
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedYear, setSelectedYear] = useState("2025");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Sample payment data
  const payments: Payment[] = [
    {
      id: "p1",
      description: "Tuition Fee - Fall Semester",
      amount: 4500.00,
      date: "2025-07-15",
      dueDate: "2025-07-10",
      status: "paid",
      method: "credit_card",
      child: ["emma", "jacob"],
      category: "tuition",
      invoiceNumber: "INV-2025-001",
      receiptAvailable: true
    },
    {
      id: "p2",
      description: "School Lunch Program - July",
      amount: 125.50,
      date: "2025-07-05",
      dueDate: "2025-07-05",
      status: "paid",
      method: "credit_card",
      child: "jacob",
      category: "meals",
      invoiceNumber: "INV-2025-002",
      receiptAvailable: true
    },
    {
      id: "p3",
      description: "Advanced Science Lab Fee",
      amount: 75.00,
      date: "2025-07-20",
      dueDate: "2025-07-25",
      status: "pending",
      child: "emma",
      category: "fees",
      invoiceNumber: "INV-2025-003",
      receiptAvailable: false
    },
    {
      id: "p4",
      description: "Field Trip - Natural History Museum",
      amount: 35.00,
      date: "2025-08-05",
      dueDate: "2025-08-01",
      status: "pending",
      child: "jacob",
      category: "activities",
      invoiceNumber: "INV-2025-004",
      receiptAvailable: false
    },
    {
      id: "p5",
      description: "School Supplies Package",
      amount: 95.75,
      date: "2025-06-15",
      dueDate: "2025-06-20",
      status: "paid",
      method: "bank_transfer",
      child: ["emma", "jacob"],
      category: "supplies",
      invoiceNumber: "INV-2025-005",
      receiptAvailable: true
    },
    {
      id: "p6",
      description: "Sports Uniform - Basketball",
      amount: 65.00,
      date: "2025-06-10",
      status: "paid",
      method: "credit_card",
      child: "emma",
      category: "athletics",
      invoiceNumber: "INV-2025-006",
      receiptAvailable: true
    },
    {
      id: "p7",
      description: "Library Late Fees",
      amount: 12.50,
      date: "2025-05-25",
      dueDate: "2025-05-20",
      status: "overdue",
      child: "jacob",
      category: "fees",
      invoiceNumber: "INV-2025-007",
      receiptAvailable: false
    },
    {
      id: "p8",
      description: "Art Supplies Fee",
      amount: 45.00,
      date: "2025-06-28",
      dueDate: "2025-06-25",
      status: "refunded",
      method: "credit_card",
      child: "jacob",
      category: "fees",
      invoiceNumber: "INV-2025-008",
      receiptAvailable: true
    }
  ];

  // Payment methods
  const paymentMethods: PaymentMethod[] = [
    {
      id: "pm1",
      type: "credit_card",
      name: "Visa ending in 4242",
      last4: "4242",
      expiryDate: "09/2028",
      isDefault: true
    },
    {
      id: "pm2",
      type: "bank_account",
      name: "Checking Account",
      last4: "3456",
      isDefault: false
    },
    {
      id: "pm3",
      type: "credit_card",
      name: "Mastercard ending in 8765",
      last4: "8765",
      expiryDate: "03/2027",
      isDefault: false
    }
  ];

  // Filter payments by child, status, and search
  const filteredPayments = payments
    .filter(payment => {
      if (activeChild === "all") return true;
      if (!payment.child) return false;
      if (Array.isArray(payment.child)) return payment.child.includes(activeChild);
      return payment.child === activeChild;
    })
    .filter(payment => 
      statusFilter === "all" ? true : payment.status === statusFilter
    )
    .filter(payment => 
      payment.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (payment.invoiceNumber && payment.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()))
    );

  // Upcoming/pending payments
  const upcomingPayments = filteredPayments.filter(payment => 
    payment.status === "pending" || payment.status === "overdue"
  );

  // Payment history (paid or refunded)
  const paymentHistory = filteredPayments.filter(payment => 
    payment.status === "paid" || payment.status === "refunded"
  );

  // Calculate totals
  const totalPaid = paymentHistory
    .filter(payment => payment.status === "paid")
    .reduce((sum, payment) => sum + payment.amount, 0);
  
  const totalPending = upcomingPayments
    .filter(payment => payment.status === "pending")
    .reduce((sum, payment) => sum + payment.amount, 0);
  
  const totalOverdue = upcomingPayments
    .filter(payment => payment.status === "overdue")
    .reduce((sum, payment) => sum + payment.amount, 0);

  // Get payment status badge color
  const getStatusBadge = (status: PaymentStatus) => {
    switch (status) {
      case "paid":
        return <Badge variant="default">Paid</Badge>;
      case "pending":
        return <Badge variant="outline">Pending</Badge>;
      case "overdue":
        return <Badge variant="destructive">Overdue</Badge>;
      case "refunded":
        return <Badge variant="secondary">Refunded</Badge>;
      default:
        return null;
    }
  };

  // Mock payment method handler
  const handlePayNow = (paymentId: string) => {
    // In a real app, this would open a payment form or redirect to a payment processor
    alert(`Processing payment for ID: ${paymentId}`);
  };

  // Mock download receipt handler
  const handleDownloadReceipt = (paymentId: string) => {
    // In a real app, this would download a PDF receipt
    alert(`Downloading receipt for payment ID: ${paymentId}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Payments</h1>
          <p className="text-muted-foreground">
            Manage school payments, invoices, and payment methods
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
          
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Select year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {/* Payment Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Paid (YTD)</CardTitle>
            <div className="rounded-full bg-primary/10 p-1">
              <Check className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalPaid.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              For the {selectedYear} school year
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
            <div className="rounded-full bg-primary/10 p-1">
              <Clock className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalPending.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              {upcomingPayments.filter(p => p.status === "pending").length} upcoming payments
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Amount</CardTitle>
            <div className="rounded-full bg-destructive/10 p-1">
              <AlertCircle className="h-4 w-4 text-destructive" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalOverdue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              {upcomingPayments.filter(p => p.status === "overdue").length} overdue payments
            </p>
          </CardContent>
        </Card>
      </div>
      
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search payments, invoices, or categories..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="overdue">Overdue</SelectItem>
            <SelectItem value="refunded">Refunded</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="history">Payment History</TabsTrigger>
          <TabsTrigger value="upcoming">
            Upcoming
            {upcomingPayments.length > 0 && (
              <Badge className="ml-2">{upcomingPayments.length}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="methods">Payment Methods</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
          {/* Payment Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Summary</CardTitle>
              <CardDescription>Overview of recent and upcoming payments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Payment Progress (Current Semester)</span>
                    <span className="font-medium">75%</span>
                  </div>
                  <Progress value={75} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    3 of 4 major payments completed for the current semester
                  </p>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-sm font-medium">Recent Transactions</h4>
                  <div className="space-y-2">
                    {payments
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .slice(0, 3)
                      .map(payment => (
                        <div 
                          key={payment.id} 
                          className="flex items-center justify-between p-2 border rounded-md"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${
                              payment.status === "paid" ? "bg-green-500" : 
                              payment.status === "pending" ? "bg-amber-500" : 
                              payment.status === "overdue" ? "bg-red-500" : "bg-gray-500"
                            }`} />
                            <div>
                              <p className="text-sm font-medium">{payment.description}</p>
                              <p className="text-xs text-muted-foreground">
                                {format(parseISO(payment.date), "MMM d, yyyy")}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">${payment.amount.toFixed(2)}</p>
                            <div className="text-xs">{getStatusBadge(payment.status)}</div>
                          </div>
                        </div>
                      ))
                    }
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium">Next Payment Due</h4>
                    <Button variant="ghost" size="sm" className="text-xs h-7 px-2">
                      View All
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
                  
                  {upcomingPayments.length > 0 ? (
                    <div className="p-3 border rounded-md">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{upcomingPayments[0].description}</p>
                          <p className="text-xs text-muted-foreground">
                            Due on {upcomingPayments[0].dueDate ? format(parseISO(upcomingPayments[0].dueDate), "MMMM d, yyyy") : "N/A"}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${upcomingPayments[0].amount.toFixed(2)}</p>
                          <Button size="sm" className="mt-1">Pay Now</Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center p-4 border rounded-md">
                      <p className="text-sm text-muted-foreground">No upcoming payments</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Payment Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Categories</CardTitle>
              <CardDescription>Breakdown of payments by category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Tuition", amount: 4500, percentage: 65 },
                  { name: "Meals", amount: 850, percentage: 12 },
                  { name: "Fees & Supplies", amount: 650, percentage: 9 },
                  { name: "Activities", amount: 420, percentage: 6 },
                  { name: "Transportation", amount: 280, percentage: 4 },
                  { name: "Others", amount: 275, percentage: 4 }
                ].map(category => (
                  <div key={category.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{category.name}</span>
                      <span className="text-sm font-medium">${category.amount}</span>
                    </div>
                    <div className="relative">
                      <div className="h-2 w-full bg-muted rounded-full">
                        <div 
                          className="h-2 rounded-full bg-primary"
                          style={{ width: `${category.percentage}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground absolute right-0 -top-5">
                        {category.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>
                Complete record of past payments and refunds
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Description</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Invoice #</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paymentHistory.length > 0 ? (
                    paymentHistory.map(payment => (
                      <TableRow key={payment.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{payment.description}</p>
                            <p className="text-xs text-muted-foreground">{payment.category}</p>
                          </div>
                        </TableCell>
                        <TableCell>{format(parseISO(payment.date), "MMM d, yyyy")}</TableCell>
                        <TableCell>{payment.invoiceNumber || "-"}</TableCell>
                        <TableCell>${payment.amount.toFixed(2)}</TableCell>
                        <TableCell>{getStatusBadge(payment.status)}</TableCell>
                        <TableCell>
                          {payment.receiptAvailable && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleDownloadReceipt(payment.id)}
                            >
                              <Download className="h-3.5 w-3.5 mr-1" />
                              Receipt
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center">
                        No payment history found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 p-4 flex justify-between">
              <div className="text-sm text-muted-foreground">
                Showing {paymentHistory.length} payments
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-3.5 w-3.5 mr-1" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-3.5 w-3.5 mr-1" />
                  Export
                </Button>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="upcoming" className="space-y-4">
          {upcomingPayments.length === 0 ? (
            <div className="text-center p-10 border rounded-lg">
              <p className="text-muted-foreground">No upcoming payments</p>
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingPayments.map(payment => (
                <Card key={payment.id}>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{payment.description}</CardTitle>
                        <CardDescription>
                          {payment.dueDate ? `Due on ${format(parseISO(payment.dueDate), "MMMM d, yyyy")}` : "No due date"}
                        </CardDescription>
                      </div>
                      {getStatusBadge(payment.status)}
                    </div>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Amount Due</p>
                        <p className="text-xl font-bold">${payment.amount.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Invoice Number</p>
                        <p className="font-medium">{payment.invoiceNumber || "N/A"}</p>
                      </div>
                    </div>
                    
                    {payment.child && (
                      <div className="mt-4">
                        <p className="text-sm text-muted-foreground">For</p>
                        <p className="font-medium">
                          {Array.isArray(payment.child) 
                            ? payment.child.map(c => c === "emma" ? "Emma" : "Jacob").join(", ")
                            : payment.child === "emma" ? "Emma" : "Jacob"}
                        </p>
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="border-t bg-muted/20 p-4 flex justify-between">
                    <Button variant="outline" size="sm">
                      <FileText className="h-4 w-4 mr-1" />
                      View Invoice
                    </Button>
                    <Button 
                      onClick={() => handlePayNow(payment.id)} 
                      disabled={payment.status === "paid"}
                    >
                      Pay Now
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
          
          {upcomingPayments.some(p => p.status === "overdue") && (
            <Alert className="border-destructive text-destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Overdue Payments</AlertTitle>
              <AlertDescription>
                You have overdue payments. Please settle them as soon as possible to avoid late fees.
              </AlertDescription>
            </Alert>
          )}
        </TabsContent>
        
        <TabsContent value="methods" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Payment Methods</CardTitle>
                  <CardDescription>Manage your payment options</CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Method
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {paymentMethods.map(method => (
                  <div key={method.id} className="p-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      {method.type === "credit_card" ? (
                        <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                          <CreditCard className="h-6 w-6 text-primary" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                          <FileText className="h-6 w-6 text-primary" />
                        </div>
                      )}
                      
                      <div>
                        <p className="font-medium">{method.name}</p>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                          {method.expiryDate && (
                            <>
                              <span>Expires {method.expiryDate}</span>
                              <span>•</span>
                            </>
                          )}
                          {method.isDefault && (
                            <Badge variant="outline" className="px-1 py-0 h-4 text-[10px]">
                              Default
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                      {!method.isDefault && (
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                          <X className="h-4 w-4 mr-1" />
                          Remove
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Auto-Pay Settings</CardTitle>
              <CardDescription>Configure automatic payment options</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-md">
                <div>
                  <p className="font-medium">Enable Auto-Pay for Tuition</p>
                  <p className="text-sm text-muted-foreground">
                    Automatically pay tuition fees on the due date
                  </p>
                </div>
                <div>
                  <Button variant="outline">Enable</Button>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 border rounded-md">
                <div>
                  <p className="font-medium">Enable Auto-Pay for Meal Plans</p>
                  <p className="text-sm text-muted-foreground">
                    Automatically pay meal plan charges monthly
                  </p>
                </div>
                <div>
                  <Button variant="outline">Enable</Button>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 border rounded-md">
                <div>
                  <p className="font-medium">Payment Reminders</p>
                  <p className="text-sm text-muted-foreground">
                    Get email notifications for upcoming payments
                  </p>
                </div>
                <div>
                  <Button variant="default">Enabled</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Payment Calendar</CardTitle>
            <CardDescription>Upcoming payment schedule</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="border-t">
              <div className="divide-y">
                <div className="p-4 flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-1.5 rounded-md">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Tuition Fee - Fall Semester (Second Installment)</p>
                      <p className="text-sm text-muted-foreground">Due on August 15, 2025</p>
                    </div>
                  </div>
                  <p className="font-medium">$2,250.00</p>
                </div>
                <div className="p-4 flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-1.5 rounded-md">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">School Lunch Program - August</p>
                      <p className="text-sm text-muted-foreground">Due on August 5, 2025</p>
                    </div>
                  </div>
                  <p className="font-medium">$125.50</p>
                </div>
                <div className="p-4 flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-1.5 rounded-md">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Field Trip - Natural History Museum</p>
                      <p className="text-sm text-muted-foreground">Due on August 1, 2025</p>
                    </div>
                  </div>
                  <p className="font-medium">$35.00</p>
                </div>
                <div className="p-4 flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-1.5 rounded-md">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Science Lab Fee - Fall Semester</p>
                      <p className="text-sm text-muted-foreground">Due on August 20, 2025</p>
                    </div>
                  </div>
                  <p className="font-medium">$75.00</p>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t bg-muted/20 p-4">
            <Button variant="outline" className="w-full">
              View Full Payment Calendar
            </Button>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Payment Resources</CardTitle>
            <CardDescription>Helpful information and contacts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-medium">Billing Questions?</h3>
              <p className="text-sm text-muted-foreground">
                Contact our finance office for any billing inquiries or payment plan options.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Button variant="link" className="p-0 h-auto">finance@school.edu</Button>
                <span>•</span>
                <Button variant="link" className="p-0 h-auto">555-123-4567</Button>
              </div>
            </div>
            
            <Separator />
            
            <div className="space-y-2">
              <h3 className="font-medium">Financial Aid</h3>
              <p className="text-sm text-muted-foreground">
                Need help with tuition? Learn about our financial aid options and scholarship opportunities.
              </p>
              <Button variant="link" className="p-0 h-auto">View Financial Aid Resources</Button>
            </div>
            
            <Separator />
            
            <div className="space-y-2">
              <h3 className="font-medium">Payment FAQs</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• How do I update my payment information?</li>
                <li>• What payment methods are accepted?</li>
                <li>• How do I apply for a payment plan?</li>
                <li>• When are payments due?</li>
              </ul>
              <Button variant="link" className="p-0 h-auto">View All FAQs</Button>
            </div>
          </CardContent>
          <CardFooter className="border-t bg-muted/20 p-4">
            <Button variant="outline" className="w-full">
              Download Payment Guide
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
