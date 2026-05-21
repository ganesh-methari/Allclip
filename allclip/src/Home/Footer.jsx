import React from 'react';
import { FiGithub, FiTwitter, FiLinkedin, FiMail, FiDownloadCloud } from 'react-icons/fi';

const GITHUB_REPO = 'https://github.com/ganesh-methari/Allclip';
const GITHUB_BACKEND = 'https://github.com/ganesh-methari/AllClipBackend';

const Footer = () => {
  const projectLinks = [
    { label: 'Documentation', href: `${GITHUB_REPO}#readme`, external: true },
    { label: 'Frontend Repository', href: GITHUB_REPO, external: true },
    { label: 'Backend Repository', href: GITHUB_BACKEND, external: true },
    { label: 'Architecture Flow', href: '/#how-it-works', external: false },
  ];

  const builtWith = [
    { label: 'React 18 & Vite', href: 'https://react.dev' },
    { label: 'Node.js & Express', href: 'https://nodejs.org' },
    { label: 'Tailwind CSS', href: 'https://tailwindcss.com' },
    { label: 'FFmpeg & yt-dlp', href: 'https://github.com/yt-dlp/yt-dlp' },
  ];

  return (
    <footer className="bg-[#09090b] border-t border-zinc-800/80 pt-16 pb-8 font-sans w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <FiDownloadCloud className="text-2xl text-white" />
              <span className="font-bold text-white text-xl tracking-wide">AllClip</span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              A simple, free downloader for videos and music. Paste a link from YouTube, Instagram, and a bunch of other sites — that's it. No sign-up, no ads.
            </p>
            <div className="flex gap-4 text-zinc-400">
              <a
                href={GITHUB_REPO}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-blue-400 transition-colors"
              >
                <FiGithub size={20} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="hover:text-blue-400 transition-colors"
              >
                <FiLinkedin size={20} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="hover:text-blue-400 transition-colors"
              >
                <FiTwitter size={20} />
              </a>
              <a
                href="mailto:techgroup771@gmail.com"
                aria-label="Email"
                className="hover:text-blue-400 transition-colors"
              >
                <FiMail size={20} />
              </a>
            </div>
          </div>

          <div className="md:justify-self-center">
            <h4 className="text-white font-semibold mb-6">Project Links</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              {projectLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:justify-self-end">
            <h4 className="text-white font-semibold mb-6">Built With</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              {builtWith.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-400 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
