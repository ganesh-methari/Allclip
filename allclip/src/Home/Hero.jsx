// ==========================================
// ✅ App.jsx
// ==========================================

import { useState } from "react";

import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import {
  FiDownload,
  FiMusic,
  FiVideo,
  FiLoader,
} from "react-icons/fi";

function App() {

  // ==========================================
  // ✅ THUMBNAIL FETCH — fetch() with headers
  // <img> tag headers support nahi karta
  // ==========================================
  const [url, setUrl] =
    useState("");

  const [video, setVideo] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [downloading,
    setDownloading] =
    useState(false);

  // ==========================================
  // ✅ API
  // ==========================================
  const API =
    "https://allclipbackend.onrender.com/music";

  // ==========================================
  // ✅ SWITCH TAB — keep URL, reset results
  // ==========================================
  const getInfo = async () => {

    if (!url) {

      return toast.error(
        "Paste media link 🔗"
      );
    }

    try {
      setLoading(true);

      setVideo(null);

      const res =
        await axios.post(

          `${API}/info`,

          { url },

          {
            timeout: 30000,
          }
        );

      setVideo(res.data);

      if (musicRes.status === "rejected" && videoRes.status === "rejected") {
        toast.error(
          musicRes.reason?.response?.data?.error || "Failed to fetch ❌"
        );
      }
    } catch (err) {
      toast.error(err.message || "Failed ❌");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // ✅ DOWNLOAD
  // ==========================================
  const handleDownload =
    async (formatId) => {

      const toastId =
        toast.loading(
          "Downloading song 🎵"
        );

      try {

        setDownloading(true);

        const response =
          await axios.get(

            `${API}/download`,

            {
              params: {
                url,
                format: formatId,
              },

              responseType:
                "blob",

              timeout: 120000,
            }
          );

        // ==========================================
        // ✅ FILE NAME
        // ==========================================
        const filename =
          decodeURIComponent(

            response.headers[
              "x-file-name"
            ] ||

            "music.mp3"
          );

        // ==========================================
        // ✅ FILE
        // ==========================================
        const file =
          new File(

            [response.data],

            filename,

            {
              type:
                "audio/mpeg",
            }
          );

        // ==========================================
        // ✅ DOWNLOAD
        // ==========================================
        const downloadUrl =
          URL.createObjectURL(
            file
          );

        const a =
          document.createElement(
            "a"
          );

        a.href =
          downloadUrl;

        a.download =
          filename;

        document.body.appendChild(
          a
        );

        a.click();

        a.remove();

        URL.revokeObjectURL(
          downloadUrl
        );

        toast.success(
          "Download completed ✅",
          {
            id: toastId,
          }
        );

      } catch (err) {

        console.log(err);

        toast.error(

          err.response?.data?.error ||

          err.message ||

          "Download failed ❌",

          {
            id: toastId,
          }
        );

      } finally {

        setDownloading(false);
      }
    };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">

      {/* ==========================================
          ✅ TOASTER
      ========================================== */}
      <Toaster
        position="top-center"

        toastOptions={{
          style: {

            background:
              "#18181b",

            color:
              "#ffffff",

            border:
              "1px solid #27272a",
          },
        }}
      />

      {/* ==========================================
          ✅ MAIN CARD
      ========================================== */}
      <div className="w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl">

        {/* ==========================================
            ✅ HEADER
        ========================================== */}
        <div className="flex items-center justify-center gap-3 mb-8">

          <div className="bg-emerald-500/20 p-3 rounded-2xl">

            <FiMusic className="text-emerald-400 text-2xl" />
          </div>

          <h1 className="text-3xl font-bold">

            AllClip

            <span className="text-emerald-400">
              {" "}
              Music
            </span>
          </h1>
        </div>

        {/* ==========================================
            ✅ INPUT
        ========================================== */}
        <div className="flex flex-col gap-4">

          <input
            type="text"

            autoFocus

            value={url}

            placeholder="Paste media link..."

            onChange={(e) => {

              setUrl(
                e.target.value
              );

              setVideo(null);
            }}

            onKeyDown={(e) => {

              if (
                e.key === "Enter"
              ) {

                getInfo();
              }
            }}

            className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-4 py-4 outline-none focus:border-emerald-500 transition-all"
          />

          {/* ==========================================
              ✅ BUTTON
          ========================================== */}
          <button

            onClick={getInfo}

            disabled={loading}

            className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 transition-all rounded-2xl py-4 font-semibold flex items-center justify-center gap-2"
          >

            {loading ? (
              <>
                <FiLoader className="animate-spin" />
                Processing...
              </>
            ) : (
              <>
                Get Download Links
              </>
            )}
          </button>
        </div>

        {/* ==========================================
            ✅ RESULT
        ========================================== */}
        {video && (

          <div className="mt-8 border-t border-zinc-800 pt-8">

            {/* ==========================================
                ✅ THUMBNAIL
            ========================================== */}
            <div className="flex flex-col sm:flex-row gap-5 mb-6">

              <img

                src={
                  video.thumbnail
                }

                alt={
                  video.title
                }

                className="w-full sm:w-44 rounded-2xl border border-zinc-800 object-cover"
              />

              <div className="flex-1">

                <h2 className="font-bold text-lg line-clamp-2">

                  {video.title}
                </h2>

                <p className="text-emerald-400 mt-2 text-sm">

                  Ready to download ✅
                </p>
              </div>
            </div>

            {/* ==========================================
                ✅ FORMATS
            ========================================== */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

              {video.formats.map(
                (f, i) => (

                  <button

                    key={i}

                    disabled={
                      downloading
                    }

                    onClick={() =>
                      handleDownload(
                        f.format_id
                      )
                    }

                    className="bg-zinc-950 hover:bg-zinc-800 disabled:opacity-60 border border-zinc-800 hover:border-emerald-500 rounded-2xl p-4 flex items-center justify-between transition-all"
                  >

                    {/* LEFT */}
                    <div className="text-left">

                      <h3 className="font-bold uppercase">

                        {f.ext}
                      </h3>

                      <p className="text-xs text-zinc-400">

                        {f.bitrate}
                        kbps
                      </p>

                      <p className="text-xs text-zinc-500">

                        {f.size}
                      </p>
                    </div>

                    {/* RIGHT */}
                    <div className="text-emerald-400 text-xl">

                      {downloading ? (

                        <FiLoader className="animate-spin" />

                      ) : (

                        <FiDownload />
                      )}
                    </div>
                  </button>
                )
              )}
            </div>
          </div>
        )}

        {/* ==========================================
            ✅ FOOTER
        ========================================== */}
        <div className="mt-8 text-center text-xs text-zinc-500">

          Built with React + Node.js 💚
        </div>
      </div>
    </>
  );
}