import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Import pages
import Home from "@/pages/Home";
import Customers from "@/pages/Customers";
import Transactions from "@/pages/Transactions";
import NewTransaction from "@/pages/NewTransaction";
import CustomerDetails from "@/pages/CustomerDetails";
import Reports from "@/pages/Reports";
import Settings from "@/pages/Settings";
import Alerts from "@/pages/Alerts";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/customers" component={Customers} />
      <Route path="/customers/:id" component={CustomerDetails} />
      <Route path="/transactions" component={Transactions} />
      <Route path="/transactions/new" component={NewTransaction} />
      <Route path="/reports" component={Reports} />
      <Route path="/alerts" component={Alerts} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <div dir="rtl" className="font-sans antialiased text-gray-900 bg-background min-h-screen">
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
