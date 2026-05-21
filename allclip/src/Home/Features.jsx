import React from 'react';
import { FiServer, FiPauseCircle, FiXCircle, FiShield, FiStar, FiGlobe } from 'react-icons/fi';

const Features = () => {
  const features = [
    {
      Icon: FiServer,
      title: "Handles Big Files",
      description: "Downloads large videos in small pieces, so your browser doesn't slow down or run out of memory.",
      iconColor: "text-indigo-400",
      iconBg: "bg-indigo-500/10",
    },
    {
      Icon: FiPauseCircle,
      title: "Pause & Resume",
      description: "Pause a download anytime and pick it back up later — even after closing the tab.",
      iconColor: "text-amber-400",
      iconBg: "bg-amber-500/10",
    },
    {
      Icon: FiXCircle,
      title: "Cancel Instantly",
      description: "Hit cancel and the download stops right away. No waiting, no stuck progress bars.",
      iconColor: "text-rose-400",
      iconBg: "bg-rose-500/10",
    },
    {
      Icon: FiShield,
      title: "Won't Crash Your Browser",
      description: "Built to handle hours of video and huge audio files without freezing or eating up your RAM.",
      iconColor: "text-emerald-400",
      iconBg: "bg-emerald-500/10",
    },
    {
      Icon: FiStar,
      title: "Live Progress",
      description: "See exactly what's happening with smooth animations for audio bars and video downloads.",
      iconColor: "text-fuchsia-400",
      iconBg: "bg-fuchsia-500/10",
    },
    {
      Icon: FiGlobe,
      title: "All Your Downloads in One Place",
      description: "Check active, paused, and finished downloads from a single panel at the top of the page.",
      iconColor: "text-cyan-400",
      iconBg: "bg-cyan-500/10",
    }
  ];

  return (
    <div id="features" className="max-w-6xl mx-auto px-6 sm:px-8 py-20 md:py-28 font-sans">

      {/* Header Section */}
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-3xl md:text-5xl font-semibold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70 mb-6 tracking-tight">
          Under the <span className="text-blue-500">Hood</span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed font-light">
          AllClip handles the boring stuff — big files, dropped connections, browser limits — so downloading just works.
        </p>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const { Icon, title, description, iconColor, iconBg } = feature;

          return (
            <div
              key={index}
              className="bg-white/2 border border-white/4 p-8 rounded-3xl backdrop-blur-sm"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${iconBg}`}>
                <Icon className={iconColor} size={26} strokeWidth={2} />
              </div>

              <h3 className="text-lg font-medium text-slate-100 mb-3 tracking-wide">
                {title}
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm font-light">
                {description}
              </p>
            </div>
          );
        })}
      </div>

    </div>
  );
};
export default Features;
