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
import DocumentsPage from "@/pages/documents";
import CreateBriefPage from "@/pages/create-brief";
import FinancialsPage from "@/pages/financials";
import OpportunitiesPage from "@/pages/opportunities";
import ProfilePage from "@/pages/profile";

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
      <Route path="/create-brief" component={CreateBriefPage} />
      <Route path="/financials" component={FinancialsPage} />
      <Route path="/opportunities" component={OpportunitiesPage} />
      <Route path="/profile" component={ProfilePage} />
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
