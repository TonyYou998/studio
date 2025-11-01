
'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { CheckCircle, XCircle, BarChart2 } from "lucide-react"

export default function ManagerPage() {

  return (
    <div>
        <h1 className="text-2xl font-bold font-headline tracking-tight mb-4">Manager Dashboard</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5" />
                        Approve Transactions
                    </CardTitle>
                    <CardDescription>
                        Review and approve transactions over 100,000,000 VND.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button>View Pending Approvals</Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <XCircle className="h-5 w-5" />
                        Account Management
                    </CardTitle>
                    <CardDescription>
                        Open or close customer accounts.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex gap-2">
                        <Button variant="secondary">Open Account</Button>
                        <Button variant="destructive">Close Account</Button>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <BarChart2 className="h-5 w-5" />
                        View Reports
                    </CardTitle>
                    <CardDescription>
                        Access financial and operational reports.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button>Generate Reports</Button>
                </CardContent>
            </Card>
        </div>
    </div>
  )
}
