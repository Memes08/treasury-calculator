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
        "backdrop-blur-xl border-white/20 dark:border-white/10 relative overflow-hidden",
        gradient && "bg-gradient-to-br from-white/80 to-white/60 dark:from-white/5 dark:to-white/[0.02]",
        !gradient && "bg-white/70 dark:bg-white/[0.03]",
        "shadow-xl hover-elevate active-elevate-2 transition-all duration-300",
        "hover:shadow-2xl hover:shadow-primary/5",
        className
      )}
    >
      {gradient && (
        <>
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/5 rounded-full blur-3xl" />
        </>
      )}
      {title && (
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 relative">
          <CardTitle className="text-xl font-semibold flex items-center gap-3">
            {icon && <div className="text-primary">{icon}</div>}
            <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              {title}
            </span>
          </CardTitle>
        </CardHeader>
      )}
      <CardContent className={cn("relative", title ? "" : "p-6")}>
        {children}
      </CardContent>
    </Card>
  );
}
