
'use client'

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { accounts, transactions, balanceHistory } from "@/lib/mock-data"
import { AccountCard } from "@/components/dashboard/account-card"
import { TransactionHistoryTable } from "@/components/dashboard/transaction-history-table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowDownToLine, ArrowRightLeft, ArrowUpFromLine, PlusCircle, User as UserIcon, AlertCircle, Bell, Mail, LineChart as LineChartIcon } from "lucide-react"
import { TransactionDialogs } from "@/components/dashboard/actions/transaction-dialogs"
import { useAuth } from "@/context/auth-context"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BalanceChart } from "@/components/dashboard/balance-chart"

export default function DashboardPage() {
    const [dialogOpen, setDialogOpen] = useState<'deposit' | 'withdraw' | 'transfer' | null>(null);
    const { user } = useAuth();

    if (!user) {
        return <div>Loading...</div>
    }

    const fallback = user.firstName.charAt(0) + user.lastName.charAt(0);

  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
            <h1 className="text-2xl font-bold font-headline tracking-tight">Welcome Back, {user.firstName}!</h1>
            <p className="text-muted-foreground">Here's a summary of your financial activity.</p>
        </div>
        <div className="flex gap-2">
            <Button onClick={() => setDialogOpen('deposit')}><ArrowDownToLine className="mr-2 h-4 w-4" /> Deposit</Button>
            <Button onClick={() => setDialogOpen('withdraw')} variant="secondary"><ArrowUpFromLine className="mr-2 h-4 w-4" /> Withdraw</Button>
            <Button onClick={() => setDialogOpen('transfer')} variant="secondary"><ArrowRightLeft className="mr-2 h-4 w-4" /> Transfer</Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <div>
                <h2 className="text-xl font-semibold font-headline tracking-tight mb-4 flex items-center gap-2">
                    <UserIcon className="h-5 w-5" />
                    Personal Information
                </h2>
                <Card>
                    <CardContent className="pt-6 flex items-center gap-4">
                        <Avatar className="h-16 w-16 border">
                            <AvatarImage src={user.avatarUrl} alt="User avatar" />
                            <AvatarFallback>{fallback}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-bold text-lg">{user.firstName} {user.lastName}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-sm">Account Status:</span>
                                <Badge variant="outline" className="border-green-500 text-green-500">ACTIVE</Badge>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div>
                <h2 className="text-xl font-semibold font-headline tracking-tight mb-4">💰 Account List</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    {accounts.map(account => <AccountCard key={account.id} account={account} />)}
                    <Card className="flex items-center justify-center border-dashed">
                        <Button variant="ghost" className="flex flex-col h-auto gap-2 py-8">
                            <PlusCircle className="h-8 w-8 text-muted-foreground"/>
                            <span className="text-muted-foreground">Create New Account</span>
                        </Button>
                    </Card>
                </div>
            </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
            <h2 className="text-xl font-semibold font-headline tracking-tight mb-4 flex items-center gap-2">
                <Bell className="h-5 w-5" />
                System Notifications
            </h2>
            <Card>
                <CardContent className="pt-6 space-y-4">
                    <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-500 mt-1" />
                        <div>
                            <p className="font-medium">Pending Transaction</p>
                            <p className="text-sm text-muted-foreground">A transfer of $500.00 is awaiting approval.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-red-500 mt-1" />
                        <div>
                            <p className="font-medium">Account Frozen</p>
                            <p className="text-sm text-muted-foreground">Your 'Vacation Fund' account has been temporarily frozen.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <Mail className="h-5 w-5 text-blue-500 mt-1" />
                        <div>
                            <p className="font-medium">New Promotion</p>
                            <p className="text-sm text-muted-foreground">Get 2% cashback on all purchases this month!</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>

       <div>
        <h2 className="text-xl font-semibold font-headline tracking-tight my-4 flex items-center gap-2">
            <LineChartIcon className="h-5 w-5" />
            Financial Overview
        </h2>
        <BalanceChart data={balanceHistory} />
      </div>

      <div>
        <Card>
            <CardHeader>
                <CardTitle>🔁 Recent Transaction History</CardTitle>
                <CardDescription>The 10 most recent transactions on your accounts.</CardDescription>
            </CardHeader>
            <CardContent>
                <TransactionHistoryTable transactions={transactions.slice(0, 10)} />
            </CardContent>
        </Card>
      </div>

      <TransactionDialogs open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  )
}
