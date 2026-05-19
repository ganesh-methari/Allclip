 AllClip 💙

**Universal Media Downloader**

Download videos and music from YouTube, Instagram, Facebook, X, SoundCloud, Twitch, Reddit, Pinterest, and more with blazing-fast speed.

## ✨ Features

- **Chunk-by-Chunk Streaming:** Uses the native fetch API to download media in byte-chunks rather than loading massive files into RAM.
- **Flawless Pause & Resume:** Holds TCP connections open and uses Byte-Range requests to perfectly resume dropped downloads.
- **Immediate Cancellation:** Instantly kill network requests via `AbortController` to free up your bandwidth on the fly.
- **Memory Safe Assembly:** Actively manages `Blob` objects to prevent memory leaks and browser crashes during large downloads.
- **Dynamic UI Animations:** Beautiful CSS equalizer and shimmer animations for active audio and video extractions.
- **Global Download Manager:** Track all active, paused, and completed downloads globally using a responsive navigation bar.

## 🚀 Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express
- **Extraction Engine:** FFmpeg, yt-dlp (Python)

## 🛠️ Getting Started

### Prerequisites
- Node.js (v16+)
- Python (for yt-dlp)
- FFmpeg installed and added to your system PATH

### Installation

1. **Clone the repository** and navigate to the project directory.
2. **Install Frontend Dependencies:**
   ```bash
   npm install
   ```
3. **Start the Development Server:**
   ```bash
   npm run dev
   ```

*Note: Ensure your Node.js backend server is actively running on port `5000` to successfully fetch and download media.*