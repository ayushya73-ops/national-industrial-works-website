import "@/App.css";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import Home from "./pages/Home";

const Brochure = lazy(() => import("./pages/Brochure"));
const Admin = lazy(() => import("./pages/Admin"));
const WhyInsulation = lazy(() => import("./pages/WhyInsulation"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-screen bg-[#08090B]" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/brochure" element={<Brochure />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/why-insulation" element={<WhyInsulation />} />
        </Routes>
      </Suspense>
      <Toaster theme="dark" position="bottom-right" />
    </BrowserRouter>
  );
}

export default App;
