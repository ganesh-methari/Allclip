// ==========================================
// ✅ Hero.jsx
// ==========================================

import { useState, useCallback, useRef, useEffect } from "react";
import axios from "axios";
import toast, { Toaster, ToastBar } from "react-hot-toast";
import {
  FiDownload,
  FiMusic,
  FiVideo,
  FiLoader,
  FiSearch,
  FiX,
} from "react-icons/fi";
import { useDownloads } from "../DownloadContext";

// ==========================================
// ✅ API BASE
// ==========================================
const isLocal =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1" ||
  window.location.hostname.startsWith("192.168.");

const API = import.meta.env.VITE_API_URL || (isLocal
  ? `http://${window.location.hostname}:5000`
  : "https://stiffly-sprung-fringe.ngrok-free.dev"
);

// Only send the ngrok bypass header when hitting the ngrok tunnel.
// Sending it to the local backend fails CORS preflight (header not in Access-Control-Allow-Headers).
const ngrokHeaders = API.includes("ngrok") ? { "ngrok-skip-browser-warning": "true" } : {};


// ==========================================
// ✅ THUMBNAIL COMPONENT (Bypasses ngrok warning)
// ==========================================
function Thumbnail({ url, alt }) {
  const [imgSrc, setImgSrc] = useState(null);
  
  useEffect(() => {
    if (!url) return;
    let isMounted = true;
    let objectUrl = null;
    
    const fetchImage = async () => {
      try {
        const res = await fetch(`${API}/proxy/thumbnail?url=${encodeURIComponent(url)}`, {
          headers: { ...ngrokHeaders }
        });
        if (res.ok) {
          const blob = await res.blob();
          const newObjectUrl = URL.createObjectURL(blob);
          if (isMounted) {
            objectUrl = newObjectUrl;
            setImgSrc(objectUrl);
          } else {
            URL.revokeObjectURL(newObjectUrl);
          }
        } else {
          if (isMounted) setImgSrc("https://placehold.co/90x90/18181b/3b82f6?text=No+Thumb");
        }
      } catch (err) {
        if (isMounted) setImgSrc("https://placehold.co/90x90/18181b/3b82f6?text=No+Thumb");
      }
    };
    
    fetchImage();
    
    return () => {
      isMounted = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [url]);

  return (
    <img
      className="w-20 h-20 sm:w-[90px] sm:h-[90px] object-cover rounded-[12px] border border-zinc-800 shrink-0"
      src={imgSrc || "https://placehold.co/90x90/18181b/3b82f6?text=Loading..."}
      alt={alt}
      onError={(e) => {
        e.target.src = "https://placehold.co/90x90/18181b/3b82f6?text=No+Thumb";
      }}
    />
  );
}

// ==========================================
// ✅ FORMAT DURATION
// ==========================================
function formatDuration(sec) {
  if (!sec) return "";
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  if (h > 0)
    return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

// ==========================================
// ✅ TRIGGER DOWNLOAD HELPER
// ==========================================
function triggerDownload(data, filename, type) {
  const blob = data instanceof Blob ? data : new Blob([data], { type });
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(blobUrl);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
}

// ==========================================
// ✅ SKELETON LOADER
// ==========================================
function SkeletonLoader() {
  return (
    <div className="animate-fadeIn">
      {/* MEDIA INFO SKELETON */}
      <div className="flex animate-pulse gap-3 sm:gap-[14px] mb-6 pb-6 border-b border-zinc-800">
        <div className="w-20 h-20 sm:w-[90px] sm:h-[90px] rounded-[12px] bg-zinc-800 shrink-0"></div>
        <div className="flex-1 space-y-3 py-1">
          <div className="h-5 rounded bg-zinc-800"></div>
          <div className="h-5 w-4/5 rounded bg-zinc-800"></div>
          <div className="h-4 w-1/2 rounded bg-zinc-800"></div>
          <div className="h-6 w-1/4 rounded bg-zinc-800"></div>
        </div>
      </div>

      {/* FORMATS SKELETON */}
      <p className="text-[0.72rem] font-semibold tracking-[0.08em] uppercase text-zinc-700 mb-[10px]">
        Choose Format
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px]">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="h-[88px] animate-pulse rounded-[16px] bg-zinc-900 border border-zinc-800"
          ></div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// ✅ HERO COMPONENT
// ==========================================
export default function Hero() {

  // ==========================================
  // ✅ STATES
  // ==========================================
  const [tab, setTab]             = useState("music");
  const [url, setUrl]             = useState("");
  const [musicData, setMusicData] = useState(null);
  const [videoData, setVideoData] = useState(null);
  const [loading, setLoading]     = useState(false);
  const [activelyDownloadingFormats, setActivelyDownloadingFormats] = useState([]);
  
  const { addDownload, updateDownload, downloads, removeDownload } = useDownloads();

  const controllersRef = useRef({});
  const activeDownloadsRef = useRef({});
  const latestDownloadsRef = useRef(downloads);

  // ==========================================
  // ✅ ACTIVE MEDIA based on tab
  // ==========================================
  const media = tab === "music" ? musicData : videoData;

  // ==========================================
  // ✅ SOUNDCLOUD DETECTION
  // ==========================================
  const isSoundcloud =
    url.includes("soundcloud.com") ||
    url.includes("on.soundcloud.com");

  // ==========================================
  // ✅ SWITCH TAB — keep URL, reset results
  // ==========================================
  const switchTab = useCallback((t) => {
    setTab(t);
  }, []);
  
  // ==========================================
  // ✅ GET INFO — fetch both at once
  // ==========================================
  const getInfo = useCallback(async () => {
    if (!url.trim()) return toast.error("Paste a link first 🔗");

    try {
      setLoading(true);
       setMusicData(null);
       setVideoData(null);

      const requests = [
        axios.post(`${API}/music/info`, { url }, {
          timeout: 30000,
          headers: { ...ngrokHeaders }
        }),
      ];
      if (!isSoundcloud) {
        requests.push(
          axios.post(`${API}/video/info`, { url }, {
            timeout: 30000,
            headers: { ...ngrokHeaders }
          })
        );
      }

      const [musicRes, videoRes] = await Promise.allSettled(requests);

      if (musicRes.status === "fulfilled") setMusicData(musicRes.value.data);
      if (videoRes && videoRes.status === "fulfilled") setVideoData(videoRes.value.data);

      const musicFailed = musicRes.status === "rejected";
      const videoFailed = !videoRes || videoRes.status === "rejected";
      if (musicFailed && (isSoundcloud || videoFailed)) {
        toast.error("Failed to fetch ❌");
      }

    } catch (err) {
      toast.error(err.message || "Failed ❌");
    } finally {
      setLoading(false);
    }
  }, [url, isSoundcloud]);

  // ==========================================
  // ✅ HANDLE DOWNLOAD (MUSIC & VIDEO)
  // ==========================================
  const handleDownload = useCallback(async (format, isMusic, existingId = null, targetUrl = url) => {
    const toastId = toast.loading(existingId ? `Resuming download ${isMusic ? '🎵' : '🎬'}` : `Preparing download ${isMusic ? '🎵' : '🎬'}`);
    const downloadId = existingId || Date.now();
    const formatIdentifier = isMusic ? format.format_id : format.height;
    
    setActivelyDownloadingFormats(prev => [...prev, formatIdentifier]);
    
    const controller = new AbortController();
    controllersRef.current[downloadId] = controller;
    
    // Prepare chunks for byte-range resume if this is a retry
    let chunks = [];
    let loadedBytes = 0;
    
    if (activeDownloadsRef.current[downloadId]) {
      chunks = activeDownloadsRef.current[downloadId].chunks || [];
      loadedBytes = activeDownloadsRef.current[downloadId].loadedBytes || 0;
    } else {
      activeDownloadsRef.current[downloadId] = { format, url: targetUrl, isMusic, chunks: [], loadedBytes: 0 };
    }

    const activeData = activeDownloadsRef.current[downloadId];

    if (!existingId) {
      addDownload({
        id: downloadId,
        type: isMusic ? 'music' : 'video',
        name: `${media?.title || (isMusic ? 'Audio' : 'Video')}.${isMusic ? 'mp3' : 'mp4'}`,
        progress: 0,
        speed: 'Processing...',
        eta: '-',
        status: 'downloading'
      });
    }

    try {
      const endpoint = isMusic ? '/music/download' : '/video/download';
      const queryParams = new URLSearchParams({ url: targetUrl });
      if (isMusic) queryParams.append('format', formatIdentifier);
      else queryParams.append('height', formatIdentifier);
      if (media?.title) queryParams.append('title', media.title);

      const headers = {};
      if (loadedBytes > 0) {
        headers['Range'] = `bytes=${loadedBytes}-`;
      }

      const response = await fetch(`${API}${endpoint}?${queryParams.toString()}`, {
        signal: controller.signal,
        headers: {
          ...headers,
          ...ngrokHeaders
        }
      });

      if (!response.ok) {
        throw new Error(`Failed with status: ${response.status}`);
      }

      // If the backend didn't accept the Range header, clear memory & restart from 0
      if (response.status !== 206 && loadedBytes > 0) {
        chunks = [];
        loadedBytes = 0;
        activeData.chunks = chunks;
        activeData.loadedBytes = loadedBytes;
      }

      const contentLength = response.headers.get('content-length');
      const totalBytes = contentLength ? parseInt(contentLength, 10) + loadedBytes : 0;
      
      let filename = response.headers.get("x-file-name");
      if (filename) filename = decodeURIComponent(filename);
      else filename = isMusic ? "music.mp3" : "video.mp4";

      const reader = response.body.getReader();
      let lastReportTime = Date.now();
      let lastReportLoaded = loadedBytes;
      
      toast.success("Download started", { id: toastId });

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        chunks.push(value);
        loadedBytes += value.byteLength;
        activeData.loadedBytes = loadedBytes;

        const now = Date.now();
        if (now - lastReportTime > 500) {
        const currentDownload = latestDownloadsRef.current?.find(d => d.id === downloadId);
        
        // Handle Immediate Cancel
        if (currentDownload?.status === 'cancelled') {
          controller.abort();
          throw new Error('CanceledError');
        }

        // Handle Immediate Pause (Creates Backpressure)
        if (currentDownload?.status === 'paused') {
          await new Promise(resolve => setTimeout(resolve, 500));
          continue;
        }

          const timeDiff = (now - lastReportTime) / 1000;
          const bytesDiff = loadedBytes - lastReportLoaded;
          const speedBps = bytesDiff / timeDiff;
          const speed = (speedBps / (1024 * 1024)).toFixed(1) + ' MB/s';
          
          let progress = 50;
          let eta = '-';
          if (totalBytes) {
            progress = Math.round((loadedBytes * 100) / totalBytes);
            const remainingBytes = totalBytes - loadedBytes;
            const etaSeconds = speedBps > 0 ? Math.round(remainingBytes / speedBps) : 0;
            eta = etaSeconds + 's';
          }

          updateDownload(downloadId, { progress, speed, eta });
          
          lastReportTime = now;
          lastReportLoaded = loadedBytes;
        }
      }

      const mimeType = isMusic ? "audio/mpeg" : "video/mp4";
      const blob = new Blob(chunks, { type: mimeType });
      
      triggerDownload(blob, filename, mimeType);
      updateDownload(downloadId, { progress: 100, speed: '-', eta: '-', status: 'completed' });
      delete activeDownloadsRef.current[downloadId];

    } catch (err) {
      if (err.name === 'AbortError' || err.message === 'CanceledError') {
        toast.dismiss(toastId);
        if (removeDownload) removeDownload(downloadId);
      } else {
        toast.error(err.message || "Download failed ❌", { id: toastId });
        updateDownload(downloadId, { status: 'failed', speed: '-', eta: '-' });
      }
    } finally {
      setActivelyDownloadingFormats(prev => prev.filter(id => id !== formatIdentifier));
      delete controllersRef.current[downloadId];
    }
  }, [url, media, addDownload, updateDownload]);

  // ==========================================
  // ✅ HANDLE PAUSE / RESUME / CANCEL
  // ==========================================
  useEffect(() => {
    if (!downloads) return;
    latestDownloadsRef.current = downloads;

    downloads.forEach(d => {
      const controller = controllersRef.current[d.id];
      const activeData = activeDownloadsRef.current[d.id];

      if (d.status === 'cancelled') {
        if (controller) {
          controller.abort();
          delete controllersRef.current[d.id];
        }
        if (activeData) delete activeDownloadsRef.current[d.id];
      } else if (d.status === 'downloading') {
        if (!controller && activeData) {
          // Resume / Retry
          handleDownload(activeData.format, activeData.isMusic, d.id, activeData.url);
        }
      }
    });
  }, [downloads, handleDownload]);

  // ==========================================
  // ✅ INPUT HANDLERS — Memoized with useCallback
  // ==========================================
  const handleUrlChange = useCallback((e) => {
    const val = e.target.value;
    setUrl(val);
    setMusicData(null);
    setVideoData(null);

    // auto switch to music for soundcloud
    if (val.includes("soundcloud.com") || val.includes("on.soundcloud.com")) {
      setTab("music");
    }
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    getInfo();
  }, [getInfo]);

  const clearUrl = useCallback(() => {
    setUrl("");
    setMusicData(null);
    setVideoData(null);
  }, []);

  // ==========================================
  // ✅ RENDER
  // ==========================================
  return (
    <>
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "rgba(12, 4, 20, 0.75)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            color: "#ffffff",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
            fontFamily: "inherit",
          },
        }}
      >
        {(t) => (
          <ToastBar toast={t}>
            {({ icon, message }) => (
              <div className="group flex items-center gap-1 w-full">
                {icon}
                {message}
                <button
                  onClick={() => toast.dismiss(t.id)}
                  aria-label="Dismiss"
                  className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity ml-1 flex items-center justify-center w-5 h-5 rounded-full text-zinc-400 hover:text-zinc-50 hover:bg-white/10 shrink-0"
                >
                  <FiX size={12} />
                </button>
              </div>
            )}
          </ToastBar>
        )}
      </Toaster>

      <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 font-sans text-zinc-50 bg-[#09090b] bg-[radial-gradient(ellipse_at_top,#0f172a_0%,#09090b_60%)]">
        <div className="w-full max-w-[560px] bg-[#111113] border border-[#1f1f23] rounded-[28px] p-6 sm:p-8 shadow-[0_32px_80px_rgba(0,0,0,0.6)]">
          {/* ==========================================
              LOGO
          ========================================== */}
          <div className="text-center mb-8">
            <h1 className="font-syne text-3xl sm:text-[2rem] font-extrabold tracking-[-0.5px]">
              All<span className="text-blue-500">Clip</span>
            </h1>
            <p className="text-[0.8rem] text-zinc-600 mt-1">
              YouTube • Instagram • Facebook • X • Vimeo • SoundCloud • Twitch • Reddit • Pinterest
            </p>
          </div>

          {/* ==========================================
              TABS
          ========================================== */}
          <div className="flex bg-zinc-900 border border-zinc-800 rounded-[14px] p-1 mb-6 gap-1">
            <button
              className={`flex-1 flex items-center justify-center gap-2 p-[10px] rounded-[10px] border-none font-sans text-[0.9rem] font-semibold cursor-pointer transition-all disabled:opacity-30 disabled:cursor-not-allowed ${
                tab === "music"
                  ? "bg-blue-500 text-white"
                  : "bg-transparent text-zinc-400"
              }`}
              aria-pressed={tab === "music"}
              onClick={() => switchTab("music")}
            >
              <FiMusic size={15} />
              Music
            </button>

            <button
              className={`flex-1 flex items-center justify-center gap-2 p-[10px] rounded-[10px] border-none font-sans text-[0.9rem] font-semibold cursor-pointer transition-all disabled:opacity-30 disabled:cursor-not-allowed ${
                tab === "video"
                  ? "bg-blue-500 text-white"
                  : "bg-transparent text-zinc-400"
              }`}
              disabled={isSoundcloud}
              aria-pressed={tab === "video"}
              title={isSoundcloud ? "SoundCloud is audio only" : ""}
              onClick={() => {
                if (isSoundcloud) return;
                switchTab("video");
              }}
            >
              <FiVideo size={15} />
              Video
            </button>
          </div>

          {/* ==========================================
              INPUT
          ========================================== */}
<form
  className="flex items-center gap-[10px] mb-6"
  onSubmit={handleSubmit}
>
  <div className="flex items-center flex-1 min-w-0 bg-zinc-900 border border-zinc-800 rounded-[14px] px-3 focus-within:border-blue-500 transition-colors">

    <input
      type="text"
      value={url}
      onChange={handleUrlChange}
      placeholder={
        tab === "music"
          ? "Paste music link..."
          : "Paste video link..."
      }
      aria-label={
        tab === "music"
          ? "Paste music link"
          : "Paste video link"
      }
      className="
        flex-1
        min-w-0
        p-3
        bg-transparent
        text-zinc-50
        text-[0.9rem]
        outline-none
        truncate
        placeholder:text-zinc-700
      "
    />

    {url && (
      <button
        type="button"
        onClick={clearUrl}
        title="Clear"
        aria-label="Clear input"
        className="ml-2 text-zinc-500 hover:text-zinc-300 transition-colors"
      >
        <FiX size={18} />
      </button>
    )}
  </div>

  <button
    type="submit"
    disabled={loading}
    aria-label="Search"
    className="
      bg-blue-500
      border-none
      rounded-[14px]
      py-3
      px-4
      text-white
      cursor-pointer
      transition-all
      active:scale-95
      flex
      items-center
      hover:bg-blue-400
      disabled:opacity-50
      disabled:cursor-not-allowed
    "
  >
    {loading ? (
      <FiLoader size={18} className="animate-spin" />
    ) : (
      <FiSearch size={18} />
    )}
  </button>
</form>

          {/* ==========================================
              RESULT
          ========================================== */}
          {loading ? (
            <div aria-live="polite"><SkeletonLoader /></div>
          ) : (
            media && (
              <div className="animate-fadeIn" aria-live="polite">
                {/* MEDIA INFO */}
                <div className="flex gap-3 sm:gap-[14px] mb-6 pb-6 border-b border-[#1f1f23]">
                  <Thumbnail url={media.thumbnail} alt={media.title} />
                  <div className="flex-1 overflow-hidden">
                    <p className="font-syne text-[0.95rem] font-bold leading-[1.4] line-clamp-2 mb-[6px]">
                      {media.title}
                    </p>
                    {(media.uploader || media.artist) && (
                      <p className="text-[0.78rem] text-zinc-600 mb-1">
                        🎤 {media.uploader || media.artist}
                      </p>
                    )}
                    {media.duration && (
                      <span className="inline-block bg-zinc-900 border border-zinc-800 rounded-[6px] py-[2px] px-[8px] text-[0.75rem] text-blue-500">
                        ⏱ {formatDuration(media.duration)}
                      </span>
                    )}
                  </div>
                </div>

                {/* FORMATS */}
                <p className="text-[0.72rem] font-semibold tracking-[0.08em] uppercase text-zinc-700 mb-[10px]">
                  Choose Format
                </p>

                {(!media.formats || media.formats.length === 0) ? (
                  <p className="text-[0.82rem] text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-[16px] p-[14px]">
                    No downloadable {tab === "music" ? "audio" : "video"} formats found for this link 😕
                  </p>
                ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px]">
                  {media.formats.map((f, i) => {
                    const formatIdentifier = tab === 'music' ? f.format_id : f.height;
                    const isThisOneDownloading = activelyDownloadingFormats.includes(formatIdentifier);

                    return (
                      <button
                        key={i}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-[16px] p-[14px] flex items-center justify-between cursor-pointer transition-all text-left font-sans text-zinc-50 hover:border-blue-500 hover:bg-blue-900/20 hover:-translate-y-px active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        disabled={isThisOneDownloading}
                        aria-label={`Download ${f.ext} format`}
                        onClick={() =>
                          handleDownload(f, tab === "music")
                        }
                      >
                        <div>
                          <p className="font-syne text-[1rem] font-extrabold uppercase text-blue-500 leading-none mb-[3px]">
                            {f.ext}
                          </p>

                          {/* Music */}
                          {tab === "music" && (
                            <>
                              <p className="text-[0.8rem] font-semibold text-zinc-50">
                                {f.bitrate} kbps
                              </p>
                              <p className="text-[0.72rem] text-zinc-600 mt-[2px]">
                                {f.size}
                              </p>
                            </>
                          )}

                          {/* Video */}
                          {tab === "video" && (
                            <>
                              <p className="text-[0.8rem] font-semibold text-zinc-50">
                                {f.quality}
                              </p>
                              <p className="text-[0.7rem] text-zinc-400">
                                {f.label}
                              </p>
                              <p className="text-[0.72rem] text-zinc-600 mt-[2px]">
                                {f.size}
                              </p>
                            </>
                          )}
                        </div>

                        <div className="text-blue-500 text-[1.1rem] flex-shrink-0">
                          {isThisOneDownloading ? (
                            <FiLoader className="animate-spin" />
                          ) : (
                            <FiDownload />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
                )}
              </div>
            )
          )}

          {/* ==========================================
              FOOTER
          ========================================== */}
          <p className="text-center text-[0.72rem] text-zinc-800 mt-6">
            Built with React + Node.js 💙
          </p>
        </div>
      </div>
    </>
  );
}