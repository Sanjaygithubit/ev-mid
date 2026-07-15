import { Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import FloatingWhatsApp from "./components/FloatingWhatsApp";


export default function App() {
  return (
    <HelmetProvider>
      <Navbar />

      {/* 🔥 ONLY THIS */}
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
      <FloatingWhatsApp />
    </HelmetProvider>
  );
}
