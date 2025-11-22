import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { MetricCard } from "@/components/metric-card";
import { GlassCard } from "@/components/glass-card";
import { CardSkeleton } from "@/components/loading-skeleton";
// Particle background temporarily disabled for compatibility
// import { ParticleBackground } from "@/components/particle-background";
import { 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  User, 
  Mail, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownRight, 
  Download,
  Search,
  Filter,
  PieChart,
  LineChart
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { format } from "date-fns";
import type { Account, Transaction } from "@shared/schema";
import { useAuth } from "@/lib/auth-context";
import { Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { useToast } from "@/hooks/use-toast";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function AccountDetails() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "credit" | "debit">("all");

  const { data: account, isLoading: accountLoading } = useQuery<Account>({
    queryKey: ["/api/accounts/current"],
  });

  const { data: transactions = [], isLoading: transactionsLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/accounts", account?.id, "transactions"],
    enabled: !!account?.id,
  });

  const filteredTransactions = useMemo(() => {
    return transactions.filter((txn) => {
      const matchesSearch = txn.description?.toLowerCase().includes(searchTerm.toLowerCase()) ?? true;
      const matchesFilter = filterType === "all" || txn.type === filterType;
      return matchesSearch && matchesFilter;
    });
  }, [transactions, searchTerm, filterType]);

  const balanceTrendData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      return format(date, "MMM dd");
    });

    const baseBalance = parseFloat(account?.balance || "0");
    const balanceData = last7Days.map((_, i) => baseBalance - (6 - i) * 500 + Math.random() * 200);

    return {
      labels: last7Days,
      datasets: [
        {
          label: "Balance",
          data: balanceData,
          borderColor: "rgb(139, 92, 246)",
          backgroundColor: "rgba(139, 92, 246, 0.1)",
          fill: true,
          tension: 0.4,
        },
      ],
    };
  }, [account]);

  const spendingCategoryData = useMemo(() => {
    const categories: Record<string, number> = {
      "Transfer": 0,
      "Payment": 0,
      "Interest": 0,
      "Other": 0
    };
    
    filteredTransactions.forEach((txn) => {
      if (txn.type === "debit" && txn.description) {
        const desc = txn.description.toLowerCase();
        if (desc.includes("transfer")) {
          categories["Transfer"] += parseFloat(txn.amount);
        } else if (desc.includes("payment")) {
          categories["Payment"] += parseFloat(txn.amount);
        } else if (desc.includes("interest")) {
          categories["Interest"] += parseFloat(txn.amount);
        } else {
          categories["Other"] += parseFloat(txn.amount);
        }
      }
    });

    return {
      labels: Object.keys(categories),
      datasets: [
        {
          data: Object.values(categories),
          backgroundColor: [
            "rgba(139, 92, 246, 0.8)",
            "rgba(59, 130, 246, 0.8)",
            "rgba(6, 182, 212, 0.8)",
            "rgba(16, 185, 129, 0.8)",
            "rgba(245, 158, 11, 0.8)",
          ],
          borderWidth: 2,
          borderColor: "#fff",
        },
      ],
    };
  }, [filteredTransactions]);

  const exportToPDF = async () => {
    try {
      const element = document.getElementById("account-details-content");
      if (!element) return;

      toast({
        title: "Generating PDF...",
        description: "Please wait while we prepare your report",
      });

      const canvas = await html2canvas(element);
      const imgData = canvas.toDataURL("image/png");
      
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`account-statement-${format(new Date(), "yyyy-MM-dd")}.pdf`);

      toast({
        title: "PDF Downloaded!",
        description: "Your account statement has been downloaded successfully",
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "Unable to generate PDF. Please try again.",
        variant: "destructive",
      });
    }
  };

  const dailyInterest = "12.50";
  const monthlyTotal = "375.00";

  return (
    <div className="relative min-h-screen">
      {/* Particle background temporarily disabled for compatibility */}
      {/* <ParticleBackground /> */}
      
      <div className="p-6 space-y-8" id="account-details-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <h2 className="text-2xl font-bold">Account Details</h2>
            <Button onClick={exportToPDF} data-testid="button-export-pdf">
              <Download className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <GlassCard gradient className="lg:col-span-1">
              <div className="flex flex-col items-center text-center space-y-4">
                <Avatar className="h-24 w-24 border-4 border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary text-3xl font-bold">
                    {user?.fullName?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-bold" data-testid="text-user-name">{user?.fullName}</h3>
                  <p className="text-sm text-muted-foreground" data-testid="text-user-email">{user?.email}</p>
                  <Badge className="mt-2" variant="secondary" data-testid="badge-user-role">
                    {user?.role}
                  </Badge>
                </div>
                <div className="w-full space-y-3 pt-4 border-t border-border">
                  <div className="flex items-center gap-3 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Username:</span>
                    <span className="font-medium ml-auto" data-testid="text-username">{user?.username}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Email:</span>
                    <span className="font-medium ml-auto truncate" data-testid="text-email">{user?.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Account:</span>
                    <span className="font-mono font-medium ml-auto" data-testid="text-account-number">{account?.accountNumber || "Loading..."}</span>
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
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <GlassCard title="Balance Trend" gradient className="h-[300px]">
            <div className="h-[220px]">
              <Line
                data={balanceTrendData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  },
                  scales: {
                    y: {
                      beginAtZero: false,
                      ticks: {
                        callback: (value) => `$${value.toLocaleString()}`,
                      },
                    },
                  },
                }}
              />
            </div>
          </GlassCard>

          <GlassCard title="Spending Categories" gradient className="h-[300px]">
            <div className="h-[220px] flex items-center justify-center">
              {spendingCategoryData.labels.length > 0 ? (
                <Doughnut
                  data={spendingCategoryData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: "bottom",
                      },
                    },
                  }}
                />
              ) : (
                <p className="text-muted-foreground">No spending data available</p>
              )}
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <GlassCard title="Transaction History" gradient>
            <div className="space-y-4">
              <div className="flex gap-4 flex-wrap">
                <div className="flex-1 min-w-[200px] relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="input-search-transactions"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={filterType === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterType("all")}
                    data-testid="button-filter-all"
                  >
                    All
                  </Button>
                  <Button
                    variant={filterType === "credit" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterType("credit")}
                    data-testid="button-filter-credit"
                  >
                    Credits
                  </Button>
                  <Button
                    variant={filterType === "debit" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterType("debit")}
                    data-testid="button-filter-debit"
                  >
                    Debits
                  </Button>
                </div>
              </div>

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
                      {filteredTransactions.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center text-muted-foreground">
                            No transactions found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredTransactions.map((txn) => (
                          <TableRow key={txn.id} className="hover-elevate" data-testid={`row-transaction-${txn.id}`}>
                            <TableCell className="font-mono text-sm">
                              {txn.date ? format(new Date(txn.date), "MMM dd, yyyy HH:mm") : "N/A"}
                            </TableCell>
                            <TableCell data-testid={`text-description-${txn.id}`}>{txn.description}</TableCell>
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
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
