import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Dashboard from "./pages/Dashboard";
import ReportHazard from "./pages/ReportHazard";
import LiveMap from "./pages/LiveMap";
import Analytics from "./pages/Analytics";
import SocialMonitor from "./pages/SocialMonitor";
import AllReports from "./pages/AllReports";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/report" element={<ReportHazard />} />
          <Route path="/map" element={<LiveMap />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/social" element={<SocialMonitor />} />
          <Route path="/reports" element={<AllReports />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
