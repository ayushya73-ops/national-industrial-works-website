import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import Home from "./pages/Home";
import Brochure from "./pages/Brochure";
import Admin from "./pages/Admin";
import WhyInsulation from "./pages/WhyInsulation";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/brochure" element={<Brochure />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/why-insulation" element={<WhyInsulation />} />
      </Routes>
      <Toaster theme="dark" position="bottom-right" />
    </BrowserRouter>
  );
}

export default App;
