import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { MetricCard } from "@/components/metric-card";
import { GlassCard } from "@/components/glass-card";
import { CardSkeleton } from "@/components/loading-skeleton";
import { DollarSign, TrendingUp, Calendar, User, Mail, CreditCard, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { format } from "date-fns";
import type { Account, Transaction } from "@shared/schema";
import { useAuth } from "@/lib/auth-context";

export default function AccountDetails() {
  const { user } = useAuth();

  const { data: account, isLoading: accountLoading } = useQuery<Account>({
    queryKey: ["/api/accounts/current"],
  });

  const { data: transactions, isLoading: transactionsLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/accounts", account?.id, "transactions"],
    enabled: !!account?.id,
  });

  const dailyInterest = "12.50";
  const monthlyTotal = "375.00";

  return (
    <div className="p-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold mb-6">Account Details</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <GlassCard gradient className="lg:col-span-1">
            <div className="flex flex-col items-center text-center space-y-4">
              <Avatar className="h-24 w-24 border-4 border-primary/20">
                <AvatarFallback className="bg-primary/10 text-primary text-3xl font-bold">
                  {user?.fullName?.charAt(0) || "U"}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-xl font-bold">{user?.fullName}</h3>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
                <Badge className="mt-2" variant="secondary">
                  {user?.role}
                </Badge>
              </div>
              <div className="w-full space-y-3 pt-4 border-t border-border">
                <div className="flex items-center gap-3 text-sm">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Username:</span>
                  <span className="font-medium ml-auto">{user?.username}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium ml-auto truncate">{user?.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Account:</span>
                  <span className="font-mono font-medium ml-auto">{account?.accountNumber}</span>
                </div>
              </div>
            </div>
          </GlassCard>

          <div className="lg:col-span-2 space-y-6">
            {accountLoading ? (
              <>
                <CardSkeleton />
                <CardSkeleton />
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <MetricCard
                    title="Current Balance"
                    value={`$${parseFloat(account?.balance || "0").toLocaleString()}`}
                    icon={<DollarSign className="h-8 w-8" />}
                    trend={{ value: 12.5, isPositive: true }}
                    subtitle="vs last month"
                  />
                  <MetricCard
                    title="Daily Interest"
                    value={`$${dailyInterest}`}
                    icon={<TrendingUp className="h-8 w-8" />}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <MetricCard
                    title="Monthly Total"
                    value={`$${monthlyTotal}`}
                    icon={<Calendar className="h-8 w-8" />}
                  />
                  <MetricCard
                    title="Account Type"
                    value={account?.accountType || "N/A"}
                    icon={<CreditCard className="h-8 w-8" />}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <GlassCard title="Transaction History" gradient>
          {transactionsLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 10 }).map((_, i) => (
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
                  {transactions?.map((txn) => (
                    <TableRow key={txn.id} className="hover-elevate" data-testid={`row-transaction-${txn.id}`}>
                      <TableCell className="font-mono text-sm">
                        {format(new Date(txn.date), "MMM dd, yyyy HH:mm")}
                      </TableCell>
                      <TableCell>{txn.description}</TableCell>
                      <TableCell>
                        <Badge variant={txn.type === "credit" ? "default" : "secondary"}>
                          {txn.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-semibold tabular-nums">
                        <span className={txn.type === "credit" ? "text-green-600 dark:text-green-400" : "text-foreground"}>
                          {txn.type === "credit" ? (
                            <ArrowUpRight className="inline h-4 w-4 mr-1" />
                          ) : (
                            <ArrowDownRight className="inline h-4 w-4 mr-1" />
                          )}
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
