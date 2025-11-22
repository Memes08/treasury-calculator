import { ReactNode } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "./glass-card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  subtitle?: string;
  isLoading?: boolean;
  className?: string;
}

export function MetricCard({
  title,
  value,
  icon,
  trend,
  subtitle,
  isLoading,
  className,
}: MetricCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <GlassCard gradient className={cn("relative overflow-hidden", className)}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 opacity-0 hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute -right-12 -top-12 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="relative flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              {title}
            </p>
            <motion.p
              className="text-4xl font-bold tabular-nums bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {isLoading ? "..." : value}
            </motion.p>
            {trend && (
              <motion.div
                className="flex items-center gap-2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div
                  className={cn(
                    "flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded-full",
                    trend.isPositive 
                      ? "bg-green-500/20 text-green-600 dark:text-green-400" 
                      : "bg-red-500/20 text-red-600 dark:text-red-400"
                  )}
                >
                  {trend.isPositive ? (
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingDown className="h-4 w-4" />
                  )}
                  <span>{Math.abs(trend.value)}%</span>
                </div>
                {subtitle && (
                  <span className="text-sm text-muted-foreground">{subtitle}</span>
                )}
              </motion.div>
            )}
          </div>
          <motion.div
            className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 text-primary shadow-lg shadow-primary/20"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            {icon}
          </motion.div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
