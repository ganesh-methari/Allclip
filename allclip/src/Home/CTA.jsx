import React from 'react';
import { FiGithub } from 'react-icons/fi';

const CTA = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 pb-24 w-full">
      <div className="bg-[#111113] border border-zinc-800 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready to test the network streams?
        </h2>
        <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
          Clone the repository, set up your local environment, and see how TCP backpressure handles heavy media downloads.
        </p>
        <a 
          href="https://github.com/ganesh-methari/AllClipFrontend" 
          target="_blank" 
          rel="noreferrer"
          className="bg-white text-[#09090b] hover:bg-zinc-200 font-bold py-4 px-8 rounded-xl inline-flex items-center gap-3 transition-all shadow-md"
        >
          <FiGithub size={24} />
          View Source on GitHub
        </a>
      </div>
    </div>
  );
};

export default CTA;