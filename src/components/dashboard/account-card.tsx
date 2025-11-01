import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Account } from "@/lib/types"
import { cn } from "@/lib/utils"

type AccountCardProps = {
  account: Account;
}

export function AccountCard({ account }: AccountCardProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="font-headline">{account.accountName}</CardTitle>
                <CardDescription>{account.accountNumber}</CardDescription>
            </div>
            <div className="flex flex-col items-end gap-2">
                <Badge variant={account.type === 'Checking' ? 'default' : 'secondary'}>{account.type}</Badge>
                <Badge variant={account.status === 'ACTIVE' ? 'outline' : 'destructive'} className={cn(account.status === 'ACTIVE' && 'border-green-500 text-green-500')}>
                    {account.status}
                </Badge>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-primary">
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(account.balance)}
        </div>
        <p className="text-xs text-muted-foreground">Available Balance</p>
      </CardContent>
    </Card>
  )
}
