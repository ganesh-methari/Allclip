import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
    FiDownloadCloud, 
    FiDownload, 
    FiMusic, 
    FiVideo, 
    FiCheckCircle, 
    FiLoader, 
    FiTrash2, 
    FiX, 
    FiAlertCircle, 
    FiPauseCircle,
    FiPlayCircle,
    FiXCircle
} from "react-icons/fi";
import { useTheme } from './ThemeContext';
import { useDownloads } from './DownloadContext';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [showDownloads, setShowDownloads] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isHidden, setIsHidden] = useState(false);
    const lastScrollY = useRef(0);
    const { downloads, clearCompleted, handleStatusChange, cancelDownload } = useDownloads();
    const { isDark, colors, currentColors } = useTheme();
    const navItems = [
        { name: 'How It Works', href: '/working' },
        { name: 'Supported Sites', href: '/supported' },
        // { name: 'Batch Download', href: '#' },
        { name: 'Blog', href: '/blog' }
    ];

    // Check if any item is currently downloading
    const isDownloading = downloads.some(d => d.status === 'downloading');
    const musicDownloads = downloads.filter(d => d.type === 'music');
    const videoDownloads = downloads.filter(d => d.type === 'video');

    // Scroll listener — glass effect + hide on scroll down, show on scroll up
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const scrollDiff = currentScrollY - lastScrollY.current;

            setIsScrolled(currentScrollY > 20);

            // Hide on scroll down, show on scroll up — only past 80px
            if (currentScrollY < 80) {
                setIsHidden(false);
            } else if (scrollDiff > 5) {
                setIsHidden(true);
            } else if (scrollDiff < -5) {
                setIsHidden(false);
            }

            // Auto-close menus on significant scroll
            if (Math.abs(scrollDiff) > 30) {
                setMenuOpen(false);
                setShowDownloads(false);
            }

            lastScrollY.current = currentScrollY;
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Always show navbar when any menu is open
    useEffect(() => {
        if (menuOpen || showDownloads) setIsHidden(false);
    }, [menuOpen, showDownloads]);

    const handleNavClick = (e, href) => {
        if (href.startsWith('#') && href.length > 1) {
            e.preventDefault();
            const element = document.getElementById(href.substring(1));
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
            setMenuOpen(false); // Close mobile menu if it's open
        }
    };

    const DownloadItem = ({ item }) => {
        const isMusic = item.type === 'music';
        const isVideo = item.type === 'video';
        const isItemDownloading = item.status === 'downloading';
        const isItemFailed = item.status === 'failed';
        const isItemCompleted = item.status === 'completed';
        const isItemPaused = item.status === 'paused';
        const isItemCancelled = item.status === 'cancelled';

        return (
            <div className={`relative p-3 mb-2 rounded-xl border flex items-center gap-3 overflow-hidden transition-all duration-300 hover:scale-[1.02]
                ${isDark ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-black/5 border-black/10 hover:bg-black/10'}
                ${isItemDownloading && isDark ? 'shadow-[0_0_10px_rgba(59,130,246,0.1)] border-blue-500/20' : ''}
                ${isItemFailed ? 'border-red-500/30' : ''}
            `}>
                {/* Shimmer Effect for Video */}
                {isVideo && isItemDownloading && (
                    <div className="shimmer-overlay absolute inset-0 pointer-events-none opacity-20"></div>
                )}

                {/* Icon Wrapper */}
                <div className={`relative flex items-center justify-center w-10 h-10 rounded-lg shrink-0
                    ${isItemCompleted ? 'bg-green-500/20 text-green-500' : ''}
                    ${isItemFailed ? 'bg-red-500/20 text-red-500' : ''}
                    ${isItemDownloading || isItemPaused || isItemCancelled ? 'bg-blue-500/20 text-blue-500' : ''}
                `}>
                    {isMusic ? <FiMusic size={18} /> : <FiVideo size={18} />}
                    
                    {/* Equalizer for Music */}
                    {isMusic && isItemDownloading && (
                        <div className="absolute bottom-1 right-1 flex items-end gap-[1px] h-3">
                            <div className="w-[2px] bg-blue-400 eq-bar"></div>
                            <div className="w-[2px] bg-blue-400 eq-bar" style={{ animationDelay: '0.2s' }}></div>
                            <div className="w-[2px] bg-blue-400 eq-bar" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                    )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 z-10">
                    <h4 className="text-sm font-medium truncate mb-1" style={{ color: currentColors.text }}>
                        {item.name}
                    </h4>
                    
                    {/* Progress Bar */}
                    <div className="h-1.5 w-full bg-gray-600/30 rounded-full overflow-hidden mb-1.5">
                        <div 
                            className={`h-full rounded-full transition-all duration-500
                                ${isItemDownloading ? 'bg-blue-500' : ''}
                                ${isItemCompleted ? 'bg-green-500' : ''}
                                ${isItemFailed ? 'bg-red-500' : ''}
                                ${isItemPaused ? 'bg-yellow-500' : ''}
                                ${isItemCancelled ? 'bg-gray-500' : ''}
                            `}
                            style={{ width: `${item.progress}%` }}
                        ></div>
                    </div>
                    
                    {/* Meta info */}
                    <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-wider" style={{ color: currentColors.secondary }}>
                        <div className="flex items-center gap-1.5">
                            {isItemDownloading && <span className="text-blue-500 flex items-center gap-1"><FiLoader className="animate-spin" /> Downloading</span>}
                            {isItemCompleted && <span className="text-green-500 flex items-center gap-1"><FiCheckCircle /> Completed</span>}
                            {isItemFailed && <span className="text-red-500 flex items-center gap-1"><FiAlertCircle /> Failed</span>}
                            {isItemPaused && <span className="text-yellow-500 flex items-center gap-1"><FiPauseCircle /> Paused</span>}
                            {isItemCancelled && <span className="text-gray-500 flex items-center gap-1"><FiXCircle /> Cancelled</span>}
                            
                            {isItemDownloading && <span>• {item.speed}</span>}
                        </div>
                        {isItemDownloading && <span>ETA: {item.eta}</span>}
                        {isItemCompleted && <span>100%</span>}
                        {isItemFailed && <span>{item.progress}%</span>}
                        {isItemPaused && <span>{item.progress}%</span>}
                        {isItemCancelled && <span>-</span>}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 z-10">
                    {isItemDownloading && (
                        <>
                            <button onClick={() => handleStatusChange(item.id, 'paused')} className="p-1.5 rounded-full hover:bg-white/10 transition-colors" title="Pause">
                                <FiPauseCircle size={16} style={{ color: currentColors.text }} />
                            </button>
                            <button onClick={() => cancelDownload(item.id)} className="p-1.5 rounded-full hover:bg-red-500/20 transition-colors" title="Cancel">
                                <FiX size={16} className="text-red-400" />
                            </button>
                        </>
                    )}
                    {isItemPaused && (
                        <button onClick={() => handleStatusChange(item.id, 'downloading')} className="p-1.5 rounded-full hover:bg-white/10 transition-colors" title="Resume">
                            <FiPlayCircle size={16} style={{ color: currentColors.text }} />
                        </button>
                    )}
                    {isItemFailed && (
                        <button onClick={() => handleStatusChange(item.id, 'downloading')} className="p-1.5 rounded-full hover:bg-white/10 transition-colors" title="Retry">
                            <FiPlayCircle size={16} className="text-red-400" />
                        </button>
                    )}
                </div>
            </div>
        );
    };

    return (
        <>
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');
                    * {
                        font-family: "Geist", sans-serif;
                    }
                    
                    /* Equalizer Animation */
                    @keyframes eq {
                        0%, 100% { height: 3px; }
                        50% { height: 10px; }
                    }
                    .eq-bar {
                        animation: eq 1s ease-in-out infinite;
                        border-radius: 2px;
                    }
                    
                    /* Shimmer Overlay */
                    @keyframes shimmer {
                        0% { transform: translateX(-100%); }
                        100% { transform: translateX(100%); }
                    }
                    .shimmer-overlay {
                        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
                        animation: shimmer 2s infinite;
                        width: 100%;
                        height: 100%;
                    }

                    /* Custom Scrollbar for Dropdown */
                    .custom-scrollbar::-webkit-scrollbar {
                        width: 6px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-track {
                        background: transparent;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb {
                        background: rgba(150, 150, 150, 0.3);
                        border-radius: 10px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                        background: rgba(150, 150, 150, 0.5);
                    }
                `}
            </style>

            {/* Invisible overlay — captures outside clicks without dimming the page (so the dropdown's own backdrop-filter stays visible) */}
            {showDownloads && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowDownloads(false)}
                />
            )}

            <nav className={`px-4 sm:px-6 md:px-12 lg:px-24 xl:px-40 py-4 flex items-center justify-between sticky top-0 w-full z-50
                ${isScrolled ? 'backdrop-blur-xl shadow-2xl' : ''}
                ${isDownloading ? 'border-b border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.15)]' : (isScrolled ? 'border-b' : 'border-b border-transparent')}
            `}
            style={{
                backgroundColor: isScrolled ? (isDark ? 'rgba(12, 4, 20, 0.75)' : 'rgba(255, 255, 255, 0.85)') : currentColors.bg,
                borderColor: isDownloading ? '' : (isScrolled ? currentColors.border : 'transparent'),
                transform: isHidden ? 'translateY(-110%)' : 'translateY(0)',
                transition: 'transform 0.3s ease, background-color 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
                willChange: 'transform',
            }}>
                
                {/* Brand Logo */}
                <Link to="/">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                        <FiDownloadCloud className="text-2xl" style={{ color: currentColors.text }} />
                        <span className="text-lg sm:text-xl font-bold" style={{ color: currentColors.text }}>AllClip</span>
                    </div>
                </Link>

                {/* Desktop Nav Links */}
                <div className="hidden md:flex items-center rounded-full px-1 py-1 gap-2 border"
                    style={{ backgroundColor: isDark ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.5)', borderColor: currentColors.border }}
                >
                    {navItems.map((item) => (
                        <Link 
                            key={item.name} 
                            to={item.href}
                            onClick={(e) => {
                                if (item.href.startsWith('#')) handleNavClick(e, item.href);
                            }}
                            className="px-4 py-1.5 rounded-full text-sm transition-colors hover:bg-white/10" 
                            style={{ color: currentColors.secondary }}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-2 sm:gap-3">
                    
                    {/* Downloads Button */}
                    <div className="static md:relative">
                        <button 
                            type="button"
                            onClick={() => setShowDownloads(!showDownloads)}
                            className={`relative p-2.5 rounded-full border transition-all cursor-pointer overflow-hidden
                                ${isDownloading ? 'border-blue-500/50 bg-blue-500/10' : 'hover:bg-white/5'}
                            `}
                            style={{ 
                                backgroundColor: isDownloading ? '' : (isDark ? colors.dark.card : colors.light.card), 
                                borderColor: isDownloading ? '' : currentColors.border 
                            }}
                        >
                            {showDownloads ? (
                                <FiX size={20} style={{ color: currentColors.text }} />
                            ) : (
                                <FiDownload size={20} className={`${isDownloading ? 'text-blue-400 animate-pulse' : ''}`} style={{ color: !isDownloading ? currentColors.text : undefined }} />
                            )}
                            
                            {/* Active Green Dot */}
                            {isDownloading && !showDownloads && (
                                <span className="absolute top-1 right-1 flex h-2.5 w-2.5">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
                                </span>
                            )}
                        </button>

                        {/* Downloads Dropdown */}
                        {showDownloads && (
                            <div
                                className={`absolute top-[72px] left-4 right-4 md:top-14 md:left-auto md:right-0 md:w-[400px] rounded-2xl border shadow-2xl overflow-hidden transition-all origin-top-right animate-in fade-in zoom-in duration-200 z-50`}
                                style={{
                                    backgroundColor: isDark ? 'rgba(12, 4, 20, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                                    backdropFilter: 'blur(40px) saturate(180%)',
                                    WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                                    borderColor: currentColors.border,
                                    isolation: 'isolate'
                                }}
                            >
                                {/* Dropdown Header */}
                                <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: currentColors.border }}>
                                    <h3 className="font-bold text-lg flex items-center gap-2" style={{ color: currentColors.text }}>
                                        Downloads
                                        {isDownloading && <FiLoader className="animate-spin text-blue-500" size={16} />}
                                    </h3>
                                    <div className="flex items-center gap-2">
                                        <button 
                                            onClick={clearCompleted}
                                            className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors hover:bg-red-500/10 hover:text-red-500"
                                            style={{ color: currentColors.secondary }}
                                            title="Clear Completed"
                                        >
                                            <FiTrash2 size={12} /> Clear
                                        </button>
                                        <button onClick={() => setShowDownloads(false)} className="p-1 rounded-full hover:bg-white/10 transition" style={{ color: currentColors.secondary }}>
                                            <FiX size={18} />
                                        </button>
                                    </div>
                                </div>

                                {/* Dropdown Body - Scrollable */}
                                <div className="max-h-[60vh] md:max-h-[400px] overflow-y-auto custom-scrollbar p-3">
                                    {downloads.length === 0 ? (
                                        <div className="py-12 flex flex-col items-center justify-center text-center opacity-60">
                                            <FiDownloadCloud size={48} className="mb-4" style={{ color: currentColors.secondary }} />
                                            <p style={{ color: currentColors.text }}>No downloads yet.</p>
                                            <p className="text-sm mt-1" style={{ color: currentColors.secondary }}>Your recent downloads will appear here.</p>
                                        </div>
                                    ) : (
                                        <>
                                            {/* Music Group */}
                                            {musicDownloads.length > 0 && (
                                                <div className="mb-4">
                                                    <div className="flex items-center gap-2 px-2 mb-2 text-xs font-bold uppercase tracking-widest" style={{ color: currentColors.secondary }}>
                                                        <FiMusic /> Audio
                                                    </div>
                                                    {musicDownloads.map(d => (
                                                        <DownloadItem key={d.id} item={d} />
                                                    ))}
                                                </div>
                                            )}
                                            
                                            {/* Video Group */}
                                            {videoDownloads.length > 0 && (
                                                <div>
                                                    <div className="flex items-center gap-2 px-2 mb-2 text-xs font-bold uppercase tracking-widest" style={{ color: currentColors.secondary }}>
                                                        <FiVideo /> Video
                                                    </div>
                                                    {videoDownloads.map(d => (
                                                        <DownloadItem key={d.id} item={d} />
                                                    ))}
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-2">
                        <span className={`block w-6 h-0.5 transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} style={{ backgroundColor: currentColors.text }}></span>
                        <span className={`block w-6 h-0.5 transition-opacity ${menuOpen ? 'opacity-0' : ''}`} style={{ backgroundColor: currentColors.text }}></span>
                        <span className={`block w-6 h-0.5 transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} style={{ backgroundColor: currentColors.text }}></span>
                    </button>
                </div>
            </nav>

            {/* Mobile Nav Menu */}
            {menuOpen && (
                <div className="fixed top-[72px] left-0 w-full border-t flex flex-col p-5 gap-2 md:hidden z-40 shadow-2xl backdrop-blur-md animate-in slide-in-from-top-2" 
                    style={{ backgroundColor: isDark ? 'rgba(12, 4, 20, 0.95)' : 'rgba(255, 255, 255, 0.95)', borderColor: currentColors.border }}>
                    {navItems.map((item) => (
                        <Link 
                            key={item.name} 
                            to={item.href}
                            onClick={(e) => {
                                if (item.href.startsWith('#')) handleNavClick(e, item.href);
                                else setMenuOpen(false);
                            }}
                            className="px-4 py-3 rounded-xl text-base font-medium transition-colors hover:bg-white/10" 
                            style={{ color: currentColors.text }}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            )}
        </>
    )
}

export default Navbar;