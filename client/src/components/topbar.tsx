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
    <header className="flex items-center justify-between p-4 border-b border-border backdrop-blur-xl bg-background/80 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <SidebarTrigger data-testid="button-sidebar-toggle" className="hover-elevate" />
        <h1 className="text-xl font-semibold">{pageName}</h1>
      </div>
      <ThemeToggle />
    </header>
  );
}
