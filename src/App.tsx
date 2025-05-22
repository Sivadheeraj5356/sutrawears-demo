
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import MenCategory from "./pages/categories/MenCategory";
import WomenCategory from "./pages/categories/WomenCategory";
import KidsCategory from "./pages/categories/KidsCategory";
import TopwearCategory from "./pages/categories/TopwearCategory";
import BottomwearCategory from "./pages/categories/BottomwearCategory";
import Cart from "./pages/Cart";
import { useState } from "react";

const App = () => {
  // Create a client
  const [queryClient] = useState(() => new QueryClient());
  
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/men" element={<MenCategory />} />
            <Route path="/women" element={<WomenCategory />} />
            <Route path="/kids" element={<KidsCategory />} />
            <Route path="/topwear" element={<TopwearCategory />} />
            <Route path="/bottomwear" element={<BottomwearCategory />} />
            <Route path="/cart" element={<Cart />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
