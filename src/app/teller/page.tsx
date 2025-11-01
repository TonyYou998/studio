
'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { PlusCircle, ArrowRightLeft, CheckCircle } from "lucide-react"

export default function TellerPage() {

  return (
    <div>
        <h1 className="text-2xl font-bold font-headline tracking-tight mb-4">Teller Dashboard</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <PlusCircle className="h-5 w-5" />
                        Create Account
                    </CardTitle>
                    <CardDescription>
                        Open a new checking or savings account for a customer.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button>Create New Account</Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ArrowRightLeft className="h-5 w-5" />
                        Support Transaction
                    </CardTitle>
                    <CardDescription>
                        Assist with deposits, withdrawals, and transfers.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex gap-2">
                        <Button variant="secondary">Deposit</Button>
                        <Button variant="secondary">Withdraw</Button>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5" />
                        Confirm Transfer
                    </CardTitle>
                    <CardDescription>
                        Approve customer transfers under 100,000,000 VND.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button>View Pending Transfers</Button>
                </CardContent>
            </Card>
        </div>
    </div>
  )
}
