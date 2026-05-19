import React from 'react';
import { Timer, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog = () => {
  return (
    <div className="min-h-screen bg-[#0b1121] flex flex-col items-center justify-center p-4 sm:p-6 text-center border-t border-slate-800/50 w-full overflow-hidden">
      
      {/* Animated Icon */}
      <div className="bg-blue-500/10 p-6 rounded-full mb-8 shadow-[0_0_50px_rgba(59,130,246,0.2)] border border-blue-500/20 relative">
        <Timer size={56} className="text-blue-400 animate-pulse relative z-10" />
      </div>

      {/* Text Content */}
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
        Our Blog is <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Brewing.</span>
      </h1>
      <p className="text-slate-400 max-w-xl text-lg md:text-xl mb-12 leading-relaxed">
        We're busy writing awesome guides, tips on media extraction, and updates about AllClip. Check back soon for some amazing content!
      </p>

      <Link to="/" className="inline-flex items-center gap-3 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg">
        <ArrowLeft size={20} />
        Back to Home
      </Link>
    </div>
  );
};

export default Blog;