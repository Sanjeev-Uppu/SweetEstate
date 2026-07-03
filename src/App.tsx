import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import MainLayout from "@/layouts/MainLayout";
import Home from "@/pages/Home";
import Sweets from "@/pages/Sweets";
import Hots from "@/pages/Hots";
import Crafts from "@/pages/Crafts";
import AllItems from "@/pages/AllItems";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/sweets" element={<Sweets />} />
            <Route path="/hots" element={<Hots />} />
            <Route path="/crafts" element={<Crafts />} />
            <Route path="/all-items" element={<AllItems />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}
