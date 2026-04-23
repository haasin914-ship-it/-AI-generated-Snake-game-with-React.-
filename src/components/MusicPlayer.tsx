import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Disc } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  {
    title: "Synthwave Resonance",
    artist: "AI Gen 01",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "from-cyan-400 to-blue-600"
  },
  {
    title: "Neon Alleyways",
    artist: "AI Gen 02",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    color: "from-fuchsia-500 to-purple-600"
  },
  {
    title: "Cyberpunk Drift",
    artist: "AI Gen 03",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
    color: "from-amber-400 to-orange-600"
  }
];

export function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio element
    audioRef.current = new Audio(TRACKS[currentTrack].url);
    audioRef.current.loop = false;
    audioRef.current.volume = 0.5;

    const updateProgress = () => {
      if (audioRef.current) {
        const duration = audioRef.current.duration || 1;
        setProgress((audioRef.current.currentTime / duration) * 100);
      }
    };

    const handleEnded = () => handleSkipForward();

    audioRef.current.addEventListener('timeupdate', updateProgress);
    audioRef.current.addEventListener('ended', handleEnded);

    if (isPlaying) {
      audioRef.current.play().catch(e => console.error("Audio play blocked", e));
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.removeEventListener('timeupdate', updateProgress);
        audioRef.current.removeEventListener('ended', handleEnded);
        audioRef.current.pause();
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrack]); // We only want to rebuild the audio element when the track changes

  // separate effect for play/pause toggle on the same track
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play blocked", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const handleSkipForward = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };
  
  const handleSkipBack = () => {
    setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const track = TRACKS[currentTrack];

  return (
    <div className="w-full max-w-sm rounded-2xl bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${track.color} opacity-20 blur-3xl rounded-full`} />
      
      <div className="flex items-center gap-4 mb-6 relative z-10">
        <motion.div 
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className={`w-16 h-16 rounded-full flex items-center justify-center bg-zinc-950 border border-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.5)]`}
        >
          <div className={`w-full h-full rounded-full bg-gradient-to-br ${track.color} opacity-20 absolute`} />
          <Disc className={`text-zinc-400 ${isPlaying ? 'text-zinc-100' : ''} z-10`} size={32} />
        </motion.div>
        
        <div className="flex-1 overflow-hidden">
          <div className="font-neon text-sm sm:text-base font-bold text-zinc-100 truncate shadow-black drop-shadow-md">
            {track.title}
          </div>
          <div className="text-xs text-zinc-400 uppercase tracking-widest mt-1">
            {track.artist}
          </div>
        </div>
      </div>

      <div className="space-y-4 relative z-10">
        {/* Progress bar */}
        <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
            className={`h-full bg-gradient-to-r ${track.color}`}
            style={{ width: `${progress}%` }}
            transition={{ ease: "linear", duration: 0.2 }}
          />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between pt-2">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={handleSkipBack}
              className="p-2 text-zinc-400 hover:text-zinc-100 transition-colors active:scale-90"
            >
              <SkipBack size={24} fill="currentColor" />
            </button>
            <button 
              onClick={togglePlay}
              className={`p-4 rounded-full bg-zinc-100 text-zinc-950 transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(255,255,255,0.3)]`}
            >
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
            </button>
            <button 
              onClick={handleSkipForward}
              className="p-2 text-zinc-400 hover:text-zinc-100 transition-colors active:scale-90"
            >
              <SkipForward size={24} fill="currentColor" />
            </button>
          </div>
          
          {/* Empty div for balance with volume icon */}
          <div className="w-[34px]" />
        </div>
      </div>
    </div>
  );
}
