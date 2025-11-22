import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery, useMutation } from "@tanstack/react-query";
import { MetricCard } from "@/components/metric-card";
import { GlassCard } from "@/components/glass-card";
import { CardSkeleton } from "@/components/loading-skeleton";
import { Users, DollarSign, Activity, Calendar, Plus, Edit, Trash2, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertAccountSchema, type InsertAccount, type AccountWithUser } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { format } from "date-fns";

export default function AdminDashboard() {
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const { data: accounts, isLoading } = useQuery<AccountWithUser[]>({
    queryKey: ["/api/accounts"],
  });

  const { data: stats } = useQuery<{
    totalAccounts: number;
    totalBalance: string;
    activeUsers: number;
    monthlyInterest: string;
  }>({
    queryKey: ["/api/admin/stats"],
  });

  const dailyCalcMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/interest/daily-calc", {}),
    onSuccess: () => {
      toast({ title: "Success", description: "Daily interest calculated for all accounts" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
    },
  });

  const monthEndMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/interest/month-end-credit", {}),
    onSuccess: () => {
      toast({ title: "Success", description: "Monthly interest credited to all accounts" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
    },
  });

  const form = useForm<InsertAccount>({
    resolver: zodResolver(insertAccountSchema),
    defaultValues: {
      userId: "",
      accountNumber: "",
      accountType: "savings",
      currency: "USD",
      status: "active",
      openedDate: new Date().toISOString().split("T")[0],
    },
  });

  const createAccountMutation = useMutation({
    mutationFn: (data: InsertAccount) => apiRequest("POST", "/api/accounts", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Account created successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/accounts"] });
      setIsModalOpen(false);
      form.reset();
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const onSubmit = (data: InsertAccount) => {
    createAccountMutation.mutate(data);
  };

  const filteredAccounts = accounts?.filter((acc) =>
    acc.accountNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    acc.user.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Admin Overview</h2>
          <div className="flex gap-3">
            <Button
              onClick={() => dailyCalcMutation.mutate()}
              disabled={dailyCalcMutation.isPending}
              variant="outline"
              data-testid="button-daily-calc"
            >
              <PlayCircle className="mr-2 h-4 w-4" />
              Run Daily Calc
            </Button>
            <Button
              onClick={() => monthEndMutation.mutate()}
              disabled={monthEndMutation.isPending}
              variant="outline"
              data-testid="button-month-end"
            >
              <Calendar className="mr-2 h-4 w-4" />
              Month-End Credit
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading ? (
            <>
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
            </>
          ) : (
            <>
              <MetricCard
                title="Total Accounts"
                value={stats?.totalAccounts.toString() || "0"}
                icon={<Users className="h-8 w-8" />}
              />
              <MetricCard
                title="Total Balance"
                value={`$${parseFloat(stats?.totalBalance || "0").toLocaleString()}`}
                icon={<DollarSign className="h-8 w-8" />}
              />
              <MetricCard
                title="Active Users"
                value={stats?.activeUsers.toString() || "0"}
                icon={<Activity className="h-8 w-8" />}
              />
              <MetricCard
                title="Monthly Interest"
                value={`$${parseFloat(stats?.monthlyInterest || "0").toFixed(2)}`}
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
      >
        <GlassCard gradient>
          <div className="flex items-center justify-between mb-6">
            <div className="flex-1 max-w-sm">
              <Input
                placeholder="Search accounts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-white/50 dark:bg-white/5"
                data-testid="input-search-accounts"
              />
            </div>
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-add-account">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Account
                </Button>
              </DialogTrigger>
              <DialogContent className="backdrop-blur-2xl bg-white/90 dark:bg-white/10 border-white/20">
                <DialogHeader>
                  <DialogTitle>Create New Account</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="userId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>User ID</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Enter user ID" data-testid="input-user-id" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="accountNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Account Number</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="e.g., ACC001234" data-testid="input-account-number" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="accountType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Account Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-account-type">
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="savings">Savings</SelectItem>
                              <SelectItem value="current">Current</SelectItem>
                              <SelectItem value="fixed">Fixed Deposit</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="openedDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Opened Date</FormLabel>
                          <FormControl>
                            <Input {...field} type="date" data-testid="input-opened-date" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full" disabled={createAccountMutation.isPending} data-testid="button-submit-account">
                      {createAccountMutation.isPending ? "Creating..." : "Create Account"}
                    </Button>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Account Number</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Balance</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Opened Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAccounts?.map((account) => (
                  <TableRow key={account.id} className="hover-elevate" data-testid={`row-account-${account.id}`}>
                    <TableCell className="font-mono font-semibold">{account.accountNumber}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{account.user.fullName}</p>
                        <p className="text-sm text-muted-foreground">{account.user.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{account.accountType}</Badge>
                    </TableCell>
                    <TableCell className="font-semibold tabular-nums">
                      ${parseFloat(account.balance).toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge variant={account.status === "active" ? "default" : "secondary"}>
                        {account.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {format(new Date(account.openedDate), "MMM dd, yyyy")}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="icon" variant="ghost" data-testid={`button-edit-${account.id}`}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" data-testid={`button-delete-${account.id}`}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
