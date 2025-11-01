'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Users, Banknote, Clock, MessageSquare, Briefcase, CheckCircle, UserPlus, Search } from "lucide-react"
import { StatCard } from "@/components/dashboard/stat-card"
import { transactions, regularUser } from "@/lib/mock-data"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

const customers = [
    { ...regularUser, id: 'cust_1', openDate: '2024-07-01', status: 'ACTIVE' },
    { id: 'cust_2', firstName: 'Jane', lastName: 'Smith', email: 'jane.s@example.com', avatarUrl: '', role: 'user', openDate: '2024-06-15', status: 'ACTIVE' },
    { id: 'cust_3', firstName: 'Peter', lastName: 'Jones', email: 'p.jones@example.com', avatarUrl: '', role: 'user', openDate: '2024-05-20', status: 'FROZEN' }
]

export default function TellerPage() {
    const pendingTransactions = transactions.filter(t => t.status === 'PENDING' && t.amount < 100000000);
    const today = new Date().toISOString().split('T')[0];
    const dailyTransactions = transactions.filter(t => t.date.startsWith(today));


  return (
    <div>
        <h1 className="text-2xl font-bold font-headline tracking-tight mb-4">Teller Dashboard</h1>
        
        {/* Branch Overview */}
        <div className="mb-6">
            <h2 className="text-xl font-semibold font-headline tracking-tight mb-4 flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Tổng quan chi nhánh
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
                <StatCard title="Total Customers" value={customers.length.toString()} icon={Users} />
                <StatCard title="Active Accounts" value={customers.filter(c => c.status === 'ACTIVE').length.toString()} icon={CheckCircle} />
                <StatCard title="Transactions Today" value={dailyTransactions.length.toString()} icon={Banknote} />
            </div>
        </div>

        {/* Customer List */}
        <Card className="mb-6">
            <CardHeader>
                <div className="flex justify-between items-center">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            <Users className="h-5 w-5" />
                            Danh sách khách hàng
                        </CardTitle>
                        <CardDescription>Manage customer accounts and information.</CardDescription>
                    </div>
                    <div className="flex gap-2">
                         <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search customers..." className="pl-8 w-64" />
                        </div>
                        <Button>
                            <UserPlus className="mr-2 h-4 w-4" />
                            New Customer
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Customer Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Open Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {customers.map(customer => (
                            <TableRow key={customer.id}>
                                <TableCell>{customer.firstName} {customer.lastName}</TableCell>
                                <TableCell>{customer.email}</TableCell>
                                <TableCell>{new Date(customer.openDate).toLocaleDateString()}</TableCell>
                                <TableCell>
                                    <Badge variant={customer.status === 'ACTIVE' ? 'outline' : 'destructive'} className={customer.status === 'ACTIVE' ? 'text-green-500 border-green-500' : ''}>
                                        {customer.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">View</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

        {/* Pending Transactions */}
        <Card className="mb-6">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Giao dịch chờ xử lý
                </CardTitle>
                <CardDescription>Transactions under 100,000,000 VND awaiting confirmation.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {pendingTransactions.length > 0 ? pendingTransactions.map(t => (
                            <TableRow key={t.id}>
                                <TableCell>{new Date(t.date).toLocaleDateString()}</TableCell>
                                <TableCell>{t.description}</TableCell>
                                <TableCell className="text-right font-mono">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(t.amount)}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="outline" size="sm" className="text-green-600 border-green-600 hover:bg-green-50 hover:text-green-700">Approve</Button>
                                </TableCell>
                            </TableRow>
                        )) : (
                            <TableRow><TableCell colSpan={4} className="text-center">No pending transactions.</TableCell></TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

        {/* System Announcements */}
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Thông báo từ Manager/Admin
                </CardTitle>
                <CardDescription>Important updates and guidelines.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
                <div className="border rounded-lg p-3 text-sm">
                    <p className="font-semibold">System Update</p>
                    <p className="text-muted-foreground">The system will be down for maintenance on Sunday at 2 AM.</p>
                </div>
                 <div className="border rounded-lg p-3 text-sm">
                    <p className="font-semibold">New Policy</p>
                    <p className="text-muted-foreground">Please review the new check verification policy before end of day.</p>
                </div>
            </CardContent>
        </Card>
    </div>
  )
}
