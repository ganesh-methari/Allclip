import React from 'react';
import { FiTerminal, FiHardDrive, FiGitMerge } from 'react-icons/fi';

const Architecture = () => {
  return (
    <div id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-8 py-16 md:py-24 border-t border-zinc-800/50 w-full">
      <div className="flex flex-col md:flex-row gap-16 items-center">
        
        {/* Left Text */}
        <div className="w-full md:w-1/3 space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
            The Engine <br/>
            <span className="text-blue-500">Behind the Magic.</span>
          </h2>
          <p className="text-zinc-400 leading-relaxed">
            Standard downloaders force the server to hold the entire file. AllClip opens a direct pipeline between the extraction engine and your local browser memory.
          </p>
        </div>

        {/* Right Visual Flow */}
        <div className="w-full md:w-2/3 relative">
          {/* Connection Line behind boxes */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[2px] bg-zinc-800 -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            <div className="bg-[#111113] border border-zinc-800 p-6 rounded-2xl shadow-xl relative">
              <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center mb-4 border border-zinc-700">
                <FiTerminal className="text-cyan-400" size={24} />
              </div>
              <h3 className="text-white font-bold mb-2">1. Extract</h3>
              <p className="text-zinc-500 text-sm">yt-dlp parses the media URL and bypasses platform restrictions to locate the raw CDN links.</p>
            </div>
            <div className="bg-[#111113] border border-blue-500/50 p-6 rounded-2xl shadow-xl relative transform md:-translate-y-4">
              <div className="w-12 h-12 bg-blue-900/50 rounded-xl flex items-center justify-center mb-4 border border-blue-500/50">
                <FiGitMerge className="text-blue-400" size={24} />
              </div>
              <h3 className="text-white font-bold mb-2">2. Stream & Merge</h3>
              <p className="text-zinc-500 text-sm">Node.js and FFmpeg merge high-quality video and audio on-the-fly, streaming byte-chunks to the client.</p>
            </div>
            <div className="bg-[#111113] border border-zinc-800 p-6 rounded-2xl shadow-xl relative">
              <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center mb-4 border border-zinc-700">
                <FiHardDrive className="text-blue-400" size={24} />
              </div>
              <h3 className="text-white font-bold mb-2">3. Assemble</h3>
              <p className="text-zinc-500 text-sm">React dynamically stitches the chunks into a Blob memory object for a safe, instant hard-drive save.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Architecture;