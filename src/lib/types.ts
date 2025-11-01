export type Account = {
  id: string;
  accountNumber: string;
  accountName: string;
  balance: number;
  currency: 'VND';
  type: 'Checking' | 'Savings';
  status: 'ACTIVE' | 'FROZEN';
};

export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER_IN' | 'TRANSFER_OUT';
  accountId: string;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
};

export type User = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    avatarUrl: string;
    role: 'user' | 'admin' | 'teller' | 'manager';
};
