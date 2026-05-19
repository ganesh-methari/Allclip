import React from 'react';
import { FiServer, FiPauseCircle, FiXCircle, FiShield, FiStar, FiGlobe } from 'react-icons/fi';

const Features = () => {
  const features = [
    { icon: <FiServer className="text-blue-500 mb-4" size={32} />, title: "Chunk-by-Chunk Streaming", description: "Uses the native fetch API to download media in byte-chunks rather than loading massive files into RAM." },
    { icon: <FiPauseCircle className="text-blue-500 mb-4" size={32} />, title: "Flawless Pause & Resume", description: "Holds TCP connections open and uses Byte-Range requests to perfectly resume dropped downloads." },
    { icon: <FiXCircle className="text-blue-500 mb-4" size={32} />, title: "Immediate Cancellation", description: "Instantly kill network requests via AbortController to free up your bandwidth on the fly." },
    { icon: <FiShield className="text-blue-500 mb-4" size={32} />, title: "Memory Safe Assembly", description: "Actively manages Blob objects to prevent memory leaks and browser crashes during large downloads." },
    { icon: <FiStar className="text-blue-500 mb-4" size={32} />, title: "Dynamic UI Animations", description: "Beautiful CSS equalizer and shimmer animations for active audio and video extractions." },
    { icon: <FiGlobe className="text-blue-500 mb-4" size={32} />, title: "Global Download Manager", description: "Track all active, paused, and completed downloads globally using a responsive navigation bar." }
  ];

  return (
    <div id="features" className="max-w-6xl mx-auto px-4 sm:px-8 py-16 md:py-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight">Under the <span className="text-blue-500">Hood</span></h2>
        <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
          Not just another basic downloader. AllClip is engineered with professional-grade network controls right in your browser.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div key={index} className="bg-[#111113]/80 border border-[#1f1f23] p-6 sm:p-8 rounded-3xl hover:bg-blue-900/10 hover:border-blue-500/30 transition-all group shadow-lg">
            <div className="transform group-hover:scale-110 group-hover:-translate-y-1 transition-all origin-left duration-300">
              {feature.icon}
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
            <p className="text-zinc-400 leading-relaxed text-sm">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;