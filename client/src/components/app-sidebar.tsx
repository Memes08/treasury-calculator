import {
  Home,
  DollarSign,
  Percent,
  FileText,
  Users,
  Mail,
  LogOut,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function AppSidebar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const userItems = [
    { title: "Dashboard", url: "/dashboard", icon: Home },
    { title: "My Account", url: "/account", icon: DollarSign },
    { title: "Reports", url: "/reports", icon: FileText },
  ];

  const adminItems = [
    { title: "Admin Dashboard", url: "/admin", icon: Users },
    { title: "Interest Rates", url: "/interest-rates", icon: Percent },
    { title: "Email Templates", url: "/emails", icon: Mail },
  ];

  const items = user?.role === "admin" ? [...userItems, ...adminItems] : userItems;

  return (
    <Sidebar className="backdrop-blur-xl bg-sidebar/95 border-r border-sidebar-border shadow-lg">
      <SidebarContent>
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary via-primary to-purple-600 dark:from-primary dark:via-primary dark:to-purple-500 flex items-center justify-center shadow-lg shadow-primary/30 dark:shadow-primary/20 hover-elevate active-elevate-2 transition-all duration-300 hover:scale-110">
              <DollarSign className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-lg font-bold bg-gradient-to-r from-foreground via-primary to-purple-600 dark:from-foreground dark:via-primary dark:to-purple-400 bg-clip-text text-transparent">
                Treasury
              </h2>
              <p className="text-xs text-muted-foreground">Calculator</p>
            </div>
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className="px-6 py-4 text-xs uppercase tracking-wider text-muted-foreground">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    className="hover-elevate"
                    data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-6 border-t border-sidebar-border backdrop-blur-xl bg-gradient-to-r from-sidebar/50 to-sidebar/30">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Avatar className="h-9 w-9 border-2 border-primary/30 shadow-lg shadow-primary/20 hover-elevate active-elevate-2 transition-all duration-300 hover:scale-110">
              <AvatarFallback className="bg-gradient-to-br from-primary/20 to-purple-500/20 text-primary text-sm font-semibold">
                {user?.fullName?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium truncate">{user?.fullName}</p>
              <p className="text-xs text-muted-foreground truncate capitalize">{user?.role}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={logout}
            className="shrink-0 hover-elevate active-elevate-2 rounded-lg"
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
