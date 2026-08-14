import React, { useState, useEffect } from 'react';
import { Share2, PlusCircle } from 'lucide-react';

export default function HeaderNav({ onOpenPlaylist, onOpenAddSong }) {
  const [onlineCount, setOnlineCount] = useState(34);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineCount(prev => Math.floor(Math.random() * (48 - 30 + 1)) + 30);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'रॉयल एनफील्ड — माई कलेक्शन',
        text: 'RIDE नहीं, एहसास है! Royal Enfield Biker Saloon.',
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-3 sm:px-8 sm:py-5 pointer-events-none">
      {/* Left: Brand Crest */}
      <div className="pointer-events-auto flex items-center gap-3">
        <div 
          className="group relative flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-full glass-pill transition-all duration-300"
        >
          <span className="font-cinzel font-black text-amber-400 text-xs sm:text-sm tracking-tighter group-hover:text-amber-300">
            RE
          </span>
          <div className="absolute inset-0 rounded-full border border-amber-500/30 group-hover:border-amber-400/60 transition-colors" />
        </div>
        
        <div className="hidden sm:block">
          <div className="font-cinzel text-xs font-bold tracking-widest text-amber-200/90 uppercase drop-shadow">
            Made Like A Gun
          </div>
          <div className="text-[10px] text-stone-400 font-medium tracking-wider uppercase">
            Since 1901 • Royal Enfield
          </div>
        </div>
      </div>

      {/* Center: Saloon.wtf Online Pulsing Counter */}
      <div className="pointer-events-auto flex items-center gap-2 rounded-full glass-pill px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs font-medium text-white shadow-lg backdrop-blur-xl">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.9)]"></span>
        </span>
        <span className="tabular-nums font-bold text-emerald-300">{onlineCount}</span>
        <span className="text-stone-300 text-[11px] sm:text-xs">bikers listening</span>
      </div>

      {/* Right: External Music Links & Actions */}
      <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
        <button
          onClick={onOpenAddSong}
          className="flex items-center gap-1.5 rounded-full glass-pill px-3 py-1.5 text-xs font-semibold text-amber-300 hover:text-amber-100 transition-all active:scale-95 border-amber-500/30"
          title="Paste YouTube Link"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Add YouTube Link</span>
        </button>

        <a
          href="https://open.spotify.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 rounded-full glass-pill px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-xs font-medium text-white transition-all hover:bg-emerald-500/20 hover:border-emerald-500/40 active:scale-95"
          aria-label="Open on Spotify"
        >
          <svg className="w-4 h-4 fill-emerald-400" viewBox="0 0 24 24">
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z" />
          </svg>
          <span className="hidden sm:inline">Spotify</span>
        </a>

        <a
          href="https://music.youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 rounded-full glass-pill px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-xs font-medium text-white transition-all hover:bg-red-500/20 hover:border-red-500/40 active:scale-95"
          aria-label="Open on YouTube Music"
        >
          <svg className="w-4 h-4 fill-red-500" viewBox="0 0 24 24">
            <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z" />
          </svg>
          <span className="hidden sm:inline">YT Music</span>
        </a>

        <button
          onClick={handleShare}
          className="flex items-center justify-center h-9 w-9 rounded-full glass-pill text-stone-300 hover:text-white transition-all active:scale-95"
          title="Share Website"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      {copied && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 glass-card px-4 py-2 rounded-full text-xs font-semibold text-amber-300 border border-amber-500/40 shadow-2xl animate-bounce">
          ✨ Link copied to clipboard!
        </div>
      )}
    </header>
  );
}
