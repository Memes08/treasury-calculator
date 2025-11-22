import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery, useMutation } from "@tanstack/react-query";
import { GlassCard } from "@/components/glass-card";
import { Percent, Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInterestRateSchema, type InsertInterestRate, type InterestRate } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { format } from "date-fns";

export default function InterestRates() {
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRate, setEditingRate] = useState<InterestRate | null>(null);

  const { data: rates, isLoading } = useQuery<InterestRate[]>({
    queryKey: ["/api/admin/interest-rates"],
  });

  const form = useForm<InsertInterestRate>({
    resolver: zodResolver(insertInterestRateSchema),
    defaultValues: {
      accountType: "savings",
      ratePercentage: "0.00",
      effectiveFrom: new Date().toISOString().split("T")[0],
      effectiveTo: undefined,
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: InsertInterestRate) => apiRequest("POST", "/api/admin/interest-rates", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Interest rate created successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/interest-rates"] });
      setIsModalOpen(false);
      form.reset();
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/admin/interest-rates/${id}`, {}),
    onSuccess: () => {
      toast({ title: "Success", description: "Interest rate deleted successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/interest-rates"] });
    },
  });

  const onSubmit = (data: InsertInterestRate) => {
    createMutation.mutate(data);
  };

  const handleEdit = (rate: InterestRate) => {
    setEditingRate(rate);
    form.reset({
      accountType: rate.accountType,
      ratePercentage: rate.ratePercentage,
      effectiveFrom: rate.effectiveFrom,
      effectiveTo: rate.effectiveTo || undefined,
    });
    setIsModalOpen(true);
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
            <Percent className="h-7 w-7 text-primary" />
            Interest Rate Manager
          </h2>
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-add-rate">
                <Plus className="mr-2 h-4 w-4" />
                Add Rate
              </Button>
            </DialogTrigger>
            <DialogContent className="backdrop-blur-2xl bg-white/90 dark:bg-white/10 border-white/20">
              <DialogHeader>
                <DialogTitle>{editingRate ? "Edit" : "Create"} Interest Rate</DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
                    name="ratePercentage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Interest Rate (%)</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="number"
                            step="0.01"
                            placeholder="e.g., 3.50"
                            data-testid="input-rate-percentage"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="effectiveFrom"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Effective From</FormLabel>
                        <FormControl>
                          <Input {...field} type="date" data-testid="input-effective-from" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="effectiveTo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Effective To (Optional)</FormLabel>
                        <FormControl>
                          <Input {...field} type="date" data-testid="input-effective-to" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={createMutation.isPending}
                    data-testid="button-submit-rate"
                  >
                    {createMutation.isPending ? "Saving..." : editingRate ? "Update Rate" : "Create Rate"}
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>

        <GlassCard gradient>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Account Type</TableHead>
                  <TableHead>Interest Rate</TableHead>
                  <TableHead>Effective From</TableHead>
                  <TableHead>Effective To</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rates?.map((rate) => (
                  <TableRow key={rate.id} className="hover-elevate" data-testid={`row-rate-${rate.id}`}>
                    <TableCell>
                      <Badge variant="secondary" className="capitalize">
                        {rate.accountType}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-bold text-lg text-primary tabular-nums">
                      {parseFloat(rate.ratePercentage).toFixed(2)}%
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {format(new Date(rate.effectiveFrom), "MMM dd, yyyy")}
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {rate.effectiveTo ? format(new Date(rate.effectiveTo), "MMM dd, yyyy") : "Ongoing"}
                    </TableCell>
                    <TableCell>
                      <Badge variant={rate.isActive ? "default" : "secondary"}>
                        {rate.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleEdit(rate)}
                          data-testid={`button-edit-${rate.id}`}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => deleteMutation.mutate(rate.id)}
                          disabled={deleteMutation.isPending}
                          data-testid={`button-delete-${rate.id}`}
                        >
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
