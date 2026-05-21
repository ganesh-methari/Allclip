import React from 'react';
import { Link } from 'react-router-dom';
import { FiCoffee, FiChevronLeft } from 'react-icons/fi';

const Blog = () => {
  return (
    <div className="relative min-h-screen bg-[#040713] flex flex-col items-center justify-center p-6 text-center font-sans overflow-hidden">
      
      {/* Soft Ambient Light Effects */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[600px] h-[500px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-[-10%] right-[20%] w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Glassmorphic Icon Container */}
        <div className="w-20 h-20bg-white/[0.02]  backdrop-blur-xl shadow-2xl flex items-center justify-center mb-10">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-black/20 border border-white/10">
            <FiCoffee size={24} className="text-white bg-black " strokeWidth={1.5} />
          </div>
        </div>

        {/* Typography */}
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
          Our Blog is <span className="text-blue-500">Brewing.</span>
        </h1>
        
        <p className="text-slate-400 max-w-xl text-lg font-light leading-relaxed mb-12">
          We're busy writing awesome guides, tips on media extraction, and updates about AllClip. Check back soon for some amazing content!
        </p>

        {/* Premium Button */}
        <Link 
          to="/" 
          className="group inline-flex items-center justify-center gap-3 px-6 py-3 text-sm font-medium text-white bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/20 rounded-xl transition-all duration-300 ease-out shadow-sm"
        >
          <FiChevronLeft className="w-4 h-4 transition-transform duration-300 ease-out group-hover:-translate-x-1 text-slate-300" />
          Back to Home
        </Link>
        
      </div>
    </div>
  );
};

export default Blog;