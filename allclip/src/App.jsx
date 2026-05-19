import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Hero from "./Home/Hero";
import LandingPage from "./Home/LandingPage";
import Working from "./Nav Links/Working";
import SupportedPlatforms from "./Nav Links/SupportLinks";
import Blog from "./Nav Links/Blog";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-black text-white">

        {/* ALWAYS VISIBLE */}
        <Navbar />

        {/* ROUTES */}
        <Routes>
          <Route path="/" element={
            <LandingPage />
          } />
          <Route path="/download" element={<Hero />} />
          <Route path="/working" element={<Working />} />
          <Route path="/supported" element={<SupportedPlatforms />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
  );
}

export default App;