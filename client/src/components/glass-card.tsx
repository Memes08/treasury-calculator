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
        "backdrop-blur-xl border-white/30 dark:border-white/10 relative overflow-hidden group",
        gradient && "bg-gradient-to-br from-white/90 via-white/80 to-white/70 dark:from-white/[0.08] dark:via-white/[0.05] dark:to-white/[0.03]",
        !gradient && "bg-white/80 dark:bg-white/[0.04]",
        "shadow-xl hover-elevate active-elevate-2 transition-all duration-500",
        "hover:shadow-2xl hover:shadow-primary/10 dark:hover:shadow-primary/5",
        "hover:border-primary/20 dark:hover:border-primary/20",
        className
      )}
    >
      {gradient && (
        <>
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary/10 to-purple-500/10 dark:from-primary/5 dark:to-purple-500/5 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-500/10 to-pink-500/10 dark:from-purple-500/5 dark:to-pink-500/5 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700 delay-100" />
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-primary/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </>
      )}
      {title && (
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 relative">
          <CardTitle className="text-xl font-semibold flex items-center gap-3">
            {icon && (
              <div className="text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                {icon}
              </div>
            )}
            <span className="bg-gradient-to-r from-foreground via-primary to-purple-600 dark:from-foreground dark:via-primary dark:to-purple-400 bg-clip-text text-transparent animate-float">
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
