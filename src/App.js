// App.jsx
import React, { useEffect, useState } from "react";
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
import PlantingPage from "./pages/PlantingPage";
import MechanismsPage from "./pages/MechanismsPage";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";
import SplashScreen from "./components/SplashScreen";

function App() {
  const [showSplash, setShowSplash] = useState(null); // null = unknown

  useEffect(() => {
    const hasVisited = sessionStorage.getItem("hasVisited");
    if (hasVisited) {
      setShowSplash(false);
    } else {
      setShowSplash(true);
      sessionStorage.setItem("hasVisited", "true");
    }
  }, []);

  const handleSplashFinish = () => setShowSplash(false);

  if (showSplash === null) return null;

  return (
    <>
      {showSplash ? (
        <SplashScreen onFinish={handleSplashFinish} />
      ) : (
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
            <Route path="/mechanism" element={<MechanismsPage />} />
            <Route path="/collab" element={<CollabPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </Router>
      )}
    </>
  );
}

export default App;
