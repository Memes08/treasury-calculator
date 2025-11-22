import {
  type User,
  type InsertUser,
  type Account,
  type InsertAccount,
  type Transaction,
  type InsertTransaction,
  type InterestRate,
  type InsertInterestRate,
  type DailyInterestLog,
  type MonthlyInterestSummary,
  type AccountWithUser,
  type ReportData,
  type DailyInterestStats,
} from "@shared/schema";
import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getAccount(id: string): Promise<Account | undefined>;
  getAccountByUserId(userId: string): Promise<Account | undefined>;
  getAccountByNumber(accountNumber: string): Promise<Account | undefined>;
  getAllAccounts(): Promise<Account[]>;
  getAllAccountsWithUsers(): Promise<AccountWithUser[]>;
  createAccount(account: InsertAccount): Promise<Account>;
  updateAccount(id: string, updates: Partial<Account>): Promise<Account | undefined>;
  deleteAccount(id: string): Promise<boolean>;

  getTransactionsByAccountId(accountId: string): Promise<Transaction[]>;
  getRecentTransactions(limit?: number): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;

  getInterestRates(): Promise<InterestRate[]>;
  getActiveInterestRateByType(accountType: string): Promise<InterestRate | undefined>;
  createInterestRate(rate: InsertInterestRate): Promise<InterestRate>;
  updateInterestRate(id: string, updates: Partial<InterestRate>): Promise<InterestRate | undefined>;
  deleteInterestRate(id: string): Promise<boolean>;

  getDailyInterestLogs(accountId?: string): Promise<DailyInterestLog[]>;
  createDailyInterestLog(log: Omit<DailyInterestLog, "id" | "createdAt">): Promise<DailyInterestLog>;

  getMonthlyInterestSummaries(accountId?: string): Promise<MonthlyInterestSummary[]>;
  createMonthlyInterestSummary(summary: Omit<MonthlyInterestSummary, "id" | "createdAt">): Promise<MonthlyInterestSummary>;

  getAdminStats(): Promise<{
    totalAccounts: number;
    totalBalance: string;
    activeUsers: number;
    monthlyInterest: string;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private accounts: Map<string, Account>;
  private transactions: Map<string, Transaction>;
  private interestRates: Map<string, InterestRate>;
  private dailyInterestLogs: Map<string, DailyInterestLog>;
  private monthlyInterestSummaries: Map<string, MonthlyInterestSummary>;

  constructor() {
    this.users = new Map();
    this.accounts = new Map();
    this.transactions = new Map();
    this.interestRates = new Map();
    this.dailyInterestLogs = new Map();
    this.monthlyInterestSummaries = new Map();

    this.seedData();
  }

  private async seedData() {
    const adminId = randomUUID();
    const user1Id = randomUUID();
    const user2Id = randomUUID();
    const user3Id = randomUUID();
    const user4Id = randomUUID();

    const hashedPassword = await bcrypt.hash("password123", 10);
    const hashedAdminPassword = await bcrypt.hash("admin123", 10);

    const users = [
      {
        id: adminId,
        username: "admin",
        password: hashedAdminPassword,
        email: "admin@treasury.com",
        fullName: "Admin User",
        role: "admin",
        createdAt: new Date(),
      },
      {
        id: user1Id,
        username: "user1",
        password: hashedPassword,
        email: "john.doe@example.com",
        fullName: "John Doe",
        role: "user",
        createdAt: new Date(),
      },
      {
        id: user2Id,
        username: "user2",
        password: hashedPassword,
        email: "jane.smith@example.com",
        fullName: "Jane Smith",
        role: "user",
        createdAt: new Date(),
      },
      {
        id: user3Id,
        username: "user3",
        password: hashedPassword,
        email: "bob.johnson@example.com",
        fullName: "Bob Johnson",
        role: "user",
        createdAt: new Date(),
      },
      {
        id: user4Id,
        username: "user4",
        password: hashedPassword,
        email: "alice.williams@example.com",
        fullName: "Alice Williams",
        role: "user",
        createdAt: new Date(),
      },
    ];

    users.forEach(user => this.users.set(user.id, user));

    const accounts = [
      {
        id: randomUUID(),
        userId: adminId,
        accountNumber: "ACC000001",
        accountType: "savings",
        balance: "150000.00",
        currency: "USD",
        status: "active",
        openedDate: "2022-01-01",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        userId: user1Id,
        accountNumber: "ACC001001",
        accountType: "savings",
        balance: "25000.00",
        currency: "USD",
        status: "active",
        openedDate: "2023-01-15",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        userId: user2Id,
        accountNumber: "ACC001002",
        accountType: "current",
        balance: "15000.00",
        currency: "USD",
        status: "active",
        openedDate: "2023-03-20",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        userId: user3Id,
        accountNumber: "ACC001003",
        accountType: "savings",
        balance: "50000.00",
        currency: "USD",
        status: "active",
        openedDate: "2023-06-10",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        userId: user4Id,
        accountNumber: "ACC001004",
        accountType: "fixed",
        balance: "100000.00",
        currency: "USD",
        status: "active",
        openedDate: "2023-09-01",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        userId: user1Id,
        accountNumber: "ACC001005",
        accountType: "current",
        balance: "8500.00",
        currency: "USD",
        status: "active",
        openedDate: "2024-01-05",
        createdAt: new Date(),
      },
    ];

    accounts.forEach(account => this.accounts.set(account.id, account));

    const accountIds = Array.from(this.accounts.keys());
    const now = new Date();
    
    for (let i = 0; i < 50; i++) {
      const accountId = accountIds[Math.floor(Math.random() * accountIds.length)];
      const type = Math.random() > 0.5 ? "credit" : "debit";
      const amount = (Math.random() * 1000 + 100).toFixed(2);
      const descriptions = [
        "Interest Credit",
        "Salary Deposit",
        "ATM Withdrawal",
        "Online Transfer",
        "Bill Payment",
        "Dividend Credit",
        "Monthly Interest",
        "Wire Transfer",
      ];

      const transaction = {
        id: randomUUID(),
        accountId,
        type,
        amount,
        description: descriptions[Math.floor(Math.random() * descriptions.length)],
        status: "completed",
        date: new Date(now.getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        createdAt: new Date(),
      };
      this.transactions.set(transaction.id, transaction);
    }

    const interestRates = [
      {
        id: randomUUID(),
        accountType: "savings",
        ratePercentage: "3.50",
        effectiveFrom: "2024-01-01",
        effectiveTo: null,
        isActive: 1,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        accountType: "current",
        ratePercentage: "1.25",
        effectiveFrom: "2024-01-01",
        effectiveTo: null,
        isActive: 1,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        accountType: "fixed",
        ratePercentage: "5.00",
        effectiveFrom: "2024-01-01",
        effectiveTo: null,
        isActive: 1,
        createdAt: new Date(),
      },
    ];

    interestRates.forEach(rate => this.interestRates.set(rate.id, rate));

    for (let i = 0; i < 30; i++) {
      const accountId = accountIds[Math.floor(Math.random() * accountIds.length)];
      const account = this.accounts.get(accountId)!;
      const rate = parseFloat(
        interestRates.find(r => r.accountType === account.accountType)?.ratePercentage || "3.50"
      );
      const balance = parseFloat(account.balance);
      const dailyInterest = (balance * rate / 100 / 365);

      const log = {
        id: randomUUID(),
        accountId,
        date: new Date(now.getTime() - i * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        openingBalance: balance.toFixed(2),
        interestRate: rate.toFixed(2),
        interestEarned: dailyInterest.toFixed(2),
        closingBalance: (balance + dailyInterest).toFixed(2),
        createdAt: new Date(),
      };
      this.dailyInterestLogs.set(log.id, log);
    }

    accountIds.forEach(accountId => {
      const totalInterest = 375.50;
      const taxRate = 0.10;
      const taxDeducted = totalInterest * taxRate;
      const netCredited = totalInterest - taxDeducted;

      const summary = {
        id: randomUUID(),
        accountId,
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
        totalInterestEarned: totalInterest.toFixed(2),
        taxDeducted: taxDeducted.toFixed(2),
        netInterestCredited: netCredited.toFixed(2),
        creditedDate: new Date(),
        createdAt: new Date(),
      };
      this.monthlyInterestSummaries.set(summary.id, summary);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const hashedPassword = await bcrypt.hash(insertUser.password, 10);
    const user: User = {
      ...insertUser,
      id,
      password: hashedPassword,
      role: insertUser.role || "user",
      createdAt: new Date(),
    };
    this.users.set(id, user);

    const accountNumber = `ACC${String(this.accounts.size + 1).padStart(6, "0")}`;
    const account: Account = {
      id: randomUUID(),
      userId: id,
      accountNumber,
      accountType: "savings",
      balance: "0.00",
      currency: "USD",
      status: "active",
      openedDate: new Date().toISOString().split("T")[0],
      createdAt: new Date(),
    };
    this.accounts.set(account.id, account);

    return user;
  }

  async getAccount(id: string): Promise<Account | undefined> {
    return this.accounts.get(id);
  }

  async getAccountByUserId(userId: string): Promise<Account | undefined> {
    return Array.from(this.accounts.values()).find(acc => acc.userId === userId);
  }

  async getAccountByNumber(accountNumber: string): Promise<Account | undefined> {
    return Array.from(this.accounts.values()).find(acc => acc.accountNumber === accountNumber);
  }

  async getAllAccounts(): Promise<Account[]> {
    return Array.from(this.accounts.values());
  }

  async getAllAccountsWithUsers(): Promise<AccountWithUser[]> {
    return Array.from(this.accounts.values()).map(account => {
      const user = this.users.get(account.userId);
      return {
        ...account,
        user: {
          username: user?.username || "",
          fullName: user?.fullName || "",
          email: user?.email || "",
        },
      };
    });
  }

  async createAccount(insertAccount: InsertAccount): Promise<Account> {
    const id = randomUUID();
    const account: Account = {
      ...insertAccount,
      id,
      balance: "0.00",
      currency: "USD",
      status: "active",
      createdAt: new Date(),
    };
    this.accounts.set(id, account);
    return account;
  }

  async updateAccount(id: string, updates: Partial<Account>): Promise<Account | undefined> {
    const account = this.accounts.get(id);
    if (!account) return undefined;

    const updated = { ...account, ...updates };
    this.accounts.set(id, updated);
    return updated;
  }

  async deleteAccount(id: string): Promise<boolean> {
    return this.accounts.delete(id);
  }

  async getTransactionsByAccountId(accountId: string): Promise<Transaction[]> {
    return Array.from(this.transactions.values())
      .filter(txn => txn.accountId === accountId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  async getRecentTransactions(limit = 10): Promise<Transaction[]> {
    return Array.from(this.transactions.values())
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, limit);
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = {
      ...insertTransaction,
      id,
      date: new Date(),
      status: "completed",
      createdAt: new Date(),
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  async getInterestRates(): Promise<InterestRate[]> {
    return Array.from(this.interestRates.values())
      .sort((a, b) => new Date(b.effectiveFrom).getTime() - new Date(a.effectiveFrom).getTime());
  }

  async getActiveInterestRateByType(accountType: string): Promise<InterestRate | undefined> {
    return Array.from(this.interestRates.values()).find(
      rate => rate.accountType === accountType && rate.isActive === 1
    );
  }

  async createInterestRate(insertRate: InsertInterestRate): Promise<InterestRate> {
    const id = randomUUID();
    const rate: InterestRate = {
      ...insertRate,
      id,
      effectiveTo: null,
      isActive: 1,
      createdAt: new Date(),
    };
    this.interestRates.set(id, rate);
    return rate;
  }

  async updateInterestRate(id: string, updates: Partial<InterestRate>): Promise<InterestRate | undefined> {
    const rate = this.interestRates.get(id);
    if (!rate) return undefined;

    const updated = { ...rate, ...updates };
    this.interestRates.set(id, updated);
    return updated;
  }

  async deleteInterestRate(id: string): Promise<boolean> {
    return this.interestRates.delete(id);
  }

  async getDailyInterestLogs(accountId?: string): Promise<DailyInterestLog[]> {
    let logs = Array.from(this.dailyInterestLogs.values());
    if (accountId) {
      logs = logs.filter(log => log.accountId === accountId);
    }
    return logs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  async createDailyInterestLog(logData: Omit<DailyInterestLog, "id" | "createdAt">): Promise<DailyInterestLog> {
    const id = randomUUID();
    const log: DailyInterestLog = {
      ...logData,
      id,
      createdAt: new Date(),
    };
    this.dailyInterestLogs.set(id, log);
    return log;
  }

  async getMonthlyInterestSummaries(accountId?: string): Promise<MonthlyInterestSummary[]> {
    let summaries = Array.from(this.monthlyInterestSummaries.values());
    if (accountId) {
      summaries = summaries.filter(s => s.accountId === accountId);
    }
    return summaries.sort((a, b) => b.year - a.year || b.month - a.month);
  }

  async createMonthlyInterestSummary(summaryData: Omit<MonthlyInterestSummary, "id" | "createdAt">): Promise<MonthlyInterestSummary> {
    const id = randomUUID();
    const summary: MonthlyInterestSummary = {
      ...summaryData,
      id,
      createdAt: new Date(),
    };
    this.monthlyInterestSummaries.set(id, summary);
    return summary;
  }

  async getAdminStats() {
    const accounts = Array.from(this.accounts.values());
    const users = Array.from(this.users.values()).filter(u => u.role !== "admin");
    const summaries = Array.from(this.monthlyInterestSummaries.values());

    const totalBalance = accounts.reduce((sum, acc) => sum + parseFloat(acc.balance), 0);
    const monthlyInterest = summaries.reduce((sum, s) => sum + parseFloat(s.totalInterestEarned), 0);

    return {
      totalAccounts: accounts.length,
      totalBalance: totalBalance.toFixed(2),
      activeUsers: users.length,
      monthlyInterest: (monthlyInterest / summaries.length || 0).toFixed(2),
    };
  }
}

import { DbStorage } from "./db-storage";

export const storage = new DbStorage();
