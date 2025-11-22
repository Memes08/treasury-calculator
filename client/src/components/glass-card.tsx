import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  icon?: ReactNode;
  gradient?: boolean;
}

export function GlassCard({ children, className, title, icon, gradient }: GlassCardProps) {
  return (
    <Card
      className={cn(
        "backdrop-blur-xl border-white/20 dark:border-white/10",
        gradient && "bg-gradient-to-br from-white/80 to-white/60 dark:from-white/5 dark:to-white/[0.02]",
        !gradient && "bg-white/70 dark:bg-white/[0.03]",
        "shadow-xl hover-elevate transition-all duration-300",
        className
      )}
    >
      {title && (
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-xl font-semibold flex items-center gap-3">
            {icon && <div className="text-primary">{icon}</div>}
            {title}
          </CardTitle>
        </CardHeader>
      )}
      <CardContent className={title ? "" : "p-6"}>
        {children}
      </CardContent>
    </Card>
  );
}
