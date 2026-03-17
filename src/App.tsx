import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Overview from "./pages/Overview.tsx";
import History from "./pages/History.tsx";
import KailasaTemple from "./pages/KailasaTemple.tsx";
import ReligiousImportance from "./pages/ReligiousImportance.tsx";
import TourismUnesco from "./pages/TourismUnesco.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/overview" element={<Overview />} />
          <Route path="/history" element={<History />} />
          <Route path="/kailasa-temple" element={<KailasaTemple />} />
          <Route path="/religious-importance" element={<ReligiousImportance />} />
          <Route path="/tourism-unesco" element={<TourismUnesco />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
