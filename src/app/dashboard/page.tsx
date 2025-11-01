
'use client'

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { accounts, transactions } from "@/lib/mock-data"
import { StatCard } from "@/components/dashboard/stat-card"
import { AccountCard } from "@/components/dashboard/account-card"
import { TransactionHistoryTable } from "@/components/dashboard/transaction-history-table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowDownToLine, ArrowRightLeft, ArrowUpFromLine, DollarSign, PlusCircle } from "lucide-react"
import { TransactionDialogs } from "@/components/dashboard/actions/transaction-dialogs"
import { useAuth } from "@/context/auth-context"

export default function DashboardPage() {
    const [dialogOpen, setDialogOpen] = useState<'deposit' | 'withdraw' | 'transfer' | null>(null);
    const { user } = useAuth();

    const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
    const totalIncome = transactions
        .filter(t => t.type === 'DEPOSIT' || t.type === 'TRANSFER_IN')
        .reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = transactions
        .filter(t => t.type === 'WITHDRAWAL' || t.type === 'TRANSFER_OUT')
        .reduce((sum, t) => sum + t.amount, 0);
    
    if (!user) {
        return <div>Loading...</div>
    }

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
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Total Balance" value={new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(totalBalance)} icon={DollarSign} description="Across all accounts" />
        <StatCard title="Total Income" value={new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(totalIncome)} icon={ArrowDownToLine} description="This month" />
        <StatCard title="Total Expenses" value={new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Math.abs(totalExpenses))} icon={ArrowUpFromLine} description="This month" />
      </div>
      <div>
        <h2 className="text-xl font-semibold font-headline tracking-tight mb-4">Your Accounts</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {accounts.map(account => <AccountCard key={account.id} account={account} />)}
            <Card className="flex items-center justify-center border-dashed">
                <Button variant="ghost" className="flex flex-col h-auto gap-2 py-8">
                    <PlusCircle className="h-8 w-8 text-muted-foreground"/>
                    <span className="text-muted-foreground">Create New Account</span>
                </Button>
            </Card>
        </div>
      </div>
      <div>
        <Card>
            <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>A log of your recent account activity.</CardDescription>
            </CardHeader>
            <CardContent>
                <TransactionHistoryTable transactions={transactions.slice(0, 5)} />
            </CardContent>
        </Card>
      </div>
      <TransactionDialogs open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  )
}
