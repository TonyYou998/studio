
import type { Account, Transaction, User } from './types';

export const adminUser: User = {
    id: 'user_admin',
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin',
    avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    role: 'admin',
};

export const regularUser: User = {
    id: 'user_1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    avatarUrl: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    role: 'user',
};

export const tellerUser: User = {
    id: 'user_teller',
    firstName: 'Teller',
    lastName: 'User',
    email: 'teller',
    avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026705e',
    role: 'teller',
};

export const managerUser: User = {
    id: 'user_manager',
    firstName: 'Manager',
    lastName: 'User',
    email: 'manager',
    avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026706f',
    role: 'manager',
};

export const accounts: Account[] = [
  {
    id: 'acc_1',
    accountNumber: '**** **** **** 1234',
    accountName: 'Main Checking',
    balance: 4850.75,
    currency: 'USD',
    type: 'Checking',
    status: 'ACTIVE',
  },
  {
    id: 'acc_2',
    accountNumber: '**** **** **** 5678',
    accountName: 'High-Yield Savings',
    balance: 15300.0,
    currency: 'USD',
    type: 'Savings',
    status: 'ACTIVE',
  },
  {
    id: 'acc_3',
    accountNumber: '**** **** **** 9012',
    accountName: 'Vacation Fund',
    balance: 2100.25,
    currency: 'USD',
    type: 'Savings',
    status: 'FROZEN',
  },
];

export const transactions: Transaction[] = [
  {
    id: 'txn_1',
    date: '2024-07-22T10:00:00Z',
    description: 'Salary Deposit',
    amount: 3000.0,
    type: 'DEPOSIT',
    accountId: 'acc_1',
    status: 'COMPLETED',
  },
  {
    id: 'txn_2',
    date: '2024-07-21T14:30:00Z',
    description: 'Grocery Store',
    amount: -125.5,
    type: 'WITHDRAWAL',
    accountId: 'acc_1',
    status: 'COMPLETED',
  },
  {
    id: 'txn_3',
    date: '2024-07-20T09:00:00Z',
    description: 'Transfer to Savings',
    amount: -500.0,
    type: 'TRANSFER_OUT',
    accountId: 'acc_1',
    status: 'PENDING',
  },
  {
    id: 'txn_4',
    date: '2024-07-20T09:00:00Z',
    description: 'Transfer from Checking',
    amount: 500.0,
    type: 'TRANSFER_IN',
    accountId: 'acc_2',
    status: 'COMPLETED',
  },
  {
    id: 'txn_5',
    date: '2024-07-19T18:00:00Z',
    description: 'Restaurant - Dinner',
    amount: -85.0,
    type: 'WITHDRAWAL',
    accountId: 'acc_1',
    status: 'COMPLETED',
  },
  {
    id: 'txn_6',
    date: '2024-07-18T12:00:00Z',
    description: 'ATM Withdrawal',
    amount: -100.0,
    type: 'WITHDRAWAL',
    accountId: 'acc_1',
    status: 'FAILED',
  },
  {
    id: 'txn_7',
    date: '2024-07-15T08:00:00Z',
    description: 'Initial Deposit',
    amount: 15000.0,
    type: 'DEPOSIT',
    accountId: 'acc_2',
    status: 'COMPLETED',
  },
  {
    id: 'txn_8',
    date: '2024-07-10T11:45:00Z',
    description: 'Online Shopping',
    amount: -250.25,
    type: 'WITHDRAWAL',
    accountId: 'acc_3',
    status: 'COMPLETED',
  },
  {
    id: 'txn_9',
    date: '2024-07-05T09:00:00Z',
    description: 'Paycheck Deposit',
    amount: 2350.50,
    type: 'DEPOSIT',
    accountId: 'acc_3',
    status: 'COMPLETED',
  },
  {
    id: 'txn_10',
    date: '2024-07-04T11:45:00Z',
    description: 'Coffee Shop',
    amount: -5.75,
    type: 'WITHDRAWAL',
    accountId: 'acc_1',
    status: 'COMPLETED',
  },
  {
    id: 'txn_11',
    date: '2024-07-03T11:45:00Z',
    description: 'Book Store',
    amount: -25.75,
    type: 'WITHDRAWAL',
    accountId: 'acc_1',
    status: 'COMPLETED',
  }
];
