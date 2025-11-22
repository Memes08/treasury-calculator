import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { ThemeProvider } from "@/lib/theme-provider";
import { ProtectedRoute } from "@/components/protected-route";
import { AppSidebar } from "@/components/app-sidebar";
import { Topbar } from "@/components/topbar";

import Login from "@/pages/login";
import Register from "@/pages/register";
import Dashboard from "@/pages/dashboard";
import AdminDashboard from "@/pages/admin-dashboard";
import InterestRates from "@/pages/interest-rates";
import AccountDetails from "@/pages/account-details";
import Reports from "@/pages/reports";
import EmailTemplates from "@/pages/email-templates";
import NotFound from "@/pages/not-found";
import { AnimatedBackground } from "@/components/animated-background";
import { GradientOrbs } from "@/components/gradient-orbs";

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) {
    return <Redirect to="/dashboard" />;
  }
  return <>{children}</>;
}

function AppContent() {
  const { isAuthenticated } = useAuth();

  const sidebarStyle = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  if (!isAuthenticated) {
    return (
      <div className="relative min-h-screen">
        <GradientOrbs />
        <AnimatedBackground />
        <Switch>
          <Route path="/login">
            <PublicRoute>
              <Login />
            </PublicRoute>
          </Route>
          <Route path="/register">
            <PublicRoute>
              <Register />
            </PublicRoute>
          </Route>
          <Route path="/">
            <Redirect to="/login" />
          </Route>
          <Route path="/:rest*">
            <Redirect to="/login" />
          </Route>
        </Switch>
      </div>
    );
  }

  return (
    <SidebarProvider style={sidebarStyle as React.CSSProperties}>
      <div className="flex h-screen w-full relative">
        <GradientOrbs />
        <AnimatedBackground />
        <AppSidebar />
        <div className="flex flex-col flex-1 relative z-10">
          <Topbar />
          <main className="flex-1 overflow-auto bg-background/80 backdrop-blur-sm">
            <Switch>
              <Route path="/">
                <Redirect to="/dashboard" />
              </Route>
              <Route path="/login">
                <Redirect to="/dashboard" />
              </Route>
              <Route path="/register">
                <Redirect to="/dashboard" />
              </Route>
              <Route path="/dashboard">
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              </Route>
              <Route path="/account">
                <ProtectedRoute>
                  <AccountDetails />
                </ProtectedRoute>
              </Route>
              <Route path="/reports">
                <ProtectedRoute>
                  <Reports />
                </ProtectedRoute>
              </Route>
              <Route path="/admin">
                <ProtectedRoute requireAdmin>
                  <AdminDashboard />
                </ProtectedRoute>
              </Route>
              <Route path="/interest-rates">
                <ProtectedRoute requireAdmin>
                  <InterestRates />
                </ProtectedRoute>
              </Route>
              <Route path="/emails">
                <ProtectedRoute requireAdmin>
                  <EmailTemplates />
                </ProtectedRoute>
              </Route>
              <Route component={NotFound} />
            </Switch>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <AppContent />
            <Toaster />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
