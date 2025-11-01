
'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Users, Landmark, ArrowUp, ArrowDown, Banknote, ShieldCheck, UserCheck, UserX, BarChart, FileText } from "lucide-react"
import { StatCard } from "@/components/dashboard/stat-card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { managerTellers, transactions, managerCustomers, branchActivityLogs } from "@/lib/mock-data"
import { SummaryChart } from "@/components/manager/summary-chart"

export default function ManagerPage() {
  const pendingTransactions = transactions.filter(t => t.status === 'PENDING' && t.amount >= 100000000);
  const today = new Date().toISOString().split('T')[0];
  const dailyTransactions = transactions.filter(t => t.date.startsWith(today));

  const totalDeposits = dailyTransactions.filter(t => t.type === 'DEPOSIT' || t.type === 'TRANSFER_IN').reduce((acc, t) => acc + t.amount, 0);
  const totalWithdrawals = dailyTransactions.filter(t => t.type === 'WITHDRAWAL' || t-ype === 'TRANSFER_OUT').reduce((acc, t) => acc + Math.abs(t.amount), 0);

  return (
    <div>
        <h1 className="text-2xl font-bold font-headline tracking-tight mb-4">Manager Dashboard</h1>
        
        {/* Branch Overview */}
        <div className="mb-6">
            <h2 className="text-xl font-semibold font-headline tracking-tight mb-4 flex items-center gap-2">
                <Landmark className="h-5 w-5" />
                Tổng quan chi nhánh
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                <StatCard title="Total Customers" value={managerCustomers.length.toString()} icon={Users} />
                <StatCard title="Total Accounts" value={"350"} icon={Landmark} />
                <StatCard title="Total Deposits Today" value={new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalDeposits)} icon={ArrowDown} />
                <StatCard title="Total Withdrawals Today" value={new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalWithdrawals)} icon={ArrowUp} />
                <StatCard title="Transactions Today" value={dailyTransactions.length.toString()} icon={Banknote} />
            </div>
        </div>

        {/* Pending Approval */}
        <Card className="mb-6">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-yellow-500" />
                    Giao dịch chờ duyệt (≥100 triệu)
                </CardTitle>
                <CardDescription>Transactions requiring manager approval.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Created By</TableHead>
                            <TableHead>Account</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {pendingTransactions.length > 0 ? pendingTransactions.map(t => (
                            <TableRow key={t.id}>
                                <TableCell>Teller User</TableCell>
                                <TableCell>{t.accountId}</TableCell>
                                <TableCell>{new Date(t.date).toLocaleDateString()}</TableCell>
                                <TableCell className="text-right font-mono">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(t.amount)}</TableCell>
                                <TableCell className="text-right space-x-2">
                                    <Button variant="outline" size="sm" className="text-green-600 border-green-600 hover:bg-green-50 hover:text-green-700">Approve</Button>
                                    <Button variant="destructive" size="sm">Reject</Button>
                                </TableCell>
                            </TableRow>
                        )) : (
                            <TableRow><TableCell colSpan={5} className="text-center">No pending transactions.</TableCell></TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
            {/* Teller List */}
            <Card className="md:col-span-2">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        Danh sách teller trong chi nhánh
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Transactions Processed</TableHead>
                                <TableHead>Performance</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {managerTellers.map(teller => (
                                <TableRow key={teller.id}>
                                    <TableCell>{teller.name}</TableCell>
                                    <TableCell>{teller.transactionsProcessed}</TableCell>
                                    <TableCell>
                                        <Badge variant={teller.performance === 'Excellent' ? 'outline' : 'secondary'} className={teller.performance === 'Excellent' ? "border-green-500 text-green-500" : ""}>
                                            {teller.performance}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* VIP/Suspicious Customers */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                       🧍‍♂️ Khách hàng VIP / khả nghi
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {managerCustomers.map(customer => (
                             <div key={customer.id} className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">{customer.name}</p>
                                    <p className="text-sm text-muted-foreground">{customer.email}</p>
                                </div>
                                <Badge variant={customer.type === 'VIP' ? 'default' : 'destructive'} className="bg-yellow-500 text-white">
                                    {customer.type === 'VIP' ? <UserCheck className="mr-1 h-3 w-3"/> : <UserX className="mr-1 h-3 w-3"/>}
                                    {customer.type}
                                </Badge>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
            {/* Summary Report */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <BarChart className="h-5 w-5" />
                        Báo cáo tổng hợp
                    </CardTitle>
                    <CardDescription>Biểu đồ giao dịch theo ngày</CardDescription>
                </CardHeader>
                <CardContent>
                    <SummaryChart />
                </CardContent>
            </Card>
            
            {/* Branch Activity Log */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Log hoạt động chi nhánh
                    </CardTitle>
                    <CardDescription>Theo dõi các hành động quan trọng trong chi nhánh</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>User</TableHead>
                                <TableHead>Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {branchActivityLogs.map(log => (
                                <TableRow key={log.id}>
                                    <TableCell>{new Date(log.date).toLocaleString()}</TableCell>
                                    <TableCell>{log.user}</TableCell>
                                    <TableCell>{log.action}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    </div>
  )
}
