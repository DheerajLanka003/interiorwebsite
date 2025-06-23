// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./pages/Header";
import Footer from "./pages/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import BlogPage from "./pages/BlogPage";
import MarketPage from "./pages/MarketPage";
import DecorPage from "./pages/DecorPage";
import CollabPage from "./pages/CollabPage";
import ContactPage from "./pages/ContactPage";
import PortfolioPage from "./pages/PortfolioPage";
import PlantingPage from "./pages/PlantingPage"; // ✅ NEW
import MechanismsPage from "./pages/MechanismsPage"; // ✅ FIX: Add this import
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/blogs" element={<BlogPage />} />
        <Route path="/market" element={<MarketPage />} />
        <Route path="/decor" element={<DecorPage />} />
        <Route path="/planting" element={<PlantingPage />} />
        <Route path="/mechanism" element={<MechanismsPage />} /> {/* ✅ FIXED */}
        <Route path="/collab" element={<CollabPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
