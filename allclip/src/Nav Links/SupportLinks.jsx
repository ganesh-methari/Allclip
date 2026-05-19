import React, { useState } from 'react';
import { Search, ArrowRight, CheckCircle2 } from 'lucide-react';
import { 
  FaYoutube, 
  FaInstagram, 
  FaTwitter, 
  FaFacebookF, 
  FaRedditAlien,
  FaVimeoV,
  FaSoundcloud,
  FaTwitch,
  FaPinterestP
} from 'react-icons/fa';

const SupportedSites = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const platforms = [
    { name: "YouTube", icon: <FaYoutube size={40} />, color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20", type: "Video & Audio", status: "Active" },
    { name: "Instagram", icon: <FaInstagram size={40} />, color: "text-pink-500", bg: "bg-pink-500/10", border: "border-pink-500/20", type: "Video, Reels & Audio", status: "Active" },
    { name: "X (Twitter)", icon: <FaTwitter size={40} />, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20", type: "Video & GIF", status: "Active" },
    { name: "Facebook", icon: <FaFacebookF size={40} />, color: "text-blue-600", bg: "bg-blue-600/10", border: "border-blue-600/20", type: "Video & Audio", status: "Active" },
    { name: "Vimeo", icon: <FaVimeoV size={40} />, color: "text-sky-400", bg: "bg-sky-400/10", border: "border-sky-400/20", type: "Video Only", status: "Active" },
    { name: "Reddit", icon: <FaRedditAlien size={40} />, color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20", type: "Video Only", status: "Active" },
    { name: "SoundCloud", icon: <FaSoundcloud size={40} />, color: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400/20", type: "Audio Only", status: "Active" },
    { name: "Twitch", icon: <FaTwitch size={40} />, color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20", type: "Video & Clips", status: "Active" },
    { name: "Pinterest", icon: <FaPinterestP size={40} />, color: "text-red-600", bg: "bg-red-600/10", border: "border-red-600/20", type: "Video & GIF", status: "Active" }
  ];

  // Search Filter Logic
  const filteredPlatforms = platforms.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0b1121] font-sans text-white pt-24 md:pt-32 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6">
            Supported <span className="text-blue-500">Sites</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed mb-10">
            AllClip seamlessly extracts media from the most popular networks. Search below to see what formats we support for your favorite platform.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="text-slate-500" size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Search for a platform (e.g., YouTube, TikTok)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#111827] border border-slate-700 text-white rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-xl"
            />
          </div>
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPlatforms.map((platform, index) => (
            <div 
              key={index} 
              className="bg-[#111827] hover:bg-slate-800/80 border border-slate-800 hover:border-slate-600 rounded-3xl p-6 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-8">
                {/* Brand Logo inside a colored box */}
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${platform.bg} ${platform.border} border`}>
                  <div className={`${platform.color} transform group-hover:scale-110 transition-transform duration-300`}>
                    {platform.icon}
                  </div>
                </div>
                
                {/* Active Status Pill */}
                <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-medium border border-emerald-500/20">
                  <CheckCircle2 size={12} />
                  {platform.status}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{platform.name}</h3>
                <p className="text-slate-400 text-sm mb-6">{platform.type}</p>
                
                <div className="flex items-center text-blue-400 text-sm font-medium group-hover:text-blue-300 transition-colors">
                  Try it out <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (If search yields no results) */}
        {filteredPlatforms.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-2xl font-bold text-slate-300 mb-2">Platform not found</h3>
            <p className="text-slate-500">We might support it! Paste the link in the downloader to test it out.</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default SupportedSites;