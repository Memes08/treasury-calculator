import { drizzle } from "drizzle-orm/neon-serverless";
import { Pool, neonConfig } from "@neondatabase/serverless";
import ws from "ws";
import { eq, and, desc, sql as drizzleSql } from "drizzle-orm";
import bcrypt from "bcryptjs";
import {
  users,
  accounts,
  transactions,
  interestRates,
  dailyInterestLogs,
  monthlyInterestSummaries,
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
} from "@shared/schema";
import type { IStorage } from "./storage";

neonConfig.webSocketConstructor = ws;

export class DbStorage implements IStorage {
  private db;
  private pool;
  private seeded = false;

  constructor() {
    this.pool = new Pool({ connectionString: process.env.DATABASE_URL! });
    this.db = drizzle(this.pool);
  }

  private async ensureSeeded() {
    if (this.seeded) return;
    try {
      await this.seedData();
      this.seeded = true;
    } catch (error) {
      // Already seeded or error occurred
      this.seeded = true;
    }
  }

  private async seedData() {
    try {
      const existingUsers = await this.db.select().from(users);
      if (existingUsers.length > 0) {
        console.log("Database already seeded");
        return;
      }
    } catch (error) {
      console.log("Initializing database...");
    }

    console.log("Seeding database...");

    const hashedPassword = await bcrypt.hash("password123", 10);
    const hashedAdminPassword = await bcrypt.hash("admin123", 10);

    const insertedUsers = await this.db.insert(users).values([
      {
        username: "admin",
        password: hashedAdminPassword,
        email: "admin@treasury.com",
        fullName: "Admin User",
        role: "admin",
      },
      {
        username: "user1",
        password: hashedPassword,
        email: "john.doe@example.com",
        fullName: "John Doe",
        role: "user",
      },
      {
        username: "user2",
        password: hashedPassword,
        email: "jane.smith@example.com",
        fullName: "Jane Smith",
        role: "user",
      },
      {
        username: "user3",
        password: hashedPassword,
        email: "bob.johnson@example.com",
        fullName: "Bob Johnson",
        role: "user",
      },
      {
        username: "user4",
        password: hashedPassword,
        email: "alice.williams@example.com",
        fullName: "Alice Williams",
        role: "user",
      },
    ]).returning();

    const [admin, user1, user2, user3, user4] = insertedUsers;

    const insertedAccounts = await this.db.insert(accounts).values([
      {
        userId: admin.id,
        accountNumber: "ACC000001",
        accountType: "savings",
        balance: "150000.00",
        currency: "USD",
        status: "active",
        openedDate: "2022-01-01",
      },
      {
        userId: user1.id,
        accountNumber: "ACC001001",
        accountType: "savings",
        balance: "25000.00",
        currency: "USD",
        status: "active",
        openedDate: "2023-01-15",
      },
      {
        userId: user2.id,
        accountNumber: "ACC001002",
        accountType: "current",
        balance: "15000.00",
        currency: "USD",
        status: "active",
        openedDate: "2023-03-20",
      },
      {
        userId: user3.id,
        accountNumber: "ACC001003",
        accountType: "savings",
        balance: "50000.00",
        currency: "USD",
        status: "active",
        openedDate: "2023-06-10",
      },
      {
        userId: user4.id,
        accountNumber: "ACC001004",
        accountType: "fixed",
        balance: "100000.00",
        currency: "USD",
        status: "active",
        openedDate: "2023-09-01",
      },
    ]).returning();

    const accountIds = insertedAccounts.map(a => a.id);
    const transactionValues: any[] = [];

    for (let i = 0; i < 50; i++) {
      const accountId = accountIds[Math.floor(Math.random() * accountIds.length)];
      const type = Math.random() > 0.5 ? "credit" : "debit";
      const amount = (Math.random() * 5000 + 100).toFixed(2);
      const descriptions = type === "credit"
        ? ["Salary Credit", "Interest Credit", "Transfer Received", "Refund Credit"]
        : ["ATM Withdrawal", "Online Purchase", "Bill Payment", "Transfer Sent", "Service Charge"];

      const now = new Date();
      transactionValues.push({
        accountId,
        type,
        amount,
        description: descriptions[Math.floor(Math.random() * descriptions.length)],
        status: "completed",
        date: new Date(now.getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      });
    }

    await this.db.insert(transactions).values(transactionValues);

    await this.db.insert(interestRates).values([
      {
        accountType: "savings",
        ratePercentage: "3.50",
        effectiveFrom: "2023-01-01",
        effectiveTo: null,
        isActive: 1,
      },
      {
        accountType: "current",
        ratePercentage: "1.25",
        effectiveFrom: "2023-01-01",
        effectiveTo: null,
        isActive: 1,
      },
      {
        accountType: "fixed",
        ratePercentage: "5.00",
        effectiveFrom: "2023-01-01",
        effectiveTo: null,
        isActive: 1,
      },
    ]);

    // Seed daily interest logs for the last 30 days
    const dailyLogsValues: any[] = [];
    for (const account of insertedAccounts) {
      const rate = account.accountType === "savings" ? 3.50 : account.accountType === "current" ? 1.25 : 5.00;
      const balance = parseFloat(account.balance);
      
      for (let i = 0; i < 30; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        
        const dailyInterest = (balance * rate / 100) / 365;
        const variance = (Math.random() - 0.5) * 0.1; // Small random variance
        const interestEarned = (dailyInterest * (1 + variance)).toFixed(2);
        
        dailyLogsValues.push({
          accountId: account.id,
          date: dateStr,
          openingBalance: balance.toFixed(2),
          interestRate: rate.toFixed(2),
          interestEarned,
          closingBalance: (balance + parseFloat(interestEarned)).toFixed(2),
        });
      }
    }

    await this.db.insert(dailyInterestLogs).values(dailyLogsValues);

    // Seed monthly interest summaries for the last 3 months
    const monthlySummariesValues: any[] = [];
    const currentDate = new Date();
    
    for (const account of insertedAccounts) {
      const rate = account.accountType === "savings" ? 3.50 : account.accountType === "current" ? 1.25 : 5.00;
      const balance = parseFloat(account.balance);
      
      for (let i = 0; i < 3; i++) {
        const month = currentDate.getMonth() - i;
        const year = currentDate.getFullYear();
        const adjustedMonth = month < 0 ? 12 + month : month;
        const adjustedYear = month < 0 ? year - 1 : year;
        
        // Calculate monthly interest (30 days average)
        const monthlyInterest = (balance * rate / 100) * (30 / 365);
        const taxRate = 0.10; // 10% tax
        const taxDeducted = monthlyInterest * taxRate;
        const netCredited = monthlyInterest - taxDeducted;
        
        const creditedDate = new Date(adjustedYear, adjustedMonth, 28);
        
        monthlySummariesValues.push({
          accountId: account.id,
          month: adjustedMonth + 1, // 1-indexed
          year: adjustedYear,
          totalInterestEarned: monthlyInterest.toFixed(2),
          taxDeducted: taxDeducted.toFixed(2),
          netInterestCredited: netCredited.toFixed(2),
          creditedDate,
        });
      }
    }

    await this.db.insert(monthlyInterestSummaries).values(monthlySummariesValues);

    console.log("Database seeded successfully");
  }

  async getUser(id: string): Promise<User | undefined> {
    await this.ensureSeeded();
    const result = await this.db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    await this.ensureSeeded();
    const result = await this.db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    await this.ensureSeeded();
    const result = await this.db.select().from(users).where(eq(users.email, email)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    await this.ensureSeeded();
    const result = await this.db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async getAccount(id: string): Promise<Account | undefined> {
    await this.ensureSeeded();
    const result = await this.db.select().from(accounts).where(eq(accounts.id, id)).limit(1);
    return result[0];
  }

  async getAccountByUserId(userId: string): Promise<Account | undefined> {
    await this.ensureSeeded();
    const result = await this.db.select().from(accounts).where(eq(accounts.userId, userId)).limit(1);
    return result[0];
  }

  async getAccountByNumber(accountNumber: string): Promise<Account | undefined> {
    await this.ensureSeeded();
    const result = await this.db.select().from(accounts).where(eq(accounts.accountNumber, accountNumber)).limit(1);
    return result[0];
  }

  async getAllAccounts(): Promise<Account[]> {
    await this.ensureSeeded();
    return await this.db.select().from(accounts).orderBy(desc(accounts.createdAt));
  }

  async getAllAccountsWithUsers(): Promise<AccountWithUser[]> {
    await this.ensureSeeded();
    const result = await this.db
      .select({
        id: accounts.id,
        userId: accounts.userId,
        accountNumber: accounts.accountNumber,
        accountType: accounts.accountType,
        balance: accounts.balance,
        currency: accounts.currency,
        status: accounts.status,
        openedDate: accounts.openedDate,
        createdAt: accounts.createdAt,
        user: {
          username: users.username,
          fullName: users.fullName,
          email: users.email,
        },
      })
      .from(accounts)
      .leftJoin(users, eq(accounts.userId, users.id))
      .orderBy(desc(accounts.createdAt));

    return result as AccountWithUser[];
  }

  async createAccount(insertAccount: InsertAccount): Promise<Account> {
    const result = await this.db.insert(accounts).values({
      ...insertAccount,
      balance: "0.00",
      currency: "USD",
      status: "active",
    }).returning();
    return result[0];
  }

  async updateAccount(id: string, updates: Partial<Account>): Promise<Account | undefined> {
    const result = await this.db.update(accounts).set(updates).where(eq(accounts.id, id)).returning();
    return result[0];
  }

  async deleteAccount(id: string): Promise<boolean> {
    const result = await this.db.delete(accounts).where(eq(accounts.id, id)).returning();
    return result.length > 0;
  }

  async getTransactionsByAccountId(accountId: string): Promise<Transaction[]> {
    return await this.db
      .select()
      .from(transactions)
      .where(eq(transactions.accountId, accountId))
      .orderBy(desc(transactions.date));
  }

  async getRecentTransactions(limit: number = 10): Promise<Transaction[]> {
    return await this.db
      .select()
      .from(transactions)
      .orderBy(desc(transactions.date))
      .limit(limit);
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const result = await this.db.insert(transactions).values({
      ...insertTransaction,
      date: new Date(),
      status: "completed",
    }).returning();
    return result[0];
  }

  async getInterestRates(): Promise<InterestRate[]> {
    return await this.db
      .select()
      .from(interestRates)
      .orderBy(desc(interestRates.effectiveFrom));
  }

  async getActiveInterestRateByType(accountType: string): Promise<InterestRate | undefined> {
    const result = await this.db
      .select()
      .from(interestRates)
      .where(and(eq(interestRates.accountType, accountType), eq(interestRates.isActive, 1)))
      .limit(1);
    return result[0];
  }

  async createInterestRate(insertRate: InsertInterestRate): Promise<InterestRate> {
    const result = await this.db.insert(interestRates).values({
      ...insertRate,
      effectiveTo: null,
      isActive: 1,
    }).returning();
    return result[0];
  }

  async updateInterestRate(id: string, updates: Partial<InterestRate>): Promise<InterestRate | undefined> {
    const result = await this.db.update(interestRates).set(updates).where(eq(interestRates.id, id)).returning();
    return result[0];
  }

  async deleteInterestRate(id: string): Promise<boolean> {
    const result = await this.db.delete(interestRates).where(eq(interestRates.id, id)).returning();
    return result.length > 0;
  }

  async getDailyInterestLogs(accountId?: string): Promise<DailyInterestLog[]> {
    if (accountId) {
      return await this.db
        .select()
        .from(dailyInterestLogs)
        .where(eq(dailyInterestLogs.accountId, accountId))
        .orderBy(desc(dailyInterestLogs.date));
    }
    return await this.db
      .select()
      .from(dailyInterestLogs)
      .orderBy(desc(dailyInterestLogs.date));
  }

  async createDailyInterestLog(log: Omit<DailyInterestLog, "id" | "createdAt">): Promise<DailyInterestLog> {
    const result = await this.db.insert(dailyInterestLogs).values(log).returning();
    return result[0];
  }

  async getMonthlyInterestSummaries(accountId?: string): Promise<MonthlyInterestSummary[]> {
    if (accountId) {
      return await this.db
        .select()
        .from(monthlyInterestSummaries)
        .where(eq(monthlyInterestSummaries.accountId, accountId))
        .orderBy(desc(monthlyInterestSummaries.year), desc(monthlyInterestSummaries.month));
    }
    return await this.db
      .select()
      .from(monthlyInterestSummaries)
      .orderBy(desc(monthlyInterestSummaries.year), desc(monthlyInterestSummaries.month));
  }

  async createMonthlyInterestSummary(summary: Omit<MonthlyInterestSummary, "id" | "createdAt">): Promise<MonthlyInterestSummary> {
    const result = await this.db.insert(monthlyInterestSummaries).values(summary).returning();
    return result[0];
  }

  async getAdminStats(): Promise<{
    totalAccounts: number;
    totalBalance: string;
    activeUsers: number;
    monthlyInterest: string;
  }> {
    const allAccounts = await this.db.select().from(accounts);
    const allUsers = await this.db.select().from(users);
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear();

    const monthlySummaries = await this.db
      .select()
      .from(monthlyInterestSummaries)
      .where(
        and(
          eq(monthlyInterestSummaries.month, currentMonth),
          eq(monthlyInterestSummaries.year, currentYear)
        )
      );

    const totalBalance = allAccounts.reduce((sum, acc) => sum + parseFloat(acc.balance), 0);
    const monthlyInterest = monthlySummaries.reduce(
      (sum, summary) => sum + parseFloat(summary.totalInterestEarned),
      0
    );

    return {
      totalAccounts: allAccounts.length,
      totalBalance: totalBalance.toFixed(2),
      activeUsers: allUsers.length,
      monthlyInterest: monthlyInterest.toFixed(2),
    };
  }
}
