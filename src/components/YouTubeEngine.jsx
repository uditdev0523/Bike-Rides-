import React, { useEffect, useRef, useState } from 'react';
import { Tv, Volume2, ShieldAlert } from 'lucide-react';

export default function YouTubeEngine({
  youtubeId,
  audioUrl,
  isPlaying,
  volume,
  seekTarget,
  onStateChange,
  onTimeUpdate,
  onDuration,
  onEnded
}) {
  const playerRef = useRef(null);
  const audioRef = useRef(null);
  const intervalRef = useRef(null);
  const [useHtmlAudio, setUseHtmlAudio] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [ytError, setYtError] = useState(false);

  // Initialize YouTube API
  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        initYTPlayer();
      };
    } else {
      initYTPlayer();
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
  }, []);

  const initYTPlayer = () => {
    if (playerRef.current || !youtubeId) return;

    try {
      playerRef.current = new window.YT.Player('yt-player-container', {
        height: '100%',
        width: '100%',
        videoId: youtubeId,
        playerVars: {
          autoplay: isPlaying ? 1 : 0,
          controls: 1,
          disablekb: 0,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1
        },
        events: {
          onReady: (event) => {
            event.target.setVolume(volume);
            if (isPlaying) {
              event.target.playVideo();
            }
            startTimer();
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              setYtError(false);
              onStateChange('PLAYING');
              if (playerRef.current?.getDuration) {
                onDuration(playerRef.current.getDuration());
              }
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              onStateChange('PAUSED');
            } else if (event.data === window.YT.PlayerState.ENDED) {
              onStateChange('ENDED');
              onEnded();
            }
          },
          onError: (err) => {
            console.warn('YouTube Embed Restricted (Error 150/101), activating HTML5 Audio fallback:', err);
            setYtError(true);
            setUseHtmlAudio(true);
          }
        }
      });
    } catch (e) {
      console.warn('Failed to load YT Player, using HTML5 Audio fallback:', e);
      setUseHtmlAudio(true);
    }
  };

  // Load new Video ID
  useEffect(() => {
    setYtError(false);
    if (playerRef.current && playerRef.current.loadVideoById && youtubeId) {
      try {
        playerRef.current.loadVideoById(youtubeId);
        if (isPlaying) {
          playerRef.current.playVideo();
        }
      } catch (e) {
        setUseHtmlAudio(true);
      }
    }
  }, [youtubeId]);

  // Handle Play/Pause
  useEffect(() => {
    if (useHtmlAudio && audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
      return;
    }

    if (playerRef.current && playerRef.current.playVideo) {
      if (isPlaying) {
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    }
  }, [isPlaying, useHtmlAudio]);

  // Handle Volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
    if (playerRef.current && playerRef.current.setVolume) {
      playerRef.current.setVolume(volume);
    }
  }, [volume]);

  // Handle Seeking
  useEffect(() => {
    if (seekTarget !== null) {
      if (useHtmlAudio && audioRef.current) {
        audioRef.current.currentTime = seekTarget;
      } else if (playerRef.current && playerRef.current.seekTo) {
        playerRef.current.seekTo(seekTarget, true);
      }
    }
  }, [seekTarget, useHtmlAudio]);

  const startTimer = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      if (useHtmlAudio && audioRef.current) {
        onTimeUpdate(audioRef.current.currentTime || 0);
        onDuration(audioRef.current.duration || 210);
      } else if (playerRef.current && playerRef.current.getCurrentTime) {
        const t = playerRef.current.getCurrentTime();
        const d = playerRef.current.getDuration();
        if (t && !isNaN(t)) onTimeUpdate(t);
        if (d && !isNaN(d)) onDuration(d);
      }
    }, 500);
  };

  return (
    <>
      {/* HTML5 Audio Backup Engine */}
      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          onEnded={onEnded}
          onTimeUpdate={(e) => onTimeUpdate(e.target.currentTime)}
          onLoadedMetadata={(e) => onDuration(e.target.duration)}
        />
      )}

      {/* Floating Picture-in-Picture YouTube Video & Audio Player Container */}
      <div className="fixed bottom-24 right-4 z-40 flex flex-col items-end">
        {/* Toggle Video Player Button */}
        <button
          onClick={() => setShowVideo(prev => !prev)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-pill text-[11px] font-semibold text-amber-300 hover:text-amber-100 transition-all shadow-lg border border-amber-500/30"
          title="Toggle YouTube Video View"
        >
          <Tv className="w-3.5 h-3.5 text-red-500" />
          <span>{showVideo ? 'Hide Video' : 'YouTube Video View'}</span>
        </button>

        {/* Video Player Display Window (Always active in DOM so browser doesn't throttle audio!) */}
        <div
          className={`mt-2 rounded-2xl overflow-hidden glass-card border border-white/20 shadow-2xl transition-all duration-300 ${
            showVideo ? 'w-64 h-36 opacity-100 scale-100' : 'w-24 h-14 opacity-25 hover:opacity-100 pointer-events-auto'
          }`}
        >
          <div id="yt-player-container" className="w-full h-full"></div>
        </div>

        {ytError && (
          <div className="mt-1 text-[10px] font-medium text-amber-300 bg-black/80 px-2.5 py-1 rounded-full border border-amber-500/30">
            ⚡ Streaming high-vibe audio
          </div>
        )}
      </div>
    </>
  );
}
