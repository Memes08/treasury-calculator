import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import {
  loginSchema,
  registerSchema,
  insertAccountSchema,
  insertTransactionSchema,
  insertInterestRateSchema,
  type AuthResponse,
  type ReportData,
} from "@shared/schema";

const JWT_SECRET = process.env.SESSION_SECRET || "treasury-calculator-secret-key-change-in-production";

interface AuthRequest extends Request {
  user?: {
    id: string;
    username: string;
    role: string;
  };
}

const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Access token required" });
  }

  jwt.verify(token, JWT_SECRET, (err: any, decoded: any) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }
    req.user = decoded;
    next();
  });
};

const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }
  next();
};

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/auth/login", async (req: Request, res: Response) => {
    try {
      const { username, password } = loginSchema.parse(req.body);

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign(
        { id: user.id, username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      const response: AuthResponse = {
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          fullName: user.fullName,
          role: user.role,
        },
        token,
      };

      res.json(response);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      console.error("Login error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/register", async (req: Request, res: Response) => {
    try {
      const userData = registerSchema.parse(req.body);

      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      const existingEmail = await storage.getUserByEmail(userData.email);
      if (existingEmail) {
        return res.status(400).json({ message: "Email already exists" });
      }

      const user = await storage.createUser({
        ...userData,
        role: "user",
      });

      const token = jwt.sign(
        { id: user.id, username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      const response: AuthResponse = {
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          fullName: user.fullName,
          role: user.role,
        },
        token,
      };

      res.json(response);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      console.error("Registration error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/accounts", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      if (req.user?.role === "admin") {
        const accounts = await storage.getAllAccountsWithUsers();
        res.json(accounts);
      } else {
        const account = await storage.getAccountByUserId(req.user!.id);
        res.json(account ? [account] : []);
      }
    } catch (error) {
      console.error("Get accounts error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/accounts/current", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      const account = await storage.getAccountByUserId(req.user!.id);
      if (!account) {
        return res.status(404).json({ message: "Account not found" });
      }
      res.json(account);
    } catch (error) {
      console.error("Get current account error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/accounts/:id", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      const account = await storage.getAccount(req.params.id);
      if (!account) {
        return res.status(404).json({ message: "Account not found" });
      }

      if (req.user?.role !== "admin" && account.userId !== req.user?.id) {
        return res.status(403).json({ message: "Access denied" });
      }

      res.json(account);
    } catch (error) {
      console.error("Get account error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/accounts", authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
      const accountData = insertAccountSchema.parse(req.body);
      const account = await storage.createAccount(accountData);
      res.status(201).json(account);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      console.error("Create account error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/accounts/:id/transactions", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      const account = await storage.getAccount(req.params.id);
      if (!account) {
        return res.status(404).json({ message: "Account not found" });
      }

      if (req.user?.role !== "admin" && account.userId !== req.user?.id) {
        return res.status(403).json({ message: "Access denied" });
      }

      const transactions = await storage.getTransactionsByAccountId(req.params.id);
      res.json(transactions);
    } catch (error) {
      console.error("Get transactions error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/transactions/recent", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      if (req.user?.role === "admin") {
        const transactions = await storage.getRecentTransactions(10);
        res.json(transactions);
      } else {
        const account = await storage.getAccountByUserId(req.user!.id);
        if (!account) {
          return res.json([]);
        }
        const transactions = await storage.getTransactionsByAccountId(account.id);
        res.json(transactions.slice(0, 10));
      }
    } catch (error) {
      console.error("Get recent transactions error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/interest/daily", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      // Admin sees all logs, users see only their own
      if (req.user!.role === "admin") {
        const logs = await storage.getDailyInterestLogs();
        return res.json(logs);
      }
      
      const account = await storage.getAccountByUserId(req.user!.id);
      if (!account) {
        return res.json([]);
      }

      const logs = await storage.getDailyInterestLogs(account.id);
      res.json(logs);
    } catch (error) {
      console.error("Get daily interest error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/interest/daily-calc", authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
      const accounts = await storage.getAllAccounts();
      const today = new Date().toISOString().split("T")[0];
      let totalCalculated = 0;

      for (const account of accounts) {
        const rate = await storage.getActiveInterestRateByType(account.accountType);
        if (!rate) continue;

        const balance = parseFloat(account.balance);
        const ratePercentage = parseFloat(rate.ratePercentage);
        const dailyInterest = (balance * ratePercentage / 100 / 365);

        await storage.createDailyInterestLog({
          accountId: account.id,
          date: today,
          openingBalance: balance.toFixed(2),
          interestRate: ratePercentage.toFixed(2),
          interestEarned: dailyInterest.toFixed(2),
          closingBalance: (balance + dailyInterest).toFixed(2),
        });

        totalCalculated += dailyInterest;
      }

      res.json({
        message: "Daily interest calculated successfully",
        accountsProcessed: accounts.length,
        totalInterestCalculated: totalCalculated.toFixed(2),
      });
    } catch (error) {
      console.error("Daily calc error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/interest/month-end-credit", authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
      const accounts = await storage.getAllAccounts();
      const now = new Date();
      const month = now.getMonth() + 1;
      const year = now.getFullYear();
      let totalCredited = 0;

      for (const account of accounts) {
        const logs = await storage.getDailyInterestLogs(account.id);
        const monthLogs = logs.filter(log => {
          const logDate = new Date(log.date);
          return logDate.getMonth() + 1 === month && logDate.getFullYear() === year;
        });

        const totalInterest = monthLogs.reduce((sum, log) => sum + parseFloat(log.interestEarned), 0);
        const taxRate = 0.10;
        const taxDeducted = totalInterest * taxRate;
        const netCredited = totalInterest - taxDeducted;

        await storage.createMonthlyInterestSummary({
          accountId: account.id,
          month,
          year,
          totalInterestEarned: totalInterest.toFixed(2),
          taxDeducted: taxDeducted.toFixed(2),
          netInterestCredited: netCredited.toFixed(2),
          creditedDate: now,
        });

        const newBalance = parseFloat(account.balance) + netCredited;
        await storage.updateAccount(account.id, { balance: newBalance.toFixed(2) });

        await storage.createTransaction({
          accountId: account.id,
          type: "credit",
          amount: netCredited.toFixed(2),
          description: `Monthly Interest Credit - ${month}/${year}`,
          date: now,
        });

        totalCredited += netCredited;
      }

      res.json({
        message: "Monthly interest credited successfully",
        accountsProcessed: accounts.length,
        totalCredited: totalCredited.toFixed(2),
      });
    } catch (error) {
      console.error("Month-end credit error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/admin/interest-rates", authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
      const rates = await storage.getInterestRates();
      res.json(rates);
    } catch (error) {
      console.error("Get interest rates error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/admin/interest-rates", authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
      const rateData = insertInterestRateSchema.parse(req.body);
      const rate = await storage.createInterestRate(rateData);
      res.status(201).json(rate);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      console.error("Create interest rate error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put("/api/admin/interest-rates/:id", authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
      const updates = req.body;
      const rate = await storage.updateInterestRate(req.params.id, updates);
      if (!rate) {
        return res.status(404).json({ message: "Interest rate not found" });
      }
      res.json(rate);
    } catch (error) {
      console.error("Update interest rate error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete("/api/admin/interest-rates/:id", authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
      const deleted = await storage.deleteInterestRate(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Interest rate not found" });
      }
      res.json({ message: "Interest rate deleted successfully" });
    } catch (error) {
      console.error("Delete interest rate error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/admin/stats", authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
      const stats = await storage.getAdminStats();
      res.json(stats);
    } catch (error) {
      console.error("Get admin stats error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/reports", authenticateToken, async (req: Request, res: Response) => {
    try {
      const type = req.query.type as string || "monthly";
      const accounts = await storage.getAllAccountsWithUsers();
      const summaries = await storage.getMonthlyInterestSummaries();

      const reports: ReportData[] = accounts.map(account => {
        const accountSummaries = summaries.filter(s => s.accountId === account.id);
        const totalInterest = accountSummaries.reduce((sum, s) => sum + parseFloat(s.totalInterestEarned), 0);
        const totalTax = accountSummaries.reduce((sum, s) => sum + parseFloat(s.taxDeducted), 0);
        const netCredited = accountSummaries.reduce((sum, s) => sum + parseFloat(s.netInterestCredited), 0);

        return {
          accountId: account.id,
          accountNumber: account.accountNumber,
          userName: account.user?.fullName || "Unassigned",
          totalInterest: totalInterest.toFixed(2),
          taxDeducted: totalTax.toFixed(2),
          netCredited: netCredited.toFixed(2),
          transactionCount: accountSummaries.length,
        };
      });

      res.json(reports);
    } catch (error) {
      console.error("Get reports error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
