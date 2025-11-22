import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { MetricCard } from "@/components/metric-card";
import { ChartCard } from "@/components/chart-card";
import { GlassCard } from "@/components/glass-card";
import { CardSkeleton } from "@/components/loading-skeleton";
import { DollarSign, TrendingUp, Calendar, ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { format } from "date-fns";
import type { Account, DailyInterestLog, Transaction } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function Dashboard() {
  const { data: account, isLoading: accountLoading } = useQuery<Account>({
    queryKey: ["/api/accounts/current"],
  });

  const { data: dailyInterest, isLoading: interestLoading } = useQuery<DailyInterestLog[]>({
    queryKey: ["/api/interest/daily"],
  });

  const { data: transactions, isLoading: transactionsLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions/recent"],
  });

  const todayInterest = dailyInterest?.[0]?.interestEarned || "0.00";
  const monthlyTotal = dailyInterest?.reduce((sum, log) => sum + parseFloat(log.interestEarned), 0) || 0;
  const chartData = dailyInterest?.slice(0, 7).reverse().map(log => ({
    date: format(new Date(log.date), "MMM dd"),
    interest: parseFloat(log.interestEarned),
  })) || [];

  const pieData = [
    { name: "Savings", value: 60, color: "hsl(var(--chart-1))" },
    { name: "Current", value: 25, color: "hsl(var(--chart-2))" },
    { name: "Fixed", value: 15, color: "hsl(var(--chart-3))" },
  ];

  return (
    <div className="p-6 space-y-8 relative">
      {/* Animated background gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-foreground via-primary to-purple-600 bg-clip-text text-transparent">
            Overview
          </h2>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-2 h-2 rounded-full bg-primary"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accountLoading ? (
            <>
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
            </>
          ) : (
            <>
              <MetricCard
                title="Current Balance"
                value={`$${parseFloat(account?.balance || "0").toLocaleString()}`}
                icon={<DollarSign className="h-8 w-8" />}
                trend={{ value: 12.5, isPositive: true }}
                subtitle="vs last month"
              />
              <MetricCard
                title="Interest Earned Today"
                value={`$${parseFloat(todayInterest).toFixed(2)}`}
                icon={<TrendingUp className="h-8 w-8" />}
                trend={{ value: 8.2, isPositive: true }}
                subtitle="from yesterday"
              />
              <MetricCard
                title="Monthly Interest"
                value={`$${monthlyTotal.toFixed(2)}`}
                icon={<Calendar className="h-8 w-8" />}
              />
            </>
          )}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <ChartCard title="Daily Interest Trend" icon={<TrendingUp className="h-5 w-5" />} isLoading={interestLoading}>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.5} />
                    <stop offset="50%" stopColor="rgb(168, 85, 247)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.2} />
                <XAxis 
                  dataKey="date" 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={12}
                  tickLine={false}
                  tickFormatter={(value) => `$${value.toFixed(0)}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                    backdropFilter: "blur(12px)",
                  }}
                  formatter={(value: any) => [`$${parseFloat(value).toFixed(2)}`, "Interest"]}
                />
                <Area
                  type="monotone"
                  dataKey="interest"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  fill="url(#colorInterest)"
                  filter="url(#glow)"
                  animationDuration={1500}
                  animationEasing="ease-in-out"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[300px] text-muted-foreground">
              <div className="text-center space-y-2">
                <TrendingUp className="h-12 w-12 mx-auto opacity-30" />
                <p>No interest data available yet</p>
              </div>
            </div>
          )}
        </ChartCard>

        <ChartCard title="Account Distribution" icon={<Calendar className="h-5 w-5" />}>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <GlassCard title="Recent Transactions" gradient>
          {transactionsLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-16 bg-muted/20 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions?.slice(0, 5).map((txn) => (
                    <TableRow key={txn.id} className="hover-elevate" data-testid={`row-transaction-${txn.id}`}>
                      <TableCell className="font-mono text-sm">
                        {format(new Date(txn.date), "MMM dd, yyyy")}
                      </TableCell>
                      <TableCell>{txn.description}</TableCell>
                      <TableCell>
                        <Badge variant={txn.type === "credit" ? "default" : "secondary"}>
                          {txn.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-semibold tabular-nums">
                        <span className={txn.type === "credit" ? "text-green-600 dark:text-green-400" : "text-foreground"}>
                          {txn.type === "credit" ? <ArrowUpRight className="inline h-4 w-4 mr-1" /> : <ArrowDownRight className="inline h-4 w-4 mr-1" />}
                          ${parseFloat(txn.amount).toFixed(2)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={txn.status === "completed" ? "default" : "secondary"}>
                          {txn.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </GlassCard>
      </motion.div>
    </div>
  );
}
