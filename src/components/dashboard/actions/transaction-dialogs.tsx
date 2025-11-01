'use client'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { accounts } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"

type DialogType = 'deposit' | 'withdraw' | 'transfer' | null;

type TransactionDialogsProps = {
  open: DialogType;
  onOpenChange: (open: DialogType) => void;
};

export function TransactionDialogs({ open, onOpenChange }: TransactionDialogsProps) {
  const { toast } = useToast();

  const handleTransaction = (type: string) => {
    toast({
      title: "Transaction Successful",
      description: `Your ${type} has been processed.`,
    });
    onOpenChange(null);
  }

  return (
    <>
      {/* Deposit Dialog */}
      <Dialog open={open === 'deposit'} onOpenChange={(isOpen) => onOpenChange(isOpen ? 'deposit' : null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Deposit Funds</DialogTitle>
            <DialogDescription>
              Add money to one of your accounts.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="deposit-account" className="text-right">
                To Account
              </Label>
              <Select>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select an account" />
                </SelectTrigger>
                <SelectContent>
                  {accounts.map(acc => <SelectItem key={acc.id} value={acc.id}>{acc.accountName} ({acc.accountNumber.slice(-4)})</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="deposit-amount" className="text-right">
                Amount
              </Label>
              <Input id="deposit-amount" type="number" placeholder="$0.00" className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => handleTransaction('deposit')}>Confirm Deposit</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Withdraw Dialog */}
      <Dialog open={open === 'withdraw'} onOpenChange={(isOpen) => onOpenChange(isOpen ? 'withdraw' : null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Withdraw Funds</DialogTitle>
            <DialogDescription>
              Take money from one of your accounts.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="withdraw-account" className="text-right">
                From Account
              </Label>
              <Select>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select an account" />
                </SelectTrigger>
                <SelectContent>
                  {accounts.map(acc => <SelectItem key={acc.id} value={acc.id}>{acc.accountName} ({acc.accountNumber.slice(-4)})</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="withdraw-amount" className="text-right">
                Amount
              </Label>
              <Input id="withdraw-amount" type="number" placeholder="$0.00" className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => handleTransaction('withdrawal')} variant="destructive">Confirm Withdrawal</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Transfer Dialog */}
      <Dialog open={open === 'transfer'} onOpenChange={(isOpen) => onOpenChange(isOpen ? 'transfer' : null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Transfer Funds</DialogTitle>
            <DialogDescription>
              Move money between accounts.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="transfer-from" className="text-right">
                From
              </Label>
              <Select>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select an account" />
                </SelectTrigger>
                <SelectContent>
                  {accounts.map(acc => <SelectItem key={acc.id} value={acc.id}>{acc.accountName} ({acc.accountNumber.slice(-4)})</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="transfer-to" className="text-right">
                To
              </Label>
              <Input id="transfer-to" placeholder="Recipient account number" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="transfer-amount" className="text-right">
                Amount
              </Label>
              <Input id="transfer-amount" type="number" placeholder="$0.00" className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => handleTransaction('transfer')}>Send Transfer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
