
'use client';

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Users, Landmark, Banknote, Timer, FileText, Settings, ShieldCheck, Cpu, Database, AlertTriangle, BarChart3, Star, Building } from "lucide-react"
import { StatCard } from "@/components/dashboard/stat-card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { regularUser, managerUser, tellerUser } from "@/lib/mock-data"

const allUsers = [
    {...regularUser, status: 'ACTIVE', branch: 'Main Branch'},
    {...managerUser, status: 'ACTIVE', branch: 'Main Branch'},
    {...tellerUser, status: 'ACTIVE', branch: 'Main Branch'},
    {id: 'user_4', firstName: 'Inactive', lastName: 'User', email: 'inactive@example.com', role: 'user', status: 'INACTIVE', branch: 'West Branch', avatarUrl: ''},
]

const auditLogs = [
    { id: 'log_1', timestamp: '2024-07-24 10:00:15', user: 'manager@example.com', action: 'Approved transaction TXN123' },
    { id: 'log_2', timestamp: '2024-07-24 09:45:30', user: 'admin@example.com', action: 'Changed transfer fee to 25000' },
    { id: 'log_3', timestamp: '2024-07-24 09:30:00', user: 'teller@example.com', action: 'Created new customer account for J.Smith' },
]

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold font-headline tracking-tight">
        Admin Dashboard
      </h1>

      {/* System Summary */}
      <div>
        <h2 className="text-xl font-semibold font-headline tracking-tight mb-4 flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            System Summary
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Total Users" value={allUsers.length.toString()} icon={Users} />
            <StatCard title="Total Accounts" value="1,250" icon={Landmark} />
            <StatCard title="Total Transactions" value="54,321" icon={Banknote} />
            <StatCard title="System Uptime" value="99.98%" icon={Timer} />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* User Management */}
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Users /> User Management</CardTitle>
                <CardDescription>View and manage all users in the system.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>User</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Branch</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {allUsers.map(user => (
                            <TableRow key={user.id}>
                                <TableCell>
                                    <div className="font-medium">{user.firstName} {user.lastName}</div>
                                    <div className="text-sm text-muted-foreground">{user.email}</div>
                                </TableCell>
                                <TableCell><Badge variant="secondary">{user.role}</Badge></TableCell>
                                <TableCell>
                                    <Badge variant={user.status === 'ACTIVE' ? 'outline' : 'destructive'} className={user.status === 'ACTIVE' ? 'text-green-500 border-green-500' : ''}>
                                        {user.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>{user.branch}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">Edit</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

        {/* System Config */}
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Settings /> System Config</CardTitle>
                <CardDescription>Adjust core system parameters.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="interest-rate">Interest Rate (%)</Label>
                    <Input id="interest-rate" defaultValue="2.5" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="transfer-fee">Transfer Fee (VND)</Label>
                    <Input id="transfer-fee" defaultValue="25000" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="tx-limit">Transaction Limit (VND)</Label>
                    <Input id="tx-limit" defaultValue="1000000000" />
                </div>
                <Button className="w-full">Save Changes</Button>
            </CardContent>
        </Card>
      </div>

    <div className="grid lg:grid-cols-2 gap-6">
        {/* Security & Logs */}
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><ShieldCheck /> Security & Audit Logs</CardTitle>
                <CardDescription>Monitor important system activities and security alerts.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="flex items-center gap-3 p-3 rounded-lg bg-yellow-50 border border-yellow-200 mb-4">
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    <p className="text-sm text-yellow-800">
                        <span className="font-semibold">Security Alert:</span> Multiple failed login attempts for user 'admin'.
                    </p>
                </div>
                <Table>
                    <TableHeader>
                        <TableRow><TableHead>Timestamp</TableHead><TableHead>User</TableHead><TableHead>Action</TableHead></TableRow>
                    </TableHeader>
                    <TableBody>
                        {auditLogs.map(log => (
                            <TableRow key={log.id}>
                                <TableCell>{log.timestamp}</TableCell>
                                <TableCell>{log.user}</TableCell>
                                <TableCell>{log.action}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

        {/* Performance & Reports */}
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Cpu /> Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 grid-cols-3">
                    <StatCard title="API Response" value="120ms" icon={Timer} description="Avg. response time"/>
                    <StatCard title="DB Status" value="Online" icon={Database} description="All systems operational"/>
                    <StatCard title="Error Rate" value="0.05%" icon={AlertTriangle} description="Last 24 hours"/>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><FileText /> Reports Overview</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 grid-cols-3">
                    <StatCard title="Top Branch" value="Main Branch" icon={Building}/>
                    <StatCard title="Top Customer" value="VIP Customer 1" icon={Star} />
                    <StatCard title="Total Volume" value="120B VND" icon={Banknote}/>
                </CardContent>
            </Card>
        </div>
    </div>

    </div>
  )
}
