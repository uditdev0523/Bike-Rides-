import React, { useState } from 'react';
import HeaderNav from './components/HeaderNav';
import AudioPlayer from './components/AudioPlayer';
import PlaylistModal from './components/PlaylistModal';
import BikeHotspots from './components/BikeHotspots';
import YouTubeEngine from './components/YouTubeEngine';
import { PLAYLIST_DATA } from './data/playlist';
import posterImg from './assets/poster.jpg';
import { Play } from 'lucide-react';

export default function App() {
  const [playlist, setPlaylist] = useState(PLAYLIST_DATA);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasUnlockedAudio, setHasUnlockedAudio] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(222);
  const [volume, setVolume] = useState(90);
  const [seekTarget, setSeekTarget] = useState(null);
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);

  const currentTrack = playlist[currentTrackIndex] || playlist[0];

  const handleStartAudioUnlock = () => {
    setHasUnlockedAudio(true);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    if (!hasUnlockedAudio) {
      setHasUnlockedAudio(true);
    }
    setIsPlaying(prev => !prev);
  };

  const handleNextTrack = () => {
    setCurrentTrackIndex(prev => (prev + 1) % playlist.length);
    setIsPlaying(true);
  };

  const handlePrevTrack = () => {
    setCurrentTrackIndex(prev => (prev - 1 + playlist.length) % playlist.length);
    setIsPlaying(true);
  };

  const handleSelectTrack = (track) => {
    const idx = playlist.findIndex(t => t.id === track.id);
    if (idx !== -1) {
      setCurrentTrackIndex(idx);
      setIsPlaying(true);
      if (!hasUnlockedAudio) setHasUnlockedAudio(true);
    }
  };

  const handleAddCustomTrack = (newTrack) => {
    setPlaylist(prev => [newTrack, ...prev]);
    setCurrentTrackIndex(0);
    setIsPlaying(true);
    if (!hasUnlockedAudio) setHasUnlockedAudio(true);
  };

  const handleSeek = (newTime) => {
    setSeekTarget(newTime);
    setCurrentTime(newTime);
  };

  return (
    <main 
      onClick={() => {
        if (!hasUnlockedAudio) setHasUnlockedAudio(true);
      }}
      className="relative min-h-screen w-full flex flex-col items-center justify-between overflow-hidden bg-stone-950 font-outfit select-none"
    >
      
      {/* Pristine Full-Bleed HD Poster Backdrop */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <img
          src={posterImg}
          alt="Royal Enfield Poster — Himalayan, Hunter 350, Guerilla 450"
          className="h-full w-full object-cover object-center filter brightness-[1.02] contrast-[1.04]"
        />
        {/* Subtle Vignette Frame & Film Noise */}
        <div className="absolute inset-0 poster-vignette pointer-events-none" />
        <div className="absolute inset-0 vintage-noise pointer-events-none" />
      </div>

      {/* Unlock Audio Banner */}
      {!hasUnlockedAudio && (
        <div 
          onClick={handleStartAudioUnlock}
          className="fixed top-20 z-50 flex items-center gap-3 px-6 py-2.5 rounded-full glass-card border border-amber-500/50 shadow-2xl text-amber-300 text-xs font-bold cursor-pointer animate-bounce hover:scale-105 transition-all"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 text-stone-950">
            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
          </div>
          <span>🎵 Click Anywhere to Start Saloon Music</span>
        </div>
      )}

      {/* Top Header Navigation */}
      <HeaderNav
        onOpenPlaylist={() => setIsPlaylistOpen(true)}
        onOpenAddSong={() => setIsPlaylistOpen(true)}
      />

      {/* Interactive Bike Hotspot Target Pins */}
      <BikeHotspots />

      {/* Premium Saloon.wtf Floating Audio Player Bar */}
      <AudioPlayer
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        onTogglePlay={handleTogglePlay}
        onPrevTrack={handlePrevTrack}
        onNextTrack={handleNextTrack}
        onSeek={handleSeek}
        onVolumeChange={setVolume}
        onOpenPlaylist={() => setIsPlaylistOpen(true)}
        onOpenAddSong={() => setIsPlaylistOpen(true)}
      />

      {/* Playlist & YouTube Song Loader Modal */}
      <PlaylistModal
        isOpen={isPlaylistOpen}
        onClose={() => setIsPlaylistOpen(false)}
        playlist={playlist}
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onSelectTrack={handleSelectTrack}
        onAddCustomTrack={handleAddCustomTrack}
      />

      {/* YouTube & Dual Audio Engine */}
      <YouTubeEngine
        youtubeId={currentTrack?.youtubeId}
        audioUrl={currentTrack?.audioUrl}
        isPlaying={isPlaying}
        volume={volume}
        seekTarget={seekTarget}
        onStateChange={(state) => {
          if (state === 'PLAYING') setIsPlaying(true);
          if (state === 'PAUSED') setIsPlaying(false);
        }}
        onTimeUpdate={setCurrentTime}
        onDuration={setDuration}
        onEnded={handleNextTrack}
      />

    </main>
  );
}
