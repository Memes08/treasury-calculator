import { sql } from "drizzle-orm";
import { pgTable, text, varchar, numeric, timestamp, integer, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  fullName: text("full_name").notNull(),
  role: text("role").notNull().default("user"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const accounts = pgTable("accounts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  accountNumber: text("account_number").notNull().unique(),
  accountType: text("account_type").notNull(),
  balance: numeric("balance", { precision: 15, scale: 2 }).notNull().default("0"),
  currency: text("currency").notNull().default("USD"),
  status: text("status").notNull().default("active"),
  openedDate: date("opened_date").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  accountId: varchar("account_id").notNull(),
  type: text("type").notNull(),
  amount: numeric("amount", { precision: 15, scale: 2 }).notNull(),
  description: text("description").notNull(),
  status: text("status").notNull().default("completed"),
  date: timestamp("date").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const interestRates = pgTable("interest_rates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  accountType: text("account_type").notNull(),
  ratePercentage: numeric("rate_percentage", { precision: 5, scale: 2 }).notNull(),
  effectiveFrom: date("effective_from").notNull(),
  effectiveTo: date("effective_to"),
  isActive: integer("is_active").notNull().default(1),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const dailyInterestLogs = pgTable("daily_interest_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  accountId: varchar("account_id").notNull(),
  date: date("date").notNull(),
  openingBalance: numeric("opening_balance", { precision: 15, scale: 2 }).notNull(),
  interestRate: numeric("interest_rate", { precision: 5, scale: 2 }).notNull(),
  interestEarned: numeric("interest_earned", { precision: 15, scale: 2 }).notNull(),
  closingBalance: numeric("closing_balance", { precision: 15, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const monthlyInterestSummaries = pgTable("monthly_interest_summaries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  accountId: varchar("account_id").notNull(),
  month: integer("month").notNull(),
  year: integer("year").notNull(),
  totalInterestEarned: numeric("total_interest_earned", { precision: 15, scale: 2 }).notNull(),
  taxDeducted: numeric("tax_deducted", { precision: 15, scale: 2 }).notNull(),
  netInterestCredited: numeric("net_interest_credited", { precision: 15, scale: 2 }).notNull(),
  creditedDate: timestamp("credited_date").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  email: z.string().email("Invalid email address"),
  fullName: z.string().min(1, "Full name is required"),
});

export const insertAccountSchema = createInsertSchema(accounts).omit({
  id: true,
  createdAt: true,
  balance: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  createdAt: true,
  status: true,
});

export const insertInterestRateSchema = createInsertSchema(interestRates).omit({
  id: true,
  createdAt: true,
  isActive: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type LoginRequest = z.infer<typeof loginSchema>;
export type RegisterRequest = z.infer<typeof registerSchema>;

export type InsertAccount = z.infer<typeof insertAccountSchema>;
export type Account = typeof accounts.$inferSelect;

export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Transaction = typeof transactions.$inferSelect;

export type InsertInterestRate = z.infer<typeof insertInterestRateSchema>;
export type InterestRate = typeof interestRates.$inferSelect;

export type DailyInterestLog = typeof dailyInterestLogs.$inferSelect;
export type MonthlyInterestSummary = typeof monthlyInterestSummaries.$inferSelect;

export type AuthResponse = {
  user: {
    id: string;
    username: string;
    email: string;
    fullName: string;
    role: string;
  };
  token: string;
};

export type AccountWithUser = Account & {
  user: {
    username: string;
    fullName: string;
    email: string;
  };
};

export type TransactionWithAccount = Transaction & {
  account: {
    accountNumber: string;
  };
};

export type ReportData = {
  accountId: string;
  accountNumber: string;
  userName: string;
  totalInterest: string;
  taxDeducted: string;
  netCredited: string;
  transactionCount: number;
};

export type DailyInterestStats = {
  totalAccounts: number;
  totalInterestCalculated: string;
  averageInterestPerAccount: string;
  date: string;
};
