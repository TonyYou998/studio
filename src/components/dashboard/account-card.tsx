import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Account } from "@/lib/types"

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
            <Badge variant={account.type === 'Checking' ? 'default' : 'secondary'}>{account.type}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-primary">
            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(account.balance)}
        </div>
        <p className="text-xs text-muted-foreground">Current Balance</p>
      </CardContent>
    </Card>
  )
}
