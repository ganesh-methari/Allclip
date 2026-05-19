import React from 'react';
import { FiTerminal, FiCode, FiDatabase, FiServer } from 'react-icons/fi';

const TechStack = () => {
  return (
    <div id="tech-stack" className="bg-[#111113] border-y border-zinc-800/50 py-16 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <p className="text-center text-zinc-500 font-medium tracking-widest uppercase text-sm mb-8">
          Powered by modern web technologies
        </p>
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {[
            { name: 'React 18', icon: <FiCode size={20}/>, color: 'text-cyan-400' },
            { name: 'Node.js', icon: <FiServer size={20}/>, color: 'text-green-500' },
            { name: 'Tailwind CSS', icon: <FiCode size={20}/>, color: 'text-teal-400' },
            { name: 'FFmpeg', icon: <FiDatabase size={20}/>, color: 'text-zinc-300' },
            { name: 'yt-dlp (Python)', icon: <FiTerminal size={20}/>, color: 'text-yellow-400' },
          ].map((tech, i) => (
            <div key={i} className="flex items-center gap-3 bg-zinc-900 border border-zinc-800/50 px-5 py-3 rounded-full shadow-lg hover:border-zinc-700 transition-colors cursor-default">
              <span className={tech.color}>{tech.icon}</span>
              <span className="text-zinc-300 font-medium">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStack;