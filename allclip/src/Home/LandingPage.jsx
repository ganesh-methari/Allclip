import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiDownload, FiPlay, FiZap, FiMusic, FiArrowRight, FiArrowDown } from 'react-icons/fi';
import { MdLocalFireDepartment } from 'react-icons/md';
import Hero from './Hero';
import Footer from './Footer';
import Features from './Features';
import Architecture from './Architecture';
import TechStack from './TechStack';
import CTA from './CTA';

const LandingPage = () => {
  // State to track the 3D rotation of the card
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  // Calculate tilt based on mouse position
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Find mouse position relative to the card's center
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation degrees (adjust the '15' to make the tilt more or less extreme)
    const rotateX = ((y - centerY) / centerY) * -15; 
    const rotateY = ((x - centerX) / centerX) * 15;
    
    setRotate({ x: rotateX, y: rotateY });
  };

  // Reset tilt when mouse leaves the card
  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div className="bg-[#09090b] font-sans text-white w-full">
      <div className="relative min-h-[calc(100vh-75px)] flex items-center justify-center p-4 sm:p-8 py-16 overflow-hidden border-b border-[#1f1f23]">
      
      {/* Main Container */}
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        
        {/* ======================= */}
        {/* LEFT COLUMN: TEXT & CTA */}
        {/* ======================= */}
        <div className="space-y-6 md:space-y-8 z-10">
          {/* Eyebrow */}
          <div className="flex items-center space-x-4">
            <div className="w-12 h-[2px] bg-blue-500"></div>
            <p className="text-blue-500 font-semibold tracking-[0.1em] sm:tracking-[0.2em] text-xs sm:text-sm uppercase">
              Universal Media Downloader
            </p>
          </div>

          {/* Huge Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.85] tracking-tight mt-2">
            <span className="text-white block">SAVE</span>
            <span className="text-white/20 block">WHAT YOU</span>
            <span className="text-blue-500 block">LOVE</span>
          </h1>

          {/* Subtitle */}
          <p className="text-zinc-400 text-base sm:text-lg md:text-xl max-w-md leading-relaxed">
            Download videos and music from YouTube, Instagram, Facebook, X, SoundCloud, Twitch, Reddit, Pinterest, and more with blazing-fast speed.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={() => document.getElementById('downloader')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-xl flex items-center gap-2 transition-all shadow-lg"
            >
              <FiDownload size={20} />
              Start Downloading
            </button>
            <Link to="/working" className="bg-zinc-900/50 border border-zinc-800 hover:bg-zinc-800 text-white font-medium py-3 px-6 rounded-xl flex items-center gap-2 transition-all">
              Watch Demo
              <FiArrowRight size={20} />
            </Link>
          </div>
        </div>

        {/* ========================= */}
        {/* RIGHT COLUMN: 3D CARD     */}
        {/* ========================= */}
        <div className="relative flex justify-center items-center perspective-[1000px]">

          {/* The Tilt Card */}
          <div 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
              transition: rotate.x === 0 && rotate.y === 0 ? 'transform 0.5s ease-out' : 'transform 0.1s ease-out'
            }}
            className="relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-sm bg-[#111113]/80 backdrop-blur-xl border border-[#1f1f23] rounded-3xl p-4 sm:p-6 shadow-2xl z-10 transform-style-3d mx-auto mt-8 md:mt-0"
          >
            {/* Floating Badges */}
            <div className="absolute -left-4 sm:-left-12 top-10 bg-zinc-900 border border-zinc-800 rounded-lg py-1.5 sm:py-2 px-3 sm:px-4 flex items-center gap-2 text-xs sm:text-sm text-white shadow-xl translate-z-[40px]">
              <FiZap size={16} className="text-yellow-500" /> Ultra Fast
            </div>
            <div className="absolute -right-4 sm:-right-8 top-1/2 bg-zinc-900 border border-zinc-800 rounded-lg py-1.5 sm:py-2 px-3 sm:px-4 flex items-center gap-2 text-xs sm:text-sm text-white shadow-xl translate-z-[50px]">
              <MdLocalFireDepartment size={16} className="text-orange-500" /> Trending
            </div>
            <div className="absolute -right-2 sm:-right-4 bottom-16 bg-zinc-900 border border-zinc-800 rounded-lg py-1.5 sm:py-2 px-3 sm:px-4 flex items-center gap-2 text-xs sm:text-sm text-white shadow-xl translate-z-[30px]">
              <FiMusic size={16} className="text-purple-400" /> Lossless Audio
            </div>

            {/* Card Content Top */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-zinc-400 text-xs mb-1">Active Download</p>
                <h3 className="text-white font-bold text-lg">cinematic_video.mp4</h3>
              </div>
              <span className="bg-blue-500/20 text-blue-400 text-xs font-bold px-2 py-1 rounded">8K HDR</span>
            </div>

            {/* Video Thumbnail Placeholder */}
            <div className="w-full h-32 bg-gradient-to-br from-zinc-800 to-[#09090b] rounded-xl flex items-center justify-center border border-zinc-700 mb-6 shadow-inner">
              <FiPlay size={40} className="text-zinc-500 opacity-50" />
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-xs text-zinc-400 mb-2">
                <span>Downloading...</span>
                <span>72%</span>
              </div>
              <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="w-[72%] h-full bg-blue-500 rounded-full"></div>
              </div>
            </div>

            {/* Speed & Quality Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-zinc-900/50 rounded-xl p-3 border border-zinc-800/50">
                <p className="text-zinc-400 text-xs mb-1">Speed</p>
                <p className="text-white font-bold text-2xl">48MB/s</p>
              </div>
              <div className="bg-zinc-900/50 rounded-xl p-3 border border-zinc-800/50">
                <p className="text-zinc-400 text-xs mb-1">Quality</p>
                <p className="text-white font-bold text-2xl">8K</p>
              </div>
            </div>

            {/* Platform Status List */}
            <div className="space-y-3">
              {['YouTube', 'SoundCloud', 'Twitch'].map((platform, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-zinc-800 last:border-0">
                  <span className="text-zinc-300 text-sm font-medium">{platform}</span>
                  <span className="text-blue-400 text-xs font-medium">Ready</span>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* SCROLL DOWN INDICATOR */}
        <div 
          onClick={() => document.getElementById('downloader')?.scrollIntoView({ behavior: 'smooth' })}
          className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer text-zinc-500 hover:text-blue-500 transition-colors animate-bounce z-50"
        >
          <span className="text-[10px] font-semibold tracking-widest uppercase">Scroll Down</span>
          <FiArrowDown size={20} />
        </div>

      </div>
    </div>

    {/* ======================= */}
    {/* DOWNLOADER SECTION      */}
    {/* ======================= */}
    <div id="downloader" className="w-full relative z-10 border-b border-[#1f1f23]">
      <Hero />
    </div>

    {/* ======================= */}
    {/* FEATURES SECTION        */}
    {/* ======================= */}
    <Features />

    <Architecture />
    <TechStack />
    <CTA />
    
      <Footer />

    </div>
  );
};





export default LandingPage;