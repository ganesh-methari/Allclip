import React, { useState } from "react";
import { Search } from "lucide-react";

import {
  FaYoutube,
  FaInstagram,
  FaTwitter,
  FaFacebookF,
  FaRedditAlien,
  FaVimeoV,
  FaSoundcloud,
  FaTwitch,
  FaPinterestP,
} from "react-icons/fa";

const platforms = [
  {
    name: "YouTube",
    icon: <FaYoutube />,
    color: "#FF0000",
    quality: "Up to 4K",
    badges: ["Video", "Audio", "Subs"],
  },
  {
    name: "Instagram",
    icon: <FaInstagram />,
    color: "#E4405F",
    quality: "Up to 1080p",
    badges: ["Video", "Audio", "Stories"],
  },
  {
    name: "Twitter / X",
    icon: <FaTwitter />,
    color: "#1DA1F2",
    quality: "HD Available",
    badges: ["Video", "GIF"],
  },
  {
    name: "Facebook",
    icon: <FaFacebookF />,
    color: "#1877F2",
    quality: "Up to HD",
    badges: ["Video", "Audio"],
  },
  {
    name: "Reddit",
    icon: <FaRedditAlien />,
    color: "#FF4500",
    quality: "HD Supported",
    badges: ["Video", "Audio"],
  },
  {
    name: "Pinterest",
    icon: <FaPinterestP />,
    color: "#E60023",
    quality: "Up to HD",
    badges: ["Pins", "Video"],
  },
  {
    name: "Vimeo",
    icon: <FaVimeoV />,
    color: "#19B7EA",
    quality: "Up to 4K",
    badges: ["Video", "Audio"],
  },
  {
    name: "SoundCloud",
    icon: <FaSoundcloud />,
    color: "#FF7700",
    quality: "320kbps",
    badges: ["Audio", "Playlist"],
  },
  {
    name: "Twitch",
    icon: <FaTwitch />,
    color: "#9146FF",
    quality: "Up to 1080p",
    badges: ["Clips", "VODs"],
  },
];

export default function PlatformsPage() {
  const [search, setSearch] = useState("");

  const filtered = platforms.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white">

      <div className="max-w-6xl mx-auto px-6 py-24">

        {/* heading */}
        <div className="mb-14">

          <p className="text-zinc-500 text-sm font-mono mb-4">
            // supported platforms
          </p>

          <h1 className="text-5xl font-semibold tracking-tight mb-5">
            Sites we pull from.
          </h1>

          <p className="text-zinc-400 text-lg max-w-2xl leading-relaxed">
            Paste a link from one of these platforms and we'll try to fetch the
            highest quality version available.
          </p>
        </div>

        {/* search */}
        <div className="relative mb-14 max-w-xl">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
          />

          <input
            type="text"
            placeholder="filter the list"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full
              bg-[#0d0d0d]
              border border-zinc-800
              rounded-2xl
              pl-12
              pr-4
              py-4
              text-white
              placeholder:text-zinc-500
              focus:outline-none
              focus:border-zinc-700
              transition-all
            "
          />
        </div>

        {/* grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {filtered.map((item) => (
            <div
              key={item.name}
              className="
                bg-[#0d0d0d]
                border border-zinc-800
                rounded-3xl
                p-6
                hover:border-zinc-700
                transition-all duration-300
              "
            >

              {/* top */}
              <div className="flex items-start justify-between mb-6">

                <div
                  className="
                    w-14
                    h-14
                    rounded-2xl
                    flex
                    items-center
                    justify-center
                  "
                  style={{
                    background: `${item.color}15`,
                    color: item.color,
                  }}
                >
                  <div className="text-2xl">
                    {item.icon}
                  </div>
                </div>

                <span className="text-xs text-zinc-500">
                  {item.quality}
                </span>

              </div>

              {/* title */}
              <h3 className="text-xl font-semibold mb-4">
                {item.name}
              </h3>

              {/* badges */}
              <div className="flex flex-wrap gap-2">

                {item.badges.map((badge) => (
                  <span
                    key={badge}
                    className="
                      text-xs
                      px-3
                      py-1.5
                      rounded-full
                      bg-[#161616]
                      border border-zinc-800
                      text-zinc-300
                    "
                  >
                    {badge}
                  </span>
                ))}

              </div>
            </div>
          ))}

        </div>

        {/* empty */}
        {filtered.length === 0 && (
          <div className="text-center py-20 text-zinc-500">
            No platform found.
          </div>
        )}

      </div>
    </div>
  );
}