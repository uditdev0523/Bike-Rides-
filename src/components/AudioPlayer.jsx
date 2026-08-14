import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, ListMusic, PlusCircle } from 'lucide-react';

export default function AudioPlayer({
  currentTrack,
  isPlaying,
  currentTime,
  duration,
  volume,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  onSeek,
  onVolumeChange,
  onOpenPlaylist,
  onOpenAddSong
}) {
  const [isHoveredScrubber, setIsHoveredScrubber] = useState(false);

  const formatTime = (secs) => {
    if (!secs || isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleScrubberClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newPercent = clickX / rect.width;
    const newTime = newPercent * duration;
    onSeek(newTime);
  };

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[92vw] max-w-xl px-2 sm:px-0 pointer-events-auto">
      <div className="group relative flex items-center gap-3 sm:gap-4 rounded-full p-2.5 sm:p-3 sm:pr-5 glass-card border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-300 hover:border-white/25">
        
        {/* Left: Spinning Vinyl Artwork */}
        <div 
          onClick={onTogglePlay}
          className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 cursor-pointer group/vinyl"
          title={isPlaying ? "Click to Pause" : "Click to Play"}
        >
          {/* Vinyl Disc Body */}
          <div className="absolute inset-0 rounded-full bg-black shadow-xl ring-1 ring-white/20 group-hover/vinyl:ring-amber-400/60 transition-all duration-300" />
          
          {/* Rotating Image */}
          <div 
            className={`h-full w-full overflow-hidden rounded-full shadow-lg transition-all duration-700 ${
              isPlaying ? 'animate-spin-vinyl' : ''
            }`}
            style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
          >
            <img
              src={currentTrack?.cover || "/royal_enfield_poster.jpg"}
              alt={currentTrack?.title}
              className="h-full w-full object-cover rounded-full"
            />
          </div>

          {/* Golden Center Spindle */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black ring-2 ring-amber-400/80 shadow-inner">
            <div className="h-1 w-1 bg-amber-300 rounded-full mx-auto mt-1" />
          </div>
          
          {/* Play/Pause Hover Overlay Icon */}
          <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 group-hover/vinyl:opacity-100 transition-opacity">
            {isPlaying ? (
              <Pause className="w-5 h-5 text-white drop-shadow" />
            ) : (
              <Play className="w-5 h-5 text-white drop-shadow ml-0.5" />
            )}
          </div>
        </div>

        {/* Center: Track Info & Scrub Timeline */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div className="truncate">
              <p className="truncate text-xs sm:text-sm font-semibold text-white drop-shadow-sm font-outfit tracking-wide">
                {currentTrack?.title || "Royal Enfield Anthem"}
              </p>
              <p className="truncate text-[11px] text-stone-400 font-medium">
                {currentTrack?.artist || "Saloon Track"}
              </p>
            </div>
            
            {currentTrack?.tag && (
              <span className="hidden sm:inline-block text-[9px] font-bold text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded-full uppercase shrink-0 tracking-wider">
                {currentTrack.tag}
              </span>
            )}
          </div>

          {/* Scrubber Slider */}
          <div className="mt-1.5">
            <div
              onClick={handleScrubberClick}
              onMouseEnter={() => setIsHoveredScrubber(true)}
              onMouseLeave={() => setIsHoveredScrubber(false)}
              className="group/bar relative h-2 w-full cursor-pointer py-1"
              role="slider"
              aria-label="Seek track"
            >
              <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-white transition-all duration-150"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div
                className={`absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow ring-1 ring-black transition-all ${
                  isHoveredScrubber ? 'scale-125 opacity-100' : 'opacity-80'
                }`}
                style={{ left: `${progressPercent}%` }}
              />
            </div>

            <div className="mt-0.5 flex items-center justify-between text-[10px] tabular-nums text-stone-400 font-mono">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        </div>

        {/* Right: Controls & Jukebox Button */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onPrevTrack}
            className="grid h-8 w-8 place-items-center rounded-full text-stone-300 transition hover:bg-white/15 hover:text-white active:scale-95"
            aria-label="Previous Track"
          >
            <SkipBack className="w-4 h-4 fill-current" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            className="grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-full bg-white text-black shadow-lg transition hover:scale-105 active:scale-95 font-bold"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            ) : (
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onNextTrack}
            className="grid h-8 w-8 place-items-center rounded-full text-stone-300 transition hover:bg-white/15 hover:text-white active:scale-95"
            aria-label="Next Track"
          >
            <SkipForward className="w-4 h-4 fill-current" />
          </button>

          <button
            type="button"
            onClick={onOpenPlaylist}
            className="relative grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full text-stone-300 transition hover:bg-white/15 hover:text-amber-300 active:scale-95"
            title="Open Jukebox Playlist"
            aria-label="Open Playlist"
          >
            <ListMusic className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-black text-black">
              16
            </span>
          </button>
        </div>

      </div>
    </div>
  );
}
