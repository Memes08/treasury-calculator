import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { GlassCard } from "@/components/glass-card";
import { ChartCard } from "@/components/chart-card";
import { FileText, Download, Calendar as CalendarIcon, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { format } from "date-fns";
import type { ReportData } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function Reports() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("monthly");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const { data: monthlyReports, isLoading: monthlyLoading } = useQuery<ReportData[]>({
    queryKey: ["/api/reports", { type: "monthly" }],
  });

  const { data: quarterlyReports, isLoading: quarterlyLoading } = useQuery<ReportData[]>({
    queryKey: ["/api/reports", { type: "quarterly" }],
  });

  const { data: overdueReports, isLoading: overdueLoading } = useQuery<ReportData[]>({
    queryKey: ["/api/reports", { type: "overdue" }],
  });

  const chartData = monthlyReports?.slice(0, 6).map(report => ({
    account: report.accountNumber,
    interest: parseFloat(report.totalInterest),
    net: parseFloat(report.netCredited),
  })) || [];

  const handleExportCSV = () => {
    const data = activeTab === "monthly" ? monthlyReports : activeTab === "quarterly" ? quarterlyReports : overdueReports;
    if (!data || data.length === 0) {
      toast({ title: "No data", description: "No data available to export", variant: "destructive" });
      return;
    }

    const headers = ["Account Number", "User Name", "Total Interest", "Tax Deducted", "Net Credited", "Transactions"];
    const rows = data.map(r => [
      r.accountNumber,
      r.userName,
      r.totalInterest,
      r.taxDeducted,
      r.netCredited,
      r.transactionCount.toString(),
    ]);

    const csv = [headers, ...rows].map(row => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${activeTab}-report-${format(new Date(), "yyyy-MM-dd")}.csv`;
    link.click();
    URL.revokeObjectURL(url);

    toast({ title: "Success", description: "Report exported successfully" });
  };

  const handleExportPDF = () => {
    toast({
      title: "PDF Export",
      description: "PDF export functionality will be available in the next phase",
    });
  };

  const renderReportTable = (data: ReportData[] | undefined, isLoading: boolean) => {
    if (isLoading) {
      return (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-16 bg-muted/20 rounded-lg animate-pulse" />
          ))}
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Account Number</TableHead>
              <TableHead>User Name</TableHead>
              <TableHead>Total Interest</TableHead>
              <TableHead>Tax Deducted</TableHead>
              <TableHead>Net Credited</TableHead>
              <TableHead>Transactions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data?.map((report, idx) => (
              <TableRow key={idx} className="hover-elevate" data-testid={`row-report-${idx}`}>
                <TableCell className="font-mono font-semibold">{report.accountNumber}</TableCell>
                <TableCell>{report.userName}</TableCell>
                <TableCell className="font-semibold text-green-600 dark:text-green-400 tabular-nums">
                  ${parseFloat(report.totalInterest).toFixed(2)}
                </TableCell>
                <TableCell className="font-semibold text-red-600 dark:text-red-400 tabular-nums">
                  ${parseFloat(report.taxDeducted).toFixed(2)}
                </TableCell>
                <TableCell className="font-bold text-primary tabular-nums">
                  ${parseFloat(report.netCredited).toFixed(2)}
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{report.transactionCount}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <FileText className="h-7 w-7 text-primary" />
            Reports & Analytics
          </h2>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleExportCSV} data-testid="button-export-csv">
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
            <Button variant="outline" onClick={handleExportPDF} data-testid="button-export-pdf">
              <Download className="mr-2 h-4 w-4" />
              Export PDF
            </Button>
          </div>
        </div>

        <GlassCard gradient className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="start-date">Start Date</Label>
              <Input
                id="start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="bg-white/50 dark:bg-white/5"
                data-testid="input-start-date"
              />
            </div>
            <div>
              <Label htmlFor="end-date">End Date</Label>
              <Input
                id="end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="bg-white/50 dark:bg-white/5"
                data-testid="input-end-date"
              />
            </div>
          </div>
        </GlassCard>

        <ChartCard title="Interest Overview" icon={<TrendingUp className="h-5 w-5" />} isLoading={monthlyLoading}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="account" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="interest" fill="hsl(var(--chart-1))" name="Total Interest" radius={[8, 8, 0, 0]} />
              <Bar dataKey="net" fill="hsl(var(--chart-2))" name="Net Credited" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-muted/20">
            <TabsTrigger value="monthly" data-testid="tab-monthly">Monthly</TabsTrigger>
            <TabsTrigger value="quarterly" data-testid="tab-quarterly">Quarterly</TabsTrigger>
            <TabsTrigger value="overdue" data-testid="tab-overdue">Overdue</TabsTrigger>
          </TabsList>

          <TabsContent value="monthly">
            <GlassCard gradient>
              {renderReportTable(monthlyReports, monthlyLoading)}
            </GlassCard>
          </TabsContent>

          <TabsContent value="quarterly">
            <GlassCard gradient>
              {renderReportTable(quarterlyReports, quarterlyLoading)}
            </GlassCard>
          </TabsContent>

          <TabsContent value="overdue">
            <GlassCard gradient>
              {renderReportTable(overdueReports, overdueLoading)}
            </GlassCard>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
