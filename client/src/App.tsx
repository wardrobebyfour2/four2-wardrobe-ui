import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Layout from "@/components/Layout";
import Landing from "@/pages/Landing";
import BetaSignup from "@/pages/BetaSignup";
import Onboarding from "@/pages/Onboarding";
import Chat from "@/pages/Chat";
import Subscription from "@/pages/Subscription";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Landing} />
        <Route path="/beta" component={BetaSignup} />
        <Route path="/onboarding" component={Onboarding} />
        <Route path="/stylist" component={Chat} />
        <Route path="/pricing" component={Subscription} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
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
