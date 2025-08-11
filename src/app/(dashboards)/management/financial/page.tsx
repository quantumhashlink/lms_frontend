"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  BarChart3,
  Download,
  Filter,
  PieChart,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ClipboardList,
  ArrowUpRight,
  Calendar,
  Landmark
} from "lucide-react";

export default function FinancialPage() {
  const [fiscalYear, setFiscalYear] = useState("2024-2025");
  
  // Mock financial summary data
  const financialSummary = {
    totalRevenue: "$78.4M",
    revenueChange: "+8.2%",
    totalExpenses: "$62.1M",
    expensesChange: "+6.5%",
    netIncome: "$16.3M",
    netIncomeChange: "+15.7%",
    cashReserves: "$24.6M",
    cashReservesChange: "+5.2%",
  };
  
  // Mock budget vs actual data
  const budgetComparison = {
    academic: { budget: "$42.1M", actual: "$40.8M", variance: "-3.1%" },
    facilities: { budget: "$12.4M", actual: "$13.1M", variance: "+5.6%" },
    administration: { budget: "$8.6M", actual: "$8.2M", variance: "-4.7%" },
    technology: { budget: "$5.2M", actual: "$5.5M", variance: "+5.8%" },
    studentServices: { budget: "$7.8M", actual: "$7.6M", variance: "-2.6%" },
  };
  
  // Mock recent transactions
  const recentTransactions = [
    { id: "TRX-5429", date: "Jul 20, 2025", description: "Technology Infrastructure Upgrade", amount: "$1,245,680", category: "Capital Expenditure", institution: "Multiple" },
    { id: "TRX-5428", date: "Jul 18, 2025", description: "Faculty Payroll - July", amount: "$3,542,910", category: "Salaries & Benefits", institution: "All" },
    { id: "TRX-5427", date: "Jul 15, 2025", description: "Annual Software Licensing", amount: "$876,500", category: "Technology", institution: "Corporate" },
    { id: "TRX-5426", date: "Jul 12, 2025", description: "Campus Expansion Project", amount: "$2,150,000", category: "Capital Expenditure", institution: "Northside University" },
    { id: "TRX-5425", date: "Jul 10, 2025", description: "Scholarship Disbursement", amount: "$964,250", category: "Student Financial Aid", institution: "Multiple" },
  ];

  return (
    <div className="flex flex-col space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold">Financial Management</h1>
          <p className="text-muted-foreground">
            Financial overview and management for all institutions
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={fiscalYear} onValueChange={setFiscalYear}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Fiscal Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024-2025">FY 2024-2025</SelectItem>
              <SelectItem value="2023-2024">FY 2023-2024</SelectItem>
              <SelectItem value="2022-2023">FY 2022-2023</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
          <Button>
            <Calendar className="mr-2 h-4 w-4" />
            Financial Calendar
          </Button>
        </div>
      </div>
      
      {/* Financial Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{financialSummary.totalRevenue}</div>
            <div className="flex items-center pt-1">
              <span className="text-xs text-green-500">
                <TrendingUp className="mr-1 h-3 w-3 inline" />
                {financialSummary.revenueChange}
              </span>
              <span className="text-xs text-muted-foreground ml-1">from previous year</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{financialSummary.totalExpenses}</div>
            <div className="flex items-center pt-1">
              <span className="text-xs text-amber-500">
                <TrendingUp className="mr-1 h-3 w-3 inline" />
                {financialSummary.expensesChange}
              </span>
              <span className="text-xs text-muted-foreground ml-1">from previous year</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{financialSummary.netIncome}</div>
            <div className="flex items-center pt-1">
              <span className="text-xs text-green-500">
                <TrendingUp className="mr-1 h-3 w-3 inline" />
                {financialSummary.netIncomeChange}
              </span>
              <span className="text-xs text-muted-foreground ml-1">from previous year</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cash Reserves</CardTitle>
            <Landmark className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{financialSummary.cashReserves}</div>
            <div className="flex items-center pt-1">
              <span className="text-xs text-green-500">
                <TrendingUp className="mr-1 h-3 w-3 inline" />
                {financialSummary.cashReservesChange}
              </span>
              <span className="text-xs text-muted-foreground ml-1">from previous year</span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Tabs for different financial views */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="budgets">Budgets</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-7">
            {/* Revenue & Expense Chart */}
            <Card className="col-span-7 md:col-span-4">
              <CardHeader>
                <CardTitle>Revenue & Expenses</CardTitle>
                <CardDescription>Financial performance for {fiscalYear}</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <div className="flex items-center justify-center h-full bg-muted rounded-md">
                  <BarChart3 className="h-8 w-8 text-muted-foreground" />
                  <span className="ml-2 text-sm text-muted-foreground">Revenue vs Expenses Chart Visualization</span>
                </div>
              </CardContent>
            </Card>
            
            {/* Budget Distribution */}
            <Card className="col-span-7 md:col-span-3">
              <CardHeader>
                <CardTitle>Budget Distribution</CardTitle>
                <CardDescription>By department for {fiscalYear}</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <div className="flex items-center justify-center h-full bg-muted rounded-md">
                  <PieChart className="h-8 w-8 text-muted-foreground" />
                  <span className="ml-2 text-sm text-muted-foreground">Budget Distribution Chart</span>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Budget vs Actual */}
          <Card>
            <CardHeader>
              <CardTitle>Budget vs Actual</CardTitle>
              <CardDescription>Key department performance for {fiscalYear}</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Department</TableHead>
                    <TableHead className="text-right">Budget</TableHead>
                    <TableHead className="text-right">Actual</TableHead>
                    <TableHead className="text-right">Variance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Academic Affairs</TableCell>
                    <TableCell className="text-right">{budgetComparison.academic.budget}</TableCell>
                    <TableCell className="text-right">{budgetComparison.academic.actual}</TableCell>
                    <TableCell className={`text-right ${
                      budgetComparison.academic.variance.startsWith('-') ? 'text-red-500' : 'text-green-500'
                    }`}>{budgetComparison.academic.variance}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Facilities Management</TableCell>
                    <TableCell className="text-right">{budgetComparison.facilities.budget}</TableCell>
                    <TableCell className="text-right">{budgetComparison.facilities.actual}</TableCell>
                    <TableCell className={`text-right ${
                      budgetComparison.facilities.variance.startsWith('-') ? 'text-red-500' : 'text-green-500'
                    }`}>{budgetComparison.facilities.variance}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Administration</TableCell>
                    <TableCell className="text-right">{budgetComparison.administration.budget}</TableCell>
                    <TableCell className="text-right">{budgetComparison.administration.actual}</TableCell>
                    <TableCell className={`text-right ${
                      budgetComparison.administration.variance.startsWith('-') ? 'text-red-500' : 'text-green-500'
                    }`}>{budgetComparison.administration.variance}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Technology</TableCell>
                    <TableCell className="text-right">{budgetComparison.technology.budget}</TableCell>
                    <TableCell className="text-right">{budgetComparison.technology.actual}</TableCell>
                    <TableCell className={`text-right ${
                      budgetComparison.technology.variance.startsWith('-') ? 'text-red-500' : 'text-green-500'
                    }`}>{budgetComparison.technology.variance}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Student Services</TableCell>
                    <TableCell className="text-right">{budgetComparison.studentServices.budget}</TableCell>
                    <TableCell className="text-right">{budgetComparison.studentServices.actual}</TableCell>
                    <TableCell className={`text-right ${
                      budgetComparison.studentServices.variance.startsWith('-') ? 'text-red-500' : 'text-green-500'
                    }`}>{budgetComparison.studentServices.variance}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="budgets" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Input
                      placeholder="Search budgets..."
                      className="w-[250px]"
                    />
                    <Button variant="outline" size="icon">
                      <Filter className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="space-x-2">
                    <Button variant="outline">New Budget</Button>
                    <Button>Budget Analysis</Button>
                  </div>
                </div>
                <div className="py-4">
                  <p className="text-center text-muted-foreground">Budget management interface would be displayed here.</p>
                  <p className="text-center text-muted-foreground mt-2">Features would include budget planning, approval workflows, and allocation tools.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Financial Transactions</CardTitle>
              <CardDescription>Latest financial activities across institutions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Institution</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-medium">{transaction.id}</TableCell>
                      <TableCell>{transaction.date}</TableCell>
                      <TableCell>{transaction.description}</TableCell>
                      <TableCell>{transaction.category}</TableCell>
                      <TableCell>{transaction.institution}</TableCell>
                      <TableCell className="text-right">{transaction.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="flex items-center justify-center mt-4">
                <Button variant="outline">Load More</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Financial Reports</CardTitle>
              <CardDescription>Access and generate financial reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Income Statement</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Revenue, expenses, and profit for the selected period.</p>
                  </CardContent>
                  <div className="p-4 pt-0">
                    <Button variant="outline" className="w-full">
                      Generate Report
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Balance Sheet</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Assets, liabilities, and equity overview.</p>
                  </CardContent>
                  <div className="p-4 pt-0">
                    <Button variant="outline" className="w-full">
                      Generate Report
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Cash Flow Statement</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Cash movement for operations, investing, and financing.</p>
                  </CardContent>
                  <div className="p-4 pt-0">
                    <Button variant="outline" className="w-full">
                      Generate Report
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Budget Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Detailed budget vs. actual analysis with variances.</p>
                  </CardContent>
                  <div className="p-4 pt-0">
                    <Button variant="outline" className="w-full">
                      Generate Report
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Financial Ratios</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Key financial performance indicators and metrics.</p>
                  </CardContent>
                  <div className="p-4 pt-0">
                    <Button variant="outline" className="w-full">
                      Generate Report
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Revenue Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Revenue analysis by institution, program, and source.</p>
                  </CardContent>
                  <div className="p-4 pt-0">
                    <Button variant="outline" className="w-full">
                      Generate Report
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
