import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { TransactionHistoryTable } from "@/components/dashboard/transaction-history-table"
import { transactions } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { FileDown } from "lucide-react"

export default function HistoryPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold font-headline tracking-tight">Transaction History</h1>
        <Button>
          <FileDown className="mr-2 h-4 w-4" />
          Export as PDF
        </Button>
      </div>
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
