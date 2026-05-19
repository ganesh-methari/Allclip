import React from 'react';
import { FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-[#09090b] border-t border-zinc-800/80 pt-16 pb-8 font-sans w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Top Section: Links & Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Column 1: Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-lg shadow-md">
                A
              </div>
              <span className="font-bold text-white text-xl tracking-wide">AllClip</span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Advanced media downloader leveraging native browser streams, TCP backpressure, and byte-range requests for a professional-grade experience.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 text-zinc-400">
              <a href="#" className="hover:text-blue-400 transition-colors"><FiGithub size={20} /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><FiLinkedin size={20} /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><FiTwitter size={20} /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><FiMail size={20} /></a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:justify-self-center">
            <h4 className="text-white font-semibold mb-6">Project Links</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">GitHub Repository</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Architecture Flow</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">API Endpoints</a></li>
            </ul>
          </div>

          {/* Column 3: Tech Stack */}
          <div className="md:justify-self-end">
            <h4 className="text-white font-semibold mb-6">Built With</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li>React 18 & Vite</li>
              <li>Node.js & Express</li>
              <li>Tailwind CSS</li>
              <li>FFmpeg & yt-dlp</li>
            </ul>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;