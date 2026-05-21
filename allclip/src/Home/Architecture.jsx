import React from 'react';
import { FiZap, FiGitMerge, FiPackage } from 'react-icons/fi';

const Architecture = () => {
  const steps = [
    {
      Icon: FiZap,
      title: '1. Extract',
      description: 'yt-dlp parses the media URL and bypasses platform restrictions to locate the raw CDN links.',
      iconColor: 'text-cyan-400',
      iconBg: 'bg-cyan-500/10',
    },
    {
      Icon: FiGitMerge,
      title: '2. Stream & Merge',
      description: 'Node.js and FFmpeg merge high-quality video and audio on-the-fly, streaming byte-chunks to the client.',
      iconColor: 'text-blue-400',
      iconBg: 'bg-blue-500/10',
      highlighted: true,
    },
    {
      Icon: FiPackage,
      title: '3. Assemble',
      description: 'React dynamically stitches the chunks into a Blob memory object for a safe, instant hard-drive save.',
      iconColor: 'text-emerald-400',
      iconBg: 'bg-emerald-500/10',
    },
  ];

  return (
    <div id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-8 py-16 md:py-24 border-t border-zinc-800/50 w-full">
      <div className="flex flex-col md:flex-row gap-16 items-center">

        <div className="w-full md:w-1/3 space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
            The Engine <br/>
            <span className="text-blue-500">Behind the Magic.</span>
          </h2>
          <p className="text-zinc-400 leading-relaxed">
            Standard downloaders force the server to hold the entire file. AllClip opens a direct pipeline between the extraction engine and your local browser memory.
          </p>
        </div>

        <div className="w-full md:w-2/3 relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-zinc-800 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {steps.map(({ Icon, title, description, iconColor, iconBg, highlighted }, i) => (
              <div
                key={i}
                className={`bg-[#111113] p-6 rounded-2xl shadow-xl relative border ${
                  highlighted ? 'border-blue-500/50 md:-translate-y-4' : 'border-zinc-800'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${iconBg}`}>
                  <Icon className={iconColor} size={24} />
                </div>
                <h3 className="text-white font-bold mb-2">{title}</h3>
                <p className="text-zinc-500 text-sm">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Architecture;
