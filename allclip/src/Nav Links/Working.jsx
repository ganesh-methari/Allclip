import React, { useState, useEffect } from 'react';
import { 
  PlayCircle, 
  Link2, 
  Loader2, 
  Download, 
  CheckCircle, 
  RefreshCw, 
  Film, 
  Music 
} from 'lucide-react';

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
        setTimeout(() => setStep(2), 600); // Move to loading state after typing
      }
    }, 40); // Speed of typing
  };

  // Handle auto-transitions for loading and downloading
  useEffect(() => {
    if (step === 2) {
      // Simulate fetching video metadata (takes 2 seconds)
      const timer = setTimeout(() => setStep(3), 2000);
      return () => clearTimeout(timer);
    }
    if (step === 4) {
      // Simulate download progress bar
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep(5), 500); // Move to success state
            return 100;
          }
          return prev + Math.floor(Math.random() * 10) + 2; // Random jumps for realism
        });
      }, 150);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleDownloadClick = (format) => {
    setSelectedFormat(format);
    setStep(4); // Start downloading
  };

  const resetDemo = () => {
    setStep(0);
    setUrl('');
    setProgress(0);
    setSelectedFormat(null);
  };

  return (
    <div className="bg-[#0b1121] py-16 md:py-24 font-sans text-white border-t border-slate-800/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
            See it in <span className="text-blue-500">Action</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Experience the extraction process right here. No real files will be downloaded.
          </p>
        </div>

        {/* Demo Container */}
        <div className="bg-gradient-to-br from-[#111827] to-[#0d1529] border border-slate-700/50 rounded-3xl p-5 sm:p-8 md:p-12 shadow-[0_0_50px_rgba(37,99,235,0.05)] relative overflow-hidden min-h-[350px] sm:min-h-[400px] flex flex-col justify-center">
          
          {/* Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-blue-500/10 blur-[100px] pointer-events-none"></div>

          {/* STEP 0: IDLE */}
          {step === 0 && (
            <div className="text-center animate-in fade-in zoom-in duration-500">
              <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(37,99,235,0.2)]">
                <PlayCircle size={40} className="text-blue-500 ml-1" />
              </div>
              <h3 className="text-2xl font-bold mb-6">Ready to test the engine?</h3>
              <button 
                onClick={startDemo}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-10 rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:scale-105 active:scale-95"
              >
                Start Interactive Demo
              </button>
            </div>
          )}

          {/* SHARED INPUT BOX (Visible in Step 1 to 5) */}
          {step > 0 && (
            <div className="w-full max-w-2xl mx-auto mb-8 animate-in slide-in-from-bottom-4 duration-500 relative z-10">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Link2 className="text-slate-400" size={20} />
                </div>
                <input 
                  type="text" 
                  value={url}
                  readOnly
                  placeholder="Paste your video or audio link here..."
                  className="w-full bg-[#1e293b]/80 border border-slate-600 text-white rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono text-sm shadow-inner"
                />
                
                {/* Loader Indicator inside input */}
                {step === 2 && (
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                    <Loader2 className="text-blue-400 animate-spin" size={20} />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 2: LOADING METADATA */}
          {step === 2 && (
            <div className="text-center animate-in fade-in duration-300">
              <p className="text-slate-400 font-medium flex items-center justify-center gap-2">
                Bypassing platform restrictions & fetching formats...
              </p>
            </div>
          )}

          {/* STEP 3: OPTIONS SELECTION */}
          {step === 3 && (
            <div className="w-full max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 animate-in slide-in-from-bottom-4 duration-500">
              <button 
                onClick={() => handleDownloadClick('video')}
                className="bg-slate-800/50 hover:bg-blue-900/40 border border-slate-700 hover:border-blue-500/50 p-6 rounded-2xl flex flex-col items-center justify-center gap-3 transition-all group"
              >
                <Film size={32} className="text-blue-400 group-hover:scale-110 transition-transform" />
                <div className="text-center">
                  <p className="font-bold text-white mb-1">1080p Video (MP4)</p>
                  <p className="text-xs text-slate-400">Includes audio • ~45 MB</p>
                </div>
              </button>
              
              <button 
                onClick={() => handleDownloadClick('audio')}
                className="bg-slate-800/50 hover:bg-cyan-900/40 border border-slate-700 hover:border-cyan-500/50 p-6 rounded-2xl flex flex-col items-center justify-center gap-3 transition-all group"
              >
                <Music size={32} className="text-cyan-400 group-hover:scale-110 transition-transform" />
                <div className="text-center">
                  <p className="font-bold text-white mb-1">Lossless Audio (MP3)</p>
                  <p className="text-xs text-slate-400">320kbps • ~5.2 MB</p>
                </div>
              </button>
            </div>
          )}

          {/* STEP 4: DOWNLOADING */}
          {step === 4 && (
            <div className="w-full max-w-2xl mx-auto animate-in fade-in duration-300">
              <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    {selectedFormat === 'video' ? <Film className="text-blue-400" size={20}/> : <Music className="text-cyan-400" size={20}/>}
                    <span className="font-medium">
                      Extracting {selectedFormat === 'video' ? 'Video' : 'Audio'} Chunks...
                    </span>
                  </div>
                  <span className="font-mono text-blue-400 font-bold">{progress}%</span>
                </div>
                
                {/* Progress Bar Track */}
                <div className="w-full h-3 bg-[#0b1121] rounded-full overflow-hidden border border-slate-700/50">
                  {/* Progress Bar Fill */}
                  <div 
                    className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-200 ease-out shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: SUCCESS & RESET */}
          {step === 5 && (
            <div className="text-center animate-in zoom-in duration-500">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/20 rounded-full mb-4">
                <CheckCircle size={32} className="text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Extraction Complete!</h3>
              <p className="text-slate-400 mb-8">
                Your Blob memory object is ready. (Simulated)
              </p>
              
              <button 
                onClick={resetDemo}
                className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-medium py-3 px-6 rounded-xl inline-flex items-center gap-2 transition-all"
              >
                <RefreshCw size={18} />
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