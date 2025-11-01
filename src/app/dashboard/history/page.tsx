import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { TransactionHistoryTable } from "@/components/dashboard/transaction-history-table"
import { transactions } from "@/lib/mock-data"

export default function HistoryPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold font-headline tracking-tight mb-4">Transaction History</h1>
      <Card>
        <CardHeader>
          <CardTitle>All Transactions</CardTitle>
          <CardDescription>
            A complete record of all your account activity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <TransactionHistoryTable transactions={transactions} />
        </CardContent>
      </Card>
    </div>
  )
}
