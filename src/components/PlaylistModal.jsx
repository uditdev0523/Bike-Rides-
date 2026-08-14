import React, { useState } from 'react';
import { X, Search, Play, Music, PlusCircle, Check, Sparkles, Video } from 'lucide-react';

export default function PlaylistModal({
  isOpen,
  onClose,
  playlist,
  currentTrack,
  isPlaying,
  onSelectTrack,
  onAddCustomTrack
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const [customTitle, setCustomTitle] = useState('');
  const [customArtist, setCustomArtist] = useState('');
  const [activeTab, setActiveTab] = useState('playlist'); // 'playlist' | 'add'
  const [addedSuccess, setAddedSuccess] = useState(false);

  if (!isOpen) return null;

  // Extract YouTube ID from full URL or return ID as-is
  const parseYouTubeId = (urlOrId) => {
    if (!urlOrId) return '';
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = urlOrId.match(regExp);
    return (match && match[2].length === 11) ? match[2] : urlOrId.trim();
  };

  const handleAddYouTubeTrack = (e) => {
    e.preventDefault();
    const ytId = parseYouTubeId(customUrl);
    if (!ytId) return;

    const newTrack = {
      id: Date.now(),
      title: customTitle.trim() || `Custom Track (${ytId})`,
      artist: customArtist.trim() || 'YouTube Audio Stream',
      album: 'Custom Playlist',
      youtubeId: ytId,
      cover: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
      duration: 'Live',
      tag: 'Custom Song'
    };

    onAddCustomTrack(newTrack);
    setCustomUrl('');
    setCustomTitle('');
    setCustomArtist('');
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      setActiveTab('playlist');
    }, 1500);
  };

  const filteredPlaylist = playlist.filter(track =>
    track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    track.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md transition-all duration-300">
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-3xl glass-card border border-white/20 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/20 border border-amber-500/30 text-amber-300">
              <Music className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-outfit text-lg font-bold text-white tracking-wide">
                Biker Saloon Jukebox
              </h2>
              <p className="text-xs text-stone-400 font-medium">
                16 Curated Highway Bangers & Custom YouTube Loader
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-stone-300 hover:bg-white/20 hover:text-white transition-all active:scale-95"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="flex items-center border-b border-white/10 px-6 bg-stone-950/40 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('playlist')}
            className={`flex items-center gap-2 py-3 px-4 border-b-2 transition-all ${
              activeTab === 'playlist'
                ? 'border-amber-400 text-amber-300 font-bold'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Music className="w-3.5 h-3.5" />
            Song Playlist ({playlist.length})
          </button>
          
          <button
            onClick={() => setActiveTab('add')}
            className={`flex items-center gap-2 py-3 px-4 border-b-2 transition-all ${
              activeTab === 'add'
                ? 'border-amber-400 text-amber-300 font-bold'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <PlusCircle className="w-3.5 h-3.5" />
            Add YouTube Song Link
          </button>
        </div>

        {/* Tab 1: Playlist & Search */}
        {activeTab === 'playlist' && (
          <div className="flex flex-col flex-1 overflow-hidden">
            {/* Search Input */}
            <div className="p-4 px-6 border-b border-white/10 bg-white/[0.02]">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  type="text"
                  placeholder="Search songs, artists, or movies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl bg-white/10 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-stone-400 border border-white/10 focus:border-amber-500/50 focus:bg-white/15 focus:outline-none transition-all"
                />
              </div>
            </div>

            {/* Song List Scroll View */}
            <div className="flex-1 overflow-y-auto p-4 px-6 space-y-2">
              {filteredPlaylist.map((track, idx) => {
                const isSelected = currentTrack?.id === track.id;
                return (
                  <div
                    key={track.id}
                    onClick={() => {
                      onSelectTrack(track);
                      onClose();
                    }}
                    className={`group flex items-center justify-between p-2.5 sm:p-3 rounded-2xl cursor-pointer transition-all duration-200 border ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-200 shadow-md'
                        : 'bg-white/[0.03] border-white/5 hover:bg-white/10 hover:border-white/15 text-stone-200'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {/* Track Number / Playing indicator */}
                      <div className="w-6 text-center text-xs font-bold text-stone-400 group-hover:text-amber-300 shrink-0">
                        {isSelected && isPlaying ? (
                          <div className="flex items-end justify-center gap-0.5 h-4">
                            <span className="w-0.5 h-full bg-amber-400 animate-pulse" />
                            <span className="w-0.5 h-2/3 bg-amber-300 animate-pulse delay-100" />
                            <span className="w-0.5 h-4/5 bg-amber-400 animate-pulse delay-200" />
                          </div>
                        ) : (
                          <span>{idx + 1}</span>
                        )}
                      </div>

                      {/* Cover Art */}
                      <img
                        src={track.cover}
                        alt={track.title}
                        className="h-11 w-11 rounded-xl object-cover shrink-0 shadow border border-white/10"
                      />

                      {/* Metadata */}
                      <div className="min-w-0">
                        <p className={`text-xs sm:text-sm font-semibold truncate ${isSelected ? 'text-amber-300' : 'text-white'}`}>
                          {track.title}
                        </p>
                        <p className="text-[11px] text-stone-400 truncate">
                          {track.artist}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 ml-2">
                      {track.tag && (
                        <span className="hidden sm:inline-block text-[9px] font-bold text-amber-300/90 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full uppercase">
                          {track.tag}
                        </span>
                      )}
                      <span className="text-[11px] font-mono text-stone-400">
                        {track.duration}
                      </span>
                      <button
                        className={`h-8 w-8 rounded-full flex items-center justify-center transition-all ${
                          isSelected ? 'bg-amber-500 text-stone-950' : 'bg-white/10 text-white group-hover:bg-amber-500 group-hover:text-black'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {filteredPlaylist.length === 0 && (
                <div className="text-center py-10 text-stone-400 text-xs">
                  No matching tracks found. Try searching another song!
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Custom YouTube Song Form */}
        {activeTab === 'add' && (
          <form onSubmit={handleAddYouTubeTrack} className="p-6 space-y-4">
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 text-xs text-amber-200/90 flex items-start gap-3">
              <svg className="w-5 h-5 fill-red-500 shrink-0 mt-0.5" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <div>
                <p className="font-semibold text-white">Paste Any YouTube Video or Music URL</p>
                <p className="mt-0.5 text-stone-300 text-[11px]">
                  Copy link from YouTube (e.g. <code className="bg-stone-900 px-1 py-0.5 rounded text-amber-300">https://www.youtube.com/watch?v=...</code>) and paste below. The audio will stream live!
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                YouTube URL or Video ID <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="https://www.youtube.com/watch?v=..."
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                className="w-full rounded-xl bg-white/10 px-4 py-2.5 text-xs sm:text-sm text-white placeholder-stone-500 border border-white/15 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                  Song Title (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. My Favorite Ride Song"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  className="w-full rounded-xl bg-white/10 px-4 py-2.5 text-xs sm:text-sm text-white placeholder-stone-500 border border-white/15 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                  Artist / Movie (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Custom YouTube Track"
                  value={customArtist}
                  onChange={(e) => setCustomArtist(e.target.value)}
                  className="w-full rounded-xl bg-white/10 px-4 py-2.5 text-xs sm:text-sm text-white placeholder-stone-500 border border-white/15 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-white/10 text-stone-300 text-xs font-semibold hover:bg-white/20 transition-all"
              >
                Cancel
              </button>
              
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-stone-950 font-bold text-xs hover:scale-105 active:scale-95 transition-all shadow-lg"
              >
                {addedSuccess ? (
                  <>
                    <Check className="w-4 h-4" /> Added & Playing!
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" /> Load & Play Track
                  </>
                )}
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
