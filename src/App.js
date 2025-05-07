import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
import Header from "./pages/Header";
import HomePage from "./pages/HomePage";
import Footer from "./pages/Footer";
import MarketPage from "./pages/MarketPage";
import CollabPage from "./pages/CollabPage";

function App() {
  return (
    <Router>
      <Header/>
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="*" element={<NotFound />} />
        <Route path="/market" element={<MarketPage />} />
        <Route path="/collab" element={<CollabPage />} />
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
