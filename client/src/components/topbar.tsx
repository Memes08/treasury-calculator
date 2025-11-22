import { SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "./theme-toggle";
import { useLocation } from "wouter";

const pageNames: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/account": "My Account",
  "/reports": "Reports",
  "/admin": "Admin Dashboard",
  "/interest-rates": "Interest Rate Manager",
  "/emails": "Email Templates",
};

export function Topbar() {
  const [location] = useLocation();
  const pageName = pageNames[location] || "Treasury Calculator";

  return (
    <header className="flex items-center justify-between p-4 border-b border-border backdrop-blur-xl bg-gradient-to-r from-background/90 via-background/80 to-background/90 sticky top-0 z-10 shadow-sm">
      <div className="flex items-center gap-4">
        <SidebarTrigger data-testid="button-sidebar-toggle" className="hover-elevate active-elevate-2 rounded-lg" />
        <h1 className="text-xl font-semibold bg-gradient-to-r from-foreground via-foreground/90 to-foreground/80 bg-clip-text text-transparent">
          {pageName}
        </h1>
      </div>
      <ThemeToggle />
    </header>
  );
}
