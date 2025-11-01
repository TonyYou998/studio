'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import type { Transaction } from "@/lib/types"
import { ArrowDownLeft, ArrowUpRight, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useState } from "react"
import { accounts } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"


const transactionIcons = {
  DEPOSIT: <ArrowDownLeft className="h-4 w-4 text-green-500" />,
  WITHDRAWAL: <ArrowUpRight className="h-4 w-4 text-red-500" />,
  TRANSFER_IN: <ArrowDownLeft className="h-4 w-4 text-blue-500" />,
  TRANSFER_OUT: <ArrowUpRight className="h-4 w-4 text-orange-500" />,
}

const transactionText = {
  DEPOSIT: 'Deposit',
  WITHDRAWAL: 'Withdrawal',
  TRANSFER_IN: 'Transfer In',
  TRANSFER_OUT: 'Transfer Out',
}

const statusColors = {
    COMPLETED: 'text-green-500',
    PENDING: 'text-yellow-500',
    FAILED: 'text-red-500',
}


export function TransactionHistoryTable({ transactions }: { transactions: Transaction[] }) {
    const [filter, setFilter] = useState('all');

    const filteredTransactions = transactions.filter(t => filter === 'all' || t.accountId === filter);

  return (
    <div className="w-full">
       <div className="flex items-center py-4">
        <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by account" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Accounts</SelectItem>
                {accounts.map(acc => (
                    <SelectItem key={acc.id} value={acc.id}>{acc.accountName}</SelectItem>
                ))}
            </SelectContent>
        </Select>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[150px]">Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => {
                const isDebit = transaction.amount < 0;
                return (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-medium">
                      {new Date(transaction.date).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="flex items-center gap-2 w-fit">
                          {transactionIcons[transaction.type]}
                          <span>{transactionText[transaction.type]}</span>
                      </Badge>
                    </TableCell>
                    <TableCell>
                        <span className={cn('font-semibold', statusColors[transaction.status])}>
                            {transaction.status}
                        </span>
                    </TableCell>
                    <TableCell className={cn("text-right font-mono", isDebit ? "text-red-600" : "text-green-600")}>
                      {isDebit ? "-" : "+"}
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Math.abs(transaction.amount))}
                    </TableCell>
                    <TableCell>
                        <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">View details</span>
                        </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
