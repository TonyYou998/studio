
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
    balance: 112500000,
    currency: 'VND',
    type: 'Checking',
    status: 'ACTIVE',
  },
  {
    id: 'acc_2',
    accountNumber: '**** **** **** 5678',
    accountName: 'High-Yield Savings',
    balance: 355600000,
    currency: 'VND',
    type: 'Savings',
    status: 'ACTIVE',
  },
  {
    id: 'acc_3',
    accountNumber: '**** **** **** 9012',
    accountName: 'Vacation Fund',
    balance: 48500000,
    currency: 'VND',
    type: 'Savings',
    status: 'FROZEN',
  },
];

export const transactions: Transaction[] = [
  {
    id: 'txn_1',
    date: '2024-07-22T10:00:00Z',
    description: 'Salary Deposit',
    amount: 70000000,
    type: 'DEPOSIT',
    accountId: 'acc_1',
    status: 'COMPLETED',
  },
  {
    id: 'txn_2',
    date: '2024-07-21T14:30:00Z',
    description: 'Grocery Store',
    amount: -2900000,
    type: 'WITHDRAWAL',
    accountId: 'acc_1',
    status: 'COMPLETED',
  },
  {
    id: 'txn_3',
    date: '2024-07-20T09:00:00Z',
    description: 'Transfer to Savings',
    amount: -11500000,
    type: 'TRANSFER_OUT',
    accountId: 'acc_1',
    status: 'PENDING',
  },
  {
    id: 'txn_4',
    date: '2024-07-20T09:00:00Z',
    description: 'Transfer from Checking',
    amount: 11500000,
    type: 'TRANSFER_IN',
    accountId: 'acc_2',
    status: 'COMPLETED',
  },
  {
    id: 'txn_5',
    date: '2024-07-19T18:00:00Z',
    description: 'Restaurant - Dinner',
    amount: -1950000,
    type: 'WITHDRAWAL',
    accountId: 'acc_1',
    status: 'COMPLETED',
  },
  {
    id: 'txn_6',
    date: '2024-07-18T12:00:00Z',
    description: 'ATM Withdrawal',
    amount: -2300000,
    type: 'WITHDRAWAL',
    accountId: 'acc_1',
    status: 'FAILED',
  },
  {
    id: 'txn_7',
    date: '2024-07-15T08:00:00Z',
    description: 'Initial Deposit',
    amount: 350000000,
    type: 'DEPOSIT',
    accountId: 'acc_2',
    status: 'COMPLETED',
  },
  {
    id: 'txn_8',
    date: '2024-07-10T11:45:00Z',
    description: 'Online Shopping',
    amount: -5800000,
    type: 'WITHDRAWAL',
    accountId: 'acc_3',
    status: 'COMPLETED',
  },
  {
    id: 'txn_9',
    date: '2024-07-05T09:00:00Z',
    description: 'Paycheck Deposit',
    amount: 54000000,
    type: 'DEPOSIT',
    accountId: 'acc_3',
    status: 'COMPLETED',
  },
  {
    id: 'txn_10',
    date: '2024-07-04T11:45:00Z',
    description: 'Coffee Shop',
    amount: -130000,
    type: 'WITHDRAWAL',
    accountId: 'acc_1',
    status: 'COMPLETED',
  },
  {
    id: 'txn_11',
    date: '2024-07-03T11:45:00Z',
    description: 'Book Store',
    amount: -590000,
    type: 'WITHDRAWAL',
    accountId: 'acc_1',
    status: 'COMPLETED',
  },
  {
    id: 'txn_12',
    date: '2024-07-23T10:00:00Z',
    description: 'Real Estate Investment',
    amount: 150000000,
    type: 'TRANSFER_OUT',
    accountId: 'acc_2',
    status: 'PENDING',
  }
];

export const balanceHistory = [
    { date: '2024-06-25', balance: 25000 },
    { date: '2024-06-28', balance: 26000 },
    { date: '2024-07-01', balance: 25500 },
    { date: '2024-07-04', balance: 27000 },
    { date: '2024-07-07', balance: 26500 },
    { date: '2024-07-10', balance: 28000 },
    { date: '2024-07-13', balance: 20000 },
    { date: '2024-07-16', balance: 19800 },
    { date: '2024-07-19', balance: 21000 },
    { date: '2024-07-22', balance: 20500 },
    { date: '2024-07-25', balance: 22250 },
];


export const managerTellers = [
    { id: 'teller_1', name: 'Alice', transactionsProcessed: 125, performance: 'Excellent' },
    { id: 'teller_2', name: 'Bob', transactionsProcessed: 98, performance: 'Good' },
    { id: 'teller_3', name: 'Charlie', transactionsProcessed: 150, performance: 'Excellent' }
];

export const managerCustomers = [
    { id: 'vip_1', name: 'VIP Customer 1', email: 'vip1@example.com', type: 'VIP' },
    { id: 'susp_1', name: 'Suspicious Customer 1', email: 'susp1@example.com', type: 'Suspicious' }
];

export const transactionSummaryData = [
    { date: 'Mon', transactions: 15 },
    { date: 'Tue', transactions: 22 },
    { date: 'Wed', transactions: 18 },
    { date: 'Thu', transactions: 25 },
    { date: 'Fri', transactions: 30 },
    { date: 'Sat', transactions: 12 },
    { date: 'Sun', transactions: 8 },
];

export const branchActivityLogs = [
    { id: 'log_1', date: '2024-07-23T10:02:00Z', user: 'Manager User', action: 'Approved transaction txn_12' },
    { id: 'log_2', date: '2024-07-23T09:30:00Z', user: 'Teller User', action: 'Created new customer account' },
    { id: 'log_3', date: '2024-07-22T15:00:00Z', user: 'Admin User', action: 'Updated system configuration' }
];
