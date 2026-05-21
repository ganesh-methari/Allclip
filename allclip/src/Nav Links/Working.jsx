import React, { useState, useEffect } from 'react';
import {
  FiZap,
  FiArrowRight,
  FiLink2,
  FiLoader,
  FiVideo,
  FiMusic,
  FiCheck,
  FiRotateCcw
} from 'react-icons/fi';

const Working = () => {
  // Step states: 0: Idle, 1: Pasting, 2: Loading, 3: Options, 4: Downloading, 5: Success
  const [step, setStep] = useState(0);
  const [url, setUrl] = useState('');
  const [progress, setProgress] = useState(0);
  const [selectedFormat, setSelectedFormat] = useState(null);

  const demoUrl = "https://youtube.com/watch?v=allclip_masterclass";

  // Trigger typing animation
  const startDemo = () => {
    setStep(1);
    setUrl('');
    let i = 0;
    const typingInterval = setInterval(() => {
      setUrl(demoUrl.slice(0, i + 1));
      i++;
      if (i === demoUrl.length) {
        clearInterval(typingInterval);
        setTimeout(() => setStep(2), 600);
      }
    }, 40);
  };

  // Handle auto-transitions
  useEffect(() => {
    if (step === 2) {
      const timer = setTimeout(() => setStep(3), 2000);
      return () => clearTimeout(timer);
    }
    if (step === 4) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep(5), 500);
            return 100;
          }
          return prev + Math.floor(Math.random() * 10) + 2;
        });
      }, 150);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleDownloadClick = (format) => {
    setSelectedFormat(format);
    setStep(4);
  };

  const resetDemo = () => {
    setStep(0);
    setUrl('');
    setProgress(0);
    setSelectedFormat(null);
  };

  return (
    <div className="relative bg-[#040713] py-24 md:py-32 font-sans text-slate-200 overflow-hidden">
      
      {/* Soft Ambient Light Effects */}
      <div className="absolute top-[20%] left-[10%] w-[500px] h-[400px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[300px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter mb-5 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
            See it in <span className="text-blue-500">Action</span>
          </h2>
          <p className="text-slate-400 text-lg font-light">
            Experience the extraction process right here. No real files will be downloaded.
          </p>
        </div>

        {/* Demo Window (Glassmorphism Card) */}
        <div className="bg-white/[0.02] border border-white/[0.04] backdrop-blur-xl rounded-[2rem] p-6 sm:p-10 md:p-14 shadow-2xl relative min-h-[380px] sm:min-h-[420px] flex flex-col justify-center transition-all duration-500">
          
          {/* STEP 0: IDLE */}
          {step === 0 && (
            <div className="text-center animate-in fade-in zoom-in-95 duration-500 ease-out flex flex-col items-center">
              <div className="w-20 h-20 bg-blue-600/10 rounded-2xl border border-blue-500/10 rounded-2xl border border-blue-500/20 flex items-center justify-center mb-8">
                <FiZap size={32} className="text-white-400" strokeWidth={1.75} />
              </div>
              <h3 className="text-2xl font-medium mb-8 tracking-tight text-white">Ready to test the engine?</h3>
              <button
                onClick={startDemo}
                className="group flex items-center gap-3 bg-white text-[#040713] font-medium py-3 px-8 rounded-xl transition-all duration-300 hover:bg-slate-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                Start Interactive Demo
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          )}

          {/* SHARED INPUT BOX (Steps 1-5) */}
          {step > 0 && (
            <div className="w-full max-w-2xl mx-auto mb-10 animate-in slide-in-from-bottom-8 duration-500 fade-in ease-out relative z-10">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <FiLink2 className="text-slate-500 group-focus-within:text-blue-400 transition-colors" size={18} />
                </div>
                <input 
                  type="text" 
                  value={url}
                  readOnly
                  placeholder="Paste your video or audio link here..."
                  className="w-full bg-[#040713]/50 border border-white/[0.08] text-slate-300 rounded-2xl pl-12 pr-12 py-4 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.02] transition-all font-mono text-sm tracking-wide shadow-inner"
                />
                
                {/* Spinner inside input */}
                {step === 2 && (
                  <div className="absolute inset-y-0 right-0 pr-5 flex items-center">
                    <FiLoader className="text-blue-400 animate-spin" size={18} />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 2: LOADING METADATA */}
          {step === 2 && (
            <div className="text-center animate-in fade-in duration-500">
              <p className="text-slate-400 text-sm font-light tracking-wide flex items-center justify-center gap-2">
               Fetching metadata & fetching formats...
              </p>
            </div>
          )}

          {/* STEP 3: FORMAT OPTIONS */}
          {step === 3 && (
            <div className="w-full max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 animate-in slide-in-from-bottom-8 fade-in duration-500 ease-out">
              
              {/* Video Option Card */}
              <button 
                onClick={() => handleDownloadClick('video')}
                className="group bg-[#040713]/40 border border-white/[0.05] hover:bg-indigo-500/[0.03] hover:border-indigo-500/30 p-6 rounded-3xl flex flex-col items-center justify-center gap-4 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-500 ease-out">
                  <FiVideo size={24} className="text-indigo-400" />
                </div>
                <div className="text-center">
                  <p className="font-medium text-slate-200 mb-1">1080p Video (MP4)</p>
                  <p className="text-xs text-slate-500 font-light">Includes audio • ~45 MB</p>
                </div>
              </button>
              
              {/* Audio Option Card */}
              <button 
                onClick={() => handleDownloadClick('audio')}
                className="group bg-[#040713]/40 border border-white/[0.05] hover:bg-fuchsia-500/[0.03] hover:border-fuchsia-500/30 p-6 rounded-3xl flex flex-col items-center justify-center gap-4 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-fuchsia-500/10 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-500 ease-out">
                  <FiMusic size={24} className="text-fuchsia-400" />
                </div>
                <div className="text-center">
                  <p className="font-medium text-slate-200 mb-1">Lossless Audio (MP3)</p>
                  <p className="text-xs text-slate-500 font-light">320kbps • ~5.2 MB</p>
                </div>
              </button>

            </div>
          )}

          {/* STEP 4: DOWNLOADING */}
          {step === 4 && (
            <div className="w-full max-w-xl mx-auto animate-in fade-in zoom-in-95 duration-300">
              <div className="bg-[#040713]/40 border border-white/[0.05] p-8 rounded-3xl backdrop-blur-md">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${selectedFormat === 'video' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-fuchsia-500/10 text-fuchsia-400'}`}>
                      {selectedFormat === 'video' ? <FiVideo size={16}/> : <FiMusic size={16}/>}
                    </div>
                    <span className="font-medium text-slate-300 text-sm tracking-wide">
                      Extracting {selectedFormat === 'video' ? 'Video' : 'Audio'} Chunks...
                    </span>
                  </div>
                  <span className="font-mono text-sm text-slate-400">{progress}%</span>
                </div>
                
                {/* Ultra-minimal Progress Track */}
                <div className="w-full h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-200 ease-out ${selectedFormat === 'video' ? 'bg-indigo-500' : 'bg-fuchsia-500'}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: SUCCESS & RESET */}
          {step === 5 && (
            <div className="text-center animate-in zoom-in-95 duration-500 ease-out flex flex-col items-center">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/20">
                <FiCheck size={30} className="text-emerald-400" strokeWidth={2.5} />
              </div>
              <h3 className="text-xl font-medium text-white mb-2 tracking-tight">Extraction Complete!</h3>
              <p className="text-slate-400 text-sm font-light mb-8">
                Your file is ready to save to disk.
              </p>
              
              <button 
                onClick={resetDemo}
                className="group text-sm bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.05] text-slate-300 py-2.5 px-6 rounded-xl inline-flex items-center gap-2 transition-all duration-300"
              >
                <FiRotateCcw size={14} className="group-hover:-rotate-180 transition-transform duration-500 ease-out" />
                Reset Demo
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Working;