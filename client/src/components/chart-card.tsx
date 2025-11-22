import { ReactNode } from "react";
import { GlassCard } from "./glass-card";
import { ChartSkeleton } from "./loading-skeleton";

interface ChartCardProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  isLoading?: boolean;
  className?: string;
}

export function ChartCard({ title, icon, children, isLoading, className }: ChartCardProps) {
  return (
    <GlassCard title={title} icon={icon} gradient className={className}>
      {isLoading ? <ChartSkeleton /> : children}
    </GlassCard>
  );
}
