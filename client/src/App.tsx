import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import AuthPage from "@/pages/auth";
import OnboardingPage from "@/pages/onboarding";
import DashboardPage from "@/pages/dashboard";
import MarketplacePage from "@/pages/marketplace";
import ContractsPage from "@/pages/contracts";
import MessagesPage from "@/pages/messages";
import SettingsPage from "@/pages/settings";

// Placeholder for Documents page since user asked for sidebar items to be functional
function DocumentsPage() {
    return (
        <div className="p-20 text-center">
            <h1 className="text-2xl font-serif mb-4">Documents Repository</h1>
            <p className="text-muted-foreground">Coming soon.</p>
        </div>
    );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={AuthPage} />
      <Route path="/onboarding" component={OnboardingPage} />
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/marketplace" component={MarketplacePage} />
      <Route path="/contracts" component={ContractsPage} />
      <Route path="/messages" component={MessagesPage} />
      <Route path="/documents" component={DocumentsPage} />
      <Route path="/settings" component={SettingsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
